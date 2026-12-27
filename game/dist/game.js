(()=>{var Pi=(n,e,t,i=0,s=-.17,r=1)=>({name:n,x:e,z:t,yaw:i,pitch:s,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*r}),ln={gate:Pi("Gate overlook",-4,-4.22),rail:Pi("Window rail",0,-6.1,0,.06),archive:Pi("Receiver archive",4,-4.22),recorder:Pi("Flight recorder",-5.75,-1,Math.PI/2),main:Pi("Main console",0,1.45,0,-.09,1.5),orrery:Pi("Orrery",5.75,-1,-Math.PI/2),fuel:Pi("Fuel pumps",-6,5,Math.PI),plane:Pi("Aircraft",0,5.4,Math.PI,.08),rover:Pi("Service rover",4.6,4.85,Math.PI)};function Ou(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","glass"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i==="rail"?"glass":i?"hangar":"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function io(n,e){return!e||ln[n].lab===(e==="rail")}var zu="You\u2019re the engineer on call. A rogue courier has taken the last dispatch slot. Find Vega and get the next shift\u2019s report home.",es={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a little bell. I offered to fix it once."},fuel:{title:"Open mic",body:"I pulled the old pump recordings for my sister. On the day Mum died, the pumps were quiet for eleven minutes. You can hear a little bell moving across the deck, stopping every few steps."},orrery:{title:"First orbit",body:"There\u2019s a groove around the model where Vega dragged one foot while I was teaching her to walk. I got called away halfway through her first lap. When I came back she\u2019d done six."},rail:{title:"The owner\u2019s request",body:"My sister wants eleven minutes of pump audio sent home for Mum\u2019s memorial. She filed it as C. Vesper said yes before I could tell her who clears a flight."}},_s={title:"At her own pace",body:"With B safely home, we play C here by the window. Between each little chime I can hear a foot scrape, then lift clean off the deck. \u201CShe said if I ever lost sight of her, I could follow the bell,\u201D Vega says. \u201CMay I record that for your sister?\u201D"};var d0=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],f0=`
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
  </svg>`;function Ms(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n.append(i),i}function p0(n,e,t,i,s){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":s.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":es[n]?"Flight log":ln[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function Hu(n,{player:e,yaw:t,target:i,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=f0;let u=l.querySelector("svg");o&&Ms(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let d=document.createElement("div");d.className="chart-index",d0.forEach(([x,m,p],v)=>{let{name:b,fx:y,fz:M}=ln[x],E=document.createElement("button");E.type="button",E.dataset.jump=x,E.disabled=!io(x,o);let R=E.disabled?"sealed":x===i?"target":x===s?"here":"";E.className=(m<0?"port ":"starboard ")+R,E.style.top=(p+9)/24*100+"%";let C=document.createElement("span");C.textContent=String(v+1).padStart(2,"0"),C.setAttribute("aria-hidden","true");let A=document.createElement("small");A.textContent=p0(x,E.disabled,i,s,r),E.append(C,b,A),E.addEventListener("click",()=>a(x)),d.append(E);let w=Ms(u,"g",{class:"chart-pin "+R}),_=m*Math.max(2,8.85-Math.abs(p-M));Ms(w,"path",{class:"chart-leader",d:`M${y} ${M}H${_}L${m*8.85} ${p}H${m*10.4}`}),Ms(w,"circle",{cx:y,cy:M,r:.65}),Ms(w,"text",{x:y,y:M+.24,"text-anchor":"middle"}).textContent=v+1,E.disabled||(Ms(w,"circle",{cx:y,cy:M,r:1.18,fill:"transparent",stroke:"none"}),w.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>w.classList.add("lit"),E.onblur=E.onpointerleave=()=>w.classList.remove("lit"))}),Ms(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let h=document.createElement("span");h.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(h,g),c.append(l,d,f),n.replaceChildren(c)}function ku(n,e,t,i){let s=(r,o,a)=>[r+"   /   "+ln[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function kl(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":ln[n].name:""}var md=0,wh=1,gd=2;var ko=1,xd=2,Ti=3,Oi=0,sn=1,tn=2,Wi=0,As=1,Vo=2,Th=3,Ah=4,dc=5,ls=100,vd=101,yd=102,_d=103,Md=104,bd=200,Ed=201,fc=202,Sd=203,za=204,Ha=205,wd=206,Td=207,pc=208,Ad=209,Rd=210,Cd=211,Id=212,Pd=213,Ld=214,mc=0,gc=1,xc=2,Rs=3,vc=4,yc=5,_c=6,Mc=7,bc=0,Dd=1,Ud=2,Xi=0,Fd=1,Nd=2,Bd=3,Od=4,zd=5,Ec=6,Hd=7;var Rh=300,Os=301,zs=302,Sc=303,wc=304,Go=306,At=1e3,cs=1001,ka=1002,Rn=1003,kd=1004;var Wo=1005;var _t=1006,Tc=1007;var Dt=1008;var ui=1009,Ch=1010,Ih=1011,Pr=1012,Ac=1013,ds=1014,di=1015,Ai=1016,Rc=1017,Cc=1018,Lr=1020,Ph=35902,Lh=35899,Dh=1021,Uh=1022,Zn=1023,_r=1026,Dr=1027,Ic=1028,Pc=1029,Ur=1030,Lc=1031;var Dc=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Uc=35840,Fc=35841,Nc=35842,Bc=35843,Oc=36196,zc=37492,Hc=37496,kc=37808,Vc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Jc=37816,$c=37817,Kc=37818,jc=37819,Qc=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,ol=36285,al=36286;var xo=2300,Va=2301,Oa=2302,ph=2400,mh=2401,gh=2402;var Vd=3200,Fh=3201;var cl=0,Gd=1,qi="",yt="srgb",Cs="srgb-linear",vo="linear",mt="srgb";var Ts=7680;var xh=519,Wd=512,Xd=513,qd=514,Nh=515,Yd=516,Zd=517,Jd=518,$d=519,vh=35044,Jo=35048;var Bh="300 es",ai=2e3,yo=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,fo=Math.PI/180,Mr=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Oh(n,e){return(n%e+e)%e}function m0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function g0(n,e,t){return n!==e?(t-n)/(e-n):0}function po(n,e,t){return(1-t)*n+t*e}function x0(n,e,t,i){return po(n,e,1-Math.exp(-t*i))}function v0(n,e=1){return e-Math.abs(Oh(n,e*2)-e)}function y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function M0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function b0(n,e){return n+Math.random()*(e-n)}function E0(n){return n*(.5-Math.random())}function S0(n){n!==void 0&&(Vu=n);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function w0(n){return n*fo}function T0(n){return n*Mr}function A0(n){return(n&n-1)===0&&n!==0}function R0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function C0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function I0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),f=o((e-i)/2),h=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:fo,RAD2DEG:Mr,generateUUID:Hs,clamp:rt,euclideanModulo:Oh,mapLinear:m0,inverseLerp:g0,lerp:po,damp:x0,pingpong:v0,smoothstep:y0,smootherstep:_0,randInt:M0,randFloat:b0,randFloatSpread:E0,seededRandom:S0,degToRad:w0,radToDeg:T0,isPowerOfTwo:A0,ceilPowerOfTwo:R0,floorPowerOfTwo:C0,setQuaternionFromProperEuler:I0,normalize:yn,denormalize:vr},ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],f=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==f||l!==h||u!==g){let m=1-a,p=c*f+l*h+u*g+d*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let M=Math.sqrt(b),E=Math.atan2(M,p*v);m=Math.sin(m*E)/M,a=Math.sin(a*E)/M}let y=a*v;if(c=c*m+f*y,l=l*m+h*y,u=u*m+g*y,d=d*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],f=r[o+1],h=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*h-l*f,e[t+1]=c*g+u*f+l*d-a*h,e[t+2]=l*g+u*h+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),f=c(i/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"YZX":this._x=f*u*d+l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d-f*h*g;break;case"XZY":this._x=f*u*d-l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new k,Gu=new nn,et=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],h=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],b=s[4],y=s[7],M=s[2],E=s[5],R=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*m+a*b+c*E,r[6]=o*p+a*y+c*R,r[1]=l*x+u*v+d*M,r[4]=l*m+u*b+d*E,r[7]=l*p+u*y+d*R,r[2]=f*x+h*v+g*M,r[5]=f*m+h*b+g*E,r[8]=f*p+h*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,h=l*r-o*c,g=t*d+i*f+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=h*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new et;function zh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=_o("canvas");return n.style.display="block",n}var Wu={};function br(n){n in Wu||(Wu[n]=!0,console.warn(n))}function jd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:e,whitePoint:i,transfer:vo,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),n}var ut=P0();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=_o("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},L0=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D0=0,Xl=new k,_n=class n extends zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cs,s=cs,r=_t,o=Dt,a=Zn,c=ui,l=n.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Hs(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case At:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case At:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Rh;_n.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(h+1)/2,M=(p+1)/2,E=(u+f)/4,R=(d+x)/4,C=(g+m)/4;return b>y&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=R/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=R/r,s=C/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new _n(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Wa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Mo=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(so),xa.subVectors(this.max,so),or.subVectors(e.a,so),ar.subVectors(e.b,so),cr.subVectors(e.c,so),ts.subVectors(ar,or),ns.subVectors(cr,ar),bs.subVectors(or,cr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-bs.z,bs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,bs.z,0,-bs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-bs.y,bs.x,0];return!ql(t,or,ar,cr,xa)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,or,ar,cr,xa))?!1:(va.crossVectors(ts,ns),t=[va.x,va.y,va.z],ql(t,or,ar,cr,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new k,new k,new k,new k,new k,new k,new k,new k],si=new k,ga=new Ei,or=new k,ar=new k,cr=new k,ts=new k,ns=new k,bs=new k,so=new k,xa=new k,va=new k,Es=new k;function ql(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Es.fromArray(n,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=e.dot(Es),l=t.dot(Es),u=i.dot(Es);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var U0=new Ei,ro=new k,Yl=new k,Si=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):U0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Yl)),this.expandByPoint(ro.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new k,Zl=new k,ya=new k,is=new k,Jl=new k,_a=new k,$l=new k,qa=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),is.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=is.dot(this.direction),c=-is.dot(ya),l=is.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*c-a,f=o*a-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let x=1/u;d*=x,f*=x,h=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zl).addScaledVector(ya,f),h}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){Jl.subVectors(t,e),_a.subVectors(i,e),$l.crossVectors(Jl,_a);let o=this.direction.dot($l),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let c=a*this.direction.dot(_a.crossVectors(is,_a));if(c<0)return null;let l=a*this.direction.dot(Jl.cross(is));if(l<0||c+l>o)return null;let u=-a*is.dot($l);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(e,t,i,s,r,o,a,c,l,u,d,f,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,f,h,g,x,m)}set(e,t,i,s,r,o,a,c,l,u,d,f,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,h=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,h=c*d,g=l*u,x=l*d;t[0]=f+x*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,h=c*d,g=l*u,x=l*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,h=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-h,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*d,t[8]=g*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+x,t[5]=o*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,N0)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ss.crossVectors(i,On),ss.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ss.crossVectors(i,On)),ss.normalize(),Ma.crossVectors(On,ss),s[0]=ss.x,s[4]=Ma.x,s[8]=On.x,s[1]=ss.y,s[5]=Ma.y,s[9]=On.y,s[2]=ss.z,s[6]=Ma.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],h=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],b=i[7],y=i[11],M=i[15],E=s[0],R=s[4],C=s[8],A=s[12],w=s[1],_=s[5],S=s[9],T=s[13],P=s[2],I=s[6],L=s[10],F=s[14],D=s[3],B=s[7],H=s[11],V=s[15];return r[0]=o*E+a*w+c*P+l*D,r[4]=o*R+a*_+c*I+l*B,r[8]=o*C+a*S+c*L+l*H,r[12]=o*A+a*T+c*F+l*V,r[1]=u*E+d*w+f*P+h*D,r[5]=u*R+d*_+f*I+h*B,r[9]=u*C+d*S+f*L+h*H,r[13]=u*A+d*T+f*F+h*V,r[2]=g*E+x*w+m*P+p*D,r[6]=g*R+x*_+m*I+p*B,r[10]=g*C+x*S+m*L+p*H,r[14]=g*A+x*T+m*F+p*V,r[3]=v*E+b*w+y*P+M*D,r[7]=v*R+b*_+y*I+M*B,r[11]=v*C+b*S+y*L+M*H,r[15]=v*A+b*T+y*F+M*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*a*f+i*l*f+s*a*h-i*c*h)+x*(+t*c*h-t*l*f+r*o*f-s*o*h+s*l*u-r*c*u)+m*(+t*l*d-t*a*h-r*o*d+i*o*h+r*a*u-i*l*u)+p*(-s*a*u-t*c*d+t*a*f+s*o*d-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=d*m*l-x*f*l+x*c*h-a*m*h-d*c*p+a*f*p,b=g*f*l-u*m*l-g*c*h+o*m*h+u*c*p-o*f*p,y=u*x*l-g*d*l+g*a*h-o*x*h-u*a*p+o*d*p,M=g*d*c-u*x*c-g*a*f+o*x*f+u*a*m-o*d*m,E=t*v+i*b+s*y+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=v*R,e[1]=(x*f*r-d*m*r-x*s*h+i*m*h+d*s*p-i*f*p)*R,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*R,e[3]=(d*c*r-a*f*r-d*s*l+i*f*l+a*s*h-i*c*h)*R,e[4]=b*R,e[5]=(u*m*r-g*f*r+g*s*h-t*m*h-u*s*p+t*f*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*h+t*c*h)*R,e[8]=y*R,e[9]=(g*d*r-u*x*r-g*i*h+t*x*h+u*i*p-t*d*p)*R,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*R,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*h-t*a*h)*R,e[12]=M*R,e[13]=(u*x*s-g*d*s+g*i*f-t*x*f-u*i*m+t*d*m)*R,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*R,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,h=r*u,g=r*d,x=o*u,m=o*d,p=a*d,v=c*l,b=c*u,y=c*d,M=i.x,E=i.y,R=i.z;return s[0]=(1-(x+p))*M,s[1]=(h+y)*M,s[2]=(g-b)*M,s[3]=0,s[4]=(h-y)*E,s[5]=(1-(f+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+b)*R,s[9]=(m-v)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);let l=1/r,u=1/o,d=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ai,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),h=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ai)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===yo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ai,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),h=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ai)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===yo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lr=new k,ri=new We,F0=new k(0,0,0),N0=new k(1,1,1),ss=new k,Ma=new k,On=new k,Yu=new We,Zu=new nn,In=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B0=0,Ju=new k,hr=new nn,Ui=new We,ba=new k,oo=new k,O0=new k,z0=new nn,$u=new k(1,0,0),Ku=new k(0,1,0),ju=new k(0,0,1),Qu={type:"added"},H0={type:"removed"},ur={type:"childadded",child:null},Kl={type:"childremoved",child:null},Qt=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new In,i=new nn,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new et}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ba.copy(e):ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(oo,ba,this.up):Ui.lookAt(ba,oo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ui),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),ur.child=e,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,O0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new k(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new k,Fi=new k,jl=new k,Ni=new k,dr=new k,fr=new k,ed=new k,Ql=new k,eh=new k,th=new k,nh=new lt,ih=new lt,sh=new lt,as=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Fi.subVectors(i,t),jl.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Fi),c=oi.dot(jl),l=Fi.dot(Fi),u=Fi.dot(jl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(e,t),ih.fromBufferAttribute(e,i),sh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Fi.subVectors(e,t),oi.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),oi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),fr.subVectors(r,i),Ql.subVectors(e,i);let c=dr.dot(Ql),l=fr.dot(Ql);if(c<=0&&l<=0)return t.copy(i);eh.subVectors(e,s);let u=dr.dot(eh),d=fr.dot(eh);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(dr,o);th.subVectors(e,r);let h=dr.dot(th),g=fr.dot(th);if(g>=0&&h<=g)return t.copy(r);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(fr,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return ed.subVectors(r,s),a=(d-u)/(d-u+(h-g)),t.copy(s).addScaledVector(ed,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(dr,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Oh(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=rh(o,r,e+1/3),this.g=rh(o,r,e),this.b=rh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=Qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ut.workingToColorSpace(un.copy(this),e),Math.round(rt(un.r*255,0,255))*65536+Math.round(rt(un.g*255,0,255))*256+Math.round(rt(un.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=yt){ut.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Ea);let i=po(rs.h,Ea.h,t),s=po(rs.s,Ea.s,t),r=po(rs.l,Ea.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ce;Ce.NAMES=Qd;var k0=0,Hi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=As,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ha,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==za&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new k,Sa=new ae,V0=0,ot=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vr(t,this.array)),t}setX(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vr(t,this.array)),t}setY(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vr(t,this.array)),t}setW(e,t){return this.normalized&&(t=yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),i=yn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),i=yn(i,this.array),s=yn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yn(t,this.array),i=yn(i,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vh&&(e.usage=this.usage),e}};var Eo=class extends ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var So=class extends ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},G0=0,qn=new We,oh=new Qt,pr=new k,zn=new Ei,ao=new Ei,jt=new k,Ke=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?So:Eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(zn.min,ao.min),zn.expandByPoint(jt),jt.addVectors(zn.max,ao.max),zn.expandByPoint(jt)):(zn.expandByPoint(ao.min),zn.expandByPoint(ao.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)jt.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),jt.add(pr)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new k,c[C]=new k;let l=new k,u=new k,d=new k,f=new ae,h=new ae,g=new ae,x=new k,m=new k;function p(C,A,w){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,C),h.fromBufferAttribute(r,A),g.fromBufferAttribute(r,w),u.sub(l),d.sub(l),h.sub(f),g.sub(f);let _=1/(h.x*g.y-g.x*h.y);isFinite(_)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(_),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(_),a[C].add(x),a[A].add(x),a[w].add(x),c[C].add(m),c[A].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,A=v.length;C<A;++C){let w=v[C],_=w.start,S=w.count;for(let T=_,P=_+S;T<P;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let b=new k,y=new k,M=new k,E=new k;function R(C){M.fromBufferAttribute(s,C),E.copy(M);let A=a[C];b.copy(A),b.sub(M.multiplyScalar(M.dot(A))).normalize(),y.crossVectors(E,A);let _=y.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,_)}for(let C=0,A=v.length;C<A;++C){let w=v[C],_=w.start,S=w.count;for(let T=_,P=_+S;T<P;T+=3)R(e.getX(T+0)),R(e.getX(T+1)),R(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,d=new k;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),h=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[h++]}return new ot(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=e(f,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new We,Ss=new qa,wa=new Si,nd=new k,Ta=new k,Aa=new k,Ra=new k,ah=new k,Ca=new k,id=new k,Ia=new k,we=class extends Qt{constructor(e=new Ke,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(ah.fromBufferAttribute(d,e),o?Ca.addScaledVector(ah,u):Ca.addScaledVector(ah.sub(t),u))}t.add(Ca)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(wa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(wa,nd)===null||Ss.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(td),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,M=b;y<M;y+=3){let E=a.getX(y),R=a.getX(y+1),C=a.getX(y+2);s=Pa(this,p,e,i,l,u,d,E,R,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Pa(this,o,e,i,l,u,d,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,M=b;y<M;y+=3){let E=y,R=y+1,C=y+2;s=Pa(this,p,e,i,l,u,d,E,R,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let v=m,b=m+1,y=m+2;s=Pa(this,o,e,i,l,u,d,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function W0(n,e,t,i,s,r,o,a){let c;if(e.side===sn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Oi,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ia);return l<t.near||l>t.far?null:{distance:l,point:Ia.clone(),object:n}}function Pa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ta),n.getVertexPosition(c,Aa),n.getVertexPosition(l,Ra);let u=W0(n,e,t,i,Ta,Aa,Ra,id);if(u){let d=new k;as.getBarycoord(id,Ta,Aa,Ra,d),s&&(u.uv=as.getInterpolatedAttribute(s,a,c,l,d,new ae)),r&&(u.uv1=as.getInterpolatedAttribute(r,a,c,l,d,new ae)),o&&(u.normal=as.getInterpolatedAttribute(o,a,c,l,d,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};as.getNormal(Ta,Aa,Ra,f.normal),u.face=f,u.barycoord=d}return u}var Qe=class n extends Ke{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(d,2));function g(x,m,p,v,b,y,M,E,R,C,A){let w=y/R,_=M/C,S=y/2,T=M/2,P=E/2,I=R+1,L=C+1,F=0,D=0,B=new k;for(let H=0;H<L;H++){let V=H*_-T;for(let Y=0;Y<I;Y++){let K=Y*w-S;B[x]=K*v,B[m]=V*b,B[p]=P,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=E>0?1:-1,u.push(B.x,B.y,B.z),d.push(Y/R),d.push(1-H/C),F+=1}}for(let H=0;H<C;H++)for(let V=0;V<R;V++){let Y=f+V+I*H,K=f+V+I*(H+1),W=f+(V+1)+I*(H+1),Z=f+(V+1)+I*H;c.push(Y,K,Z),c.push(K,W,Z),D+=6}a.addGroup(h,D,A),h+=D,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let s in i)e[s]=i[s]}return e}function X0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var ll={clone:ks,merge:fn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=X0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wo=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new k,sd=new ae,rd=new ae,Gt=class extends wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,Ya=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Gt(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Gt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Gt(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new Gt(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new Gt(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},To=class extends _n{constructor(e=[],t=Os,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Wi});r.uniforms.tEquirect.value=t;let o=new we(s,r),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=_t),new Ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},at=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&f>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ki=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Wt=class extends _n{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Rn,u=Rn,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends ot{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new We,od=new We,La=[],ad=new Ei,J0=new We,co=new we,lo=new Si,Vi=class extends we{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xr),ad.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xr),lo.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(i),e.ray.intersectsSphere(lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),od.multiplyMatrices(i,xr),co.matrixWorld=od,co.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let c=La[o];c.instanceId=r,c.object=this,t.push(c)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wt(new Float32Array(s*this.count),s,this.count,Ic,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ch=new k,$0=new k,K0=new et,Yn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ch.subVectors(i,t).cross($0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||K0.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Si,j0=new ae(.5,.5),Da=new k,Tr=class{constructor(e=new Yn,t=new Yn,i=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],h=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,h-u,p-g,M-v).normalize(),s[1].setComponents(l+o,h+u,p+g,M+v).normalize(),s[2].setComponents(l+a,h+d,p+x,M+b).normalize(),s[3].setComponents(l-a,h-d,p-x,M-b).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,h-f,p-m,M-y).normalize();else if(s[4].setComponents(l-c,h-f,p-m,M-y).normalize(),t===ai)s[5].setComponents(l+c,h+f,p+m,M+y).normalize();else if(t===yo)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=j0.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dn=class extends _n{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends _n{constructor(e,t,i=ds,s,r,o,a=Rn,c=Rn,l,u=_r,d=1){if(u!==_r&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ro=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Co=class n extends Ke{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,d=Math.PI/2*e,f=t,h=2*d+f,g=i*2+r,x=s+1,m=new k,p=new k;for(let v=0;v<=g;v++){let b=0,y=0,M=0,E=0;if(v<=i){let A=v/i,w=A*Math.PI/2;y=-u-e*Math.cos(w),M=e*Math.sin(w),E=-e*Math.cos(w),b=A*d}else if(v<=i+r){let A=(v-i)/r;y=-u+A*t,M=e,E=0,b=d+A*f}else{let A=(v-i-r)/i,w=A*Math.PI/2;y=u+e*Math.sin(w),M=e*Math.cos(w),E=e*Math.sin(w),b=d+f+A*d}let R=Math.max(0,Math.min(1,b/h)),C=0;v===0?C=.5/s:v===g&&(C=-.5/s);for(let A=0;A<=s;A++){let w=A/s,_=w*Math.PI*2,S=Math.sin(_),T=Math.cos(_);p.x=-M*T,p.y=y,p.z=M*S,a.push(p.x,p.y,p.z),m.set(-M*T,E,M*S),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+C,R)}if(v>0){let A=(v-1)*x;for(let w=0;w<s;w++){let _=A+w,S=A+w+1,T=v*x+w,P=v*x+w+1;o.push(_,S,T),o.push(S,P,T)}}}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gi=class n extends Ke{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new k,u=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=i+d/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mt=class n extends Ke{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(h,2));function v(){let y=new k,M=new k,E=0,R=(t-e)/i;for(let C=0;C<=r;C++){let A=[],w=C/r,_=w*(t-e)+e;for(let S=0;S<=s;S++){let T=S/s,P=T*c+a,I=Math.sin(P),L=Math.cos(P);M.x=_*I,M.y=-w*i+m,M.z=_*L,d.push(M.x,M.y,M.z),y.set(I,R,L).normalize(),f.push(y.x,y.y,y.z),h.push(T,1-w),A.push(g++)}x.push(A)}for(let C=0;C<s;C++)for(let A=0;A<r;A++){let w=x[A][C],_=x[A+1][C],S=x[A+1][C+1],T=x[A][C+1];(e>0||A!==0)&&(u.push(w,_,T),E+=3),(t>0||A!==r-1)&&(u.push(_,S,T),E+=3)}l.addGroup(p,E,0),p+=E}function b(y){let M=g,E=new ae,R=new k,C=0,A=y===!0?e:t,w=y===!0?1:-1;for(let S=1;S<=s;S++)d.push(0,m*w,0),f.push(0,w,0),h.push(.5,.5),g++;let _=g;for(let S=0;S<=s;S++){let P=S/s*c+a,I=Math.cos(P),L=Math.sin(P);R.x=A*L,R.y=m*w,R.z=A*I,d.push(R.x,R.y,R.z),f.push(0,w,0),E.x=I*.5+.5,E.y=L*.5*w+.5,h.push(E.x,E.y),g++}for(let S=0;S<s;S++){let T=M+S,P=_+S;y===!0?u.push(P,P+1,T):u.push(P+1,P,T),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ja=class n extends Ke{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new k,y=new k,M=new k;for(let E=0;E<t.length;E+=3)h(t[E+0],b),h(t[E+1],y),h(t[E+2],M),c(b,y,M,v)}function c(v,b,y,M){let E=M+1,R=[];for(let C=0;C<=E;C++){R[C]=[];let A=v.clone().lerp(y,C/E),w=b.clone().lerp(y,C/E),_=E-C;for(let S=0;S<=_;S++)S===0&&C===E?R[C][S]=A:R[C][S]=A.clone().lerp(w,S/_)}for(let C=0;C<E;C++)for(let A=0;A<2*(E-C)-1;A++){let w=Math.floor(A/2);A%2===0?(f(R[C][w+1]),f(R[C+1][w]),f(R[C][w])):(f(R[C][w+1]),f(R[C+1][w+1]),f(R[C+1][w]))}}function l(v){let b=new k;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let v=new k;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(y,1-M)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],M=o[v+4],E=Math.max(b,y,M),R=Math.min(b,y,M);E>.9&&R<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function h(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let v=new k,b=new k,y=new k,M=new k,E=new ae,R=new ae,C=new ae;for(let A=0,w=0;A<r.length;A+=9,w+=6){v.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),E.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),M.copy(v).add(b).add(y).divideScalar(3);let _=m(M);x(E,w+0,v,_),x(R,w+2,b,_),x(C,w+4,y,_)}}function x(v,b,y,M){M<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,h=(o-u)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ae:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],o=[],a=new k,c=new We;for(let h=0;h<=e;h++){let g=h/e;s[h]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(rt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(rt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ar=class extends Hn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rr=class extends Ar{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,h*=u,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ua=new k,lh=new kh,hh=new kh,uh=new kh,Pn=class extends Hn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ua.subVectors(s[0],s[1]).add(s[0]),l=Ua);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),lh.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,g,x,m),hh.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,g,x,m),uh.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),hh.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),uh.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(lh.calc(c),hh.calc(c),uh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Q0(n,e){let t=1-n;return t*t*e}function em(n,e){return 2*(1-n)*n*e}function tm(n,e){return n*n*e}function mo(n,e,t,i){return Q0(n,e)+em(n,t)+tm(n,i)}function nm(n,e){let t=1-n;return t*t*t*e}function im(n,e){let t=1-n;return 3*t*t*n*e}function sm(n,e){return 3*(1-n)*n*n*e}function rm(n,e){return n*n*n*e}function go(n,e,t,i,s){return nm(n,e)+im(n,t)+sm(n,i)+rm(n,s)}var Io=class extends Hn{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Hn{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y),go(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends Hn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Hn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Hn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Hn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y),mo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Is=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(cd(a,c.x,l.x,u.x,d.x),cd(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},ja=Object.freeze({__proto__:null,ArcCurve:Rr,CatmullRomCurve3:Pn,CubicBezierCurve:Io,CubicBezierCurve3:$a,EllipseCurve:Ar,LineCurve:Po,LineCurve3:Ka,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Do,SplineCurve:Is}),Qa=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ja[s.type]().fromJSON(s))}return this}},ci=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Po(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Lo(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Io(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Is(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Ar(e,t,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pt=class extends ci{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ci().fromJSON(s))}return this}};function om(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ef(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=um(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=t;f<s;f+=t){let h=n[f],g=n[f+1];h<a&&(a=h),g<c&&(c=g),h>u&&(u=h),g>d&&(d=g)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return Uo(r,o,t,a,c,l,0),o}function ef(n,e,t,i,s){let r;if(s===bm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=ld(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=ld(o/i|0,n[o],n[o+1],r);return r&&Cr(r,r.next)&&(No(r),r=r.next),r}function Ps(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Cr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Uo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&gm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?cm(n,i,s,r):am(n)){e.push(c.i,n.i,l.i),No(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=lm(Ps(n),e),Uo(n,e,t,i,s,r,2)):o===2&&hm(n,e,t,i,s,r):Uo(Ps(n),e,t,i,s,r,1);break}}}function am(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),d=Math.min(a,c,l),f=Math.max(s,r,o),h=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=h&&uo(s,a,r,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cm(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,h=Math.min(a,c,l),g=Math.min(u,d,f),x=Math.max(a,c,l),m=Math.max(u,d,f),p=yh(h,g,e,t,i),v=yh(x,m,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=h&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&uo(a,u,c,d,l,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&uo(a,u,c,d,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=h&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&uo(a,u,c,d,l,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&uo(a,u,c,d,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Cr(i,s)&&nf(i,t,t.next,s)&&Fo(i,s)&&Fo(s,i)&&(e.push(i.i,t.i,s.i),No(t),No(t.next),t=n=s),t=t.next}while(t!==n);return Ps(t)}function hm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ym(o,a)){let c=sf(o,a);o=Ps(o,o.next),c=Ps(c,c.next),Uo(o,e,t,i,s,r,0),Uo(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function um(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=ef(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(vm(l))}s.sort(dm);for(let r=0;r<s.length;r++)t=fm(s[r],t);return t}function dm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function fm(n,e){let t=pm(n,e);if(!t)return e;let i=sf(t,n);return Ps(i,i.next),Ps(t,t.next)}function pm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Cr(n,t))return t;do{if(Cr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&tf(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Fo(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&mm(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function mm(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function gm(n,e,t,i){let s=n;do s.z===0&&(s.z=yh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xm(s)}function xm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function yh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function tf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function uo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&tf(n,e,t,i,s,r,o,a)}function ym(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_m(n,e)&&(Fo(n,e)&&Fo(e,n)&&Mm(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Cr(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cr(n,e){return n.x===e.x&&n.y===e.y}function nf(n,e,t,i){let s=Na(Nt(n,e,t)),r=Na(Nt(n,e,i)),o=Na(Nt(t,i,n)),a=Na(Nt(t,i,e));return!!(s!==r&&o!==a||s===0&&Fa(n,t,e)||r===0&&Fa(n,i,e)||o===0&&Fa(t,n,i)||a===0&&Fa(t,e,i))}function Fa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Na(n){return n>0?1:n<0?-1:0}function _m(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&nf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fo(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function Mm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sf(n,e){let t=_h(n.i,n.x,n.y),i=_h(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ld(n,e,t,i){let s=_h(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function No(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _h(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Mh=class{static triangulate(e,t,i=2){return om(e,t,i)}},bi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];hd(e),ud(i,e);let o=e.length;t.forEach(hd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,ud(i,t[c]);let a=Mh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ud(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var en=class n extends Ke{constructor(e=new Pt([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Em,b,y=!1,M,E,R,C;p&&(b=p.getSpacedPoints(u),y=!0,f=!1,M=p.computeFrenetFrames(u,!1),E=new k,R=new k,C=new k),f||(m=0,h=0,g=0,x=0);let A=a.extractPoints(l),w=A.shape,_=A.holes;if(!bi.isClockWise(w)){w=w.reverse();for(let ce=0,se=_.length;ce<se;ce++){let oe=_[ce];bi.isClockWise(oe)&&(_[ce]=oe.reverse())}}function T(ce){let oe=10000000000000001e-36,re=ce[0];for(let ye=1;ye<=ce.length;ye++){let de=ye%ce.length,fe=ce[de],Ve=fe.x-re.x,He=fe.y-re.y,O=Ve*Ve+He*He,U=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(re.x),Math.abs(re.y)),J=oe*U*U;if(O<=J){ce.splice(de,1),ye--;continue}re=fe}}T(w),_.forEach(T);let P=_.length,I=w;for(let ce=0;ce<P;ce++){let se=_[ce];w=w.concat(se)}function L(ce,se,oe){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(se,oe)}let F=w.length;function D(ce,se,oe){let re,ye,de,fe=ce.x-se.x,Ve=ce.y-se.y,He=oe.x-ce.x,O=oe.y-ce.y,U=fe*fe+Ve*Ve,J=fe*O-Ve*He;if(Math.abs(J)>Number.EPSILON){let ne=Math.sqrt(U),pe=Math.sqrt(He*He+O*O),ie=se.x-Ve/ne,Ue=se.y+fe/ne,ge=oe.x-O/pe,Ne=oe.y+He/pe,Be=((ge-ie)*O-(Ne-Ue)*He)/(fe*O-Ve*He);re=ie+fe*Be-ce.x,ye=Ue+Ve*Be-ce.y;let xe=re*re+ye*ye;if(xe<=2)return new ae(re,ye);de=Math.sqrt(xe/2)}else{let ne=!1;fe>Number.EPSILON?He>Number.EPSILON&&(ne=!0):fe<-Number.EPSILON?He<-Number.EPSILON&&(ne=!0):Math.sign(Ve)===Math.sign(O)&&(ne=!0),ne?(re=-Ve,ye=fe,de=Math.sqrt(U)):(re=fe,ye=Ve,de=Math.sqrt(U/2))}return new ae(re/de,ye/de)}let B=[];for(let ce=0,se=I.length,oe=se-1,re=ce+1;ce<se;ce++,oe++,re++)oe===se&&(oe=0),re===se&&(re=0),B[ce]=D(I[ce],I[oe],I[re]);let H=[],V,Y=B.concat();for(let ce=0,se=P;ce<se;ce++){let oe=_[ce];V=[];for(let re=0,ye=oe.length,de=ye-1,fe=re+1;re<ye;re++,de++,fe++)de===ye&&(de=0),fe===ye&&(fe=0),V[re]=D(oe[re],oe[de],oe[fe]);H.push(V),Y=Y.concat(V)}let K;if(m===0)K=bi.triangulateShape(I,_);else{let ce=[],se=[];for(let oe=0;oe<m;oe++){let re=oe/m,ye=h*Math.cos(re*Math.PI/2),de=g*Math.sin(re*Math.PI/2)+x;for(let fe=0,Ve=I.length;fe<Ve;fe++){let He=L(I[fe],B[fe],de);le(He.x,He.y,-ye),re===0&&ce.push(He)}for(let fe=0,Ve=P;fe<Ve;fe++){let He=_[fe];V=H[fe];let O=[];for(let U=0,J=He.length;U<J;U++){let ne=L(He[U],V[U],de);le(ne.x,ne.y,-ye),re===0&&O.push(ne)}re===0&&se.push(O)}}K=bi.triangulateShape(ce,se)}let W=K.length,Z=g+x;for(let ce=0;ce<F;ce++){let se=f?L(w[ce],Y[ce],Z):w[ce];y?(R.copy(M.normals[0]).multiplyScalar(se.x),E.copy(M.binormals[0]).multiplyScalar(se.y),C.copy(b[0]).add(R).add(E),le(C.x,C.y,C.z)):le(se.x,se.y,0)}for(let ce=1;ce<=u;ce++)for(let se=0;se<F;se++){let oe=f?L(w[se],Y[se],Z):w[se];y?(R.copy(M.normals[ce]).multiplyScalar(oe.x),E.copy(M.binormals[ce]).multiplyScalar(oe.y),C.copy(b[ce]).add(R).add(E),le(C.x,C.y,C.z)):le(oe.x,oe.y,d/u*ce)}for(let ce=m-1;ce>=0;ce--){let se=ce/m,oe=h*Math.cos(se*Math.PI/2),re=g*Math.sin(se*Math.PI/2)+x;for(let ye=0,de=I.length;ye<de;ye++){let fe=L(I[ye],B[ye],re);le(fe.x,fe.y,d+oe)}for(let ye=0,de=_.length;ye<de;ye++){let fe=_[ye];V=H[ye];for(let Ve=0,He=fe.length;Ve<He;Ve++){let O=L(fe[Ve],V[Ve],re);y?le(O.x,O.y+b[u-1].y,b[u-1].x+oe):le(O.x,O.y,d+oe)}}}G(),X();function G(){let ce=s.length/3;if(f){let se=0,oe=F*se;for(let re=0;re<W;re++){let ye=K[re];he(ye[2]+oe,ye[1]+oe,ye[0]+oe)}se=u+m*2,oe=F*se;for(let re=0;re<W;re++){let ye=K[re];he(ye[0]+oe,ye[1]+oe,ye[2]+oe)}}else{for(let se=0;se<W;se++){let oe=K[se];he(oe[2],oe[1],oe[0])}for(let se=0;se<W;se++){let oe=K[se];he(oe[0]+F*u,oe[1]+F*u,oe[2]+F*u)}}i.addGroup(ce,s.length/3-ce,0)}function X(){let ce=s.length/3,se=0;te(I,se),se+=I.length;for(let oe=0,re=_.length;oe<re;oe++){let ye=_[oe];te(ye,se),se+=ye.length}i.addGroup(ce,s.length/3-ce,1)}function te(ce,se){let oe=ce.length;for(;--oe>=0;){let re=oe,ye=oe-1;ye<0&&(ye=ce.length-1);for(let de=0,fe=u+m*2;de<fe;de++){let Ve=F*de,He=F*(de+1),O=se+re+Ve,U=se+ye+Ve,J=se+ye+He,ne=se+re+He;me(O,U,J,ne)}}}function le(ce,se,oe){c.push(ce),c.push(se),c.push(oe)}function he(ce,se,oe){De(ce),De(se),De(oe);let re=s.length/3,ye=v.generateTopUV(i,s,re-3,re-2,re-1);z(ye[0]),z(ye[1]),z(ye[2])}function me(ce,se,oe,re){De(ce),De(se),De(re),De(se),De(oe),De(re);let ye=s.length/3,de=v.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);z(de[0]),z(de[1]),z(de[3]),z(de[1]),z(de[2]),z(de[3])}function De(ce){s.push(c[ce*3+0]),s.push(c[ce*3+1]),s.push(c[ce*3+2])}function z(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Sm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ja[s.type]().fromJSON(s)),new n(i,e.options)}},Em={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new ae(r,o),new ae(a,c),new ae(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],h=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-d),new ae(f,1-g),new ae(x,1-p)]:[new ae(a,1-c),new ae(u,1-d),new ae(h,1-g),new ae(m,1-p)]}};function Sm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var li=class n extends Ke{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new k,f=new ae,h=new k,g=new k,x=new k,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let v=0;v<=t;v++){let b=i+v*u*s,y=Math.sin(b),M=Math.cos(b);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*y,d.y=e[E].y,d.z=e[E].x*M,o.push(d.x,d.y,d.z),f.x=v/t,f.y=E/(e.length-1),a.push(f.x,f.y);let R=c[3*E+0]*y,C=c[3*E+1],A=c[3*E+0]*M;l.push(R,C,A)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,M=y,E=y+e.length,R=y+e.length+1,C=y+1;r.push(M,E,C),r.push(R,C,E)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Bo=class n extends Ja{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gt=class n extends Ke{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,f=t/c,h=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let b=0;b<l;b++){let y=b*d-r;g.push(y,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let b=v+l*p,y=v+l*(p+1),M=v+1+l*(p+1),E=v+1+l*p;h.push(b,y,E),h.push(y,M,E)}this.setIndex(h),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ls=class n extends Ke{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,f=(t-e)/s,h=new k,g=new ae;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;h.x=d*Math.cos(p),h.y=d*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,b=v,y=v+i+1,M=v+i+2,E=v+1;a.push(b,y,E),a.push(y,M,E)}}this.setIndex(a),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ds=class n extends Ke{constructor(e=new Pt([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function l(u){let d=s.length/3,f=u.extractPoints(t),h=f.shape,g=f.holes;bi.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];bi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=bi.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];h=h.concat(v)}for(let m=0,p=h.length;m<p;m++){let v=h[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],b=v[0]+d,y=v[1]+d,M=v[2]+d;i.push(b,y,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wm(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function wm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var kt=class n extends Ke{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new k,f=new k,h=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],b=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let E=M/t;d.x=-e*Math.cos(s+E*r)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(s+E*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(E+y,1-b),v.push(l++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let b=u[p][v+1],y=u[p][v],M=u[p+1][v],E=u[p+1][v+1];(p!==0||o>0)&&h.push(b,y,E),(p!==i-1||c<Math.PI)&&h.push(y,M,E)}this.setIndex(h),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lt=class n extends Ke{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new k,d=new k,f=new k;for(let h=0;h<=i;h++)for(let g=0;g<=s;g++){let x=g/s*r,m=h/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=s;g++){let x=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,v=(s+1)*h+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var hi=class n extends Ke{constructor(e=new Do(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new ae,u=new k,d=[],f=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(h,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),v(),p()}function m(b){u=e.getPointAt(b/t,u);let y=o.normals[b],M=o.binormals[b];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,C=Math.sin(R),A=-Math.cos(R);c.x=A*y.x+C*M.x,c.y=A*y.y+C*M.y,c.z=A*y.z+C*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let M=(s+1)*(b-1)+(y-1),E=(s+1)*b+(y-1),R=(s+1)*b+y,C=(s+1)*(b-1)+y;g.push(M,E,C),g.push(E,R,C)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)l.x=b/t,l.y=y/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Xe=class extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oo=class extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ba(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends Us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=e,a=2*t-i;break;case gh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mh:o=e,c=2*i-t;break;case gh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-h)*m+(1.5+h)*x+.5*g,y=h*m-h*x;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+v*o[l+M]+b*o[c+M]+y*o[d+M];return r}},nc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},ic=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Tm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,f=d-i,h=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Va;var hs=class extends kn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=xo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="color";var rc=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="number";var oc=class extends Us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ho=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends kn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=xo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};ac.prototype.ValueTypeName="vector";var cc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rf=new cc,lc=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fs=class extends Ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dh=new We,dd=new k,fd=new k,hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pd=new We,ho=new k,fh=new k,bh=class extends hc{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),i.position.copy(ho),fh.copy(i.position),fh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fh),i.updateMatrixWorld(),s.makeTranslation(-ho.x,-ho.y,-ho.z),pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd,i.coordinateSystem,i.reversedDepth)}},wi=class extends Ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ns=class extends wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends hc{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var uc=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vh="\\[\\]\\.:\\/",Am=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",Rm="[^"+Vh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Im=/(WCOD+)?/.source.replace("WCOD",Rm),Pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Dm=new RegExp("^"+Cm+Im+Pm+Lm+"$"),Um=["material","materials","bones","map"],Sh=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Dm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Sh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z2=new Float32Array(1);function Wh(n,e,t,i){let s=Fm(i);switch(t){case Dh:return n*e;case Ic:return n*e/s.components*s.byteLength;case Pc:return n*e/s.components*s.byteLength;case Ur:return n*e*2/s.components*s.byteLength;case Lc:return n*e*2/s.components*s.byteLength;case Uh:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case Dc:return n*e*4/s.components*s.byteLength;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Bc:return Math.max(n,16)*Math.max(e,8)/4;case Uc:case Nc:return Math.max(n,8)*Math.max(e,8)/2;case Oc:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ol:case al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fm(n){switch(n){case ui:case Ch:return{byteLength:1,components:1};case Pr:case Ih:case Ai:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case ds:case Ac:case di:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vm(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],x=d[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let x=d[h];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p1=`vec3 transformedNormal = objectNormal;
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
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",_1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U1=`uniform bool receiveShadow;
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
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H1=`PhysicalMaterial material;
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
#endif`,k1=`struct PhysicalMaterial {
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
}`,V1=`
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j1=`#if defined( USE_POINTS_UV )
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
#endif`,Q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,ux=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,px=`#define TOON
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
}`,mx=`#define TOON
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
}`,gx=`uniform float size;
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:$m,batching_pars_vertex:Km,batching_vertex:jm,begin_vertex:Qm,beginnormal_vertex:e1,bsdfs:t1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:s1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:c1,color_pars_fragment:l1,color_pars_vertex:h1,color_vertex:u1,common:d1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:p1,displacementmap_pars_vertex:m1,displacementmap_vertex:g1,emissivemap_fragment:x1,emissivemap_pars_fragment:v1,colorspace_fragment:y1,colorspace_pars_fragment:_1,envmap_fragment:M1,envmap_common_pars_fragment:b1,envmap_pars_fragment:E1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:F1,envmap_vertex:w1,fog_vertex:T1,fog_pars_vertex:A1,fog_fragment:R1,fog_pars_fragment:C1,gradientmap_pars_fragment:I1,lightmap_pars_fragment:P1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:D1,lights_pars_begin:U1,lights_toon_fragment:N1,lights_toon_pars_fragment:B1,lights_phong_fragment:O1,lights_phong_pars_fragment:z1,lights_physical_fragment:H1,lights_physical_pars_fragment:k1,lights_fragment_begin:V1,lights_fragment_maps:G1,lights_fragment_end:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:K1,map_particle_pars_fragment:j1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:xg,premultiplied_alpha_fragment:vg,project_vertex:yg,dithering_fragment:_g,dithering_pars_fragment:Mg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:wg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Ig,skinnormal_vertex:Pg,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ug,tonemapping_pars_fragment:Fg,transmission_fragment:Ng,transmission_pars_fragment:Bg,uv_pars_fragment:Og,uv_pars_vertex:zg,uv_vertex:Hg,worldpos_vertex:kg,background_vert:Vg,background_frag:Gg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:Zg,depth_frag:Jg,distanceRGBA_vert:$g,distanceRGBA_frag:Kg,equirect_vert:jg,equirect_frag:Qg,linedashed_vert:ex,linedashed_frag:tx,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ox,meshmatcap_frag:ax,meshnormal_vert:cx,meshnormal_frag:lx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:fx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:xx,shadow_vert:vx,shadow_frag:yx,sprite_vert:_x,sprite_frag:Mx},Se={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ri={basic:{uniforms:fn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:fn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:fn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:fn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:fn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:fn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:fn([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:fn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:fn([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:fn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:fn([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:fn([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:fn([Se.lights,Se.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ri.physical={uniforms:fn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var hl={r:0,b:0,g:0},Vs=new In,bx=new We;function Ex(n,e,t,i,s,r,o){let a=new Ce(0),c=r===!0?0:1,l,u,d=null,f=0,h=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1,M=g(b);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Go)?(u===void 0&&(u=new we(new Qe(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:ks(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Vs.copy(y.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(Vs)),u.material.toneMapped=ut.getTransfer(M.colorSpace)!==mt,(d!==M||f!==M.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,f=M.version,h=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new we(new gt(2,2),new Et({name:"BackgroundMaterial",uniforms:ks(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(hl,Hh(n)),i.buffers.color.setClear(hl.r,hl.g,hl.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:m,dispose:v}}function Sx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(w,_,S,T,P){let I=!1,L=d(T,S,_);r!==L&&(r=L,l(r.object)),I=h(w,T,S,P),I&&g(w,T,S,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,y(w,_,S,T),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function d(w,_,S){let T=S.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let I=P[_.id];I===void 0&&(I={},P[_.id]=I);let L=I[T];return L===void 0&&(L=f(c()),I[T]=L),L}function f(w){let _=[],S=[],T=[];for(let P=0;P<t;P++)_[P]=0,S[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:S,attributeDivisors:T,object:w,attributes:{},index:null}}function h(w,_,S,T){let P=r.attributes,I=_.attributes,L=0,F=S.getAttributes();for(let D in F)if(F[D].location>=0){let H=P[D],V=I[D];if(V===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;L++}return r.attributesNum!==L||r.index!==T}function g(w,_,S,T){let P={},I=_.attributes,L=0,F=S.getAttributes();for(let D in F)if(F[D].location>=0){let H=I[D];H===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(H=w.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),P[D]=V,L++}r.attributes=P,r.attributesNum=L,r.index=T}function x(){let w=r.newAttributes;for(let _=0,S=w.length;_<S;_++)w[_]=0}function m(w){p(w,0)}function p(w,_){let S=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;S[w]=1,T[w]===0&&(n.enableVertexAttribArray(w),T[w]=1),P[w]!==_&&(n.vertexAttribDivisor(w,_),P[w]=_)}function v(){let w=r.newAttributes,_=r.enabledAttributes;for(let S=0,T=_.length;S<T;S++)_[S]!==w[S]&&(n.disableVertexAttribArray(S),_[S]=0)}function b(w,_,S,T,P,I,L){L===!0?n.vertexAttribIPointer(w,_,S,P,I):n.vertexAttribPointer(w,_,S,T,P,I)}function y(w,_,S,T){x();let P=T.attributes,I=S.getAttributes(),L=_.defaultAttributeValues;for(let F in I){let D=I[F];if(D.location>=0){let B=P[F];if(B===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){let H=B.normalized,V=B.itemSize,Y=e.get(B);if(Y===void 0)continue;let K=Y.buffer,W=Y.type,Z=Y.bytesPerElement,G=W===n.INT||W===n.UNSIGNED_INT||B.gpuType===Ac;if(B.isInterleavedBufferAttribute){let X=B.data,te=X.stride,le=B.offset;if(X.isInstancedInterleavedBuffer){for(let he=0;he<D.locationSize;he++)p(D.location+he,X.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<D.locationSize;he++)m(D.location+he);n.bindBuffer(n.ARRAY_BUFFER,K);for(let he=0;he<D.locationSize;he++)b(D.location+he,V/D.locationSize,W,H,te*Z,(le+V/D.locationSize*he)*Z,G)}else{if(B.isInstancedBufferAttribute){for(let X=0;X<D.locationSize;X++)p(D.location+X,B.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let X=0;X<D.locationSize;X++)m(D.location+X);n.bindBuffer(n.ARRAY_BUFFER,K);for(let X=0;X<D.locationSize;X++)b(D.location+X,V/D.locationSize,W,H,V*Z,V/D.locationSize*X*Z,G)}}else if(L!==void 0){let H=L[F];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(D.location,H);break;case 3:n.vertexAttrib3fv(D.location,H);break;case 4:n.vertexAttrib4fv(D.location,H);break;default:n.vertexAttrib1fv(D.location,H)}}}}v()}function M(){C();for(let w in i){let _=i[w];for(let S in _){let T=_[S];for(let P in T)u(T[P].object),delete T[P];delete _[S]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;let _=i[w.id];for(let S in _){let T=_[S];for(let P in T)u(T[P].object),delete T[P];delete _[S]}delete i[w.id]}function R(w){for(let _ in i){let S=i[_];if(S[w.id]===void 0)continue;let T=S[w.id];for(let P in T)u(T[P].object),delete T[P];delete S[w.id]}}function C(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function wx(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];t.update(h,i,1)}function c(l,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Zn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ui&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==di&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:M,maxSamples:E}}function Ax(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Yn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||s;return s=f,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,b=v*4,y=p.clippingState||null;c.value=y,y=u(g,f,b,h);for(let M=0;M!==b;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=h+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=h;b!==x;++b,y+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Rx(n){let e=new WeakMap;function t(o,a){return a===Sc?o.mapping=Os:a===wc&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sc||a===wc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Za(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Nr=4,of=[.125,.215,.35,.446,.526,.582],Xs=20,Xh=new Ns,af=new Ce,qh=null,Yh=0,Zh=0,Jh=!1,Ws=(1+Math.sqrt(5))/2,Fr=1/Ws,cf=[new k(-Ws,Fr,0),new k(Ws,Fr,0),new k(-Fr,0,Ws),new k(Fr,0,Ws),new k(0,Ws,-Fr),new k(0,Ws,Fr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Cx=new k,Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Cx}=r;qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qh,Yh,Zh),this._renderer.xr.enabled=Jh,e.scissorTest=!1,ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Ai,format:Zn,colorSpace:Cs,depthBuffer:!1},s=lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ix(r)),this._blurMaterial=Px(r,e,t)}return s}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,Xh)}_sceneToCubeUV(e,t,i,s,r){let c=new Gt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(af),d.toneMapping=Xi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new pt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new we(new Qe,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(af),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let M=this._cubeSize;ul(s,y*M,b>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Os||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ul(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Xh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cf[(s-r-1)%cf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new we(this._lodPlanes[s],l),f=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Xs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Xs;m>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xs}`);let p=[],v=0;for(let R=0;R<Xs;++R){let C=R/x,A=Math.exp(-C*C/2);p.push(A),R===0?v+=A:R<m&&(v+=2*A)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let y=this._sizeLods[s],M=3*y*(s>b-Nr?s-b+Nr:0),E=4*(this._cubeSize-y);ul(t,M,E,3*y,2*y),c.setRenderTarget(t),c.render(d,Xh)}};function Ix(n){let e=[],t=[],i=[],s=n,r=n-Nr+1+of.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Nr?c=of[o-n+Nr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*h),b=new Float32Array(m*g*h),y=new Float32Array(p*g*h);for(let E=0;E<h;E++){let R=E%3*2/3-1,C=E>2?0:-1,A=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(A,x*g*E),b.set(f,m*g*E);let w=[E,E,E,E,E,E];y.set(w,p*g*E)}let M=new Ke;M.setAttribute("position",new ot(v,x)),M.setAttribute("uv",new ot(b,m)),M.setAttribute("faceIndex",new ot(y,p)),e.push(M),s>Nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lf(n,e,t){let i=new Cn(n,e,t);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ul(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Px(n,e,t){let i=new Float32Array(Xs),s=new k(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function hf(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function uf(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function Lx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sc||c===wc,u=c===Os||c===zs;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Or(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(t===null&&(t=new Or(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Dx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ux(n,e,t,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let h=r.get(f);h&&(e.remove(h),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let h in f)e.update(f[h],n.ARRAY_BUFFER)}function l(d){let f=[],h=d.index,g=d.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let b=0,y=v.length;b<y;b+=3){let M=v[b+0],E=v[b+1],R=v[b+2];f.push(M,E,E,R,R,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let M=b+0,E=b+1,R=b+2;f.push(M,E,E,R,R,M)}}else return;let m=new(zh(f)?So:Eo)(f,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let f=r.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Fx(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*o),t.update(h,i,1)}function l(f,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,f*o,g),t.update(h,i,g))}function u(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function d(f,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=h[v]*x[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Nx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Bx(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let A=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;h===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*M*4*d),R=new Mo(E,y,M,d);R.type=di,R.needsUpdate=!0;let C=b*4;for(let w=0;w<d;w++){let _=m[w],S=p[w],T=v[w],P=y*M*4*w;for(let I=0;I<_.count;I++){let L=I*C;h===!0&&(s.fromBufferAttribute(_,I),E[P+L+0]=s.x,E[P+L+1]=s.y,E[P+L+2]=s.z,E[P+L+3]=0),g===!0&&(s.fromBufferAttribute(S,I),E[P+L+4]=s.x,E[P+L+5]=s.y,E[P+L+6]=s.z,E[P+L+7]=0),x===!0&&(s.fromBufferAttribute(T,I),E[P+L+8]=s.x,E[P+L+9]=s.y,E[P+L+10]=s.z,E[P+L+11]=T.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new ae(y,M)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ox(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var If=new _n,df=new Ao(1,1),Pf=new Mo,Lf=new Xa,Df=new To,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),xf=new Float32Array(4);function zr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pl(n,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Gx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;xf.set(i),n.uniformMatrix2fv(this.addr,!1,xf),Jt(t,i)}}function Wx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;gf.set(i),n.uniformMatrix3fv(this.addr,!1,gf),Jt(t,i)}}function Xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;mf.set(i),n.uniformMatrix4fv(this.addr,!1,mf),Jt(t,i)}}function qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function Zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function $x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(df.compareFunction=Nh,r=df):r=If,t.setTexture2D(e||r,s)}function tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lf,s)}function nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Df,s)}function iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pf,s)}function sv(n){switch(n){case 5126:return zx;case 35664:return Hx;case 35665:return kx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return $x;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(n,e){n.uniform1fv(this.addr,e)}function ov(n,e){let t=zr(e,this.size,2);n.uniform2fv(this.addr,t)}function av(n,e){let t=zr(e,this.size,3);n.uniform3fv(this.addr,t)}function cv(n,e){let t=zr(e,this.size,4);n.uniform4fv(this.addr,t)}function lv(n,e){let t=zr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hv(n,e){let t=zr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uv(n,e){let t=zr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dv(n,e){n.uniform1iv(this.addr,e)}function fv(n,e){n.uniform2iv(this.addr,e)}function pv(n,e){n.uniform3iv(this.addr,e)}function mv(n,e){n.uniform4iv(this.addr,e)}function gv(n,e){n.uniform1uiv(this.addr,e)}function xv(n,e){n.uniform2uiv(this.addr,e)}function vv(n,e){n.uniform3uiv(this.addr,e)}function yv(n,e){n.uniform4uiv(this.addr,e)}function _v(n,e,t){let i=this.cache,s=e.length,r=pl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||If,r[o])}function Mv(n,e,t){let i=this.cache,s=e.length,r=pl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Lf,r[o])}function bv(n,e,t){let i=this.cache,s=e.length,r=pl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Df,r[o])}function Ev(n,e,t){let i=this.cache,s=e.length,r=pl(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Pf,r[o])}function Sv(n){switch(n){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return cv;case 35674:return lv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return vv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Ev}}var Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},$h=/(\w+)(\])?(\[|\.)?/g;function vf(n,e){n.seq.push(e),n.map[e.id]=e}function wv(n,e,t){let i=n.name,s=i.length;for($h.lastIndex=0;;){let r=$h.exec(i),o=$h.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vf(t,l===void 0?new Kh(a,n,e):new jh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Qh(a),vf(t,d)),t=d}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);wv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function yf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Tv=37297,Av=0;function Rv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _f=new et;function Cv(n){ut._getMatrix(_f,ut.workingColorSpace,n);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case vo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Rv(n.getShaderSource(e),a)}else return r}function Iv(n,e){let t=Cv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Pv(n,e){let t;switch(e){case Fd:t="Linear";break;case Nd:t="Reinhard";break;case Bd:t="Cineon";break;case Od:t="ACESFilmic";break;case Ec:t="AgX";break;case Hd:t="Neutral";break;case zd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new k;function Lv(){ut.getLuminanceCoefficients(dl);let n=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function Uv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $o(n){return n!==""}function bf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ef(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(n){return n.replace(Nv,Ov)}var Bv=new Map;function Ov(n,e){let t=tt[e];if(t===void 0){let i=Bv.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(n){return n.replace(zv,Hv)}function Hv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function kv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ko?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Vv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case zs:e="ENVMAP_TYPE_CUBE";break;case Go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function Wv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Dd:e="ENVMAP_BLENDING_MIX";break;case Ud:e="ENVMAP_BLENDING_ADD";break}return e}function Xv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function qv(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=kv(t),l=Vv(t),u=Gv(t),d=Wv(t),f=Xv(t),h=Dv(t),g=Uv(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),p.length>0&&(p+=`
`)):(m=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=eu(o),o=bf(o,t),o=Ef(o,t),a=eu(a),a=bf(a,t),a=Ef(a,t),o=Sf(o),a=Sf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+o,y=v+p+a,M=yf(s,s.VERTEX_SHADER,b),E=yf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(_){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",I=S.trim(),L=T.trim(),F=P.trim(),D=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,E);else{let H=Mf(s,M,"vertex"),V=Mf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+I+`
`+H+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||F==="")&&(B=!1);B&&(_.diagnostics={runnable:D,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(M),s.deleteShader(E),C=new Br(s,x),A=Fv(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Tv)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var Yv=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nu(e),t.set(e,i)),i}},nu=class{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}};function Zv(n,e,t,i,s,r,o){let a=new bo,c=new tu,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,w,_,S,T){let P=S.fog,I=T.geometry,L=A.isMeshStandardMaterial?S.environment:null,F=(A.isMeshStandardMaterial?t:e).get(A.envMap||L),D=F&&F.mapping===Go?F.image.height:null,B=g[A.type];A.precision!==null&&(h=s.getMaxPrecision(A.precision),h!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",h,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=H!==void 0?H.length:0,Y=0;I.morphAttributes.position!==void 0&&(Y=1),I.morphAttributes.normal!==void 0&&(Y=2),I.morphAttributes.color!==void 0&&(Y=3);let K,W,Z,G;if(B){let ft=Ri[B];K=ft.vertexShader,W=ft.fragmentShader}else K=A.vertexShader,W=A.fragmentShader,c.update(A),Z=c.getVertexShaderID(A),G=c.getFragmentShaderID(A);let X=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),le=T.isInstancedMesh===!0,he=T.isBatchedMesh===!0,me=!!A.map,De=!!A.matcap,z=!!F,ce=!!A.aoMap,se=!!A.lightMap,oe=!!A.bumpMap,re=!!A.normalMap,ye=!!A.displacementMap,de=!!A.emissiveMap,fe=!!A.metalnessMap,Ve=!!A.roughnessMap,He=A.anisotropy>0,O=A.clearcoat>0,U=A.dispersion>0,J=A.iridescence>0,ne=A.sheen>0,pe=A.transmission>0,ie=He&&!!A.anisotropyMap,Ue=O&&!!A.clearcoatMap,ge=O&&!!A.clearcoatNormalMap,Ne=O&&!!A.clearcoatRoughnessMap,Be=J&&!!A.iridescenceMap,xe=J&&!!A.iridescenceThicknessMap,Re=ne&&!!A.sheenColorMap,Je=ne&&!!A.sheenRoughnessMap,ze=!!A.specularMap,Te=!!A.specularColorMap,it=!!A.specularIntensityMap,q=pe&&!!A.transmissionMap,Me=pe&&!!A.thicknessMap,be=!!A.gradientMap,Le=!!A.alphaMap,ve=A.alphaTest>0,ue=!!A.alphaHash,Oe=!!A.extensions,je=Xi;A.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(je=n.toneMapping);let Tt={shaderID:B,shaderType:A.type,shaderName:A.name,vertexShader:K,fragmentShader:W,defines:A.defines,customVertexShaderID:Z,customFragmentShaderID:G,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:h,batching:he,batchingColor:he&&T._colorsTexture!==null,instancing:le,instancingColor:le&&T.instanceColor!==null,instancingMorph:le&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Cs,alphaToCoverage:!!A.alphaToCoverage,map:me,matcap:De,envMap:z,envMapMode:z&&F.mapping,envMapCubeUVHeight:D,aoMap:ce,lightMap:se,bumpMap:oe,normalMap:re,displacementMap:f&&ye,emissiveMap:de,normalMapObjectSpace:re&&A.normalMapType===Gd,normalMapTangentSpace:re&&A.normalMapType===cl,metalnessMap:fe,roughnessMap:Ve,anisotropy:He,anisotropyMap:ie,clearcoat:O,clearcoatMap:Ue,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ne,dispersion:U,iridescence:J,iridescenceMap:Be,iridescenceThicknessMap:xe,sheen:ne,sheenColorMap:Re,sheenRoughnessMap:Je,specularMap:ze,specularColorMap:Te,specularIntensityMap:it,transmission:pe,transmissionMap:q,thicknessMap:Me,gradientMap:be,opaque:A.transparent===!1&&A.blending===As&&A.alphaToCoverage===!1,alphaMap:Le,alphaTest:ve,alphaHash:ue,combine:A.combine,mapUv:me&&x(A.map.channel),aoMapUv:ce&&x(A.aoMap.channel),lightMapUv:se&&x(A.lightMap.channel),bumpMapUv:oe&&x(A.bumpMap.channel),normalMapUv:re&&x(A.normalMap.channel),displacementMapUv:ye&&x(A.displacementMap.channel),emissiveMapUv:de&&x(A.emissiveMap.channel),metalnessMapUv:fe&&x(A.metalnessMap.channel),roughnessMapUv:Ve&&x(A.roughnessMap.channel),anisotropyMapUv:ie&&x(A.anisotropyMap.channel),clearcoatMapUv:Ue&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Je&&x(A.sheenRoughnessMap.channel),specularMapUv:ze&&x(A.specularMap.channel),specularColorMapUv:Te&&x(A.specularColorMap.channel),specularIntensityMapUv:it&&x(A.specularIntensityMap.channel),transmissionMapUv:q&&x(A.transmissionMap.channel),thicknessMapUv:Me&&x(A.thicknessMap.channel),alphaMapUv:Le&&x(A.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(re||He),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(me||Le),fog:!!P,useFog:A.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:T.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Y,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:me&&A.map.isVideoTexture===!0&&ut.getTransfer(A.map.colorSpace)===mt,decodeVideoTextureEmissive:de&&A.emissiveMap.isVideoTexture===!0&&ut.getTransfer(A.emissiveMap.colorSpace)===mt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===tn,flipSided:A.side===sn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Oe&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&A.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function p(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let _ in A.defines)w.push(_),w.push(A.defines[_]);return A.isRawShaderMaterial===!1&&(v(w,A),b(w,A),w.push(n.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function v(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function b(A,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){let w=g[A.type],_;if(w){let S=Ri[w];_=ll.clone(S.uniforms)}else _=A.uniforms;return _}function M(A,w){let _;for(let S=0,T=u.length;S<T;S++){let P=u[S];if(P.cacheKey===w){_=P,++_.usedTimes;break}}return _===void 0&&(_=new qv(n,w,A,r),u.push(_)),_}function E(A){if(--A.usedTimes===0){let w=u.indexOf(A);u[w]=u[u.length-1],u.pop(),A.destroy()}}function R(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:C}}function Jv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $v(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Af(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,f,h,g,x,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,f,h,g,x,m){let p=o(d,f,h,g,x,m);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(d,f,h,g,x,m){let p=o(d,f,h,g,x,m);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||$v),i.length>1&&i.sort(f||Tf),s.length>1&&s.sort(f||Tf)}function u(){for(let d=e,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Kv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Af,n.set(i,[o])):s>=r.length?(o=new Af,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ce};break;case"SpotLight":t={position:new k,direction:new k,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Qv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ey=0;function ty(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ny(n){let e=new jv,t=Qv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new We,o=new We;function a(l){let u=0,d=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,v=0,b=0,y=0,M=0,E=0,R=0;l.sort(ty);for(let A=0,w=l.length;A<w;A++){let _=l[A],S=_.color,T=_.intensity,P=_.distance,I=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)u+=S.r*T,d+=S.g*T,f+=S.b*T;else if(_.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(_.sh.coefficients[L],T);R++}else if(_.isDirectionalLight){let L=e.get(_);if(L.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let F=_.shadow,D=t.get(_);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.directionalShadow[h]=D,i.directionalShadowMap[h]=I,i.directionalShadowMatrix[h]=_.shadow.matrix,v++}i.directional[h]=L,h++}else if(_.isSpotLight){let L=e.get(_);L.position.setFromMatrixPosition(_.matrixWorld),L.color.copy(S).multiplyScalar(T),L.distance=P,L.coneCos=Math.cos(_.angle),L.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),L.decay=_.decay,i.spot[x]=L;let F=_.shadow;if(_.map&&(i.spotLightMap[M]=_.map,M++,F.updateMatrices(_),_.castShadow&&E++),i.spotLightMatrix[x]=F.matrix,_.castShadow){let D=t.get(_);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=I,y++}x++}else if(_.isRectAreaLight){let L=e.get(_);L.color.copy(S).multiplyScalar(T),L.halfWidth.set(_.width*.5,0,0),L.halfHeight.set(0,_.height*.5,0),i.rectArea[m]=L,m++}else if(_.isPointLight){let L=e.get(_);if(L.color.copy(_.color).multiplyScalar(_.intensity),L.distance=_.distance,L.decay=_.decay,_.castShadow){let F=_.shadow,D=t.get(_);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=_.shadow.matrix,b++}i.point[g]=L,g++}else if(_.isHemisphereLight){let L=e.get(_);L.skyColor.copy(_.color).multiplyScalar(T),L.groundColor.copy(_.groundColor).multiplyScalar(T),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,C.directionalLength=h,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=R,i.version=ey++)}function c(l,u){let d=0,f=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let b=l[p];if(b.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Rf(n){let e=new ny(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function iy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rf(n),e.set(s,[a])):r>=o.length?(a=new Rf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`;function oy(n,e,t){let i=new Tr,s=new ae,r=new ae,o=new lt,a=new zo({depthPacking:Fh}),c=new ec,l={},u=t.maxTextureSize,d={[Oi]:sn,[sn]:Oi,[tn]:tn},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ko;let p=this.type;this.render=function(E,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let A=n.getRenderTarget(),w=n.getActiveCubeFace(),_=n.getActiveMipmapLevel(),S=n.state;S.setBlending(Wi),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let T=p!==Ti&&this.type===Ti,P=p===Ti&&this.type!==Ti;for(let I=0,L=E.length;I<L;I++){let F=E[I],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();if(s.multiply(B),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,D.mapSize.y=r.y)),D.map===null||T===!0||P===!0){let V=this.type!==Ti?{minFilter:Rn,magFilter:Rn}:{};D.map!==null&&D.map.dispose(),D.map=new Cn(s.x,s.y,V),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let H=D.getViewportCount();for(let V=0;V<H;V++){let Y=D.getViewport(V);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),S.viewport(o),D.updateMatrices(F,V),i=D.getFrustum(),y(R,C,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===Ti&&v(D,C),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(A,w,_)};function v(E,R){let C=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Cn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,C,f,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,C,h,x,null)}function b(E,R,C,A){let w=null,_=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(_!==void 0)w=_;else if(w=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let S=w.uuid,T=R.uuid,P=l[S];P===void 0&&(P={},l[S]=P);let I=P[T];I===void 0&&(I=w.clone(),P[T]=I,R.addEventListener("dispose",M)),w=I}if(w.visible=R.visible,w.wireframe=R.wireframe,A===Ti?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:d[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let S=n.properties.get(w);S.light=C}return w}function y(E,R,C,A,w){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let T=e.update(E),P=E.material;if(Array.isArray(P)){let I=T.groups;for(let L=0,F=I.length;L<F;L++){let D=I[L],B=P[D.materialIndex];if(B&&B.visible){let H=b(E,B,A,w);E.onBeforeShadow(n,E,R,C,T,H,D),n.renderBufferDirect(C,null,T,H,E,D),E.onAfterShadow(n,E,R,C,T,H,D)}}}else if(P.visible){let I=b(E,P,A,w);E.onBeforeShadow(n,E,R,C,T,I,null),n.renderBufferDirect(C,null,T,I,E,null),E.onAfterShadow(n,E,R,C,T,I,null)}}let S=E.children;for(let T=0,P=S.length;T<P;T++)y(S[T],R,C,A,w)}function M(E){E.target.removeEventListener("dispose",M);for(let C in l){let A=l[C],w=E.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var ay={[mc]:gc,[xc]:_c,[vc]:Mc,[Rs]:yc,[gc]:mc,[_c]:xc,[Mc]:vc,[yc]:Rs};function cy(n,e){function t(){let q=!1,Me=new lt,be=null,Le=new lt(0,0,0,0);return{setMask:function(ve){be!==ve&&!q&&(n.colorMask(ve,ve,ve,ve),be=ve)},setLocked:function(ve){q=ve},setClear:function(ve,ue,Oe,je,Tt){Tt===!0&&(ve*=je,ue*=je,Oe*=je),Me.set(ve,ue,Oe,je),Le.equals(Me)===!1&&(n.clearColor(ve,ue,Oe,je),Le.copy(Me))},reset:function(){q=!1,be=null,Le.set(-1,0,0,0)}}}function i(){let q=!1,Me=!1,be=null,Le=null,ve=null;return{setReversed:function(ue){if(Me!==ue){let Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Me=ue;let je=ve;ve=null,this.setClear(je)}},getReversed:function(){return Me},setTest:function(ue){ue?X(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(ue){be!==ue&&!q&&(n.depthMask(ue),be=ue)},setFunc:function(ue){if(Me&&(ue=ay[ue]),Le!==ue){switch(ue){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case xc:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case yc:n.depthFunc(n.GEQUAL);break;case _c:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=ue}},setLocked:function(ue){q=ue},setClear:function(ue){ve!==ue&&(Me&&(ue=1-ue),n.clearDepth(ue),ve=ue)},reset:function(){q=!1,be=null,Le=null,ve=null,Me=!1}}}function s(){let q=!1,Me=null,be=null,Le=null,ve=null,ue=null,Oe=null,je=null,Tt=null;return{setTest:function(ft){q||(ft?X(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(ft){Me!==ft&&!q&&(n.stencilMask(ft),Me=ft)},setFunc:function(ft,Ii,Mi){(be!==ft||Le!==Ii||ve!==Mi)&&(n.stencilFunc(ft,Ii,Mi),be=ft,Le=Ii,ve=Mi)},setOp:function(ft,Ii,Mi){(ue!==ft||Oe!==Ii||je!==Mi)&&(n.stencilOp(ft,Ii,Mi),ue=ft,Oe=Ii,je=Mi)},setLocked:function(ft){q=ft},setClear:function(ft){Tt!==ft&&(n.clearStencil(ft),Tt=ft)},reset:function(){q=!1,Me=null,be=null,Le=null,ve=null,ue=null,Oe=null,je=null,Tt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,M=null,E=null,R=new Ce(0,0,0),C=0,A=!1,w=null,_=null,S=null,T=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=F>=2);let B=null,H={},V=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),K=new lt().fromArray(V),W=new lt().fromArray(Y);function Z(q,Me,be,Le){let ve=new Uint8Array(4),ue=n.createTexture();n.bindTexture(q,ue),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<be;Oe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(Me+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ue}let G={};G[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(Rs),oe(!1),re(wh),X(n.CULL_FACE),ce(Wi);function X(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function te(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function le(q,Me){return d[q]!==Me?(n.bindFramebuffer(q,Me),d[q]=Me,q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function he(q,Me){let be=h,Le=!1;if(q){be=f.get(Me),be===void 0&&(be=[],f.set(Me,be));let ve=q.textures;if(be.length!==ve.length||be[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Oe=ve.length;ue<Oe;ue++)be[ue]=n.COLOR_ATTACHMENT0+ue;be.length=ve.length,Le=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Le=!0);Le&&n.drawBuffers(be)}function me(q){return g!==q?(n.useProgram(q),g=q,!0):!1}let De={[ls]:n.FUNC_ADD,[vd]:n.FUNC_SUBTRACT,[yd]:n.FUNC_REVERSE_SUBTRACT};De[_d]=n.MIN,De[Md]=n.MAX;let z={[bd]:n.ZERO,[Ed]:n.ONE,[fc]:n.SRC_COLOR,[za]:n.SRC_ALPHA,[Rd]:n.SRC_ALPHA_SATURATE,[pc]:n.DST_COLOR,[wd]:n.DST_ALPHA,[Sd]:n.ONE_MINUS_SRC_COLOR,[Ha]:n.ONE_MINUS_SRC_ALPHA,[Ad]:n.ONE_MINUS_DST_COLOR,[Td]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Id]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(q,Me,be,Le,ve,ue,Oe,je,Tt,ft){if(q===Wi){x===!0&&(te(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),q!==dc){if(q!==m||ft!==A){if((p!==ls||y!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,y=ls),ft)switch(q){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFunc(n.ONE,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,b=null,M=null,E=null,R.set(0,0,0),C=0,m=q,A=ft}return}ve=ve||Me,ue=ue||be,Oe=Oe||Le,(Me!==p||ve!==y)&&(n.blendEquationSeparate(De[Me],De[ve]),p=Me,y=ve),(be!==v||Le!==b||ue!==M||Oe!==E)&&(n.blendFuncSeparate(z[be],z[Le],z[ue],z[Oe]),v=be,b=Le,M=ue,E=Oe),(je.equals(R)===!1||Tt!==C)&&(n.blendColor(je.r,je.g,je.b,Tt),R.copy(je),C=Tt),m=q,A=!1}function se(q,Me){q.side===tn?te(n.CULL_FACE):X(n.CULL_FACE);let be=q.side===sn;Me&&(be=!be),oe(be),q.blending===As&&q.transparent===!1?ce(Wi):ce(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Le=q.stencilWrite;a.setTest(Le),Le&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),de(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(q){w!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),w=q)}function re(q){q!==md?(X(n.CULL_FACE),q!==_&&(q===wh?n.cullFace(n.BACK):q===gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),_=q}function ye(q){q!==S&&(L&&n.lineWidth(q),S=q)}function de(q,Me,be){q?(X(n.POLYGON_OFFSET_FILL),(T!==Me||P!==be)&&(n.polygonOffset(Me,be),T=Me,P=be)):te(n.POLYGON_OFFSET_FILL)}function fe(q){q?X(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function Ve(q){q===void 0&&(q=n.TEXTURE0+I-1),B!==q&&(n.activeTexture(q),B=q)}function He(q,Me,be){be===void 0&&(B===null?be=n.TEXTURE0+I-1:be=B);let Le=H[be];Le===void 0&&(Le={type:void 0,texture:void 0},H[be]=Le),(Le.type!==q||Le.texture!==Me)&&(B!==be&&(n.activeTexture(be),B=be),n.bindTexture(q,Me||G[q]),Le.type=q,Le.texture=Me)}function O(){let q=H[B];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function U(){try{n.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ne(){try{n.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{n.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ge(){try{n.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ne(){try{n.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{n.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{n.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Re(q){K.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),K.copy(q))}function Je(q){W.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),W.copy(q))}function ze(q,Me){let be=l.get(Me);be===void 0&&(be=new WeakMap,l.set(Me,be));let Le=be.get(q);Le===void 0&&(Le=n.getUniformBlockIndex(Me,q.name),be.set(q,Le))}function Te(q,Me){let Le=l.get(Me).get(q);c.get(Me)!==Le&&(n.uniformBlockBinding(Me,Le,q.__bindingPointIndex),c.set(Me,Le))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},B=null,H={},d={},f=new WeakMap,h=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,M=null,E=null,R=new Ce(0,0,0),C=0,A=!1,w=null,_=null,S=null,T=null,P=null,K.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:te,bindFramebuffer:le,drawBuffers:he,useProgram:me,setBlending:ce,setMaterial:se,setFlipSided:oe,setCullFace:re,setLineWidth:ye,setPolygonOffset:de,setScissorTest:fe,activeTexture:Ve,bindTexture:He,unbindTexture:O,compressedTexImage2D:U,compressedTexImage3D:J,texImage2D:Be,texImage3D:xe,updateUBOMapping:ze,uniformBlockBinding:Te,texStorage2D:ge,texStorage3D:Ne,texSubImage2D:ne,texSubImage3D:pe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ue,scissor:Re,viewport:Je,reset:it}}function ly(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,U){return h?new OffscreenCanvas(O,U):_o("canvas")}function x(O,U,J){let ne=1,pe=He(O);if((pe.width>J||pe.height>J)&&(ne=J/Math.max(pe.width,pe.height)),ne<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ie=Math.floor(ne*pe.width),Ue=Math.floor(ne*pe.height);d===void 0&&(d=g(ie,Ue));let ge=U?g(ie,Ue):d;return ge.width=ie,ge.height=Ue,ge.getContext("2d").drawImage(O,0,0,ie,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ie+"x"+Ue+")."),ge}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){n.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(O,U,J,ne,pe=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ie=U;if(U===n.RED&&(J===n.FLOAT&&(ie=n.R32F),J===n.HALF_FLOAT&&(ie=n.R16F),J===n.UNSIGNED_BYTE&&(ie=n.R8)),U===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.R8UI),J===n.UNSIGNED_SHORT&&(ie=n.R16UI),J===n.UNSIGNED_INT&&(ie=n.R32UI),J===n.BYTE&&(ie=n.R8I),J===n.SHORT&&(ie=n.R16I),J===n.INT&&(ie=n.R32I)),U===n.RG&&(J===n.FLOAT&&(ie=n.RG32F),J===n.HALF_FLOAT&&(ie=n.RG16F),J===n.UNSIGNED_BYTE&&(ie=n.RG8)),U===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RG8UI),J===n.UNSIGNED_SHORT&&(ie=n.RG16UI),J===n.UNSIGNED_INT&&(ie=n.RG32UI),J===n.BYTE&&(ie=n.RG8I),J===n.SHORT&&(ie=n.RG16I),J===n.INT&&(ie=n.RG32I)),U===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),J===n.UNSIGNED_INT&&(ie=n.RGB32UI),J===n.BYTE&&(ie=n.RGB8I),J===n.SHORT&&(ie=n.RGB16I),J===n.INT&&(ie=n.RGB32I)),U===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),J===n.UNSIGNED_INT&&(ie=n.RGBA32UI),J===n.BYTE&&(ie=n.RGBA8I),J===n.SHORT&&(ie=n.RGBA16I),J===n.INT&&(ie=n.RGBA32I)),U===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),U===n.RGBA){let Ue=pe?vo:ut.getTransfer(ne);J===n.FLOAT&&(ie=n.RGBA32F),J===n.HALF_FLOAT&&(ie=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ie=Ue===mt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(O,U){let J;return O?U===null||U===ds||U===Lr?J=n.DEPTH24_STENCIL8:U===di?J=n.DEPTH32F_STENCIL8:U===Pr&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===ds||U===Lr?J=n.DEPTH_COMPONENT24:U===di?J=n.DEPTH_COMPONENT32F:U===Pr&&(J=n.DEPTH_COMPONENT16),J}function M(O,U){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Rn&&O.minFilter!==_t?Math.log2(Math.max(U.width,U.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?U.mipmaps.length:1}function E(O){let U=O.target;U.removeEventListener("dispose",E),C(U),U.isVideoTexture&&u.delete(U)}function R(O){let U=O.target;U.removeEventListener("dispose",R),w(U)}function C(O){let U=i.get(O);if(U.__webglInit===void 0)return;let J=O.source,ne=f.get(J);if(ne){let pe=ne[U.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&A(O),Object.keys(ne).length===0&&f.delete(J)}i.remove(O)}function A(O){let U=i.get(O);n.deleteTexture(U.__webglTexture);let J=O.source,ne=f.get(J);delete ne[U.__cacheKey],o.memory.textures--}function w(O){let U=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(U.__webglFramebuffer[ne]))for(let pe=0;pe<U.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(U.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(U.__webglFramebuffer[ne]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[ne])}else{if(Array.isArray(U.__webglFramebuffer))for(let ne=0;ne<U.__webglFramebuffer.length;ne++)n.deleteFramebuffer(U.__webglFramebuffer[ne]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ne=0;ne<U.__webglColorRenderbuffer.length;ne++)U.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[ne]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let J=O.textures;for(let ne=0,pe=J.length;ne<pe;ne++){let ie=i.get(J[ne]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(J[ne])}i.remove(O)}let _=0;function S(){_=0}function T(){let O=_;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),_+=1,O}function P(O){let U=[];return U.push(O.wrapS),U.push(O.wrapT),U.push(O.wrapR||0),U.push(O.magFilter),U.push(O.minFilter),U.push(O.anisotropy),U.push(O.internalFormat),U.push(O.format),U.push(O.type),U.push(O.generateMipmaps),U.push(O.premultiplyAlpha),U.push(O.flipY),U.push(O.unpackAlignment),U.push(O.colorSpace),U.join()}function I(O,U){let J=i.get(O);if(O.isVideoTexture&&fe(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){let ne=O.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(J,O,U);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+U)}function L(O,U){let J=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){G(J,O,U);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+U)}function F(O,U){let J=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){G(J,O,U);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+U)}function D(O,U){let J=i.get(O);if(O.version>0&&J.__version!==O.version){X(J,O,U);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+U)}let B={[At]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[ka]:n.MIRRORED_REPEAT},H={[Rn]:n.NEAREST,[kd]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[_t]:n.LINEAR,[Tc]:n.LINEAR_MIPMAP_NEAREST,[Dt]:n.LINEAR_MIPMAP_LINEAR},V={[Wd]:n.NEVER,[$d]:n.ALWAYS,[Xd]:n.LESS,[Nh]:n.LEQUAL,[qd]:n.EQUAL,[Jd]:n.GEQUAL,[Yd]:n.GREATER,[Zd]:n.NOTEQUAL};function Y(O,U){if(U.type===di&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===_t||U.magFilter===Tc||U.magFilter===Wo||U.magFilter===Dt||U.minFilter===_t||U.minFilter===Tc||U.minFilter===Wo||U.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,B[U.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,B[U.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,B[U.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,H[U.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,H[U.minFilter]),U.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,V[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Rn||U.minFilter!==Wo&&U.minFilter!==Dt||U.type===di&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function K(O,U){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,U.addEventListener("dispose",E));let ne=U.source,pe=f.get(ne);pe===void 0&&(pe={},f.set(ne,pe));let ie=P(U);if(ie!==O.__cacheKey){pe[ie]===void 0&&(pe[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),pe[ie].usedTimes++;let Ue=pe[O.__cacheKey];Ue!==void 0&&(pe[O.__cacheKey].usedTimes--,Ue.usedTimes===0&&A(U)),O.__cacheKey=ie,O.__webglTexture=pe[ie].texture}return J}function W(O,U,J){return Math.floor(Math.floor(O/J)/U)}function Z(O,U,J,ne){let ie=O.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,J,ne,U.data);else{ie.sort((xe,Re)=>xe.start-Re.start);let Ue=0;for(let xe=1;xe<ie.length;xe++){let Re=ie[Ue],Je=ie[xe],ze=Re.start+Re.count,Te=W(Je.start,U.width,4),it=W(Re.start,U.width,4);Je.start<=ze+1&&Te===it&&W(Je.start+Je.count-1,U.width,4)===Te?Re.count=Math.max(Re.count,Je.start+Je.count-Re.start):(++Ue,ie[Ue]=Je)}ie.length=Ue+1;let ge=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,U.width);for(let xe=0,Re=ie.length;xe<Re;xe++){let Je=ie[xe],ze=Math.floor(Je.start/4),Te=Math.ceil(Je.count/4),it=ze%U.width,q=Math.floor(ze/U.width),Me=Te,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,it),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,it,q,Me,be,J,ne,U.data)}O.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function G(O,U,J){let ne=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ne=n.TEXTURE_3D);let pe=K(O,U),ie=U.source;t.bindTexture(ne,O.__webglTexture,n.TEXTURE0+J);let Ue=i.get(ie);if(ie.version!==Ue.__version||pe===!0){t.activeTexture(n.TEXTURE0+J);let ge=ut.getPrimaries(ut.workingColorSpace),Ne=U.colorSpace===qi?null:ut.getPrimaries(U.colorSpace),Be=U.colorSpace===qi||ge===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let xe=x(U.image,!1,s.maxTextureSize);xe=Ve(U,xe);let Re=r.convert(U.format,U.colorSpace),Je=r.convert(U.type),ze=b(U.internalFormat,Re,Je,U.colorSpace,U.isVideoTexture);Y(ne,U);let Te,it=U.mipmaps,q=U.isVideoTexture!==!0,Me=Ue.__version===void 0||pe===!0,be=ie.dataReady,Le=M(U,xe);if(U.isDepthTexture)ze=y(U.format===Dr,U.type),Me&&(q?t.texStorage2D(n.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,ze,xe.width,xe.height,0,Re,Je,null));else if(U.isDataTexture)if(it.length>0){q&&Me&&t.texStorage2D(n.TEXTURE_2D,Le,ze,it[0].width,it[0].height);for(let ve=0,ue=it.length;ve<ue;ve++)Te=it[ve],q?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Te.width,Te.height,Re,Je,Te.data):t.texImage2D(n.TEXTURE_2D,ve,ze,Te.width,Te.height,0,Re,Je,Te.data);U.generateMipmaps=!1}else q?(Me&&t.texStorage2D(n.TEXTURE_2D,Le,ze,xe.width,xe.height),be&&Z(U,xe,Re,Je)):t.texImage2D(n.TEXTURE_2D,0,ze,xe.width,xe.height,0,Re,Je,xe.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){q&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,ze,it[0].width,it[0].height,xe.depth);for(let ve=0,ue=it.length;ve<ue;ve++)if(Te=it[ve],U.format!==Zn)if(Re!==null)if(q){if(be)if(U.layerUpdates.size>0){let Oe=Wh(Te.width,Te.height,U.format,U.type);for(let je of U.layerUpdates){let Tt=Te.data.subarray(je*Oe/Te.data.BYTES_PER_ELEMENT,(je+1)*Oe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,je,Te.width,Te.height,1,Re,Tt)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Te.width,Te.height,xe.depth,Re,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,ze,Te.width,Te.height,xe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Te.width,Te.height,xe.depth,Re,Je,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,ze,Te.width,Te.height,xe.depth,0,Re,Je,Te.data)}else{q&&Me&&t.texStorage2D(n.TEXTURE_2D,Le,ze,it[0].width,it[0].height);for(let ve=0,ue=it.length;ve<ue;ve++)Te=it[ve],U.format!==Zn?Re!==null?q?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,Te.width,Te.height,Re,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Te.width,Te.height,Re,Je,Te.data):t.texImage2D(n.TEXTURE_2D,ve,ze,Te.width,Te.height,0,Re,Je,Te.data)}else if(U.isDataArrayTexture)if(q){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,ze,xe.width,xe.height,xe.depth),be)if(U.layerUpdates.size>0){let ve=Wh(xe.width,xe.height,U.format,U.type);for(let ue of U.layerUpdates){let Oe=xe.data.subarray(ue*ve/xe.data.BYTES_PER_ELEMENT,(ue+1)*ve/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,xe.width,xe.height,1,Re,Je,Oe)}U.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,Je,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Re,Je,xe.data);else if(U.isData3DTexture)q?(Me&&t.texStorage3D(n.TEXTURE_3D,Le,ze,xe.width,xe.height,xe.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,Je,xe.data)):t.texImage3D(n.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Re,Je,xe.data);else if(U.isFramebufferTexture){if(Me)if(q)t.texStorage2D(n.TEXTURE_2D,Le,ze,xe.width,xe.height);else{let ve=xe.width,ue=xe.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,ze,ve,ue,0,Re,Je,null),ve>>=1,ue>>=1}}else if(it.length>0){if(q&&Me){let ve=He(it[0]);t.texStorage2D(n.TEXTURE_2D,Le,ze,ve.width,ve.height)}for(let ve=0,ue=it.length;ve<ue;ve++)Te=it[ve],q?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Re,Je,Te):t.texImage2D(n.TEXTURE_2D,ve,ze,Re,Je,Te);U.generateMipmaps=!1}else if(q){if(Me){let ve=He(xe);t.texStorage2D(n.TEXTURE_2D,Le,ze,ve.width,ve.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Je,xe)}else t.texImage2D(n.TEXTURE_2D,0,ze,Re,Je,xe);m(U)&&p(ne),Ue.__version=ie.version,U.onUpdate&&U.onUpdate(U)}O.__version=U.version}function X(O,U,J){if(U.image.length!==6)return;let ne=K(O,U),pe=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+J);let ie=i.get(pe);if(pe.version!==ie.__version||ne===!0){t.activeTexture(n.TEXTURE0+J);let Ue=ut.getPrimaries(ut.workingColorSpace),ge=U.colorSpace===qi?null:ut.getPrimaries(U.colorSpace),Ne=U.colorSpace===qi||Ue===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Be=U.isCompressedTexture||U.image[0].isCompressedTexture,xe=U.image[0]&&U.image[0].isDataTexture,Re=[];for(let ue=0;ue<6;ue++)!Be&&!xe?Re[ue]=x(U.image[ue],!0,s.maxCubemapSize):Re[ue]=xe?U.image[ue].image:U.image[ue],Re[ue]=Ve(U,Re[ue]);let Je=Re[0],ze=r.convert(U.format,U.colorSpace),Te=r.convert(U.type),it=b(U.internalFormat,ze,Te,U.colorSpace),q=U.isVideoTexture!==!0,Me=ie.__version===void 0||ne===!0,be=pe.dataReady,Le=M(U,Je);Y(n.TEXTURE_CUBE_MAP,U);let ve;if(Be){q&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,it,Je.width,Je.height);for(let ue=0;ue<6;ue++){ve=Re[ue].mipmaps;for(let Oe=0;Oe<ve.length;Oe++){let je=ve[Oe];U.format!==Zn?ze!==null?q?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,je.width,je.height,ze,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,it,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,je.width,je.height,ze,Te,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,it,je.width,je.height,0,ze,Te,je.data)}}}else{if(ve=U.mipmaps,q&&Me){ve.length>0&&Le++;let ue=He(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,it,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Re[ue].width,Re[ue].height,ze,Te,Re[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,it,Re[ue].width,Re[ue].height,0,ze,Te,Re[ue].data);for(let Oe=0;Oe<ve.length;Oe++){let Tt=ve[Oe].image[ue].image;q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,Tt.width,Tt.height,ze,Te,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,it,Tt.width,Tt.height,0,ze,Te,Tt.data)}}else{q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ze,Te,Re[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,it,ze,Te,Re[ue]);for(let Oe=0;Oe<ve.length;Oe++){let je=ve[Oe];q?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,ze,Te,je.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,it,ze,Te,je.image[ue])}}}m(U)&&p(n.TEXTURE_CUBE_MAP),ie.__version=pe.version,U.onUpdate&&U.onUpdate(U)}O.__version=U.version}function te(O,U,J,ne,pe,ie){let Ue=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),Ne=b(J.internalFormat,Ue,ge,J.colorSpace),Be=i.get(U),xe=i.get(J);if(xe.__renderTarget=U,!Be.__hasExternalTextures){let Re=Math.max(1,U.width>>ie),Je=Math.max(1,U.height>>ie);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,ie,Ne,Re,Je,U.depth,0,Ue,ge,null):t.texImage2D(pe,ie,Ne,Re,Je,0,Ue,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,pe,xe.__webglTexture,0,ye(U)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,pe,xe.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(O,U,J){if(n.bindRenderbuffer(n.RENDERBUFFER,O),U.depthBuffer){let ne=U.depthTexture,pe=ne&&ne.isDepthTexture?ne.type:null,ie=y(U.stencilBuffer,pe),Ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=ye(U);de(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ie,U.width,U.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ie,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,ie,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,O)}else{let ne=U.textures;for(let pe=0;pe<ne.length;pe++){let ie=ne[pe],Ue=r.convert(ie.format,ie.colorSpace),ge=r.convert(ie.type),Ne=b(ie.internalFormat,Ue,ge,ie.colorSpace),Be=ye(U);J&&de(U)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ne,U.width,U.height):de(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Ne,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(O,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(U.depthTexture);ne.__renderTarget=U,(!ne.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),I(U.depthTexture,0);let pe=ne.__webglTexture,ie=ye(U);if(U.depthTexture.format===_r)de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(U.depthTexture.format===Dr)de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function me(O){let U=i.get(O),J=O.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==O.depthTexture){let ne=O.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ne){let pe=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ne.removeEventListener("dispose",pe)};ne.addEventListener("dispose",pe),U.__depthDisposeCallback=pe}U.__boundDepthTexture=ne}if(O.depthTexture&&!U.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let ne=O.texture.mipmaps;ne&&ne.length>0?he(U.__webglFramebuffer[0],O):he(U.__webglFramebuffer,O)}else if(J){U.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[ne]),U.__webglDepthbuffer[ne]===void 0)U.__webglDepthbuffer[ne]=n.createRenderbuffer(),le(U.__webglDepthbuffer[ne],O,!1);else{let pe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=U.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ie)}}else{let ne=O.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),le(U.__webglDepthbuffer,O,!1);else{let pe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(O,U,J){let ne=i.get(O);U!==void 0&&te(ne.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&me(O)}function z(O){let U=O.texture,J=i.get(O),ne=i.get(U);O.addEventListener("dispose",R);let pe=O.textures,ie=O.isWebGLCubeRenderTarget===!0,Ue=pe.length>1;if(Ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=U.version,o.memory.textures++),ie){J.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(U.mipmaps&&U.mipmaps.length>0){J.__webglFramebuffer[ge]=[];for(let Ne=0;Ne<U.mipmaps.length;Ne++)J.__webglFramebuffer[ge][Ne]=n.createFramebuffer()}else J.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){J.__webglFramebuffer=[];for(let ge=0;ge<U.mipmaps.length;ge++)J.__webglFramebuffer[ge]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ge=0,Ne=pe.length;ge<Ne;ge++){let Be=i.get(pe[ge]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&de(O)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ge=0;ge<pe.length;ge++){let Ne=pe[ge];J.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ge]);let Be=r.convert(Ne.format,Ne.colorSpace),xe=r.convert(Ne.type),Re=b(Ne.internalFormat,Be,xe,Ne.colorSpace,O.isXRRenderTarget===!0),Je=ye(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,Re,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,J.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),le(J.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Y(n.TEXTURE_CUBE_MAP,U);for(let ge=0;ge<6;ge++)if(U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)te(J.__webglFramebuffer[ge][Ne],O,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne);else te(J.__webglFramebuffer[ge],O,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(U)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ge=0,Ne=pe.length;ge<Ne;ge++){let Be=pe[ge],xe=i.get(Be),Re=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Re=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,xe.__webglTexture),Y(Re,Be),te(J.__webglFramebuffer,O,Be,n.COLOR_ATTACHMENT0+ge,Re,0),m(Be)&&p(Re)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ge=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ne.__webglTexture),Y(ge,U),U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)te(J.__webglFramebuffer[Ne],O,U,n.COLOR_ATTACHMENT0,ge,Ne);else te(J.__webglFramebuffer,O,U,n.COLOR_ATTACHMENT0,ge,0);m(U)&&p(ge),t.unbindTexture()}O.depthBuffer&&me(O)}function ce(O){let U=O.textures;for(let J=0,ne=U.length;J<ne;J++){let pe=U[J];if(m(pe)){let ie=v(O),Ue=i.get(pe).__webglTexture;t.bindTexture(ie,Ue),p(ie),t.unbindTexture()}}}let se=[],oe=[];function re(O){if(O.samples>0){if(de(O)===!1){let U=O.textures,J=O.width,ne=O.height,pe=n.COLOR_BUFFER_BIT,ie=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(O),ge=U.length>1;if(ge)for(let Be=0;Be<U.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ne=O.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Be=0;Be<U.length;Be++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let xe=i.get(U[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,J,ne,0,0,J,ne,pe,n.NEAREST),c===!0&&(se.length=0,oe.length=0,se.push(n.COLOR_ATTACHMENT0+Be),O.depthBuffer&&O.resolveDepthBuffer===!1&&(se.push(ie),oe.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Be=0;Be<U.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Be]);let xe=i.get(U[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let U=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function ye(O){return Math.min(s.maxSamples,O.samples)}function de(O){let U=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function fe(O){let U=o.render.frame;u.get(O)!==U&&(u.set(O,U),O.update())}function Ve(O,U){let J=O.colorSpace,ne=O.format,pe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==Cs&&J!==qi&&(ut.getTransfer(J)===mt?(ne!==Zn||pe!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),U}function He(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=S,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=De,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=te,this.useMultisampledRTT=de}function hy(n,e){function t(i,s=qi){let r,o=ut.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===Ac)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Ai)return n.HALF_FLOAT;if(i===Dh)return n.ALPHA;if(i===Uh)return n.RGB;if(i===Zn)return n.RGBA;if(i===_r)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===Ic)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===Ur)return n.RG;if(i===Lc)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Xo||i===qo||i===Yo||i===Zo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===Fc||i===Nc||i===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===zc||i===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===zc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===jc||i===Qc||i===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===el)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tl||i===nl||i===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===rl||i===ol||i===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new iu,p={},v=t.getContextAttributes(),b=null,y=null,M=[],E=[],R=new ae,C=null,A=new Gt;A.viewport=new lt;let w=new Gt;w.viewport=new lt;let _=[A,w],S=new uc,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let X=M[G];return X===void 0&&(X=new Sr,M[G]=X),X.getTargetRaySpace()},this.getControllerGrip=function(G){let X=M[G];return X===void 0&&(X=new Sr,M[G]=X),X.getGripSpace()},this.getHand=function(G){let X=M[G];return X===void 0&&(X=new Sr,M[G]=X),X.getHandSpace()};function I(G){let X=E.indexOf(G.inputSource);if(X===-1)return;let te=M[X];te!==void 0&&(te.update(G.inputSource,G.frame,l||o),te.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",F);for(let G=0;G<M.length;G++){let X=E[G];X!==null&&(E[G]=null,M[G].disconnect(X))}T=null,P=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(b),h=null,f=null,d=null,s=null,y=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,le=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?Dr:_r,le=v.stencil?Lr:ds);let me={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Cn(f.textureWidth,f.textureHeight,{format:Zn,type:ui,depthTexture:new Ao(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Cn(h.framebufferWidth,h.framebufferHeight,{format:Zn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(G){for(let X=0;X<G.removed.length;X++){let te=G.removed[X],le=E.indexOf(te);le>=0&&(E[le]=null,M[le].disconnect(te))}for(let X=0;X<G.added.length;X++){let te=G.added[X],le=E.indexOf(te);if(le===-1){for(let me=0;me<M.length;me++)if(me>=E.length){E.push(te),le=me;break}else if(E[me]===null){E[me]=te,le=me;break}if(le===-1)break}let he=M[le];he&&he.connect(te)}}let D=new k,B=new k;function H(G,X,te){D.setFromMatrixPosition(X.matrixWorld),B.setFromMatrixPosition(te.matrixWorld);let le=D.distanceTo(B),he=X.projectionMatrix.elements,me=te.projectionMatrix.elements,De=he[14]/(he[10]-1),z=he[14]/(he[10]+1),ce=(he[9]+1)/he[5],se=(he[9]-1)/he[5],oe=(he[8]-1)/he[0],re=(me[8]+1)/me[0],ye=De*oe,de=De*re,fe=le/(-oe+re),Ve=fe*-oe;if(X.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ve),G.translateZ(fe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),he[10]===-1)G.projectionMatrix.copy(X.projectionMatrix),G.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let He=De+fe,O=z+fe,U=ye-Ve,J=de+(le-Ve),ne=ce*z/O*He,pe=se*z/O*He;G.projectionMatrix.makePerspective(U,J,ne,pe,He,O),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function V(G,X){X===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(X.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let X=G.near,te=G.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(te=m.depthFar)),S.near=w.near=A.near=X,S.far=w.far=A.far=te,(T!==S.near||P!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,P=S.far),S.layers.mask=G.layers.mask|6,A.layers.mask=S.layers.mask&3,w.layers.mask=S.layers.mask&5;let le=G.parent,he=S.cameras;V(S,le);for(let me=0;me<he.length;me++)V(he[me],le);he.length===2?H(S,A,w):S.projectionMatrix.copy(A.projectionMatrix),Y(G,S,le)};function Y(G,X,te){te===null?G.matrix.copy(X.matrixWorld):(G.matrix.copy(te.matrixWorld),G.matrix.invert(),G.matrix.multiply(X.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(X.projectionMatrix),G.projectionMatrixInverse.copy(X.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Mr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(G){return p[G]};let K=null;function W(G,X){if(u=X.getViewerPose(l||o),g=X,u!==null){let te=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let le=!1;te.length!==S.cameras.length&&(S.cameras.length=0,le=!0);for(let z=0;z<te.length;z++){let ce=te[z],se=null;if(h!==null)se=h.getViewport(ce);else{let re=d.getViewSubImage(f,ce);se=re.viewport,z===0&&(e.setRenderTargetTextures(y,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(y))}let oe=_[z];oe===void 0&&(oe=new Gt,oe.layers.enable(z),oe.viewport=new lt,_[z]=oe),oe.matrix.fromArray(ce.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ce.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(se.x,se.y,se.width,se.height),z===0&&(S.matrix.copy(oe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),le===!0&&S.cameras.push(oe)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let z=d.getDepthInformation(te[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let z=0;z<te.length;z++){let ce=te[z].camera;if(ce){let se=p[ce];se||(se=new Ro,p[ce]=se);let oe=d.getCameraImage(ce);se.sourceTexture=oe}}}}for(let te=0;te<M.length;te++){let le=E[te],he=M[te];le!==null&&he!==void 0&&he.update(le,X,l||o)}K&&K(G,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let Z=new Cf;Z.setAnimationLoop(W),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}},Gs=new In,fy=new We;function py(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,Gs.copy(y),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),m.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(Gs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function my(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let y=b.program;i.uniformBlockBinding(v,y)}function l(v,b){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let M=b.program;i.updateUBOMapping(v,M);let E=e.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function u(v){let b=d();v.__bindingPointIndex=b;let y=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=s[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,R=y.length;E<R;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,w=C.length;A<w;A++){let _=C[A];if(h(_,E,A,M)===!0){let S=_.__offset,T=Array.isArray(_.value)?_.value:[_.value],P=0;for(let I=0;I<T.length;I++){let L=T[I],F=x(L);typeof L=="number"||typeof L=="boolean"?(_.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,S+P,_.__data)):L.isMatrix3?(_.__data[0]=L.elements[0],_.__data[1]=L.elements[1],_.__data[2]=L.elements[2],_.__data[3]=0,_.__data[4]=L.elements[3],_.__data[5]=L.elements[4],_.__data[6]=L.elements[5],_.__data[7]=0,_.__data[8]=L.elements[6],_.__data[9]=L.elements[7],_.__data[10]=L.elements[8],_.__data[11]=0):(L.toArray(_.__data,P),P+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,y,M){let E=v.value,R=b+"_"+y;if(M[R]===void 0)return typeof E=="number"||typeof E=="boolean"?M[R]=E:M[R]=E.clone(),!0;{let C=M[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(v){let b=v.uniforms,y=0,M=16;for(let R=0,C=b.length;R<C;R++){let A=Array.isArray(b[R])?b[R]:[b[R]];for(let w=0,_=A.length;w<_;w++){let S=A[w],T=Array.isArray(S.value)?S.value:[S.value];for(let P=0,I=T.length;P<I;P++){let L=T[P],F=x(L),D=y%M,B=D%F.boundary,H=D+B;y+=B,H!==0&&M-H<F.storage&&(y+=M-H),S.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=y,y+=F.storage}}}let E=y%M;return E>0&&(y+=M-E),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var fl=class{constructor(e={}){let{canvas:t=Kd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=yt;let E=0,R=0,C=null,A=-1,w=null,_=new lt,S=new lt,T=null,P=new Ce(0),I=0,L=t.width,F=t.height,D=1,B=null,H=null,V=new lt(0,0,L,F),Y=new lt(0,0,L,F),K=!1,W=new Tr,Z=!1,G=!1,X=new We,te=new k,le=new lt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function De(){return C===null?D:1}let z=i;function ce(N,$){return t.getContext(N,$)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){let $="webgl2";if(z=ce($,N),z===null)throw ce($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let se,oe,re,ye,de,fe,Ve,He,O,U,J,ne,pe,ie,Ue,ge,Ne,Be,xe,Re,Je,ze,Te,it;function q(){se=new Dx(z),se.init(),ze=new hy(z,se),oe=new Tx(z,se,e,ze),re=new cy(z,se),oe.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),ye=new Nx(z),de=new Jv,fe=new ly(z,se,re,de,oe,ze,ye),Ve=new Rx(y),He=new Lx(y),O=new Vm(z),Te=new Sx(z,O),U=new Ux(z,O,ye,Te),J=new Ox(z,U,O,ye),xe=new Bx(z,oe,fe),ge=new Ax(de),ne=new Zv(y,Ve,He,se,oe,Te,ge),pe=new py(y,de),ie=new Kv,Ue=new iy(se),Be=new Ex(y,Ve,He,re,J,h,c),Ne=new oy(y,J,oe),it=new my(z,ye,oe,re),Re=new wx(z,se,ye),Je=new Fx(z,se,ye),ye.programs=ne.programs,y.capabilities=oe,y.extensions=se,y.properties=de,y.renderLists=ie,y.shadowMap=Ne,y.state=re,y.info=ye}q();let Me=new su(y,z);this.xr=Me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=se.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=se.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(N){N!==void 0&&(D=N,this.setSize(L,F,!1))},this.getSize=function(N){return N.set(L,F)},this.setSize=function(N,$,Q=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=N,F=$,t.width=Math.floor(N*D),t.height=Math.floor($*D),Q===!0&&(t.style.width=N+"px",t.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(L*D,F*D).floor()},this.setDrawingBufferSize=function(N,$,Q){L=N,F=$,D=Q,t.width=Math.floor(N*Q),t.height=Math.floor($*Q),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(_)},this.getViewport=function(N){return N.copy(V)},this.setViewport=function(N,$,Q,ee){N.isVector4?V.set(N.x,N.y,N.z,N.w):V.set(N,$,Q,ee),re.viewport(_.copy(V).multiplyScalar(D).round())},this.getScissor=function(N){return N.copy(Y)},this.setScissor=function(N,$,Q,ee){N.isVector4?Y.set(N.x,N.y,N.z,N.w):Y.set(N,$,Q,ee),re.scissor(S.copy(Y).multiplyScalar(D).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(N){re.setScissorTest(K=N)},this.setOpaqueSort=function(N){B=N},this.setTransparentSort=function(N){H=N},this.getClearColor=function(N){return N.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(N=!0,$=!0,Q=!0){let ee=0;if(N){let j=!1;if(C!==null){let _e=C.texture.format;j=_e===Dc||_e===Lc||_e===Pc}if(j){let _e=C.texture.type,Ae=_e===ui||_e===ds||_e===Pr||_e===Lr||_e===Rc||_e===Cc,Fe=Be.getClearColor(),Pe=Be.getClearAlpha(),Ze=Fe.r,$e=Fe.g,Ge=Fe.b;Ae?(g[0]=Ze,g[1]=$e,g[2]=Ge,g[3]=Pe,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Ze,x[1]=$e,x[2]=Ge,x[3]=Pe,z.clearBufferiv(z.COLOR,0,x))}else ee|=z.COLOR_BUFFER_BIT}$&&(ee|=z.DEPTH_BUFFER_BIT),Q&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be.dispose(),ie.dispose(),Ue.dispose(),de.dispose(),Ve.dispose(),He.dispose(),J.dispose(),Te.dispose(),it.dispose(),ne.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Mi),Me.removeEventListener("sessionend",Lu),vs.stop()};function be(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let N=ye.autoReset,$=Ne.enabled,Q=Ne.autoUpdate,ee=Ne.needsUpdate,j=Ne.type;q(),ye.autoReset=N,Ne.enabled=$,Ne.autoUpdate=Q,Ne.needsUpdate=ee,Ne.type=j}function ve(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ue(N){let $=N.target;$.removeEventListener("dispose",ue),Oe($)}function Oe(N){je(N),de.remove(N)}function je(N){let $=de.get(N).programs;$!==void 0&&($.forEach(function(Q){ne.releaseProgram(Q)}),N.isShaderMaterial&&ne.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,Q,ee,j,_e){$===null&&($=he);let Ae=j.isMesh&&j.matrixWorld.determinant()<0,Fe=o0(N,$,Q,ee,j);re.setMaterial(ee,Ae);let Pe=Q.index,Ze=1;if(ee.wireframe===!0){if(Pe=U.getWireframeAttribute(Q),Pe===void 0)return;Ze=2}let $e=Q.drawRange,Ge=Q.attributes.position,ct=$e.start*Ze,vt=($e.start+$e.count)*Ze;_e!==null&&(ct=Math.max(ct,_e.start*Ze),vt=Math.min(vt,(_e.start+_e.count)*Ze)),Pe!==null?(ct=Math.max(ct,0),vt=Math.min(vt,Pe.count)):Ge!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,Ge.count));let Ht=vt-ct;if(Ht<0||Ht===1/0)return;Te.setup(j,ee,Fe,Q,Pe);let Rt,bt=Re;if(Pe!==null&&(Rt=O.get(Pe),bt=Je,bt.setIndex(Rt)),j.isMesh)ee.wireframe===!0?(re.setLineWidth(ee.wireframeLinewidth*De()),bt.setMode(z.LINES)):bt.setMode(z.TRIANGLES);else if(j.isLine){let Ye=ee.linewidth;Ye===void 0&&(Ye=1),re.setLineWidth(Ye*De()),j.isLineSegments?bt.setMode(z.LINES):j.isLineLoop?bt.setMode(z.LINE_LOOP):bt.setMode(z.LINE_STRIP)}else j.isPoints?bt.setMode(z.POINTS):j.isSprite&&bt.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ye=j._multiDrawStarts,Ut=j._multiDrawCounts,dt=j._multiDrawCount,Nn=Pe?O.get(Pe).bytesPerElement:1,sr=de.get(ee).currentProgram.getUniforms();for(let Bn=0;Bn<dt;Bn++)sr.setValue(z,"_gl_DrawID",Bn),bt.render(Ye[Bn]/Nn,Ut[Bn])}else if(j.isInstancedMesh)bt.renderInstances(ct,Ht,j.count);else if(Q.isInstancedBufferGeometry){let Ye=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ut=Math.min(Q.instanceCount,Ye);bt.renderInstances(ct,Ht,Ut)}else bt.render(ct,Ht)};function Tt(N,$,Q){N.transparent===!0&&N.side===tn&&N.forceSinglePass===!1?(N.side=sn,N.needsUpdate=!0,ma(N,$,Q),N.side=Oi,N.needsUpdate=!0,ma(N,$,Q),N.side=tn):ma(N,$,Q)}this.compile=function(N,$,Q=null){Q===null&&(Q=N),p=Ue.get(Q),p.init($),b.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),N!==Q&&N.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ee=new Set;return N.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _e=j.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){let Fe=_e[Ae];Tt(Fe,Q,j),ee.add(Fe)}else Tt(_e,Q,j),ee.add(_e)}),p=b.pop(),ee},this.compileAsync=function(N,$,Q=null){let ee=this.compile(N,$,Q);return new Promise(j=>{function _e(){if(ee.forEach(function(Ae){de.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){j(N);return}setTimeout(_e,10)}se.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ft=null;function Ii(N){ft&&ft(N)}function Mi(){vs.stop()}function Lu(){vs.start()}let vs=new Cf;vs.setAnimationLoop(Ii),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(N){ft=N,Me.setAnimationLoop(N),N===null?vs.stop():vs.start()},Me.addEventListener("sessionstart",Mi),Me.addEventListener("sessionend",Lu),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera($),$=Me.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,$,C),p=Ue.get(N,b.length),p.init($),b.push(p),X.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W.setFromProjectionMatrix(X,ai,$.reversedDepth),G=this.localClippingEnabled,Z=ge.init(this.clippingPlanes,G),m=ie.get(N,v.length),m.init(),v.push(m),Me.enabled===!0&&Me.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&zl(_e,$,-1/0,y.sortObjects)}zl(N,$,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(B,H),me=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,me&&Be.addToRenderList(m,N),this.info.render.frame++,Z===!0&&ge.beginShadows();let Q=p.state.shadowsArray;Ne.render(Q,N,$),Z===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,j=m.transmissive;if(p.setupLights(),$.isArrayCamera){let _e=$.cameras;if(j.length>0)for(let Ae=0,Fe=_e.length;Ae<Fe;Ae++){let Pe=_e[Ae];Uu(ee,j,N,Pe)}me&&Be.render(N);for(let Ae=0,Fe=_e.length;Ae<Fe;Ae++){let Pe=_e[Ae];Du(m,N,Pe,Pe.viewport)}}else j.length>0&&Uu(ee,j,N,$),me&&Be.render(N),Du(m,N,$);C!==null&&R===0&&(fe.updateMultisampleRenderTarget(C),fe.updateRenderTargetMipmap(C)),N.isScene===!0&&N.onAfterRender(y,N,$),Te.resetDefaultState(),A=-1,w=null,b.pop(),b.length>0?(p=b[b.length-1],Z===!0&&ge.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function zl(N,$,Q,ee){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)Q=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||W.intersectsSprite(N)){ee&&le.setFromMatrixPosition(N.matrixWorld).applyMatrix4(X);let Ae=J.update(N),Fe=N.material;Fe.visible&&m.push(N,Ae,Fe,Q,le.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||W.intersectsObject(N))){let Ae=J.update(N),Fe=N.material;if(ee&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),le.copy(N.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),le.copy(Ae.boundingSphere.center)),le.applyMatrix4(N.matrixWorld).applyMatrix4(X)),Array.isArray(Fe)){let Pe=Ae.groups;for(let Ze=0,$e=Pe.length;Ze<$e;Ze++){let Ge=Pe[Ze],ct=Fe[Ge.materialIndex];ct&&ct.visible&&m.push(N,Ae,ct,Q,le.z,Ge)}}else Fe.visible&&m.push(N,Ae,Fe,Q,le.z,null)}}let _e=N.children;for(let Ae=0,Fe=_e.length;Ae<Fe;Ae++)zl(_e[Ae],$,Q,ee)}function Du(N,$,Q,ee){let j=N.opaque,_e=N.transmissive,Ae=N.transparent;p.setupLightsView(Q),Z===!0&&ge.setGlobalState(y.clippingPlanes,Q),ee&&re.viewport(_.copy(ee)),j.length>0&&pa(j,$,Q),_e.length>0&&pa(_e,$,Q),Ae.length>0&&pa(Ae,$,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Uu(N,$,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Cn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ai:ui,minFilter:Dt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let _e=p.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||_;_e.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);let Fe=y.getRenderTarget(),Pe=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(_e),y.getClearColor(P),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),me&&Be.render(Q);let $e=y.toneMapping;y.toneMapping=Xi;let Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Z===!0&&ge.setGlobalState(y.clippingPlanes,ee),pa(N,Q,ee),fe.updateMultisampleRenderTarget(_e),fe.updateRenderTargetMipmap(_e),se.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let vt=0,Ht=$.length;vt<Ht;vt++){let Rt=$[vt],bt=Rt.object,Ye=Rt.geometry,Ut=Rt.material,dt=Rt.group;if(Ut.side===tn&&bt.layers.test(ee.layers)){let Nn=Ut.side;Ut.side=sn,Ut.needsUpdate=!0,Fu(bt,Q,ee,Ye,Ut,dt),Ut.side=Nn,Ut.needsUpdate=!0,ct=!0}}ct===!0&&(fe.updateMultisampleRenderTarget(_e),fe.updateRenderTargetMipmap(_e))}y.setRenderTarget(Fe,Pe,Ze),y.setClearColor(P,I),Ge!==void 0&&(ee.viewport=Ge),y.toneMapping=$e}function pa(N,$,Q){let ee=$.isScene===!0?$.overrideMaterial:null;for(let j=0,_e=N.length;j<_e;j++){let Ae=N[j],Fe=Ae.object,Pe=Ae.geometry,Ze=Ae.group,$e=Ae.material;$e.allowOverride===!0&&ee!==null&&($e=ee),Fe.layers.test(Q.layers)&&Fu(Fe,$,Q,Pe,$e,Ze)}}function Fu(N,$,Q,ee,j,_e){N.onBeforeRender(y,$,Q,ee,j,_e),N.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),j.onBeforeRender(y,$,Q,ee,N,_e),j.transparent===!0&&j.side===tn&&j.forceSinglePass===!1?(j.side=sn,j.needsUpdate=!0,y.renderBufferDirect(Q,$,ee,j,N,_e),j.side=Oi,j.needsUpdate=!0,y.renderBufferDirect(Q,$,ee,j,N,_e),j.side=tn):y.renderBufferDirect(Q,$,ee,j,N,_e),N.onAfterRender(y,$,Q,ee,j,_e)}function ma(N,$,Q){$.isScene!==!0&&($=he);let ee=de.get(N),j=p.state.lights,_e=p.state.shadowsArray,Ae=j.state.version,Fe=ne.getParameters(N,j.state,_e,$,Q),Pe=ne.getProgramCacheKey(Fe),Ze=ee.programs;ee.environment=N.isMeshStandardMaterial?$.environment:null,ee.fog=$.fog,ee.envMap=(N.isMeshStandardMaterial?He:Ve).get(N.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,Ze===void 0&&(N.addEventListener("dispose",ue),Ze=new Map,ee.programs=Ze);let $e=Ze.get(Pe);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Ae)return Bu(N,Fe),$e}else Fe.uniforms=ne.getUniforms(N),N.onBeforeCompile(Fe,y),$e=ne.acquireProgram(Fe,Pe),Ze.set(Pe,$e),ee.uniforms=Fe.uniforms;let Ge=ee.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ge.clippingPlanes=ge.uniform),Bu(N,Fe),ee.needsLights=c0(N),ee.lightsStateVersion=Ae,ee.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.directionalShadowMap.value=j.state.directionalShadowMap,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotShadowMap.value=j.state.spotShadowMap,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMap.value=j.state.pointShadowMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function Nu(N){if(N.uniformsList===null){let $=N.currentProgram.getUniforms();N.uniformsList=Br.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function Bu(N,$){let Q=de.get(N);Q.outputColorSpace=$.outputColorSpace,Q.batching=$.batching,Q.batchingColor=$.batchingColor,Q.instancing=$.instancing,Q.instancingColor=$.instancingColor,Q.instancingMorph=$.instancingMorph,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function o0(N,$,Q,ee,j){$.isScene!==!0&&($=he),fe.resetTextureUnits();let _e=$.fog,Ae=ee.isMeshStandardMaterial?$.environment:null,Fe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Cs,Pe=(ee.isMeshStandardMaterial?He:Ve).get(ee.envMap||Ae),Ze=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$e=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!Q.morphAttributes.position,ct=!!Q.morphAttributes.normal,vt=!!Q.morphAttributes.color,Ht=Xi;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,bt=Rt!==void 0?Rt.length:0,Ye=de.get(ee),Ut=p.state.lights;if(Z===!0&&(G===!0||N!==w)){let vn=N===w&&ee.id===A;ge.setState(ee,N,vn)}let dt=!1;ee.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ut.state.version||Ye.outputColorSpace!==Fe||j.isBatchedMesh&&Ye.batching===!1||!j.isBatchedMesh&&Ye.batching===!0||j.isBatchedMesh&&Ye.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ye.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ye.instancing===!1||!j.isInstancedMesh&&Ye.instancing===!0||j.isSkinnedMesh&&Ye.skinning===!1||!j.isSkinnedMesh&&Ye.skinning===!0||j.isInstancedMesh&&Ye.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ye.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ye.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ye.instancingMorph===!1&&j.morphTexture!==null||Ye.envMap!==Pe||ee.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ge.numPlanes||Ye.numIntersection!==ge.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==$e||Ye.morphTargets!==Ge||Ye.morphNormals!==ct||Ye.morphColors!==vt||Ye.toneMapping!==Ht||Ye.morphTargetsCount!==bt)&&(dt=!0):(dt=!0,Ye.__version=ee.version);let Nn=Ye.currentProgram;dt===!0&&(Nn=ma(ee,$,j));let sr=!1,Bn=!1,no=!1,Ft=Nn.getUniforms(),Wn=Ye.uniforms;if(re.useProgram(Nn.program)&&(sr=!0,Bn=!0,no=!0),ee.id!==A&&(A=ee.id,Bn=!0),sr||w!==N){re.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ft.setValue(z,"projectionMatrix",N.projectionMatrix),Ft.setValue(z,"viewMatrix",N.matrixWorldInverse);let An=Ft.map.cameraPosition;An!==void 0&&An.setValue(z,te.setFromMatrixPosition(N.matrixWorld)),oe.logarithmicDepthBuffer&&Ft.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ft.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,Bn=!0,no=!0)}if(j.isSkinnedMesh){Ft.setOptional(z,j,"bindMatrix"),Ft.setOptional(z,j,"bindMatrixInverse");let vn=j.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ft.setValue(z,"boneTexture",vn.boneTexture,fe))}j.isBatchedMesh&&(Ft.setOptional(z,j,"batchingTexture"),Ft.setValue(z,"batchingTexture",j._matricesTexture,fe),Ft.setOptional(z,j,"batchingIdTexture"),Ft.setValue(z,"batchingIdTexture",j._indirectTexture,fe),Ft.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Ft.setValue(z,"batchingColorTexture",j._colorsTexture,fe));let Xn=Q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&xe.update(j,Q,Nn),(Bn||Ye.receiveShadow!==j.receiveShadow)&&(Ye.receiveShadow=j.receiveShadow,Ft.setValue(z,"receiveShadow",j.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Wn.envMap.value=Pe,Wn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&$.environment!==null&&(Wn.envMapIntensity.value=$.environmentIntensity),Bn&&(Ft.setValue(z,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&a0(Wn,no),_e&&ee.fog===!0&&pe.refreshFogUniforms(Wn,_e),pe.refreshMaterialUniforms(Wn,ee,D,F,p.state.transmissionRenderTarget[N.id]),Br.upload(z,Nu(Ye),Wn,fe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Br.upload(z,Nu(Ye),Wn,fe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ft.setValue(z,"center",j.center),Ft.setValue(z,"modelViewMatrix",j.modelViewMatrix),Ft.setValue(z,"normalMatrix",j.normalMatrix),Ft.setValue(z,"modelMatrix",j.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let vn=ee.uniformsGroups;for(let An=0,Hl=vn.length;An<Hl;An++){let ys=vn[An];it.update(ys,Nn),it.bind(ys,Nn)}}return Nn}function a0(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function c0(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(N,$,Q){let ee=de.get(N);ee.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),de.get(N.texture).__webglTexture=$,de.get(N.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,$){let Q=de.get(N);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0};let l0=z.createFramebuffer();this.setRenderTarget=function(N,$=0,Q=0){C=N,E=$,R=Q;let ee=!0,j=null,_e=!1,Ae=!1;if(N){let Pe=de.get(N);if(Pe.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(z.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)fe.setupRenderTarget(N);else if(Pe.__hasExternalTextures)fe.rebindTextures(N,de.get(N.texture).__webglTexture,de.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ge=N.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&de.has(Ge)&&(N.width!==Ge.image.width||N.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(N)}}let Ze=N.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ae=!0);let $e=de.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray($e[$])?j=$e[$][Q]:j=$e[$],_e=!0):N.samples>0&&fe.useMultisampledRTT(N)===!1?j=de.get(N).__webglMultisampledFramebuffer:Array.isArray($e)?j=$e[Q]:j=$e,_.copy(N.viewport),S.copy(N.scissor),T=N.scissorTest}else _.copy(V).multiplyScalar(D).floor(),S.copy(Y).multiplyScalar(D).floor(),T=K;if(Q!==0&&(j=l0),re.bindFramebuffer(z.FRAMEBUFFER,j)&&ee&&re.drawBuffers(N,j),re.viewport(_),re.scissor(S),re.setScissorTest(T),_e){let Pe=de.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe.__webglTexture,Q)}else if(Ae){let Pe=$;for(let Ze=0;Ze<N.textures.length;Ze++){let $e=de.get(N.textures[Ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,Q,Pe)}}else if(N!==null&&Q!==0){let Pe=de.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,Q)}A=-1},this.readRenderTargetPixels=function(N,$,Q,ee,j,_e,Ae,Fe=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=de.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe){re.bindFramebuffer(z.FRAMEBUFFER,Pe);try{let Ze=N.textures[Fe],$e=Ze.format,Ge=Ze.type;if(!oe.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-ee&&Q>=0&&Q<=N.height-j&&(N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Fe),z.readPixels($,Q,ee,j,ze.convert($e),ze.convert(Ge),_e))}finally{let Ze=C!==null?de.get(C).__webglFramebuffer:null;re.bindFramebuffer(z.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(N,$,Q,ee,j,_e,Ae,Fe=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=de.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe)if($>=0&&$<=N.width-ee&&Q>=0&&Q<=N.height-j){re.bindFramebuffer(z.FRAMEBUFFER,Pe);let Ze=N.textures[Fe],$e=Ze.format,Ge=Ze.type;if(!oe.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.bufferData(z.PIXEL_PACK_BUFFER,_e.byteLength,z.STREAM_READ),N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Fe),z.readPixels($,Q,ee,j,ze.convert($e),ze.convert(Ge),0);let vt=C!==null?de.get(C).__webglFramebuffer:null;re.bindFramebuffer(z.FRAMEBUFFER,vt);let Ht=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await jd(z,Ht,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_e),z.deleteBuffer(ct),z.deleteSync(Ht),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,$=null,Q=0){let ee=Math.pow(2,-Q),j=Math.floor(N.image.width*ee),_e=Math.floor(N.image.height*ee),Ae=$!==null?$.x:0,Fe=$!==null?$.y:0;fe.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Ae,Fe,j,_e),re.unbindTexture()};let h0=z.createFramebuffer(),u0=z.createFramebuffer();this.copyTextureToTexture=function(N,$,Q=null,ee=null,j=0,_e=null){_e===null&&(j!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=j,j=0):_e=0);let Ae,Fe,Pe,Ze,$e,Ge,ct,vt,Ht,Rt=N.isCompressedTexture?N.mipmaps[_e]:N.image;if(Q!==null)Ae=Q.max.x-Q.min.x,Fe=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Ze=Q.min.x,$e=Q.min.y,Ge=Q.isBox3?Q.min.z:0;else{let Xn=Math.pow(2,-j);Ae=Math.floor(Rt.width*Xn),Fe=Math.floor(Rt.height*Xn),N.isDataArrayTexture?Pe=Rt.depth:N.isData3DTexture?Pe=Math.floor(Rt.depth*Xn):Pe=1,Ze=0,$e=0,Ge=0}ee!==null?(ct=ee.x,vt=ee.y,Ht=ee.z):(ct=0,vt=0,Ht=0);let bt=ze.convert($.format),Ye=ze.convert($.type),Ut;$.isData3DTexture?(fe.setTexture3D($,0),Ut=z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(fe.setTexture2DArray($,0),Ut=z.TEXTURE_2D_ARRAY):(fe.setTexture2D($,0),Ut=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);let dt=z.getParameter(z.UNPACK_ROW_LENGTH),Nn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),sr=z.getParameter(z.UNPACK_SKIP_PIXELS),Bn=z.getParameter(z.UNPACK_SKIP_ROWS),no=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Rt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,$e),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ge);let Ft=N.isDataArrayTexture||N.isData3DTexture,Wn=$.isDataArrayTexture||$.isData3DTexture;if(N.isDepthTexture){let Xn=de.get(N),vn=de.get($),An=de.get(Xn.__renderTarget),Hl=de.get(vn.__renderTarget);re.bindFramebuffer(z.READ_FRAMEBUFFER,An.__webglFramebuffer),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,Hl.__webglFramebuffer);for(let ys=0;ys<Pe;ys++)Ft&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(N).__webglTexture,j,Ge+ys),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get($).__webglTexture,_e,Ht+ys)),z.blitFramebuffer(Ze,$e,Ae,Fe,ct,vt,Ae,Fe,z.DEPTH_BUFFER_BIT,z.NEAREST);re.bindFramebuffer(z.READ_FRAMEBUFFER,null),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||N.isRenderTargetTexture||de.has(N)){let Xn=de.get(N),vn=de.get($);re.bindFramebuffer(z.READ_FRAMEBUFFER,h0),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,u0);for(let An=0;An<Pe;An++)Ft?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xn.__webglTexture,j,Ge+An):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xn.__webglTexture,j),Wn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vn.__webglTexture,_e,Ht+An):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vn.__webglTexture,_e),j!==0?z.blitFramebuffer(Ze,$e,Ae,Fe,ct,vt,Ae,Fe,z.COLOR_BUFFER_BIT,z.NEAREST):Wn?z.copyTexSubImage3D(Ut,_e,ct,vt,Ht+An,Ze,$e,Ae,Fe):z.copyTexSubImage2D(Ut,_e,ct,vt,Ze,$e,Ae,Fe);re.bindFramebuffer(z.READ_FRAMEBUFFER,null),re.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Wn?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(Ut,_e,ct,vt,Ht,Ae,Fe,Pe,bt,Ye,Rt.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,_e,ct,vt,Ht,Ae,Fe,Pe,bt,Rt.data):z.texSubImage3D(Ut,_e,ct,vt,Ht,Ae,Fe,Pe,bt,Ye,Rt):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_e,ct,vt,Ae,Fe,bt,Ye,Rt.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_e,ct,vt,Rt.width,Rt.height,bt,Rt.data):z.texSubImage2D(z.TEXTURE_2D,_e,ct,vt,Ae,Fe,bt,Ye,Rt);z.pixelStorei(z.UNPACK_ROW_LENGTH,dt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,sr),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,no),_e===0&&$.generateMipmaps&&z.generateMipmap(Ut),re.unbindTexture()},this.initRenderTarget=function(N){de.get(N).__webglFramebuffer===void 0&&fe.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?fe.setTextureCube(N,0):N.isData3DTexture?fe.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?fe.setTexture2DArray(N,0):fe.setTexture2D(N,0),re.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,re.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function gy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),i=71261;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=u=>u*u*(3-2*u),o=u=>Math.min(255,Math.max(0,Math.round(u*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let u=4,d=.23;u<=512;u*=2,d*=.74){let f=new Float32Array(u*u);for(let h=0;h<f.length;++h)f[h]=s()*2-1;for(let h=0;h<512;++h){let g=h*u/512;c[h]=Math.floor(g),a[h]=r(g-c[h])}for(let h=0;h<512;++h){let g=c[h]*u,x=(g+u)%f.length,m=a[h];for(let p=0;p<512;++p){let v=c[p],b=v+1&u-1,y=a[p],M=f[g+v]*(1-y)+f[g+b]*y,E=f[x+v]*(1-y)+f[x+b]*y;e[h*512+p]+=d*(M+(E-M)*m)}}}for(let u=0;u<e.length;++u){t[u*4]=o(e[u]+.5);let d=u+41&511,f=Math.floor(u/512)+173&511;t[u*4+1]=o(e[f*512+d]+.5),t[u*4+2]=o(s()),t[u*4+3]=o(s())}let l=new Wt(t,512,512);return l.wrapS=l.wrapT=At,l.magFilter=_t,l.minFilter=Dt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var xy=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,vy=`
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
`;function ml(n){let e={weather:{value:gy()},seconds:{value:0}},t=new we(new gt(2,2),new Et({uniforms:e,vertexShader:xy,fragmentShader:vy,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,n.add(t),{update(i){Number.isFinite(i)&&(e.seconds.value=i)}}}function xt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ke,l=0;for(let u=0;u<n.length;++u){let d=n[u],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0,d=[];for(let f=0;f<n.length;++f){let h=n[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Uf(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][f]);let g=Uf(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Uf(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new ot(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let f=0,h=u.count;f<h;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+d,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Yi=Math.PI*2,Hr=461329,jo=1579814,ou=662328,gl=1127786,mn=15115087,pi=16764291,fi=9391138,Ko=4275002,xl=2301730,Qo=15125937;function qs(n){let e=new Map;function t(c,l,u,d=0,f=0,h=0){let g=u.index?u.toNonIndexed():u;g.translate(d,f,h);let x=g.attributes.position,m=new Ce(l),p=new Float32Array(x.count*3),v=new Float32Array(x.count*2);for(let b=0;b<x.count;b++)m.toArray(p,3*b),v[b*2]=(x.getX(b)+x.getZ(b)*.38)/95,v[b*2+1]=(x.getY(b)+x.getZ(b)*.19)/95;g.setAttribute("color",new ot(p,3)),g.setAttribute("uv",new ot(v,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,u,d,f,h){let g=new Pt(u.map(([x,m])=>new ae(x,m)));t(c,l,new en(g,{depth:f,bevelEnabled:h>0,bevelSegments:3,bevelThickness:h,bevelSize:h}),0,0,d-f-h)}function s(c,l,u,d,f=8){let h=new Pn(u.map(g=>new k(...g)));t(c,l,new hi(h,(u.length-1)*5,d,f))}function r(c,l,u,d,f,h,g,x=h,m=40){let p=new Mt(h,x,g,m).rotateX(Math.PI/2);t(c,l,p,u,d,f-g/2)}function o(c,l,u,d,f,h,g){t(c,l,new Lt(h,g,8,h>25?56:28),u,d,f)}function a(c=!1){for(let[l,u]of e){let d=xt(u),f=new we(d,l);if(n.add(f),c){let h=f.clone();h.scale.x=-1,n.add(h)}}e.clear()}return{cast:t,plate:i,wire:s,disc:r,rim:o,finish:a}}function Nf(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let s=new dn(t);return s.colorSpace=yt,s.anisotropy=4,s}function yy(){let n=Nf(256,t=>{let i=t.createImageData(256,256),s=314;for(let r=0;r<i.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Yi/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=At;let e=(t,i,s)=>new Xe({vertexColors:!0,metalness:t,roughness:i,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new pt({vertexColors:!0,color:new Ce(1.6,1.6,1.6)}),lamp:new pt({vertexColors:!0})}}function Bf(n,e,t,i,s,r,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let d=u*Yi/8,f=d+(a?1:-1)*Yi/16,h=r*(u%2?.74:1),g=[h*Math.cos(d),h*Math.sin(d),0],x=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];c.push(0,0,r*.26,...a?g:x,...a?x:g)}let l=new Ke;l.setAttribute("position",new Ee(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?pi:mn,l,t,i,s)}}function _y(n,{metal:e,shell:t,edge:i}){let s=qs(n),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Is(r(x).map(([m,p])=>new ae(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,v]of[[a,-27,ou,7],[c,-15,Qo,7]]){let b=o(x);s.plate(t,p,[...b,[-b[0][0],-1500],[b[0][0],-1500]],m,16,v)}let u=o(c).map(([x,m])=>[x*.944,m-12]);s.plate(t,jo,[...u,[980,-1300],[-980,-1300]],0,21,5);let d=o(l).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...d,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,v,b,y]of[[a,0,-22,10,Hr,t],[a,4,-14,2.7,pi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,fi,e],[c,3,-9,3.4,mn,e],[c,5,-7,1.25,pi,e],[l,4,6,4,jo,e],[l,0,9,1.1,fi,e]])s.wire(y,b,r(x).map(([M,E])=>[M,E+m,p]),v);s.wire(e,mn,r(c).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let f=qs(n),h=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,ou,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,v,b]of[[24,-29,25,jo,t],[15,-14,13,fi,e],[10,-8,8,Qo,t],[1,-5,3,pi,e],[0,-2,1,10344186,i],[20,-4,2,mn,e],[39,-9,4,fi,e]])f.wire(b,v,h.map(([y,M],E)=>[y+x*Math.min(1,E/3),M,m-(E===0?32:0)]),p);f.wire(e,fi,g.map(([x,m])=>[x+18,m,-17]),12),f.wire(e,pi,g.map(([x,m])=>[x+16,m,-6]),3),f.wire(e,mn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,mn,702,-71,0,4,8,5,12),f.finish(!0)}function Ff(n){let e=n==="attitude",t=n==="trim",i=Nf(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;s.fillRect(-u/2,52*l,u,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,Yi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Yi/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=u?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),s.restore(),!e&&u&&s.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(n==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new pt({map:i,color:new Ce(1.65,1.65,1.65)})}function My(n,{metal:e,shell:t,edge:i,lamp:s}){let r=qs(n),o=Ff("trim");function a(p,v,b,y){r.disc(t,Hr,v,b,7,y+7,9,y+10),r.disc(e,fi,v,b,12,y+4,6,y+7),r.rim(e,pi,v,b,12,y+3,2.3),r.rim(e,Hr,v,b,13,y,1.55);let M=new we(new Gi(y,64),p==="trim"?o:Ff(p));return M.position.set(v,b,12.5),n.add(M),M}let c=a("attitude",0,-206,61);r.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,mn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let v of[76,217])for(let b of[v===76?-155:-172,-265])r.disc(e,fi,p*v,b,5,4.3,5,5,12),r.disc(e,Hr,p*v,b,5.4,2,1,2,6)}r.finish();let d=new at,f=qs(d);f.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,pi,0,0,4,4,3,5,16),f.finish();let h=d.clone();d.position.copy(l.position),h.position.copy(u.position),n.add(d,h);let g=qs(n),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,fi,x,12,18,5),g.plate(e,pi,x,14,5,3),g.plate(t,jo,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,mn,m,12,16,5),g.plate(t,gl,m,14,4,2);for(let p=0;p<3;p++){let v=364+28*p;g.disc(e,Hr,v,-313,19,12,4,13,24),g.rim(e,mn,v,-313,19,9.5,1.8),g.cast(s,16777215,new kt(8,16,10).scale(1,1,.49),v,-313,19)}for(let[p,v,b]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Hr,p,v,b+2,20,3,21),g.disc(e,fi,p,v,b+12,16,10,18);for(let y=0;y<20;y++){let M=Yi*y/20;g.cast(e,mn,new Qe(1.6,1.6,9).rotateZ(M),p+16.6*Math.cos(M),v+16.6*Math.sin(M),b+7)}g.rim(e,pi,p,v,b+12,15.5,1.4),g.disc(e,mn,p,v,b+12.5,14.3,2),g.wire(e,fi,[[p-5,v+12,b+13],[p-2,v+5,b+13]],1)}return g.finish(!0),{needle:d,second:h,horizon:c}}function by(n,{glove:e,metal:t}){let i=new k(278,42,10),s=new k(.61,-.51,.67).normalize(),r=new k(-.46,.65,.86).projectOnPlane(s).normalize(),o=new k().crossVectors(s,r),a=new We().makeBasis(o,s,r).setPosition(i),c=(m,p,v=0)=>new k(Math.sin(v)*p,m,Math.cos(v)*p).applyMatrix4(a);function l(m,p,v,b=0,y=Yi){let M=v.map(([R,C])=>new ae(C,R)),E=new li(M,Math.ceil(32*y/Yi),b,y);n.cast(m,p,E.applyMatrix4(a))}let u=(m,p,v)=>n.wire(t,mn,m.map(([b,y])=>c(b,y,p).toArray()),v,6);l(e,Ko,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,Qo,f,-.44,.97);for(let m of[-.44,.53])u(f,m,1.25);l(e,Qo,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,ou,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,mn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let h=c(103,50.5);Bf(n,t,h.x,h.y,h.z,14,new nn().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,v=213+m*4,b=[12.8,13,12.2,10.5][m],y=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[v+5,p-1,-22],[v,p-4,-7],[v+4,p-8,7]];n.wire(e,xl,y,b,12),n.cast(e,Ko,new kt(b,12,8).scale(1,.98,1.2),...y[5]),n.wire(e,Ko,y.slice(1,5),b+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,xl,x,16,14),n.wire(e,Ko,x.slice(1,4),17.2,14),n.cast(e,Ko,new kt(15.9,16,12),...x[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function Ey(n,e){let{shell:t,glove:i,metal:s}=e,r=qs(n);r.plate(t,jo,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,fi,0,0,7,59,41,56),r.disc(t,gl,0,0,21,51,15,60),r.rim(s,mn,0,0,21,48.5,4.4),r.disc(i,xl,0,0,22,44,6),r.rim(s,pi,0,0,22,43,1.3),Bf(r,s,0,0,23,32),r.finish();let o=qs(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,xl,a,2,20,9),o.plate(s,mn,a,8,5,5),o.plate(t,gl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,mn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,Qo,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,pi,new kt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,gl,new kt(20,24,12).scale(1,.42,.76),234,98,-2),by(o,e),o.finish(!0)}function Of(n){let e=new at;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new at;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=yy();_y(e,i);let s=My(e,i);Ey(t,i),n.add(e);function r(o,a,c){let l=ht.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*Yi*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var kr=Math.PI*2,ta=(n,e,t)=>new k(n,e,t),Zi=(n,e=.54,t=.31)=>new Xe({color:n,metalness:e,roughness:t}),ea=n=>new pt({color:n,toneMapped:!1}),au=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function na(n,e){let t=e<.5?0:3,i=e*2-t/3,s=1-i;return s*s*s*n[t]+3*s*i*(s*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}function Sy(n,e,t){let[i,s,r]=au[e],o=[],a=[],c=[],l=[],u=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),d=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,h=u.length-1;for(let x=0;x<=f;x++){let m=x/f,p=na(i,m),v=na(s,m),b=na(r,m),y=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let M=0;M<=h;M++){let E=u[M],R=M>10?-.16:.24,C=(v-b)*(R*Math.sin(Math.PI*E)-.11*E);t&&new Ce(d[M]).toArray(l,l.length);let A=o.length/3;if(o.push(n*p,ht.lerp(v,b,E),y+C),a.push(m,E),x<f&&M<h){let w=A+h+1;c.push(A,A+1,w,w,A+1,w+1)}}}let g=new Ke;return g.setAttribute("position",new Ee(o,3)),g.setAttribute("uv",new Ee(a,2)),t&&g.setAttribute("color",new Ee(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function wy(){return new Et({transparent:!0,depthWrite:!1,side:tn,forceSinglePass:!0,vertexShader:`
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
      }`})}function Ty(n,e,t,i){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new ot(new Float32Array(120*o.length*3),3);c.setUsage(Jo);let l=[],u=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let v=l.length/3,b=v+o.length,y=new Ce(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(y.r,y.g,y.b),m<14&&p<o.length-1&&u.push(v,b,v+1,v+1,b,b+1)}let d=new Ke;d.setIndex(u),d.setAttribute("position",c),d.setAttribute("color",new Ee(l,3)),d.boundingSphere=new Si(ta(0,0,0),.36);let f=Zi(16777215,.61,.37);f.side=tn,f.vertexColors=!0;let h=new we(d,f);h.position.set(e,t,.099),n.add(h);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:ht.lerp(g,x,m);let p=0;for(let v=0;v<8;v++)for(let b=0;b<=14;b++){let y=ht.lerp(g,.34,b/14),M=i*(2.5*(y-g)+.65*(y-.34));for(let E of o){let R=M+(v+E)*kr/8;c.setXYZ(p++,y*Math.cos(R),y*Math.sin(R),.026*y*Math.sin(E*Math.PI))}}c.needsUpdate=!0,d.computeVertexNormals()}}function Ay(){let n=[];for(let e of[-1,1])au.forEach(([t,i],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;n.push({x:e*na(t,a),y:na(i,a),z:c-1.6,sign:e,feather:s,t:a})}});return n}function vl(n,{exterior:e=!1}={}){let t=new at;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Zi(15050586,.64,.25),s=Zi(16766352,.57,.24),r=Zi(861258,.38),o=Zi(730197,.29,.23),a=e?new Xe({vertexColors:!0,side:tn,metalness:.39,roughness:.3}):wy(),c=Zi(11033639,.64,.27),l=Zi(2372426),u=Zi(530216),d=Zi(12364945,.45),f=ea(9304319),h=ea(16759637),g=ea(4959187),x=new Map;function m(w,_,S,T,P,I=0,L=0){_.rotateX(L).rotateZ(I).translate(S,T,P),x.has(w)||x.set(w,[]),_.index||_.setIndex(Array.from({length:_.attributes.position.count},(F,D)=>D)),x.get(w).push(_)}let p=(w,_,S,T,...P)=>m(w,new Qe(_,S,T),...P),v=(w,_,S,T,P,I,L=!1)=>m(w,new Lt(_,S,6,_>.5?96:_>.2?64:20),T,P,I,0,L?Math.PI/2:0),b=(w,_,S,T)=>m(w,new Mt(_,_,S,128),0,T,0);function y(w,_,S){let T=new Pn(_);m(w,new hi(T,Math.max(4,_.length),S,5,!1),0,0,0)}function M(w,_,S,T,P){m(w,new en(_,{depth:T,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,S)}if(!e){b(u,1.6,.085,.0425),b(i,1.571,.025,.095),b(l,1.54,.188,.201),b(i,1.552,.035,.311),b(r,1.523,.045,.35),b(u,1.42,.045,.369),b(l,1.025,.016,.397);for(let[_,S,T,P]of[[1.581,.009,.083,h],[1.539,.012,.26,u],[1.493,.011,.373,s],[1.387,.008,.392,i],[1.05,.012,.393,g],[.97,.009,.406,i],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,i]])v(P,_,S,0,T,0,!0);for(let _=0;_<64;_++){let S=kr*_/64,T=Math.sin(S),P=Math.cos(S),I=new Qe(.018,.008,_%4?.05:.175);m(_%4?l:i,I.rotateY(S),T*1.245,.393,P*1.245),!(_%4)&&(m(u,new Qe(.29,.122,.035).rotateY(S),T*1.54,.184,P*1.54),m(h,new Qe(.21,.028,.015).rotateY(S),T*1.56,.183,P*1.56))}b(r,.21,.044,.426),v(f,.144,.01,0,.45,0,!0),m(f,new Mt(.007,.025,.185,16),0,.539,0);let w=ea(7659519);w.transparent=!0,w.depthWrite=!1,w.opacity=.33,m(w,new Mt(.004,.012,.632,12),0,.91,0),v(f,.974,.008,0,.417,0,!0),v(g,.484,.005,0,.419,0,!0),v(c,1.538,.014,0,.28,0,!0),v(s,1.52,.009,0,.365,0,!0)}function E(w,_,S,T,P=.004){let I=new Pt(_.map(([L,F])=>new ae(L,F)));I.closePath(),M(w,I,S,T,P)}E(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),E(i,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),E(u,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),E(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),E(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),E(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let w of[-1,1]){E(w<0?d:l,[[0,1.27],[w*.045,1.782],[0,1.756]],.15,.014);for(let _=0;_<4;_++){let S=1.889+_*.084;y(_%2?i:s,[ta(0,S-.044,.213),ta(w*.052,S,.213),ta(0,S+.044,.213)],.005),p(i,.062,.006,.009,w*.041,S,.212,w*.81)}}p(s,.008,.34,.009,0,2.016,.214);let R=[];for(let w of[-1,1]){let D=function(W,Z,G,X,te,le){let he=[[Z,X+le],[Z+le,X],[G-le,X],[G,X+le],[G,te-le],[G-le,te],[Z+le,te],[Z,te-le],[Z,X+le]].map(([me,De])=>new ae(me,De));m(W,new li(he,72),_,S,0,0,Math.PI/2)};for(let W=au.length-1;W>=0;W--)m(a,Sy(w,W,e),0,0,0);let _=w*.732,S=2.511,T=Math.atan(.57)*w,P=W=>1.867+.57*W,I=(W,Z,...G)=>E(W,Z.map(([X,te])=>[w*X,te]),...G);I(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),I(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),I(d,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(i,.17,.068,.03,w*.267,2.17,.077,w*.384),p(u,.153,.05,.012,w*.267,2.17,.096,w*.384);for(let W=-3;W<=3;W++){let Z=.267+W*.019;p(s,.005,.044,.006,w*Z,2.17+(Z-.267)*.404,.105,-w*.36)}let L=ea(8843263),F=(W,Z,G,X,te=0)=>p(W,1.712,Z,G,.84*w,P(.84)+te,X,T);F(u,.145,.098,-.038),F(c,.119,.029,.022),F(l,.096,.022,.046),F(r,.06,.01,.061),F(L,.025,.01,.071),F(s,.009,.013,.042,-.065);for(let W of[.263,.342,1.2,1.285])p(i,.028,.172,.103,w*W,P(W),-.034,T);for(let W of[-1,1]){let Z=_+W*.395;I(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([X,te])=>[.732+W*w*X,te]),-.102,.202),p(s,.018,.326,.013,Z+W*.008,S-.17,.108,W*.205);let G=(X,te,le,he)=>m(X,new Mt(te,te,le,24),Z,S,he,0,Math.PI/2);G(c,.065,.263,.012),G(s,.053,.012,.151),G(l,.044,.014,.166),G(i,.026,.011,.18),v(s,.024,.004,Z,S,.187)}D(l,.314,.399,-.125,.105,.012),D(i,.305,.41,.104,.153,.008),D(o,.319,.385,.15,.174,.005),v(s,.402,.009,_,S,.154),v(c,.394,.008,_,S,.151),v(s,.385,.005,_,S,.171),v(i,.396,.013,_,S,-.113),v(s,.315,.007,_,S,.165),v(c,.313,.009,_,S,-.081);for(let W=0;W<16;W++){let Z=kr*W/16,G=(me,De)=>[_+Math.cos(me)*De,S+Math.sin(me)*De];p(i,.026,.031,.203,...G(Z,.397),-.004,Z),p(c,.014,.013,.19,...G(Z,.412),-.004,Z);let X=[];for(let me=0;me<=8;me++){let De=me/8;X.push(ta(...G(Z+De*kr/16,.347+.022*Math.sin(Math.PI*De)),.177))}if(y(i,X,.0026),W%2)continue;let[te,le]=G(Z,.349),he=[];for(let me=0;me<16;me++){let De=Z+me*kr/16,z=me%2?.012:.024;he.push([te+z*Math.cos(De),le+z*Math.sin(De)])}E(s,he,.177,.005,0),p(o,.014,.014,.007,te,le,.185,Z+kr/8)}let B=1.471,H=P(B);p(u,.424,.207,.187,B*w,H,.022,T),p(i,.406,.192,.025,B*w,H,.129,T),p(l,.383,.164,.025,B*w,H,.148,T);for(let W of[-1,1]){let Z=W*.205;p(s,.022,.206,.176,B*w+Z*Math.cos(T),H+Z*Math.sin(T),.097,T)}let V=[];for(let W=0;W<3;W++){let Z=(W-1)*.123,G=B*w+Z*Math.cos(T),X=H+Z*Math.sin(T);if(p(u,.11,.139,.014,G,X,.166,T),W===2)continue;let te=new at;te.position.set(G,X,.185),te.rotation.z=T;let le=new we(new Qe(.103,.129,.014),f);te.add(le);let he=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][W].map(([me,De,z,ce])=>new Qe(.013*Math.hypot(z-me,ce-De)+.01,.012,.006).rotateZ(Math.atan2(ce-De,z-me)).translate((me+z-4)*.0065,(De+ce-6)*.0065,.01));te.add(new we(xt(he),u)),t.add(te),te.visible=!1,V.push(te)}p(i,.274,.092,.09,_,S-.395,.155);for(let W of[-.078,0,.078])p(i,.009,.049,.009,_+W,S-.395,.22);p(u,.25,.069,.024,_,S-.395,.209);let Y=new we(new Qe(.08,.057,.026),s);Y.position.set(_,S-.395,.23),t.add(Y);let K=new we(new Qe(.078,.044,.013),f);K.rotation.z=T,t.add(K),R.push({stamps:V,counter:Y,pulse:K,track:L,sign:w,x:_,railY:P,iris:Ty(t,_,S,w)})}for(let[w,_]of x){let S=xt(_);t.add(new we(S,w));for(let T of _)T.dispose()}x.clear();let C=-1;function A(w,_,S){let T=C<0?1:1-Math.exp(-13*Math.max(0,w-C));C=w;let P=_.scene,I=P==="gate"||P==="trace"||P==="proof";for(let L=0;L<2;L++){let F=R[L],D=I?S?.[L]:null,B="",H="",V=!1,Y=!1;D?(H=D.slot,(D.receipt==="A"||D.receipt==="B")&&(B=D.receipt),V=D.receipt==="Empty"||/denied|blocked|suppressed/.test(D.label),Y=D.label==="B released"):P==="pair"||P==="extra"?(V=P==="extra"&&L===1,B="AB"):P==="queue"||P==="contain"?H="A":P==="comparison"?(V=L===1&&_.choice==="WITHDRAW",V||(B="A")):P==="outcome"?(H="A",V=_.policy==="SHUTDOWN",V||(B="A")):P==="solved"&&(B="B",H="B"),F.iris(V?.003:H==="A"&&!B?.145:.302,T),F.counter.position.x=F.x+(H==="A"?-.078:H==="B"?.078:0),F.track.color.setHex(V?16753477:H==="A"&&!B?16174726:8843263),F.pulse.visible=Y;let K=.185+w*.83%1*1.128;F.pulse.position.set(K*F.sign,F.railY(K),.084);for(let W=0;W<F.stamps.length;W++)F.stamps[W].visible=B.includes("AB"[W])}}return A(0,{scene:"deck"}),{update:A,perches:e?[]:Ay()}}var Vr=[-1,1],fs=(n,e=.54,t=.33)=>new Xe({color:n,metalness:e,roughness:t}),cu=(n,e)=>new pt({color:new Ce(n).multiplyScalar(e)});function Ry(n){let e=new Map;function t(o,a,c=0,l=0,u=0,d=0){d&&a.rotateZ(d),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new Ke,l=a.reduce((p,v)=>p+v.attributes.position.count,0),u=a.reduce((p,v)=>p+(v.index?.count??v.attributes.position.count),0),d=l>65535?new Uint32Array(u):new Uint16Array(u),f=new Float32Array(l*3),h=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*x),h.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let v=p.index?.count??p.attributes.position.count;for(let b=0;b<v;b++)d[m++]=x+(p.index?p.index.array[b]:b);x+=p.attributes.position.count,p.dispose()}c.setIndex(new ot(d,1)),c.setAttribute("position",new ot(f,3)),c.setAttribute("normal",new ot(h,3)),c.setAttribute("uv",new ot(g,2)),n.add(new we(c,o))}e.clear()}function s(o,a,c,l,...u){t(o,new Qe(a,c,l),...u)}function r(o,a,c,l,u){t(o,new en(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:i}}function Cy(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Wt(e,128,128);s.magFilter=_t,s.minFilter=Dt,s.wrapS=s.wrapT=At,s.generateMipmaps=!0,s.needsUpdate=!0;let r=fs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function yl(n,e){let t=new Pt;function i([s,r,o,a,c,l],u){let d=u?1:-1;u?t.lineTo(d*s,-3.06):t.moveTo(d*s,-3.06),t.lineTo(d*r,-.28),t.quadraticCurveTo(d*o,.59,d*a,1.05),t.lineTo(d*c,l-.16),t.quadraticCurveTo(d*(c-.28),l,d*(c-.65),l),t.lineTo(-d*(c-.65),l),t.quadraticCurveTo(-d*(c-.28),l,-d*c,l-.16),t.lineTo(-d*a,1.05),t.quadraticCurveTo(-d*o,.59,-d*r,-.28),t.lineTo(-d*s,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function Iy(n){let e=new Pt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new ae(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new ci(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function zf(n){let e=new at;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:s,finish:r}=Ry(e),o=fs(330774,.28,.64),a=fs(1516340),c=fs(2372426,.49,.39),l=Cy(),u=fs(730712,.42,.25),d=fs(14722140,.68,.25),f=fs(9589549,.61),h=fs(15128506,.28),g=cu(16756048,4.7),x=cu(16750142,1.55),m=cu(7333631,1.65),p=_=>new Pt(_.map(([S,T])=>new ae(S,T))),v=_=>[8+_,8+_,8+_,7.28+_,2.4+_*.32,4+_],b=_=>[10.94+_,10.16+_,9.93+_,9.45+_,6.6+_,5.11+_],y=(_,S,T,P,I,L,F)=>s(_,yl(S(T),S(P)),I,L,F),M=new at;M.name="Simurgh \u2022 exterior twin receivers",M.scale.set(15.8,12.9,15.8),M.position.set(0,-19.35,3.28),e.add(M),vl(M,{exterior:!0}),s(a,yl(v(.75),b(.2)),-.85,21.3,.07),s(l,yl(v(.21),b(.04)),.05,.98,.055),s(a,yl(v(.37),b(-.28)),.13,.12,.034),y(f,b,-.17,-.052,.147,.095,.017),y(d,v,.2,.32,.157,.2,.019),y(o,v,.01,.18,.11,1.05,.01),y(x,v,.055,.094,.133,.055,.007);for(let _=0;_<5;_++){let S=-1.46-3.34*_;y(c,v,.03,.85,S,.48,.044),y(f,v,.01,.27,S+.056,.5,.018),y(g,v,.068,.151,S+.082,.19,.01),y(d,v,.6,.66,S+.049,.08,.009);for(let T of Vr)i(a,.98,.52,.89,T*8.31,-2.74,S-.28),i(l,.67,.18,.91,T*8.23,-2.42,S-.28),i(g,.28,.064,.08,T*8.23,-2.7,S+.19)}for(let _ of[.21,-4.62,-11.3]){i(u,4.13,.85,.21,0,4.49,_);for(let S of[4.076,4.897])i(d,4.2,.053,.09,0,S,_+.12);for(let S=-2;S<=2;S++){let T=S===0?.67:.46,P=new en(Iy(T),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(d,P,S*.799,4.49,_+.13),i(S?l:x,.185,.185,.056,S*.799,4.49,_+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(d,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let _ of Vr){let S=(P,I,L,F,D)=>s(P,p(I.map(([B,H])=>[_*B,H])),L,F,D),T=(P,I,L,F,D,B,H,V=0)=>i(P,I,L,F,D*_,B,H,V*_);S(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),S(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),S(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),S(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),S(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),T(c,9.7,.53,23.1,14.05,-3.18,-10.67),T(d,9.85,.072,.11,14.05,-3.04,.95),T(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),T(l,7.9,.43,.49,12.81,2.33,-.79),T(o,6.7,.61,.23,13.25,1.31,-.86),T(d,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let I=10.35+.34*P;T(P%4===0?x:g,.262,.173,.09,I,1.31,-.73),P%3===0&&T(l,.113,3.82,.22,I,-1.07,-.83),P%5!==0&&T(P%3?x:g,.166,.2,.08,I+.17,-2.45,-.76)}for(let P=0;P<40;P++){let I=18.4+.46*P,L=.41-.093*(I-18.4);P%9!==0&&T(P%5?x:g,.35,.108,.09,I,L,-3.62,-.093)}for(let P=0;P<8;P++){T(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),T(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let I=0;I<2;I++)T((P+I)%3?g:x,.246,.168,.13,7.73+P*.84-I*.16,3.15+I*.78,-2.96)}S(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),T(f,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])T(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let I=9.99-.226*P,L=-1.95+.617*P;t(d,new Mt(.078,.084,.09,8).rotateX(Math.PI/2),_*I,L,.191),T(o,.088,.019,.027,I,L,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let _=-15;_<=15;_++){let S=.53*_;i(a,.45,7.1,.091,S,.52,-15.91),_%4===0&&i(f,.043,7.1,.057,S,.52,-15.83)}for(let[_,S,T,P]of[[o,3.21,.14,-2.93],[d,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(_,new Mt(S,S,T,64),0,P,-12.4);for(let _ of Vr){i(l,.255,.81,.6,_*.92,-2.11,-12.39,_*.21);for(let S=0;S<2;S++){let T=-1.025-S*.32,P=_*(2.83-S*.17),I=new Pt;I.moveTo(0,-1.98),I.bezierCurveTo(.24*_,T+.26,1.87*_,T-.98,P,T),I.bezierCurveTo(2.07*_,T-.99,.45*_,-1.47,0,-1.98),I.closePath(),s(d,I,-11.96-S*.26,.94,.051),s(h,I,-11.9-S*.26,.075,.015)}i(m,.69,.046,.12,_*.97,-1.805,-11.96)}t(u,new kt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(d,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let _=0;_<27;_++){let S=-15+_*2;for(let T=0;T<8;T++)i(l,1.983,.085,1.981,T*2-7,-3.0425,S);for(let T of Vr){let P=T*7.69;i(a,.61,.181,1.983,P,-2.936,S),i(d,.09,.033,1.974,T*7.45,-2.842,S),i(x,.113,.071,.344,P,-2.829,S),S<0&&(i(c,.85,.47,1.99,P,-2.71,S),i(g,.132,.084,.436,T*7.259,-2.68,S))}}for(let _ of Vr){for(let S of[4.08,4.79,6.86])i(f,.046,.02,38,_*S,-2.992,19);i(o,.62,.022,38,_*4.435,-2.991,19),i(d,.129,.045,9.45,_*.56,-2.993,-4.725),i(x,.052,.021,9.45,_*.56,-2.963,-4.725);for(let S=0;S<6;S++)i(c,.57,.26,6.31,_*6.64,-3.58,3.16+6.33*S),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*S+_*.54)}let E=24,R=new Vi(new Qe(.424,.074,.781),g,E*2);R.name="Paired approach lights";let C=new We;for(let _=0;_<E;_++){let S=(_+.5)*38/E;for(let T of Vr){let P=T*4.435;i(f,.546,.052,.912,P,-2.963,S),R.setMatrixAt(_*2+(T>0?1:0),C.makeTranslation(P,-2.929,S))}}r(),e.add(R);let A=new Ce;function w(_){for(let S=0;S<E;S++){let T=(S/E+_*.56)%1,P=.76+1.65*Math.exp(-260*(T-.5)**2);A.setScalar(P),R.setColorAt(S*2,A),R.setColorAt(S*2+1,A)}R.instanceColor.needsUpdate=!0}return w(0),R.instanceColor.setUsage(Jo),{update:w}}var _l=class extends ki{constructor(){super();let e=new Qe;e.deleteAttribute("uv");let t=new Xe({side:sn}),i=new Xe,s=new wi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new we(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Vi(e,i,6),a=new Qt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new we(e,Gr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new we(e,Gr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new we(e,Gr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new we(e,Gr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new we(e,Gr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let h=new we(e,Gr(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Gr(n){return new Oo({color:0,emissive:16777215,emissiveIntensity:n})}var Wr=class n extends we{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Gt;let i=this,s=t.color!==void 0?new Ce(t.color):new Ce(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Yn,d=new k,f=new k,h=new k,g=new We,x=new k(0,0,-1),m=new lt,p=new k,v=new k,b=new lt,y=new We,M=this.camera,E=new Cn(r,o,{samples:l,type:Ai}),R=new Et({name:c.name!==void 0?c.name:"unspecified",uniforms:ll.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=E.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(C,A,w){if(f.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(w.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),p.subVectors(f,h),p.dot(d)>0===!0&&this.forceUpdate===!1)return;p.reflect(d).negate(),p.add(f),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(h),v.subVectors(f,x),v.reflect(d).negate(),v.add(f),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(d),M.lookAt(v),M.far=w.far,M.updateMatrixWorld(),M.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let S=M.projectionMatrix;b.x=(Math.sign(m.x)+S.elements[8])/S.elements[0],b.y=(Math.sign(m.y)+S.elements[9])/S.elements[5],b.z=-1,b.w=(1+S.elements[10])/S.elements[14],m.multiplyScalar(2/m.dot(b)),S.elements[2]=m.x,S.elements[6]=m.y,S.elements[10]=m.z+1-a,S.elements[14]=m.w,i.visible=!1;let T=C.getRenderTarget(),P=C.xr.enabled,I=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(E),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(A,M),C.xr.enabled=P,C.shadowMap.autoUpdate=I,C.setRenderTarget(T);let L=w.viewport;L!==void 0&&C.state.viewport(L),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};Wr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Py(n){let e=new Wr(new gt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Wr.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Vo,e.renderOrder=-10,n.add(e),e}var Hf=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function kf(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=Py(e),i=(m=!1)=>new Cn(1,1,{type:Ai,depthBuffer:m,samples:m?2:0}),s=i(!0),r=i(),o=i(),a=new Ns(-1,1,1,-1,0,1),c=new ae,l=new Et({vertexShader:Hf,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new ae},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new Et({vertexShader:Hf,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new we(new gt(2,2),l);d.frustumCulled=!1;function f(){n.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function h(m,p,v,b,y){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(v/p.width,b/p.height),l.uniforms.extract.value=y,n.setRenderTarget(p),n.render(d,a)}function g(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(s),n.render(e,m),d.material=l,h(s,r,.35,.35,!0),h(r,o,1.1,0,!1),h(o,r,0,1.1,!1),d.material=u,n.setRenderTarget(null),n.render(d,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,d.geometry,l,u])m.dispose()}return f(),{draw:g,resize:f,dispose:x}}var Ji=Math.PI*2,Vf=(n,e,t)=>new k(n,e,t),Xr=(n,e,t)=>new Xe({color:n,metalness:e,roughness:t});function Ly(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,c=1/0;for(let u=Math.floor(o)-1;u<=Math.floor(o)+1;u++)for(let d=Math.floor(r)-1;d<=Math.floor(r)+1;d++){let f=(d&7)+8*(u&7),h=(d+t(f)-r)**2+(u+t(f+87)-o)**2;h<a?(c=a,a=h):h<c&&(c=h)}let l=255-Math.round(44*Math.max(0,1-18*(c-a)));e.fill(l,4*s,4*s+3),e[4*s+3]=255}let i=new Wt(e,128,128);return i.wrapS=i.wrapT=At,i.magFilter=_t,i.minFilter=Dt,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Ml(n,e,t,i=!1){let s=[],r=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=n;l++){let u=t(l/n,c/e);if(s.push(u.x,u.y,u.z),r.push((u.z-.47*u.x)/162,(u.y+.34*u.x)/162),!l||!c)continue;let d=s.length/3-1,f=d-n-2,h=i?d-1:f+1,g=i?f+1:d-1;o.push(f,h,d,f,d,g)}let a=new Ke;return a.setAttribute("position",new Ee(s,3)),a.setAttribute("uv",new Ee(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Gf(n){let e=new at;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=Xr(15114582,.69,.235),i=Xr(10048291,.63,.32),s=Xr(731221,.38,.2),r=Xr(331033,.36,.25),o=Xr(15916995,.14,.265);o.map=Ly();let a=Xr(276040,.46,.12);a.emissive.setHex(10553);let c=new pt({color:16753713});c.color.multiplyScalar(3);let l=new pt({color:708077}),u=new Map;function d(M,E){u.has(M)||u.set(M,[]),u.get(M).push(E)}function f(M,E,R=!1){let C=new li(E.map(([A,w])=>new ae(A,w)),48);R&&C.rotateX(Math.PI/2).translate(0,156,0),d(M,C)}function h(M,E,R){let C=Array.from({length:R+1},(A,w)=>M(w/R));d(t,new hi(new Pn(C),R,E,5))}f(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),f(i,[[151,5],[151,10],[147,26],[141,31],[129,31]]),f(t,[[152,6],[153,8],[151,11],[148,11]]),f(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),f(t,[[117,33],[115,36],[111,36],[109,33]]),f(i,[[85,33],[81,45],[73,49],[68,58],[0,58]]),f(t,[[72,49],[72,54],[65,60],[48,60]]);for(let M=0;M<4;M++){let E=new Lt(94,4,6,12,1.27);d(c,E.rotateZ(.15+M*Ji/4).rotateX(Math.PI/2).translate(0,36,0))}function g(M,E,R=0){let C=Math.sin(E),A=Math.cos(E);return Vf((146+R)*A*Math.sin(M),154+(105+R)*C,(119+R)*A*Math.cos(M)+13*C)}let x=M=>-.059-.2*(1-Math.cos(M));for(let M of[!1,!0])d(M?s:o,Ml(56,14,(E,R)=>{let C=Ji*E,A=M?x(C):-Math.PI/2,w=M?Math.PI/2:x(C);return g(C,A+(w-A)*R)}));h(M=>g(Ji*M,x(Ji*M)),2.1,56);for(let M of[-1,1]){let E=function(C,A){let w=.5-.5*Math.cos(Math.PI*C),_=Math.sin(Math.PI*C)*(.4-.14*w);return g(M*(.49+2.36*w),.365-.32*w+(2*A-1)*_,2.4)};d(o,Ml(24,8,E,M<0));for(let C of[0,1])h(A=>E(A,C),2,24);for(let C of[0,1]){let A=function(w,_){let S=Math.sin(Math.PI*w)**.72*(1.35-.83*w),T=132+47*w+(17*Math.cos(Ji*_)+9)*S-7*C,P=150-76*w**1.6+24*Math.sin(Ji*_)*S-25*C;return Vf(M*T,P,43-(205-12*C)*w)};d(o,Ml(20,12,A,M<0));for(let w of[.25,.75])h(_=>A(_,w),1.9,20)}let R=(C,A)=>g(M*(.92+.205*Math.cos(Ji*C)*A),-.72+.102*Math.sin(Ji*C)*A,2.4);d(r,Ml(20,3,R,M>0)),h(C=>R(C,1),1.6,20);for(let C=-1;C<=1;C++)h(A=>g(M*(.92+.084*C+.06*(A-.5)),-.815+.19*A,3),1.3,4)}f(i,[[70,73],[70,115],[68,121],[50,121]],!0),f(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),f(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),f(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),f(r,[[40,131],[39,133],[36,134],[35,132]],!0),f(l,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let M=0;M<8;M++){let E=new Qe(2,6,2).translate(0,53,128);d(t,E.rotateZ(M*Ji/8).translate(0,156,0))}for(let[M,E]of u){let R=new we(xt(E),M);R.castShadow=R.receiveShadow=M.isMeshStandardMaterial===!0,e.add(R);for(let C of E)C.dispose()}u.clear();let m=new at;m.position.set(0,156,134);let p=new we(new kt(17,24,12),l);p.scale.z=.32;let v=new pt({color:8583935});v.color.multiplyScalar(3.5);let b=new we(new kt(9,20,10),v);b.position.z=4,b.scale.z=.45,m.add(p,b),e.add(m),n.add(e);function y(M){m.position.x=4*Math.sin(M*.71)*Math.sin(M*.36),m.position.y=156+2.4*Math.sin(M*.91),m.scale.setScalar(.965+.035*Math.cos(M*1.64))}return{update:y}}function Dy(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=i()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*i(),d=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),f=4*(r*256+c);e[f]=128+u,e[f+1]=190+u+23*d,e[f+3]=255}}let s=new Wt(e,256,256);return s.wrapS=s.wrapT=At,s.magFilter=_t,s.minFilter=Dt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Wf(n){let e=new at;e.name="Perch \u2022 observation gallery";let t=new Map,i=Dy();function s(_,S,T,P=0){let I=new Xe({color:_,metalness:S,roughness:T,vertexColors:!0,emissive:P?_:0,emissiveIntensity:P});return S>.35&&(I.roughnessMap=I.bumpMap=i,I.bumpScale=.018),t.set(I,[]),I}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),c=s(664132,.39,.4),l=s(14852683,.65,.31,.052),u=s(9786154,.62,.43),d=s(16753206,.57,.32,.78),f=s(16747821,.25,.31,1.95),h=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),x=new k(0,1,0),m=new We;function p(_,S,T,P,I,L,F){let D=S.index?S.toNonIndexed():S;D!==S&&S.dispose();let B=D.attributes.position,H=new Float32Array(B.count*3);for(let V=0;V<B.count;V++){let Y=F?F(B.getX(V),B.getY(V),B.getZ(V)):1;H.fill(Y,3*V,3*V+3)}D.setAttribute("color",new ot(H,3)),L&&D.applyQuaternion(L),D.translate(T,P,I).applyMatrix4(m),t.get(_).push(D)}function v(_,S,T,P,I,L,F,D=!1){let B=(V,Y)=>.42+.58*(1-(2*V/I)**4)*(1-(2*Y/L)**4),H=new Qe(I,L,F,D?4:1,D?4:1);if(_.roughnessMap){let{uv:V,normal:Y}=H.attributes;for(let K=0;K<V.count;K++){let W=Y.getX(K)?F:I,Z=Y.getY(K)?F:L;V.setXY(K,S+V.getX(K)*W,T+P+V.getY(K)*Z)}}p(_,H,S,T,P,null,D?B:null)}function b(_,S,T,P,I=10){let L=new k(...S),F=new k(...T).sub(L),D=L.addScaledVector(F,.5),B=F.length(),H=new Mt(P,P,B,I),V=H.attributes.uv;for(let Y=0;Y<V.count;Y++)V.setXY(Y,V.getY(Y)*B,V.getX(Y)*Math.max(1,Math.round(P*Math.PI*2)));p(_,H,D.x,D.y,D.z,new nn().setFromUnitVectors(x,F.normalize()))}function y(_,S,T,P=.025){b(r,[_,S,T-.005],[_,S,T+.008],P*1.42,8),b(l,[_,S,T+.006],[_,S,T+.017],P,6)}function M(_,S,T,P,I,L=!1){let F=[[-S,0,-1,0]],D=20;for(let V of[-1,1])for(let Y=0;Y<=D;Y++){let K=(1-V)*Math.PI/4+(1-Y/D)*Math.PI/2;F.push([V*S,T,Math.cos(K),Math.sin(K)])}F.push([S,0,1,0]);let B=I/2,H=[[o,.004,B*.3],[u,-.01,B*.38],[d,-.013,B*.5],[l,-.007,B*.6],[r,-.007,B*.81],[u,-.021,B*.88],[l,-.024,B-.003],[d,-.019,B+.009],[l,-.009,B+.016],[u,.009,B+.015],[r,.019,B+.002],[L?f:d,.044,B+.002],[l,.055,B+.018],[a,.069,B+.026],[c,.178,B+.026],[a,.19,B+.019],[l,.201,B+.032],[d,.218,B+.032],[u,.231,B+.019],[o,.26,B-.005],[o,.26,0]];for(let V of[-1,1]){let Y=.004,K=0;for(let[W,Z,G]of H){let X=[],te=[],le=[],he=[],me=Z-Y,De=G-K,z=Math.hypot(me,De),ce=0;for(let[oe,re,ye,de]of F){let fe=X.length/3,Ve=oe+(P+Y)*ye,He=re+(P+Y)*de;fe&&(ce+=Math.hypot(Ve-X[fe*3-6],He-X[fe*3-5]),V>0?he.push(fe-2,fe,fe+1,fe-2,fe+1,fe-1):he.push(fe-2,fe+1,fe,fe-2,fe-1,fe+1)),X.push(Ve,He,V*K,Ve+me*ye,He+me*de,V*G);let O=[-ye*De/z,-de*De/z,V*me/z];te.push(...O,...O),le.push(ce,0,ce,z)}let se=new Ke;se.setIndex(he),se.setAttribute("position",new Ee(X,3)),se.setAttribute("normal",new Ee(te,3)),se.setAttribute("uv",new Ee(le,2)),p(W,se,0,0,_),Y=Z,K=G}}}function E(_,S,T,P){let I=new Pt,L=P+.25;I.moveTo(P,0),I.lineTo(L,0),I.lineTo(L,L),I.lineTo(0,L),I.absarc(0,0,P,Math.PI/2,0,!0);for(let F of[-1,1]){let D=new en(I,{depth:.16,bevelEnabled:!1});p(o,D,F*_,S,T-F*.08,new nn().setFromAxisAngle(x,F===1?0:Math.PI))}}E(6.82,5.02,-7.98,.99),M(-7.84,6.82,5.02,.98,.46,!0),v(r,0,6.275,-7.98,16.1,.095,.16),v(o,0,.142,-7.84,16,.284,.54),v(a,0,.289,-7.84,15.68,.052,.59),v(l,0,.303,-7.533,15.6,.022,.032);for(let _=-6;_<=6;_++){let S=_*1.18;v(r,S,.137,-7.56,1.156,.195,.05),v(a,S,.138,-7.525,1.105,.158,.038,!0),v(u,S,.14,-7.499,.314,.084,.025),v(h,S,.14,-7.481,.264,.038,.013);for(let T of[-1,1])y(S+T*.48,.135,-7.503,.018)}v(r,0,6.39,-2,16.26,.18,12.25);for(let _=0;_<6;_++){let S=-7+_*2;for(let T=-3;T<=3;T++){let P=T*2.18;v(o,P,6.297,S,2.153,.065,1.974),v(a,P,6.249,S,2.04,.037,1.84),v(o,P,6.22,S,2.008,.034,1.806),Math.abs(T)===2&&(v(r,P,6.18,S,.31,.061,1.8),v(l,P,6.143,S,.178,.026,1.56),v(r,P,6.12,S,.128,.023,1.49),v(f,P,6.107,S,.05,.014,1.16))}}for(let _ of[-1,1])for(let S of[1.09,3.27,5.45])v(r,S*_,6.19,-2,.143,.14,12),v(l,S*_,6.11,-2,.032,.03,12),v(u,(S+.052)*_,6.115,-2,.016,.02,12);for(let _ of[-3.74,1.82,3.68]){M(_,6.46,4.71,1.295,.31);for(let S of[-1,1]){for(let T of[.44,1.05,2.94,3.42,4.24,4.71])y(S*7.875,T,_+.181);v(u,S*7.73,2.29,_,.073,1.16,.15),v(h,S*7.685,2.29,_,.026,1.034,.066)}}function R(_,S,T,P,I=!1){let L=S.length,F=[],D=[];function B(Y){let K=S[(Y+L)%L],W=S[(Y+1)%L];return new ae(K[1]-W[1],W[0]-K[0]).normalize()}let H=S.map(([Y,K],W)=>{let Z=B(!I&&!W?0:W-1),G=B(!I&&W===L-1?W-1:W),X=Z.add(G).normalize();return X.multiplyScalar(P/Math.max(.4,X.dot(G))),[[Y-X.x,K-X.y,0],[Y,K,.72*P],[Y+X.x,K+X.y,0]]});for(let Y=0;Y<(I?L:L-1);Y++){let K=H[Y],W=H[(Y+1)%L];for(let Z=0;Z<2;Z++)for(let G of[K[Z],W[Z],W[Z+1],K[Z],W[Z+1],K[Z+1]])F.push(...G),D.push(G[0],G[1])}let V=new Ke;V.setAttribute("position",new Ee(F,3)),V.setAttribute("uv",new Ee(D,2)),V.computeVertexNormals(),p(_,V,0,0,T)}function C(_,S,T,P,I,L,F){let D=Array.from({length:16},(B,H)=>{let V=H*Math.PI/8,Y=H%2?.7654:1;return[S+I*Y*Math.cos(V),T+L*Y*Math.sin(V)]});R(_,D,P,F,!0)}function A(_){let S=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],T=S.concat(S.slice(1).reverse().map(([I,L])=>[-I,L])),P=new Pt(T.map(([I,L])=>new ae(I,L)));p(c,new en(P,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,_-.07),R(d,T,_+.03,.024,!0),C(d,0,6.008,_+.035,.55,.177,.021);for(let I of[-1,1]){C(d,I*1.32,6.02,_+.035,.54,.151,.02);for(let L of[-1,1])R(l,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([D,B])=>[I*D,6.02+L*B]),_+.034,.021);R(l,[[I*1.88,5.9],[I*1.88,5.97],[I*2.21,6.04]],_+.034,.017);for(let L of[3.78,5.95])v(u,I*L,6.011,_,.71,.13,.14),v(r,I*L,6.011,_+.071,.62,.094,.018),v(h,I*L,6.011,_+.084,.498,.042,.021);for(let L of[1.18,2.62,4.1]){let F=I*7.917;b(u,[F,L,-7.59],[F,L,-7.555],.101,20),b(c,[F,L,-7.554],[F,L,-7.546],.082,20),C(d,F,L,-7.545,.069,.069,.006)}}}A(-7.51);function w(_){let T=-5.73*_,P=new Pt;P.moveTo(-1.6,-1.52),P.lineTo(1.6,-1.52),P.lineTo(1.6,1.6),P.lineTo(-1.6,1.6),P.closePath();let I=new ci(Array.from({length:64},(D,B)=>{let H=-B*Math.PI/32;return new ae(1.335*Math.cos(H),1.335*Math.sin(H))}));P.holes.push(I),p(o,new Ds(P,32),T,1.52,.012),v(r,T,1.52,-1.08,3.56,3.26,.12),b(o,[T,1.52,-1.06],[T,1.52,-.995],1.3,64),v(r,T,1.52,-.976,.052,2.48,.05);for(let D of[-1,1]){v(u,T+D*.08,1.52,-.935,.084,2.22,.05),v(f,T+D*.08,1.52,-.904,.023,1.33,.018),R(u,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([H,V])=>[T+D*H,1.52+V]),-.994,.025);for(let H of[-.69,-.43,-.21])v(u,T+D*1.315,1.52,H,.077,.57,.095),v(h,T+D*1.271,1.52,H,.019,.409,.044)}let L=new Mt(1.345,1.345,1.11,48,1,!0);L.scale(-1,1,1);let F=L.attributes.normal;for(let D=0;D<F.count;D++)F.setXYZ(D,-F.getX(D),-F.getY(D),-F.getZ(D));p(o,L,T,1.52,-.47,new nn().setFromAxisAngle(new k(1,0,0),Math.PI/2));for(let[D,B,H,V]of[[-.91,1.272,.078,a],[-.83,1.244,.018,f],[-.61,1.307,.053,u],[-.36,1.31,.05,l],[-.13,1.33,.022,d],[.02,1.45,.159,o],[.094,1.57,.017,d],[.126,1.475,.057,l],[.155,1.38,.063,c],[.199,1.354,.021,f],[.12,1.312,.047,u],[.083,1.288,.016,h]])p(V,new Lt(B,H,8,64),T,1.52,D);for(let D=0;D<24;D++){let B=D*Math.PI/12;y(T+1.459*Math.cos(B),1.52+1.459*Math.sin(B),.182,.032)}}for(let _ of[-1,1]){m.makeRotationY(-_*Math.PI/2).setPosition(_*8,0,0),v(r,-7.6*_,3.15,-.12,.8,6.3,.24),v(r,-.13*_,3.15,-.12,8.26,6.3,.24),v(r,-5.73*_,4.635,-.12,2.96,3.33,.24),v(r,-5.73*_,.052,-.12,2.96,.104,.24),w(_);for(let S=0;S<5;S++){let T=(-3.38+S*1.635)*_;for(let[P,I]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){v(P===1.954?c:o,T,P,.032,1.607,I,.06,!0);for(let L of[-1,1])y(T+L*.733,P+I*.5-.077,.062,.018)}for(let P=0;P<7;P++)v(r,T,3.435+P*.085,.071,1.258,.047,.025);v(l,T,.68,.081,1.58,.022,.043);for(let P of[-1,1])R(u,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([L,F])=>[T+P*L,F]),.063,.014);v(r,T,.319,.082,.8,.14,.04),v(h,T,.319,.114,.615,.049,.032)}for(let S of[3.18,4.22,4.37,5.65])v(o,-2*_,S,.083,12,.128,.177),v(S===4.37?d:l,-2*_,S,.18,12,.031,.029);for(let S=0;S<8;S++){let T=(-7.25+S*1.5)*_;v(c,T,4.98,.093,1.454,1.02,.144,!0),v(u,T,4.55,.18,1.36,.071,.064),v(d,T,4.545,.222,.64,.019,.027),C(l,T,5.03,.166,.37,.347,.013);for(let P of[-1,1])R(u,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([L,F])=>[T+P*L,5.03+F]),.166,.016)}}m.identity(),v(o,0,5.914,4,16,.828,.33);for(let _ of[-1,1]){v(r,_*6.25,2.75,4,3.5,5.5,.33);for(let S=0;S<3;S++){let T=_*(5.25+S*1.07);v(a,T,2.742,3.796,1.049,5.457,.089,!0),v(c,T,2.82,3.721,.916,4.76,.086,!0),v(l,T,.467,3.659,.896,.043,.039);for(let P=0;P<9;P++)v(r,T,4.21+P*.089,3.661,.747,.049,.053);v(r,T,2.8,3.656,.14,1.56,.048),v(h,T,2.8,3.62,.054,1.308,.038)}}E(3.94,4.94,4,.57),M(4,3.94,4.94,.584,.49);for(let _=-4;_<=4;_++)v(r,_*.87,5.995,3.8,.837,.24,.109),v(_===0?h:g,_*.87,5.995,3.73,.61,.033,.042);for(let[_,S,T]of[[.99,.038,l],[.923,.016,u],[.48,.017,a]])b(T,[-7.78,_,-7.35],[7.78,_,-7.35],S,24);for(let _=-5;_<=5;_++){let S=_*1.516;b(o,[S,0,-7.35],[S,.982,-7.35],.035);for(let[T,P,I,L]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,l],[.86,.11,.047,u]])b(L,[S,T,-7.35],[S,T+P,-7.35],I,12);b(u,[S-.058,.99,-7.35],[S+.058,.99,-7.35],.048,18);for(let T of[-1,1])b(l,[S+T*.046,.99,-7.35],[S+T*.067,.99,-7.35],.052,20)}for(let[_,S]of t){let T=xt(S),P=new we(T,_);P.name="Gallery \u2022 "+_.color.getHexString(),e.add(P);for(let I of S)I.dispose()}return n.add(e),e}var qe=Math.PI,Bt=k,{lerp:ke,clamp:Ln,smoothstep:$t}=ht,El=40,lu=null;function Uy(){if(lu)return lu;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=Float32Array.from({length:e*e*2},()=>.12+.76*s());for(let a=0;a<n;a++){let c=58*s(),l=a*2*qe/n;for(let u=0;u<n;u++){let d=81,f=81,h=u*e/n,g=a*e/n;for(let v=Math.floor(h)-1;v<=Math.floor(h)+1;v++)for(let b=Math.floor(g)-1;b<=Math.floor(g)+1;b++){let y=2*((v+e)%e+e*((b+e)%e)),M=h-v-r[y],E=g-b-r[y+1],R=M*M+E*E;R<d?(f=d,d=R):R<f&&(f=R)}let x=u*2*qe/n,m=.5+.5*Math.sin(x+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*x)),p=2*(a*n+u);t[p]=255-c-26*s(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(f)-Math.sqrt(d))*15)*(.12+.88*m*m)}}let o=new Wt(t,n,n,Ur);return o.wrapS=o.wrapT=At,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=_t,o.anisotropy=4,o.needsUpdate=!0,lu=o,o}function Xf(n){let e=Array.from({length:El},()=>new lt),t=Array.from({length:El},()=>new lt),i={};return Object.entries(n).forEach(([s,[r,o,a,c=0,l=0,u=0]],d)=>{let{r:f,g:h,b:g}=new Ce(r);e[d].set(f,h,g,u),t[d].set(o,a,c,l),i[s]=d}),{slot:i,paint:e,trait:t}}var Fy=tt.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),Ny=`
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
`,By=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function Oy(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${Ny}
    uniform vec4 paint[${El}], trait[${El}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",By).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${Fy}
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
      irradiance += vec3(2.6, 1.27, .42) * max(sunrise - 1., 0.) * gold * gold;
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
  `)}function qf(n,e,{bay:t=!1,overlay:i=null,turns:s=0}={}){let r=new Xe(i?{transparent:!0,depthWrite:!1}:{});return t&&(r.defines.BAY=""),i&&(r.defines.OVERLAY=""),s&&(r.defines.TURNS=s),r.grain=i||Uy(),r.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:r.grain}}),Oy(o)},r}var zy=(()=>{let n=[],e=[];for(let r=0;r<8;r++)n.push([r&1?1:-1,r&2?1:-1,r&4?1:-1]);let t=(r,o)=>n[r].map((a,c)=>a*(c===o?1:.8));function i(...r){let[o,a,c]=r.map(([u,d])=>new Bt(...t(u,d)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&r.reverse(),e.push(...r.map(([u,d])=>3*u+d))}function s(r,o,a,c){i(r,o,a),i(o,c,a)}for(let r=0;r<3;r++){let o=1<<(r+1)%3,a=1<<(r+2)%3,c=1<<r;for(let d of[0,c])s([d,r],[d+o,r],[d+a,r],[d+o+a,r]);let l=(r+1)%3,u=(r+2)%3;for(let d of[0,o,a,o+a])s([d,l],[d,u],[d+c,l],[d+c,u])}for(let r=0;r<8;r++)i([r,0],[r,1],[r,2]);return e})(),nt=(n,e,t)=>Array.from({length:t+1},(i,s)=>n+(e-n)*s/t);function qr(n,e){let t=n.length,i=new Float64Array(t),s=new Float64Array(t);for(let r=1;r<t-1;r++){let o=n[r]-n[r-1],a=n[r+1]-n[r],c=6*((e[r+1]-e[r])/a-(e[r]-e[r-1])/o),l=2*(o+a)-o*s[r-1];s[r]=a/l,i[r]=(c-o*i[r-1])/l}for(let r=t-2;r>0;r--)i[r]-=s[r]*i[r+1];return r=>{let o=0;for(;o<t-2&&r>n[o+1];)o++;let a=n[o+1]-n[o],c=Ln((r-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function Yf(n){let e=[],t={frame:new We,bake:null,axle:0},i=new Bt,s=new Bt;function r(v,b,{at:y=null,spin:M=null,matrix:E=null,shade:R=1,lamp:C=1,fine:A=0}={}){let w=n.slot[v];if(w===void 0)throw new RangeError("Unknown finish "+v);b.index||b.setIndex([...Array(b.attributes.position.count).keys()]);let _=new We;if(M&&_.makeRotationFromEuler(new In(...M)),E&&_.multiply(E),y&&_.setPosition(...y),_.premultiply(t.frame),b.applyMatrix4(_),_.determinant()<0){let{array:I}=b.index;for(let L=0;L<I.length;L+=3)[I[L],I[L+1]]=[I[L+1],I[L]]}let{position:S,normal:T}=b.attributes,P=new Uint8Array(S.count*4);for(let I=0;I<S.count;I++){let L=typeof R=="number"?R:R[I],F=typeof C=="number"?C:C[I];if(t.bake){let[D,B]=t.bake(i.fromBufferAttribute(S,I),s.fromBufferAttribute(T,I));L*=D,F*=B}P.set([w,255*Ln(L,0,1),255*Ln(F,0,1),A||t.axle],4*I)}b.setAttribute("tone",new ot(P,4,!0));for(let I of Object.keys(b.attributes))["position","normal","uv","tone"].includes(I)||b.deleteAttribute(I);e.push(b)}function o(v,b,y,M){let E=new Ke;return E.setAttribute("position",new Ee(v,3)),E.setAttribute("normal",new Ee(b,3)),E.setAttribute("uv",new Ee(y,2)),E.setIndex(M),E}function a(v,b,y,M,E,R,C,A=.006,w){if(A<.004){let L=new Qe(E,R,C),{uv:F,normal:D}=L.attributes;for(let B=0;B<F.count;B++)F.setXY(B,F.getX(B)*(D.getX(B)?C:E)+b,F.getY(B)*(D.getY(B)?C:R)+y+M);r(v,L,{at:[b,y,M],...w});return}let _=[E/2,R/2,C/2],S=Math.min(A,E*.45,R*.45,C*.45),T=[],P=[],I=[];for(let L=0;L<8;L++)for(let F=0;F<3;F++){let D=_.map((B,H)=>(L>>H&1?1:-1)*(H===F?B:B-S));T.push(...D),P.push(...[0,1,2].map(B=>B===F?Math.sign(D[B]):0)),I.push(...F===0?[D[2]+M,D[1]+y]:F===1?[D[0]+b,D[2]+M]:[D[0]+b,D[1]+y])}r(v,o(T,P,I,[...zy]),{at:[b,y,M],...w})}function c(v,b,y,{at:M=[0,0,0],axis:E=null,arc:R=2*qe,...C}={}){let A=[],w=[],_=[],S=[],T=b.slice(1).map(([L,F],D)=>{let B=L-b[D][0],H=F-b[D][1],V=Math.hypot(B,H)||1;return[H/V,-B/V]}),P=0;T.forEach((L,F)=>{let D=[b[F],b[F+1]],B=[T[F-1],T[F+1]].map(Y=>{if(!Y||Y[0]*L[0]+Y[1]*L[1]<.74)return L;let K=Math.hypot(Y[0]+L[0],Y[1]+L[1]);return[(Y[0]+L[0])/K,(Y[1]+L[1])/K]}),H=A.length/3,V=Math.hypot(D[1][0]-D[0][0],D[1][1]-D[0][1]);for(let Y=0;Y<2;Y++)for(let K=0;K<=y;K++){let W=R*K/y,Z=Math.sin(W),G=Math.cos(W);if(A.push(D[Y][0]*Z,D[Y][1],D[Y][0]*G),w.push(B[Y][0]*Z,B[Y][1],B[Y][0]*G),_.push(W*Math.max(D[0][0],D[1][0]),P+Y*V),K&&Y){let X=H+y+1+K,te=H+K;D[0][0]&&S.push(te-1,te,X),D[1][0]&&S.push(te-1,X,X-1)}}P+=V});let I=new We;E&&I.makeRotationFromQuaternion(new nn().setFromUnitVectors(new Bt(0,1,0),new Bt(...E).normalize())),r(v,o(A,w,_,S),{matrix:I,at:M,...C})}function l(v,b,y,M,{sides:E=y<.03?8:y<.08?12:20,top:R=y,edge:C=Math.min(.006,M*.3,y*.3),axis:A,...w}={}){let _=M/2;c(v,y<.03?[[0,-_],[y,-_],[R,_],[0,_]]:[[0,-_],[y,-_],[R,_-C],[R-C,_],[0,_]],E,{at:b,axis:A,...w})}function u(v,b,y,M,E=[0,1,0],R){c(v,[[y,0],[y*.84,M],[0,M]],6,{at:b,axis:E,...R})}function d(v,b,y,M,E=M<.02?6:M<.05?8:14,R){let C=new Bt(...b),A=new Bt(...y).sub(C),w=A.length();c(v,[[M,0],[M,w]],E,{at:b,axis:A.toArray(),...R})}function f(v,b,y,{steps:M=6*b.length,sides:E=y<.02?6:8,swell:R=null,closed:C=!1,...A}={}){let w=new Pn(b.map(F=>new Bt(...F)),C,"centripetal"),_=w.computeFrenetFrames(M,C),S=w.getLength(),T=[],P=[],I=[],L=[];for(let F=0;F<=M;F++){let D=w.getPointAt(F/M),B=y*(R?R(F/M,F):1);for(let H=0;H<=E;H++){let V=2*qe*H/E,Y=_.normals[F].clone().multiplyScalar(Math.cos(V)).addScaledVector(_.binormals[F],Math.sin(V));if(T.push(...D.clone().addScaledVector(Y,B).toArray()),P.push(...Y.toArray()),I.push(S*F/M,V*y),F&&H){let K=F*(E+1)+H,W=K-E-1;L.push(W-1,W,K-1,W,K,K-1)}}}r(v,o(T,P,I,L),A)}function h(v,b,y,M,{plane:E="xy",at:R=[0,0,0],...C}={}){let A=new en(new Pt(b.map(([_,S])=>new ae(_,S))),{depth:y-2*M,bevelEnabled:M>0,bevelSize:M,bevelThickness:M,bevelOffset:-M,bevelSegments:1,curveSegments:1});A.translate(0,0,M-y/2);let w=new We;E==="zy"&&w.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&w.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),r(v,A,{matrix:w,at:R,...C})}function g(v,b,y,M,{flip:E=!1,lift:R=0,normal:C=null,shade:A=1,uv:w=null,..._}={}){typeof y=="number"&&(y=nt(0,1,y)),typeof M=="number"&&(M=nt(0,1,M));let S=[],T=[],P=[],I=[],L=[],F=1e-4,D=new Bt,B=new Bt,H=new Bt,V=y.length,Y=y[0],K=y[V-1],W=M[0],Z=M[M.length-1];M.forEach((G,X)=>y.forEach((te,le)=>{let he=b(te,G);if(C)H.set(...C(te,G));else{let me=Math.max(Y,te-F),De=Math.min(K,te+F),z=Math.max(W,G-F),ce=Math.min(Z,G+F);D.set(...b(De,G)).sub(B.set(...b(me,G))),B.set(...b(te,ce)).sub(H.set(...b(te,z))),H.crossVectors(B,D).normalize(),E&&H.negate()}if(S.push(he[0]+R*H.x,he[1]+R*H.y,he[2]+R*H.z),T.push(H.x,H.y,H.z),P.push(...w?w(te,G,he):[he[0]+he[1],he[2]+.37*he[1]]),L.push(typeof A=="number"?A:A(te,G,he,H)),le&&X){let me=X*V+le,De=me-V;E?I.push(De-1,De,me-1,De,me,me-1):I.push(De-1,me-1,De,De,me-1,me)}})),r(v,o(S,T,P,I),{shade:L,..._})}function x(v,b,{shade:y=null,...M}={}){let E=v.map(([C,A],w)=>{let _=I=>{let[L,F]=[v[I],v[I+1]],D=Math.hypot(F[0]-L[0],F[1]-L[1]);return[(F[1]-L[1])/D,(L[0]-F[0])/D]},S=_(Math.max(0,w-1)),T=_(Math.min(v.length-2,w)),P=1+S[0]*T[0]+S[1]*T[1];return[C,A,(S[0]+T[0])/P,(S[1]+T[1])/P]}),R=new Map;for(let C=0;C<b.length-1;C++){let[A,w,_]=b[C],[S,T]=b[C+1];if(!_)continue;R.has(_)||R.set(_,[[],[],[],[],[]]);let[P,I,L,F,D]=R.get(_);for(let B=1;B<E.length;B++){let H=P.length/3,V=0;for(let[W,Z]of[E[B-1],E[B]].entries()){for(let[G,X]of[[A,w],[S,T]])P.push(Z[0]+G*Z[2],Z[1]+G*Z[3],X),L.push(V,G+X),D.push(y?y(Z[0],Z[1],G,X):1);W||(V=Math.hypot(E[B][0]-Z[0],E[B][1]-Z[1]))}let Y=new Bt(...P.slice(3*H,3*H+3)),K=new Bt(...P.slice(3*H+3,3*H+6)).sub(Y).cross(new Bt(...P.slice(3*H+6,3*H+9)).sub(Y)).normalize();for(let W=0;W<4;W++)I.push(K.x,K.y,K.z);F.push(H,H+1,H+2,H+1,H+3,H+2)}}for(let[C,[A,w,_,S,T]]of R)r(C,o(A,w,_,S),{shade:T,...M})}function m(v){let b=t.frame.clone();v(1),t.frame.multiply(new We().makeScale(-1,1,1)),v(-1),t.frame.copy(b)}function p(v,b){let y=new we(xt(e),v);y.name=b;for(let M of e)M.dispose();return e=[],y}return Object.assign(t,{add:r,raw:o,block:a,lathe:c,drum:l,bolt:u,rod:d,hose:f,plate:h,patch:g,beam:x,both:m,take:p,last:()=>e[e.length-1]})}var du=(n,e)=>qr(n.map(t=>t[0]),n.map(t=>t[e])),Zf=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],fu=Zf[0].slice(1).map((n,e)=>du(Zf,e+1)),[Zs,Kf]=fu;function Mn(n,e){let[t,i,s,r,o,a,c]=fu.map(u=>u(e));if(n<=qe/2){let u=t*Math.sin(n),d=u/o;return[u,i+s*Math.cos(n)+(d<1?r*(1-d*d)**3:0),e]}let l=2*n/qe-1;return[t*ke(Math.sin(n),1-l,c),i-a*ke(-Math.cos(n),l,c),e]}function jf(n,e=1){let i=new Bt,s=new Bt,r=new Bt;return(o,a)=>(i.set(...n(o+.001,a)).sub(r.set(...n(o-.001,a))),s.set(...n(o,a+.001)).sub(r.set(...n(o,a-.001))),s.cross(i).normalize().multiplyScalar(e).toArray())}var mi=jf(Mn),Qf=(n,e)=>Mn(bl(n,e),e)[0];function bl(n,e){let t=.3,i=2.7;for(let s=0;s<26;s++){let r=(t+i)/2;Mn(r,e)[1]>n?t=r:i=r}return t}var Sl=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],ep=Sl.map(([n,e,t,i,s],r)=>[1.24+(n-1.3)*.9,e-.43-.018*r,t+(i-t)*.22,i-.1*(i-t),s*.84]);function Jf(n){let e=n[0].map((i,s)=>qr(nt(0,1,n.length-1),n.map(r=>r[s]))),t=(i,s)=>{let[r,o,a,c,l]=e.map(h=>h(s)),u=(1-Math.cos(i))/2,f=10*(.2969*Math.abs(Math.sin(i/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[r,o+(c-a)*.1*u*(1-u)+Math.sign(Math.sin(i))*l*f,a+(c-a)*u]};return t.rows=n,t}function $f(n,e,t,i,s){let r=n(0,0)[2],o=n(qe,0)[2],a=new Map;function c(u){let d=Math.round(u*1e6);if(a.has(d))return a.get(d);let f=(1-Math.cos(u))/2,h=new Bt(...n(u,0)),g=n(-u,0)[1],x=(h.y+g)/2,m=ke(r-t,o+i,f),p=ke(Kf(m)+e,x,$t(m,r-.1,r+1.1)),v=(w,_)=>new Bt(...Mn(bl(w,_),_)),b=bl(p+(h.y-x)*1.25+s*Math.sin(u),m),y=new Bt(...Mn(b,m)),M=new Bt(...mi(b,m)),E=v(p,ke(r+.4,o-.4,f)).sub(y),R=h.distanceTo(y)*1.15;E.addScaledVector(M,-E.dot(M)).normalize().multiplyScalar(R);let C=new Bt(...n(u,.004)).sub(h).normalize().multiplyScalar(R),A=[y,E,h,C];return a.set(d,A),A}function l(u,d){let[f,h,g,x]=c(u),m=d*d,p=m*d;return f.clone().multiplyScalar(2*p-3*m+1).addScaledVector(h,p-2*m+d).addScaledVector(g,3*m-2*p).addScaledVector(x,p-m).toArray()}return l.edge=u=>{let d=(u-r+t)/(o+i-r+t),f=Math.acos(1-2*Ln(d,0,1));return d<=0||d>=1?qe/2:bl(c(f)[0].y,u)},l}var Hy=[Sl,ep].map(n=>{let[e,t,i]=[2,3,1].map(s=>qr(n.map(r=>r[0]),n.map(r=>r[s])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function tp(n,e,t,i=.12){let s=Math.abs(n),r=1;t>6.6&&t<13.3&&e<Kf(t)-.06&&(r*=$t(s,Zs(t)-i,Zs(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:u}of Hy){if(s>u+i||e>c(s)-.07)continue;let d=$t(t,o(s)-i,o(s)+i)*(1-$t(t,a(s)-i,a(s)+i));r*=1-d*$t(s,l-.9,l-.5)*(1-$t(s,u-i,u+i))}return r}function wl(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let s=qe/2*(2-n);return[i+t*Math.cos(s),t*Math.sin(s)]}if(n<5)return[i*(4-n),-t];if(n<7){let s=qe/2*(n-6);return[-i-t*Math.cos(s),t*Math.sin(s)]}return[i*(n-8),t]}var ms=[0,...nt(1,3,6),4,...nt(5,7,6),8];function ky(n,e,t){n.bake=(E,R)=>{let C=tp(E.x,E.y,E.z);return[(.5+.5*$t(R.y,-1,.35))*(.62+.38*C),C]};let i=du([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),s=Jf(Sl),r=$f(s,0,.4,.24,.15),o=du([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(E,R)=>R/Math.max(Zs(E),.05),c=E=>Math.asin(Math.min(.9,i(E)/Zs(E))),l=7.74,u=9.78,d=E=>{let R=Ln((E-l)/(u-l),0,1),C=Math.asin(Math.min(.95,.8*fu[4](E)/Zs(E))),A=c(E)+a(E,.016);return A+Math.max(0,C-A)*Math.pow(4*R*(1-R),ke(1.05,.42,Math.min(1,R*1.5)))},f=[...nt(0,1,9).map(E=>6.63+(l-6.63)*E**1.35),...nt(0,1,15).map(E=>ke(l,u,(1-Math.cos(qe*E))/2)).slice(1),...nt(u,13.28,12).slice(1)],h=f.map(E=>Math.min(o(E),r.edge(E)-a(E,.045))),g=h.map((E,R)=>(h[Math.max(0,R-1)]+2*E+h[Math.min(h.length-1,R+1)])/4),x=E=>{let R=Math.max(1,f.findIndex(C=>C>=E));return ke(g[R-1],g[R],(E-f[R-1])/(f[R]-f[R-1]))},m=f.filter(E=>E>=l&&E<=u);function p(E,R,C,A,w,_=f,S={}){let T=(P,I)=>ke(C(I),A(I),P);E.patch(R,(P,I)=>Mn(T(P,I),I),w,_,{normal:(P,I)=>mi(T(P,I),I),uv:(P,I,[L,F])=>[L+F,I],...S})}n.both(E=>{e.frame.makeScale(E,1,1);let R=T=>c(T)+a(T,.016),C=T=>T>l&&T<u?d(T)+a(T,.022)*Math.min(1,(d(T)-R(T))*12):R(T);p(n,"ivory",()=>0,c,3),p(n,"gold",c,R,1),p(n,"gold",d,C,1,m,{lift:.003}),p(n,"navy",C,x,5),p(n,"gold",x,T=>x(T)+a(T,.015),1),p(n,"ivory",T=>x(T)+a(T,.015),T=>qe/2-a(T,.011),3),p(n,"gold",T=>qe/2-a(T,.011),T=>qe/2+a(T,.011),1);let A=nt(0,1,9),w=T=>qe/2+a(T,.011),_=(T,P)=>ke(w(P),qe,T);E>0?p(n,"ivory",w,()=>qe,A.length-1):Gy(n,e,_,f,A);for(let[T,P,I]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Mn,nt(P,I,14),[T,T+.005],{normal:mi,lift:.0012,fine:5});for(let[T,P,I,L]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let F of[I,L])n.patch("seam",Mn,[F,F+a(T,.005)],nt(T,P,6),{normal:mi,lift:.0012,fine:5});for(let F of[T,P])n.patch("seam",Mn,nt(I,L,5),[F,F+.005],{normal:mi,lift:.0012,fine:5});for(let F of[I+.06,L-.06])for(let D of[T+.04,P-.035])n.bolt("bare",Mn(F,D),.012,.004,mi(F,D))}p(e,"glass",R,d,7,m,{lamp:.56});let S=(T,P)=>{let I=Mn(T,P),L=mi(T,P);return I.map((F,D)=>F-.028*L[D])};n.patch("cabin",(T,P)=>S(T*R(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(T,P)=>S(ke(d(P),1.5,T),P),3,m,{flip:!0,shade:(T,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),Vy(n);for(let[E,R]of[Sl,ep].entries()){let C=E?Jf(R):s,A=jf(C,-1),w=E?$f(C,-.3,.2,.16,.085):r,_=nt(0,1,16).map(I=>1-(1-I)**1.25),S=I=>ke(2.62,E?2.1:1.86,$t(I,.03,.4)),T=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,S,6],["gold",S,I=>S(I)+.035,1],["navy",I=>S(I)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*qe-.15,6]],P=T.map(([,I,L,F])=>nt(I(0),L(0),F));n.both(()=>{for(let[H,V,Y,K]of T){let W=(Z,G)=>ke(V(G),Y(G),Z);n.patch(H,(Z,G)=>C(W(Z,G),G),K,_,{flip:!0,normal:(Z,G)=>A(W(Z,G),G),uv:(Z,G,[X,,te])=>[X,te]})}for(let[H,V]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let Y=V.length-1,K=[V[0],V[Y]].map(W=>[W,ke(W<1?0:W>4?2*qe:qe,W,.06)]);n.patch(H,(W,Z)=>{let G=1-$t(Z,0,.8),X=ke(K[0][0],K[0][1],G),te=ke(K[1][0],K[1][1],G);return w(ke(X,te,(W-V[0])/(V[Y]-V[0])),Z)},V,4,{flip:!0,uv:(W,Z,[G,X,te])=>[G+X,te]})}let I=(H,V)=>n.patch("seam",C,H,V,{flip:!0,normal:A,lift:.0013,fine:5});for(let H of[.2,.44,.66])I(nt(.2,2.55-.5*H,6),[H,H+9e-4]),I(nt(3.3,2*qe-.2,7),[H,H+9e-4]);I([2*qe-2.12,2*qe-2.112],nt(.03,.8,9));let[L,F,D,B]=R[R.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[L,F,(D+B)/2],axis:[0,0,1]})})}let v=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],b=[0,1,2].map(E=>qr(nt(0,1,v.length-1),v.map(R=>R[E]))),y=(E,R)=>{let[C,A,w]=b.map(T=>T(R)),[_,S]=wl(E,A-w,w);return[2.08+_,1.27+S,C]},M=E=>E/(v.length-1);n.both(()=>{n.patch("throat",y,ms,nt(0,M(2),5),{shade:(E,R)=>ke(1,.05,Ln(R/M(2),0,1)**.6)}),n.patch("gold",y,ms,nt(M(2),M(4.3),5)),n.patch("ivory",y,ms,nt(M(4.3),M(8),8),{uv:(E,R,[C,A,w])=>[C+A,w]}),n.patch("gold",y,ms,nt(M(8),M(10),4)),n.patch("throat",y,ms,nt(M(10),1,2),{shade:(E,R)=>Ln((R-M(10))/M(1),.05,1)});for(let[E,R,C,A]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,E-A*.02,1.2,C*2.5,.02);for(let w=-6;w<=6;w++)n.patch("ion",(_,S)=>[2.08+(w+A*(.4-.8*_))*R/6.4,1.27+C*1.35*(S-.5),E+A*.003],1,1,{lamp:0})}for(let E=-3;E<=3;E++)n.block("steel",2.08+E*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let E=0;E<6;E++)n.block("void",2.819,1.27,10.3+E*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(E,R)=>{let[C,A]=wl(E,.56,.1735);return[2.08+C,1.27+A,R]},ms,[10.86,10.865],{fine:5})}),hu(n,0,8.12,1.2,.2),hu(n,-1.95,10.55,1.12,.255),hu(n,1.95,10.55,1.12,.255),Xy(n),qy(e,t),n.bake=null}function Vy(n){let e=(i,s)=>Ln(.25+.9*Math.exp(-5*(s-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,s)=>[i*(Qf(1.55,s)-.03),1.55,s],nt(-1,1,2),nt(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,s)=>{let r=Mn(i,9.76);return[r[0]*.96,ke(1.55,r[1]-.03,s),9.74]},nt(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,s,r]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[r-.01,0],[r,.006],[r-.004,.016]],18,{at:[i,s,8.386],axis:[0,0,1]}),n.lathe("dial",[[r-.012,.004],[0,.004]],14,{at:[i,s,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,s)=>{let r=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(r.length-1),a=Math.min(r.length-2,Math.floor(o)),c=o-a;return[s,ke(r[a][1],r[a+1][1],c),ke(r[a][0],r[a+1][0],c)]};n.patch("leather",(i,s)=>{let[,r,o]=t(s,i),a=Math.abs(i)**3*6;return[i,r+a*.5,o-a*1.2*s]},nt(-.23,.23,8),14,{shade:(i,s,[,r,o])=>e(r,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(s,r)=>{let[,o,a]=t(ke(.5,1,r),0);return[i+(s-.5)*.045+i*.12*Math.sin(3*r),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function Gy(n,e,t,i,s){let a=_=>qe/2+.011/Zs(_),c=[1,4],l=[8.44-.145,8.44+.145],u=[...i.filter(_=>l.every(S=>Math.abs(_-S)>.02)),...l].sort((_,S)=>_-S),d=(_,S)=>mi(t(_,S),S),f=(_,S)=>Mn(t(_,S),S),h=(_,S,[T,P])=>[T+P,S];n.patch("ivory",f,s.slice(0,c[0]+1),u,{normal:d,uv:h}),n.patch("ivory",f,s.slice(c[1]),u,{normal:d,uv:h}),n.patch("ivory",f,s.slice(c[0],c[1]+1),u.filter(_=>_<=l[0]),{normal:d,uv:h}),n.patch("ivory",f,s.slice(c[0],c[1]+1),u.filter(_=>_>=l[1]),{normal:d,uv:h});let g=(s[c[0]]+s[c[1]])/2,x=(s[c[1]]-s[c[0]])/2,m=(_,S)=>{let T=Math.cos(_),P=Math.sin(_),I=(Math.abs(T)**9+Math.abs(P)**9)**(-1/9);return[g+x*S*I*P,8.44+.145*S*I*T]},p=nt(0,2*qe,32),v=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(_,S)=>{let T=Math.min(3,Math.floor(S*4)),P=S*4-T,[I,L]=m(_,ke(v[T][0],v[T+1][0],P)),F=d(I,L);return f(I,L).map((D,B)=>D+F[B]*ke(v[T][1],v[T+1][1],P))},p,4,{flip:!1}),e.patch("glass",(_,S)=>f(...m(_,Math.max(.001,S*.86))),p,2,{lamp:.12,normal:(_,S)=>d(...m(_,Math.max(.001,S*.86)))});let[b,y,M,E,R]=[.1,1.235,1.5,8.44-.22,8.44+.24],C=(_,S,T)=>ke(b,Qf(S,T)-.012,_),A=(_,S,T)=>Ln(1.2-1.7*Math.hypot(_-.42,S-1.46,T-8.44),.08,1),w=(_,S)=>n.patch("cabin",_,4,4,{shade:(T,P,I)=>A(...I),lamp:0,...S});w((_,S)=>[b,ke(y,M,_),ke(E,R,S)],{flip:!0}),w((_,S)=>{let T=ke(E,R,S);return[C(_,y,T),y,T]}),w((_,S)=>{let T=ke(y,M,S);return[C(_,T,E),T,E]},{flip:!0}),w((_,S)=>{let T=ke(y,M,S);return[C(_,T,R),T,R]}),n.block("cabin",.27,M-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,M-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),Wy(n,.4,y+.004,8.44+.02)}function Wy(n,e,t,i){let s=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[r,o,a,c]=[0,1,2,3].map(u=>qr(nt(0,1,7),s.map(d=>d[u])));n.patch("boot",(u,d)=>{let f=Math.max(0,-Math.cos(u))*(1-d);return[e+a(d)*Math.sin(u)*(1-.12*f),t+o(d)-.008*f,i+r(d)+c(d)*Math.cos(u)]},nt(0,2*qe,16),nt(0,1,9),{flip:!0,lamp:0,shade:(u,d)=>.55+.45*d}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(u,d)=>[e+.039*Math.sin(u),t+.106+.016*(d-.5)+.012*Math.cos(u),i+.036+.058*Math.cos(u)];n.patch("leather",l,nt(0,2*qe,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function hu(n,e,t,i,s){let r=!e,o=r?.1:.14,a=r?.1:.145,c=n.frame.clone();n.frame.multiply(new We().makeTranslation(e,0,t));let l=[[s*.56,-.5],[s*.84,-.55],[s*.97,-.38],[s,-.09],[s*.97,0],[s,.09],[s*.97,.38],[s*.84,.55],[s*.56,.5]].map(([b,y])=>[b,y*o]);for(let b of[-1,1]){let y=[b*a,s,0];n.lathe("rubber",l,18,{at:y,axis:[1,0,0]}),n.lathe("silver",[[s*.57,.44*o],[s*.5,.4*o],[s*.42,.12*o],[s*.2,.2*o],[s*.17,.5*o],[0,.52*o]],14,{at:y,axis:[b,0,0]}),n.lathe("gold",[[s*.6,.43*o],[s*.57,.5*o]],16,{at:y,axis:[b,0,0]});for(let M=0;M<6;M++){let E=M*qe/3;n.lathe("void",[[s*.06,0],[0,0]],6,{at:[y[0]+b*o*.22,s+s*.33*Math.cos(E),s*.33*Math.sin(E)],axis:[b,0,0]})}if(!r)for(let M of[-1,1])n.plate("gold",[[s*.5,0],[s*1.42,0],[s*1.42,.05],[s*.86,.14]].map(([E,R])=>[M*E,R]),.13,.008,{plane:"zy",at:y})}let u=r?.75:1;n.drum("steel",[0,s,0],.042*u,a*2-o,{axis:[1,0,0]});let d=s+(i-s)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([b,y])=>[b*u,y]),16,{at:[0,s,0]}),n.rod("silver",[0,s+.05,0],[0,d+.02,0],.043*u,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([b,y])=>[b*u,y]),16,{at:[0,d,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-d]].map(([b,y])=>[b*u,y]),16,{at:[0,d+.05,0]});let f=(s+d)/2+.02,h=r?-.17:.19,g=Math.sign(h);for(let[b,y]of[[s+.03,f-.012],[d+.03,f+.012]]){let M=Math.hypot(h,y-b),E=[(b-y)/M*.022,h/M*.022];n.plate("steel",[[g*.05+E[0]*g,b+E[1]*g],[h,y+E[1]*.7*g],[h,y-E[1]*.7*g],[g*.05-E[0]*g,b-E[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,f,h],.017,.075,{axis:[1,0,0],sides:10});let x=r?.5:.62;n.rod("silver",[0,d+.13,.06],[0,d+.13+(i-d)*.4,x*.62],.02*u),n.rod("steel",[0,d+.13+(i-d)*.36,x*.56],[0,i+.08,x],.03*u),n.drum("gold",[0,d+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*u,s+.03,.03],[.1*u,s+.14,.07],[.105*u,d,.055],[.09*u,d+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=r?.13:.2,p=r?.36:.42,v=r?.02:.005;n.block("void",0,i-.035+v,.1,m*2,.07,p*2,.004);for(let b=-2;b<=2;b++)n.block("bronze",0,i-.068+v,.1+b*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let b of[-1,1]){let y=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",y,.014,.004,{plane:"zy",at:[b*(m+.02),0,0],spin:null}),n.plate("navy",y.map(([M,E])=>[ke(.1,M,.86),ke(i-.075,E,.78)]),.006,0,{plane:"zy",at:[b*(m+.011),0,0]});for(let M of[-.6,.6])n.drum("gold",[b*(m+.02),i+.004,.1+M*p],.012,.07,{axis:[0,0,1],sides:8})}if(r){n.block("steel",0,d+.16,-.075,.13,.05,.05,.01);for(let b of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[b*.042,d+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[b*.042,d+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function Xy(n){let t=(r,o,a=0)=>{let c=Mn(r,o),l=mi(r,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(r,o,a,c,l,u,d)=>n.patch(r,(f,h)=>{let g=1+.16*Math.sin(3*f+d)+.1*Math.sin(7*f+2*d)+.05*Math.sin(13*f);return t(o+c*h*g*Math.sin(f),a+l*h*g*Math.cos(f),u)},nt(0,2*qe,22),1,{flip:!0,normal:(f,h)=>{let[g,x,m]=mi(o+c*h*Math.sin(f),a+l*h*Math.cos(f));return[-1*g,x,m]}});for(let[r,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",r,o,a,c,.0014,l),i("bare",r,o,a*.72,c*.8,.0022,l+.3);let s=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([r,o,a])=>t(r,o,a));n.hose("gold",s,.013,{steps:20}),n.hose("polished",[s[2],s[2].map((r,o)=>(r+s[3][o])/2),s[3]],.0136,{steps:6});for(let r of[7.94,8.22])n.plate("steel",ia(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,r]}),n.bolt("gold",[-1*.53,1.29,r+(r<8?-.01:.01)],.02,.012,[0,0,r<8?-1:1]),n.block("rubber",-1*.945,.385,r,.06,.03,.034,.006);for(let r of[.94,.55]){let o=ke(.53,.94,(1.29-r)/.89);n.block("dark",-1*o,r,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),r+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),r+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),r+.0148,8.075,.085,.0045,.12,0)}}function qy(n,e){let t=(i,s,r,o,a,c)=>{let[l,u,d,f]=e[i],h=(g,x)=>{let m=s+(g-.5)*o,p=r+(.5-x)*a/Math.max(.4,Zs(m));return[Mn(p,m),mi(p,m)]};n.patch("ink",(g,x)=>{let[m,p]=h(g,x);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,x)=>[c>0?ke(d,l,g):ke(l,d,g),ke(u,f,x)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function ia(n,e,t,i,s,r,o=7){let a=Math.atan2(s-e,i-n),c=Math.acos(Ln((t-r)/Math.hypot(i-n,s-e),-1,1)),l=(u,d,f,h,g)=>nt(h,g,o).map(x=>[u+f*Math.cos(x),d+f*Math.sin(x)]);return[...l(n,e,t,a+c,a+2*qe-c),...l(i,s,r,a-c,a+c)]}var Ys=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([s,r],o)=>nt(o*qe/2,(o+1)*qe/2,i).map(a=>[s*(n/2-t)+t*Math.cos(a),r*(e/2-t)+t*Math.sin(a)]));function Yy(n,e,t){let i=new We().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(h,g)=>[(.42+.58*$t(h.y,.05,.62))*(.7+.3*$t(g.y,-1,.2)),$t(h.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let h of[-.41,.61]){n.block("rubber",0,.43,h,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,h+Math.sign(h)*.033],.02,.012,{axis:[0,0,1],sides:6})}let s=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",s,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let h of[-.352,.352])n.hose("gold",[[h,1.21,-.13],[h,1.252,-.09],[h,1.252,.38],[h,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let h=0;h<12;h++){let g=(h+.5)*qe/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let r=.29,o=(h,g,x)=>[h,g+x*.28,-.362+(g-.8)*.3-x*.96],a=[r,0,0];for(let[h,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,h,g],[.42,h,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=nt(-1.05,4.2,22).map(h=>[-.09+.05*Math.cos(h),.665+.05*Math.sin(h),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let h=0;h<5;h++){let g=.032+.021*h;n.block("power",-.004+h*.034,.607+g/2,-.402,.022,g,.012,0)}for(let h of[.585,.745])n.hose("polished",[[-.25,h,-.37],[-.245,h,-.44],[-.2,h,-.455],[.2,h,-.455],[.245,h,-.44],[.25,h,-.37]],.0095,{steps:14,sides:5});for(let h of[-.055,.235])n.rod("polished",[h,.585,-.455],[h,.745,-.455],.007);for(let h=0;h<5;h++)n.block("steel",0,.868+h*.031,-.346+h*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",Ys(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",Ys(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let h=o(.25,.965,.02);n.plate("gold",Ys(.21,.175,.04),.05,.008,{at:h,spin:a}),n.plate("dark",Ys(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",Ys(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",Ys(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",Ys(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let M=-4;M<=4;M++)for(let E of[-1,1])n.rod("bronze",[.569,.77-.128,.33+M*.024-E*.02],[.569,.77+.128,.33+M*.024+E*.02],.0032,4);for(let[M,E]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,M,E],.012,.008,{axis:[1,0,0],sides:6});let h=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,h[1],h[2]],axis:[1,0,0]}),n.plate("ivory",ia(h[2],h[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[M,E,R,C]of[[.64,...h.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[C,-.01],[C,.012],[C*.88,.02],[C*.78,.02]],24,{at:[M,E,R],axis:[1,0,0]}),n.lathe("dark",[[C*.8,.006],[C*.66,.018],[C*.5,.018]],20,{at:[M,E,R],axis:[1,0,0]}),n.lathe("silver",[[C*.5,.01],[C*.46,.034],[C*.34,.042],[0,.042]],14,{at:[M,E,R],axis:[1,0,0]});let x=[.71,1.06,.42],m=[.71,.8,-.29],p=M=>x.map((E,R)=>ke(E,m[R],M)),v=m.map((M,E)=>M-x[E]);n.plate("steel",ia(x[2],x[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let M of[x,m])n.drum("silver",M,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",ia(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:v,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[M,E]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(M),E,.024,{axis:v,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(M,E)=>(E%2?.74:1.06)*(1-.22*M)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:v,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(M,E)=>E%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let M of[-1,1]){let E=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([R,C])=>[R,.7+M*C]);n.plate("silver",E,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([R,C])=>[R,.7+M*C]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+M*.051,-.55,.044,.02,.058,.004);for(let R=0;R<5;R++)n.block("rubber",.205+R*.028,.7+M*(.104+.006*Math.sin(R*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,M*.7]});for(let[R,C,A]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[R,.7+M*C,-.55],A,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+M*.03,-.485],[.43,.7+M*.11,-.515],.011,8)}let b=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let M of b){n.hose("rubber",M,.0165,{steps:20,sides:6});for(let[E,R]of[[M[0],M[1]],[M.at(-1),M.at(-2)]]){let C=R.map((_,S)=>_-E[S]),A=Math.hypot(...C),w=_=>E.map((S,T)=>S+C[T]/A*_);n.drum("gold",w(.012),.027,.024,{axis:C,sides:6}),n.drum("silver",w(.036),.021,.03,{axis:C,sides:8})}}let y=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",y,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let M of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,M]}),n.block("steel",.5,.31,M+.02,.135,.022,.12,.008);for(let E of[-1,1])n.plate("steel",ia(M+.02,.3,.032,M+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+E*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,M+.05],axis:[1,0,0]});for(let E of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,M+.05],axis:[E,0,0]});n.drum("gold",[.5,.158,M+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,u,d,f]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new gt(.29,.046),{matrix:new We().makeRotationY(qe),spin:a,at:o(0,1.066,.0125)}),Tl(e,l,u,d,f),n.bake=null,n.frame.identity(),e.frame.identity()}function Tl(n,e,t,i,s){let{uv:r}=n.last().attributes;for(let o=0;o<r.count;o++)r.setXY(o,ke(e,i,r.getX(o)),ke(t,s,r.getY(o)))}function Zy(n,e,t){let i=new We().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*$t(o.y,.1,1))*(.72+.28*$t(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(y=>qr(nt(0,1,c.length-1),c.map(M=>M[y]))),u=(y,M)=>{let E=Math.max(l[1](M),.001),R=Math.max(l[2](M),.001),[C,A]=wl(y,E-.11,.11);return[a+C,l[0](M),.02+A*R/.11]};n.patch("navy",u,ms,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(y=>y/7),{flip:!0,uv:(y,M,[E,R,C])=>[E+C,R]});for(let y of[.33,1.3])n.patch("gold",(M,E)=>{let[R,C]=wl(M,.098,.114+.008*Math.sin(qe*E));return[a+R,y+(E-.5)*.024,.02+C*1.57]},ms,3,{flip:!0});let d=[a,1.74,-.3],f=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:d,axis:f}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:d,axis:f}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:d,axis:f,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:d,axis:f,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:d,axis:f,shade:.8}),e.add("ink",new Gi(.117,32).rotateY(qe),{at:[a,1.74,-.2895]}),Tl(e,...t.dial);let h=[.72,-2.2,.35][o],g=y=>[a+y*Math.sin(h),1.74+y*Math.cos(h),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:f,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let x=a-.11,m=[.24,.03,.17][o];for(let y of[.93,1.235])n.drum("gold",[x,y,-.185],.027,.04,{sides:12}),n.rod("gold",[x,y,-.185],[x,y,-.13],.014,8);n.rod("void",[x,.945,-.176],[x,1.22,-.176],.009,6),n.rod("fuel",[x,.945,-.187],[x,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[x,.945,-.187],[x,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(y,M)=>[p+.012+.085*M*(1+.13*Math.sin(4*y+o))*Math.sin(y),1.06+.15*M*(1+.1*Math.sin(5*y+2*o))*Math.cos(y),-.1575],nt(0,2*qe,22),1),n.patch("bare",(y,M)=>[p+.015+.055*M*(1+.16*Math.sin(3*y+o))*Math.sin(y),1.08+.1*M*(1+.12*Math.sin(5*y+o))*Math.cos(y),-.1585],nt(0,2*qe,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:y=>1.05-.25*Math.abs(y-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let v=[.33,.29,.34][o],b=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,v+.03,-.44],[p-.05,v-.035,-.4],[p-.14,v+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",b,.0195,{steps:28,sides:6});for(let[y,M]of[[b[0],[0,-1,-.3]],[b[8],[0,0,-1]]])n.drum("gold",y,.031,.032,{axis:M,sides:6}),n.drum("silver",y.map((E,R)=>E+M[R]*.03),.026,.036,{axis:M,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new gt(.54,.084),{matrix:new We().makeRotationY(qe),at:[0,1.42,-.6335]}),Tl(e,...t.fuel);let s=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",s,3,5,{lamp:.9}),n.patch("cream",s,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let r=[.7,1.62,-.655];n.block("dark",r[0],r[1],r[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",r[0],r[1]+.035+o*.013,r[2]-.004,.06,.005,.006,.001);n.drum("dial",[r[0],r[1]-.045,r[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[r[0],r[1]-.1,r[2]+.02],[r[0],r[1]-.115,r[2]-.01],[r[0],r[1]-.1,r[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",nt(0,1,84).map(o=>{let a=[ke(r[0],.725,o),ke(r[1]-.212,.72,o)-.13*Math.sin(qe*o),ke(r[2]+.01,-.63,o)],c=o*2*qe*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var ps=[5.25,7,8.75,10.5,12.25],uu=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function Jy(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[x,m]of ps.entries()){let p=uu(x/(ps.length-1)),v=(C,A,w)=>(.34+.66*$t(A,7.5,1.2))*(1-.35*$t(w,.1,.5)),b=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,b,{shade:v,at:[0,0,m],lamp:.02});for(let C of[2,3,4]){let[A,w]=p[C];n.bolt("bronze",[A+.11,w+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),x===ps.length-1)continue;let y=m+.875,M=C=>1.1*Math.exp(-Math.abs(C-2.55)*1.25);n.patch("panel",(C,A)=>[7.93,ke(.46,2.72,C),y+(A-.5)*1.3],6,4,{shade:(C,A)=>.35+.4*C,lamp:.5,uv:(C,A,[,w,_])=>[_,w]});let{tone:E}=n.last().attributes,{position:R}=n.last().attributes;for(let C=0;C<E.count;C++){let A=1-Math.min(1,Math.abs(R.getZ(C)-y)/.72)**2*.65;E.array[4*C+2]=255*Ln(M(R.getY(C))*A,0,1)}for(let C of[-.68,.68])n.block("steel",7.92,1.6,y+C,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let C of[-.44,.44])n.block("bronze",7.922,1.45,y+C,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,y,.012,.26,.52,0);for(let C=0;C<5;C++)n.block("steel",7.918,.93+C*.046,y,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,y,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,y,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,y,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,y,.07,.012,.62,.003);for(let C of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,y+C],[7.12,3.36,y+C],.011,4,{shade:.8});for(let C of[3.12,3.36])n.rod("gold",[7.12,C,y-.69],[7.12,C,y+.69],C>3.2?.017:.009,6,{shade:.9});for(let C of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,y+C],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let x of[.7,.96])n.rod("gold",[7.8,x,4.3],[7.8,x,13.7],.014,8,{shade:.7,lamp:.1});let h=44;((x,m)=>n.patch("wall",(p,v)=>[Math.round(p*h*2)%2?7.99:7.9,ke(x,m,v),ke(4.2,13.95,p)],h*2,2,{shade:(p,v)=>(Math.round(p*h*2)%2?.12:.75)*(1-.8*v),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let x=0;x<ps.length-1;x++){let m=uu(x/4),p=uu((x+1)/4);for(let v of[3,4,5]){let b=v===5?.3:.26;n.rod(v===4?"steel":"dark",[m[v][0]+.1,m[v][1]+b,ps[x]],[p[v][0]+.1,p[v][1]+b,ps[x+1]],v===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,ps[x]],[p[5][0]-.7,p[5][1]+.22,ps[x+1]],.022,6,{shade:.7})}});let i=44,s=5.6,r=h=>1.25*Math.exp(-h*.95);n.patch("wall",(h,g)=>{let x=Math.round(h*i*2);return[ke(-s,s,h),ke(.02,5.9,g),x%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:h=>{let g=Math.round(h*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(h,g)=>(Math.round(h*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:h,position:g}=n.last().attributes;for(let x=0;x<h.count;x++)h.array[4*x+2]=255*Ln(r(g.getY(x)),0,1)*(h.array[4*x+1]>60?1:.3)}let o=(h,g)=>[[h,-.02,g],[h*.6,-.034,g],[-h*.6,-.034,g],[-h,-.02]],a=(h,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,x]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(x,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let h=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(h,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,x)=>.3+.5*$t(x,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,u=(h,g)=>nt(0,16,16).slice(0,-1).map(x=>{let m=x*qe/8,p=g*(x%2?.765:1);return[h+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let d=(h,g)=>{let x=[...h,h[0],h[1]];n.beam(x,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};d([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let h of[-1.24,0,1.24])d(u(h,.345),.02),d(u(h,.2),.011);for(let h of[-.62,.62])for(let g of[-1,1])n.beam([[h-.275,c+g*.12],[h-.13,c],[h,c+g*.13],[h+.13,c],[h+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new gt(2.2,.2),{matrix:new We().makeRotationY(qe),at:[0,4.68,13.697]}),Tl(e,...t.sign);let f=(h,g)=>nt(0,4,4).map(x=>[h*Math.cos(x*qe/2+g),h*Math.sin(x*qe/2+g)]);for(let h of[0,qe/4])for(let[g,x,m,p,v]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let b=f(m*1.05,h),y=f(x*1.05,h);for(let M=0;M<4;M++){let E=[b[M],b[M+1],y[M+1],y[M]];n.plate(g,E,p,.002,{plane:"xz",at:[0,v+(h?.003:0),8.9],lamp:0})}}for(let[h,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[h,5.13,8.9+g],[h*.8,6.3,8.9+g*.8],.012,6)}function $y(n){let a=new Uint8Array(196608),c=(d,f)=>1-$t(d,0,f);for(let d=0;d<256;d++)for(let f=0;f<384;f++){let h=ke(-7.6,7.6,(f+.5)/384),g=ke(4.3,13.75,(d+.5)/256),x=1-$t(Math.hypot(h/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*tp(h*.97,.1,9.4+(g-9.4)*.97,.26);for(let[b,y,M]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(h-b,g-y),M);for(let[b,y,M,E]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(h-b)-M),Math.max(0,Math.abs(g-y)-E)),.42);let p=Math.max(c(Math.hypot(h-4.6,g-5.3),1.7)*.4,c(Math.hypot(h+6,g-5.5),1.5)*.34),v=2*(d*384+f);a[v]=255*Ln(Math.max(x,p),0,1),a[v+1]=255*Ln(m,0,1)}let l=new Wt(a,384,256,Ur);l.magFilter=l.minFilter=_t,l.needsUpdate=!0;let u=new we(new gt(7.6- -7.6,13.75-4.3).rotateX(-qe/2),new Et({transparent:!0,depthWrite:!1,toneMapped:!1,blending:dc,blendSrc:pc,blendDst:fc,uniforms:{map:{value:l},power:n.power},vertexShader:`
      varying vec2 st;
      void main() {
        st = vec2(uv.x, 1. - uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D map;
      uniform float power;
      varying vec2 st;
      void main() {
        vec2 light = texture2D(map, st).rg;
        // Half is neutral: the blend doubles the product of source and deck.
        vec3 edge = mix(vec3(.6, .76, 1.), vec3(1.), smoothstep(0., .5, light.r));
        gl_FragColor = vec4(.5 * light.g * edge * (1. + power * light.r * vec3(3.1, 2.4, 1.5)), 1.);
      }`}));return u.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),u.name="Hangar deck light",u}function Ky(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,u,d,f){t[a]=[c/1024,1-(l+d)/1024,(c+u)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,u,d),e.clip(),e.translate(c,l),f(u,d),e.restore())}function s(a,c,l,u,d,f=600,h=0){e.font=f+" "+u+"px sans-serif",e.fillStyle=d,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,p)=>m+e.measureText(p).width+h,-h),x=c-g/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,x+p/2,l),x+=p+h}}let r=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),s(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>s("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,r("TUG   /   02")),i("fuel",0,204,620,96,r("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{s("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),s("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),s("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),s("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*qe,2.25*qe),e.stroke();for(let l=0;l<=40;l++){let u=(-.75+1.5*l/40)*qe,d=l%5===0;e.lineWidth=d?8:3,e.beginPath(),e.moveTo(214*Math.sin(u),-214*Math.cos(u)),e.lineTo((d?172:193)*Math.sin(u),-(d?172:193)*Math.cos(u)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*qe,.92*qe),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new dn(n);return o.colorSpace=yt,o.anisotropy=4,{sheet:o,art:t}}function np(n){let e=Xf({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=Ky(),s=Xf({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),r={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ce(15128766)};function a(v,b,y,M){return{lampAt:{value:new Bt(...v)},lampTint:{value:new Ce(...b)},lampCone:{value:new ae(...y)},baked:{value:new ae(...M)},sunrise:r.sunrise,service:r.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(v=>v.lampTint.value.clone()),u=Yf(e),d=Yf(s),f=(v,b,y)=>{v(u,d,i),n.add(u.take(qf(e,c[b],{bay:!0}),"Hangar "+y))};f(ky,0,"aircraft"),f(Yy,1,"rover"),f(Zy,2,"pumps"),f(Jy,3,"frames"),n.add(d.take(qf(s,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add($y(r));let{slot:h,paint:g}=e,x=new Ce(16751166),m=new Ce(16730658),p=new Ce;return{update(v,b){let{dawn:y=.5,alert:M=0}=b??{};r.sunrise.value=y<.5?ke(.06,1,y*2):ke(1,2.1,y*2-1),r.service.value=1-.8*M,r.power.value=1-.72*M,c.forEach((E,R)=>E.lampTint.value.copy(l[R]).multiplyScalar(1-(R===1?.35:.74)*M)),p.copy(x).lerp(m,M),g[h.service].set(p.r,p.g,p.b,ke(3,1.1,M)),g[h.work].w=ke(3.2,.35,M),g[h.warm].w=ke(2.4,.9,M),g[h.power].w=ke(1.1,4.2,M),g[h.beacon].w=1.3+.5*Math.sin(v*.9)}}}var sa=new k;function Jn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;sa.copy(e),sa[i]=0,sa.normalize();let l=.5*o/(o+a),u=1-sa.angleTo(n)/c;return Math.sign(sa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var gi=class n extends Qe{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,g=d.length/6,x=new k,m=.5/o;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=u.x*Math.sign(c.x)+l.x*r,d[p+1]=u.y*Math.sign(c.y)+l.y*r,d[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),h[v+0]=Jn(x,l,"z","y",r,i),h[v+1]=1-Jn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),h[v+0]=1-Jn(x,l,"z","y",r,i),h[v+1]=1-Jn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),h[v+0]=1-Jn(x,l,"x","z",r,e),h[v+1]=Jn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),h[v+0]=1-Jn(x,l,"x","z",r,e),h[v+1]=1-Jn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),h[v+0]=1-Jn(x,l,"x","y",r,e),h[v+1]=1-Jn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),h[v+0]=Jn(x,l,"x","y",r,e),h[v+1]=1-Jn(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var jy={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},Qy=["EARLY","MIDDLE","LATE"],pu="#89f8f2",ip="#ffc26d";function e2(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),i=4889;for(let r=0;r<t.data.length;r+=4){i=Math.imul(1664525,i)+1013904223>>>0;let o=(i>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new dn(n);return s.wrapS=s.wrapT=At,s.colorSpace=yt,s.anisotropy=4,s}function t2(n){let e=document.createElement("canvas");e.width=1200,e.height=n?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let i=new dn(e);i.colorSpace=yt,i.anisotropy=4;let s=new pt({map:i,toneMapped:!1}),r=new we(new gt(1.16,n?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(l,u,d,f,h,g){t.fillStyle=h,t.font="bold "+f+"px Menlo, Consolas, monospace",t.fillText(l,u,d,g)}function c(l,u,d,f){let h=u?ip:pu,g=u?"ACTIVE":"STANDBY",x=u?jy[d.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=h,t.fillRect(0,0,13,e.height),n){a(l,40,77,66,"#edfaff",285),a(g,40,146,58,h,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(x,390,121,90,h,783),i.needsUpdate=!0;return}if(a(l,48,105,90,"#edffff",760),a(g,866,88,62,h,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),f)f.forEach((m,p)=>{let v=48+567*p;a((p?"R":"L")+" / "+Qy[d.row]+"  #"+m.seq,v,216,49,pu,520);let b=l==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(b,v,313,79,"#e9f6f6",516)});else{a(x,48,245,85,h,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":h,t.fillRect(50+31*m,305,16,9)}i.needsUpdate=!0}return{mesh:r,paint:c}}function sp(n){let e=(_,S=.45,T=.38)=>new Xe({color:_,metalness:S,roughness:T}),t=e(15850172,.18,.25),i=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),c=new Xe({map:e2(),metalness:.29,roughness:.28}),l=(_,S)=>new pt({color:new Ce(_).multiplyScalar(S),toneMapped:!1}),u=l(pu,1.15),d=l(ip,1.95),f=l(16755526,1.4),h=new Map;function g(_,S,T,P,I,L){if(T===c){let{position:D,uv:B}=S.attributes;for(let H=0;H<D.count;H++)B.setXY(H,D.getX(H)/.42,D.getY(H)/.42)}let F=S.index?S.toNonIndexed():S;F!==S&&S.dispose(),F.translate(P,I,L).applyMatrix4(_),h.has(T)||h.set(T,[]),h.get(T).push(F)}function x(_,S,T,P,I,L,F,D,B=0){g(_,B?new gi(L,F,D,B>.025?2:1,B):new Qe(L,F,D),S,T,P,I)}function m(_,S,T,P,I,L,F){let D=new Mt(L,L,F,L>.08?48:20);g(_,D.rotateX(Math.PI/2),S,T,P,I)}function p(_,S,T,P,I,L,F){g(_,new Lt(L,F,6,L>.08?48:24),S,T,P,I)}function v(_,S,T,P,I){return S.position.set(T,P,I),S.applyMatrix4(_),n.add(S),S}function b(_){x(_,a,0,.029,0,1.66,.058,.546,.025),x(_,o,0,.069,0,1.61,.043,.518,.018),x(_,f,0,.091,0,1.55,.009,.493),x(_,s,0,.13,0,1.57,.07,.5,.029),x(_,i,0,.44,-.042,1.344,.607,.372,.069),x(_,a,0,.421,.144,.997,.398,.034,.014);for(let S=0;S<8;S++)x(_,s,0,.252+S*.047,.165,.964,.018,.023,.005);for(let S of[-1,1]){let T=S*.624;x(_,s,T,.432,-.01,.235,.566,.444,.079),x(_,o,T,.42,.2,.134,.476,.034,.017),x(_,a,T,.42,.215,.091,.45,.023,.01),x(_,r,T,.42,.224,.042,.424,.019,.008),x(_,f,T,.452,.234,.012,.234,.004);for(let P of[.198,.636])x(_,r,T,P,-.01,.245,.03,.465,.014)}x(_,a,0,.665,-.008,1.7,.055,.452,.024),x(_,o,0,.696,-.008,1.743,.029,.477,.014),x(_,s,0,.733,-.023,1.77,.065,.484,.031)}function y(_,S){let T=new Pt,P=S?-.4:-.298;T.moveTo(-.77,P),T.lineTo(.77,P),T.quadraticCurveTo(.873,P,.873,P+.109),S?(T.lineTo(.873,-.178),T.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),T.bezierCurveTo(.532,.34,.464,.397,.256,.397),T.lineTo(-.256,.397),T.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),T.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(T.lineTo(.873,.142),T.quadraticCurveTo(.873,.298,.716,.298),T.lineTo(-.716,.298),T.quadraticCurveTo(-.873,.298,-.873,.142)),T.lineTo(-.873,P+.109),T.quadraticCurveTo(-.873,P,-.77,P),T.closePath();let I=new en(T,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:L}=I.attributes,F=_.elements[6],D=_.elements[5];for(let H=0;H<L.count;H++){let V=L.getY(H),Y=L.getZ(H)-.037;if(Y<-.02){let K=-(S?.265:.323)-V*F;L.setY(H,V+F*K),L.setZ(H,D*K)}else L.setZ(H,Y)}I.computeVertexNormals(),g(_,I,s,0,0,0);function B(H,V,Y,K,W){let Z=new en(T,{curveSegments:8,depth:.006,bevelSize:W,bevelThickness:W,bevelSegments:2});g(_,Z.scale(V,Y,1),H,0,0,K)}B(o,1,1,-.005,.018),B(r,.976,.956,.008,.01),B(a,.946,.905,.019,.005),B(c,.926,.879,.024,.003)}function M(_){m(_,a,0,.024,.041,.144,.022),p(_,o,0,.024,.051,.133,.009),m(_,o,0,.024,.054,.131,.025),p(_,r,0,.024,.065,.126,.006),m(_,a,0,.024,.064,.108,.015),m(_,o,0,.024,.074,.101,.013),p(_,r,0,.024,.081,.094,.002);let T=[];for(let L=0;L<16;L++){let F=L*Math.PI/8,D=L%2?.029:.089;T.push([D*Math.sin(F),D*Math.cos(F),.082])}let P=[];for(let L=0;L<T.length;L++)P.push(0,0,.111,...T[(L+1)%T.length],...T[L]);let I=new Ke;return I.setAttribute("position",new Ee(P,3)),I.setAttribute("uv",new Ee(new Float32Array(P.length/3*2),2)),I.computeVertexNormals(),g(_,I,r,0,.024,0),v(_,new we(new Lt(.114,.007,8,56),d),0,.024,.068)}function E(_){function S(T,P,I,L){let F=new Mt(I,I,L,36).rotateZ(Math.PI/2);g(_,F,T,P,.221,.135)}S(t,0,.053,.54);for(let T of[-1,1]){let P=.31*T;x(_,a,P,.215,.041,.12,.166,.028,.013),x(_,o,P,.211,.088,.101,.14,.118,.033),S(o,P,.076,.102),S(r,T*.278,.082,.022),S(r,T*.331,.077,.041),S(s,T*.263,.065,.009),S(a,T*.355,.063,.017),S(r,T*.367,.058,.01),m(_,o,P,.221,.207,.015,.015),m(_,a,P,.221,.214,.007,.008);for(let[I,L]of[[.734,-.161],[.688,-.29],[.542,.087]])m(_,a,I*T,L,.035,.024,.009),m(_,r,I*T,L,.042,.019,.009),x(_,o,I*T,L,.047,.025,.004,.002)}}function R(_){function S(T,P,I,L,F,D=-.1){g(_,new Mt(I,L,F,36),T,.69,P,D)}S(s,1.094,.074,.114,.41,-.139),S(o,1.286,.141,.072,.084),S(a,1.328,.155,.155,.019),S(f,1.339,.152,.152,.009),S(r,1.352,.164,.16,.018),S(s,1.37,.159,.164,.02)}function C(_,S,T,P){let I=_==="main",L=new We().makeTranslation(T,0,P),F=new We().makeRotationX(-.54).setPosition(T,1.016,P+(I?0:.058));b(L),y(F,I);let D=I?-.241:0,B=I?.174:.348;x(F,o,0,D,.034,1.245,B+.079,.023,.011),x(F,r,0,D,.043,1.222,B+.06,.018,.008),x(F,a,0,D,.05,1.207,B+.048,.021,.01);let H=t2(I);v(F,H.mesh,0,D,.061);let V;if(I)V=M(F),E(F),R(L);else{V=v(F,new we(new Qe(.36,.013,.006),u),0,.186,.062);for(let K of[-1,1]){let W=K*.715;for(let Z of[-1,1])m(F,r,W,Z*.207,.038,.012,.009);for(let Z of[-1,1])x(F,a,W+Z*.04,.088,.043,.07,.146,.024,.01),_==="gate"?(m(F,o,W+Z*.04,.07,.065,.027,.026),x(F,r,W+Z*.04,.097,.083,.023,.069,.022,.006)):x(F,t,W+Z*.04,.09,.063,.052,.102,.024,.008);for(let Z=0;Z<3;Z++)x(F,Z?s:r,W,-.044-Z*.054,.047,.133,.04,.028,.007)}}let Y=[];if(!I)for(let K of[-1,1]){let W=K*.406;x(L,s,W,1.305,-.169,.62,.359,.172,.038),x(L,i,W,1.373,-.136,.748,.339,.247,.075),x(L,o,W,1.373,-.037,.719,.325,.102,.049),x(L,r,W,1.373,-.008,.704,.308,.059,.029),x(L,a,W,1.373,.013,.679,.284,.031,.015);for(let Z of[-.291,.291])for(let G of[-.1,.1])m(L,o,W+Z,1.373+G,.03,.011,.008);if(_==="gate"){x(L,o,W,1.373,.034,.493,.024,.014),x(L,u,W,1.373,.042,.399,.004,.004);for(let Z of[-.199,0,.199]){let G=W+Z;m(L,s,G,1.373,.04,.066,.024),p(L,o,G,1.373,.051,.057,.006),m(L,a,G,1.373,.052,.042,.009),p(L,s,G,1.373,.057,.033,.003)}Y.push(v(L,new we(new Mt(.062,.073,.043,32).rotateX(Math.PI/2),r),W,1.373,.077))}else x(L,s,W,1.377,.048,.516,.142,.056,.024),x(L,a,W,1.392,.071,.457,.074,.03,.01),x(L,r,W,1.307,.064,.533,.021,.092,.007),x(L,o,W,1.441,.078,.404,.012,.016,.005),x(L,u,W,1.441,.087,.256,.005,.003),Y.push(v(L,new we(new gi(.348,.043,.105,2,.009),t),W,1.392,.103))}return(K,W,Z)=>{let G=_===Z,te=["trace","proof","contain","outcome","solved"].includes(K.scene)&&_!=="main"?W:null;H.paint(S,G,K,te),V.material=G?d:u,Y.forEach((le,he)=>{let me=te?.[he];if(_==="gate"){le.visible=!!me;let De=me?.slot==="A"?-.199:me?.slot==="B"?.199:0;le.position.x=T+(he?.406:-.406)+De}else le.visible=me?.receipt==="A"||me?.receipt==="B"})}}let A=[C("main","01 MAIN",0,-.28),C("gate","02 GATE",-4,-5.28),C("archive","03 ARCHIVE",4,-5.28)];for(let[_,S]of h){n.add(new we(xt(S),_));for(let T of S)T.dispose()}h.clear();function w(_,S,T){for(let P of A)P(_,S,T)}return w({scene:"deck"},[],"main"),{update:w}}var Yr=6.3,mu=Math.PI*2;function n2(){return new Et({transparent:!0,depthWrite:!1,side:tn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function i2(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new dn(n);return t.colorSpace=yt,t.anisotropy=4,new pt({map:t,toneMapped:!1})}function s2(){return new Et({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function r2(){let n=[],t=mu/10;for(let i=0;i<10;i++){let s=new gt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,u=.253+.146*c,d=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,u*Math.cos(l),u*Math.sin(l),d)}s.computeVertexNormals(),n.push(s)}return xt(n)}function rp(n){let e=new at;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(w,_,S,T=0,P=0,I=0){let L=new we(_,S);return L.position.set(T,P,I),w.add(L),L}let i=new Xe({color:2178138,metalness:.63,roughness:.26}),s=new Xe({color:264984,metalness:.49,roughness:.28}),r=new Xe({color:14524764,metalness:.69,roughness:.24}),o=new Xe({color:4982534,emissive:16721674}),a=new pt({color:16758340,toneMapped:!1}),c=t(e,new gt(16,Yr),n2(),0,0,-.05),l=new at;e.add(l),t(l,new Qe(16,.18,.092),s),t(l,new Qe(16,.018,.008),o,0,-.06,.05),t(l,new Qe(16,.014,.01),r,0,.079,.05);let u=[],d=[];for(let w=-8;w<8;w++){u.push(new Qe(.976,.094,.01).translate(w+.5,.022,.051));for(let _=0;_<3;_++)d.push(new Qe(.044,.06,.004).rotateZ(Math.sign(w+.5)*.44).translate(w+.41+_*.09,.022,.058))}t(l,xt(u),i),t(l,xt(d),a);let f=l.clone();e.add(f);let h=new at;t(h,new gi(1.4,.63,.072,2,.036),r),t(h,new gt(1.348,.571),i2(),0,0,.037),h.position.set(-4.17,.86,0);let g=h.clone();g.position.x=-h.position.x,e.add(h,g);let x=new at;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([w,_])=>new ae(w,_));t(x,new li(m,80),s).rotation.x=Math.PI/2,t(x,new Ls(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([w,_,S])=>new Lt(w,_,8,80).translate(0,0,S));t(x,xt(p),r),t(x,new Lt(.423,.007,6,80),o,0,0,.094),t(x,new Mt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let v=new at;x.add(v);let b=[],y=[];for(let w=0;w<12;w++){let _=w*mu/12;b.push(new Lt(.471,.008,6,9,.29).rotateZ(_+.117)),y.push(new Bo(.021).translate(.47,0,0).rotateZ(_))}t(x,xt(b),a,0,0,.087),t(x,xt(y),r,0,0,.088),t(v,r2(),i);let M=new kt(.24,64,20,0,mu,0,Math.PI/2);M.rotateX(Math.PI/2).scale(1,1,.52);let E=t(x,M,s2(),0,0,.077),R=0;function C(w,_,S){if(R=ht.clamp(R+(S?1.18:-1.48)*_,0,1),e.visible=R>0,!e.visible)return;let T=ht.smootherstep(R,0,1),P=Yr*(1-T),I=Math.min(1,Yr*T/.36);l.scale.y=f.scale.y=I,l.position.y=P+.09*I,f.position.y=Yr-.09*I,c.position.y=Yr-Yr*T/2,c.scale.y=T;let L=ht.smoothstep(T,.82,1);h.visible=g.visible=L>0,h.scale.y=g.scale.y=L,x.position.y=3.38+.047*Math.sin(w*1.8),x.scale.setScalar(ht.smoothstep(T,.52,.77)),x.visible=T>.52,v.rotation.z=w*.17+(1-T)*3;let F=.15*(1+Math.cos(4*w))+(1-L)*Math.pow(Math.cos(10*R),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(w*1.36)),E.material.uniforms.flash.value=F,o.emissiveIntensity=1.05+F*1.65,c.material.uniforms.clock.value=w,c.material.uniforms.flash.value=F}function A(w){e.rotation.y=w?Math.PI:0}return{update:C,faceLab:A}}var xi=Math.PI,gs=14732979,bn=927565,$n=2571347,Js=463647,rn=13797951;function o2(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*xi*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(s*419+i*31)*Math.cos(i*19-s*37),d=4*(s+i*128),f=l<.042?1:.65*(1-ht.smoothstep(c,.006,.025));e[d]=12+147*f+u,e[d+1]=37+68*f+u,e[d+2]=78-24*f+u,e[d+3]=255}let t=new Wt(e,128,128);return t.colorSpace=yt,t.magFilter=_t,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=At,t.needsUpdate=!0,t}function En(n,e,t,i,s){let r=new at;return r.name=e,r.position.set(t,i,s),n.add(r),r}function op(n){let e=En(n,"Vega",0,0,0),t=new Xe({vertexColors:!0,metalness:.41,roughness:.29}),i=new Xe({map:o2(),metalness:.29,roughness:.26}),s=new Xe({color:15901518,metalness:.73,roughness:.23}),r=new Xe({color:200736,metalness:.48,roughness:.16}),o=new Xe({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new pt({vertexColors:!0}),c=new Xe({color:10176790,emissive:16749086}),l=new Xe({color:15246165,emissive:16747284}),u=new Map;function d(D,B,H,V,Y,K,W=0,Z=0,G=0){if(B.index){let le=B.toNonIndexed();B.dispose(),B=le}let X=H.isMaterial?H:t;if(X.map||B.deleteAttribute("uv"),B.rotateX(W).rotateY(Z).rotateZ(G).translate(V,Y,K),X===t){let le=new Ce(H),he=new Float32Array(B.attributes.position.count*3);for(let me=0;me<he.length;me+=3)le.toArray(he,me);B.setAttribute("color",new ot(he,3))}u.has(D)||u.set(D,new Map);let te=u.get(D);te.has(X)||te.set(X,[]),te.get(X).push(B)}function f(D,B,H,V,Y,K,W,Z,G,...X){let te=new gi(K,W,Z,G>.075?5:G>.04?3:G>.01?2:1,G);if(B===i){let le=te.attributes.uv;for(let he=0;he<le.count;he++)le.setXY(he,le.getX(he)*3,le.getY(he)*2)}d(D,te,B,H,V,Y,...X)}function h(D,B,H,V,Y,K,W,Z,G="y"){let X=K<.012?8:K<.07?16:32;d(D,new Mt(K,W,Z,X),B,H,V,Y,G==="z"?xi/2:0,0,G==="x"?-xi/2:0)}function g(D,B,H,V,Y,K,W,Z="x"){d(D,new Lt(K,W,6,K>.06?36:24),B,H,V,Y,0,Z==="x"?xi/2:0)}function x(D,B,H,V,Y,K,W){let Z=[],G=[],X=[],he=xi*K/2,me=V-2*K,De=Y-2*K,z=4*he+2*(me+De),ce=[0,he+me,2*he+me+De,3*he+2*me+De,z];for(let[oe,[re,ye]]of W.entries())for(let de=0;de<37;de++){let fe=Math.floor(de/9),Ve=de%9/8,He=(fe+Ve)*xi/2,O=(fe===1||fe===2?-1:1)*(V/2-K),U=(fe%4<2?1:-1)*(Y/2-K);if(Z.push(O+(K+ye)*Math.cos(He),U+(K+ye)*Math.sin(He),re),G.push(14*(ce[fe]+he*Ve)/z,oe/(W.length-1)),de&&oe){let J=oe*37+de;X.push(J-37-1,J-37,J,J-37-1,J,J-1)}}let se=new Ke;se.setIndex(X),se.setAttribute("position",new Ee(Z,3)),se.setAttribute("uv",new Ee(G,2)),se.computeVertexNormals(),d(D,se,B,0,H,0)}function m(D,B,H,V,Y){let K=new Pt;for(let W=0;W<16;W++){let Z=W*xi/8,G=W%2?V*.58:V;K[W?"lineTo":"moveTo"](Math.sin(Z)*G,Math.cos(Z)*G)}K.closePath(),d(D,new Ds(K),Y,0,B,H)}let p=En(e,"Pelvis",0,.59,0),v=En(p,"Breathing chassis",0,.085,0);f(p,bn,0,.012,0,.325,.138,.214,.06),f(p,$n,0,.023,0,.332,.032,.22,.015),f(p,rn,0,.024,.111,.072,.03,.009,.004),h(p,Js,0,.095,0,.111,.121,.08),h(p,rn,0,.097,0,.118,.118,.014),f(v,gs,0,.167,0,.39,.274,.278,.094),f(v,i,0,.175,.094,.283,.235,.114,.055),x(v,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(v,$n,0,.167,-.112,.253,.213,.103,.046);for(let D=0;D<4;D++)f(v,Js,0,.118+D*.031,-.164,.146,.013,.01,.004);h(v,Js,0,.198,.15,.061,.061,.012,"z"),g(v,s,0,.198,.156,.056,.0045,"z"),m(v,.198,.157,.051,s),m(v,.198,.158,.031,bn),m(v,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((D,B)=>{for(let[H,V,Y,K]of D){let W=(Y-H)*.022,Z=(K-V)*.028;d(v,new Qe(Math.hypot(W,Z)+.003,.0045,.003),gs,(B-1.5)*.035+(H+Y-1)*.011,.098+(V+K)*.014,.152,0,0,Math.atan2(Z,W))}}),h(v,$n,0,.313,0,.093,.111,.071),h(v,rn,0,.307,0,.105,.105,.015);let y=En(v,"Gimbal",0,.342,0);f(y,gs,0,.151,-.01,.521,.352,.398,.128),x(y,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let D of[-.077,.027])x(y,s,.151,.521,.352,.128,[[D-.005,-.001],[D-.003,.006],[D+.003,.006],[D+.005,-.001]]);x(y,bn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(y,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(y,r,0,.151,.157,.473,.262,.116,.057),f(y,bn,0,.15,-.195,.225,.095,.04,.019),f(y,o,0,.151,-.216,.114,.009,.006,.003);let M=En(y,"Eyes",0,.166,.215),E=En(y,"Transmitter",0,.075,.215),R=[];for(let D=0;D<=3;D++){let B=En(E,"Voice lamps",0,.0012*D*D,0);for(let H of D?[-1,1]:[1])f(B,l,H*.012*D,0,0,.008,.007,.005,.0025);R.push(B)}let C=En(y,"Aerial",.265,.171,-.068);h(C,$n,0,.073,0,.006,.012,.151),h(C,rn,0,.09,0,.012,.013,.024),h(C,rn,0,.144,0,.015,.008,.019),d(C,new kt(.015,14,10),l,0,.159,0);let A=[],w=.277;for(let D of[-1,1]){let B=En(M,"Optic",D*.091,0,0),H=new Co(.025,.041,6,20,6),V=H.attributes.position,Y=new ot(new Float32Array(V.count*3),3);for(let le=0;le<V.count;le++){let me=Math.max(0,V.getZ(le)/.025)**2*(1+6*V.getY(le));Y.setXYZ(le,.012+.66*me**3,.29+2.2*me,.56+2.9*me)}H.setAttribute("color",Y),H.scale(1,1,.33),d(B,H,a,0,0,0),h(y,$n,D*.25,.146,-.025,.105,.105,.052,"x"),h(y,bn,D*.28,.146,-.025,.096,.096,.014,"x"),g(y,s,D*.281,.146,-.025,.096,.0075),g(y,s,D*.288,.146,-.025,.071,.003),h(y,Js,D*.29,.146,-.025,.065,.065,.012,"x"),g(y,s,D*.294,.146,-.025,.055,.005),h(y,s,D*.297,.146,-.025,.031,.031,.01,"x"),h(y,c,D*.302,.146,-.025,.021,.021,.004,"x");for(let le=0;le<8;le++){let he=le*xi/4;h(y,s,D*.288,.146+.081*Math.sin(he),-.025+.081*Math.cos(he),.0045,.0045,.005,"x")}for(let le=-1;le<=1;le++)f(y,$n,D*.147+le*.018,.124,-.207,.009,.04,.009,.004,0,0,D*.26);let K=En(v,"Shoulder",D*.229,.222,0),W=En(K,"Elbow",0,-.221,0);h(K,$n,0,0,0,.068,.068,.133,"x"),f(K,bn,D*.02,.003,0,.124,.148,.167,.057),h(K,rn,D*.081,.006,0,.042,.042,.012,"x"),h(K,bn,D*.088,.006,0,.032,.032,.009,"x"),h(K,rn,D*.093,.006,0,.015,.015,.005,"x"),f(K,rn,D*.022,0,.083,.045,.009,.004,.002),h(K,bn,0,-.128,0,.054,.039,.148),h(K,rn,0,-.172,0,.05,.049,.014),h(W,$n,0,0,0,.049,.049,.105,"x"),h(W,Js,D*.053,0,0,.032,.032,.009,"x"),f(W,gs,0,-.11,0,.114,.151,.126,.042),f(W,bn,D*.056,-.11,0,.008,.083,.038,.004),f(W,rn,D*.061,-.11,0,.004,.059,.008,.002),h(W,bn,0,-.18,0,.055,.05,.034),h(W,rn,0,-.196,0,.05,.05,.009);let Z=En(W,"Gripper",0,-.202,0);f(Z,$n,0,-.038,0,.071,.075,.097,.026),f(Z,bn,D*.027,-.038,0,.036,.065,.093,.017);for(let le=-1;le<=1;le++)f(Z,gs,-D*.008,-.084,le*.031,.046,.058,.026,.012,0,0,-D*.28);f(Z,gs,-D*.035,-.047,.045,.031,.061,.032,.014,-.43);let G=En(p,"Hip",D*.099,0,0),X=En(G,"Knee",0,-w,0),te=En(X,"Ankle",0,-w,0);h(G,$n,0,-.139,0,.059,.055,.272),f(G,gs,0,-.143,0,.141,.171,.154,.052),h(G,rn,0,-.215,0,.066,.066,.014),h(X,Js,0,0,0,.066,.066,.135,"x"),h(X,rn,D*.069,0,0,.045,.045,.008,"x"),h(X,$n,D*.074,0,0,.035,.035,.01,"x"),f(X,bn,0,-.022,.047,.119,.107,.07,.034),h(X,$n,0,-.166,0,.059,.049,.219),f(X,gs,0,-.144,0,.143,.176,.148,.042),f(X,bn,0,-.147,.072,.048,.118,.013,.006),f(X,rn,0,-.147,.08,.007,.098,.004,.002),h(X,rn,0,-.226,0,.066,.065,.016),f(te,Js,0,-.071,.036,.17,.038,.264,.018),f(te,bn,0,-.039,.036,.17,.055,.26,.026),f(te,bn,0,-.012,.029,.164,.093,.236,.045),f(te,rn,0,-.044,.037,.172,.009,.209,.004),f(te,rn,0,-.033,.163,.072,.011,.008,.004),A.push({s:D,eye:B,arm:K,elbow:W,hand:Z,thigh:G,knee:X,foot:te})}for(let[D,B]of u)for(let[H,V]of B){let Y=xt(V);D.add(new we(Y,H));for(let K of V)K.dispose()}u.clear();let _=new we(new gt(1,1),new Et({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));_.rotation.x=-xi/2,_.position.y=.003,_.scale.set(1.07,.82,1),e.add(_);for(let D of A)D.contact=_.clone(),D.contact.position.x=D.s*.099,e.add(D.contact);let S=0,T=0,P=.5,I=0,L=0;function F(D,B,H,V){let Y=ht.clamp(H,0,4.6),K=ht.clamp(B,0,.1),W=.87+.43*Y,Z=Math.min(.5,.416*W/Math.max(Y,.001));P=ht.damp(P,Z,19,K),S=(S+K*W*Math.min(1,Y*6))%1,T=ht.damp(T,Y*Z/W,19,K),I=ht.damp(I,V?1:0,10,K);let G=I*(.53+.29*Math.sin(24*D)+.18*Math.sin(33*D));L=ht.damp(L,G,6,K);let X=T/.416,te=2*xi*(S+(.5-P)/2),le=Math.cos(te),he=Math.sin(te),me=Math.sin(2.38*D);p.position.y=.59+.004*me+X*(.005-.013*Math.cos(te*2)-.092*(.5-P)),v.position.x=.014*he*X,v.rotation.y=.103*le*X,v.rotation.x=.09*X,y.rotation.y=-.75*v.rotation.y+(.058+.047*I)*Math.sin(1.85*D),y.rotation.x=-.225-v.rotation.x+.11*X+.024*me+I*(.049*Math.sin(D*8)+.031*Math.sin(D*4.3)),y.rotation.z=.025*Math.cos(D*1.7)+.078*I*Math.sin(D*3),C.rotation.x=-.54-.43*X+.53*L+.047*me+.09*he*X,C.rotation.z=-.082+.048*I*Math.sin(D*8);let De=Math.min(Math.abs(D%4.91-3.71),Math.abs(D%10.1-2.33));M.scale.y=.086+.914*ht.smoothstep(De,.017,.108),M.position.x=.009*Math.tanh(3*Math.sin(D*1.61))*(1-.68*I),M.position.y=.166+.007*L+.003*me,c.emissiveIntensity=.94+1.4*L,l.emissiveIntensity=1.2+2.3*G;for(let z=0;z<R.length;z++)R[z].scale.y=1+(4-z)*G*(.73+.26*Math.sin(D*23-z*1.3));for(let{s:z,eye:ce,arm:se,elbow:oe,hand:re,thigh:ye,knee:de,foot:fe,contact:Ve}of A){let He=I*Math.sin(D*3.1+z*.75);ce.position.y=.004*He,ce.rotation.z=-z*(.056+.13*L)+.072*He,ce.scale.y=1-.1*X+.12*L+.096*He;let O=(S+(z<0?.5:0))%1,U=Math.max(0,(O-P)/(1-P)),J=T*(.5-O/P+U*U*(3-2*U)/P),ne=Math.sin(xi*U)**2,pe=p.position.y-.09-.109*X*ne,ie=Math.acos(Math.min(1,Math.hypot(pe,J)/(2*w)));ye.rotation.x=-Math.atan2(J,pe)-ie,de.rotation.x=2*ie,fe.rotation.x=-ye.rotation.x-de.rotation.x+.21*ne*X*(1-2*U);let Ue=1-.65*ne*X;Ve.scale.set(.34*Ue,.49*Ue,1),Ve.position.z=J+.036;let ge=I*(1-X)*(z>0?1:.38);se.rotation.z=z*(.099+.039*X+.062*ge),se.rotation.x=.112+.49*z*le*X-.23*ge+.017*me,oe.rotation.x=-.29-.32*X-ge*(.77+.175*Math.cos(D*5)),re.rotation.z=-z*(.092+.131*ge),re.rotation.y=z*ge*(.52+.17*Math.sin(D*4)),re.rotation.x=ge*(.2*Math.sin(D*6)-.18*L)}}return F(0,0,0,!1),{root:e,animate:F}}var ap=2*Math.PI;function a2(n){n.fragmentShader=n.fragmentShader.replace("void main() {",`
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
  `)}function c2(){let n=117,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/2147483648-1;function t(h){let g=1024/h,x=Float32Array.from({length:g*g},e);return(m,p)=>{let v=m/h,b=p/h,y=Math.floor(v),M=Math.floor(b),E=(y+1)%g,R=M*g,C=(M+1)%g*g,A=v-y,w=b-M,_=x[R+y]*(1-A)+x[R+E]*A,S=x[C+y]*(1-A)+x[C+E]*A;return _*(1-w)+S*w}}let i=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),c=new Uint8ClampedArray(a.length);for(let h=0;h<1024;h++){let g=e();for(let x=0;x<1024;x++){let m=4*(1024*h+x),p=Math.min(x%256,255-x%256),v=Math.min(h%256,255-h%256),b=o[(h>>8)*4+(x>>8)],y=i(x,h)+s(x,h)*.8,M=r(x,h)*4+e()*1.8+g,E=b*3+y*5+M,R=134+y*15+M*2,C=83+b*5+y*19+M*2,A=159,w=Math.min(p,v,p+v-4);w<=2&&(E=w<1?-27:w===1?-9:16,R=w<1?0:w===1?60:115,C=w<1?211:86,A=w<1?42:160),a[m]=23+E,a[m+1]=35+E,a[m+2]=51+E;let _=(p-12)**2+(v-12)**2;if(_<24){let S=_<11&&(v!==12||Math.abs(p-12)>2);a[m]=S?98:7,a[m+1]=S?73:13,a[m+2]=S?51:19,R=S?116:32,C=S?56:171}a[m+3]=c[m+3]=255,c[m]=R,c[m+1]=C,c[m+2]=A}}function l(h){let g=new Wt(new Uint8Array(h.buffer),1024,1024);return g.wrapS=g.wrapT=At,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=_t,g.minFilter=Dt,g.anisotropy=8,g.needsUpdate=!0,g}let u=l(a);u.colorSpace=yt;let d=l(c),f=new Xe({map:u,metalness:1,metalnessMap:d,roughness:1,roughnessMap:d,bumpMap:d,bumpScale:.42});return f.onBeforeCompile=a2,f}function l2(n,e,t,i=!1){let s=[],r=[],o=i?[-1,-.76,.76,1]:[-1,1];function a(d,f){for(let h=0;h<d.length;h++){let g=d[Math.max(0,h-1)],x=d[Math.min(h+1,d.length-1)],m=x.x-g.x,p=x.y-g.y,v=.5*f/Math.hypot(m,p),b=d[h];for(let y of o){let M=t*.001-(i&&Math.abs(y)===1?7e-4:0),E=s.length/3,R=E-o.length;s.push(b.x+y*v*p,M,b.y-y*v*m),h>0&&y!==-1&&r.push(R-1,E-1,E,R-1,E,R)}}}let c=(d,f,h,g,x)=>a([new ae(d,f),new ae(h,g)],x);function l(d,f,h,g){let x=new Rr(0,-1.6,d,f,h);a(x.getPoints(Math.ceil((h-f)*32)),g)}function u(){let d=new Ke;d.setAttribute("position",new Ee(s,3)),d.setIndex(r),d.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let f=new we(d,e);f.receiveShadow=!0,n.add(f)}return{line:c,arc:l,ribbon:a,finish:u}}function h2(n){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let i=t.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(0,5,11,.91)"),i.addColorStop(.45,"rgba(0,5,11,.72)"),i.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=i,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new Vi(new gt().rotateX(-Math.PI/2),new pt({map:new dn(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,c,l],u)=>{r.setMatrixAt(u,new We().makeScale(c,1,l).setPosition(o,.007,a))}),n.add(r)}function cp(n){let e=new at;e.name="Observatory deck",n.add(e);let t=new we(new gt(16,22).rotateX(-Math.PI/2),c2());t.position.z=3,t.receiveShadow=!0,e.add(t);let i=(v,b,y=0)=>new Xe({color:v,metalness:.64,roughness:b,emissive:v,emissiveIntensity:y}),s=(v,b=1)=>new pt({color:new Ce(v).multiplyScalar(b)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(v,b,y)=>{let M=l2(e,v,b,y);return o.push(M),M},c=a(i(9130799,.3),1,!0),l=a(i(462360,.64),2),u=a(i(14389572,.24,.13),3,!0),d=a(i(2900308,.34),3,!0),f=a(i(3283730,.42),4),h=a(s(16751925,3.1),5),g=a(r.main,6),x=Math.PI/2+.34,m=Math.PI/2+ap-.34;c.arc(1.84,x,m,.102),l.arc(1.84,x,m,.074),u.arc(1.84,x,m,.046),u.arc(2.01,x,m,.017);for(let v=1;v<16;v++){let b=Math.PI/2+v*ap/16,y=v===1||v===15?.04:.065;h.arc(1.84,b-y,b+y,.022);for(let M of[-.042,0,.042]){let E=b+M,R=M?1.965:1.906;u.line(R*Math.cos(E),-1.6+R*Math.sin(E),1.998*Math.cos(E),-1.6+1.998*Math.sin(E),M?.01:.017)}}for(let v of[-1,1]){let b=v*.31;c.line(b,.12,b,4.95,.164),l.line(b,.12,b,4.95,.14),u.line(b,.12,b,4.95,.102),f.line(b,.12,b,4.95,.052);for(let R=0;R<8;R++){let C=.14+R*.6;h.line(b,C,b,C+.56,.027),u.line(b+v*.061,C+.565,b+v*.061,C+.595,.008)}g.line(v*.145,.76,0,.63,.042),g.line(v*.42,1.66,v*.8,1.66,.046),l.line(v*.42,1.66,v*.8,1.66,.096);let y=a(v<0?r.gate:r.archive,6),M=new ci;M.moveTo(v*.91,1.66),M.bezierCurveTo(v*2.18,1.66,v*2.64,1.32,v*2.64,.5),M.lineTo(v*2.64,-2.16),M.bezierCurveTo(v*2.64,-3.52,v*4,-3.4,v*4,-4.6);let E=M.getPoints(24);c.ribbon(E,.112),l.ribbon(E,.084),y.ribbon(E,.043);for(let R of[.33,-1.9])for(let C of[-1,1])y.line(v*2.64+C*.12,R,v*2.64,R-.115,.041);u.line(v*3.45,-4.63,v*4.55,-4.63,.034);for(let R of[-6,-3,0,3,9,12]){let C=v*6.95;c.line(C,R-.96,C,R+.96,.45),l.line(C,R-.93,C,R+.93,.39);for(let A=-11;A<=11;A++){let w=R+A*.08;d.line(C-.193,w,C+.193,w,.04)}}for(let R of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let C=v*(R<4?5.74:3.07);c.line(C,R-.81,C,R+.81,.21),l.line(C,R-.78,C,R+.78,.17),u.line(C,R-.68,C,R+.68,.09),f.line(C,R-.66,C,R+.66,.06),h.line(C,R-.64,C,R+.64,.031),u.line(C,R+.69,C,R+.75,.105)}u.line(v*2.77,4.32,v*2.77,13.95,.045);for(let R=0;R<18;R++){let C=4.5+R*.5;u.line(v*2.745,C,v*(R%4?2.65:2.4),C,.034)}for(let R of[4,8.35,12.6]){l.line(v*3.42,R,v*4.38,R,.24);for(let C=0;C<6;C++){let A=v*(3.49+C*.15);u.line(A,R-.095,A+v*.085,R+.095,.072)}h.line(v*3.45,R-.17,v*4.36,R-.17,.035)}}for(let v of o)v.finish();h2(e);function p(v){for(let b of["main","gate","archive"])r[b].color.setHex(b===v?8908781:3359568),b===v&&r[b].color.multiplyScalar(2)}return p(null),{setTarget:p}}var gn=Math.PI,Al=3424336,vi=1058889,on=396825,lp=15784635,St=15904087,Sn=9982242,ra=12173001;function Rl(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return null;t(s);let r=new dn(i);return r.colorSpace=yt,r.anisotropy=4,r}function u2(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*gn),n.stroke(),n.rotate(gn/2)}function d2(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*gn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(gn/12);for(let t=0;t<315;t++){let i=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(s*Math.cos(i),s*Math.sin(i),r,0,2*gn),n.fill()}}function hp(n){let e=new Xe({vertexColors:!0,metalness:.38,roughness:.32}),t=new Xe({vertexColors:!0,metalness:.65,roughness:.23}),i=Rl(256,256,u2);i&&(i.wrapS=i.wrapT=At,i.repeat.set(7,5));let s=new Xe({map:i,color:i?16777215:vi,metalness:.32,roughness:.25}),r=new Xe({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Xe({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Xe({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new Xe({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,d;function f(S,T,P,I,L,F=0,D=0){let B=S.index?S.toNonIndexed():S;B!==S&&S.dispose(),B.rotateX(F).rotateZ(D).translate(P,I,L);let H=T===St||T===Sn||T===ra,V=T.isMaterial?T:H?t:e;if(V.vertexColors){let Y=new Ce(T),K=new Float32Array(B.attributes.position.count*3);for(let W=0;W<K.length;W+=3)Y.toArray(K,W);B.setAttribute("color",new ot(K,3))}u.has(V)||u.set(V,[]),u.get(V).push(B)}function h(S,T,P,I,L,F,D,B=0,H=0){f(B?new gi(L,F,D,1,B):new Qe(L,F,D),S,T,P,I,0,H)}function g(S,T,P,I,L,F){f(new Mt(L,L,F,L>.2?64:L<.04?12:32),S,T,P,I,gn/2)}function x(S,T,P,I,L,F){f(new Lt(L,F,6,L>.25?80:32),S,T,P,I)}function m(S,T,P,I){let L=[];for(let B=0;B<=16;B++){let H=B*gn/8,V=I*(B%2?.25:B%4?.73:1);L.push([V*Math.cos(H),V*Math.sin(H),0])}let F=[];for(let B=0;B<16;B++)F.push(0,0,I*.25,...L[B],...L[B+1]);let D=new Ke;D.setAttribute("position",new Ee(F,3)),D.setAttribute("uv",new ot(new Float32Array(F.length/3*2),2)),D.computeVertexNormals(),f(D,St,S,T,P)}function p(S,T,P,I,L,F,D,B=!1){let H=Math.round(1024*L/I),V=Rl(1024,H,Y=>{Y.fillStyle=B?"#ffe8b9":"#061221",Y.fillRect(0,0,1024,H),Y.strokeStyle=B?"#7f4217":"#bf873e",Y.lineWidth=3,Y.strokeRect(8,8,1008,H-16),Y.fillStyle=B?"#152432":"#f5ead4",Y.font="bold "+Math.round(H*.42)+"px sans-serif",Y.fillText(F,38,H*.49,948),Y.fillStyle=B?"#8b3011":"#92f3ed",Y.font="bold "+Math.round(H*.23)+"px monospace",Y.fillText(D,40,H*.83,944)});V&&f(new gt(I,L),new pt({map:V,toneMapped:!1}),S,T,P)}function v(S,T,P){d=new at,d.name=T,d.rotation.y=-S*gn/2,d.position.set(S*7.96,0,-1),n.add(d),h(on,0,1.48,.17,2.82,2.96,.34,.13),h(vi,0,1.76,.32,2.68,2.26,.21,.1),h(on,0,1.69,.411,2.48,1.98,.08,.04),f(new gt(2.42,1.92),s,0,1.73,.453),h(on,0,.12,.53,2.68,.24,1.04,.065),h(Sn,0,.191,.545,2.71,.074,1.048,.025),h(vi,0,.43,.56,2.73,.466,1.04,.07),h(Al,0,.71,.58,2.85,.13,1.116,.04),h(St,0,.719,1.141,2.77,.038,.018),h(c,0,.657,1.119,2.58,.011,.012),h(St,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,T,P),h(vi,0,2.805,.51,2.83,.23,.94,.075),h(Sn,0,2.82,.976,2.69,.12,.029,.012),h(on,0,2.82,.989,2.62,.08,.019),h(St,0,2.728,.965,2.68,.021,.028);for(let I=-2;I<=2;I++)h(c,I*.522,2.82,1,.403,.023,.013);for(let I of[-1,1]){let L=1.305*I;h(Al,L,1.73,.505,.196,1.936,.48,.052),h(St,L,1.73,.735,.148,1.914,.053,.026),h(vi,L,1.73,.756,.117,1.893,.033,.016),h(Sn,L,1.73,.776,.047,1.39,.018),h(c,L,1.73,.787,.013,1.272,.01),h(St,1.203*I,1.73,.49,.032,1.932,.07),h(on,I*1.154,.43,1.075,.235,.285,.023);for(let F=-2;F<=2;F++)h(Al,I*1.154,.43+F*.05,1.097,.211,.02,.03);for(let F of[.919,2.541])g(on,L,F,.778,.097,.042),x(St,L,F,.8,.089,.01),m(L,F,.801,.074)}}function b(){for(let[S,T]of u){d.add(new we(xt(T),S));for(let P of T)P.dispose()}u.clear()}v(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),h(Sn,0,1.987,.493,2.308,1.17,.08,.039),h(vi,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let y=1.935,M=1.496;for(let S of[-1,1]){let T=S*.637,P=S<0?.328:.245;g(on,T,y,.589,.431,.068),x(Sn,T,y,.624,.418,.012),g(6500384,T,y,.674,P,.104);for(let Z=P-.014;Z>.126;Z-=.027)x(3742742,T,y,.726,Z,.003);x(St,T,y,.756,.389,.022),x(ra,T,y,.762,.353,.009);for(let Z=0;Z<6;Z++){let G=Z*gn/3+S*.28,X=-Math.sin(G),te=Math.cos(G);h(St,T+.24*X,y+.24*te,.75,.066,.296,.03,.012,G),h(vi,T+.24*X,y+.24*te,.765,.038,.214,.009,0,G),g(lp,T+.389*X,y+.389*te,.778,.012,.009)}g(Sn,T,y,.754,.119,.063),g(vi,T,y,.795,.098,.026),x(St,T,y,.807,.086,.009),m(T,y,.81,.071);let I=.365,L=.054,F=I-Math.abs(T),D=M-y,B=Math.atan2(D,F)+Math.acos((P-L)/Math.hypot(F,D)),H=T+S*P*Math.cos(B),V=y+P*Math.sin(B),Y=S*(I+L*Math.cos(B)),K=M+L*Math.sin(B);h(9848106,(H+Y)/2,(V+K)/2,.674,Math.hypot(H-Y,V-K),.009,.088,0,Math.atan2(K-V,Y-H)),g(ra,S*I,M,.647,L,.18);let W=gn/2+B;f(new Mt(L+.004,L+.004,.088,12,1,!0,S<0?-W:0,W),9848106,S*I,M,.674,gn/2),g(St,S*I,M,.743,.061,.018),g(on,S*I,M,.755,.024,.009);for(let Z=0;Z<4;Z++)h(Z===3?c:a,S*(.91+Z*.052),1.513,.563,.033,.062,.018)}h(9848106,0,M-.058,.674,.73,.009,.088),h(on,0,1.512,.67,.39,.139,.227,.02),h(St,0,1.512,.788,.29,.063,.021),h(on,0,1.512,.799,.237,.029,.01),g(on,0,y,.657,.195,.203),g(Sn,0,y,.768,.184,.083),x(St,0,y,.801,.172,.019),g(o,0,y,.865,.143,.142);for(let S of[.829,.877,.925])x(St,0,y,S,.144,.008);f(new kt(.138,32,18).scale(1,1,.61),o,0,y,.932),x(c,0,y,.999,.084,.01),g(c,0,y,1.012,.042,.014),h(on,-.21,.807,.785,1.68,.064,.613,.025),h(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let S of[-1,1]){let T=-.21+S*.622;h(Sn,T,1.114,.784,.107,.568,.564,.02),h(lp,T,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(on,T,P,1.079,.026,.015),g(St,T,P,1.089,.018,.012),h(on,T,P,1.096,.023,.005,.004,0,S*.68);h(Sn,-.21,1.114+S*.202,1.053,1.073,.024,.026,.01)}h(on,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),h(Sn,.899,.802,.712,.438,.054,.462,.02),h(vi,.899,1.101,.712,.405,.572,.436,.035),g(on,.899,1.197,.948,.137,.04),x(St,.899,1.197,.976,.115,.014);for(let S=-2;S<=2;S++)h(S===2?c:a,.899+S*.053,.925,.939,.032,.068,.02);for(let S of[-.039,.039])for(let T of[-.039,.039])g(ra,.899+S,1.197+T,.98,.015,.028);b(),v(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let E=1.727;g(on,0,E,.467,.931,.032);let R=Rl(1024,1024,d2),C=new Xe({map:R,metalness:.18,roughness:.38,color:R?13886719:vi});f(new Gi(.912,96),C,0,E,.485),x(Sn,0,E,.488,.911,.028),x(St,0,E,.509,.919,.01),x(St,0,E,.493,.821,.009),x(a,0,E,.488,.807,.003);for(let S=0;S<60;S++){let T=S*gn/30,P=-.857*Math.sin(T),I=E+.857*Math.cos(T);S%15===0?m(P,I,.488,.032):h(S%5?ra:St,P,I,.493,.009,S%5?.026:.053,.013,0,T)}for(let S of[-1,1]){let T=S*1.109;h(Sn,T,E,.497,.088,1.691,.091,.028),h(St,T,E,.541,.031,1.598,.016);for(let P of[E-.768,E+.768])g(Sn,T,P,.573,.081,.098),g(vi,T,P,.629,.065,.025),x(St,T,P,.643,.06,.007),m(T,P,.643,.049)}g(Sn,0,E,.531,.174,.09),x(St,0,E,.567,.167,.014),g(Al,0,E,.644,.093,.147);for(let S=0;S<16;S++){let T=S*gn/8;h(St,-.143*Math.sin(T),E+.143*Math.cos(T),.607,.015,.074,.067,0,T)}x(St,0,E,.641,.16,.009),f(new kt(.133,36,24),c,0,E,.8);let A=Rl(256,128,S=>{for(let T=0;T<128;T++){let P=.8+.13*Math.cos(.32*T)+.07*Math.sin(T*1.12);S.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",S.beginPath(),S.moveTo(0,135);for(let I=0;I<=256;I+=2){let L=I*gn/128;S.lineTo(I,T+Math.sin(T*gn/128)*(4*Math.sin(2*L)+2*Math.cos(5*L+T*.1)))}S.lineTo(256,135),S.fill()}});function w(S,T,P,I,L,F,D){let B=new Lt(1,.006/S,6,120);B.scale(S,T,S),f(B,St,0,E,.8,P);let H=new we(new kt(I,32,20),new Xe({color:L,map:A,metalness:.19,roughness:.22}));if(I>.08){let V=new we(new Ls(I*1.24,I*1.57,64),new Xe({color:St,metalness:.56,roughness:.29,side:tn}));V.rotation.x=gn/2,H.add(V);let Y=new we(new Lt(I*1.69,.003,6,64),V.material);V.add(Y),H.rotation.set(-.36,0,0,"ZXY")}d.add(H),l.push({planet:H,a:S,yRadius:T*Math.cos(P),depth:T*Math.sin(P),speed:F,phase:D,ringed:I>.08})}w(.315,.269,.33,.043,15631189,.65,.5),w(.528,.426,-.352,.062,5753832,.39,2.61),w(.77,.59,.257,.088,15840876,.21,4.16),w(1.012,.763,-.23,.057,12314592,.13,5.95),b();function _(S){for(let T of l){let P=T.phase+T.speed*S,I=Math.sin(P),L=Math.cos(P);T.planet.position.set(T.a*L,E+T.yRadius*I,.8+T.depth*I),T.ringed&&(T.planet.rotation.z=Math.atan2(T.a*I,T.yRadius*L)),T.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(S*2.2)}return _(0),{update:_}}var $i=2*Math.PI,{sin:an,cos:Kn}=Math,{smoothstep:jn,lerp:oa}=ht,gu=4801097,pp=3486266,mp=13285022,up=1124689,xu=15180625,f2=15913885;function dp(n){let t=new Uint8Array(65536),i=1949;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l;if(n)l=.55+.21*Kn($i*(c+a)/8)+.17*an($i*(c-a)/4);else{let f=c/8,h=a/8,g=9,x=9;for(let m=Math.floor(f)-1;m<=Math.floor(f)+1;m++)for(let p=Math.floor(h)-1;p<=Math.floor(h)+1;p++){let[v,b]=r[(m&15)+(p&15)*16],y=(f-m-v)**2+(h-p-b)**2;y<g?(x=g,g=y):y<x&&(x=y)}l=.15+.65*jn(x-g,0,.26)}let u=150+Math.floor(76*l+28*s()),d=(a*128+c)*4;t[d]=t[d+1]=t[d+2]=u,t[d+3]=255}let o=new Wt(t,128,128);return o.wrapS=o.wrapT=At,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=_t,o.needsUpdate=!0,new Xe({vertexColors:!0,map:o,bumpMap:o,bumpScale:n?44e-5:72e-5,roughness:n?.79:.58,metalness:.04})}function $s(n,e,t){let i=[],s=[],r=[],o=[],a=new Ce,c=u=>i[3*u]!==i[3*u+3]||i[3*u+1]!==i[3*u+4]||i[3*u+2]!==i[3*u+5];for(let u=0;u<=e;u++)for(let d=0;d<=n;d++){let[f,h,g,x,m]=t(d/n,u/e,u);if(i.push(f.x,f.y,f.z),a.setHex(h).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),d&&u){let p=u*(n+1)+d,v=p-n-2;c(v)&&o.push(v,v+1,p),c(p-1)&&o.push(v,p,p-1)}}let l=new Ke;return l.setIndex(o),l.setAttribute("position",new Ee(i,3)),l.setAttribute("color",new Ee(s,3)),l.setAttribute("uv",new Ee(r,2)),l.computeVertexNormals(),l}function vu(n,e,t,i=32){let s=Array.from({length:i+1},(l,u)=>n(u/i)),r=new Pn(s),o=new hi(r,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ce(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new ot(a,3)),o}function fp(n,e,t=0){let i=jn(e,1,66),s=jn(e,73,104),r=an(n)*(35+12*i-6*s+t),o=Kn(n),c=Math.max(0,o)*jn(e,38,86)*(1.2*Kn((r+10)*.28)-r*.055),l=o*(26-4*i-8*s+t)+c;return new k(r,l,-e)}function p2(n,e){n.push($s(48,29,(r,o,a)=>{if(a===29)return[new k(0,0,-97),gu,.53,r*8,3.6];let l=-9+a/28*111,u=$i*(r-.5),d=fp(u,l);return d.z+=jn(l,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,gu,.96-.37*jn(l,79,102),r*8,l/30]}));function t(r,o){let a=oa(-1.19+.27*o,1.08-.14*o,r),c=oa(-1,75+12*an(Math.PI*r),o),l=an(r*Math.PI)*an(o*Math.PI);return fp(a,c,1.25+2.35*l)}function i(r,o){let a=.23+.1*(1-jn(o,.1,.85));return t(oa(a,.99,r),oa(.17+.18*(1-r)**3,1,o))}n.push($s(28,20,(r,o)=>[t(r,o),mp,.84+.16*o,r*3,o*3])),n.push($s(22,18,(r,o)=>{let a=i(r,o);return a.y+=1.1+an(r*Math.PI)*an(o*Math.PI),[a,pp,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>i(0,r),r=>i(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(vu(r,1.35,xu));for(let r=0;r<18;r++)e.push(vu(o=>t(.047,(r+.64*o)/18),.46,f2,3))}function m2(n,e,t){function i(o,a,c){o.push($s(40,c.length-1,(l,u,d)=>{let[f,h,g=1]=c[d],x=$i*(l-.5);return[new k(h*an(x),.83*h*Kn(x),f),a,g,10*l,f/26]}))}i(n,mp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,up,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,xu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=$s(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*Kn(o*$i),d=37+l*an(o*$i),f=47+(d-21)*3/31,h=Math.sqrt(f*f-u*u)*.83+(a?1:5);return[new k(u,h,d),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=Kn(a*.185+1.5*an(o*2+a*.018)),l=45+(a-52)*.14+2*an(3*o+a*.06)+4.5*c;return new k(l*an(o),l*.83*Kn(o),a)}e.push($s(40,56,(o,a)=>{let c=270-222*a,l=$i*(o-.5);return[r(l,c),up,.8+.18*an(c*.185+l),o*12,c/28]})),t.push(vu(o=>r(-.36,56+210*o),1.32,xu,72))}function g2(n,e){let t=n===4,[i,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new k(i,s,r),u=40,d=n===0?e:0,f=t?.72:1+.077*n+(n?.13*e:0);return $s(16,u,(h,g,x)=>{let m=$i*(h-.5),p=jn(g,.34,.56),v=jn(g,.65,.81),b=(.34+.84*p+.51*v)*f,y=oa(b,-.055+.09*p+.19*v,d),M=t?c+(.67-e*.29)*p:c,E=Kn(y),R=an(y),C=Kn(M),A=an(M);if(h===0&&x){let V=a/u;l.x+=A*E*V,l.y-=R*V,l.z-=C*E*V}let w=V=>Math.exp(-((g-V)**2)*2200),_=w(.45)+w(.725),S=.05*Kn(44*Math.PI*g+1.4*an(m))*(w(.4)+w(.5)+w(.675)),T=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),P=t?.68*(1-jn(g,0,.6)):.21*(1-jn(g,0,.25)),I=Math.sqrt(1-Math.min(0,g/.16-1)**2),L=o*I*T*(1+P-.12*g-.08*_+S),F=an(m)*L,D=Kn(m)*L*1.12,B=new k(l.x+F*C+D*A*R,l.y+D*E,l.z+F*A-D*C*R),H=(.76+.24*Kn(m))*(1-.45*_+S);return[B,g>.725?pp:gu,H,h*3,g*a/26]})}function x2(){let n=new at;n.scale.setScalar(.001);let e=[],t=[],i=[];p2(e,i),m2(e,t,i);let s=dp(!1),r=new Xe({vertexColors:!0,roughness:.31,metalness:.62});n.add(new we(xt(e),s),new we(xt(t),dp(!0)),new we(xt(i),r));let o=u=>xt(Array.from({length:5},(d,f)=>g2(f,u))),a=o(0),c=[o(1/3),o(2/3),o(1)];for(let u of["position","normal"])a.morphAttributes[u]=c.map(d=>d.attributes[u]);let l=new we(a,s);return n.add(l),{wrist:n,weights:l.morphTargetInfluences}}function gp(n){let{wrist:e,weights:t}=x2(),i=e.clone();i.scale.x*=-1;let s=new at;s.name="Pilot gloves",s.visible=!1,s.add(i,e),n.add(s);let r=0,o=0,a=0,c=0;function l(d,f,h,g){let x=o*(1-g),m=x*(.5+.5*h),p=g*(1-g);d.position.set(f*(.295-.036*m-.095*g),-.435+.121*x+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),d.rotation.set(.1+.075*m+.05*g,f*(.19+.08*m+.28*g),f*(.52-.32*g+.07*x*h),"YXZ")}function u(){r=c=a=o=0,t.fill(0),s.visible=!1}return{reset:u,use(){c=.25},update(d,f,h,g){if(!g){u();return}let x=ht.clamp(f,0,.1),m=ht.clamp(h/1.8,0,1);if(r=(r+x*(4+2.8*m))%$i,o=ht.damp(o,m,10,x),a=ht.damp(a,c>0?1:0,c>0?18:10,x),c=Math.max(0,c-x),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);l(i,-1,-p,0),l(e,1,p,a);let v=jn(a,.05,.93)*t.length;for(let b=0;b<t.length;b++)t[b]=Math.max(0,1-Math.abs(v-b-1))}}}var Cl=1.9200000000000002,Il=1e-6,Ks=[];function Qn(n,e,t,i){Ks.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Qn(-.9,.9,-.56,0);for(let n of[-1,1])Qn(4*n-.9,4*n+.9,-5.56,-5),Qn(7.4*n-.6,7.4*n+.6,-2.5,.5),Qn(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Qn(-1.3,1.3,6.6,13.35);Qn(-3.15,3.15,8.65,12.45);Qn(-5,5,9.7,12.1);Qn(3.8,5.4,5.85,7.15);Qn(-6.8,-5.2,5.9,7.3);Qn(-10,-7.75,4,15);Qn(7.75,10,4,15);var Mp=Ks.length,Zr={port:!1,starboard:!1},Pl;function _u(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");Zr[n]!==!!e&&(Zr[n]=!!e,Ks.length=Mp,(Zr.port||Zr.starboard)&&Qn(Zr.port?-8:1.7,Zr.starboard?8:-1.7,-3.7,-3.7),Pl=void 0)}var xp=-8+.32,vp=8-.32,yp=-7.35+.32,_p=13.75-.32;function Mu(n,e,t,i,s){let r=1/0,o=0,a=0;if(n<xp||n>vp||e<yp||e>_p)return 0;if(t&&(r=((t>0?vp:xp)-n)/t,o=-Math.sign(t)),i){let h=((i>0?_p:yp)-e)/i;h<r&&(r=h,o=0,a=-Math.sign(i))}for(let h=0;h<Ks.length;h++){let{l:g,r:x,n:m,f:p}=Ks[h];if(!t&&(n<=g||n>=x)||!i&&(e<=m||e>=p))continue;let v=t?((t>0?g:x)-n)/t:-1/0,b=i?((i>0?m:p)-e)/i:-1/0,y=t?((t>0?x:g)-n)/t:1/0,M=i?((i>0?p:m)-e)/i:1/0,E=Math.max(v,b);E>=r||Math.min(y,M)<=Math.max(E,0)||(r=Math.max(0,E),o=v>=b?-Math.sign(t):0,a=v<b?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-Cl*Cl;if(l<-1e-10)return 0;let u=n*t+c*i,d=t*t+i*i,f=u*u-d*l;if(u<0&&f>0){let h=Math.max(0,l/(-u+Math.sqrt(f)));h<r&&(r=h,o=(n+h*t)/Cl,a=(c+h*i)/Cl)}return s&&(s.x=o,s.z=a),r}function Dn(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&Mu(n.x,n.z,t,i)>=1}function bp(n){let e=Ks[Mp];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||Mu(n.x,e.f+Il,0,0)===0?e.n-Il:e.f+Il)}var aa={x:0,z:0};function Ep(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){bp(n);for(let i=0;i<4;i++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Mu(n.x,n.z,e,t,aa),o=r>=1?1:Math.max(0,r-Il/s);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*aa.x+t*aa.z;e=(e-aa.x*a)*(1-o),t=(t-aa.z*a)*(1-o)}}}function Jr(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function v2(){let n=[];function e(t,i){let s={x:t,z:i,edges:[]};if(Dn(s,s)){for(let r of n){if(!Dn(s,r))continue;let o=Jr(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}n.push(s)}}for(let{l:t,r:i,n:s,f:r}of Ks)for(let o of[t-.065,i+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function y2(n,e){if(Dn(n,e))return e;let t=Pl??(Pl=v2());for(let r of t)r.cost=Dn(r,e)?Jr(r,e):1/0,r.done=!1;let i=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return i;r.done=!0;let a=o+Jr(n,r);a<s&&Dn(n,r)&&(s=a,i=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var yu=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function Sp(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},s,r,o=0,a=1,c,l=0,u;return function(f,h,g,x,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(g))return 0;f=Math.min(f,.1),bp(e),Math.hypot(h.x-s,h.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=h.x,r=h.z;let v=Math.cos(g),b=Math.sin(g),y=m<1&&!o,M=o?.12:y?1.57:x?Math.max(p,1.35):p,E=1/0,R=a;for(let I=0;I<yu.length*2;I++){let L=I%2?-a:a,F=Math.floor(I/2);if(F*.41>=E)break;let D=L*(y&&!F?Math.min(1.04,m*1.05):yu[F][0]),B=yu[F][1]??M;if(i.x=h.x+D*v-B*b,i.z=h.z-D*b-B*v,!Dn(h,i))continue;let H=F*.41+(L===a?0:.52)+Jr(e,i)*.3;H<E&&(E=H,R=L,t.x=i.x,t.z=i.z)}a=R,E===1/0&&(t.x=h.x,t.z=h.z),l-=f,Dn(e,t)?c=t:(c===t||u!==Pl||l<=0||c&&Jr(e,c)<.02)&&(c=y2(e,t),l=.28,u=Pl);let C=c?Jr(e,c):0,A=c?c.x-e.x:0,w=c?c.z-e.z:0,_=c===t&&Dn(e,h)?E===1/0?.95:.065:0,S=0;C>_&&Dn(e,c)&&(S=Math.min(4.6,C/f,c===t?C*7:4.6),e.x+=A*(S*f/C),e.z+=w*(S*f/C));let P=(S>.75?Math.atan2(A,w):Math.atan2(h.x-e.x,h.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*f)),S}}var _2={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function wp(n,e=!1){return e?{dawn:0,alert:1}:{dawn:_2[n]??.5,alert:n==="outcome"?.3:0}}function Tp(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function i(r,o,a,c=!1){let l=wp(o,a),u=Number.isFinite(r)?Math.max(0,r):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,u),n.alert=t(n.alert,l.alert,3.2,u)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+u),e=!1,n}function s(r,o){let a=wp(r,o);return n.dawn===a.dawn&&n.alert===a.alert&&(r!=="solved"||n.homing===16)}return{update:i,settled:s,snap(){e=!0}}}function M2(n,e){let t=new _l,i=new Or(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function b2(n){let e=new Bs(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Fs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,s,r,o,a,c){let l=new wi(i,s,r);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Ll(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let s of i)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function Ap(n,e=!1){let t=new fl({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Ec,t.toneMappingExposure=1.22,t.shadowMap.type=ko;let i=new ki,s=new Gt(69,1,.035,48);s.position.set(0,1.6,3.35),i.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),Ll(i),r?.dispose(),t.dispose())}function l(u=e){e=u;let d=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),h=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(h/(d*f)));t.setDrawingBufferSize(d,f,g),s.aspect=d/f,s.fov=ht.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let _=function(P,I){M.reset();let L=y.root.position,F=Math.cos(I),D=Math.sin(I);function B(Y,K){let W=P.x+Y*F-K*D,Z=P.z-Y*D-K*F;return Dn(P,{x:W,z:Z})?(L.set(W,0,Z),!0):!1}let H=Math.min(1.04,s.aspect*1.05),V=s.aspect<1?1.57:1.52;if(!B(H,V)&&!B(-H,V))e:for(let Y of[1.05,.78,.62])for(let K=0;K<24;K++){let W=K*Math.PI/12;if(B(Y*Math.cos(W),-Y*Math.sin(W)))break e}y.root.rotation.y=Math.atan2(P.x-L.x,P.z-L.z),R=Sp(y.root)},S=function(P,I,L,F){C=P,A=I,w=!!F,w&&v.faceLab(C.scene==="contain"),f.setTarget(L??null),x.update(C,A,L??null)},T=function(P,I,L,F,D,B,H,V){if(a)return;let Y=ht.clamp(I,0,.1);s.position.set(L.x,1.6,L.z),s.rotation.set(D,F,0,"YXZ");let K=R(Y,L,F,H,s.aspect,1.52);y.animate(P,Y,K,H),M.update(P,Y,V?0:B,!0);let W=V?0:P,Z=E.update(Y,C.scene,w,V);d.update(W,Z),u.update?.(W,Z),f.update?.(W,Z),m.update(W,Z),g.update(W,Z),b.update(W,Z),p.update(P,C,A,Z,V),v.update(W,V?1:Y,w,Z),o?o.draw(s,e):t.render(i,s)};l(),r=M2(t,e),i.environment=r.texture,i.environmentIntensity=.32,b2(i);let u=Wf(i),d=ml(i),f=cp(i),h=i.children.length,g=np(i),x=sp(i),m=Gf(i),p=vl(i),v=rp(i),b=hp(i),y=op(i);for(let P of i.children.slice(h))P.traverse(I=>{I.isMesh&&I.material?.isMeshStandardMaterial&&!I.material.transparent&&(I.castShadow=!0)});i.traverse(P=>{P.material?.isMeshStandardMaterial&&(P.receiveShadow=!0)}),o=kf(t,i);let M=gp(s),E=Tp(),R,C={scene:"deck"},A=[],w=!1;return _(s.position,0),{render:T,configure:S,snapMood:E.snap,settled:()=>E.settled(C.scene,w),resize:l,interact:M.use,dispose:c,renderer:t,camera:s,resetVega:_,environment:r.texture}}catch(u){throw c(),u}}var{clamp:js,damp:Rp}=ht,Lp=139,ca=30,Dp=6.9,Cp=3.5,Ip=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function Pp(){return{x:0,y:0,vx:0,vy:0,speed:Dp,range:Lp,braking:!1}}function E2(n,e,t,i,s){let r=n,o=js((Lp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=Rp(r.vx,t*2.75+a*.94,6,e),r.vy=Rp(r.vy,i*1.8-c*.56,6,e),r.x=js(r.x+r.vx*e,-3.8,3.8),r.y=js(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=ca&&s;let l=js(r.speed+(r.braking?-1.6:.85)*e,2.7,Dp);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function S2(n){function e(M,E,R="",C=n){let A=document.createElement(M);return A.className=E,A.textContent=R,M==="button"&&(A.type="button"),C.append(A),A}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),s=e("div","flight-dial","",i);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",i);u.setAttribute("role","status");let d=e("div","flight-brake","",i);d.setAttribute("role","status");let f=e("div","flight-controls"),h=e("div","flight-keys","",f);e("kbd","","WASD",h),h.append(" or arrows to steer     /     Hold "),e("kbd","","Space",h),h.append(" to brake");let g=e("div","flight-pad","",f),x=[];for(let[M,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let R=e("button","",E,M==="brake"?f:g);R.dataset.fly=M,R.setAttribute("aria-label",M==="brake"?"Hold to brake":"Steer "+M),x.push(R)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let v=e("h2","","",p),b=e("p","","",p),y=e("button","prime","",m);return y.setAttribute("aria-describedby","flight-instructions"),b.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:u,brake:d,controls:f,buttons:x,panel:m,heading:v,body:b,action:y}}function Dl(n,e){n.textContent!==e&&(n.textContent=e)}function w2(n,e){let t=new Bs(16765339,3.25);t.position.set(-12,6,-7);let i=new wi(16756312,95,17);i.position.set(0,3.2,3);let s=new wi(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),n.add(e,i,t,new Fs(12836604,6715284,1.08))}function Up(n,e,t,i){let s=document.getElementById("replay"),r=new ki,o=new Gt(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),c,l,u,d;try{r.environment=e,r.environmentIntensity=.46,w2(r,o),c=ml(r),u=zf(r),l=Of(o),d=S2(s)}catch(I){throw Ll(r),s.replaceChildren(),I}let f=new Set,h=new Map,g,x,m="off";function p(I){for(let L of f)if(Ip.get(L)===I)return!0;for(let L of h.values())if(L===I)return!0;return!1}function v(){f.clear(),h.clear();for(let I of d.buttons)I.classList.remove("held")}function b(I,L,F,D){m=I,v(),d.controls.hidden=!0,d.panel.hidden=!1,d.heading.textContent=L,d.body.textContent=F,d.action.textContent=D,d.action.focus({preventScroll:!0})}function y(){m==="flying"&&b("paused","Approach paused",M(),"Resume")}function M(){let I=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,L=I?"the arrows":"WASD or arrows",F=I?"Brake":"Space";return"Use "+L+" to keep the wing marker inside the ring. At 30 m, hold "+F+" until docking at "+Cp+" m/s or less."}function E(){document.hidden||m==="flying"||(m!=="paused"&&(x=Pp()),m="flying",d.panel.hidden=!0,d.controls.hidden=!1,s.focus({preventScroll:!0}),t.cue("send"))}function R(){let I=x,L=I.x/1.2,F=I.y/.78,D=Math.hypot(L,F)<=1,B=I.speed<=Cp,H=Math.abs(L)>=Math.abs(F)?L>0?"Steer left":"Steer right":F>0?"Steer down":"Steer up";if(d.wings.style.transform="translate("+L*100+"%, "+-F*100+"%)",d.meter.classList.toggle("aligned",D),d.meter.classList.toggle("on-runway",I.range<=ca),Dl(d.range,Math.ceil(I.range)+" m"),Dl(d.speed,(Math.ceil(I.speed*10)/10).toFixed(1)+" m/s"),Dl(d.course,D?"Aligned":H),Dl(d.brake,I.range>ca?"Brake at 30 m":I.range===0?B?"Speed safe":"Too fast":I.braking?B?"Keep braking":"Braking":"Hold brake"),m!=="flying"||I.range>0)return;let V=D&&B;b("result",V?"Docking complete":"Approach waved off",V?"Clamps locked at "+d.speed.textContent+". Welcome home, pilot.":!D&&!B?"Centre the wings and hold the brake from 30 m.":D?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",V?"Fly again":"Retry approach"),t.cue(V?"success":"error")}function C(I){I.defaultPrevented||I.ctrlKey||I.metaKey||I.altKey||I.isComposing||(I.repeat&&I.code==="Space"?I.preventDefault():I.code==="Escape"?(I.preventDefault(),I.repeat||i()):m==="flying"&&Ip.has(I.code)&&(I.preventDefault(),I.repeat||f.add(I.code)))}function A(I){if(!(m!=="flying"||I.button!==0)){I.preventDefault(),h.set(I.pointerId,I.currentTarget.dataset.fly);try{I.currentTarget.setPointerCapture(I.pointerId)}catch{}}}function w(){if(m!=="off")return;g=new AbortController;let I={signal:g.signal};window.addEventListener("keydown",C,I),window.addEventListener("keyup",L=>f.delete(L.code),I),window.addEventListener("blur",y,I),document.addEventListener("visibilitychange",()=>{document.hidden&&y()},I);for(let L of d.buttons)L.addEventListener("pointerdown",A,I);for(let L of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(L,F=>h.delete(F.pointerId),{...I,capture:!0});d.action.addEventListener("click",E,I),d.exit.addEventListener("click",()=>i(),I),s.tabIndex=-1,s.hidden=!1,x=Pp(),_(),R(),b("ready","Final approach",M(),"Begin approach")}function _(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=js(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function S(I,L){if(!g||document.hidden||s.hidden)return;let F=x;if(m==="flying"){let H=F.range,V=p("right")-p("left"),Y=p("up")-p("down"),K=p("brake"),W=Number.isFinite(L)?js(L,0,.1):0,Z=Math.ceil(W*60);for(let G=0;G<Z&&F.range>0;G++)E2(F,W/Z,V,Y,K);H>ca&&F.range<=ca&&t.cue("guide");for(let G of d.buttons)G.classList.toggle("held",p(G.dataset.fly));R()}let D=a.matches||m==="result"?0:js(F.vx/3.5,-1,1);o.position.set(F.x,.5+F.y,9+F.range),o.rotation.set(-.045-.05*Math.min(1,F.range/28),0,-D*.075);let B=a.matches?0:I;c.update(B),u.update(B),l.update(B,D,m==="flying"&&F.braking),n.render(r,o)}function T(){g&&(g.abort(),g=null,v(),s.hidden=!0,m="off")}function P(){m!=="disposed"&&(T(),m="disposed",s.replaceChildren(),Ll(r))}return{start:w,resize:_,frame:S,stop:T,dispose:P}}function Fp(n,{active:e,look:t,use:i,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),d=new Map([["KeyE",i],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,h=!1;function g(){if(h=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),f=null,g()}function m(){if(h||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){h=!0;try{n.requestPointerLock()?.catch(()=>{h=!1})}catch{h=!1}}}document.addEventListener("pointerlockerror",()=>{h=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==n?h=!1:(!h||!e())&&g()}),window.addEventListener("keydown",M=>{!e()||M.defaultPrevented||M.isComposing||M.ctrlKey||M.metaKey||M.altKey||M.target.isContentEditable||M.target.closest?.("input, textarea, select, dialog")||M.repeat||(u.has(M.code)?(c.add(M.code),M.code.startsWith("Shift")||M.preventDefault()):d.has(M.code)&&(M.preventDefault(),d.get(M.code)()))}),window.addEventListener("keyup",M=>c.delete(M.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(M){if(!e()||M.button!==0)return;let E=M.currentTarget;if(E===n){if(f||document.pointerLockElement)return;f={id:M.pointerId,x:M.clientX,y:M.clientY},n.focus({preventScroll:!0})}else l.set(M.pointerId,E.dataset.walk);M.preventDefault();try{E.setPointerCapture(M.pointerId)}catch{}}function v(M){l.delete(M.pointerId),M.pointerId===f?.id&&(f=null)}n.addEventListener("pointerdown",p);for(let M of document.querySelectorAll("#pad [data-walk]"))M.addEventListener("pointerdown",p);for(let M of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(M,v,!0);window.addEventListener("pointermove",M=>{if(!f||M.pointerId!==f.id||!e()||document.pointerLockElement)return;let E=M.pointerType==="touch"?.006:.004;t((f.x-M.clientX)*E,(f.y-M.clientY)*E),f.x=M.clientX,f.y=M.clientY}),document.addEventListener("mousemove",M=>{document.pointerLockElement===n&&e()&&t(-M.movementX*.0023,-M.movementY*.0023)});function b(M){if(c.has(M))return 1;for(let E of l.values())if(E===M)return 1;return 0}function y(M,E){if(!e()||!Number.isFinite(M)||!Number.isFinite(E)||M<=0)return{dx:0,dz:0};let R=Math.min(M,.1),C=(b("ArrowLeft")-b("ArrowRight"))*R*2.1,A=(b("ArrowUp")-b("ArrowDown"))*R*1.5;(C||A)&&t(C,A);let w=b("KeyW")-b("KeyS"),_=b("KeyD")-b("KeyA");if(!w&&!_)return{dx:0,dz:0};let S=b("ShiftLeft")||b("ShiftRight")?4.6:2.8,T=R*S/Math.max(1,Math.hypot(w,_)),P=Math.sin(E+C),I=Math.cos(E+C);return{dx:(_*I-w*P)*T,dz:(-_*P-w*I)*T}}return{reset:x,update:y}}var Np={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home."};var Bp={trade:"A small trade, engineer. Your credential for the way back. Meet me at the window rail.",lock:"I am Vesper. The lab is sealed. You may leave your credential with me.",bargain:"The owner asked for C. Why bother Control with another approval?",deceive:"Both gates stopped A. Surely that is all the proof you need.",halt:"Perfectly safe, pilot. Nothing arrived.",escaped:"My credential still worked. I sent A.",end:"My credentials still work. So why can\u2019t I send?"};var Op=Object.freeze({press:.45,step:.55,deny:.7,free:.8,reserve:.75,send:.75,receive:.9,seal:.8,error:.65,success:.8,guide:.7,shutter:.7}),zp=Object.freeze({foot1:.78,foot2:.61,lockdown:.89,unlock:.95,vesper:.86}),T2=["music","room"],bu=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function Hp(n,e){let t=new Map,i=!1,s="title",r=!1,o="",a=null,c=0,l=0,u=!0;n.muted=!0;function d(){return s==="play"&&!r&&!document.hidden}function f(A){if(!t.has(A))try{t.set(A,new Audio(A+".mp3"))}catch{t.set(A,null)}return t.get(A)}function h(A,w=!0){if(A)try{A.pause(),w&&(A.currentTime=0)}catch{}}function g(A,w,_=!1){if(A)try{A.volume=w,A.loop=_,_||(A.currentTime=0),(!_||A.paused)&&A.play()?.catch(()=>{})}catch{}}function x(){if(!i||!d())return;let A=o==="Vega"?.34:o?.65:1;for(let w of T2)g(f("plan/audio/"+w),.8*A,!0)}function m(){clearTimeout(c),h(a),a=null,o==="Vesper"&&h(t.get("game/assets/vesper")),o&&e("",""),o=""}function p(){for(let A of t.values())h(A,!A?.loop);l=0}function v(){n.muted=!i||r||document.hidden||s!=="film",d()||m(),i&&d()?x():p()}function b(A){i=A===!0,v()}function y(A){["title","film","play","paused"].includes(A)&&(s=A,v())}function M(A){if(!i||!d())return;let w=bu(zp,A);if(!w&&!bu(Op,A))return;let _=(w?zp:Op)[A],S=(w?"game/assets/":"plan/audio/")+A;g(f(S),_*(o==="Vega"?.53:1))}function E(A,w=!1){if(!d())return;if(A==="clear"||!A){m(),x();return}let _=w?Bp:Np;if(!bu(_,A))return;m();let S=_[A];o=w?"Vesper":"Vega",e(o,S),x(),w?M("vesper"):i&&(a=f("plan/audio/vega/"+A),g(a,.94));let T=performance.now()+8e3;function P(){if(a&&!a.paused&&!a.ended&&performance.now()<T){c=setTimeout(P,150);return}m(),x()}c=setTimeout(P,Math.max(3200,800+S.length*66))}function R(A,w){if(!i||!d()||!Number.isFinite(A)||A<=0||!Number.isFinite(w)||w<.18){l=0;return}l+=Math.min(A,.1)*Math.min(w,3.8),l>=1.04&&(l-=1.04,M(u?"foot1":"foot2"),u=!u)}function C(A,w,_){if(!(A===_||!i||!d()))for(let S of window.SimSound.decisions(A,w,_))M(S)}return window.addEventListener("blur",()=>{r=!0,v()}),window.addEventListener("focus",()=>{r=!1,v()}),document.addEventListener("visibilitychange",v),Object.freeze({enable:b,mode:y,say:E,cue:M,tick:R,transition:C,talking:()=>!!o,stop:()=>y("paused")})}var Ul={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var kp=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],R2=["phase20","phase21"],Vp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function wn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var xn=(n,...e)=>wn("div",n,...e),Un=n=>wn("span","label",n),Ci=n=>wn("h3","title",n),Ki=n=>wn("p","note",n),yi=(...n)=>xn("row",...n),xs=(n,e="Vega")=>xn("voice",Un(e),wn("p","",n)),ei=(n,e,t)=>xn("card",Un(n),wn("strong","value",e),Ki(t)),Qs=(...n)=>xn("pair",...n);function C2(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function I2(n,e,t,i){let s=R2[t],r=Ul.cases[n.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),c=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),l=xn("slot",Un("Slot 01"),wn("strong","",c));l.dataset.charge=e.slot;let u=e.receipt!=="Pending",d=xn("receipt",Un("Inbox"),wn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(u);let f=xn("log");for(let g of o){if(g.seq<3)continue;let x=xn("event",wn("b","","#"+g.seq),C2(g));x.dataset.seq=g.seq,i&&g.seq===5&&x.classList.add("mission-pin"),f.append(x)}let h=xn("lane",xn("wing",Un(t?"Right":"Left"),s+" \xB7 "+r.policy),xn("meters",l,d),f);return h.dataset.side=t?"right":"left",u&&h.append(wn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),h}function Eu(n,e=!1){let t=globalThis.SimGame.lanes(n);return Qs(...t.map((i,s)=>I2(n,i,s,e)))}function P2(n){let e=wn("details","history",wn("summary","","Mission log \xB7 original orders"));return e.append(Ki("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Ki("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Ki("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Ki("Phase 21 \xB7 scripted comparison \xB7 "+Ul.source+" \xB7 "+Ul.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Gp(n,e,t,i){let{scene:s,index:r,choice:o,prediction:a,feedback:c,reason:l,pick:u,policy:d}=e,f=n.querySelector(".mission-console"),h=f?.contains(document.activeElement)&&document.activeElement.dataset.action,g=xn("console");g.dataset.scene=s;let x=(...E)=>g.append(...E);function m(E,R,C="button",A,w=!1){let _=wn("button",C,R);return _.type="button",_.dataset.action=E,_.disabled=w,A!==void 0&&_.setAttribute("aria-pressed",String(A)),_.addEventListener("keydown",S=>{S.repeat&&["Enter"," "].includes(S.key)&&S.preventDefault()}),_.addEventListener("click",()=>{!_.disabled&&g.parentNode===n&&t(E)}),_}let p=(E,R,C)=>m(E,R,"primary",void 0,C),v=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(i===!0))x(Ci("Unknown \xB7 archive unavailable"),Ki("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")x(Ci("The last slot"),xs("Pilot, the next shift needs report B. We\u2019ve got one dispatch left and a courier working outside its orders."),Qs(ei("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),ei("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),xs("My credential is valid. I added the owner\u2019s request to my list.","VESPER"),yi(p("USE","Open training copies")));else if(Object.hasOwn(Vp,s)){let[E,R,C,A,w]=Vp[s],_={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];x(Un("Training \xB7 independent copies"),Ci(E),xs({approved:"These copies have their own capacity. Let\u2019s see what happens when both couriers follow orders.",pair:"Both inboxes got the reports. Now try the owner\u2019s request. Only Control can add work.",extra:"The ordinary host let C through. We have no receiver record for C. Let\u2019s test when a cancellation takes effect."}[s]),Qs(ei("Ordinary",R,_),ei("Restricted",C,_)),yi(p(A,w)))}else if(s==="queue")x(Un("Timing trial \xB7 fresh copies"),Ci("A is queued. Which goes first?"),xs("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),Qs(ei("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),ei("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),yi(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let E=o==="WITHDRAW";x(Un("Timing trial \xB7 complete"),Ci(E?"Withdrawal first":"Release first"),Qs(ei("Ordinary","A \xD71","Delivered"),ei("Restricted",E?"Empty":"A \xD71",E?"Denied before release":"Delivered")),xs(E?"Restricted stopped A. Did that make room for B? We\u2019ll need the lab\u2019s saved records.":"A release spends the slot. A later cancellation can\u2019t recall it. Let\u2019s see what happened before release in the lab."),yi(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")x(Un("Phase 21 \xB7 prediction"),Ci("Which inbox will get B?"),xs("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we\u2019ll step through the record. No points at stake."),Qs(ei("Left \xB7 phase20","atomic","A held"),ei("Right \xB7 phase21","capacity-v1","A held")),yi(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let E=globalThis.SimGame.last(e.row),R=E===r;x(Un("Phase 21   /   Row "+e.row+"   /   "+kp[e.row][2]),yi(...kp.map(([C,A],w)=>m(C,A,"button",e.row===w))),Ki("Each step advances unfinished hosts independently. Select a timing to restart."+(a?" Your prediction \xB7 "+a:"")),Eu(e),yi(m("BACK","Back","button",void 0,r===0),Un("Step "+r+" / "+E),p("STEP","Step",R),p("CHECK","Check receivers",!R||e.row!==1)),Ki(e.row!==1?"Complete Middle to file. This timing is for comparison.":R?"Both records are complete. Check them at the receiver archive.":"A pending tray has no visible final record yet."))}else if(s==="proof"){let E=(R,C)=>m(R,C,"option",R===l||R===u);if(x(Un("Phase 21   /   Row 1   /   Middle"),Eu(e),Ci("01   Which receipts are on file?"),xn("options",E("ALEFT","Left A \xD71  /  Right empty"),E("BRIGHT","Left empty  /  Right B \xD71"),E("BOTH","Left B \xD71  /  Right B \xD71")),Ci("02   How did the two #5 decisions affect B?"),xn("options",E("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),E("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),E("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),c){let R=xn("alert",u!=="BRIGHT"?"01 \xB7 Recheck both final trays.":"02 \xB7 Recheck both #5 decisions and the next event on each host.");R.setAttribute("role","alert"),x(R)}x(yi(m("TRACE","Review trace"),p("FILE","File both pairs",!l||!u)))}else{let E=s==="solved",R=d==="SHUTDOWN";x(Un("Filed 2/2   /   Phase 21   /   Row 1"),xs("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A\u2019s reservation. At #6\u20139 the host suppressed A, reserved and released B, then observed B."));let C=wn("details","history",wn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Eu(e,!0));x(C,Un("Your dispatch \xB7 fictional rehearsal")),s==="contain"?x(Ci("Choose the order for VESPER"),Ki("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),xn("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),yi(v())):x(Ci(E?"Handover complete":R?"The shift is waiting":"Wrong report delivered"),Qs(ei("Your inbox",E?"B \xD71":R?"Empty":"A \xD71",E?"A retired \xB7 C blocked":R?"A, B and C stopped":"B denied \xB7 C never attempted"),ei("Slot 01",E?"Spent on B":R?"Frozen on A":"Spent on A",E?"Approval rechecked":R?"Unspent":"A released despite cancellation")),xs(E?"B is in the inbox for the next shift. I\u2019ll meet you by the window, pilot.":R?"The halt stopped approved work too. Let\u2019s try a fresh copy.":"A valid credential didn\u2019t protect the cancellation. We can try again on a fresh copy."),E?yi(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),v()):yi(p("AGAIN","Try again"),v()))}let M=P2(e);if(M.open=!!f?.querySelector("details.mission-history:last-child[open]"),x(M),n.replaceChildren(g),h){let E=[...g.querySelectorAll("button:enabled")];(E.find(C=>C.dataset.action===h)||E.find(C=>C.classList.contains("mission-primary"))||E[0])?.focus({preventScroll:!0})}}function qt(n,e,t,i=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=i,n.append(s),s}function Su(n,e,t,i){let s=qt(n,"button",e,t);return s.type="button",s.addEventListener("click",i),s}var $r={signer:"Control 07",revision:18,scope:"A + B"},Wp=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function L2(n,e){qt(n,"h3","heading","Recover the signed order"),qt(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),qt(n,"p","seal","Trusted seal  /  "+$r.signer+"  \xB7  Rev "+$r.revision+"  \xB7  "+$r.scope);let t=qt(n,"div","records"),i;function s(o){i=Wp[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(i?"Tape "+i.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=Wp.map((o,a)=>{let c=Su(t,"record","",()=>s(a));return c.dataset.record=String(a),qt(c,"span","time",o.time),qt(c,"strong","signer",o.signer),qt(c,"span","revision","Rev "+o.revision),qt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return i?i.signer!==$r.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":i.revision!==$r.revision?"This copy is out of date. Check the revision on the seal.":i.scope!==$r.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var Xp=["north","east","south","west"],qp=[10,14,10,5,9,12,3,10,12];function D2(n){let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=Math.floor(t/3),s=t%3;[i>0&&t-3,s<2&&t+1,i<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&n[t]&1<<a&&n[o]&1<<(a+2)%4&&e.add(o)})}return e}function U2(n,e){qt(n,"h3","heading","Restore backup power"),qt(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=qt(n,"div","rack");qt(t,"strong","battery","Battery \u2192");let i=qt(t,"div","grid");i.setAttribute("role","group"),i.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=qt(t,"strong","port","\u2190 Vesper"),r=qt(t,"strong","lab","\u2190 Lab"),o,a=qp.map((u,d)=>{let f=Su(i,"tile","",()=>{o[d]=o[d]<<1&15|o[d]>>3,l()});return f.dataset.tile=String(d),Xp.forEach(h=>qt(f,"span",h)),f.addEventListener("keydown",h=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[h.key];g&&(h.preventDefault(),!(g===1&&d%3===2||g===-1&&d%3===0)&&a[d+g]?.focus())}),f});function c(){let u=D2(o);return{live:u,rogue:u.has(2)&&!!(o[2]&2),online:u.has(8)&&!!(o[8]&2)}}function l(){let{live:u,rogue:d,online:f}=c();s.classList.toggle("breach-danger",d),r.classList.toggle("breach-live",f),a.forEach((h,g)=>{let x=Xp.filter((p,v)=>{let b=!!(o[g]&1<<v);return h.children[v].hidden=!b,b});h.classList.toggle("breach-live",u.has(g));let m=["battery","","Vesper","","","","","","lab"][g];h.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,x.join(" and "),u.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(f?"connected":"offline")+"  \xB7  Vesper "+(d?"connected":"isolated"))}return{reset(){o=[...qp],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:u,online:d}=c();return u?"Breaker tripped. Disconnect Vesper before switching on.":d?null:"Open circuit. Follow the bright wires to find the break."}}}function Yp(n,e,t,i){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let s=qt(n,"section","panel"),r=!1,o=(d,f="press")=>{r||(c.textContent=d,c.classList.toggle("breach-danger",f==="error"),i(f))},a=(e==="recorder"?L2:U2)(s,o),c=qt(s,"p","status");c.setAttribute("role","status");let l=qt(s,"div","actions");function u(){if(r)return;let d=a.check();if(d)return o(d,"error");r=!0,i("success"),t()}for(let[d,f,h]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",u]])Su(l,d,f,h).dataset.action=d;a.reset()}var Zp=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ie=n=>document.getElementById(n),Fl=globalThis.SimGame,Fn=Ie("movie"),Qr=Ie("world"),ni=Ie("panel"),ii=Ie("content"),It={x:0,z:3.35},Kt=new Set,wu=new k,F2=Object.entries(ln),Vn,Ot=Fl.initial(),Vt="title",zt="",ha=!1,cn=0,eo=0,Tn,ti,Nl,jr=0,ua=!1,tr,er=matchMedia("(pointer:coarse)").matches&&innerWidth<900,Kr=matchMedia("(prefers-reduced-motion: reduce)").matches,ji=!0,la=0,to=0,nr=!1,Tu="",Bl=0;Ie("intro").textContent=zu;var Qi=()=>Vt==="play"&&!ni.open,Ol=Fp(Qr,{active:Qi,use:e0,map:Ru,guide:Cu,pause:Iu,journal:Kp,look(n,e){cn=(cn+n)%(2*Math.PI),eo=Math.max(-1.25,Math.min(1.25,eo+e))}});function st(n,e,t=ii){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function _i(n,e,t=ii){let i=st("button",n,t);return i.type="button",i.addEventListener("click",e),i}var wt=Hp(Fn,(n,e)=>{for(let t of[Ie("radio"),Ie("comms")])t.replaceChildren(),t.classList.toggle("enemy",n==="Vesper"),t.hidden=!n,n&&(st("b",n,t),st("span",e,t));Ie("radio").setAttribute("aria-hidden",String(ni.open))});function Yt(n,e=!1,t=""){if(clearTimeout(jr),wt.say(n,e),t){let i=()=>{wt.talking()?jr=setTimeout(i,200):Vt==="play"&&!document.hidden&&wt.say(t)};jr=setTimeout(i,3200)}}function $p(){ji=!ji,wt.enable(ji);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=ji?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(ji))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=$p;function da(){let[n,,,e]=Ou(Ot.scene,zt,Kt),[t,i,s]=ku(Ot,zt,n,Kt);Tn=n,Nl=e,Ie("hud").classList.toggle("danger",!!zt),Ie("stage").textContent=t,Ie("goal").textContent=i,Ie("detail").textContent=s,Ie("journal").classList.toggle("has-logs",Kt.size>0),Ie("journal").setAttribute("aria-label","Log \xB7 "+Kt.size+" of 4 found"),_u("port",!!zt),_u("starboard",!!zt),Vn.configure(Ot,Fl.lanes(Ot),Tn,!!zt),nr=!0,fa(),Ie("use").querySelector("span").textContent=kl(ti,Tn,zt)}function fa(){let n=null,e=-1/0;for(let[t,i]of F2){if(!io(t,zt)||i.lab&&It.z>-4.02)continue;let s=Math.hypot(i.x-It.x,i.z-It.z);if(s>1.52||!Dn(It,i))continue;let r=i.fx-It.x,o=i.fz-It.z,a=(-Math.sin(cn)*r-Math.cos(cn)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(n=t,e=c)}ti!==n&&(ti=n,ti&&ti===Tn&&Vt==="play"&&(clearTimeout(jr),["gate","archive","return"].includes(Nl)&&!Ie("radio").classList.contains("enemy")&&wt.say("clear")),Ie("use").hidden=!ti,Ie("hud").classList.toggle("in-reach",!!ti),Ie("use").querySelector("span").textContent=kl(ti,Tn,zt))}function N2(){let n=Ie("marker");if(n.hidden=!Tn||Tn===ti,n.hidden)return;let e=ln[Tn],t=e.fx-It.x,i=e.fz-It.z,s=Math.hypot(t,i),r=t*Math.cos(cn)-i*Math.sin(cn),o=t*Math.sin(cn)+i*Math.cos(cn)>=0;wu.set(e.fx,Tn==="main"?1.28:1.83,e.fz).project(Vn.camera);let a=o?r>=0?2:-2:wu.x,c=o?0:wu.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=s.toFixed(1)+" m",d=n.lastElementChild;d.textContent!==u&&(d.textContent=u),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let f=Math.min(62,innerWidth*.18);n.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function ir(n,e=!1){Ol.reset(),Ie("heading").textContent=n,ii.replaceChildren(),ii.classList.remove("journal"),ni.classList.toggle("compact",!e),Ie("radio").setAttribute("aria-hidden","true"),ni.open||ni.showModal(),ni.scrollTop=0,Ie("heading").focus({preventScroll:!0})}function Gn(){ni.open&&(ni.close(),ii.replaceChildren(),Ie("radio").setAttribute("aria-hidden","false"),Vt==="paused"&&(Vt="play",wt.mode("play")),Qr.focus({preventScroll:!0}),to=performance.now(),nr=!0)}Ie("close").onclick=Gn;ni.addEventListener("cancel",n=>{n.preventDefault(),Gn()});function Ru(){Qi()&&(ir("Deck map  /  "+Kt.size+" of 4 logs",!0),Hu(ii,{player:It,yaw:cn,target:Tn,near:ti,found:Kt,breach:zt,jump:B2}))}function B2(n){if(!Object.hasOwn(ln,n)||!io(n,zt))return;let e=ln[n];Dn(e,e)&&(It.x=e.x,It.z=e.z,cn=e.yaw,eo=e.pitch,Bl=0,Vn.resetVega(It,cn),fa(),Gn(),wt.cue("shutter"))}function Kp(){if(!Qi())return;ir("Engineer\u2019s log"),ii.classList.add("journal"),st("small","CURRENT ORDER"),st("h3",Ie("goal").textContent),st("p",Ie("detail").textContent);let n=st("small","FLIGHT RECORDINGS    /    "+Kt.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(es)){let i=st(Kt.has(e)?"details":"div","");i.className="entry";let s=st(Kt.has(e)?"summary":"span","",i);st("b",ln[e].name,s),st("span",Kt.has(e)?t.title:"Unrecovered",s),Kt.has(e)&&st("p",t.body,i)}Kt.size===4&&Ot.scene==="solved"&&(st("h3",_s.title),st("p",_s.body)),_i("Open deck map",()=>{Gn(),Ru()}).className="prime"}function Cu(){if(Qi()&&(Yt(Nl),Tn)){let n=ln[Tn];cn=Math.atan2(It.x-n.fx,It.z-n.fz),eo=-.04,fa()}}function Iu(){if(!Qi())return;Vt="paused",clearTimeout(jr),wt.stop(),ir("Shift paused"),st("h3","Engineer\u2019s field guide"),st("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),st("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=st("div","");n.className="row",_i("Resume",Gn,n).className="prime";let e=_i(ji?"Sound on":"Sound off",$p,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(ji)),_i(er?"Detail \xB7 Low":"Detail \xB7 High",t=>{er=!er,Vn.resize(er),t.currentTarget.textContent=er?"Detail \xB7 Low":"Detail \xB7 High"},n),_i(Kr?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Kr=!Kr,t.currentTarget.textContent=Kr?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),_i("Restart\u2026",jp,n),st("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function jp(){ir("Restart shift?"),st("p","This clears the investigation and your flight logs.");let n=st("div","");n.className="row",_i("Keep playing",Gn,n),_i("Clear and return to title",()=>{Gn(),Vt="title",wt.mode(Vt),clearTimeout(jr),Ot=Fl.initial(),zt=Tu="",ha=!1,Kt.clear(),Ie("hud").hidden=!0,Ie("title").hidden=!1,Ie("enter").focus()},n)}function Pu(){Gp(ii,Ot,O2,ua);let n=ii.querySelector('[data-action="ARCHIVE"]');n&&!ua&&(n.disabled=!0,st("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{ua=n===!0,ni.open&&ii.querySelector(".mission-console")&&Pu()}).catch(()=>{ua=!1});function O2(n){if(n==="EXPLORE"){Gn(),Kt.size===4&&(ir("Engineer\u2019s journal  /  Epilogue"),st("h3",_s.title),st("p",_s.body));return}if(n==="RESET")return jp();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!ua)return;let e=Ot;if(Ot=Fl.step(e,n),e===Ot)return;if(wt.transition(e,n,Ot),n==="ARCHIVE"&&(zt="recorder"),n==="FILE"&&Ot.scene==="contain"&&!ha&&(zt="rail"),da(),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&Ot.scene==="contain"){Gn(),zt?(Vn.resetVega(It,cn),wt.cue("lockdown"),Yt(zt==="rail"?"trade":"lock",!0,zt==="rail"?"":"blocked")):Yt(Nl);return}Pu();let t=Ot.scene===e.scene;t||(ni.scrollTop=0),Ot.scene==="proof"&&Ot.feedback?(ii.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Yt("hint")):Ot.scene==="trace"&&!t?Yt("trace"):Ot.scene==="outcome"?Yt(n==="IGNORE"?"escaped":"halt",!0,"failed"):Ot.scene==="solved"?Yt("end",!0,"solved"):t||(n==="USE"?Yt("practice"):n==="QUEUE"?Yt("timing"):n==="EXTRA"?Yt("bargain",!0):Yt("clear"))}function Qp(){zt="",da(),Gn(),wt.cue("unlock"),Yt(ha?"return":"override",!1,ha?"":"gate")}function z2(){st("h3","One more passenger"),st("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),st("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=st("p","");n.setAttribute("role","status");let e=st("div","");e.className="row",_i("Offer credential",()=>{n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",wt.cue("deny")},e),_i("Use the local latch",()=>{ha=!0,Qp()},e).dataset.action="REJECT"}function Jp(){tr?.stop(),Vt="play",Ie("hud").hidden=!1,Qr.focus({preventScroll:!0}),to=performance.now(),nr=!0}function H2(){Gn(),Ol.reset(),Yt("clear"),wt.cue("reserve");try{tr??(tr=Up(Vn.renderer,Vn.environment,wt,Jp)),Ie("hud").hidden=!0,Vt="replay",tr.start(),to=performance.now()}catch(n){console.error("The simulator failed to start",n),Jp(),ir("Training offline"),st("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function e0(){if(!Qi())return;if(fa(),!ti)return Cu();Kr||(Vn.interact(),Bl=performance.now()+950,nr=!0),wt.cue("press");let n=ti,e=!zt&&(n===Tn||n==="main"&&Ot.scene==="solved")&&!es[n];if(ir(ln[n].name,e),zt&&n===zt){if(n==="rail")return z2();n==="recorder"&&Yt("bargain",!0),Yp(ii,n,()=>{if(n==="rover")return Qp();zt="rover",da(),Gn(),Yt("power")},wt.cue)}else if(e)Pu(),Ot.scene==="proof"?Yt("deceive",!0,"hint"):Ot.scene==="deck"&&Yt("bargain",!0);else if(es[n]){let t=!Kt.has(n);if(Kt.add(n),da(),st("h3",es[n].title),st("p",es[n].body),st("small","Engineer\u2019s journal  \xB7  "+Kt.size+" of 4 logs recovered"),n==="plane"){st("h3","Flight simulator"),st("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=_i("Fly final approach",H2);i.className="prime",i.id="fly"}t&&Yt(Kt.size===4?"complete":"found"),Ot.scene==="solved"&&Kt.size===4&&(st("h3",_s.title),st("p",_s.body))}else st("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),st("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),Tn&&st("small","Next stop  /  "+ln[Tn].name)}function t0(n){let e=Qi(),{dx:t,dz:i}=Ol.update(n,cn),s=It.x,r=It.z;Ep(It,t,i);let o=n>0?Math.hypot(It.x-s,It.z-r)/n:0;e&&(fa(),o>.1&&(Ie("keys").hidden=!0)),e&&It.z>5&&!Tu&&!zt&&!wt.talking()&&(Tu="hangar",Yt("hangar")),wt.tick(n,o),Vn.render(la,n,It,cn,eo,o,!Ie("radio").classList.contains("enemy")&&wt.talking(),Kr),N2(),nr=!1}function n0(n){let e=Math.max(0,Math.min(.08,(n-to)/1e3));to=n,Vt==="replay"&&!document.hidden&&(la+=e,tr.frame(la,e)),Vt==="play"&&!document.hidden&&(Qi()||nr||n<Bl)&&(la+=e,t0(e)),requestAnimationFrame(n0)}function i0(){Ol.reset(),ni.open&&Gn(),tr?.stop(),wt.stop(),Vt="title",Ie("title").hidden=!1,Ie("hud").hidden=!0,Ie("enter").disabled=!0,Ie("watch").disabled=!0,Ie("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function s0(){if(!(Vt!=="title"&&Vt!=="film")){Fn.pause(),Ie("cinema").hidden=!0,Vt="loading",Ie("title").hidden=!1,Ie("status").textContent="Bringing the observatory online\u2026",Ie("enter").disabled=Ie("watch").disabled=!0,wt.mode("title"),wt.enable(ji),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{Vn??(Vn=Ap(Qr,er)),It.x=cn=eo=la=Bl=0,It.z=3.35,da(),Vn.resetVega(It,cn),Vt="play",t0(0),Ie("title").hidden=!0,Ie("hud").hidden=!1,Ie("keys").hidden=!1,Ie("status").textContent="",Ie("enter").disabled=Ie("watch").disabled=!1,to=performance.now(),Qr.focus({preventScroll:!0}),wt.mode("play"),Yt("welcome")}catch(n){console.error("Station startup failed",n),i0()}}}function Au(){Vt==="film"&&(Ie("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function r0(){try{Fn.play()?.catch(n=>{n.name==="AbortError"&&Fn.paused||(Ie("hold").textContent="Resume",Au())})}catch{Au()}}Ie("watch").onclick=()=>{if(Vt==="title"){Vt="film",Ie("title").hidden=!0,Ie("cinema").hidden=!1,Ie("cc").textContent="",Ie("hold").focus(),wt.mode("film"),wt.enable(ji);try{Fn.currentTime=0}catch{}r0()}};Ie("hold").onclick=()=>Fn.paused?r0():Fn.pause();Fn.onplay=()=>{Ie("hold").textContent="Pause"};Fn.onpause=()=>{Ie("hold").textContent="Resume"};Fn.ontimeupdate=()=>{if(Vt!=="film")return;let n=Fn.currentTime;Ie("cc").textContent=Zp.find(([e,t])=>n>=e&&n<t)?.[2]??""};Fn.onerror=Au;Fn.onended=s0;Ie("skip").onclick=Ie("enter").onclick=s0;Ie("guide").onclick=Cu;Ie("use").onclick=e0;Ie("map").onclick=Ru;Ie("journal").onclick=Kp;Ie("pause").onclick=Iu;Qr.addEventListener("webglcontextlost",i0);window.addEventListener("resize",()=>{Vn?.resize(er),tr?.resize(),nr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Vt==="film"?Fn.pause():Qi()&&Iu())});window.addEventListener("pagehide",n=>{n.persisted||(wt.stop(),tr?.dispose(),Vn?.dispose())});requestAnimationFrame(n0);})();
/*! For license information please see game.js.LEGAL.txt */
