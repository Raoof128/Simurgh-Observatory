(()=>{var fr=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),In={gate:fr("Gate overlook",-4,-4.22),rail:fr("Window rail",0,-6.1,0,.06),archive:fr("Receiver archive",4,-4.22),recorder:fr("Flight recorder",-5.75,-1,Math.PI/2),main:fr("Main console",0,1.45,0,-.09,1.5),orrery:fr("Orrery",5.75,-1,-Math.PI/2),fuel:fr("Fuel pumps",-6,5,Math.PI),plane:fr("Aircraft",0,5.4,Math.PI,.08),rover:fr("Service rover",4.6,4.85,Math.PI)};function xp(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ya(n,e){return!e||In[n].lab===(e==="rail")}var vp="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Br={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Yu={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var e2=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],t2=`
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
  </svg>`;function ms(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function n2(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Br[n]?"Flight log":In[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function yp(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=t2;let h=l.querySelector("svg");o&&ms(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",e2.forEach(([v,m,f],_)=>{let{name:y,fx:g,fz:E}=In[v],M=document.createElement("button");M.type="button",M.dataset.jump=v,M.disabled=!ya(v,o);let S=M.disabled?"sealed":v===i?"target":v===r?"here":"";M.className=(m<0?"port ":"starboard ")+S,M.style.top=(f+9)/24*100+"%";let A=document.createElement("span");A.textContent=String(_+1).padStart(2,"0"),A.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=n2(v,M.disabled,i,r,s),M.append(A,y,w),M.addEventListener("click",()=>a(v)),u.append(M);let b=ms(h,"g",{class:"chart-pin "+S}),T=m*Math.max(2,8.85-Math.abs(f-E));ms(b,"path",{class:"chart-leader",d:`M${g} ${E}H${T}L${m*8.85} ${f}H${m*10.4}`}),ms(b,"circle",{cx:g,cy:E,r:.65}),ms(b,"text",{x:g,y:E+.24,"text-anchor":"middle"}).textContent=_+1,M.disabled||(ms(b,"circle",{cx:g,cy:E,r:1.18,fill:"transparent",stroke:"none"}),b.addEventListener("click",()=>M.click()),M.onfocus=M.onpointerenter=()=>b.classList.add("lit"),M.onblur=M.onpointerleave=()=>b.classList.remove("lit"))}),ms(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let p=document.createElement("div");p.className="chart-key";let d=document.createElement("span");d.textContent="You";let x=document.createElement("span");x.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(x.className="sealed"),p.append(d,x),c.append(l,u,p),n.replaceChildren(c)}function Zu(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function _p(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+In[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Zu(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function $u(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":In[n].name:""}var Kp=0,Bf=1,Jp=2;var ic=1,jp=2,er=3,yr=0,bn=1,pn=2,Er=0,Es=1,Us=2,Of=3,kf=4,Wl=5,qr=100,Qp=101,e0=102,t0=103,n0=104,i0=200,r0=201,Xl=202,s0=203,xl=204,vl=205,o0=206,a0=207,ql=208,c0=209,l0=210,h0=211,u0=212,f0=213,d0=214,Yl=0,Zl=1,$l=2,ws=3,Kl=4,Jl=5,jl=6,Ql=7,eh=0,p0=1,m0=2,wr=0,g0=1,x0=2,v0=3,y0=4,_0=5,th=6,b0=7;var Hf=300,Ns=301,Bs=302,nh=303,ih=304,rc=306,Kt=1e3,Xr=1001,yl=1002,Jn=1003,M0=1004;var sc=1005;var St=1006,rh=1007;var Dt=1008;var mi=1009,zf=1010,Vf=1011,No=1012,sh=1013,Sr=1014,fi=1015,tr=1016,oh=1017,ah=1018,Bo=1020,Gf=35902,Wf=35899,Xf=1021,qf=1022,jn=1023,To=1026,Oo=1027,ch=1028,oc=1029,Jr=1030,lh=1031;var hh=1033,ac=33776,cc=33777,lc=33778,hc=33779,uh=35840,fh=35841,dh=35842,ph=35843,mh=36196,gh=37492,xh=37496,vh=37808,yh=37809,_h=37810,bh=37811,Mh=37812,Eh=37813,wh=37814,Sh=37815,Th=37816,Ah=37817,Rh=37818,Ch=37819,Ih=37820,Ph=37821,Lh=36492,Dh=36494,Fh=36495,Uh=36283,Nh=36284,Bh=36285,Oh=36286;var Da=2300,_l=2301,gl=2302,Sf=2400,Tf=2401,Af=2402;var E0=3200,kh=3201;var Hh=0,w0=1,Tr="",zt="srgb",Ss="srgb-linear",Fa="linear",Et="srgb";var Ms=7680;var Rf=519,S0=512,T0=513,A0=514,Yf=515,R0=516,C0=517,I0=518,P0=519,Cf=35044,Os=35048;var Zf="300 es",Ei=2e3,Ua=2001;var _r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bp=1234567,Ca=Math.PI/180,Ao=180/Math.PI;function ks(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function $f(n,e){return(n%e+e)%e}function i2(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function r2(n,e,t){return n!==e?(t-n)/(e-n):0}function Ia(n,e,t){return(1-t)*n+t*e}function s2(n,e,t,i){return Ia(n,e,1-Math.exp(-t*i))}function o2(n,e=1){return e-Math.abs($f(n,e*2)-e)}function a2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function c2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function l2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function h2(n,e){return n+Math.random()*(e-n)}function u2(n){return n*(.5-Math.random())}function f2(n){n!==void 0&&(bp=n);let e=bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d2(n){return n*Ca}function p2(n){return n*Ao}function m2(n){return(n&n-1)===0&&n!==0}function g2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function x2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function v2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),p=o((e-i)/2),d=s((i-e)/2),x=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function On(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Qe={DEG2RAD:Ca,RAD2DEG:Ao,generateUUID:ks,clamp:ut,euclideanModulo:$f,mapLinear:i2,inverseLerp:r2,lerp:Ia,damp:s2,pingpong:o2,smoothstep:a2,smootherstep:c2,randInt:l2,randFloat:h2,randFloatSpread:u2,seededRandom:f2,degToRad:d2,radToDeg:p2,isPowerOfTwo:m2,ceilPowerOfTwo:g2,floorPowerOfTwo:x2,setQuaternionFromProperEuler:v2,normalize:On,denormalize:wo},be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],p=s[o+0],d=s[o+1],x=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==p||l!==d||h!==x){let m=1-a,f=c*p+l*d+h*x+u*v,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let E=Math.sqrt(y),M=Math.atan2(E,f*_);m=Math.sin(m*M)/E,a=Math.sin(a*M)/E}let g=a*_;if(c=c*m+p*g,l=l*m+d*g,h=h*m+x*g,u=u*m+v*g,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],p=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+h*u+c*d-l*p,e[t+1]=c*x+h*p+l*u-a*d,e[t+2]=l*x+h*d+a*p-c*u,e[t+3]=h*x-a*u-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),p=c(i/2),d=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=p*h*u+l*d*x,this._y=l*d*u-p*h*x,this._z=l*h*x+p*d*u,this._w=l*h*u-p*d*x;break;case"YXZ":this._x=p*h*u+l*d*x,this._y=l*d*u-p*h*x,this._z=l*h*x-p*d*u,this._w=l*h*u+p*d*x;break;case"ZXY":this._x=p*h*u-l*d*x,this._y=l*d*u+p*h*x,this._z=l*h*x+p*d*u,this._w=l*h*u-p*d*x;break;case"ZYX":this._x=p*h*u-l*d*x,this._y=l*d*u+p*h*x,this._z=l*h*x-p*d*u,this._w=l*h*u+p*d*x;break;case"YZX":this._x=p*h*u+l*d*x,this._y=l*d*u+p*h*x,this._z=l*h*x-p*d*u,this._w=l*h*u-p*d*x;break;case"XZY":this._x=p*h*u-l*d*x,this._y=l*d*u-p*h*x,this._z=l*h*x+p*d*u,this._w=l*h*u+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ku.copy(this).projectOnVector(e),this.sub(Ku)}reflect(e){return this.sub(Ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ku=new H,Mp=new Jt,at=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],d=i[5],x=i[8],v=r[0],m=r[3],f=r[6],_=r[1],y=r[4],g=r[7],E=r[2],M=r[5],S=r[8];return s[0]=o*v+a*_+c*E,s[3]=o*m+a*y+c*M,s[6]=o*f+a*g+c*S,s[1]=l*v+h*_+u*E,s[4]=l*m+h*y+u*M,s[7]=l*f+h*g+u*S,s[2]=p*v+d*_+x*E,s[5]=p*m+d*y+x*M,s[8]=p*f+d*g+x*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,p=a*c-h*s,d=l*s-o*c,x=t*u+i*p+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=p*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ju.makeScale(e,t)),this}rotate(e){return this.premultiply(Ju.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ju=new at;function Kf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L0(){let n=Na("canvas");return n.style.display="block",n}var Ep={};function Ro(n){n in Ep||(Ep[n]=!0,console.warn(n))}function D0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var wp=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y2(){let n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=So(r.r),r.g=So(r.g),r.b=So(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Tr?Fa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:e,whitePoint:i,transfer:Fa,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var yt=y2();function vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ho,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ho===void 0&&(ho=Na("canvas")),ho.width=e.width,ho.height=e.height;let r=ho.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ho}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_2=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ju(r[o].image)):s.push(ju(r[o]))}else s=ju(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ju(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b2=0,Qu=new H,Hn=class n extends _r{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xr,r=Xr,s=St,o=Dt,a=jn,c=mi,l=n.DEFAULT_ANISOTROPY,h=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=ks(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kt:e.x=e.x-Math.floor(e.x);break;case Xr:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kt:e.y=e.y-Math.floor(e.y);break;case Xr:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Hf;Hn.DEFAULT_ANISOTROPY=1;var ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],x=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,g=(d+1)/2,E=(f+1)/2,M=(h+p)/4,S=(u+v)/4,A=(x+m)/4;return y>g&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=S/i):g>E?g<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),i=M/r,s=A/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=S/s,r=A/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-v)/_,this.z=(p-h)/_,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends _r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Hn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Ml{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ka=class extends rn{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Oa(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},$n=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qc.copy(i.boundingBox)),qc.applyMatrix4(e.matrixWorld),this.union(qc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Yc.subVectors(this.max,_a),uo.subVectors(e.a,_a),fo.subVectors(e.b,_a),po.subVectors(e.c,_a),Or.subVectors(fo,uo),kr.subVectors(po,fo),gs.subVectors(uo,po);let t=[0,-Or.z,Or.y,0,-kr.z,kr.y,0,-gs.z,gs.y,Or.z,0,-Or.x,kr.z,0,-kr.x,gs.z,0,-gs.x,-Or.y,Or.x,0,-kr.y,kr.x,0,-gs.y,gs.x,0];return!ef(t,uo,fo,po,Yc)||(t=[1,0,0,0,1,0,0,0,1],!ef(t,uo,fo,po,Yc))?!1:(Zc.crossVectors(Or,kr),t=[Zc.x,Zc.y,Zc.z],ef(t,uo,fo,po,Yc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new H,new H,new H,new H,new H,new H,new H,new H],Ni=new H,qc=new $n,uo=new H,fo=new H,po=new H,Or=new H,kr=new H,gs=new H,_a=new H,Yc=new H,Zc=new H,xs=new H;function ef(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){xs.fromArray(n,s);let a=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var M2=new $n,ba=new H,tf=new H,Kn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):M2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(tf)),this.expandByPoint(ba.copy(e.center).sub(tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pr=new H,nf=new H,$c=new H,Hr=new H,rf=new H,Kc=new H,sf=new H,El=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){nf.copy(e).add(t).multiplyScalar(.5),$c.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(nf);let s=e.distanceTo(t)*.5,o=-this.direction.dot($c),a=Hr.dot(this.direction),c=-Hr.dot($c),l=Hr.lengthSq(),h=Math.abs(1-o*o),u,p,d,x;if(h>0)if(u=o*c-a,p=o*a-c,x=s*h,u>=0)if(p>=-x)if(p<=x){let v=1/h;u*=v,p*=v,d=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;else p<=-x?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l):p<=x?(u=0,p=Math.min(Math.max(-s,-c),s),d=p*(p+2*c)+l):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+p*(p+2*c)+l);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nf).addScaledVector($c,p),d}intersectSphere(e,t){pr.subVectors(e.center,this.origin);let i=pr.dot(this.direction),r=pr.dot(pr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,r,s){rf.subVectors(t,e),Kc.subVectors(i,e),sf.crossVectors(rf,Kc);let o=this.direction.dot(sf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hr.subVectors(this.origin,e);let c=a*this.direction.dot(Kc.crossVectors(Hr,Kc));if(c<0)return null;let l=a*this.direction.dot(rf.cross(Hr));if(l<0||c+l>o)return null;let h=-a*Hr.dot(sf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,p,d,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,p,d,x,v,m)}set(e,t,i,r,s,o,a,c,l,h,u,p,d,x,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/mo.setFromMatrixColumn(e,0).length(),s=1/mo.setFromMatrixColumn(e,1).length(),o=1/mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*h,d=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+x*l,t[5]=p-v*l,t[9]=-a*c,t[2]=v-p*l,t[6]=x+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,d=c*u,x=l*h,v=l*u;t[0]=p+v*a,t[4]=x*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=v+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,d=c*u,x=l*h,v=l*u;t[0]=p-v*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,d=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=x*l-d,t[8]=p*l+v,t[1]=c*u,t[5]=v*l+p,t[9]=d*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=v-p*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+x,t[10]=p-v*u}else if(e.order==="XZY"){let p=o*c,d=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+v,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E2,e,w2)}lookAt(e,t,i){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),zr.crossVectors(i,hi),zr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),zr.crossVectors(i,hi)),zr.normalize(),Jc.crossVectors(hi,zr),r[0]=zr.x,r[4]=Jc.x,r[8]=hi.x,r[1]=zr.y,r[5]=Jc.y,r[9]=hi.y,r[2]=zr.z,r[6]=Jc.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],d=i[13],x=i[2],v=i[6],m=i[10],f=i[14],_=i[3],y=i[7],g=i[11],E=i[15],M=r[0],S=r[4],A=r[8],w=r[12],b=r[1],T=r[5],R=r[9],I=r[13],P=r[2],D=r[6],O=r[10],V=r[14],L=r[3],z=r[7],F=r[11],B=r[15];return s[0]=o*M+a*b+c*P+l*L,s[4]=o*S+a*T+c*D+l*z,s[8]=o*A+a*R+c*O+l*F,s[12]=o*w+a*I+c*V+l*B,s[1]=h*M+u*b+p*P+d*L,s[5]=h*S+u*T+p*D+d*z,s[9]=h*A+u*R+p*O+d*F,s[13]=h*w+u*I+p*V+d*B,s[2]=x*M+v*b+m*P+f*L,s[6]=x*S+v*T+m*D+f*z,s[10]=x*A+v*R+m*O+f*F,s[14]=x*w+v*I+m*V+f*B,s[3]=_*M+y*b+g*P+E*L,s[7]=_*S+y*T+g*D+E*z,s[11]=_*A+y*R+g*O+E*F,s[15]=_*w+y*I+g*V+E*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],d=e[14],x=e[3],v=e[7],m=e[11],f=e[15];return x*(+s*c*u-r*l*u-s*a*p+i*l*p+r*a*d-i*c*d)+v*(+t*c*d-t*l*p+s*o*p-r*o*d+r*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+f*(-r*a*h-t*c*u+t*a*p+r*o*u-i*o*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],d=e[11],x=e[12],v=e[13],m=e[14],f=e[15],_=u*m*l-v*p*l+v*c*d-a*m*d-u*c*f+a*p*f,y=x*p*l-h*m*l-x*c*d+o*m*d+h*c*f-o*p*f,g=h*v*l-x*u*l+x*a*d-o*v*d-h*a*f+o*u*f,E=x*u*c-h*v*c-x*a*p+o*v*p+h*a*m-o*u*m,M=t*_+i*y+r*g+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=_*S,e[1]=(v*p*s-u*m*s-v*r*d+i*m*d+u*r*f-i*p*f)*S,e[2]=(a*m*s-v*c*s+v*r*l-i*m*l-a*r*f+i*c*f)*S,e[3]=(u*c*s-a*p*s-u*r*l+i*p*l+a*r*d-i*c*d)*S,e[4]=y*S,e[5]=(h*m*s-x*p*s+x*r*d-t*m*d-h*r*f+t*p*f)*S,e[6]=(x*c*s-o*m*s-x*r*l+t*m*l+o*r*f-t*c*f)*S,e[7]=(o*p*s-h*c*s+h*r*l-t*p*l-o*r*d+t*c*d)*S,e[8]=g*S,e[9]=(x*u*s-h*v*s-x*i*d+t*v*d+h*i*f-t*u*f)*S,e[10]=(o*v*s-x*a*s+x*i*l-t*v*l-o*i*f+t*a*f)*S,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*d-t*a*d)*S,e[12]=E*S,e[13]=(h*v*r-x*u*r+x*i*p-t*v*p-h*i*m+t*u*m)*S,e[14]=(x*a*r-o*v*r-x*i*c+t*v*c+o*i*m-t*a*m)*S,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*p+t*a*p)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,p=s*l,d=s*h,x=s*u,v=o*h,m=o*u,f=a*u,_=c*l,y=c*h,g=c*u,E=i.x,M=i.y,S=i.z;return r[0]=(1-(v+f))*E,r[1]=(d+g)*E,r[2]=(x-y)*E,r[3]=0,r[4]=(d-g)*M,r[5]=(1-(p+f))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(x+y)*S,r[9]=(m-_)*S,r[10]=(1-(p+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=mo.set(r[0],r[1],r[2]).length(),o=mo.set(r[4],r[5],r[6]).length(),a=mo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bi.copy(this);let l=1/s,h=1/o,u=1/a;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,t.setFromRotationMatrix(Bi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),p=(t+e)/(t-e),d=(i+r)/(i-r),x,v;if(c)x=s/(o-s),v=o*s/(o-s);else if(a===Ei)x=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ua)x=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),p=-(t+e)/(t-e),d=-(i+r)/(i-r),x,v;if(c)x=1/(o-s),v=o/(o-s);else if(a===Ei)x=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ua)x=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},mo=new H,Bi=new Oe,E2=new H(0,0,0),w2=new H(1,1,1),zr=new H,Jc=new H,hi=new H,Tp=new Oe,Ap=new Jt,un=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S2=0,Rp=new H,go=new Jt,mr=new Oe,jc=new H,Ma=new H,T2=new H,A2=new Jt,Cp=new H(1,0,0),Ip=new H(0,1,0),Pp=new H(0,0,1),Lp={type:"added"},R2={type:"removed"},xo={type:"childadded",child:null},of={type:"childremoved",child:null},fn=class n extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new un,i=new Jt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new at}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Ip,e)}rotateZ(e){return this.rotateOnAxis(Pp,e)}translateOnAxis(e,t){return Rp.copy(e).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Ip,e)}translateZ(e){return this.translateOnAxis(Pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jc.copy(e):jc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(Ma,jc,this.up):mr.lookAt(jc,Ma,this.up),this.quaternion.setFromRotationMatrix(mr),r&&(mr.extractRotation(r.matrixWorld),go.setFromRotationMatrix(mr),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lp),xo.child=e,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R2),of.child=e,this.dispatchEvent(of),of.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lp),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,T2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,A2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};fn.DEFAULT_UP=new H(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new H,gr=new H,af=new H,xr=new H,vo=new H,yo=new H,Dp=new H,cf=new H,lf=new H,hf=new H,uf=new ot,ff=new ot,df=new ot,Wr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Oi.subVectors(e,t),r.cross(Oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Oi.subVectors(r,t),gr.subVectors(i,t),af.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(gr),c=Oi.dot(af),l=gr.dot(gr),h=gr.dot(af),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(l*c-a*h)*p,x=(o*h-a*c)*p;return s.set(1-d-x,x,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,xr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xr.x),c.addScaledVector(o,xr.y),c.addScaledVector(a,xr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return uf.setScalar(0),ff.setScalar(0),df.setScalar(0),uf.fromBufferAttribute(e,t),ff.fromBufferAttribute(e,i),df.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(uf,s.x),o.addScaledVector(ff,s.y),o.addScaledVector(df,s.z),o}static isFrontFacing(e,t,i,r){return Oi.subVectors(i,t),gr.subVectors(e,t),Oi.cross(gr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),Oi.cross(gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;vo.subVectors(r,i),yo.subVectors(s,i),cf.subVectors(e,i);let c=vo.dot(cf),l=yo.dot(cf);if(c<=0&&l<=0)return t.copy(i);lf.subVectors(e,r);let h=vo.dot(lf),u=yo.dot(lf);if(h>=0&&u<=h)return t.copy(r);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(vo,o);hf.subVectors(e,s);let d=vo.dot(hf),x=yo.dot(hf);if(x>=0&&d<=x)return t.copy(s);let v=d*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(yo,a);let m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return Dp.subVectors(s,r),a=(u-h)/(u-h+(d-x)),t.copy(r).addScaledVector(Dp,a);let f=1/(m+v+p);return o=v*f,a=p*f,t.copy(i).addScaledVector(vo,o).addScaledVector(yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},Qc={h:0,s:0,l:0};function pf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=$f(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=pf(o,s,e+1/3),this.g=pf(o,s,e),this.b=pf(o,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=F0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return yt.workingToColorSpace(Ln.copy(this),e),Math.round(ut(Ln.r*255,0,255))*65536+Math.round(ut(Ln.g*255,0,255))*256+Math.round(ut(Ln.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=zt){yt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,r=Ln.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Vr),this.setHSL(Vr.h+e,Vr.s+t,Vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vr),e.getHSL(Qc);let i=Ia(Vr.h,Qc.h,t),r=Ia(Vr.s,Qc.s,t),s=Ia(Vr.l,Qc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ue;Ue.NAMES=F0;var C2=0,br=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C2++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Es,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==yr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xl&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dn=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new H,el=new be,I2=0,tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cf,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=On(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wo(t,this.array)),t}setX(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wo(t,this.array)),t}setY(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wo(t,this.array)),t}setW(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array),s=On(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cf&&(e.usage=this.usage),e}};var za=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Va=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},P2=0,bi=new Oe,mf=new fn,_o=new H,ui=new $n,Ea=new $n,hn=new H,je=class n extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?Va:za)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return mf.lookAt(e),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ea.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(ui.min,Ea.min),ui.expandByPoint(hn),hn.addVectors(ui.max,Ea.max),ui.expandByPoint(hn)):(ui.expandByPoint(Ea.min),ui.expandByPoint(Ea.max))}ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hn.fromBufferAttribute(a,l),c&&(_o.fromBufferAttribute(e,l),hn.add(_o)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new H,c[A]=new H;let l=new H,h=new H,u=new H,p=new be,d=new be,x=new be,v=new H,m=new H;function f(A,w,b){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),p.fromBufferAttribute(s,A),d.fromBufferAttribute(s,w),x.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(p),x.sub(p);let T=1/(d.x*x.y-x.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(T),a[A].add(v),a[w].add(v),a[b].add(v),c[A].add(m),c[w].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,w=_.length;A<w;++A){let b=_[A],T=b.start,R=b.count;for(let I=T,P=T+R;I<P;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new H,g=new H,E=new H,M=new H;function S(A){E.fromBufferAttribute(r,A),M.copy(E);let w=a[A];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),g.crossVectors(M,w);let T=g.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,T)}for(let A=0,w=_.length;A<w;++A){let b=_[A],T=b.start,R=b.count;for(let I=T,P=T+R;I<P;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),d=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let f=0;f<h;f++)p[x++]=l[d++]}return new tt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],d=e(p,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fp=new Oe,vs=new El,tl=new Kn,Up=new H,nl=new H,il=new H,rl=new H,gf=new H,sl=new H,Np=new H,ol=new H,We=class extends fn{constructor(e=new je,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){sl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(gf.fromBufferAttribute(u,e),o?sl.addScaledVector(gf,h):sl.addScaledVector(gf.sub(t),h))}t.add(sl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(tl.containsPoint(vs.origin)===!1&&(vs.intersectSphere(tl,Up)===null||vs.origin.distanceToSquared(Up)>(e.far-e.near)**2))&&(Fp.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Fp),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let m=p[x],f=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=_,E=y;g<E;g+=3){let M=a.getX(g),S=a.getX(g+1),A=a.getX(g+2);r=al(this,f,e,i,l,h,u,M,S,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=x,f=v;m<f;m+=3){let _=a.getX(m),y=a.getX(m+1),g=a.getX(m+2);r=al(this,o,e,i,l,h,u,_,y,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let m=p[x],f=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let g=_,E=y;g<E;g+=3){let M=g,S=g+1,A=g+2;r=al(this,f,e,i,l,h,u,M,S,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=x,f=v;m<f;m+=3){let _=m,y=m+1,g=m+2;r=al(this,o,e,i,l,h,u,_,y,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function L2(n,e,t,i,r,s,o,a){let c;if(e.side===bn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===yr,a),c===null)return null;ol.copy(a),ol.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ol);return l<t.near||l>t.far?null:{distance:l,point:ol.clone(),object:n}}function al(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,nl),n.getVertexPosition(c,il),n.getVertexPosition(l,rl);let h=L2(n,e,t,i,nl,il,rl,Np);if(h){let u=new H;Wr.getBarycoord(Np,nl,il,rl,u),r&&(h.uv=Wr.getInterpolatedAttribute(r,a,c,l,u,new be)),s&&(h.uv1=Wr.getInterpolatedAttribute(s,a,c,l,u,new be)),o&&(h.normal=Wr.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new H,materialIndex:0};Wr.getNormal(nl,il,rl,p.normal),h.face=p,h.barycoord=u}return h}var ht=class n extends je{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,d=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function x(v,m,f,_,y,g,E,M,S,A,w){let b=g/S,T=E/A,R=g/2,I=E/2,P=M/2,D=S+1,O=A+1,V=0,L=0,z=new H;for(let F=0;F<O;F++){let B=F*T-I;for(let $=0;$<D;$++){let X=$*b-R;z[v]=X*_,z[m]=B*y,z[f]=P,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[f]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push($/S),u.push(1-F/A),V+=1}}for(let F=0;F<A;F++)for(let B=0;B<S;B++){let $=p+B+D*F,X=p+B+D*(F+1),re=p+(B+1)+D*(F+1),le=p+(B+1)+D*F;c.push($,X,le),c.push(X,re,le),L+=6}a.addGroup(d,L,w),d+=L,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=Hs(n[t]);for(let r in i)e[r]=i[r]}return e}function D2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var zh={clone:Hs,merge:Un},F2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F2,this.fragmentShader=U2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=D2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ts=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gr=new H,Bp=new be,Op=new be,Zt=class extends Ts{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,Bp,Op),t.subVectors(Op,Bp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bo=-90,Mo=1,wl=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(bo,Mo,e,t);r.layers=this.layers,this.add(r);let s=new Zt(bo,Mo,e,t);s.layers=this.layers,this.add(s);let o=new Zt(bo,Mo,e,t);o.layers=this.layers,this.add(o);let a=new Zt(bo,Mo,e,t);a.layers=this.layers,this.add(a);let c=new Zt(bo,Mo,e,t);c.layers=this.layers,this.add(c);let l=new Zt(bo,Mo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ga=class extends Hn{constructor(e=[],t=Ns,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sl=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ga(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ht(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Er});s.uniforms.tEquirect.value=t;let o=new We(r,s),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=St),new wl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dt=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},N2={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&p>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ki=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $t=class extends Hn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Jn,h=Jn,u,p){super(null,o,a,c,l,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends tt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Eo=new Oe,kp=new Oe,cl=[],Hp=new $n,B2=new Oe,wa=new We,Sa=new Kn,Mr=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,B2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),Hp.copy(e.boundingBox).applyMatrix4(Eo),this.boundingBox.union(Hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),Sa.copy(e.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),e.ray.intersectsSphere(Sa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Eo),kp.multiplyMatrices(i,Eo),wa.matrixWorld=kp,wa.raycast(e,cl);for(let o=0,a=cl.length;o<a;o++){let c=cl[o];c.instanceId=s,c.object=this,t.push(c)}cl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new $t(new Float32Array(r*this.count),r,this.count,ch,fi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xf=new H,O2=new H,k2=new at,Mi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=xf.subVectors(i,t).cross(O2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||k2.getNormalMatrix(e),r=this.coplanarPoint(xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Kn,H2=new be(.5,.5),ll=new H,Zr=class{constructor(e=new Mi,t=new Mi,i=new Mi,r=new Mi,s=new Mi,o=new Mi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],p=s[6],d=s[7],x=s[8],v=s[9],m=s[10],f=s[11],_=s[12],y=s[13],g=s[14],E=s[15];if(r[0].setComponents(l-o,d-h,f-x,E-_).normalize(),r[1].setComponents(l+o,d+h,f+x,E+_).normalize(),r[2].setComponents(l+a,d+u,f+v,E+y).normalize(),r[3].setComponents(l-a,d-u,f-v,E-y).normalize(),i)r[4].setComponents(c,p,m,g).normalize(),r[5].setComponents(l-c,d-p,f-m,E-g).normalize();else if(r[4].setComponents(l-c,d-p,f-m,E-g).normalize(),t===Ei)r[5].setComponents(l+c,d+p,f+m,E+g).normalize();else if(t===Ua)r[5].setComponents(c,p,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=H2.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ll.x=r.normal.x>0?e.max.x:e.min.x,ll.y=r.normal.y>0?e.max.y:e.min.y,ll.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ji=new Oe,ji=new Zr,Tl=class n{constructor(){this.coordinateSystem=Ei}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.containsPoint(e))return!0}return!1}clone(){return new n}};function vf(n,e){return n-e}function z2(n,e){return n.z-e.z}function V2(n,e){return e.z-n.z}var If=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},Zn=new Oe,G2=new Ue(1,1,1),zp=new Zr,W2=new Tl,hl=new $n,_s=new Kn,Ta=new H,Vp=new H,X2=new H,yf=new If,Dn=new We,ul=[];function q2(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function bs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var Wa=class extends We{constructor(e,t,i=t*2,r){super(new je,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new $t(t,e,e,jn,fi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new $t(t,e,e,oc,Sr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new $t(t,e,e,jn,fi);i.colorSpace=yt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new tt(h,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new tt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Zn),this.getBoundingBoxAt(s,hl).applyMatrix4(Zn),e.union(hl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Zn),this.getBoundingSphereAt(s,_s).applyMatrix4(Zn),e.union(_s)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(vf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;Zn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(G2.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(vf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let u=t.getAttribute(h),p=i.getAttribute(h);q2(u,p,c);let d=u.itemSize;for(let x=u.count,v=l;x<v;x++){let m=c+x;for(let f=0;f<d;f++)p.setComponent(m,f,0)}p.needsUpdate=!0,p.addUpdateRange(c*d,l*d)}if(r){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let p=0;p<o.count;p++)s.setX(h+p,c+o.getX(p));for(let p=o.count,d=u;p<d;p++)s.setX(h+p,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:p}=l,d=s.index,x=d.array,v=e-u;for(let m=h;m<h+p;m++)x[m]=x[m]+v;d.array.copyWithin(t,h,h+p),d.addUpdateRange(t,p),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,p=s.attributes;for(let d in p){let x=p[d],{array:v,itemSize:m}=x;v.copyWithin(e*m,h*m,(h+u)*m),x.addUpdateRange(e*m,u*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new $n,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(Ta.fromBufferAttribute(a,h))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Kn;this.getBoundingBoxAt(e,hl),hl.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let u=l;o&&(u=o.getX(u)),Ta.fromBufferAttribute(a,u),c=Math.max(c,s.center.distanceToSquared(Ta))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(vf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);bs(this._multiDrawCounts,r),bs(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),bs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),bs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),bs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new je,this._initializeGeometry(s));let o=this.geometry;s.index&&bs(s.index.array,o.index.array);for(let a in s.attributes)bs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Dn.material=this.material,Dn.geometry.index=o.index,Dn.geometry.attributes=o.attributes,Dn.geometry.boundingBox===null&&(Dn.geometry.boundingBox=new $n),Dn.geometry.boundingSphere===null&&(Dn.geometry.boundingSphere=new Kn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=r[l];Dn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Dn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Dn.geometry.boundingBox),this.getBoundingSphereAt(l,Dn.geometry.boundingSphere),Dn.raycast(e,ul);for(let u=0,p=ul.length;u<p;u++){let d=ul[u];d.object=this,d.batchId=a,t.push(d)}ul.length=0}Dn.material=null,Dn.geometry.index=null,Dn.geometry.attributes={},Dn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,p=this.perObjectFrustumCulled,d=this._indirectTexture,x=d.image.data,v=i.isArrayCamera?W2:zp;p&&!i.isArrayCamera&&(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),zp.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Zn.copy(this.matrixWorld).invert(),Ta.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Zn),Vp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Zn);for(let y=0,g=c.length;y<g;y++)if(c[y].visible&&c[y].active){let E=c[y].geometryIndex;this.getMatrixAt(y,Zn),this.getBoundingSphereAt(E,_s).applyMatrix4(Zn);let M=!1;if(p&&(M=!v.intersectsSphere(_s,i)),!M){let S=u[E],A=X2.subVectors(_s.center,Ta).dot(Vp);yf.push(S.start,S.count,A,y)}}let f=yf.list,_=this.customSort;_===null?f.sort(s.transparent?V2:z2):_.call(this,f,i);for(let y=0,g=f.length;y<g;y++){let E=f[y];l[m]=E.start*a,h[m]=E.count,x[m]=E.index,m++}yf.reset()}else for(let f=0,_=c.length;f<_;f++)if(c[f].visible&&c[f].active){let y=c[f].geometryIndex,g=!1;if(p&&(this.getMatrixAt(f,Zn),this.getBoundingSphereAt(y,_s).applyMatrix4(Zn),g=!v.intersectsSphere(_s,i)),!g){let E=u[y];l[m]=E.start*a,h[m]=E.count,x[m]=f,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var Hi=class extends Hn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xa=class extends Hn{constructor(e,t,i=Sr,r,s,o,a=Jn,c=Jn,l,h=To,u=1){if(h!==To&&h!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qa=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},As=class n extends je{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,p=t,d=2*u+p,x=i*2+s,v=r+1,m=new H,f=new H;for(let _=0;_<=x;_++){let y=0,g=0,E=0,M=0;if(_<=i){let w=_/i,b=w*Math.PI/2;g=-h-e*Math.cos(b),E=e*Math.sin(b),M=-e*Math.cos(b),y=w*u}else if(_<=i+s){let w=(_-i)/s;g=-h+w*t,E=e,M=0,y=u+w*p}else{let w=(_-i-s)/i,b=w*Math.PI/2;g=h+e*Math.sin(b),E=e*Math.cos(b),M=e*Math.sin(b),y=u+p+w*u}let S=Math.max(0,Math.min(1,y/d)),A=0;_===0?A=.5/r:_===x&&(A=-.5/r);for(let w=0;w<=r;w++){let b=w/r,T=b*Math.PI*2,R=Math.sin(T),I=Math.cos(T);f.x=-E*I,f.y=g,f.z=E*R,a.push(f.x,f.y,f.z),m.set(-E*I,M,E*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+A,S)}if(_>0){let w=(_-1)*v;for(let b=0;b<r;b++){let T=w+b,R=w+b+1,I=_*v+b,P=_*v+b+1;o.push(T,R,I),o.push(R,P,I)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wi=class n extends je{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new H,h=new be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=i+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class n extends je{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],d=[],x=0,v=[],m=i/2,f=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(d,2));function _(){let g=new H,E=new H,M=0,S=(t-e)/i;for(let A=0;A<=s;A++){let w=[],b=A/s,T=b*(t-e)+e;for(let R=0;R<=r;R++){let I=R/r,P=I*c+a,D=Math.sin(P),O=Math.cos(P);E.x=T*D,E.y=-b*i+m,E.z=T*O,u.push(E.x,E.y,E.z),g.set(D,S,O).normalize(),p.push(g.x,g.y,g.z),d.push(I,1-b),w.push(x++)}v.push(w)}for(let A=0;A<r;A++)for(let w=0;w<s;w++){let b=v[w][A],T=v[w+1][A],R=v[w+1][A+1],I=v[w][A+1];(e>0||w!==0)&&(h.push(b,T,I),M+=3),(t>0||w!==s-1)&&(h.push(T,R,I),M+=3)}l.addGroup(f,M,0),f+=M}function y(g){let E=x,M=new be,S=new H,A=0,w=g===!0?e:t,b=g===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,m*b,0),p.push(0,b,0),d.push(.5,.5),x++;let T=x;for(let R=0;R<=r;R++){let P=R/r*c+a,D=Math.cos(P),O=Math.sin(P);S.x=w*O,S.y=m*b,S.z=w*D,u.push(S.x,S.y,S.z),p.push(0,b,0),M.x=D*.5+.5,M.y=O*.5*b+.5,d.push(M.x,M.y),x++}for(let R=0;R<r;R++){let I=E+R,P=T+R;g===!0?h.push(P,P+1,I):h.push(P+1,P,I),A+=3}l.addGroup(f,A,g===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Al=class n extends je{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new H,g=new H,E=new H;for(let M=0;M<t.length;M+=3)d(t[M+0],y),d(t[M+1],g),d(t[M+2],E),c(y,g,E,_)}function c(_,y,g,E){let M=E+1,S=[];for(let A=0;A<=M;A++){S[A]=[];let w=_.clone().lerp(g,A/M),b=y.clone().lerp(g,A/M),T=M-A;for(let R=0;R<=T;R++)R===0&&A===M?S[A][R]=w:S[A][R]=w.clone().lerp(b,R/T)}for(let A=0;A<M;A++)for(let w=0;w<2*(M-A)-1;w++){let b=Math.floor(w/2);w%2===0?(p(S[A][b+1]),p(S[A+1][b]),p(S[A][b])):(p(S[A][b+1]),p(S[A+1][b+1]),p(S[A+1][b]))}}function l(_){let y=new H;for(let g=0;g<s.length;g+=3)y.x=s[g+0],y.y=s[g+1],y.z=s[g+2],y.normalize().multiplyScalar(_),s[g+0]=y.x,s[g+1]=y.y,s[g+2]=y.z}function h(){let _=new H;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let g=m(_)/2/Math.PI+.5,E=f(_)/Math.PI+.5;o.push(g,1-E)}x(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],g=o[_+2],E=o[_+4],M=Math.max(y,g,E),S=Math.min(y,g,E);M>.9&&S<.1&&(y<.2&&(o[_+0]+=1),g<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function p(_){s.push(_.x,_.y,_.z)}function d(_,y){let g=_*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function x(){let _=new H,y=new H,g=new H,E=new H,M=new be,S=new be,A=new be;for(let w=0,b=0;w<s.length;w+=9,b+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),g.set(s[w+6],s[w+7],s[w+8]),M.set(o[b+0],o[b+1]),S.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),E.copy(_).add(y).add(g).divideScalar(3);let T=m(E);v(M,b+0,_,T),v(S,b+2,y,T),v(A,b+4,g,T)}}function v(_,y,g,E){E<0&&_.x===1&&(o[y]=_.x-1),g.x===0&&g.z===0&&(o[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],p=i[r+1]-h,d=(o-h)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,c=new Oe;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new H)}s[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ut(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ut(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends zn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends Po{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,d*=h,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var fl=new H,_f=new jf,bf=new jf,Mf=new jf,Qn=class extends zn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(fl.subVectors(r[0],r[1]).add(r[0]),l=fl);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(fl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),_f.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,x,v,m),bf.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,x,v,m),Mf.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(_f.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),bf.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Mf.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(_f.calc(c),bf.calc(c),Mf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gp(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function Y2(n,e){let t=1-n;return t*t*e}function Z2(n,e){return 2*(1-n)*n*e}function $2(n,e){return n*n*e}function Pa(n,e,t,i){return Y2(n,e)+Z2(n,t)+$2(n,i)}function K2(n,e){let t=1-n;return t*t*t*e}function J2(n,e){let t=1-n;return 3*t*t*n*e}function j2(n,e){return 3*(1-n)*n*n*e}function Q2(n,e){return n*n*n*e}function La(n,e,t,i,r){return K2(n,e)+J2(n,t)+j2(n,i)+Q2(n,r)}var Ya=class extends zn{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(La(e,r.x,s.x,o.x,a.x),La(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends zn{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(La(e,r.x,s.x,o.x,a.x),La(e,r.y,s.y,o.y,a.y),La(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends zn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends zn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends zn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Pa(e,r.x,s.x,o.x),Pa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends zn{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Pa(e,r.x,s.x,o.x),Pa(e,r.y,s.y,o.y),Pa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Gp(a,c.x,l.x,h.x,u.x),Gp(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Qn,CubicBezierCurve:Ya,CubicBezierCurve3:Rl,EllipseCurve:Po,LineCurve:Za,LineCurve3:Cl,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Ka,SplineCurve:Rs}),Pl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Il[r.type]().fromJSON(r))}return this}},Fn=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Za(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new $a(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ya(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Rs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Po(e,t,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gt=class extends Fn{constructor(e){super(e),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Fn().fromJSON(r))}return this}};function ex(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=U0(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=sx(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let p=t;p<r;p+=t){let d=n[p],x=n[p+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ja(s,o,t,a,c,l,0),o}function U0(n,e,t,i,r){let s;if(r===gx(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Wp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Wp(o/i|0,n[o],n[o+1],s);return s&&Do(s,s.next)&&(Qa(s),s=s.next),s}function Cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Do(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ja(n,e,t,i,r,s,o){if(!n)return;!o&&s&&hx(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?nx(n,i,r,s):tx(n)){e.push(c.i,n.i,l.i),Qa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ix(Cs(n),e),Ja(n,e,t,i,r,s,2)):o===2&&rx(n,e,t,i,r,s):Ja(Cs(n),e,t,i,r,s,1);break}}}function tx(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),p=Math.max(r,s,o),d=Math.max(a,c,l),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=p&&x.y>=u&&x.y<=d&&Ra(r,a,s,c,o,l,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function nx(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,p=o.y,d=Math.min(a,c,l),x=Math.min(h,u,p),v=Math.max(a,c,l),m=Math.max(h,u,p),f=Pf(d,x,e,t,i),_=Pf(v,m,e,t,i),y=n.prevZ,g=n.nextZ;for(;y&&y.z>=f&&g&&g.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=x&&y.y<=m&&y!==r&&y!==o&&Ra(a,h,c,u,l,p,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=d&&g.x<=v&&g.y>=x&&g.y<=m&&g!==r&&g!==o&&Ra(a,h,c,u,l,p,g.x,g.y)&&Vt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=f;){if(y.x>=d&&y.x<=v&&y.y>=x&&y.y<=m&&y!==r&&y!==o&&Ra(a,h,c,u,l,p,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=_;){if(g.x>=d&&g.x<=v&&g.y>=x&&g.y<=m&&g!==r&&g!==o&&Ra(a,h,c,u,l,p,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function ix(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Do(i,r)&&B0(i,t,t.next,r)&&ja(i,r)&&ja(r,i)&&(e.push(i.i,t.i,r.i),Qa(t),Qa(t.next),t=n=r),t=t.next}while(t!==n);return Cs(t)}function rx(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dx(o,a)){let c=O0(o,a);o=Cs(o,o.next),c=Cs(c,c.next),Ja(o,e,t,i,r,s,0),Ja(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function sx(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=U0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(fx(l))}r.sort(ox);for(let s=0;s<r.length;s++)t=ax(r[s],t);return t}function ox(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function ax(n,e){let t=cx(n,e);if(!t)return e;let i=O0(t,n);return Cs(i,i.next),Cs(t,t.next)}function cx(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Do(n,t))return t;do{if(Do(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&N0(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);ja(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&lx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function lx(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function hx(n,e,t,i){let r=n;do r.z===0&&(r.z=Pf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ux(r)}function ux(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Pf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function fx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function N0(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ra(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&N0(n,e,t,i,r,s,o,a)}function dx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!px(n,e)&&(ja(n,e)&&ja(e,n)&&mx(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||Do(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Do(n,e){return n.x===e.x&&n.y===e.y}function B0(n,e,t,i){let r=pl(Vt(n,e,t)),s=pl(Vt(n,e,i)),o=pl(Vt(t,i,n)),a=pl(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&dl(n,t,e)||s===0&&dl(n,i,e)||o===0&&dl(t,n,i)||a===0&&dl(t,e,i))}function dl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pl(n){return n>0?1:n<0?-1:0}function px(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&B0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ja(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function mx(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function O0(n,e){let t=Lf(n.i,n.x,n.y),i=Lf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Wp(n,e,t,i){let r=Lf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gx(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Df=class{static triangulate(e,t,i=2){return ex(e,t,i)}},kn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Xp(e),qp(i,e);let o=e.length;t.forEach(Xp);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,qp(i,t[c]);let a=Df.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Xp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function qp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yn=class n extends je{constructor(e=new gt([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:xx,y,g=!1,E,M,S,A;f&&(y=f.getSpacedPoints(h),g=!0,p=!1,E=f.computeFrenetFrames(h,!1),M=new H,S=new H,A=new H),p||(m=0,d=0,x=0,v=0);let w=a.extractPoints(l),b=w.shape,T=w.holes;if(!kn.isClockWise(b)){b=b.reverse();for(let W=0,Y=T.length;W<Y;W++){let Q=T[W];kn.isClockWise(Q)&&(T[W]=Q.reverse())}}function I(W){let Q=10000000000000001e-36,J=W[0];for(let se=1;se<=W.length;se++){let oe=se%W.length,ce=W[oe],Me=ce.x-J.x,Se=ce.y-J.y,U=Me*Me+Se*Se,C=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(J.x),Math.abs(J.y)),G=Q*C*C;if(U<=G){W.splice(oe,1),se--;continue}J=ce}}I(b),T.forEach(I);let P=T.length,D=b;for(let W=0;W<P;W++){let Y=T[W];b=b.concat(Y)}function O(W,Y,Q){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Y,Q)}let V=b.length;function L(W,Y,Q){let J,se,oe,ce=W.x-Y.x,Me=W.y-Y.y,Se=Q.x-W.x,U=Q.y-W.y,C=ce*ce+Me*Me,G=ce*U-Me*Se;if(Math.abs(G)>Number.EPSILON){let ee=Math.sqrt(C),ue=Math.sqrt(Se*Se+U*U),Z=Y.x-Me/ee,me=Y.y+ce/ee,fe=Q.x-U/ue,ie=Q.y+Se/ue,ne=((fe-Z)*U-(ie-me)*Se)/(ce*U-Me*Se);J=Z+ce*ne-W.x,se=me+Me*ne-W.y;let te=J*J+se*se;if(te<=2)return new be(J,se);oe=Math.sqrt(te/2)}else{let ee=!1;ce>Number.EPSILON?Se>Number.EPSILON&&(ee=!0):ce<-Number.EPSILON?Se<-Number.EPSILON&&(ee=!0):Math.sign(Me)===Math.sign(U)&&(ee=!0),ee?(J=-Me,se=ce,oe=Math.sqrt(C)):(J=ce,se=Me,oe=Math.sqrt(C/2))}return new be(J/oe,se/oe)}let z=[];for(let W=0,Y=D.length,Q=Y-1,J=W+1;W<Y;W++,Q++,J++)Q===Y&&(Q=0),J===Y&&(J=0),z[W]=L(D[W],D[Q],D[J]);let F=[],B,$=z.concat();for(let W=0,Y=P;W<Y;W++){let Q=T[W];B=[];for(let J=0,se=Q.length,oe=se-1,ce=J+1;J<se;J++,oe++,ce++)oe===se&&(oe=0),ce===se&&(ce=0),B[J]=L(Q[J],Q[oe],Q[ce]);F.push(B),$=$.concat(B)}let X;if(m===0)X=kn.triangulateShape(D,T);else{let W=[],Y=[];for(let Q=0;Q<m;Q++){let J=Q/m,se=d*Math.cos(J*Math.PI/2),oe=x*Math.sin(J*Math.PI/2)+v;for(let ce=0,Me=D.length;ce<Me;ce++){let Se=O(D[ce],z[ce],oe);ge(Se.x,Se.y,-se),J===0&&W.push(Se)}for(let ce=0,Me=P;ce<Me;ce++){let Se=T[ce];B=F[ce];let U=[];for(let C=0,G=Se.length;C<G;C++){let ee=O(Se[C],B[C],oe);ge(ee.x,ee.y,-se),J===0&&U.push(ee)}J===0&&Y.push(U)}}X=kn.triangulateShape(W,Y)}let re=X.length,le=x+v;for(let W=0;W<V;W++){let Y=p?O(b[W],$[W],le):b[W];g?(S.copy(E.normals[0]).multiplyScalar(Y.x),M.copy(E.binormals[0]).multiplyScalar(Y.y),A.copy(y[0]).add(S).add(M),ge(A.x,A.y,A.z)):ge(Y.x,Y.y,0)}for(let W=1;W<=h;W++)for(let Y=0;Y<V;Y++){let Q=p?O(b[Y],$[Y],le):b[Y];g?(S.copy(E.normals[W]).multiplyScalar(Q.x),M.copy(E.binormals[W]).multiplyScalar(Q.y),A.copy(y[W]).add(S).add(M),ge(A.x,A.y,A.z)):ge(Q.x,Q.y,u/h*W)}for(let W=m-1;W>=0;W--){let Y=W/m,Q=d*Math.cos(Y*Math.PI/2),J=x*Math.sin(Y*Math.PI/2)+v;for(let se=0,oe=D.length;se<oe;se++){let ce=O(D[se],z[se],J);ge(ce.x,ce.y,u+Q)}for(let se=0,oe=T.length;se<oe;se++){let ce=T[se];B=F[se];for(let Me=0,Se=ce.length;Me<Se;Me++){let U=O(ce[Me],B[Me],J);g?ge(U.x,U.y+y[h-1].y,y[h-1].x+Q):ge(U.x,U.y,u+Q)}}}K(),q();function K(){let W=r.length/3;if(p){let Y=0,Q=V*Y;for(let J=0;J<re;J++){let se=X[J];xe(se[2]+Q,se[1]+Q,se[0]+Q)}Y=h+m*2,Q=V*Y;for(let J=0;J<re;J++){let se=X[J];xe(se[0]+Q,se[1]+Q,se[2]+Q)}}else{for(let Y=0;Y<re;Y++){let Q=X[Y];xe(Q[2],Q[1],Q[0])}for(let Y=0;Y<re;Y++){let Q=X[Y];xe(Q[0]+V*h,Q[1]+V*h,Q[2]+V*h)}}i.addGroup(W,r.length/3-W,0)}function q(){let W=r.length/3,Y=0;pe(D,Y),Y+=D.length;for(let Q=0,J=T.length;Q<J;Q++){let se=T[Q];pe(se,Y),Y+=se.length}i.addGroup(W,r.length/3-W,1)}function pe(W,Y){let Q=W.length;for(;--Q>=0;){let J=Q,se=Q-1;se<0&&(se=W.length-1);for(let oe=0,ce=h+m*2;oe<ce;oe++){let Me=V*oe,Se=V*(oe+1),U=Y+J+Me,C=Y+se+Me,G=Y+se+Se,ee=Y+J+Se;Ie(U,C,G,ee)}}}function ge(W,Y,Q){c.push(W),c.push(Y),c.push(Q)}function xe(W,Y,Q){ze(W),ze(Y),ze(Q);let J=r.length/3,se=_.generateTopUV(i,r,J-3,J-2,J-1);N(se[0]),N(se[1]),N(se[2])}function Ie(W,Y,Q,J){ze(W),ze(Y),ze(J),ze(Y),ze(Q),ze(J);let se=r.length/3,oe=_.generateSideWallUV(i,r,se-6,se-3,se-2,se-1);N(oe[0]),N(oe[1]),N(oe[3]),N(oe[1]),N(oe[2]),N(oe[3])}function ze(W){r.push(c[W*3+0]),r.push(c[W*3+1]),r.push(c[W*3+2])}function N(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vx(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Il[r.type]().fromJSON(r)),new n(i,e.options)}},xx={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new be(s,o),new be(a,c),new be(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],p=e[r*3],d=e[r*3+1],x=e[r*3+2],v=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-u),new be(p,1-x),new be(v,1-f)]:[new be(a,1-c),new be(h,1-u),new be(d,1-x),new be(m,1-f)]}};function vx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zi=class n extends je{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ut(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new H,p=new be,d=new H,x=new H,v=new H,m=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-m,d.z=f*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-m,d.z=f*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(x)}for(let _=0;_<=t;_++){let y=i+_*h*r,g=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*g,u.y=e[M].y,u.z=e[M].x*E,o.push(u.x,u.y,u.z),p.x=_/t,p.y=M/(e.length-1),a.push(p.x,p.y);let S=c[3*M+0]*g,A=c[3*M+1],w=c[3*M+0]*E;l.push(S,A,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let g=y+_*e.length,E=g,M=g+e.length,S=g+e.length+1,A=g+1;s.push(E,M,A),s.push(S,A,M)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Is=class n extends Al{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mt=class n extends je{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,p=t/c,d=[],x=[],v=[],m=[];for(let f=0;f<h;f++){let _=f*p-o;for(let y=0;y<l;y++){let g=y*u-s;x.push(g,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let y=_+l*f,g=_+l*(f+1),E=_+1+l*(f+1),M=_+1+l*f;d.push(y,g,M),d.push(g,E,M)}this.setIndex(d),this.setAttribute("position",new Pe(x,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ec=class n extends je{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,p=(t-e)/r,d=new H,x=new be;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let f=s+m/i*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}u+=p}for(let v=0;v<r;v++){let m=v*(i+1);for(let f=0;f<i;f++){let _=f+m,y=_,g=_+i+1,E=_+i+2,M=_+1;a.push(y,g,M),a.push(g,E,M)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},di=class n extends je{constructor(e=new gt([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function l(h){let u=r.length/3,p=h.extractPoints(t),d=p.shape,x=p.holes;kn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=x.length;m<f;m++){let _=x[m];kn.isClockWise(_)===!0&&(x[m]=_.reverse())}let v=kn.triangulateShape(d,x);for(let m=0,f=x.length;m<f;m++){let _=x[m];d=d.concat(_)}for(let m=0,f=d.length;m<f;m++){let _=d[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,f=v.length;m<f;m++){let _=v[m],y=_[0]+u,g=_[1]+u,E=_[2]+u;i.push(y,g,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yx(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function yx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var _n=class n extends je{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,p=new H,d=[],x=[],v=[],m=[];for(let f=0;f<=i;f++){let _=[],y=f/i,g=0;f===0&&o===0?g=.5/t:f===i&&c===Math.PI&&(g=-.5/t);for(let E=0;E<=t;E++){let M=E/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(M+g,1-y),_.push(l++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let y=h[f][_+1],g=h[f][_],E=h[f+1][_],M=h[f+1][_+1];(f!==0||o>0)&&d.push(y,g,M),(f!==i-1||c<Math.PI)&&d.push(g,E,M)}this.setIndex(d),this.setAttribute("position",new Pe(x,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ei=class n extends je{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new H,u=new H,p=new H;for(let d=0;d<=i;d++)for(let x=0;x<=r;x++){let v=x/r*s,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(x/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=r;x++){let v=(r+1)*d+x-1,m=(r+1)*(d-1)+x-1,f=(r+1)*(d-1)+x,_=(r+1)*d+x;o.push(v,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vi=class n extends je{constructor(e=new Ka(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new be,h=new H,u=[],p=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(d,2));function v(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),f()}function m(y){h=e.getPointAt(y/t,h);let g=o.normals[y],E=o.binormals[y];for(let M=0;M<=r;M++){let S=M/r*Math.PI*2,A=Math.sin(S),w=-Math.cos(S);c.x=w*g.x+A*E.x,c.y=w*g.y+A*E.y,c.z=w*g.z+A*E.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=t;y++)for(let g=1;g<=r;g++){let E=(r+1)*(y-1)+(g-1),M=(r+1)*y+(g-1),S=(r+1)*y+g,A=(r+1)*(y-1)+g;x.push(E,M,A),x.push(M,S,A)}}function _(){for(let y=0;y<=t;y++)for(let g=0;g<=r;g++)l.x=y/t,l.y=g/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var mt=class extends br{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tc=class extends br{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fo=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ml(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dl=class extends Ps{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tf:s=e,a=2*t-i;break;case Af:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tf:o=e,c=2*i-t;break;case Af:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(i-t)/(r-t),v=x*x,m=v*x,f=-p*m+2*p*v-p*x,_=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*x+1,y=(-1-d)*m+(1.5+d)*v+.5*x,g=d*m-d*v;for(let E=0;E!==a;++E)s[E]=f*o[h+E]+_*o[l+E]+y*o[c+E]+g*o[u+E];return s}},Fl=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*u+o[c+p]*h;return s}},Ul=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ml(t,this.TimeBufferType),this.values=ml(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ml(e.times,Array),values:ml(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&_x(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===gl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,p=u-i,d=u+i;for(let x=0;x!==i;++x){let v=t[u+x];if(v!==t[p+x]||v!==t[d+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=_l;var $r=class extends pi{constructor(e,t,i){super(e,t,i)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Da;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Nl.prototype.ValueTypeName="color";var Bl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Bl.prototype.ValueTypeName="number";var Ol=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Jt.slerpFlat(s,0,o,l-a,o,l,c);return s}},nc=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};nc.prototype.ValueTypeName="quaternion";nc.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends pi{constructor(e,t,i){super(e,t,i)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=Da;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};kl.prototype.ValueTypeName="vector";var Hl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},k0=new Hl,zl=class{constructor(e){this.manager=e!==void 0?e:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ls=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ef=new Oe,Yp=new H,Zp=new H,Vl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yp),Zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zp),t.updateMatrixWorld(),Ef.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $p=new Oe,Aa=new H,wf=new H,Ff=class extends Vl{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Aa),wf.copy(i.position),wf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wf),i.updateMatrixWorld(),r.makeTranslation(-Aa.x,-Aa.y,-Aa.z),$p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($p,i.coordinateSystem,i.reversedDepth)}},Qi=class extends Uo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ff}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends Ts{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uf=class extends Vl{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Uf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qf="\\[\\]\\.:\\/",bx=new RegExp("["+Qf+"]","g"),ed="[^"+Qf+"]",Mx="[^"+Qf.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",ed),wx=/(WCOD+)?/.source.replace("WCOD",Mx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),Ax=new RegExp("^"+Ex+wx+Sx+Tx+"$"),Rx=["material","materials","bones","map"],Nf=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(e){let t=Ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Rx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Nf;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rw=new Float32Array(1);function td(n,e,t,i){let r=Cx(i);switch(t){case Xf:return n*e;case ch:return n*e/r.components*r.byteLength;case oc:return n*e/r.components*r.byteLength;case Jr:return n*e*2/r.components*r.byteLength;case lh:return n*e*2/r.components*r.byteLength;case qf:return n*e*3/r.components*r.byteLength;case jn:return n*e*4/r.components*r.byteLength;case hh:return n*e*4/r.components*r.byteLength;case ac:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fh:case ph:return Math.max(n,16)*Math.max(e,8)/4;case uh:case dh:return Math.max(n,8)*Math.max(e,8)/2;case mh:case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lh:case Dh:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uh:case Nh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bh:case Oh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cx(n){switch(n){case mi:case zf:return{byteLength:1,components:1};case No:case Vf:case tr:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case Sr:case sh:case fi:return{byteLength:4,components:1};case Gf:case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Nx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<u.length;d++){let x=u[p],v=u[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,x=u.length;d<x;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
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
#endif`,kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xx=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ov=`#define PI 3.141592653589793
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
} // validated`,av=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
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
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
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
#endif`,Uv=`struct PhysicalMaterial {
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
}`,Nv=`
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sy=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`#include <common>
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
}`,Gy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,l_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Bx,alphahash_pars_fragment:Ox,alphamap_fragment:kx,alphamap_pars_fragment:Hx,alphatest_fragment:zx,alphatest_pars_fragment:Vx,aomap_fragment:Gx,aomap_pars_fragment:Wx,batching_pars_vertex:Xx,batching_vertex:qx,begin_vertex:Yx,beginnormal_vertex:Zx,bsdfs:$x,iridescence_fragment:Kx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:ev,clipping_planes_vertex:tv,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:rv,color_vertex:sv,common:ov,cube_uv_reflection_fragment:av,defaultnormal_vertex:cv,displacementmap_pars_vertex:lv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:fv,colorspace_fragment:dv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Cv,envmap_vertex:yv,fog_vertex:_v,fog_pars_vertex:bv,fog_fragment:Mv,fog_pars_fragment:Ev,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Sv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Av,lights_pars_begin:Rv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Fv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Nv,lights_fragment_maps:Bv,lights_fragment_end:Ov,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:Vv,map_fragment:Gv,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:qv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Zv,morphinstance_vertex:$v,morphcolor_vertex:Kv,morphnormal_vertex:Jv,morphtarget_pars_vertex:jv,morphtarget_vertex:Qv,normal_fragment_begin:ey,normal_fragment_maps:ty,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:ry,normalmap_pars_fragment:sy,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:cy,iridescence_pars_fragment:ly,opaque_fragment:hy,packing:uy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:yy,shadowmap_vertex:_y,shadowmask_pars_fragment:by,skinbase_vertex:My,skinning_pars_vertex:Ey,skinning_vertex:wy,skinnormal_vertex:Sy,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Ry,tonemapping_pars_fragment:Cy,transmission_fragment:Iy,transmission_pars_fragment:Py,uv_pars_fragment:Ly,uv_pars_vertex:Dy,uv_vertex:Fy,worldpos_vertex:Uy,background_vert:Ny,background_frag:By,backgroundCube_vert:Oy,backgroundCube_frag:ky,cube_vert:Hy,cube_frag:zy,depth_vert:Vy,depth_frag:Gy,distanceRGBA_vert:Wy,distanceRGBA_frag:Xy,equirect_vert:qy,equirect_frag:Yy,linedashed_vert:Zy,linedashed_frag:$y,meshbasic_vert:Ky,meshbasic_frag:Jy,meshlambert_vert:jy,meshlambert_frag:Qy,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:r_,meshphong_frag:s_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:c_,meshtoon_frag:l_,points_vert:h_,points_frag:u_,shadow_vert:f_,shadow_frag:d_,sprite_vert:p_,sprite_frag:m_},ke={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},nr={basic:{uniforms:Un([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Un([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ue(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Un([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Un([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Un([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ue(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Un([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Un([ke.points,ke.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Un([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Un([ke.common,ke.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Un([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Un([ke.sprite,ke.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Un([ke.common,ke.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Un([ke.lights,ke.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};nr.physical={uniforms:Un([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Vh={r:0,b:0,g:0},zs=new un,g_=new Oe;function x_(n,e,t,i,r,s,o){let a=new Ue(0),c=s===!0?0:1,l,h,u=null,p=0,d=null;function x(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?t:e).get(g)),g}function v(y){let g=!1,E=x(y);E===null?f(a,c):E&&E.isColor&&(f(E,1),g=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,g){let E=x(g);E&&(E.isCubeTexture||E.mapping===rc)?(h===void 0&&(h=new We(new ht(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Hs(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),zs.copy(g.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(zs)),h.material.toneMapped=yt.getTransfer(E.colorSpace)!==Et,(u!==E||p!==E.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,p=E.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new We(new Mt(2,2),new bt({name:"BackgroundMaterial",uniforms:Hs(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=yt.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||p!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,p=E.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,g){y.getRGB(Vh,Jf(n)),i.buffers.color.setClear(Vh.r,Vh.g,Vh.b,g,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),c=g,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:v,addToRenderList:m,dispose:_}}function v_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(b,T,R,I,P){let D=!1,O=u(I,R,T);s!==O&&(s=O,l(s.object)),D=d(b,I,R,P),D&&x(b,I,R,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,g(b,T,R,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,T,R){let I=R.wireframe===!0,P=i[b.id];P===void 0&&(P={},i[b.id]=P);let D=P[T.id];D===void 0&&(D={},P[T.id]=D);let O=D[I];return O===void 0&&(O=p(c()),D[I]=O),O}function p(b){let T=[],R=[],I=[];for(let P=0;P<t;P++)T[P]=0,R[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:I,object:b,attributes:{},index:null}}function d(b,T,R,I){let P=s.attributes,D=T.attributes,O=0,V=R.getAttributes();for(let L in V)if(V[L].location>=0){let F=P[L],B=D[L];if(B===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),F===void 0||F.attribute!==B||B&&F.data!==B.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function x(b,T,R,I){let P={},D=T.attributes,O=0,V=R.getAttributes();for(let L in V)if(V[L].location>=0){let F=D[L];F===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));let B={};B.attribute=F,F&&F.data&&(B.data=F.data),P[L]=B,O++}s.attributes=P,s.attributesNum=O,s.index=I}function v(){let b=s.newAttributes;for(let T=0,R=b.length;T<R;T++)b[T]=0}function m(b){f(b,0)}function f(b,T){let R=s.newAttributes,I=s.enabledAttributes,P=s.attributeDivisors;R[b]=1,I[b]===0&&(n.enableVertexAttribArray(b),I[b]=1),P[b]!==T&&(n.vertexAttribDivisor(b,T),P[b]=T)}function _(){let b=s.newAttributes,T=s.enabledAttributes;for(let R=0,I=T.length;R<I;R++)T[R]!==b[R]&&(n.disableVertexAttribArray(R),T[R]=0)}function y(b,T,R,I,P,D,O){O===!0?n.vertexAttribIPointer(b,T,R,P,D):n.vertexAttribPointer(b,T,R,I,P,D)}function g(b,T,R,I){v();let P=I.attributes,D=R.getAttributes(),O=T.defaultAttributeValues;for(let V in D){let L=D[V];if(L.location>=0){let z=P[V];if(z===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){let F=z.normalized,B=z.itemSize,$=e.get(z);if($===void 0)continue;let X=$.buffer,re=$.type,le=$.bytesPerElement,K=re===n.INT||re===n.UNSIGNED_INT||z.gpuType===sh;if(z.isInterleavedBufferAttribute){let q=z.data,pe=q.stride,ge=z.offset;if(q.isInstancedInterleavedBuffer){for(let xe=0;xe<L.locationSize;xe++)f(L.location+xe,q.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let xe=0;xe<L.locationSize;xe++)m(L.location+xe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let xe=0;xe<L.locationSize;xe++)y(L.location+xe,B/L.locationSize,re,F,pe*le,(ge+B/L.locationSize*xe)*le,K)}else{if(z.isInstancedBufferAttribute){for(let q=0;q<L.locationSize;q++)f(L.location+q,z.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let q=0;q<L.locationSize;q++)m(L.location+q);n.bindBuffer(n.ARRAY_BUFFER,X);for(let q=0;q<L.locationSize;q++)y(L.location+q,B/L.locationSize,re,F,B*le,B/L.locationSize*q*le,K)}}else if(O!==void 0){let F=O[V];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(L.location,F);break;case 3:n.vertexAttrib3fv(L.location,F);break;case 4:n.vertexAttrib4fv(L.location,F);break;default:n.vertexAttrib1fv(L.location,F)}}}}_()}function E(){A();for(let b in i){let T=i[b];for(let R in T){let I=T[R];for(let P in I)h(I[P].object),delete I[P];delete T[R]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;let T=i[b.id];for(let R in T){let I=T[R];for(let P in I)h(I[P].object),delete I[P];delete T[R]}delete i[b.id]}function S(b){for(let T in i){let R=i[T];if(R[b.id]===void 0)continue;let I=R[b.id];for(let P in I)h(I[P].object),delete I[P];delete R[b.id]}}function A(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function y_(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,i,1)}function c(l,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*p[v];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function __(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==jn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==mi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==fi&&!A)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:E,maxSamples:M}}function b_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Mi,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||r;return r=p,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!r||x===null||x.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,y=_*4,g=f.clippingState||null;c.value=g,g=h(x,p,y,d);for(let E=0;E!==y;++E)g[E]=t[E];f.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,d,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let f=d+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,g=d;y!==v;++y,g+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function M_(n){let e=new WeakMap;function t(o,a){return a===nh?o.mapping=Ns:a===ih&&(o.mapping=Bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===nh||a===ih)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Sl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ho=4,H0=[.125,.215,.35,.446,.526,.582],Ws=20,nd=new Ds,z0=new Ue,id=null,rd=0,sd=0,od=!1,Gs=(1+Math.sqrt(5))/2,ko=1/Gs,V0=[new H(-Gs,ko,0),new H(Gs,ko,0),new H(-ko,0,Gs),new H(ko,0,Gs),new H(0,Gs,-ko),new H(0,Gs,ko),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],E_=new H,Vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=E_}=s;id=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(id,rd,sd),this._renderer.xr.enabled=od,e.scissorTest=!1,Gh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),id=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:tr,format:jn,colorSpace:Ss,depthBuffer:!1},r=G0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w_(s)),this._blurMaterial=S_(s,e,t)}return r}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,nd)}_sceneToCubeUV(e,t,i,r,s){let c=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(z0),u.toneMapping=wr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new dn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new We(new ht,v),f=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,f=!0):(v.color.copy(z0),f=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):g===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let E=this._cubeSize;Gh(r,g*E,y>2?E:0,E,E),u.setRenderTarget(r),f&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ns||e.mapping===Bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Gh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,nd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=V0[(r-s-1)%V0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new We(this._lodPlanes[r],l),p=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ws-1),v=s/x,m=isFinite(s)?1+Math.floor(h*v):Ws;m>Ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let f=[],_=0;for(let S=0;S<Ws;++S){let A=S/v,w=Math.exp(-A*A/2);f.push(w),S===0?_+=w:S<m&&(_+=2*w)}for(let S=0;S<f.length;S++)f[S]=f[S]/_;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=x,p.mipInt.value=y-i;let g=this._sizeLods[r],E=3*g*(r>y-Ho?r-y+Ho:0),M=4*(this._cubeSize-g);Gh(t,E,M,3*g,2*g),c.setRenderTarget(t),c.render(u,nd)}};function w_(n){let e=[],t=[],i=[],r=n,s=n-Ho+1+H0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ho?c=H0[o-n+Ho-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,v=3,m=2,f=1,_=new Float32Array(v*x*d),y=new Float32Array(m*x*d),g=new Float32Array(f*x*d);for(let M=0;M<d;M++){let S=M%3*2/3-1,A=M>2?0:-1,w=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];_.set(w,v*x*M),y.set(p,m*x*M);let b=[M,M,M,M,M,M];g.set(b,f*x*M)}let E=new je;E.setAttribute("position",new tt(_,v)),E.setAttribute("uv",new tt(y,m)),E.setAttribute("faceIndex",new tt(g,f)),e.push(E),r>Ho&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function G0(n,e,t){let i=new rn(n,e,t);return i.texture.mapping=rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function S_(n,e,t){let i=new Float32Array(Ws),r=new H(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function W0(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gd(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function X0(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function gd(){return`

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
	`}function T_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===nh||c===ih,h=c===Ns||c===Bs;if(l||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Vo(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Vo(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function A_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ro("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function R_(n,e,t,i){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)e.update(p[d],n.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,x=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,g=_.length;y<g;y+=3){let E=_[y+0],M=_[y+1],S=_[y+2];p.push(E,M,M,S,S,E)}}else if(x!==void 0){let _=x.array;v=x.version;for(let y=0,g=_.length/3-1;y<g;y+=3){let E=y+0,M=y+1,S=y+2;p.push(E,M,M,S,S,E)}}else return;let m=new(Kf(p)?Va:za)(p,1);m.version=v;let f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){let p=s.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function C_(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,s,p*o),t.update(d,i,1)}function l(p,d,x){x!==0&&(n.drawElementsInstanced(i,d,s,p*o,x),t.update(d,i,x))}function h(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,x);let m=0;for(let f=0;f<x;f++)m+=d[f];t.update(m,i,1)}function u(p,d,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,d[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,p,0,v,0,x);let f=0;for(let _=0;_<x;_++)f+=d[_]*v[_];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function P_(n,e,t){let i=new WeakMap,r=new ot;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let g=a.attributes.position.count*y,E=1;g>e.maxTextureSize&&(E=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*E*4*u),S=new Ba(M,g,E,u);S.type=fi,S.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let T=m[b],R=f[b],I=_[b],P=g*E*4*b;for(let D=0;D<T.count;D++){let O=D*A;d===!0&&(r.fromBufferAttribute(T,D),M[P+O+0]=r.x,M[P+O+1]=r.y,M[P+O+2]=r.z,M[P+O+3]=0),x===!0&&(r.fromBufferAttribute(R,D),M[P+O+4]=r.x,M[P+O+5]=r.y,M[P+O+6]=r.z,M[P+O+7]=0),v===!0&&(r.fromBufferAttribute(I,D),M[P+O+8]=r.x,M[P+O+9]=r.y,M[P+O+10]=r.z,M[P+O+11]=I.itemSize===4?r.w:1)}}p={count:u,texture:S,size:new be(g,E)},i.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function L_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var hm=new Hn,q0=new Xa(1,1),um=new Ba,fm=new Oa,dm=new Ga,Y0=[],Z0=[],$0=new Float32Array(16),K0=new Float32Array(9),J0=new Float32Array(4);function Go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Y0[r];if(s===void 0&&(s=new Float32Array(r),Y0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qh(n,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function D_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function B_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;J0.set(i),n.uniformMatrix2fv(this.addr,!1,J0),on(t,i)}}function O_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;K0.set(i),n.uniformMatrix3fv(this.addr,!1,K0),on(t,i)}}function k_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;$0.set(i),n.uniformMatrix4fv(this.addr,!1,$0),on(t,i)}}function H_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function W_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Z_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(q0.compareFunction=Yf,s=q0):s=hm,t.setTexture2D(e||s,r)}function $_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fm,r)}function K_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||dm,r)}function J_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||um,r)}function j_(n){switch(n){case 5126:return D_;case 35664:return F_;case 35665:return U_;case 35666:return N_;case 35674:return B_;case 35675:return O_;case 35676:return k_;case 5124:case 35670:return H_;case 35667:case 35671:return z_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return J_}}function Q_(n,e){n.uniform1fv(this.addr,e)}function eb(n,e){let t=Go(e,this.size,2);n.uniform2fv(this.addr,t)}function tb(n,e){let t=Go(e,this.size,3);n.uniform3fv(this.addr,t)}function nb(n,e){let t=Go(e,this.size,4);n.uniform4fv(this.addr,t)}function ib(n,e){let t=Go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rb(n,e){let t=Go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sb(n,e){let t=Go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ob(n,e){n.uniform1iv(this.addr,e)}function ab(n,e){n.uniform2iv(this.addr,e)}function cb(n,e){n.uniform3iv(this.addr,e)}function lb(n,e){n.uniform4iv(this.addr,e)}function hb(n,e){n.uniform1uiv(this.addr,e)}function ub(n,e){n.uniform2uiv(this.addr,e)}function fb(n,e){n.uniform3uiv(this.addr,e)}function db(n,e){n.uniform4uiv(this.addr,e)}function pb(n,e,t){let i=this.cache,r=e.length,s=qh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||hm,s[o])}function mb(n,e,t){let i=this.cache,r=e.length,s=qh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fm,s[o])}function gb(n,e,t){let i=this.cache,r=e.length,s=qh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||dm,s[o])}function xb(n,e,t){let i=this.cache,r=e.length,s=qh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||um,s[o])}function vb(n){switch(n){case 5126:return Q_;case 35664:return eb;case 35665:return tb;case 35666:return nb;case 35674:return ib;case 35675:return rb;case 35676:return sb;case 5124:case 35670:return ob;case 35667:case 35671:return ab;case 35668:case 35672:return cb;case 35669:case 35673:return lb;case 5125:return hb;case 36294:return ub;case 36295:return fb;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return xb}}var cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ad=/(\w+)(\])?(\[|\.)?/g;function j0(n,e){n.seq.push(e),n.map[e.id]=e}function yb(n,e,t){let i=n.name,r=i.length;for(ad.lastIndex=0;;){let s=ad.exec(i),o=ad.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){j0(t,l===void 0?new cd(a,n,e):new ld(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new hd(a),j0(t,u)),t=u}}}var zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);yb(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Q0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _b=37297,bb=0;function Mb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var em=new at;function Eb(n){yt._getMatrix(em,yt.workingColorSpace,n);let e=`mat3( ${em.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Fa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Mb(n.getShaderSource(e),a)}else return s}function wb(n,e){let t=Eb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sb(n,e){let t;switch(e){case g0:t="Linear";break;case x0:t="Reinhard";break;case v0:t="Cineon";break;case y0:t="ACESFilmic";break;case th:t="AgX";break;case b0:t="Neutral";break;case _0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wh=new H;function Tb(){yt.getLuminanceCoefficients(Wh);let n=Wh.x.toFixed(4),e=Wh.y.toFixed(4),t=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function Rb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function uc(n){return n!==""}function nm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function im(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(n){return n.replace(Ib,Lb)}var Pb=new Map;function Lb(n,e){let t=rt[e];if(t===void 0){let i=Pb.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ud(t)}var Db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(n){return n.replace(Db,Fb)}function Fb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ub(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function Nb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case Bs:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ob(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eh:e="ENVMAP_BLENDING_MULTIPLY";break;case p0:e="ENVMAP_BLENDING_MIX";break;case m0:e="ENVMAP_BLENDING_ADD";break}return e}function kb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Hb(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ub(t),l=Nb(t),h=Bb(t),u=Ob(t),p=kb(t),d=Ab(t),x=Rb(s),v=r.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(uc).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(uc).join(`
`),f.length>0&&(f+=`
`)):(m=[sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),f=[sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?rt.tonemapping_pars_fragment:"",t.toneMapping!==wr?Sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,wb("linearToOutputTexel",t.outputColorSpace),Tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uc).join(`
`)),o=ud(o),o=nm(o,t),o=im(o,t),a=ud(a),a=nm(a,t),a=im(a,t),o=rm(o),a=rm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+m+o,g=_+f+a,E=Q0(r,r.VERTEX_SHADER,y),M=Q0(r,r.FRAGMENT_SHADER,g);r.attachShader(v,E),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(T){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(E)||"",P=r.getShaderInfoLog(M)||"",D=R.trim(),O=I.trim(),V=P.trim(),L=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,M);else{let F=tm(r,E,"vertex"),B=tm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+F+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||V==="")&&(z=!1);z&&(T.diagnostics={runnable:L,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:f}})}r.deleteShader(E),r.deleteShader(M),A=new zo(r,v),w=Cb(r,v)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,_b)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=M,this}var zb=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dd(e),t.set(e,i)),i}},dd=class{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}};function Vb(n,e,t,i,r,s,o){let a=new Ha,c=new fd,l=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,T,R,I){let P=R.fog,D=I.geometry,O=w.isMeshStandardMaterial?R.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),L=V&&V.mapping===rc?V.image.height:null,z=x[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,B=F!==void 0?F.length:0,$=0;D.morphAttributes.position!==void 0&&($=1),D.morphAttributes.normal!==void 0&&($=2),D.morphAttributes.color!==void 0&&($=3);let X,re,le,K;if(z){let Ze=nr[z];X=Ze.vertexShader,re=Ze.fragmentShader}else X=w.vertexShader,re=w.fragmentShader,c.update(w),le=c.getVertexShaderID(w),K=c.getFragmentShaderID(w);let q=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),ge=I.isInstancedMesh===!0,xe=I.isBatchedMesh===!0,Ie=!!w.map,ze=!!w.matcap,N=!!V,W=!!w.aoMap,Y=!!w.lightMap,Q=!!w.bumpMap,J=!!w.normalMap,se=!!w.displacementMap,oe=!!w.emissiveMap,ce=!!w.metalnessMap,Me=!!w.roughnessMap,Se=w.anisotropy>0,U=w.clearcoat>0,C=w.dispersion>0,G=w.iridescence>0,ee=w.sheen>0,ue=w.transmission>0,Z=Se&&!!w.anisotropyMap,me=U&&!!w.clearcoatMap,fe=U&&!!w.clearcoatNormalMap,ie=U&&!!w.clearcoatRoughnessMap,ne=G&&!!w.iridescenceMap,te=G&&!!w.iridescenceThicknessMap,de=ee&&!!w.sheenColorMap,ye=ee&&!!w.sheenRoughnessMap,Re=!!w.specularMap,Ae=!!w.specularColorMap,Ne=!!w.specularIntensityMap,j=ue&&!!w.transmissionMap,Ee=ue&&!!w.thicknessMap,Ce=!!w.gradientMap,Be=!!w.alphaMap,Te=w.alphaTest>0,we=!!w.alphaHash,Le=!!w.extensions,Fe=wr;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let qe={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:X,fragmentShader:re,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:xe,batchingColor:xe&&I._colorsTexture!==null,instancing:ge,instancingColor:ge&&I.instanceColor!==null,instancingMorph:ge&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ss,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:ze,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:L,aoMap:W,lightMap:Y,bumpMap:Q,normalMap:J,displacementMap:p&&se,emissiveMap:oe,normalMapObjectSpace:J&&w.normalMapType===w0,normalMapTangentSpace:J&&w.normalMapType===Hh,metalnessMap:ce,roughnessMap:Me,anisotropy:Se,anisotropyMap:Z,clearcoat:U,clearcoatMap:me,clearcoatNormalMap:fe,clearcoatRoughnessMap:ie,dispersion:C,iridescence:G,iridescenceMap:ne,iridescenceThicknessMap:te,sheen:ee,sheenColorMap:de,sheenRoughnessMap:ye,specularMap:Re,specularColorMap:Ae,specularIntensityMap:Ne,transmission:ue,transmissionMap:j,thicknessMap:Ee,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===Es&&w.alphaToCoverage===!1,alphaMap:Be,alphaTest:Te,alphaHash:we,combine:w.combine,mapUv:Ie&&v(w.map.channel),aoMapUv:W&&v(w.aoMap.channel),lightMapUv:Y&&v(w.lightMap.channel),bumpMapUv:Q&&v(w.bumpMap.channel),normalMapUv:J&&v(w.normalMap.channel),displacementMapUv:se&&v(w.displacementMap.channel),emissiveMapUv:oe&&v(w.emissiveMap.channel),metalnessMapUv:ce&&v(w.metalnessMap.channel),roughnessMapUv:Me&&v(w.roughnessMap.channel),anisotropyMapUv:Z&&v(w.anisotropyMap.channel),clearcoatMapUv:me&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(w.sheenRoughnessMap.channel),specularMapUv:Re&&v(w.specularMap.channel),specularColorMapUv:Ae&&v(w.specularColorMap.channel),specularIntensityMapUv:Ne&&v(w.specularIntensityMap.channel),transmissionMapUv:j&&v(w.transmissionMap.channel),thicknessMapUv:Ee&&v(w.thicknessMap.channel),alphaMapUv:Be&&v(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(J||Se),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ie||Be),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:$,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&yt.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:oe&&w.emissiveMap.isVideoTexture===!0&&yt.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pn,flipSided:w.side===bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function f(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)b.push(T),b.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function g(w){let b=x[w.type],T;if(b){let R=nr[b];T=zh.clone(R.uniforms)}else T=w.uniforms;return T}function E(w,b){let T;for(let R=0,I=h.length;R<I;R++){let P=h[R];if(P.cacheKey===b){T=P,++T.usedTimes;break}}return T===void 0&&(T=new Hb(n,b,w,s),h.push(T)),T}function M(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:g,acquireProgram:E,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:A}}function Gb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Wb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function om(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function am(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,p,d,x,v,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function a(u,p,d,x,v,m){let f=o(u,p,d,x,v,m);d.transmission>0?i.push(f):d.transparent===!0?r.push(f):t.push(f)}function c(u,p,d,x,v,m){let f=o(u,p,d,x,v,m);d.transmission>0?i.unshift(f):d.transparent===!0?r.unshift(f):t.unshift(f)}function l(u,p){t.length>1&&t.sort(u||Wb),i.length>1&&i.sort(p||om),r.length>1&&r.sort(p||om)}function h(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Xb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new am,n.set(i,[o])):r>=s.length?(o=new am,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ue};break;case"SpotLight":t={position:new H,direction:new H,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Yb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zb=0;function $b(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kb(n){let e=new qb,t=Yb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let r=new H,s=new Oe,o=new Oe;function a(l){let h=0,u=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,x=0,v=0,m=0,f=0,_=0,y=0,g=0,E=0,M=0,S=0;l.sort($b);for(let w=0,b=l.length;w<b;w++){let T=l[w],R=T.color,I=T.intensity,P=T.distance,D=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*I,u+=R.g*I,p+=R.b*I;else if(T.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(T.sh.coefficients[O],I);S++}else if(T.isDirectionalLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,i.directionalShadow[d]=L,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=T.shadow.matrix,_++}i.directional[d]=O,d++}else if(T.isSpotLight){let O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(R).multiplyScalar(I),O.distance=P,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,i.spot[v]=O;let V=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,V.updateMatrices(T),T.castShadow&&M++),i.spotLightMatrix[v]=V.matrix,T.castShadow){let L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=D,g++}v++}else if(T.isRectAreaLight){let O=e.get(T);O.color.copy(R).multiplyScalar(I),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=O,m++}else if(T.isPointLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let V=T.shadow,L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,L.shadowCameraNear=V.camera.near,L.shadowCameraFar=V.camera.far,i.pointShadow[x]=L,i.pointShadowMap[x]=D,i.pointShadowMatrix[x]=T.shadow.matrix,y++}i.point[x]=O,x++}else if(T.isHemisphereLight){let O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(I),O.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[f]=O,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==d||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==g||A.numSpotMaps!==E||A.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+E-M,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,A.directionalLength=d,A.pointLength=x,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=g,A.numSpotMaps=E,A.numLightProbes=S,i.version=Zb++)}function c(l,h){let u=0,p=0,d=0,x=0,v=0,m=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let y=l[f];if(y.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),u++}else if(y.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let g=i.point[p];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let g=i.hemi[v];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function cm(n){let e=new Kb(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Jb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new cm(n),e.set(r,[a])):s>=o.length?(a=new cm(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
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
}`;function e3(n,e,t){let i=new Zr,r=new be,s=new be,o=new ot,a=new Fo({depthPacking:kh}),c=new Ll,l={},h=t.maxTextureSize,u={[yr]:bn,[bn]:yr,[pn]:pn},p=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:jb,fragmentShader:Qb}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new je;x.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let f=this.type;this.render=function(M,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Er),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=f!==er&&this.type===er,P=f===er&&this.type!==er;for(let D=0,O=M.length;D<O;D++){let V=M[D],L=V.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let z=L.getFrameExtents();if(r.multiply(z),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,L.mapSize.y=s.y)),L.map===null||I===!0||P===!0){let B=this.type!==er?{minFilter:Jn,magFilter:Jn}:{};L.map!==null&&L.map.dispose(),L.map=new rn(r.x,r.y,B),L.map.texture.name=V.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let F=L.getViewportCount();for(let B=0;B<F;B++){let $=L.getViewport(B);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),R.viewport(o),L.updateMatrices(V,B),i=L.getFrustum(),g(S,A,L.camera,V,this.type)}L.isPointLightShadow!==!0&&this.type===er&&_(L,A),L.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,T)};function _(M,S){let A=e.update(v);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new rn(r.x,r.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,A,p,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,A,d,v,null)}function y(M,S,A,w){let b=null,T=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)b=T;else if(b=A.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=b.uuid,I=S.uuid,P=l[R];P===void 0&&(P={},l[R]=P);let D=P[I];D===void 0&&(D=b.clone(),P[I]=D,S.addEventListener("dispose",E)),b=D}if(b.visible=S.visible,b.wireframe=S.wireframe,w===er?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=n.properties.get(b);R.light=A}return b}function g(M,S,A,w,b){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===er)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let I=e.update(M),P=M.material;if(Array.isArray(P)){let D=I.groups;for(let O=0,V=D.length;O<V;O++){let L=D[O],z=P[L.materialIndex];if(z&&z.visible){let F=y(M,z,w,b);M.onBeforeShadow(n,M,S,A,I,F,L),n.renderBufferDirect(A,null,I,F,M,L),M.onAfterShadow(n,M,S,A,I,F,L)}}}else if(P.visible){let D=y(M,P,w,b);M.onBeforeShadow(n,M,S,A,I,D,null),n.renderBufferDirect(A,null,I,D,M,null),M.onAfterShadow(n,M,S,A,I,D,null)}}let R=M.children;for(let I=0,P=R.length;I<P;I++)g(R[I],S,A,w,b)}function E(M){M.target.removeEventListener("dispose",E);for(let A in l){let w=l[A],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var t3={[Yl]:Zl,[$l]:jl,[Kl]:Ql,[ws]:Jl,[Zl]:Yl,[jl]:$l,[Ql]:Kl,[Jl]:ws};function n3(n,e){function t(){let j=!1,Ee=new ot,Ce=null,Be=new ot(0,0,0,0);return{setMask:function(Te){Ce!==Te&&!j&&(n.colorMask(Te,Te,Te,Te),Ce=Te)},setLocked:function(Te){j=Te},setClear:function(Te,we,Le,Fe,qe){qe===!0&&(Te*=Fe,we*=Fe,Le*=Fe),Ee.set(Te,we,Le,Fe),Be.equals(Ee)===!1&&(n.clearColor(Te,we,Le,Fe),Be.copy(Ee))},reset:function(){j=!1,Ce=null,Be.set(-1,0,0,0)}}}function i(){let j=!1,Ee=!1,Ce=null,Be=null,Te=null;return{setReversed:function(we){if(Ee!==we){let Le=e.get("EXT_clip_control");we?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Ee=we;let Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return Ee},setTest:function(we){we?q(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(we){Ce!==we&&!j&&(n.depthMask(we),Ce=we)},setFunc:function(we){if(Ee&&(we=t3[we]),Be!==we){switch(we){case Yl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case $l:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case Kl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=we}},setLocked:function(we){j=we},setClear:function(we){Te!==we&&(Ee&&(we=1-we),n.clearDepth(we),Te=we)},reset:function(){j=!1,Ce=null,Be=null,Te=null,Ee=!1}}}function r(){let j=!1,Ee=null,Ce=null,Be=null,Te=null,we=null,Le=null,Fe=null,qe=null;return{setTest:function(Ze){j||(Ze?q(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Ze){Ee!==Ze&&!j&&(n.stencilMask(Ze),Ee=Ze)},setFunc:function(Ze,Rt,Ot){(Ce!==Ze||Be!==Rt||Te!==Ot)&&(n.stencilFunc(Ze,Rt,Ot),Ce=Ze,Be=Rt,Te=Ot)},setOp:function(Ze,Rt,Ot){(we!==Ze||Le!==Rt||Fe!==Ot)&&(n.stencilOp(Ze,Rt,Ot),we=Ze,Le=Rt,Fe=Ot)},setLocked:function(Ze){j=Ze},setClear:function(Ze){qe!==Ze&&(n.clearStencil(Ze),qe=Ze)},reset:function(){j=!1,Ee=null,Ce=null,Be=null,Te=null,we=null,Le=null,Fe=null,qe=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],x=null,v=!1,m=null,f=null,_=null,y=null,g=null,E=null,M=null,S=new Ue(0,0,0),A=0,w=!1,b=null,T=null,R=null,I=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(L)[1]),O=V>=1):L.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),O=V>=2);let z=null,F={},B=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),X=new ot().fromArray(B),re=new ot().fromArray($);function le(j,Ee,Ce,Be){let Te=new Uint8Array(4),we=n.createTexture();n.bindTexture(j,we),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Ce;Le++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Ee+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return we}let K={};K[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(ws),Q(!1),J(Bf),q(n.CULL_FACE),W(Er);function q(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function pe(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function ge(j,Ee){return u[j]!==Ee?(n.bindFramebuffer(j,Ee),u[j]=Ee,j===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ee),j===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function xe(j,Ee){let Ce=d,Be=!1;if(j){Ce=p.get(Ee),Ce===void 0&&(Ce=[],p.set(Ee,Ce));let Te=j.textures;if(Ce.length!==Te.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Le=Te.length;we<Le;we++)Ce[we]=n.COLOR_ATTACHMENT0+we;Ce.length=Te.length,Be=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ce)}function Ie(j){return x!==j?(n.useProgram(j),x=j,!0):!1}let ze={[qr]:n.FUNC_ADD,[Qp]:n.FUNC_SUBTRACT,[e0]:n.FUNC_REVERSE_SUBTRACT};ze[t0]=n.MIN,ze[n0]=n.MAX;let N={[i0]:n.ZERO,[r0]:n.ONE,[Xl]:n.SRC_COLOR,[xl]:n.SRC_ALPHA,[l0]:n.SRC_ALPHA_SATURATE,[ql]:n.DST_COLOR,[o0]:n.DST_ALPHA,[s0]:n.ONE_MINUS_SRC_COLOR,[vl]:n.ONE_MINUS_SRC_ALPHA,[c0]:n.ONE_MINUS_DST_COLOR,[a0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[u0]:n.ONE_MINUS_CONSTANT_COLOR,[f0]:n.CONSTANT_ALPHA,[d0]:n.ONE_MINUS_CONSTANT_ALPHA};function W(j,Ee,Ce,Be,Te,we,Le,Fe,qe,Ze){if(j===Er){v===!0&&(pe(n.BLEND),v=!1);return}if(v===!1&&(q(n.BLEND),v=!0),j!==Wl){if(j!==m||Ze!==w){if((f!==qr||g!==qr)&&(n.blendEquation(n.FUNC_ADD),f=qr,g=qr),Ze)switch(j){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFunc(n.ONE,n.ONE);break;case Of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Of:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,y=null,E=null,M=null,S.set(0,0,0),A=0,m=j,w=Ze}return}Te=Te||Ee,we=we||Ce,Le=Le||Be,(Ee!==f||Te!==g)&&(n.blendEquationSeparate(ze[Ee],ze[Te]),f=Ee,g=Te),(Ce!==_||Be!==y||we!==E||Le!==M)&&(n.blendFuncSeparate(N[Ce],N[Be],N[we],N[Le]),_=Ce,y=Be,E=we,M=Le),(Fe.equals(S)===!1||qe!==A)&&(n.blendColor(Fe.r,Fe.g,Fe.b,qe),S.copy(Fe),A=qe),m=j,w=!1}function Y(j,Ee){j.side===pn?pe(n.CULL_FACE):q(n.CULL_FACE);let Ce=j.side===bn;Ee&&(Ce=!Ce),Q(Ce),j.blending===Es&&j.transparent===!1?W(Er):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);let Be=j.stencilWrite;a.setTest(Be),Be&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),oe(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(j){b!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),b=j)}function J(j){j!==Kp?(q(n.CULL_FACE),j!==T&&(j===Bf?n.cullFace(n.BACK):j===Jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),T=j}function se(j){j!==R&&(O&&n.lineWidth(j),R=j)}function oe(j,Ee,Ce){j?(q(n.POLYGON_OFFSET_FILL),(I!==Ee||P!==Ce)&&(n.polygonOffset(Ee,Ce),I=Ee,P=Ce)):pe(n.POLYGON_OFFSET_FILL)}function ce(j){j?q(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function Me(j){j===void 0&&(j=n.TEXTURE0+D-1),z!==j&&(n.activeTexture(j),z=j)}function Se(j,Ee,Ce){Ce===void 0&&(z===null?Ce=n.TEXTURE0+D-1:Ce=z);let Be=F[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},F[Ce]=Be),(Be.type!==j||Be.texture!==Ee)&&(z!==Ce&&(n.activeTexture(Ce),z=Ce),n.bindTexture(j,Ee||K[j]),Be.type=j,Be.texture=Ee)}function U(){let j=F[z];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ee(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ie(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function te(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(j){X.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),X.copy(j))}function ye(j){re.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),re.copy(j))}function Re(j,Ee){let Ce=l.get(Ee);Ce===void 0&&(Ce=new WeakMap,l.set(Ee,Ce));let Be=Ce.get(j);Be===void 0&&(Be=n.getUniformBlockIndex(Ee,j.name),Ce.set(j,Be))}function Ae(j,Ee){let Be=l.get(Ee).get(j);c.get(Ee)!==Be&&(n.uniformBlockBinding(Ee,Be,j.__bindingPointIndex),c.set(Ee,Be))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,F={},u={},p=new WeakMap,d=[],x=null,v=!1,m=null,f=null,_=null,y=null,g=null,E=null,M=null,S=new Ue(0,0,0),A=0,w=!1,b=null,T=null,R=null,I=null,P=null,X.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:pe,bindFramebuffer:ge,drawBuffers:xe,useProgram:Ie,setBlending:W,setMaterial:Y,setFlipSided:Q,setCullFace:J,setLineWidth:se,setPolygonOffset:oe,setScissorTest:ce,activeTexture:Me,bindTexture:Se,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:G,texImage2D:ne,texImage3D:te,updateUBOMapping:Re,uniformBlockBinding:Ae,texStorage2D:fe,texStorage3D:ie,texSubImage2D:ee,texSubImage3D:ue,compressedTexSubImage2D:Z,compressedTexSubImage3D:me,scissor:de,viewport:ye,reset:Ne}}function i3(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,C){return d?new OffscreenCanvas(U,C):Na("canvas")}function v(U,C,G){let ee=1,ue=Se(U);if((ue.width>G||ue.height>G)&&(ee=G/Math.max(ue.width,ue.height)),ee<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Z=Math.floor(ee*ue.width),me=Math.floor(ee*ue.height);u===void 0&&(u=x(Z,me));let fe=C?x(Z,me):u;return fe.width=Z,fe.height=me,fe.getContext("2d").drawImage(U,0,0,Z,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Z+"x"+me+")."),fe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),U;return U}function m(U){return U.generateMipmaps}function f(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,C,G,ee,ue=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z=C;if(C===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),C===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),C===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),C===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),C===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),C===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),C===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),C===n.RGBA){let me=ue?Fa:yt.getTransfer(ee);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=me===Et?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(U,C){let G;return U?C===null||C===Sr||C===Bo?G=n.DEPTH24_STENCIL8:C===fi?G=n.DEPTH32F_STENCIL8:C===No&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Sr||C===Bo?G=n.DEPTH_COMPONENT24:C===fi?G=n.DEPTH_COMPONENT32F:C===No&&(G=n.DEPTH_COMPONENT16),G}function E(U,C){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Jn&&U.minFilter!==St?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function M(U){let C=U.target;C.removeEventListener("dispose",M),A(C),C.isVideoTexture&&h.delete(C)}function S(U){let C=U.target;C.removeEventListener("dispose",S),b(C)}function A(U){let C=i.get(U);if(C.__webglInit===void 0)return;let G=U.source,ee=p.get(G);if(ee){let ue=ee[C.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(U),Object.keys(ee).length===0&&p.delete(G)}i.remove(U)}function w(U){let C=i.get(U);n.deleteTexture(C.__webglTexture);let G=U.source,ee=p.get(G);delete ee[C.__cacheKey],o.memory.textures--}function b(U){let C=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(C.__webglFramebuffer[ee]))for(let ue=0;ue<C.__webglFramebuffer[ee].length;ue++)n.deleteFramebuffer(C.__webglFramebuffer[ee][ue]);else n.deleteFramebuffer(C.__webglFramebuffer[ee]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let ee=0;ee<C.__webglFramebuffer.length;ee++)n.deleteFramebuffer(C.__webglFramebuffer[ee]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ee=0;ee<C.__webglColorRenderbuffer.length;ee++)C.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ee]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let G=U.textures;for(let ee=0,ue=G.length;ee<ue;ee++){let Z=i.get(G[ee]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[ee])}i.remove(U)}let T=0;function R(){T=0}function I(){let U=T;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),T+=1,U}function P(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function D(U,C){let G=i.get(U);if(U.isVideoTexture&&ce(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let ee=U.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,U,C);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+C)}function O(U,C){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){K(G,U,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+C)}function V(U,C){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){K(G,U,C);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+C)}function L(U,C){let G=i.get(U);if(U.version>0&&G.__version!==U.version){q(G,U,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+C)}let z={[Kt]:n.REPEAT,[Xr]:n.CLAMP_TO_EDGE,[yl]:n.MIRRORED_REPEAT},F={[Jn]:n.NEAREST,[M0]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[rh]:n.LINEAR_MIPMAP_NEAREST,[Dt]:n.LINEAR_MIPMAP_LINEAR},B={[S0]:n.NEVER,[P0]:n.ALWAYS,[T0]:n.LESS,[Yf]:n.LEQUAL,[A0]:n.EQUAL,[I0]:n.GEQUAL,[R0]:n.GREATER,[C0]:n.NOTEQUAL};function $(U,C){if(C.type===fi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===St||C.magFilter===rh||C.magFilter===sc||C.magFilter===Dt||C.minFilter===St||C.minFilter===rh||C.minFilter===sc||C.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,z[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,z[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,z[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,F[C.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,F[C.minFilter]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,B[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Jn||C.minFilter!==sc&&C.minFilter!==Dt||C.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function X(U,C){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",M));let ee=C.source,ue=p.get(ee);ue===void 0&&(ue={},p.set(ee,ue));let Z=P(C);if(Z!==U.__cacheKey){ue[Z]===void 0&&(ue[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ue[Z].usedTimes++;let me=ue[U.__cacheKey];me!==void 0&&(ue[U.__cacheKey].usedTimes--,me.usedTimes===0&&w(C)),U.__cacheKey=Z,U.__webglTexture=ue[Z].texture}return G}function re(U,C,G){return Math.floor(Math.floor(U/G)/C)}function le(U,C,G,ee){let Z=U.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,G,ee,C.data);else{Z.sort((te,de)=>te.start-de.start);let me=0;for(let te=1;te<Z.length;te++){let de=Z[me],ye=Z[te],Re=de.start+de.count,Ae=re(ye.start,C.width,4),Ne=re(de.start,C.width,4);ye.start<=Re+1&&Ae===Ne&&re(ye.start+ye.count-1,C.width,4)===Ae?de.count=Math.max(de.count,ye.start+ye.count-de.start):(++me,Z[me]=ye)}Z.length=me+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),ie=n.getParameter(n.UNPACK_SKIP_PIXELS),ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let te=0,de=Z.length;te<de;te++){let ye=Z[te],Re=Math.floor(ye.start/4),Ae=Math.ceil(ye.count/4),Ne=Re%C.width,j=Math.floor(Re/C.width),Ee=Ae,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,Ne,j,Ee,Ce,G,ee,C.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function K(U,C,G){let ee=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ee=n.TEXTURE_3D);let ue=X(U,C),Z=C.source;t.bindTexture(ee,U.__webglTexture,n.TEXTURE0+G);let me=i.get(Z);if(Z.version!==me.__version||ue===!0){t.activeTexture(n.TEXTURE0+G);let fe=yt.getPrimaries(yt.workingColorSpace),ie=C.colorSpace===Tr?null:yt.getPrimaries(C.colorSpace),ne=C.colorSpace===Tr||fe===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=v(C.image,!1,r.maxTextureSize);te=Me(C,te);let de=s.convert(C.format,C.colorSpace),ye=s.convert(C.type),Re=y(C.internalFormat,de,ye,C.colorSpace,C.isVideoTexture);$(ee,C);let Ae,Ne=C.mipmaps,j=C.isVideoTexture!==!0,Ee=me.__version===void 0||ue===!0,Ce=Z.dataReady,Be=E(C,te);if(C.isDepthTexture)Re=g(C.format===Oo,C.type),Ee&&(j?t.texStorage2D(n.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,ye,null));else if(C.isDataTexture)if(Ne.length>0){j&&Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ye,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,ye,Ae.data);C.generateMipmaps=!1}else j?(Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height),Ce&&le(C,te,de,ye)):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,ye,te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){j&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,Ne[0].width,Ne[0].height,te.depth);for(let Te=0,we=Ne.length;Te<we;Te++)if(Ae=Ne[Te],C.format!==jn)if(de!==null)if(j){if(Ce)if(C.layerUpdates.size>0){let Le=td(Ae.width,Ae.height,C.format,C.type);for(let Fe of C.layerUpdates){let qe=Ae.data.subarray(Fe*Le/Ae.data.BYTES_PER_ELEMENT,(Fe+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Fe,Ae.width,Ae.height,1,de,qe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,ye,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,de,ye,Ae.data)}else{j&&Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],C.format!==jn?de!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ye,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,ye,Ae.data)}else if(C.isDataArrayTexture)if(j){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,te.width,te.height,te.depth),Ce)if(C.layerUpdates.size>0){let Te=td(te.width,te.height,C.format,C.type);for(let we of C.layerUpdates){let Le=te.data.subarray(we*Te/te.data.BYTES_PER_ELEMENT,(we+1)*Te/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,te.width,te.height,1,de,ye,Le)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,ye,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,de,ye,te.data);else if(C.isData3DTexture)j?(Ee&&t.texStorage3D(n.TEXTURE_3D,Be,Re,te.width,te.height,te.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,ye,te.data)):t.texImage3D(n.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,de,ye,te.data);else if(C.isFramebufferTexture){if(Ee)if(j)t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height);else{let Te=te.width,we=te.height;for(let Le=0;Le<Be;Le++)t.texImage2D(n.TEXTURE_2D,Le,Re,Te,we,0,de,ye,null),Te>>=1,we>>=1}}else if(Ne.length>0){if(j&&Ee){let Te=Se(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,de,ye,Ae):t.texImage2D(n.TEXTURE_2D,Te,Re,de,ye,Ae);C.generateMipmaps=!1}else if(j){if(Ee){let Te=Se(te);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,ye,te)}else t.texImage2D(n.TEXTURE_2D,0,Re,de,ye,te);m(C)&&f(ee),me.__version=Z.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function q(U,C,G){if(C.image.length!==6)return;let ee=X(U,C),ue=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+G);let Z=i.get(ue);if(ue.version!==Z.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let me=yt.getPrimaries(yt.workingColorSpace),fe=C.colorSpace===Tr?null:yt.getPrimaries(C.colorSpace),ie=C.colorSpace===Tr||me===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ne=C.isCompressedTexture||C.image[0].isCompressedTexture,te=C.image[0]&&C.image[0].isDataTexture,de=[];for(let we=0;we<6;we++)!ne&&!te?de[we]=v(C.image[we],!0,r.maxCubemapSize):de[we]=te?C.image[we].image:C.image[we],de[we]=Me(C,de[we]);let ye=de[0],Re=s.convert(C.format,C.colorSpace),Ae=s.convert(C.type),Ne=y(C.internalFormat,Re,Ae,C.colorSpace),j=C.isVideoTexture!==!0,Ee=Z.__version===void 0||ee===!0,Ce=ue.dataReady,Be=E(C,ye);$(n.TEXTURE_CUBE_MAP,C);let Te;if(ne){j&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,ye.width,ye.height);for(let we=0;we<6;we++){Te=de[we].mipmaps;for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];C.format!==jn?Re!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,0,0,Fe.width,Fe.height,Re,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,Ne,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,0,0,Fe.width,Fe.height,Re,Ae,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,Ne,Fe.width,Fe.height,0,Re,Ae,Fe.data)}}}else{if(Te=C.mipmaps,j&&Ee){Te.length>0&&Be++;let we=Se(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,we.width,we.height)}for(let we=0;we<6;we++)if(te){j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de[we].width,de[we].height,Re,Ae,de[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,de[we].width,de[we].height,0,Re,Ae,de[we].data);for(let Le=0;Le<Te.length;Le++){let qe=Te[Le].image[we].image;j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,0,0,qe.width,qe.height,Re,Ae,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,Ne,qe.width,qe.height,0,Re,Ae,qe.data)}}else{j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Re,Ae,de[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,Re,Ae,de[we]);for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,0,0,Re,Ae,Fe.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,Ne,Re,Ae,Fe.image[we])}}}m(C)&&f(n.TEXTURE_CUBE_MAP),Z.__version=ue.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function pe(U,C,G,ee,ue,Z){let me=s.convert(G.format,G.colorSpace),fe=s.convert(G.type),ie=y(G.internalFormat,me,fe,G.colorSpace),ne=i.get(C),te=i.get(G);if(te.__renderTarget=C,!ne.__hasExternalTextures){let de=Math.max(1,C.width>>Z),ye=Math.max(1,C.height>>Z);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Z,ie,de,ye,C.depth,0,me,fe,null):t.texImage2D(ue,Z,ie,de,ye,0,me,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),oe(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ue,te.__webglTexture,0,se(C)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ue,te.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(U,C,G){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){let ee=C.depthTexture,ue=ee&&ee.isDepthTexture?ee.type:null,Z=g(C.stencilBuffer,ue),me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=se(C);oe(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,C.width,C.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Z,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,U)}else{let ee=C.textures;for(let ue=0;ue<ee.length;ue++){let Z=ee[ue],me=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),ie=y(Z.internalFormat,me,fe,Z.colorSpace),ne=se(C);G&&oe(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ie,C.width,C.height):oe(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,ie,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ie,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(C.depthTexture);ee.__renderTarget=C,(!ee.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let ue=ee.__webglTexture,Z=se(C);if(C.depthTexture.format===To)oe(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(C.depthTexture.format===Oo)oe(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ie(U){let C=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let ee=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ee){let ue=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ee.removeEventListener("dispose",ue)};ee.addEventListener("dispose",ue),C.__depthDisposeCallback=ue}C.__boundDepthTexture=ee}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ee=U.texture.mipmaps;ee&&ee.length>0?xe(C.__webglFramebuffer[0],U):xe(C.__webglFramebuffer,U)}else if(G){C.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ee]),C.__webglDepthbuffer[ee]===void 0)C.__webglDepthbuffer[ee]=n.createRenderbuffer(),ge(C.__webglDepthbuffer[ee],U,!1);else{let ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Z)}}else{let ee=U.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ge(C.__webglDepthbuffer,U,!1);else{let ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(U,C,G){let ee=i.get(U);C!==void 0&&pe(ee.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ie(U)}function N(U){let C=U.texture,G=i.get(U),ee=i.get(C);U.addEventListener("dispose",S);let ue=U.textures,Z=U.isWebGLCubeRenderTarget===!0,me=ue.length>1;if(me||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=C.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let ie=0;ie<C.mipmaps.length;ie++)G.__webglFramebuffer[fe][ie]=n.createFramebuffer()}else G.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<C.mipmaps.length;fe++)G.__webglFramebuffer[fe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(me)for(let fe=0,ie=ue.length;fe<ie;fe++){let ne=i.get(ue[fe]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&oe(U)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){let ie=ue[fe];G.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let ne=s.convert(ie.format,ie.colorSpace),te=s.convert(ie.type),de=y(ie.internalFormat,ne,te,ie.colorSpace,U.isXRRenderTarget===!0),ye=se(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,de,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),$(n.TEXTURE_CUBE_MAP,C);for(let fe=0;fe<6;fe++)if(C.mipmaps&&C.mipmaps.length>0)for(let ie=0;ie<C.mipmaps.length;ie++)pe(G.__webglFramebuffer[fe][ie],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ie);else pe(G.__webglFramebuffer[fe],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(C)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let fe=0,ie=ue.length;fe<ie;fe++){let ne=ue[fe],te=i.get(ne),de=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),$(de,ne),pe(G.__webglFramebuffer,U,ne,n.COLOR_ATTACHMENT0+fe,de,0),m(ne)&&f(de)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),$(fe,C),C.mipmaps&&C.mipmaps.length>0)for(let ie=0;ie<C.mipmaps.length;ie++)pe(G.__webglFramebuffer[ie],U,C,n.COLOR_ATTACHMENT0,fe,ie);else pe(G.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,fe,0);m(C)&&f(fe),t.unbindTexture()}U.depthBuffer&&Ie(U)}function W(U){let C=U.textures;for(let G=0,ee=C.length;G<ee;G++){let ue=C[G];if(m(ue)){let Z=_(U),me=i.get(ue).__webglTexture;t.bindTexture(Z,me),f(Z),t.unbindTexture()}}}let Y=[],Q=[];function J(U){if(U.samples>0){if(oe(U)===!1){let C=U.textures,G=U.width,ee=U.height,ue=n.COLOR_BUFFER_BIT,Z=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(U),fe=C.length>1;if(fe)for(let ne=0;ne<C.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let ie=U.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ne=0;ne<C.length;ne++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[ne]);let te=i.get(C[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,ue,n.NEAREST),c===!0&&(Y.length=0,Q.length=0,Y.push(n.COLOR_ATTACHMENT0+ne),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Y.push(Z),Q.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ne=0;ne<C.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,me.__webglColorRenderbuffer[ne]);let te=i.get(C[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function se(U){return Math.min(r.maxSamples,U.samples)}function oe(U){let C=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ce(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Me(U,C){let G=U.colorSpace,ee=U.format,ue=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Ss&&G!==Tr&&(yt.getTransfer(G)===Et?(ee!==jn||ue!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),C}function Se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=L,this.rebindTextures=ze,this.setupRenderTarget=N,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=oe}function r3(n,e){function t(i,r=Tr){let s,o=yt.getTransfer(r);if(i===mi)return n.UNSIGNED_BYTE;if(i===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zf)return n.BYTE;if(i===Vf)return n.SHORT;if(i===No)return n.UNSIGNED_SHORT;if(i===sh)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===tr)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===qf)return n.RGB;if(i===jn)return n.RGBA;if(i===To)return n.DEPTH_COMPONENT;if(i===Oo)return n.DEPTH_STENCIL;if(i===ch)return n.RED;if(i===oc)return n.RED_INTEGER;if(i===Jr)return n.RG;if(i===lh)return n.RG_INTEGER;if(i===hh)return n.RGBA_INTEGER;if(i===ac||i===cc||i===lc||i===hc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===fh||i===dh||i===ph)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===uh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===xh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===mh||i===gh)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vh||i===yh||i===_h||i===bh||i===Mh||i===Eh||i===wh||i===Sh||i===Th||i===Ah||i===Rh||i===Ch||i===Ih||i===Ph)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ah)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ih)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lh||i===Dh||i===Fh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Lh)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uh||i===Nh||i===Bh||i===Oh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Uh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o3=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:s3,fragmentShader:o3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends _r{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,x=null,v=typeof XRWebGLBinding<"u",m=new pd,f={},_=t.getContextAttributes(),y=null,g=null,E=[],M=[],S=new be,A=null,w=new Zt;w.viewport=new ot;let b=new Zt;b.viewport=new ot;let T=[w,b],R=new Gl,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let q=E[K];return q===void 0&&(q=new Io,E[K]=q),q.getTargetRaySpace()},this.getControllerGrip=function(K){let q=E[K];return q===void 0&&(q=new Io,E[K]=q),q.getGripSpace()},this.getHand=function(K){let q=E[K];return q===void 0&&(q=new Io,E[K]=q),q.getHandSpace()};function D(K){let q=M.indexOf(K.inputSource);if(q===-1)return;let pe=E[q];pe!==void 0&&(pe.update(K.inputSource,K.frame,l||o),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",V);for(let K=0;K<E.length;K++){let q=M[K];q!==null&&(M[K]=null,E[K].disconnect(q))}I=null,P=null,m.reset();for(let K in f)delete f[K];e.setRenderTarget(y),d=null,p=null,u=null,r=null,g=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",O),r.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ge=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?Oo:To,ge=_.stencil?Bo:Sr);let Ie={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Ie),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new rn(p.textureWidth,p.textureHeight,{format:jn,type:mi,depthTexture:new Xa(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new rn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(K){for(let q=0;q<K.removed.length;q++){let pe=K.removed[q],ge=M.indexOf(pe);ge>=0&&(M[ge]=null,E[ge].disconnect(pe))}for(let q=0;q<K.added.length;q++){let pe=K.added[q],ge=M.indexOf(pe);if(ge===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=M.length){M.push(pe),ge=Ie;break}else if(M[Ie]===null){M[Ie]=pe,ge=Ie;break}if(ge===-1)break}let xe=E[ge];xe&&xe.connect(pe)}}let L=new H,z=new H;function F(K,q,pe){L.setFromMatrixPosition(q.matrixWorld),z.setFromMatrixPosition(pe.matrixWorld);let ge=L.distanceTo(z),xe=q.projectionMatrix.elements,Ie=pe.projectionMatrix.elements,ze=xe[14]/(xe[10]-1),N=xe[14]/(xe[10]+1),W=(xe[9]+1)/xe[5],Y=(xe[9]-1)/xe[5],Q=(xe[8]-1)/xe[0],J=(Ie[8]+1)/Ie[0],se=ze*Q,oe=ze*J,ce=ge/(-Q+J),Me=ce*-Q;if(q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Me),K.translateZ(ce),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),xe[10]===-1)K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Se=ze+ce,U=N+ce,C=se-Me,G=oe+(ge-Me),ee=W*N/U*Se,ue=Y*N/U*Se;K.projectionMatrix.makePerspective(C,G,ee,ue,Se,U),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function B(K,q){q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let q=K.near,pe=K.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),R.near=b.near=w.near=q,R.far=b.far=w.far=pe,(I!==R.near||P!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,P=R.far),R.layers.mask=K.layers.mask|6,w.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;let ge=K.parent,xe=R.cameras;B(R,ge);for(let Ie=0;Ie<xe.length;Ie++)B(xe[Ie],ge);xe.length===2?F(R,w,b):R.projectionMatrix.copy(w.projectionMatrix),$(K,R,ge)};function $(K,q,pe){pe===null?K.matrix.copy(q.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(q.projectionMatrix),K.projectionMatrixInverse.copy(q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ao*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(K){return f[K]};let X=null;function re(K,q){if(h=q.getViewerPose(l||o),x=q,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let ge=!1;pe.length!==R.cameras.length&&(R.cameras.length=0,ge=!0);for(let N=0;N<pe.length;N++){let W=pe[N],Y=null;if(d!==null)Y=d.getViewport(W);else{let J=u.getViewSubImage(p,W);Y=J.viewport,N===0&&(e.setRenderTargetTextures(g,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(g))}let Q=T[N];Q===void 0&&(Q=new Zt,Q.layers.enable(N),Q.viewport=new ot,T[N]=Q),Q.matrix.fromArray(W.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(W.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Y.x,Y.y,Y.width,Y.height),N===0&&(R.matrix.copy(Q.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ge===!0&&R.cameras.push(Q)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let N=u.getDepthInformation(pe[0]);N&&N.isValid&&N.texture&&m.init(N,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<pe.length;N++){let W=pe[N].camera;if(W){let Y=f[W];Y||(Y=new qa,f[W]=Y);let Q=u.getCameraImage(W);Y.sourceTexture=Q}}}}for(let pe=0;pe<E.length;pe++){let ge=M[pe],xe=E[pe];ge!==null&&xe!==void 0&&xe.update(ge,q,l||o)}X&&X(K,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let le=new lm;le.setAnimationLoop(re),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}},Vs=new un,a3=new Oe;function c3(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Jf(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,_,y,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,g)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,_,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===bn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===bn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,g=_.envMapRotation;y&&(m.envMap.value=y,Vs.copy(g),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(a3.makeRotationFromEuler(Vs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function l3(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let g=y.program;i.uniformBlockBinding(_,g)}function l(_,y){let g=r[_.id];g===void 0&&(x(_),g=h(_),r[_.id]=g,_.addEventListener("dispose",m));let E=y.program;i.updateUBOMapping(_,E);let M=e.render.frame;s[_.id]!==M&&(p(_),s[_.id]=M)}function h(_){let y=u();_.__bindingPointIndex=y;let g=n.createBuffer(),E=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,g),g}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let y=r[_.id],g=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,S=g.length;M<S;M++){let A=Array.isArray(g[M])?g[M]:[g[M]];for(let w=0,b=A.length;w<b;w++){let T=A[w];if(d(T,M,w,E)===!0){let R=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],P=0;for(let D=0;D<I.length;D++){let O=I[D],V=v(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+P,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,g,E){let M=_.value,S=y+"_"+g;if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:E[S]=M.clone(),!0;{let A=E[S];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[S]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function x(_){let y=_.uniforms,g=0,E=16;for(let S=0,A=y.length;S<A;S++){let w=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,T=w.length;b<T;b++){let R=w[b],I=Array.isArray(R.value)?R.value:[R.value];for(let P=0,D=I.length;P<D;P++){let O=I[P],V=v(O),L=g%E,z=L%V.boundary,F=L+z;g+=z,F!==0&&E-F<V.storage&&(g+=E-F),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=g,g+=V.storage}}}let M=g%E;return M>0&&(g+=E-M),_.__size=g,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Xh=class{constructor(e={}){let{canvas:t=L0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,E=!1;this._outputColorSpace=zt;let M=0,S=0,A=null,w=-1,b=null,T=new ot,R=new ot,I=null,P=new Ue(0),D=0,O=t.width,V=t.height,L=1,z=null,F=null,B=new ot(0,0,O,V),$=new ot(0,0,O,V),X=!1,re=new Zr,le=!1,K=!1,q=new Oe,pe=new H,ge=new ot,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ze(){return A===null?L:1}let N=i;function W(k,ae){return t.getContext(k,ae)}try{let k={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){let ae="webgl2";if(N=W(ae,k),N===null)throw W(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let Y,Q,J,se,oe,ce,Me,Se,U,C,G,ee,ue,Z,me,fe,ie,ne,te,de,ye,Re,Ae,Ne;function j(){Y=new A_(N),Y.init(),Re=new r3(N,Y),Q=new __(N,Y,e,Re),J=new n3(N,Y),Q.reversedDepthBuffer&&p&&J.buffers.depth.setReversed(!0),se=new I_(N),oe=new Gb,ce=new i3(N,Y,J,oe,Q,Re,se),Me=new M_(g),Se=new T_(g),U=new Nx(N),Ae=new v_(N,U),C=new R_(N,U,se,Ae),G=new L_(N,C,U,se),te=new P_(N,Q,ce),fe=new b_(oe),ee=new Vb(g,Me,Se,Y,Q,Ae,fe),ue=new c3(g,oe),Z=new Xb,me=new Jb(Y),ne=new x_(g,Me,Se,J,G,d,c),ie=new e3(g,G,Q),Ne=new l3(N,se,Q,J),de=new y_(N,Y,se),ye=new C_(N,Y,se),se.programs=ee.programs,g.capabilities=Q,g.extensions=Y,g.properties=oe,g.renderLists=Z,g.shadowMap=ie,g.state=J,g.info=se}j();let Ee=new md(g,N);this.xr=Ee,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let k=Y.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Y.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(k){k!==void 0&&(L=k,this.setSize(O,V,!1))},this.getSize=function(k){return k.set(O,V)},this.setSize=function(k,ae,ve=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=k,V=ae,t.width=Math.floor(k*L),t.height=Math.floor(ae*L),ve===!0&&(t.style.width=k+"px",t.style.height=ae+"px"),this.setViewport(0,0,k,ae)},this.getDrawingBufferSize=function(k){return k.set(O*L,V*L).floor()},this.setDrawingBufferSize=function(k,ae,ve){O=k,V=ae,L=ve,t.width=Math.floor(k*ve),t.height=Math.floor(ae*ve),this.setViewport(0,0,k,ae)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(B)},this.setViewport=function(k,ae,ve,_e){k.isVector4?B.set(k.x,k.y,k.z,k.w):B.set(k,ae,ve,_e),J.viewport(T.copy(B).multiplyScalar(L).round())},this.getScissor=function(k){return k.copy($)},this.setScissor=function(k,ae,ve,_e){k.isVector4?$.set(k.x,k.y,k.z,k.w):$.set(k,ae,ve,_e),J.scissor(R.copy($).multiplyScalar(L).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(k){J.setScissorTest(X=k)},this.setOpaqueSort=function(k){z=k},this.setTransparentSort=function(k){F=k},this.getClearColor=function(k){return k.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(k=!0,ae=!0,ve=!0){let _e=0;if(k){let he=!1;if(A!==null){let De=A.texture.format;he=De===hh||De===lh||De===oc}if(he){let De=A.texture.type,He=De===mi||De===Sr||De===No||De===Bo||De===oh||De===ah,Xe=ne.getClearColor(),Ge=ne.getClearAlpha(),et=Xe.r,nt=Xe.g,Ye=Xe.b;He?(x[0]=et,x[1]=nt,x[2]=Ye,x[3]=Ge,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=et,v[1]=nt,v[2]=Ye,v[3]=Ge,N.clearBufferiv(N.COLOR,0,v))}else _e|=N.COLOR_BUFFER_BIT}ae&&(_e|=N.DEPTH_BUFFER_BIT),ve&&(_e|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ne.dispose(),Z.dispose(),me.dispose(),oe.dispose(),Me.dispose(),Se.dispose(),G.dispose(),Ae.dispose(),Ne.dispose(),ee.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Ot),Ee.removeEventListener("sessionend",Ui),vi.stop()};function Ce(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let k=se.autoReset,ae=ie.enabled,ve=ie.autoUpdate,_e=ie.needsUpdate,he=ie.type;j(),se.autoReset=k,ie.enabled=ae,ie.autoUpdate=ve,ie.needsUpdate=_e,ie.type=he}function Te(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function we(k){let ae=k.target;ae.removeEventListener("dispose",we),Le(ae)}function Le(k){Fe(k),oe.remove(k)}function Fe(k){let ae=oe.get(k).programs;ae!==void 0&&(ae.forEach(function(ve){ee.releaseProgram(ve)}),k.isShaderMaterial&&ee.releaseShaderCache(k))}this.renderBufferDirect=function(k,ae,ve,_e,he,De){ae===null&&(ae=xe);let He=he.isMesh&&he.matrixWorld.determinant()<0,Xe=Zg(k,ae,ve,_e,he);J.setMaterial(_e,He);let Ge=ve.index,et=1;if(_e.wireframe===!0){if(Ge=C.getWireframeAttribute(ve),Ge===void 0)return;et=2}let nt=ve.drawRange,Ye=ve.attributes.position,pt=nt.start*et,wt=(nt.start+nt.count)*et;De!==null&&(pt=Math.max(pt,De.start*et),wt=Math.min(wt,(De.start+De.count)*et)),Ge!==null?(pt=Math.max(pt,0),wt=Math.min(wt,Ge.count)):Ye!=null&&(pt=Math.max(pt,0),wt=Math.min(wt,Ye.count));let Yt=wt-pt;if(Yt<0||Yt===1/0)return;Ae.setup(he,_e,Xe,ve,Ge);let Pt,At=de;if(Ge!==null&&(Pt=U.get(Ge),At=ye,At.setIndex(Pt)),he.isMesh)_e.wireframe===!0?(J.setLineWidth(_e.wireframeLinewidth*ze()),At.setMode(N.LINES)):At.setMode(N.TRIANGLES);else if(he.isLine){let Je=_e.linewidth;Je===void 0&&(Je=1),J.setLineWidth(Je*ze()),he.isLineSegments?At.setMode(N.LINES):he.isLineLoop?At.setMode(N.LINE_LOOP):At.setMode(N.LINE_STRIP)}else he.isPoints?At.setMode(N.POINTS):he.isSprite&&At.setMode(N.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)Ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))At.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let Je=he._multiDrawStarts,kt=he._multiDrawCounts,_t=he._multiDrawCount,ci=Ge?U.get(Ge).bytesPerElement:1,lo=oe.get(_e).currentProgram.getUniforms();for(let li=0;li<_t;li++)lo.setValue(N,"_gl_DrawID",li),At.render(Je[li]/ci,kt[li])}else if(he.isInstancedMesh)At.renderInstances(pt,Yt,he.count);else if(ve.isInstancedBufferGeometry){let Je=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,kt=Math.min(ve.instanceCount,Je);At.renderInstances(pt,Yt,kt)}else At.render(pt,Yt)};function qe(k,ae,ve){k.transparent===!0&&k.side===pn&&k.forceSinglePass===!1?(k.side=bn,k.needsUpdate=!0,Xc(k,ae,ve),k.side=yr,k.needsUpdate=!0,Xc(k,ae,ve),k.side=pn):Xc(k,ae,ve)}this.compile=function(k,ae,ve=null){ve===null&&(ve=k),f=me.get(ve),f.init(ae),y.push(f),ve.traverseVisible(function(he){he.isLight&&he.layers.test(ae.layers)&&(f.pushLight(he),he.castShadow&&f.pushShadow(he))}),k!==ve&&k.traverseVisible(function(he){he.isLight&&he.layers.test(ae.layers)&&(f.pushLight(he),he.castShadow&&f.pushShadow(he))}),f.setupLights();let _e=new Set;return k.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let De=he.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Xe=De[He];qe(Xe,ve,he),_e.add(Xe)}else qe(De,ve,he),_e.add(De)}),f=y.pop(),_e},this.compileAsync=function(k,ae,ve=null){let _e=this.compile(k,ae,ve);return new Promise(he=>{function De(){if(_e.forEach(function(He){oe.get(He).currentProgram.isReady()&&_e.delete(He)}),_e.size===0){he(k);return}setTimeout(De,10)}Y.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ze=null;function Rt(k){Ze&&Ze(k)}function Ot(){vi.stop()}function Ui(){vi.start()}let vi=new lm;vi.setAnimationLoop(Rt),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(k){Ze=k,Ee.setAnimationLoop(k),k===null?vi.stop():vi.start()},Ee.addEventListener("sessionstart",Ot),Ee.addEventListener("sessionend",Ui),this.render=function(k,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(ae),ae=Ee.getCamera()),k.isScene===!0&&k.onBeforeRender(g,k,ae,A),f=me.get(k,y.length),f.init(ae),y.push(f),q.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),re.setFromProjectionMatrix(q,Ei,ae.reversedDepth),K=this.localClippingEnabled,le=fe.init(this.clippingPlanes,K),m=Z.get(k,_.length),m.init(),_.push(m),Ee.enabled===!0&&Ee.isPresenting===!0){let De=g.xr.getDepthSensingMesh();De!==null&&Xu(De,ae,-1/0,g.sortObjects)}Xu(k,ae,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(z,F),Ie=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Ie&&ne.addToRenderList(m,k),this.info.render.frame++,le===!0&&fe.beginShadows();let ve=f.state.shadowsArray;ie.render(ve,k,ae),le===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=m.opaque,he=m.transmissive;if(f.setupLights(),ae.isArrayCamera){let De=ae.cameras;if(he.length>0)for(let He=0,Xe=De.length;He<Xe;He++){let Ge=De[He];dp(_e,he,k,Ge)}Ie&&ne.render(k);for(let He=0,Xe=De.length;He<Xe;He++){let Ge=De[He];fp(m,k,Ge,Ge.viewport)}}else he.length>0&&dp(_e,he,k,ae),Ie&&ne.render(k),fp(m,k,ae);A!==null&&S===0&&(ce.updateMultisampleRenderTarget(A),ce.updateRenderTargetMipmap(A)),k.isScene===!0&&k.onAfterRender(g,k,ae),Ae.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],le===!0&&fe.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Xu(k,ae,ve,_e){if(k.visible===!1)return;if(k.layers.test(ae.layers)){if(k.isGroup)ve=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ae);else if(k.isLight)f.pushLight(k),k.castShadow&&f.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||re.intersectsSprite(k)){_e&&ge.setFromMatrixPosition(k.matrixWorld).applyMatrix4(q);let He=G.update(k),Xe=k.material;Xe.visible&&m.push(k,He,Xe,ve,ge.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||re.intersectsObject(k))){let He=G.update(k),Xe=k.material;if(_e&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ge.copy(k.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ge.copy(He.boundingSphere.center)),ge.applyMatrix4(k.matrixWorld).applyMatrix4(q)),Array.isArray(Xe)){let Ge=He.groups;for(let et=0,nt=Ge.length;et<nt;et++){let Ye=Ge[et],pt=Xe[Ye.materialIndex];pt&&pt.visible&&m.push(k,He,pt,ve,ge.z,Ye)}}else Xe.visible&&m.push(k,He,Xe,ve,ge.z,null)}}let De=k.children;for(let He=0,Xe=De.length;He<Xe;He++)Xu(De[He],ae,ve,_e)}function fp(k,ae,ve,_e){let he=k.opaque,De=k.transmissive,He=k.transparent;f.setupLightsView(ve),le===!0&&fe.setGlobalState(g.clippingPlanes,ve),_e&&J.viewport(T.copy(_e)),he.length>0&&Wc(he,ae,ve),De.length>0&&Wc(De,ae,ve),He.length>0&&Wc(He,ae,ve),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function dp(k,ae,ve,_e){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[_e.id]===void 0&&(f.state.transmissionRenderTarget[_e.id]=new rn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?tr:mi,minFilter:Dt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let De=f.state.transmissionRenderTarget[_e.id],He=_e.viewport||T;De.setSize(He.z*g.transmissionResolutionScale,He.w*g.transmissionResolutionScale);let Xe=g.getRenderTarget(),Ge=g.getActiveCubeFace(),et=g.getActiveMipmapLevel();g.setRenderTarget(De),g.getClearColor(P),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear(),Ie&&ne.render(ve);let nt=g.toneMapping;g.toneMapping=wr;let Ye=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),f.setupLightsView(_e),le===!0&&fe.setGlobalState(g.clippingPlanes,_e),Wc(k,ve,_e),ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De),Y.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let wt=0,Yt=ae.length;wt<Yt;wt++){let Pt=ae[wt],At=Pt.object,Je=Pt.geometry,kt=Pt.material,_t=Pt.group;if(kt.side===pn&&At.layers.test(_e.layers)){let ci=kt.side;kt.side=bn,kt.needsUpdate=!0,pp(At,ve,_e,Je,kt,_t),kt.side=ci,kt.needsUpdate=!0,pt=!0}}pt===!0&&(ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De))}g.setRenderTarget(Xe,Ge,et),g.setClearColor(P,D),Ye!==void 0&&(_e.viewport=Ye),g.toneMapping=nt}function Wc(k,ae,ve){let _e=ae.isScene===!0?ae.overrideMaterial:null;for(let he=0,De=k.length;he<De;he++){let He=k[he],Xe=He.object,Ge=He.geometry,et=He.group,nt=He.material;nt.allowOverride===!0&&_e!==null&&(nt=_e),Xe.layers.test(ve.layers)&&pp(Xe,ae,ve,Ge,nt,et)}}function pp(k,ae,ve,_e,he,De){k.onBeforeRender(g,ae,ve,_e,he,De),k.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),he.onBeforeRender(g,ae,ve,_e,k,De),he.transparent===!0&&he.side===pn&&he.forceSinglePass===!1?(he.side=bn,he.needsUpdate=!0,g.renderBufferDirect(ve,ae,_e,he,k,De),he.side=yr,he.needsUpdate=!0,g.renderBufferDirect(ve,ae,_e,he,k,De),he.side=pn):g.renderBufferDirect(ve,ae,_e,he,k,De),k.onAfterRender(g,ae,ve,_e,he,De)}function Xc(k,ae,ve){ae.isScene!==!0&&(ae=xe);let _e=oe.get(k),he=f.state.lights,De=f.state.shadowsArray,He=he.state.version,Xe=ee.getParameters(k,he.state,De,ae,ve),Ge=ee.getProgramCacheKey(Xe),et=_e.programs;_e.environment=k.isMeshStandardMaterial?ae.environment:null,_e.fog=ae.fog,_e.envMap=(k.isMeshStandardMaterial?Se:Me).get(k.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&k.envMap===null?ae.environmentRotation:k.envMapRotation,et===void 0&&(k.addEventListener("dispose",we),et=new Map,_e.programs=et);let nt=et.get(Ge);if(nt!==void 0){if(_e.currentProgram===nt&&_e.lightsStateVersion===He)return gp(k,Xe),nt}else Xe.uniforms=ee.getUniforms(k),k.onBeforeCompile(Xe,g),nt=ee.acquireProgram(Xe,Ge),et.set(Ge,nt),_e.uniforms=Xe.uniforms;let Ye=_e.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ye.clippingPlanes=fe.uniform),gp(k,Xe),_e.needsLights=Kg(k),_e.lightsStateVersion=He,_e.needsLights&&(Ye.ambientLightColor.value=he.state.ambient,Ye.lightProbe.value=he.state.probe,Ye.directionalLights.value=he.state.directional,Ye.directionalLightShadows.value=he.state.directionalShadow,Ye.spotLights.value=he.state.spot,Ye.spotLightShadows.value=he.state.spotShadow,Ye.rectAreaLights.value=he.state.rectArea,Ye.ltc_1.value=he.state.rectAreaLTC1,Ye.ltc_2.value=he.state.rectAreaLTC2,Ye.pointLights.value=he.state.point,Ye.pointLightShadows.value=he.state.pointShadow,Ye.hemisphereLights.value=he.state.hemi,Ye.directionalShadowMap.value=he.state.directionalShadowMap,Ye.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ye.spotShadowMap.value=he.state.spotShadowMap,Ye.spotLightMatrix.value=he.state.spotLightMatrix,Ye.spotLightMap.value=he.state.spotLightMap,Ye.pointShadowMap.value=he.state.pointShadowMap,Ye.pointShadowMatrix.value=he.state.pointShadowMatrix),_e.currentProgram=nt,_e.uniformsList=null,nt}function mp(k){if(k.uniformsList===null){let ae=k.currentProgram.getUniforms();k.uniformsList=zo.seqWithValue(ae.seq,k.uniforms)}return k.uniformsList}function gp(k,ae){let ve=oe.get(k);ve.outputColorSpace=ae.outputColorSpace,ve.batching=ae.batching,ve.batchingColor=ae.batchingColor,ve.instancing=ae.instancing,ve.instancingColor=ae.instancingColor,ve.instancingMorph=ae.instancingMorph,ve.skinning=ae.skinning,ve.morphTargets=ae.morphTargets,ve.morphNormals=ae.morphNormals,ve.morphColors=ae.morphColors,ve.morphTargetsCount=ae.morphTargetsCount,ve.numClippingPlanes=ae.numClippingPlanes,ve.numIntersection=ae.numClipIntersection,ve.vertexAlphas=ae.vertexAlphas,ve.vertexTangents=ae.vertexTangents,ve.toneMapping=ae.toneMapping}function Zg(k,ae,ve,_e,he){ae.isScene!==!0&&(ae=xe),ce.resetTextureUnits();let De=ae.fog,He=_e.isMeshStandardMaterial?ae.environment:null,Xe=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ss,Ge=(_e.isMeshStandardMaterial?Se:Me).get(_e.envMap||He),et=_e.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,nt=!!ve.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),Ye=!!ve.morphAttributes.position,pt=!!ve.morphAttributes.normal,wt=!!ve.morphAttributes.color,Yt=wr;_e.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Yt=g.toneMapping);let Pt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,At=Pt!==void 0?Pt.length:0,Je=oe.get(_e),kt=f.state.lights;if(le===!0&&(K===!0||k!==b)){let Bn=k===b&&_e.id===w;fe.setState(_e,k,Bn)}let _t=!1;_e.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==kt.state.version||Je.outputColorSpace!==Xe||he.isBatchedMesh&&Je.batching===!1||!he.isBatchedMesh&&Je.batching===!0||he.isBatchedMesh&&Je.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&Je.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&Je.instancing===!1||!he.isInstancedMesh&&Je.instancing===!0||he.isSkinnedMesh&&Je.skinning===!1||!he.isSkinnedMesh&&Je.skinning===!0||he.isInstancedMesh&&Je.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Je.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Je.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Je.instancingMorph===!1&&he.morphTexture!==null||Je.envMap!==Ge||_e.fog===!0&&Je.fog!==De||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==fe.numPlanes||Je.numIntersection!==fe.numIntersection)||Je.vertexAlphas!==et||Je.vertexTangents!==nt||Je.morphTargets!==Ye||Je.morphNormals!==pt||Je.morphColors!==wt||Je.toneMapping!==Yt||Je.morphTargetsCount!==At)&&(_t=!0):(_t=!0,Je.__version=_e.version);let ci=Je.currentProgram;_t===!0&&(ci=Xc(_e,ae,he));let lo=!1,li=!1,va=!1,Ht=ci.getUniforms(),yi=Je.uniforms;if(J.useProgram(ci.program)&&(lo=!0,li=!0,va=!0),_e.id!==w&&(w=_e.id,li=!0),lo||b!==k){J.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Ht.setValue(N,"projectionMatrix",k.projectionMatrix),Ht.setValue(N,"viewMatrix",k.matrixWorldInverse);let Yn=Ht.map.cameraPosition;Yn!==void 0&&Yn.setValue(N,pe.setFromMatrixPosition(k.matrixWorld)),Q.logarithmicDepthBuffer&&Ht.setValue(N,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Ht.setValue(N,"isOrthographic",k.isOrthographicCamera===!0),b!==k&&(b=k,li=!0,va=!0)}if(he.isSkinnedMesh){Ht.setOptional(N,he,"bindMatrix"),Ht.setOptional(N,he,"bindMatrixInverse");let Bn=he.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Ht.setValue(N,"boneTexture",Bn.boneTexture,ce))}he.isBatchedMesh&&(Ht.setOptional(N,he,"batchingTexture"),Ht.setValue(N,"batchingTexture",he._matricesTexture,ce),Ht.setOptional(N,he,"batchingIdTexture"),Ht.setValue(N,"batchingIdTexture",he._indirectTexture,ce),Ht.setOptional(N,he,"batchingColorTexture"),he._colorsTexture!==null&&Ht.setValue(N,"batchingColorTexture",he._colorsTexture,ce));let _i=ve.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&te.update(he,ve,ci),(li||Je.receiveShadow!==he.receiveShadow)&&(Je.receiveShadow=he.receiveShadow,Ht.setValue(N,"receiveShadow",he.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(yi.envMap.value=Ge,yi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&ae.environment!==null&&(yi.envMapIntensity.value=ae.environmentIntensity),li&&(Ht.setValue(N,"toneMappingExposure",g.toneMappingExposure),Je.needsLights&&$g(yi,va),De&&_e.fog===!0&&ue.refreshFogUniforms(yi,De),ue.refreshMaterialUniforms(yi,_e,L,V,f.state.transmissionRenderTarget[k.id]),zo.upload(N,mp(Je),yi,ce)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(zo.upload(N,mp(Je),yi,ce),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Ht.setValue(N,"center",he.center),Ht.setValue(N,"modelViewMatrix",he.modelViewMatrix),Ht.setValue(N,"normalMatrix",he.normalMatrix),Ht.setValue(N,"modelMatrix",he.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let Bn=_e.uniformsGroups;for(let Yn=0,qu=Bn.length;Yn<qu;Yn++){let ps=Bn[Yn];Ne.update(ps,ci),Ne.bind(ps,ci)}}return ci}function $g(k,ae){k.ambientLightColor.needsUpdate=ae,k.lightProbe.needsUpdate=ae,k.directionalLights.needsUpdate=ae,k.directionalLightShadows.needsUpdate=ae,k.pointLights.needsUpdate=ae,k.pointLightShadows.needsUpdate=ae,k.spotLights.needsUpdate=ae,k.spotLightShadows.needsUpdate=ae,k.rectAreaLights.needsUpdate=ae,k.hemisphereLights.needsUpdate=ae}function Kg(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(k,ae,ve){let _e=oe.get(k);_e.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),oe.get(k.texture).__webglTexture=ae,oe.get(k.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:ve,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ae){let ve=oe.get(k);ve.__webglFramebuffer=ae,ve.__useDefaultFramebuffer=ae===void 0};let Jg=N.createFramebuffer();this.setRenderTarget=function(k,ae=0,ve=0){A=k,M=ae,S=ve;let _e=!0,he=null,De=!1,He=!1;if(k){let Ge=oe.get(k);if(Ge.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(N.FRAMEBUFFER,null),_e=!1;else if(Ge.__webglFramebuffer===void 0)ce.setupRenderTarget(k);else if(Ge.__hasExternalTextures)ce.rebindTextures(k,oe.get(k.texture).__webglTexture,oe.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ye=k.depthTexture;if(Ge.__boundDepthTexture!==Ye){if(Ye!==null&&oe.has(Ye)&&(k.width!==Ye.image.width||k.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(k)}}let et=k.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(He=!0);let nt=oe.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(nt[ae])?he=nt[ae][ve]:he=nt[ae],De=!0):k.samples>0&&ce.useMultisampledRTT(k)===!1?he=oe.get(k).__webglMultisampledFramebuffer:Array.isArray(nt)?he=nt[ve]:he=nt,T.copy(k.viewport),R.copy(k.scissor),I=k.scissorTest}else T.copy(B).multiplyScalar(L).floor(),R.copy($).multiplyScalar(L).floor(),I=X;if(ve!==0&&(he=Jg),J.bindFramebuffer(N.FRAMEBUFFER,he)&&_e&&J.drawBuffers(k,he),J.viewport(T),J.scissor(R),J.setScissorTest(I),De){let Ge=oe.get(k.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ge.__webglTexture,ve)}else if(He){let Ge=ae;for(let et=0;et<k.textures.length;et++){let nt=oe.get(k.textures[et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+et,nt.__webglTexture,ve,Ge)}}else if(k!==null&&ve!==0){let Ge=oe.get(k.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ge.__webglTexture,ve)}w=-1},this.readRenderTargetPixels=function(k,ae,ve,_e,he,De,He,Xe=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=oe.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge){J.bindFramebuffer(N.FRAMEBUFFER,Ge);try{let et=k.textures[Xe],nt=et.format,Ye=et.type;if(!Q.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=k.width-_e&&ve>=0&&ve<=k.height-he&&(k.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xe),N.readPixels(ae,ve,_e,he,Re.convert(nt),Re.convert(Ye),De))}finally{let et=A!==null?oe.get(A).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(k,ae,ve,_e,he,De,He,Xe=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=oe.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge)if(ae>=0&&ae<=k.width-_e&&ve>=0&&ve<=k.height-he){J.bindFramebuffer(N.FRAMEBUFFER,Ge);let et=k.textures[Xe],nt=et.format,Ye=et.type;if(!Q.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,De.byteLength,N.STREAM_READ),k.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Xe),N.readPixels(ae,ve,_e,he,Re.convert(nt),Re.convert(Ye),0);let wt=A!==null?oe.get(A).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,wt);let Yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await D0(N,Yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,De),N.deleteBuffer(pt),N.deleteSync(Yt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ae=null,ve=0){let _e=Math.pow(2,-ve),he=Math.floor(k.image.width*_e),De=Math.floor(k.image.height*_e),He=ae!==null?ae.x:0,Xe=ae!==null?ae.y:0;ce.setTexture2D(k,0),N.copyTexSubImage2D(N.TEXTURE_2D,ve,0,0,He,Xe,he,De),J.unbindTexture()};let jg=N.createFramebuffer(),Qg=N.createFramebuffer();this.copyTextureToTexture=function(k,ae,ve=null,_e=null,he=0,De=null){De===null&&(he!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=he,he=0):De=0);let He,Xe,Ge,et,nt,Ye,pt,wt,Yt,Pt=k.isCompressedTexture?k.mipmaps[De]:k.image;if(ve!==null)He=ve.max.x-ve.min.x,Xe=ve.max.y-ve.min.y,Ge=ve.isBox3?ve.max.z-ve.min.z:1,et=ve.min.x,nt=ve.min.y,Ye=ve.isBox3?ve.min.z:0;else{let _i=Math.pow(2,-he);He=Math.floor(Pt.width*_i),Xe=Math.floor(Pt.height*_i),k.isDataArrayTexture?Ge=Pt.depth:k.isData3DTexture?Ge=Math.floor(Pt.depth*_i):Ge=1,et=0,nt=0,Ye=0}_e!==null?(pt=_e.x,wt=_e.y,Yt=_e.z):(pt=0,wt=0,Yt=0);let At=Re.convert(ae.format),Je=Re.convert(ae.type),kt;ae.isData3DTexture?(ce.setTexture3D(ae,0),kt=N.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(ce.setTexture2DArray(ae,0),kt=N.TEXTURE_2D_ARRAY):(ce.setTexture2D(ae,0),kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,ae.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,ae.unpackAlignment);let _t=N.getParameter(N.UNPACK_ROW_LENGTH),ci=N.getParameter(N.UNPACK_IMAGE_HEIGHT),lo=N.getParameter(N.UNPACK_SKIP_PIXELS),li=N.getParameter(N.UNPACK_SKIP_ROWS),va=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,et),N.pixelStorei(N.UNPACK_SKIP_ROWS,nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let Ht=k.isDataArrayTexture||k.isData3DTexture,yi=ae.isDataArrayTexture||ae.isData3DTexture;if(k.isDepthTexture){let _i=oe.get(k),Bn=oe.get(ae),Yn=oe.get(_i.__renderTarget),qu=oe.get(Bn.__renderTarget);J.bindFramebuffer(N.READ_FRAMEBUFFER,Yn.__webglFramebuffer),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,qu.__webglFramebuffer);for(let ps=0;ps<Ge;ps++)Ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,oe.get(k).__webglTexture,he,Ye+ps),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,oe.get(ae).__webglTexture,De,Yt+ps)),N.blitFramebuffer(et,nt,He,Xe,pt,wt,He,Xe,N.DEPTH_BUFFER_BIT,N.NEAREST);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(he!==0||k.isRenderTargetTexture||oe.has(k)){let _i=oe.get(k),Bn=oe.get(ae);J.bindFramebuffer(N.READ_FRAMEBUFFER,jg),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qg);for(let Yn=0;Yn<Ge;Yn++)Ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_i.__webglTexture,he,Ye+Yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_i.__webglTexture,he),yi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bn.__webglTexture,De,Yt+Yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bn.__webglTexture,De),he!==0?N.blitFramebuffer(et,nt,He,Xe,pt,wt,He,Xe,N.COLOR_BUFFER_BIT,N.NEAREST):yi?N.copyTexSubImage3D(kt,De,pt,wt,Yt+Yn,et,nt,He,Xe):N.copyTexSubImage2D(kt,De,pt,wt,et,nt,He,Xe);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else yi?k.isDataTexture||k.isData3DTexture?N.texSubImage3D(kt,De,pt,wt,Yt,He,Xe,Ge,At,Je,Pt.data):ae.isCompressedArrayTexture?N.compressedTexSubImage3D(kt,De,pt,wt,Yt,He,Xe,Ge,At,Pt.data):N.texSubImage3D(kt,De,pt,wt,Yt,He,Xe,Ge,At,Je,Pt):k.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,De,pt,wt,He,Xe,At,Je,Pt.data):k.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,De,pt,wt,Pt.width,Pt.height,At,Pt.data):N.texSubImage2D(N.TEXTURE_2D,De,pt,wt,He,Xe,At,Je,Pt);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ci),N.pixelStorei(N.UNPACK_SKIP_PIXELS,lo),N.pixelStorei(N.UNPACK_SKIP_ROWS,li),N.pixelStorei(N.UNPACK_SKIP_IMAGES,va),De===0&&ae.generateMipmaps&&N.generateMipmap(kt),J.unbindTexture()},this.initRenderTarget=function(k){oe.get(k).__webglFramebuffer===void 0&&ce.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ce.setTextureCube(k,0):k.isData3DTexture?ce.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ce.setTexture2DArray(k,0):ce.setTexture2D(k,0),J.unbindTexture()},this.resetState=function(){M=0,S=0,A=null,J.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var xd=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,mm=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,h3=`
  uniform float layer;
  ${mm}
  float cells(vec3 p, int n) {
    p *= float(n);
    ivec3 base = ivec3(floor(p));
    vec3 f = fract(p);
    float nearest = 1.;
    for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      ivec3 o = ivec3(x, y, z);
      vec3 d = vec3(o) + random3((base + o + n) % n + n * 7) - f;
      nearest = min(nearest, dot(d, d));
    }
    return 1. - sqrt(nearest);
  }
  float gradient(ivec3 c, vec3 f, int n) {
    return dot(random3((c + n) % n + n * 31) * 2. - 1., f);
  }
  float perlin(vec3 p, int n) {
    p *= float(n);
    ivec3 i = ivec3(floor(p));
    vec3 f = fract(p), w = f * f * f * (f * (f * 6. - 15.) + 10.);
    ivec2 e = ivec2(0, 1);
    vec4 near = vec4(gradient(i, f, n), gradient(i + e.yxx, f - vec3(e.yxx), n),
      gradient(i + e.xyx, f - vec3(e.xyx), n), gradient(i + e.yyx, f - vec3(e.yyx), n));
    vec4 far = vec4(gradient(i + e.xxy, f - vec3(e.xxy), n), gradient(i + e.yxy, f - vec3(e.yxy), n),
      gradient(i + e.xyy, f - vec3(e.xyy), n), gradient(i + e.yyy, f - vec3(e.yyy), n));
    vec4 m = mix(near, far, w.z);
    vec2 k = mix(m.xz, m.yw, w.x);
    return mix(k.x, k.y, w.y);
  }
  void main() {
    vec3 p = vec3(gl_FragCoord.xy, layer + .5) / SIZE;
    float soft = 0., gain = .62;
    for (int n = 4; n <= 32; n *= 2) { soft += gain * perlin(p, n); gain *= .52; }
    soft = clamp(.5 + soft * .95, 0., 1.);
    float c4 = cells(p, 4), c8 = cells(p, 8), c16 = cells(p, 16);
    float puffs = c4 * .6 + c8 * .28 + c16 * .12;
    float fine = c8 * .58 + c16 * .42;
    gl_FragColor = vec4(.45 * soft + .55 * puffs, puffs, fine, soft);
  }
`,gm=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,xm=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,u3=`
  uniform vec2 size;
  ${gm}
  ${xm}
  float bank(vec2 p, vec2 a, vec2 b, float r) {
    vec2 v = b - a;
    vec2 d = p - a - v * clamp(dot(p - a, v) / dot(v, v), 0., 1.);
    return exp(-dot(d, d) / (r * r));
  }
  void main() {
    vec2 g = gl_FragCoord.xy / size * REACH + CORNER;
    vec2 wander = vec2(soft(g / 33., .13), soft(g / 33., .57));
    vec2 p = g + 9. * wander;
    // A cyclone turns on the right. Its cloud follows logarithmic spirals.
    vec2 storm = g - vec2(19., 60.) + 3.4 * vec2(soft(g / 15., .21), soft(g / 15., .69));
    float reach = length(storm) + .001;
    float wind = atan(storm.y, storm.x) + 2.1 * log(reach);
    vec2 thread = vec2(cos(wind), sin(wind));
    float hold = exp(-pow(reach / 23., 6.));
    float strands = .5 * textureLod(noise, vec3(thread * .19, reach / 80.), 0.).a
      + .3 * textureLod(noise, vec3(thread * .6, .4 + reach / 30.), 0.).a
      + .2 * textureLod(noise, vec3(thread * 1.5, .7 + reach / 16.), 0.).a;
    float arms = .5 + .5 * cos(2. * wind + 2.4);
    float wound = hold * smoothstep(1., 3.5, reach) * (1. - .018 * reach) *
      smoothstep(.5, 1.12, .36 * arms + .5 + 2.1 * (strands - .5) + .25 * exp(-reach / 6.));

    float systems = soft(p / vec2(52., 36.), .77);
    float clusters = soft(p / vec2(17., 12.), .23);
    float hero = max(bank(p, vec2(-4.5, 13.5), vec2(5., 25.), 5.4), .85 * bank(p, vec2(5., 25.), vec2(20., 35.), 3.6));
    float ridge = bank(p, vec2(-58., 74.), vec2(-6., 58.), 6.) + bank(p, vec2(4., 92.), vec2(52., 108.), 6.) + bank(p, vec2(-38., 34.), vec2(-26., 47.), 4.);
    float cover = .54 + .62 * systems + .42 * clusters + .6 * hero + .22 * ridge;
    // Open water breaks the deck below the Sun, clear air lies over the coast.
    float across = dot(g, vec2(.870, .492)) / (3.6 + .075 * length(g));
    cover -= .3 * exp(-across * across) * clamp(.75 + 1.3 * soft(g / 21., .91), 0., 1.);
    vec2 inland = (g - vec2(41., 42.)) / vec2(22., 22.);
    cover -= .42 * exp(-dot(inland, inland));
    cover = mix(cover, .34 + .46 * wound + .4 * clusters, hold);
    float tall = clamp(.1 + 1.1 * (cover - .42) + .3 * hero + .5 * clusters, 0., 1.) * (1. - .5 * hold);
    float veil = smoothstep(.0, .5, soft(p / vec2(60., 11.), .41)) * (1. - hold);
    gl_FragColor = vec4(clamp(cover, 0., 1.), tall, veil, wound);
  }
`,vm=`
  uniform float extent;
  // Invert the angular spacing used when the panorama is read.
  bool direction(out vec2 heading, out float along, out float flatness) {
    vec2 q = (gl_FragCoord.xy - extent * vec2(1., BACK)) / extent;
    float r = length(q), s = 1. - min(r, 1.);
    heading = q / max(r, .00001);
    float u = (sqrt(SPREAD * SPREAD + 4. * (1. - SPREAD) * s) - SPREAD) / (2. * (1. - SPREAD));
    float theta = THETA * (1. - u);
    along = max(cos(theta), TANGENT + .00001);
    flatness = sin(theta);
    return r < 1.02;
  }
`,f3=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${xd}
  ${vm}
  ${xm}
  const vec2 SUNWARD = vec2(-.891, .454);
  const float TOP = 2.7;

  float remap(float v, float a, float b) { return clamp((v - a) / (b - a), 0., 1.); }
  float settle(vec2 g) { return mix(1., .25, smoothstep(50., 170., length(g))); }

  float density(vec3 p, float lod, bool fine) {
    vec4 w = textureLod(weather, (p.xy - CORNER) / REACH, 0.);
    float roof = settle(p.xy);
    float z = p.z / roof;
    float h = z / (.5 + 2.1 * w.g);
    if (h <= 0. || (h >= 1. && z > .8)) return 0.;
    h = min(h, 1.);
    vec4 n = textureLod(noise, vec3(p.xy, z * 1.1) / 9.3, max(0., lod));
    float body = w.r * smoothstep(0., .09, h) * (1. - h * h * .8);
    float d = remap(n.r + body * .74, .93, 1.2);
    // A thin broken sheet drifts between the towers.
    float sheet = w.b * smoothstep(.05, .16, z) * smoothstep(.42, .2, z);
    float storm = w.a * smoothstep(.02, .14, z) * smoothstep(.75, .3, z);
    if (d <= 0. && sheet < .05 && storm < .03) return 0.;
    if (!fine) return max(d, max(.1 * sheet, .3 * storm));
    vec4 e = textureLod(noise, vec3(p.yx * vec2(1., -1.) + 3.7, z * 1.1) / 2.9, max(0., lod + 1.7));
    vec4 f = textureLod(noise, vec3(p.xy * vec2(-1., 1.) + 1.3, z * 1.2) / .97, max(0., lod + 3.3));
    float edge = (1. - e.g) * .5 + (1. - e.b) * .3 + (1. - f.g) * .42 - .12;
    d = remap(d, edge, 1.15);
    d = max(d, .5 * storm * remap(.62 * storm + .72 * e.g + .3 * f.g, .56, 1.15));
    if (sheet < .05) return d;
    float strand = .52 * textureLod(noise, vec3(p.xy / vec2(29., 9.), .37), max(0., lod - 1.)).a
      + .3 * textureLod(noise, vec3(p.xy / vec2(9.4, 3.3), .71), max(0., lod + .8)).a + .1 * e.a + .08 * f.a;
    return max(d, .2 * sheet * remap(strand, .5, .74));
  }

  // Optical depth toward a low Sun, a high Sun and the open sky.
  vec3 shade(vec3 p, float lod) {
    vec3 optical = vec3(0.);
    for (int k = 0; k < 3; k++) {
      vec3 ray = k < 2 ? normalize(vec3(SUNWARD, k < 1 ? .2 : .62)) : vec3(0., 0., 1.);
      float s = .04, reach = .08;
      for (int i = 0; i < 7; i++) {
        vec3 q = p + ray * s;
        if (q.z > TOP || (k == 2 && i > 3)) break;
        optical[k] += density(q, lod + float(i) * .4, i < 3) * reach;
        reach *= 1.9;
        s += reach * .8;
      }
    }
    return optical;
  }

  void main() {
    vec2 heading;
    float along, flatness;
    gl_FragColor = vec4(0., 1., 1., 0.);
    if (!direction(heading, along, flatness)) return;
    float ground = groundDistance(along, flatness);
    float finish = ground / flatness;
    float gap = 2. * (HEIGHT - TOP);
    float start = gap / (along + sqrt(max(0., along * along - gap * flatness * flatness / RADIUS)));
    float stride = (finish - start) / float(STEPS);
    float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
    float clear = 1.;
    vec3 light = vec3(0.);
    // The last step is the sea, which receives the shadow of everything above.
    for (int i = 0; i <= STEPS; i++) {
      bool sea = i == STEPS;
      float t = sea ? finish : start + stride * (float(i) + jitter);
      vec3 p = vec3(heading * flatness * t, sea ? .02 : HEIGHT - along * t + flatness * flatness * t * t / (2. * RADIUS));
      float lod = log2(t * .0011 * SIZE / 9.3);
      float d = sea ? 0. : density(p, lod, true);
      if (!sea && d < .004) continue;
      vec3 deep = shade(p, sea ? 1.6 : lod);
      vec3 reached = max(exp(-deep * 10.), .13 * exp(-deep * 1.7));
      if (sea) {
        light.xy += clear * exp(-deep.xy * 5.);
      } else {
        float kept = exp(-d * stride * 21.);
        float crown = clamp(p.z / settle(p.xy) / 2., 0., 1.);
        light += clear * (1. - kept) * vec3(reached.xy, (.3 + .7 * crown) * exp(-deep.z * 1.1));
        clear *= kept;
        if (clear < .01) break;
      }
    }
    gl_FragColor = clamp(vec4(1. - clear, light) + (jitter - .5) / 255., 0., 1.);
  }
`,d3=`
  ${xd}
  ${vm}
  ${mm}
  ${gm}
  float coast(vec2 g) {
    vec2 q = g + 7. * vec2(soft(g / 17., .11), soft(g / 17., .63)) + 1.9 * vec2(soft(g / 4.1, .37), soft(g / 4.1, .87)) + .5 * vec2(soft(g / .9, .17), soft(g / .9, .67));
    float mainland = 22. * (length((q - vec2(57., 63.)) / vec2(26., 30.)) - 1.);
    vec2 c = q - vec2(29.5, 36.);
    float cape = length(vec2(c.x * .94 + c.y * .34, (c.y * .94 - c.x * .34) * .36)) - 3.1;
    vec2 k = q - vec2(20.5, 25.);
    float keys = length(vec2(k.x * .3, k.y + .32 * k.x)) - .62;
    vec2 m = q - vec2(33., 21.5);
    float isle = length(vec2(m.x * .28, m.y - .3 * m.x)) - .8;
    vec2 n = q - vec2(-7., 55.);
    float far = length(vec2(n.x * .3, n.y + .2 * n.x)) - 1.3;
    return min(min(min(mainland, cape), far), min(keys, isle));
  }
  float towns(vec2 g, vec2 heading, float squash, float texel, float people) {
    float sum = 0., cell = 3.4;
    for (int scale = 0; scale < 4; scale++) {
      vec2 p = g / cell;
      ivec2 base = ivec2(floor(p));
      for (int i = 0; i < 9; i++) {
        ivec2 o = base + ivec2(i % 3, i / 3) - 1;
        vec3 r = random3(ivec3(o, 11 + scale * 5));
        float power = pow(r.z, 11.);
        vec2 d = (vec2(o) + .1 + .8 * r.xy - p) * cell;
        // Measure in the panorama, so distant towns stay round points.
        d = vec2(dot(d, heading) * squash, d.x * heading.y - d.y * heading.x);
        float radius = max(cell * (.012 + .045 * power), texel * .8);
        float gain = min(1., cell * cell * .003 / (radius * radius));
        // Density varies across a town. A hard threshold would slice it in half.
        sum += smoothstep(-.12, .22, people - fract(r.z * 71.3)) * (.05 + power) * gain *
          (exp(-dot(d, d) / (radius * radius)) + .1 * power * exp(-dot(d, d) / (radius * radius * 14.)));
      }
      cell *= .46;
    }
    return sum;
  }
  void main() {
    vec2 heading;
    float along, flatness;
    gl_FragColor = vec4(0.);
    if (!direction(heading, along, flatness)) return;
    float ground = groundDistance(along, flatness);
    vec2 g = heading * ground;
    float texel = ground / flatness * .0011;
    float squash = clamp(along - flatness * ground / RADIUS, .06, 1.);
    float shore = coast(g);
    // The coast must ramp over a whole texel or it crawls as Earth turns.
    float edge = max(.05, fwidth(shore));
    float land = smoothstep(edge, -edge, shore);
    float swell = .5 + .5 * soft(g / vec2(13., 6.), .19) + .4 * soft(g / vec2(1.9, 1.2), .71) + .45 * soft(g / vec2(.62, .4), .27) * exp(-texel * 9.);
    float relief = .5 + .5 * soft(g / 5., .29) + .3 * soft(g / 1.3, .53);
    float shelf = exp(-max(shore, 0.) * 1.3) * smoothstep(-.3, .3, soft(g / 9., .47));
    float r = mix(clamp(swell, 0., 1.) * .3 + .15 * shelf, .8 + .2 * clamp(relief, 0., 1.), land);
    // Settlements thin out inland and crowd the water's edge.
    float people = clamp(.75 * exp(shore * 1.1) + 1.1 * soft(g / 6., .83) + .7 * soft(g / 2.1, .33), .015, .95);
    float road = 1. - smoothstep(0., .03 + texel * .22, abs(soft(g / 7., .91)));
    float lights = 1.6 * towns(g, heading, squash, texel, people) + .09 * road * people * people;
    gl_FragColor = vec4(r, clamp(lights * land, 0., 1.), 0., 1.);
  }
`,p3=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,m3=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${xd}
  const vec3 DOWN = vec3(0., -.970143, -.242536), AHEAD = vec3(0., .242536, -.970143);

  vec3 hash(vec3 p) {
    p = fract(p * vec3(.1031, .1030, .0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }
  float wave(float x) {
    float i = floor(x), f = fract(x);
    f *= f * (3. - 2. * f);
    vec2 r = fract(sin(vec2(i, i + 1.) * 12.9898) * 43758.5453);
    return mix(r.x, r.y, f);
  }

  vec3 stars(vec3 d, float pixel) {
    // Stereographic coordinates keep points round even near the edge of the glass.
    float scale = 104. / (1. + abs(d.z));
    vec2 p = d.xy * scale;
    vec3 r = hash(vec3(floor(p), sign(d.z) * 71.));
    // Night adapts the eye to a faint band of smaller stars.
    float band = dot(d, vec3(.61, -.69, .39));
    float least = .905 - .2 * night * exp(-band * band * 14.);
    if (r.z < least) return vec3(0.);
    vec2 off = fract(p) - (.1 + .8 * r.xy);
    float power = pow(r.z, 92.);
    float size = scale * max(pixel, .0008) * (.43 + .18 * power);
    float radius = dot(off,off) / (size * size);
    vec3 tint = mix(vec3(.55,.78,1.),vec3(1.,.89,.74),r.y);
    return tint * (.019 * (1. + 1.4 * night) * smoothstep(least, least + .02, r.z) + 1.38 * power) *
           (exp(-radius) + .009 * power * exp(-.19 * radius));
  }

  vec3 crescent(vec3 sky, vec3 d, float pixel) {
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
    return mix(sky, vec3(.003,.004,.006) + vec3(.74,.56,.40) * lit * max(x,0.), limb);
  }

  vec3 aurora(vec2 dir, float lift) {
    float x = atan(dir.x, dir.y);
    vec3 sum = vec3(0.);
    for (int i = 0; i < 2; i++) {
      float n = float(i);
      float sway = seconds * (.014 + .005 * n) + n * 40.;
      // Pleats along the ribbon bunch its rays where the curtain folds.
      float pleat = .018 * sin(x * 23. + sway * 1.9) + .035 * sin(x * 9. - sway);
      float base = .058 + .022 * n + .026 * sin(x * 2.6 + .7 + n * 2.4 + sway * .7) + .5 * pleat * (.4 + .3 * sin(x * 4. + n));
      float rays = mix(wave((x + pleat) * 46. + sway), wave((x + pleat * 1.6) * 140. - sway * 2.), .42);
      float drift = wave(x * 4.1 + n * 9. + sway * .5);
      float tall = .010 + .040 * rays * drift;
      float y = lift - base;
      float body = y < 0. ? exp(y * 420.) : .55 * exp(-y / tall) + .45 * exp(-y / (tall * .3));
      float fade = smoothstep(-.42, -.02, x) * smoothstep(1.35, .8, x) * (.12 + .88 * smoothstep(.05, .75, drift));
      vec3 hue = mix(vec3(.03, .42, .19), vec3(.03, .07, .17), smoothstep(.0, .07, y));
      sum += hue * body * (.35 + .9 * rays * rays) * fade * (1. - .55 * n);
    }
    return sum;
  }

  void main() {
    vec3 d = normalize(ray);
    float pixel = max(length(dFdx(d)), length(dFdy(d)));
    float along = dot(d, DOWN);
    float depth = along - TANGENT;
    vec2 level = vec2(d.x, dot(d, AHEAD));
    float flatness = max(length(level), .00001);
    vec2 dir = level / flatness;
    vec2 noon = normalize(vec2(sun.x, dot(sun, AHEAD)));
    // Sun height above the limb in radians.
    float height = TANGENT - dot(sun, DOWN);
    float day = smoothstep(-.06, .015, height);
    float gold = smoothstep(.0, .13, height);
    float r = length(d - sun);
    float beside = 1. - dot(dir, noon);
    float aa = max(.0004, .62 * pixel);
    float seen = smoothstep(-.011, .011, height);
    vec3 color = vec3(.0014, .0026, .0046);

    if (depth < aa) {
      color += stars(d, pixel) * smoothstep(.0, .035, -depth) * (1. - .75 * exp(-r * 4.) * day);
      color = crescent(color, d, pixel);
      if (night > .001 && depth > -.4) color += night * aurora(dir, -depth);
      if (r < .34) {
        vec2 v = d.xy - sun.xy;
        float a = atan(v.y, v.x + .000001);
        float rays = .5 + .3 * cos(21. * a) + .2 * cos(37. * a);
        color += seen * vec3(1., .208, .016) * (2.8 + 5.3 * rays * rays) * exp(-r * 48.);
      }
      color += vec3(13., 10., 6.) * (1. - smoothstep(.011 - aa, .011 + aa, r));
    }

    if (depth > -aa) {
      float ground = groundDistance(max(along, TANGENT), flatness);
      vec2 g = dir * ground;
      float c = cos(turn), s = sin(turn);
      vec2 east = mat2(c, s, -s, c) * dir;
      float u = 1. - acos(clamp(along, TANGENT, 1.)) / THETA;
      float ring = 1. - u * (SPREAD + (1. - SPREAD) * u);
      vec2 uv = vec2(.5 + .5 * east.x * ring, (east.y * ring + BACK) / (1. + BACK));
      vec4 cloud = texture2D(clouds, uv, -.6);
      vec2 land = texture2D(surface, uv, -.6).rg;
      float isLand = smoothstep(.45, .8, land.r);
      float away = length(g - noon * 174.) / 174.;
      float warm = exp(-away * away * mix(2.6, 1.1, gold));
      float lit = mix(cloud.g, cloud.b, smoothstep(.0, .13, height) * .4);

      vec3 beam = mix(vec3(.62, .45, .40), vec3(2.3, .96, .34), smoothstep(.04, .5, warm));
      beam = mix(beam, vec3(5., 1.5, .16), smoothstep(.4, .95, warm));
      beam *= day * mix(1., 1.35, gold);
      vec3 skylight = mix(vec3(.007, .012, .029), vec3(.030, .060, .145), day);

      float ripple = clamp(land.r / .3, 0., 1.);
      vec3 water = mix(vec3(.0012, .0035, .010), vec3(.002, .014, .050), day) * (.6 + .75 * ripple);
      water += day * vec3(.0, .045, .06) * smoothstep(.31, .45, land.r) * (1. - isLand);
      vec3 soil = mix(vec3(.0016, .003, .006), vec3(.0045, .0085, .014), day) * (.63 + 3.35 * max(land.r - .8, 0.));
      vec3 base = mix(water, soil, isLand);
      base += beam * lit * .005;

      float across = dir.x * noon.y - dir.y * noon.x;
      float width = mix(.16, .06, clamp(ground / 174., 0., 1.)) * (1. + .25 * gold);
      float path = exp(-across * across / (width * width)) * step(0., dot(dir, noon));
      float glint = path * exp(-max(depth, 0.) * mix(3.6, 1.6, gold)) * day;
      float spark = glint * lit * lit * (1. - isLand) * (.01 + 1.7 * ripple * ripple * ripple * ripple);
      base += vec3(6.2, 1.9, .12) * spark * smoothstep(.0, .22, spark);
      base += vec3(3.6, 1.12, .12) * land.g * mix(1.5, .5, day);

      vec3 earth = base * (1. - cloud.r) + cloud.r * beam * lit + skylight * cloud.a;
      // Thin edges beside the Sun carry its light forward.
      earth += beam * cloud.r * (1. - cloud.r) * 1.6 * warm * warm;
      if (night > .001) {
        // Cities warm the underside of the deck and lightning swells inside it.
        earth += night * vec3(.62, .2, .035) * texture2D(surface, uv, 3.5).g * cloud.r;
        vec2 near = (east * ground - strike.xy) / vec2(3.4, 2.9);
        earth += night * strike.z * vec3(.10, .145, .34) * exp(-dot(near, near)) * cloud.a * (.25 + cloud.a);
      }

      float haze = exp(-depth * mix(26., 13., warm));
      vec3 air = mix(vec3(.006, .05, .19), vec3(1.5, .42, .07), smoothstep(.55, 1., warm)) * day;
      earth = mix(earth, air, .62 * haze * mix(.3, 1., day));
      color = mix(color, earth, smoothstep(-aa, aa, depth));
    }

    // A thin shell of air. Blue away from the Sun, layered gold beside it.
    float h = max(-depth, 0.), below = max(depth, 0.);
    float arc = smoothstep(-.19, .02, height - .11 * beside);
    float blaze = exp(-beside * mix(40., 27., day));
    vec3 cool = vec3(.05, .5, 2.) * exp(-h * 600. - below * 520.);
    cool += vec3(.003, .075, .5) * exp(-h * 170. - below * 170.) + vec3(.0003, .0035, .022) * exp(-h * 36. - below * 60.);
    vec3 hot = mix(vec3(2.6, .5, .02), vec3(2.4, 1.05, .24), smoothstep(.0, .005, h));
    hot = mix(hot, vec3(.10, .26, .8), smoothstep(.005, .014, h));
    hot *= exp(-h * 190. - below * 300.);
    color += arc * mix(cool, hot * 1.3, blaze) * mix(1., .24, night);
    float glow = smoothstep(-.09, .0, height);
    color += seen * vec3(3.8, 1.72, .32) * exp(-r * 76.) + glow * vec3(.16, .05, .014) * exp(-r * 13.);

    // Airglow: a faint shell near 95 km seen edge-on.
    float skin = -depth - .027;
    color += night * vec3(.044, .055, .012) * (exp(-skin * skin * 90000.) + .32 * exp(-abs(skin) * 60.) * step(skin, 0.) + .16 * exp(-abs(skin) * 90.));

    float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5;
    color = max(vec3(0.), color + dither * (color * .018 + .00012));
    gl_FragColor = vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,g3="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function x3(n,e,t){let i=new ki,r=new Ts,s=new We(new Mt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let h=[s.geometry],u={depthBuffer:!1,type:mi},p={...u,minFilter:Dt,magFilter:St};function d(R,I,P={}){let D=new bt({vertexShader:g3,fragmentShader:R,uniforms:I,defines:P,depthTest:!1,depthWrite:!1});return h.push(D),D}function x(R,I,P=!0,D=0){s.material=I,R.texture.generateMipmaps=P&&R.texture.minFilter===Dt,n.setRenderTarget(R,D),n.render(i,r)}let v=64,m=v.toFixed(1),f={value:0},_=new ka(v,v,v,p);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=Kt;let y=d(h3,{layer:f},{SIZE:m});for(let R=0;R<v;R++)f.value=R,x(_,y,R===v-1,R);let g={value:_.texture},E=new rn(1024,704,u);x(E,d(u3,{noise:g,size:{value:new be(1024,704)}})),h.push(_,E);let M=e*2,S=Math.round(e*1.17),A=new rn(M,S,p),w=new rn(M,S,{...p,format:Jr});x(w,d(d3,{noise:g,extent:{value:e}}));let b=d(f3,{noise:g,weather:{value:E.texture},extent:{value:e}},{SIZE:m,STEPS:t}),T=8;A.scissorTest=!0;for(let R=0;R<T;R++){let I=Math.floor(S*R/T);A.scissor.set(0,I,M,Math.floor(S*(R+1)/T)-I),x(A,b,R===T-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let R of h)R.dispose();return{clouds:A,surface:w,extent:e,users:0}}var Zh=new WeakMap;function v3(n){let e=Zh.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),Zh.delete(n))}function pm(n,e=new H){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var Yh=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function y3(n,e=new H){let i=Math.floor(n/9.5),r=n-i*9.5,s=Qe.smoothstep(r,2,3.3)*(1-Qe.smoothstep(r,3.3,6.6)),[o,a]=Yh[(i*2%Yh.length+Yh.length)%Yh.length];return e.set(o,a,s)}function $h(n){let e=pm(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new H}},i=new bt({uniforms:t,vertexShader:p3,fragmentShader:m3,depthWrite:!1}),r=new We(new Mt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new be,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,h=Zh.get(c);if(!(o===c&&h?.extent>=l&&t.clouds.value===h.clouds.texture&&t.surface.value===h.surface.texture)){if(!h||h.extent<l){let u=x3(c,l,l>704?96:64);h&&(h.clouds.dispose(),h.surface.dispose(),u.users=h.users),Zh.set(c,h=u)}o||h.users++,o=c,t.clouds.value=h.clouds.texture,t.surface.value=h.surface.texture}},i.addEventListener("dispose",()=>{o&&v3(o),o=null}),n.add(r);function a(c,l){let h=Number.isFinite(l?.dawn)?Qe.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),y3(c,t.strike.value)),t.night.value=1-Qe.smoothstep(h,.08,.4),pm(h,e)}return{update:a,sun:e}}function Gt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new je,l=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=n[p].attributes.position.count}c.setIndex(u)}for(let h in s){let u=ym(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][p]);let x=ym(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function ym(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new tt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let p=0,d=h.count;p<d;p++)for(let x=0;x<t;x++){let v=h.getComponent(p,x);a.setComponent(p+u,x,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Ar=Math.PI*2,Wo=461329,dc=1579814,vd=662328,Kh=1127786,Nn=15115087,Wi=16764291,Gi=9391138,fc=4275002,Jh=2301730,pc=15125937;function Xs(n){let e=new Map;function t(c,l,h,u=0,p=0,d=0){let x=h.index?h.toNonIndexed():h;x.translate(u,p,d);let v=x.attributes.position,m=new Ue(l),f=new Float32Array(v.count*3),_=new Float32Array(v.count*2);for(let y=0;y<v.count;y++)m.toArray(f,3*y),_[y*2]=(v.getX(y)+v.getZ(y)*.38)/95,_[y*2+1]=(v.getY(y)+v.getZ(y)*.19)/95;x.setAttribute("color",new tt(f,3)),x.setAttribute("uv",new tt(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(x)}function i(c,l,h,u,p,d){let x=new gt(h.map(([v,m])=>new be(v,m)));t(c,l,new yn(x,{depth:p,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,u-p-d)}function r(c,l,h,u,p=8){let d=new Qn(h.map(x=>new H(...x)));t(c,l,new Vi(d,(h.length-1)*5,u,p))}function s(c,l,h,u,p,d,x,v=d,m=40){let f=new Ct(d,v,x,m).rotateX(Math.PI/2);t(c,l,f,h,u,p-x/2)}function o(c,l,h,u,p,d,x){t(c,l,new ei(d,x,8,d>25?56:28),h,u,p)}function a(c=!1){for(let[l,h]of e){let u=Gt(h),p=new We(u,l);if(n.add(p),c){let d=p.clone();d.scale.x=-1,n.add(d)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function bm(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new Hi(t);return r.colorSpace=zt,r.anisotropy=4,r}function _3(){let n=bm(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Ar/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Kt;let e=(t,i,r)=>new mt({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new dn({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new dn({vertexColors:!0})}}function Mm(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*Ar/8,p=u+(a?1:-1)*Ar/16,d=s*(h%2?.74:1),x=[d*Math.cos(u),d*Math.sin(u),0],v=[s*.29*Math.cos(p),s*.29*Math.sin(p),.4];c.push(0,0,s*.26,...a?x:v,...a?v:x)}let l=new je;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?Wi:Nn,l,t,i,r)}}function b3(n,{metal:e,shell:t,edge:i}){let r=Xs(n),s=v=>[...v.slice(1).reverse().map(([m,f])=>[-m,f]),...v],o=v=>new Rs(s(v).map(([m,f])=>new be(m,f))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,f,_]of[[a,-27,vd,7],[c,-15,pc,7]]){let y=o(v);r.plate(t,f,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let h=o(c).map(([v,m])=>[v*.944,m-12]);r.plate(t,dc,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([v,m])=>[v*.94,m-3]);r.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,f,_,y,g]of[[a,0,-22,10,Wo,t],[a,4,-14,2.7,Wi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Gi,e],[c,3,-9,3.4,Nn,e],[c,5,-7,1.25,Wi,e],[l,4,6,4,dc,e],[l,0,9,1.1,Gi,e]])r.wire(g,y,s(v).map(([E,M])=>[E,M+m,f]),_);r.wire(e,Nn,s(c).map(([v,m])=>[.944*v,m-12,2]),2.4),r.finish();let p=Xs(n),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],x=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];p.plate(t,vd,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,f,_,y]of[[24,-29,25,dc,t],[15,-14,13,Gi,e],[10,-8,8,pc,t],[1,-5,3,Wi,e],[0,-2,1,10344186,i],[20,-4,2,Nn,e],[39,-9,4,Gi,e]])p.wire(y,_,d.map(([g,E],M)=>[g+v*Math.min(1,M/3),E,m-(M===0?32:0)]),f);p.wire(e,Gi,x.map(([v,m])=>[v+18,m,-17]),12),p.wire(e,Wi,x.map(([v,m])=>[v+16,m,-6]),3),p.wire(e,Nn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),p.disc(e,Nn,702,-71,0,4,8,5,12),p.finish(!0)}function _m(n){let e=n==="attitude",t=n==="trim",i=bm(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;r.fillRect(-h/2,52*l,h,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Ar),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Ar/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=h?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),r.restore(),!e&&h&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new dn({map:i,color:new Ue(1.65,1.65,1.65)})}function M3(n,{metal:e,shell:t,edge:i,lamp:r}){let s=Xs(n),o=_m("trim");function a(f,_,y,g){s.disc(t,Wo,_,y,7,g+7,9,g+10),s.disc(e,Gi,_,y,12,g+4,6,g+7),s.rim(e,Wi,_,y,12,g+3,2.3),s.rim(e,Wo,_,y,13,g,1.55);let E=new We(new wi(g,64),f==="trim"?o:_m(f));return E.position.set(_,y,12.5),n.add(E),E}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,Nn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let f of[-1,1]){a("trim",293*f,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,Gi,f*_,y,5,4.3,5,5,12),s.disc(e,Wo,f*_,y,5.4,2,1,2,6)}s.finish();let u=new dt,p=Xs(u);p.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),p.disc(e,Wi,0,0,4,4,3,5,16),p.finish();let d=u.clone();u.position.copy(l.position),d.position.copy(h.position),n.add(u,d);let x=Xs(n),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];x.plate(e,Gi,v,12,18,5),x.plate(e,Wi,v,14,5,3),x.plate(t,dc,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];x.plate(e,Nn,m,12,16,5),x.plate(t,Kh,m,14,4,2);for(let f=0;f<3;f++){let _=364+28*f;x.disc(e,Wo,_,-313,19,12,4,13,24),x.rim(e,Nn,_,-313,19,9.5,1.8),x.cast(r,16777215,new _n(8,16,10).scale(1,1,.49),_,-313,19)}for(let[f,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){x.disc(e,Wo,f,_,y+2,20,3,21),x.disc(e,Gi,f,_,y+12,16,10,18);for(let g=0;g<20;g++){let E=Ar*g/20;x.cast(e,Nn,new ht(1.6,1.6,9).rotateZ(E),f+16.6*Math.cos(E),_+16.6*Math.sin(E),y+7)}x.rim(e,Wi,f,_,y+12,15.5,1.4),x.disc(e,Nn,f,_,y+12.5,14.3,2),x.wire(e,Gi,[[f-5,_+12,y+13],[f-2,_+5,y+13]],1)}return x.finish(!0),{needle:u,second:d,horizon:c}}function E3(n,{glove:e,metal:t}){let i=new H(278,42,10),r=new H(.61,-.51,.67).normalize(),s=new H(-.46,.65,.86).projectOnPlane(r).normalize(),o=new H().crossVectors(r,s),a=new Oe().makeBasis(o,r,s).setPosition(i),c=(m,f,_=0)=>new H(Math.sin(_)*f,m,Math.cos(_)*f).applyMatrix4(a);function l(m,f,_,y=0,g=Ar){let E=_.map(([S,A])=>new be(A,S)),M=new zi(E,Math.ceil(32*g/Ar),y,g);n.cast(m,f,M.applyMatrix4(a))}let h=(m,f,_)=>n.wire(t,Nn,m.map(([y,g])=>c(y,g,f).toArray()),_,6);l(e,fc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let p=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,pc,p,-.44,.97);for(let m of[-.44,.53])h(p,m,1.25);l(e,pc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,vd,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,f]of[[86,47],[120,50]])l(t,Nn,[[m-2,f-1],[m-1,f+1],[m+1,f+1],[m+2,f-1]]);let d=c(103,50.5);Mm(n,t,d.x,d.y,d.z,14,new Jt().setFromRotationMatrix(a));let x=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,x);for(let m of[-.4,-.32])h(x,m,.95);for(let m=0;m<4;m++){let f=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],g=[[289,f-9,8],[270,f,-19],[244+m*4,f,-29],[_+5,f-1,-22],[_,f-4,-7],[_+4,f-8,7]];n.wire(e,Jh,g,y,12),n.cast(e,fc,new _n(y,12,8).scale(1,.98,1.2),...g[5]),n.wire(e,fc,g.slice(1,5),y+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Jh,v,16,14),n.wire(e,fc,v.slice(1,4),17.2,14),n.cast(e,fc,new _n(15.9,16,12),...v[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function w3(n,e){let{shell:t,glove:i,metal:r}=e,s=Xs(n);s.plate(t,dc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Gi,0,0,7,59,41,56),s.disc(t,Kh,0,0,21,51,15,60),s.rim(r,Nn,0,0,21,48.5,4.4),s.disc(i,Jh,0,0,22,44,6),s.rim(r,Wi,0,0,22,43,1.3),Mm(s,r,0,0,23,32),s.finish();let o=Xs(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Jh,a,2,20,9),o.plate(r,Nn,a,8,5,5),o.plate(t,Kh,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,Nn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,pc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,Wi,new _n(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Kh,new _n(20,24,12).scale(1,.42,.76),234,98,-2),E3(o,e),o.finish(!0)}function Em(n){let e=new dt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new dt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=_3();b3(e,i);let r=M3(e,i);w3(t,i),n.add(e);function s(o,a,c){let l=Qe.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Ar*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var Am={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},eu=n=>Object.freeze({...Am,...n}),mc=eu({}),qs=n=>eu({mode:"training",...n}),jh=n=>eu({mode:"rehearsal",...n}),Qh=n=>[n,n],wm=2,S3=["contain","outcome","solved"];function T3(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>eu({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===wm?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===wm?"":"A"});default:return mc}}var Sm={approved:Qh(qs({receipt:"Pending"})),pair:Qh(qs({receipt:"AB"})),extra:[qs({receipt:"AB",releasing:"C"}),qs({receipt:"AB",blocked:"C"})],queue:Qh(qs({held:"A",counter:"A",receipt:"Pending"}))},Tm=qs({receipt:"A",counter:"A"}),A3=qs({receipt:"Empty",blocked:"A"});function R3(n,e){return n==="contain"?jh({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?jh({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?jh({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?jh({blocked:"B",counter:"A",receipt:"A"}):mc}function Rm(n,e,t){let i=Qh(mc),r=mc,s=S3.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?T3(t[o],e?.row??1,!s):mc),s&&(r=R3(n,e?.policy))):Object.hasOwn(Sm,n)?i=Sm[n]:n==="comparison"&&e?.choice&&(i=[Tm,e.choice==="WITHDRAW"?A3:Tm]),{wings:i,spine:r}}var C3="ABC",$e={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},jr=17,I3=.42;function P3(n,e=new Float32Array(jr)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[$e.gate]=n.blocked?0:n.held?I3:1,e[$e.latch]=n.held?1:0,e[$e.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[$e.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=C3[i];e[$e.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[$e.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[$e.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[$e.clear+i]=n.retired===r?1:0}return e[$e.glow]=n.live?1:0,e[$e.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Rr=1.1,L3=n=>n*n*(3-2*n);function Cm(){let n=new Float32Array(jr),e=new Float32Array(jr),t=new Float32Array(jr),i=new Float32Array(jr),r=new Float32Array(jr),s=null,o=null,a=Rr;function c(){let u=!1,p=!1;for(let x=0;x<3;x++){let v=n[$e.travel+x],m=e[$e.travel+x];Math.min(v,m)<1.5&&Math.max(v,m)>1.5&&(u=!0),Math.abs(v-m)>.01&&(p=!0)}let d=(x,v,m)=>{i[x]=v,r[x]=m};for(let x=0;x<jr;x++)d(x,.1,.6);e[$e.gate]>n[$e.gate]?d($e.gate,0,.34):d($e.gate,u?.8:0,u?1:.46),e[$e.latch]>n[$e.latch]?d($e.latch,p?.62:.1,p?1:.5):d($e.latch,0,.3);for(let x=0;x<3;x++){let v=e[$e.lids+x]>n[$e.lids+x];d($e.lids+x,v?.04:.5,v?.46:.94);let m=Math.min(n[$e.travel+x],e[$e.travel+x])>=1.9;if(d($e.travel+x,m?0:.2,m?.42:.92),d($e.clear+x,.12,.84),x<2){let f=e[$e.stamps+x]>n[$e.stamps+x];d($e.stamps+x,f?.46:0,f?1:.46)}}}function l(u,p=!1){if(u===o&&!(p&&a<Rr))return!1;o=u;let d="";for(let v in Am)d+=u[v]+"|";if(d===s&&!(p&&a<Rr))return!1;let x=s===null;return d!==s&&(n.set(t),P3(u,e),s=d,a=0,c()),(x||p)&&(t.set(e),a=Rr),!0}function h(u){if(a>=Rr)return!1;a=Math.min(Rr,a+Math.max(0,u));let p=a/Rr;for(let d=0;d<jr;d++){let x=a>=Rr?1:Math.min(1,Math.max(0,(p-i[d])/(r[d]-i[d])));t[d]=x===1?e[d]:n[d]+(e[d]-n[d])*L3(x)}return!0}return{aim:l,advance:h,values:t,settled:()=>a>=Rr}}var Zo=Math.PI*2,{lerp:an,smoothstep:Xi}=Qe,_c=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function gc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var Lm=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ti(n,e,t){let[i,r,s]=_c[n],o=gc(r,e),a=gc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[gc(i,e),an(o,a,t),Lm(n,e)+c]}var qo=Math.atan(.57),Zs=Math.cos(qo),es=Math.sin(qo),$o=.66,ti=.74,Yo=n=>1.867+.57*n,Ad=Yo(ti)+.1,Ed=1.471,wd=.1353,Im=.58,Pm=1.205,rr=(n,e,t,i=0)=>({color:new Ue(n),metal:e,rough:t,kind:i}),D3=0,F3=1,U3=2,N3=3,B3=4,st=rr(14194239,.97,.25),jt=rr(15908201,.97,.17),Si=rr(9064232,.94,.34),ir=rr(5922150,.9,.36),cn=rr(659483,.35,.62),Mn=rr(2830136,.84,.42),O3=rr(663911,.1,.24),yd=rr(14732192,.02,.36,N3),k3=rr(15983810,0,.5),H3={...O3,kind:F3},Dm={...Si,kind:B3},nu={...st,kind:U3};function xc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new tt(o,3)),n.setAttribute("finish",new tt(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function _d(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function z3(n){let{position:e}=n.attributes,{index:t}=n,i=new H,r=new H,s=new H,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var vc=n=>{let e=Gt(n);for(let t of n)t.dispose();return e};function Qt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new gt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new be(a,c)));return new yn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function qi(n,e,t,i=.004){let r=new gt(n.map(([s,o])=>new be(s,o)));return new yn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function V3(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new H;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function iu(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,g)=>y.map((E,M)=>E+g[M]/i),[0,0,0])),c=e?1:i,l=e?i:1,h=0,u=a.map((_,y)=>h+=y?Math.hypot(..._.map((g,E)=>g-a[y-1][E])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((g,E)=>{let M=0;for(let S=0;S<=l;S++){let A=g[(_+S)%i],w=g[(_+S+1)%i];if(r.push(...A),s.push(u[E],M),M+=Math.hypot(A[0]-w[0],A[1]-w[1],A[2]-w[2]),E&&S){let b=y+E*(l+1)+S,T=b-l-1;o.push(T-1,T,b-1,b-1,T,b)}}})}let p=new H,d=new H,x=new H,v=(_,y)=>_.fromArray(r,y*3);if(v(p,o[0]),v(d,o[1]),v(x,o[2]),d.clone().sub(p).cross(x.clone().sub(p)).dot(p.add(d).add(x).divideScalar(3).sub(new H(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let g=r.length/3;for(let S of n[_])r.push(...S),s.push(S[0],S[1]);v(p,g),v(d,g+1),v(x,g+2);let E=new H(...a[_]).sub(new H(...a[y])),M=d.clone().sub(p).cross(x.clone().sub(p)).dot(E)<0;for(let S=1;S<i-1;S++)o.push(g,g+(M?S+1:S),g+(M?S:S+1))}let f=new je;return f.setAttribute("position",new Pe(r,3)),f.setAttribute("uv",new Pe(s,2)),f.setIndex(o),f.computeVertexNormals(),f}var Sd=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*Zo/n),Math.sin(i*Zo/n))),tu=(n,e=96,t=0,i=Zo)=>new zi(n.map(([r,s])=>new be(r,s)),e,t,i).rotateX(Math.PI/2),Ys=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function yc(n,e){let t=new Mt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var G3={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function Td(n,e,t=.004){let i=e/6,r=e*.15;return vc(G3[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new ht(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var Fm=`
  const vec3 SUN = vec3(-.4848, .0437, -.8735);
  uniform vec3 mood;
  float lobe(float x, float w) { return exp(-x * x / (w * w)); }
  vec3 surroundings(vec3 d, float soft) {
    float w = .04 + .42 * soft, keep = sqrt(.06 / (.06 + .42 * soft));
    float dawn = mood.x, sunward = max(dot(d, SUN), 0.);
    vec3 limb = mix(vec3(.14, .30, .80), vec3(.40, .70, 1.32), min(1., dawn * 2.));
    limb = mix(limb, vec3(2.1, 1.12, .46), dawn * sunward * sunward);
    vec3 orbit = vec3(.003, .005, .013) + vec3(.012, .045, .10) * smoothstep(.05, -.35, d.y) * (.3 + .9 * dawn);
    orbit += limb * lobe(d.y + .02, w) * keep;
    orbit += vec3(1., .55, .22) * (.12 + 1.1 * dawn) *
      (pow(sunward, mix(220., 7., soft)) * mix(13., 2.2, soft) + .34 * pow(sunward, 4.));
    vec3 cabin = vec3(.010, .011, .016) + vec3(.105, .060, .030) * smoothstep(0., -.9, d.y);
    cabin += vec3(.34, .235, .15) * smoothstep(-.42, .75, d.y + .35 * d.x);
    cabin += vec3(1.75, 1.06, .56) * keep * lobe(length(d.xy - vec2(0., .1)) - .64, w) * (.30 + .70 * smoothstep(-.75, .7, d.y));
    cabin += vec3(.95, .52, .24) * keep * lobe(abs(d.x) - .9, w + .05) * lobe(d.y, .4);
    cabin *= mix(vec3(1.), vec3(.50, .19, .12), mood.y);
    return mix(cabin, orbit, smoothstep(.1 + w, -.1 - w, d.z));
  }`,Um=`
  float inked(float x, float halfWidth, float px) {
    return clamp((x + halfWidth) / px + .5, 0., 1.) - clamp((x - halfWidth) / px + .5, 0., 1.);
  }
  float comb(float x, float fill) {
    float px = max(fwidth(x), 1e-5);
    float k = abs(fract(x) - .5);
    return mix(inked(.5 - k, fill * .5, px), fill, smoothstep(.4, 1., px));
  }
  // Two crossed squares, the eight-point star used throughout the station.
  float khatam(vec2 p) {
    p = abs(p);
    return min(max(p.x, p.y), (p.x + p.y) * .70711);
  }
  float speck(vec2 p) {
    p = fract(p * vec2(.1734, .2371));
    p += dot(p, p.yx + 27.19);
    return fract(p.x * p.y * 3.17);
  }`,W3=`
  float kind = floor(vFinish.z + .5);
  vec2 cut = vPanel;
  float pxMetal = max(length(fwidth(vPanel)), 1e-5);
  float brushed = 1.;
  // Samples on an edge read past the triangle, so nothing here may go negative.
  diffuseColor.rgb = max(diffuseColor.rgb, .0005);
  metalnessFactor = clamp(vFinish.x, 0., 1.);
  roughnessFactor = clamp(vFinish.y, .1, 1.);
  vec3 leaf = vec3(.78, .40, .115);
  if (kind < .5) {
    // Lathe and grinding marks, visible only at arm's length.
    float near = 1. - smoothstep(.0012, .006, pxMetal);
    if (near > 0.) {
      float a = speck(vec2(floor(cut.y * 900.), 3.)), b = speck(vec2(floor(cut.y * 2100.), floor(cut.x * 24.)));
      // Polished gold keeps only a trace of the grain that matt steel shows.
      near *= .22 + .78 * smoothstep(.26, .36, roughnessFactor);
      brushed = mix(1., .76 + .28 * a + .20 * b, near);
      roughnessFactor *= mix(1., .86 + .3 * a, near);
    }
  } else if (kind < 1.5) {
    float cell = fract(cut.x * 8. + .5) - .5;
    vec2 p = vec2(cell * .266, (cut.y - .5) * .043);
    float px = max(length(fwidth(p.yy)), 1e-5) + .0001;
    float wave = .0158 * cos(3.14159 * cell);
    float s = khatam(p);
    float line = inked(abs(p.y) - wave, .0012, px) * step(.0165, s);
    line = max(line, inked(s - .0128, .0016, px));
    line = max(line, clamp((.0052 - khatam(p)) / px + .5, 0., 1.));
    line = max(line, clamp((.0040 - length(vec2(.133 - abs(p.x), p.y))) / px + .5, 0., 1.));
    vec2 grain = vec2(cut.x * 900., cut.y * 15.);
    float fleck = smoothstep(.965, .99, speck(floor(grain))) * (1. - smoothstep(.0012, .004, px));
    diffuseColor.rgb *= .8 + .35 * speck(floor(grain * .31) + 9.) * (1. - smoothstep(.0015, .004, px));
    line = max(line, fleck * .7);
    diffuseColor.rgb = mix(diffuseColor.rgb, leaf, line);
    metalnessFactor = mix(metalnessFactor, .96, line);
    roughnessFactor = mix(roughnessFactor, .24, line);
  } else if (kind < 2.5) {
    // A pierced screen. The straps keep a lit upper edge over a dark well.
    vec2 p = cut / .044;
    float px = max(length(fwidth(p)) * .7, 1e-4);
    float d = abs(khatam(fract(p) - .5) - .3535);
    float lit = abs(khatam(fract(p + vec2(.02, -.045)) - .5) - .3535);
    float strap = clamp((.052 - d) / px + .5, 0., 1.);
    float shade = clamp((.052 - lit) / px + .5, 0., 1.);
    strap = mix(strap, .4, smoothstep(.25, .7, px));
    diffuseColor.rgb = mix(vec3(.004, .006, .011) * (1. - .7 * shade), diffuseColor.rgb * (.55 + .45 * shade), strap);
    metalnessFactor = mix(.2, metalnessFactor, strap);
    roughnessFactor = mix(.8, roughnessFactor, strap);
  } else if (kind < 3.5) {
    float near = 1. - smoothstep(.0012, .004, pxMetal);
    if (near > 0.) {
      // Fine crackle in the glaze, from the distance between nearest cells.
      vec2 p = vRest.xy * 62. + vRest.z * vec2(31., 47.), cell = floor(p);
      float first = 9., second = 9.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 q = cell + vec2(x, y);
        vec2 to = q + vec2(speck(q), speck(q + 17.)) - p;
        float l = dot(to, to);
        if (l < first) { second = first; first = l; } else second = min(second, l);
      }
      float crack = 1. - smoothstep(.0, .05, sqrt(second) - sqrt(first));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .22, .10), crack * near * .55);
    }
  } else {
    // A chased bronze plate with one lapis star let into it.
    vec2 p = cut;
    float px = max(length(fwidth(p.yy)), 1e-5) + .0001, s = khatam(p);
    float stone = clamp((.0300 - s) / px + .5, 0., 1.);
    float line = max(inked(s - .0312, .0021, px), inked(s - .0200, .0008, px));
    line = max(line, clamp((.0072 - khatam(p)) / px + .5, 0., 1.));
    line = max(line, inked(s - .0405, .0009, px) * .8);
    vec2 q = abs(p);
    line = max(line, inked(max(q.x - .0455, q.y - .0575), .0010, px));
    diffuseColor.rgb = mix(diffuseColor.rgb * .62, vec3(.004, .016, .115), stone);
    metalnessFactor = mix(metalnessFactor, .1, stone);
    diffuseColor.rgb = mix(diffuseColor.rgb, leaf, line);
    metalnessFactor = mix(metalnessFactor, .97, line);
    roughnessFactor = mix(roughnessFactor, .22, line);
  }`;function bd(n,{exterior:e=!1,iris:t=!1}={}){let i=new mt({vertexColors:!0});return(e||t)&&(i.side=pn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 finish;
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        #ifdef IRIS
          attribute vec4 blade;
          uniform vec2 aperture;
          // Leaf, position across it, position along it, and drop of the lip.
          vec3 leafAt(float across, float along, float drop, float open) {
            float r = mix(open, .336, along);
            float turn = 2.35 * (r - open) + .7 * (r - .336);
            float a = turn + (blade.x + across) * .7853982;
            float rise = smoothstep(0., .13, r) * (.0075 - .013 * across) + .010 * (1. - r / .336);
            return vec3(r * cos(a), r * sin(a), rise - drop);
          }
        #endif`).replace("#include <beginnormal_vertex>",`
        vec3 objectNormal = normal;
        vPanel = uv;
        vFinish = finish;
        vRest = position;
        #ifdef IRIS
          float hand = position.x < 0. ? -1. : 1.;
          float open = hand < 0. ? aperture.x : aperture.y;
          vec3 leafPoint = leafAt(blade.y, blade.z, blade.w, open);
          vec3 leafAcross = leafAt(blade.y + .02, blade.z, blade.w, open) - leafPoint;
          vec3 leafAlong = leafAt(blade.y, blade.z + .02, blade.w, open) - leafPoint;
          objectNormal = cross(leafAlong, leafAcross);
          objectNormal = normalize(objectNormal + vec3(0., 0., 1e-7));
          float cosToe = ${Math.cos($o).toFixed(6)}, sinToe = ${Math.sin($o).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${ti.toFixed(4)} * hand, ${Ad.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${Fm}
        ${Um}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${W3}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        #ifndef EXTERIOR
          // The deck lamps are strongly coloured. Metal answers in its own hue,
          // which keeps gold from turning green, and close lamps never clip.
          vec3 weigh = vec3(.35, .45, .20);
          vec3 own = material.specularColor / max(dot(material.specularColor, weigh), .001);
          float glint = dot(reflectedLight.directSpecular, weigh);
          reflectedLight.directSpecular = mix(reflectedLight.directSpecular, own * glint, .88 * metalnessFactor) / (1. + .9 * glint);
          float wash = dot(reflectedLight.directDiffuse, weigh);
          reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, diffuseColor.rgb / max(dot(diffuseColor.rgb, weigh), .001) * wash, .6) / (1. + 1.2 * wash);
        #endif`).replace("#include <lights_fragment_maps>",`
        #ifdef EXTERIOR
          #include <lights_fragment_maps>
        #else
          vec3 worldNormal = inverseTransformDirection(geometryNormal, viewMatrix);
          vec3 mirror = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix);
          radiance += surroundings(mirror, material.roughness) * brushed;
          iblIrradiance += mix(vec3(.16, .11, .075), vec3(.13, .17, .26), worldNormal.y * .5 + .5) * (1. - .55 * mood.y);
        #endif`)},i}var ru=6;function X3(n){return new bt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${ru}];
      uniform vec3 runner[${ru}];
      varying vec3 tint, runs;
      varying vec2 lit, strip;
      void main() {
        tint = color;
        lit = level[int(channel + .5)];
        runs = runner[int(channel + .5)];
        strip = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec3 tint, runs;
      varying vec2 lit, strip;
      uniform vec3 mood;
      void main() {
        float px = max(fwidth(strip.x), 1e-5);
        float dash = clamp((.0145 - abs(fract(strip.x / .045) - .5) * .045) / px + .5, 0., 1.);
        dash = mix(dash, .62, smoothstep(.015, .04, px));
        // A report carries a brighter length of rail with it.
        float wake = runs.y * exp(-abs(strip.x - runs.x) / .055);
        vec3 light = tint * (lit.x * mix(1., mix(.07, 1.15, dash), lit.y) + wake * 1.8);
        light = mix(light, vec3(light.b * .55, light.b * .13, light.b * .045), mood.y * .86);
        gl_FragColor = vec4(light, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function q3(n){return new bt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:pn,forceSinglePass:!0,vertexShader:`
      attribute vec4 form;
      uniform vec2 breath;
      varying vec2 panel;
      varying vec4 edge;
      varying vec3 eye, axis, place;
      void main() {
        vec3 p = position;
        p.z += breath.y * uv.x * uv.x * sin(breath.x * .62 + floor(form.w) * .74);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        eye = -mv.xyz;
        axis = normalMatrix * normal;
        place = (modelMatrix * vec4(p, 1.)).xyz;
        panel = uv;
        edge = form;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 panel;
      varying vec4 edge;
      varying vec3 eye, axis, place;
      ${Fm}
      ${Um}
      vec3 toWorld(vec3 v) { return (vec4(v, 0.) * viewMatrix).xyz; }
      void main() {
        float t = clamp(panel.x, 0., 1.), lead = edge.x, trail = edge.y, s = edge.z;
        float dawn = mood.x, alert = mood.y;
        vec3 V = normalize(eye), N = normalize(axis);
        if (dot(N, V) < 0.) N = -N;
        float facing = min(dot(N, V), 1.), graze = 1. - facing;

        // Gradients of the two edge distances across the surface, in view space.
        vec3 dx = -dFdx(eye), dy = -dFdy(eye);
        vec3 ax = cross(dy, N), ay = cross(N, dx);
        float area = dot(dx, ax);
        area = abs(area) < 1e-12 ? 1e-12 : area;
        vec3 inLead = (ax * dFdx(lead) + ay * dFdy(lead)) / area;
        vec3 inTrail = (ax * dFdx(trail) + ay * dFdy(trail)) / area;
        float pxLead = max(fwidth(lead), 1e-5), pxTrail = max(fwidth(trail), 1e-5);

        float thick = mix(.0105, .0034, sqrt(t));
        vec3 depth = -(V - N * facing) * thick * 1.45;
        float farLead = lead + dot(inLead, depth), farTrail = trail + dot(inTrail, depth);
        float body = clamp(lead / pxLead + .5, 0., 1.) * clamp(trail / pxTrail + .5, 0., 1.);

        // From across the deck the rim keeps half a pixel and gives up light.
        float wl = max(thick * .36, .5 * pxLead), wt = max(thick * .22, .32 * pxTrail);
        float rimLead = inked(lead - wl, wl, pxLead), rimTrail = inked(trail - wt, wt, pxTrail) * .8;
        float rim = max(rimLead, rimTrail);
        float farRim = max(inked(farLead - wl, wl * .3, pxLead), inked(farTrail - wt, wt * .34, pxTrail)) * body * (1. - rim);
        float bleed = body * (exp(-max(lead, 0.) / .019) + .7 * exp(-max(trail, 0.) / .015));

        // The quill, its barbs and their barbules, then an etched star field.
        float chord = fract(edge.w);
        float c = (panel.y - .34 * (1. - .4 * t)) * chord, reach = abs(c);
        float quill = .0054 * (1. - t) * (1. - t) + .0005;
        float shaft = inked(c, quill, max(fwidth(c), 1e-5)) * (1. - smoothstep(.72, .96, t)) * body;
        float close = 1. - smoothstep(.0007, .0030, max(fwidth(s), pxLead));
        float barb = comb((s - 1.3 * reach) / .0082, .22) * mix(.12, 1., close);
        float rib = comb((s - 1.3 * reach) / .0738, .030);
        float hair = close > .5 ? comb((s + 1.9 * reach) / .0029, .3) * (close * 2. - 1.) : 0.;
        vec2 star = vec2(s, c) / .044;
        float px = max(length(fwidth(star)) * .7, 1e-4);
        float etch = clamp((.026 - abs(khatam(fract(star) - .5) - .3535)) / px + .5, 0., 1.);
        etch = mix(etch, .08, smoothstep(.2, .6, px)) * smoothstep(.40, .08, t);

        // Sunrise crosses the wings from the Sun's side.
        float warm = smoothstep(0., 1., dawn * 5.1 - 2.95 - place.x * .62);
        vec3 fire = vec3(1.75, .66, .13), ice = vec3(.055, .43, 1.28);
        vec3 light = mix(ice * (.5 + .5 * min(1., dawn * 2.)), fire, warm);
        light = mix(light, mix(vec3(.55, 1.15, 1.75), vec3(2.2, 1.35, .62), warm), smoothstep(.55, 1., t) * .8);
        float wave = mood.z * .62 - 1.0 * (s + abs(place.x) * .35);
        wave = mood.z < 15.9 ? exp(-wave * wave * 9.) * smoothstep(0., .4, mood.z) : 0.;
        vec3 ember = vec3(.46, .100, .026) * (1. - .75 * t) + vec3(.010, .034, .075);
        light = mix(light, ember, alert * .94) + fire * wave * .7;

        vec3 mirror = toWorld(reflect(-V, N));
        vec3 seen = surroundings(mirror, .05);
        float fresnel = .035 + .965 * pow(graze, 5.);
        float ahead = max(dot(-toWorld(V), SUN), 0.);
        float through = (.55 * pow(ahead, 14.) + .10 * pow(ahead, 4.)) * dawn * (1. - alert);
        float within = smoothstep(.5, 1., dawn) * warm;

        float cover = body * (.30 + .40 * graze * graze);
        vec3 lit = cover * vec3(.0007, .0032, .0105);
        lit += body * seen * fresnel * .8;
        lit += light * body * (.27 * bleed + .040 * barb + .20 * rib + .05 * barb * hair + .13 * etch + .30 * farRim);
        lit += fire * body * (through * (.05 + 1.5 * bleed + .8 * barb) + within * (.030 + .26 * bleed + .16 * barb + .12 * etch));

        // Light gathers at the rolled edge, strongest where it faces the Sun.
        vec3 inward = normalize((rimLead > rimTrail ? inLead : inTrail) + vec3(1e-6));
        float q = clamp(rimLead > rimTrail ? lead / wl - 1. : trail / wt - 1., -1., 1.);
        vec3 roll = toWorld(normalize(N * sqrt(1. - q * q * .9) + inward * q));
        float sunny = max(dot(-toWorld(inward), SUN), 0.) * warm;
        float power = (rimLead > rimTrail ? 1.35 : .95) * (.80 + .75 * graze) * (1. + 1.2 * sunny + .5 * within);
        vec3 rolled = light * power * (1.15 - .45 * q * q) + .25 * surroundings(reflect(-toWorld(V), roll), .1);
        lit = mix(lit, rolled, rim);
        cover = mix(cover, 1., rim * .9);
        lit += light * .14 * (1. - body) * exp(min(min(lead, trail), 0.) / .0036);

        float side = clamp(c / quill, -1., 1.);
        vec3 metal = vec3(.80, .43, .13) * (surroundings(mirror + vec3(0., -side * .7, 0.), .16) + .05) + light * .08;
        lit = mix(lit, metal, shaft);
        cover = mix(cover, 1., shaft);

        gl_FragColor = vec4(max(lit, 0.), cover);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Y3(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(v,m,f)=>v.map((_,y)=>_+m[y]*f),s=v=>{let m=Math.hypot(...v)||1;return v.map(f=>f/m)},o=[0,1].map(v=>Array.from({length:97},(m,f)=>Ti(n,f/96,v)).flat());function a([v,m,f],_){let y=1/0;for(let g=3;g<_.length;g+=3){let E=v-_[g-3],M=m-_[g-2],S=f-_[g-1],A=_[g]-_[g-3],w=_[g+1]-_[g-2],b=_[g+2]-_[g-1],T=Math.min(1,Math.max(0,(E*A+M*w+S*b)/(A*A+w*w+b*b)));y=Math.min(y,(E-A*T)**2+(M-w*T)**2+(S-b*T)**2)}return Math.sqrt(y)}let c=[],l=[],h=[],u=[],p=0,d=null;for(let v=0;v<=t+1;v++){let m=Math.min(1,v/t),f=v>t,_=s(r(Ti(n,Math.min(1,m+.004),.5),Ti(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ti(n,m,.34);d&&(p+=f?i:Math.hypot(...r(y,d,-1))),d=y;let g=Math.max(4e-4,Math.hypot(...r(Ti(n,m,0),Ti(n,m,1),-1)));e.forEach((E,M)=>{let S=E<0?0:E>1?1:E,A=Ti(n,m,S),w,b;if(S!==E){let R=r(A,Ti(n,m,E<0?.3:.7),-1),I=R[0]*_[0]+R[1]*_[1]+R[2]*_[2];A=r(A,s(r(R,_,-I)),i)}f&&(A=r(A,_,i)),w=a(A,o[0])*(E<0||f?-1:1),b=a(A,o[1])*(E>1||f?-1:1);let T=c.length/3;if(c.push(...A),l.push(m,S),h.push(w,b,p,n+g),v<=t&&M<e.length-1){let R=T+e.length;u.push(T,T+1,R,R,T+1,R+1)}})}let x=new je;return x.setAttribute("position",new Pe(c,3)),x.setAttribute("uv",new Pe(l,2)),x.setAttribute("form",new Pe(h,4)),x.setIndex(u),x.computeVertexNormals(),x}function Z3(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(h=>new Ue(h)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let h=0;h<=c;h++){let u=h/c;e.forEach((p,d)=>{let x=Ti(n,u,p),v=i.length/3;d>10&&(x[2]-=.4*Math.sin(Math.PI*p)*(Ti(n,u,0)[1]-Ti(n,u,1)[1])),i.push(...x),r.push(u,p),s.push(...t[d].toArray()),h<c&&d<a-1&&o.push(v,v+1,v+a,v+a,v+1,v+a+1)})}let l=new je;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(r,2)),l.setIndex(o),l.computeVertexNormals(),xc(l,rr(16777215,.39,.3)),l.setAttribute("color",new Pe(s,3)),l}function $3(){let n=[];for(let e of[-1,1])_c.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*gc(t,c),y:gc(i,c),z:Lm(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var Qr=(n,e,t=0,i=0,r=0)=>n.rotateZ(qo).translate(e+t*Zs-i*es,Yo(e)+t*es+i*Zs,r);function Md(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,h])=>{let u=a?ti+h/Math.tan($o)+l*es+c:o;return[u-l*es,Yo(u)+l*Zs,h]});return iu([s(e,i,.021),s(t,r,-.021)])}var Xo=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function K3(n,e){let t=d=>d.rotateY(-$o).translate(ti,Ad,0);for(let[d,x,v,m,f]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,g)=>n(y,Md(g,d,x,v,m));_(Mn,Xo(.043,.008,-.046)),_(Si,Xo(.021,-.046,-.064)),_(cn,Xo(.03,.0105,.004));for(let y of[-.0385,.0385])_(st,Sd(8,(g,E)=>[y+.0078*g,.0115+.0078*E])),_(jt,Xo(y*.56+.0022,.0135,.008,y*.56-.0022));e(Md(Xo(.0046,.015,.008),d,x,v,m),12906751,f),e(Md(Xo(.0125,.013,.008),d,x,v,m),2066120,f)}for(let d=0;d<26;d++){let x=.16+d*.044;Math.abs(x-ti)>.075&&n(d%4?Si:jt,Qr(new ht(.0036,.0085,.004),x,0,.0285,.012)),Math.abs(x-ti)>.075&&n(d%4?Si:jt,Qr(new ht(.0036,.0085,.004),x,0,-.0285,.012))}for(let d of[.175,.385,1.12,1.235]){n(st,Qr(Qt(.026,.112,.088,.004),d,0,0,-.022));for(let x of[-.047,.047])n(jt,Qr(new Ct(.0065,.0075,.008,10).rotateX(Math.PI/2),d,0,x,.025))}let i=(d,x,v=80)=>n(d,t(tu(x,v)));i(ir,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(st,Ys(.3855,.064,.019,-62,198,11)),i(cn,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(jt,Ys(.3605,.0625,.003,-20,200,4)),i(H3,[[.358,.061],[.318,.061]]),i(jt,Ys(.3158,.0625,.0028,-20,200,4)),i(cn,[[.3135,.061],[.313,.05],[.3105,.05]]),i(st,Ys(.3042,.056,.009,10,232,7)),i(Si,[[.2995,.052],[.2995,.017]]),i(cn,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(ir,[[.2995,-.017],[.2995,-.078]],56),i(st,Ys(.3065,-.082,.0095,130,340,5),56),i(Mn,[[.314,-.088],[.366,-.09]],56),i(st,Ys(.374,-.09,.0125,178,388,5),56);for(let d=0;d<16;d++){let x=Zo*(d+.5)/16,v=d%2===0;n(v?st:Si,t(Qt(.017,v?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(x))),v&&n(jt,t(new Ct(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(x)))}let r=176*Math.PI/180;n(Mn,t(tu([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let d of[-.036,.036])n(st,t(tu(Ys(.445,d,.0058,-100,190,5),48,-r/2,r)));for(let d of[-1,1]){let x=(v,m,f,_)=>n(v,t(new Ct(m,m,f,28).rotateX(Math.PI/2).translate(d*.431,0,_)));x(ir,.046,.15,-.004),x(st,.049,.012,.058),x(Mn,.036,.012,.072),x(jt,.025,.014,.078),x(cn,.01,.016,.0785),x(st,.04,.012,-.082)}n(Mn,Qt(.15,.058,.29,.006).translate(ti,1.914,-.055)),n(st,Qt(.158,.012,.296,.003).translate(ti,1.944,-.055));let s=(d,x,v,m,f)=>n(d,Qt(x,v,m,.004).translate(ti,1.9,f));s(st,.316,.082,.034,.098),s(Mn,.3,.066,.012,.112),s(cn,.196,.034,.004,.1185);for(let d=-4;d<=4;d++)n(d%4?Si:jt,new ht(.0026,d%4?.007:.012,.003).translate(ti+d*.0195,1.9245,.119));let o=(d,x,v,m,f,_,y,g=.003)=>n(d,Qr(Qt(x,v,m,g),Ed,f,_,y));o(Mn,.436,.196,.094,0,0,-.034,.008),o(cn,.404,.16,.006,0,0,.0165,.001);for(let d of[-.0855,.0855])o(st,.44,.021,.052,0,d,.042,.005),o(Si,.42,.008,.03,0,d*.86,.036);for(let d of[-.2095,.2095])o(st,.021,.18,.052,d,0,.042,.005);for(let d of[-wd/2,wd/2])o(Si,.0105,.15,.034,d,0,.036);for(let d of[-1,1])for(let x of[-1,1])o(jt,.056,.012,.084,d*.196,x*.0995,.034,.003),o(jt,.012,.052,.084,d*.2235,x*.0795,.034,.003);let a=tu([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(st,Qr(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(ir,qi([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(st,qi([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(nu,qi([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(d,x,v,m,f)=>n(d,Qt(x,v,m,.003).rotateZ(-.34).translate(.236,2.137,f));l(st,.184,.072,.016,.016),l(cn,.168,.056,.006,.0235),n(Mn,Qr(Qt(.044,.062,.07,.004),.5,0,.071,.012)),n(st,Qr(new Ct(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let h=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],u=new Qn(h.map(d=>new H(...d))),p=(d,x,v,m,f)=>n(d,iu(u.getPoints(28).map((_,y)=>{let g=u.getTangent(y/28),E=Math.hypot(g.x,g.y),M=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([S,A])=>[_.x-g.y/E*(x*S*M+m*M),_.y+g.x/E*(x*S*M+m*M),_.z+v*A+f])})));p(Mn,.04,.034,0,0),p(st,.0062,.0062,.036,.028),p(Si,.0052,.0052,-.037,.026),n(Mn,qi([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(st,qi([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(nu,qi([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let d=0;d<_c.length;d++){let x=(v,m,f,_,y,g)=>n(v,iu(Array.from({length:4},(E,M)=>Sd(14,(S,A)=>{let w=.5-.5*S*g,b=Math.max(0,1-S*S),T=Ti(d,an(m,f+_*b,M/3),w);return[T[0],T[1],T[2]+A*y*(1-.25*M/3)]})),!0));x(st,0,.034,.03,.018,1.16),x(Si,.03,.044,.034,.0145,1.11),x(jt,.04,.046,.036,.0175,1.17)}}function J3(n,e){n(ir,qi([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(st,qi([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(Mn,qi([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(Dm,yc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new je;c.setAttribute("position",new Pe(a.flat(),3)),c.setAttribute("uv",new Pe(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=h=>o<0?h:h.reverse();t(st,c([i,r,a]));let l=(h,u,p,d)=>{let x=[0,1,2].map(v=>i[v]*h+r[v]*u+a[v]*p);return[x[0]+o*d*.75,x[1],x[2]+d*.65]};t(Mn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(st,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(ir,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(jt,iu([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>Sd(8,(h,u)=>[o+h*l,a,c+u*l])),!0));let s=(o,a,c,l,h,u,p=.004)=>n(o,Qt(a,c,l,p).translate(0,h,u));s(st,.252,.386,.11,2.031,.098,.008),s(Mn,.222,.358,.01,2.031,.1535),s(st,.206,.342,.006,2.031,.1575,.002),s(cn,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(nu,yc(.0615,.19).translate(o*.0625,1.968,.1625)),n(st,Qt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(st,Qt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(nu,yc(.03,.118).translate(o*.0785,2.133,.1625)),n(st,Qt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new ht(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new ht(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(st,qi([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(jt,new Is(.017).scale(1,1.35,1).translate(0,2.304,.034))}function j3(n,e){let t=(s,o,a,c)=>n(s,new Ct(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new ei(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new ei(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(cn,1.6,.085,.0425),t(st,1.571,.025,.095),t(Mn,1.54,.188,.201),t(st,1.552,.035,.311),t(ir,1.523,.045,.35),t(cn,1.42,.045,.369),t(Mn,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,cn],[1.493,.011,.373,jt],[1.387,.008,.392,st],[.97,.009,.406,st],[.26,.012,.406,st],[1.538,.014,.28,Si],[1.52,.009,.365,jt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=Zo*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?ir:st,new ht(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(cn,new ht(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new ht(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(ir,.21,.044,.426),e(new Ct(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Ct(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function Q3(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Ue,h=new Ue(7041152),u=new Ue(15775074);for(let d of[-1,1])for(let x=0;x<8;x++)for(let v=0;v<=t;v++)n.forEach((m,f)=>{let _=i.length/3,y=an(.31,.336,v/t),g=(x+Math.min(m,1))*Zo/8;if(i.push(d*(ti+y*Math.cos(g)*Math.cos($o)),Ad+y*Math.sin(g),y*Math.cos(g)*Math.sin($o)),r.push(x,m,Math.pow(v/t,.8),f?0:.0042),l.copy(f<3?u:h).multiplyScalar(e[f]).toArray(s,_*3),o.push(.93,f<3?.2:.37,D3),a.push(v/t*.3,m*.11),v<t&&f<n.length-1){let E=_+n.length;c.push(_,E,_+1,E,E+1,_+1)}});let p=new je;return p.setAttribute("position",new Pe(i,3)),p.setAttribute("normal",new Pe(i.map((d,x)=>x%3===2?1:0),3)),p.setAttribute("uv",new Pe(a,2)),p.setAttribute("color",new Pe(s,3)),p.setAttribute("finish",new Pe(o,3)),p.setAttribute("blade",new Pe(r,4)),p.setIndex(c),p}function eM(n){let e={report:[[yd,new As(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[st,new Ct(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[st,new _n(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[Mn,Qt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[st,Qt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[jt,V3(qi([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[jt,new Ct(.015,.015,.034,18).rotateX(Math.PI/2)],[cn,new Ct(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[jt,Qt(.046,.044,.02,.005)],[cn,new ht(.004,.03,.003).translate(0,0,.0095)]],lid:[[st,Qt(.1195,.146,.009,.003).translate(0,-.073,0)],[Dm,yc(.104,.128).translate(0,-.073,.0049)],[Mn,yc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[jt,new Ct(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[ir,Qt(.06,.03,.15,.003).translate(0,0,-.08)],[st,Qt(.152,.062,.014,.003)],[cn,Qt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[st,Qt(.108,.015,.014,.004).translate(.05,0,0)],[jt,new Ct(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[st,new Ct(.0275,.0275,.007,24).rotateX(Math.PI/2)],[yd,new wi(.0235,24).translate(0,0,.0037)],[cn,Td(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[jt,Qt(.102,.126,.01,.003)],[yd,Qt(.09,.114,.006,.002).translate(0,0,.0045)],[cn,Td(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,vc(a.map(([c,l])=>xc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new Wa(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new Kn(new H(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function su(n,{exterior:e=!1}={}){let t=new dt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:ru},()=>new be(1,0)),r=Array.from({length:ru},()=>new H),s={mood:{value:new H(.5,0,0)},aperture:{value:new be(.306,.306)},breath:{value:new be},level:{value:i},runner:{value:r}},o=[],a=[],c=B=>($,X)=>B.push(xc(X,$)),l=B=>($,X,re)=>{let le=$.index?$:xc($,cn),K=le.attributes.position.count,q=new Ue(X),pe=new Float32Array(K*3);for(let ge=0;ge<pe.length;ge+=3)q.toArray(pe,ge);le.setAttribute("color",new tt(pe,3)),le.setAttribute("channel",new Pe(new Float32Array(K).fill(re),1)),le.deleteAttribute("finish"),le.deleteAttribute("normal"),B.push(le)},h=[],u=[];if(K3(c(h),l(u)),e)for(let B=0;B<_c.length;B++)h.push(Z3(B));for(let B of h)o.push(_d(B),B);for(let B of u){let $=_d(B);$.attributes.channel.array.fill(B.attributes.channel.getX(0)+2),a.push($,B)}J3(c(o),l(a)),e||j3(c(o),l(a));for(let B of[-ti,ti])for(let[$,X]of[["A",-1],["B",1]])o.push(xc(Td($,.034).translate(B+X*.126,1.9,.119),k3));let p=o.filter(B=>z3(B)>.035),d=o.filter(B=>!p.includes(B)),x=p.reduce((B,$)=>B+$.index.count,0),v=new We(vc([...p,...d]),bd(s,{exterior:e})),m=B=>v.geometry.setDrawRange(0,B);if(v.onBeforeShadow=()=>m(x),v.onAfterShadow=()=>m(1/0),v.onBeforeRender=(B,$,X)=>m(X.parent||e?1/0:x),v.onAfterRender=()=>m(1/0),t.add(v),t.add(new We(vc(a),X3(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let f=[];for(let B=_c.length-1;B>=0;B--){let $=Y3(B);f.push(_d($),$)}let _=new We(vc(f),q3(s)),y=new We(Q3(),bd(s,{iris:!0}));t.add(y,_);let{batch:g,make:E}=eM(bd(s));t.add(g);let M=[-1,1,0].map(B=>({sign:B,motion:Cm(),reports:[...B?"ABC":"AB"].map($=>[E("report"),E("tag"+$)]),latch:E("latch"),stamps:["A","B"].map($=>E("stamp"+$)),lids:B?[0,1,2].map(()=>E("lid")):[E("lid")],bead:B?E("bead"):null,bar:B?null:E("bar"),tray:B?null:E("tray")})),S=new Oe,A=new H,w=new H,b=new Jt,T=new un;function R(B,$,X,re,le=0,K=0,q=1){g.setVisibleAt(B,q>.002),!(q<=.002)&&(b.setFromEuler(T.set(K,0,le,"ZYX")),g.setMatrixAt(B,S.compose(A.set($,X,re),b,w.setScalar(q))))}function I({sign:B,reports:$,latch:X,stamps:re,lids:le,bead:K},q){let pe=B*qo,ge=B<0?0:1,xe=(Q,J,se,oe,ce,Me=0,Se=0,U=1)=>R(Q,B*(J+se*Zs-oe*es),Yo(J)+se*es+oe*Zs,ce,pe+B*Me,Se,U);s.aperture.value.setComponent(ge,an(0,.306,q[$e.gate]));let Ie=1.62*(1-q[$e.latch]),ze=B<0?Math.PI:0;T.set(0,ze,0),g.setMatrixAt(X,S.compose(A.set(B*(.5-.095*es),Yo(.5)+.095*Zs,.075),b.setFromEuler(T.set(0,ze,qo+Ie,"YXZ")),w.setScalar(1))),R(K,B*ti+q[$e.counter]*.076,1.9,an(.106,.124,q[$e.shown]));for(let Q=0;Q<3;Q++){let J=B*(Q-1)*wd,se=q[$e.lids+Q];if(xe(le[Q],Ed,J,.0725,.066,0,-2.55*se),Q>1)continue;let oe=q[$e.stamps+Q],ce=1-oe;xe(re[Q],Ed,J,.17*ce,.03+.13*ce,0,-.7*ce,Xi(oe,0,.35))}let N=r[ge?0:2];N.y=0;for(let Q=0;Q<3;Q++){let J=q[$e.travel+Q],se=q[$e.clear+Q],oe=J<1?an(.13,Im,J):J<2?an(Im,Pm,J-1):an(Pm,1.35,J-2),ce=Xi(J,.02,.22)*(1-Xi(J,2.5,2.95)),Me=Xi(se,0,.45),Se=Xi(se,.3,1),U=B*an(oe-.05*es*Me,.236,Se),C=an(Yo(oe)+.06*Me,2.137,Se),G=.075+.075*Me*(1-Se)+.012*Se;R($[Q][0],U,C,G,B*an(qo,-.34,Se),0,ce),R($[Q][1],U,C,G+.0355,0,0,ce),ce>.1&&!se&&(N.x=oe/Zs,N.y=ce)}let W=an(.1,1,q[$e.glow]),Y=ge?0:2;i[Y].set(W,q[$e.dash]),i[Y+1].set(W*an(.03,1,Xi(q[$e.gate],.05,.9)),q[$e.dash]),r[Y+1].copy(N)}function P({reports:B,latch:$,stamps:X,lids:re,bar:le,tray:K},q,pe){R(K,.163,1.768,.1,.57,0,pe),R(re[0],0,2.133+.0635,.186,0,-2.6*Math.max(q[$e.lids],q[$e.lids+1]),.86);let xe=.74*(1-q[$e.latch]);R($,-.078,1.846,.198,Math.PI/2+xe,0,.82*pe),R(le,.054,2.026,.176,an(Math.PI,Math.PI/2,q[$e.gate]),0,pe);for(let Ie=0;Ie<2;Ie++){let ze=q[$e.stamps+Ie],N=1-ze;R(X[Ie],0,2.133+.15*N,.17+.11*N,0,-.7*N,.86*Xi(ze,0,.35));let W=q[$e.travel+Ie],Y=q[$e.clear+Ie],Q=W<1?an(1.85,1.922,W):W<2?an(1.922,2.045,W-1):an(2.045,2.13,W-2),J=.82*Xi(W,.1,.8)*(1-Xi(W,2.4,2.9)),se=Xi(Y,0,.45),oe=Xi(Y,.3,1),ce=.163*oe,Me=.205+.06*se*(1-oe)-.058*oe;R(B[Ie][0],ce,an(Q,1.768,oe),Me,Math.PI/2-1*oe,0,J),R(B[Ie][1],ce,an(Q,1.768,oe),Me+.0355*.82,0,0,J)}i[4].set(pe*q[$e.glow]*.95+.05,q[$e.dash])}let D,O,V;function L(B,$,X,re,le=!1){let K=D===void 0?0:Math.max(0,B-D);if(D=B,$!==O||X!==V){O=$,V=X;let{wings:q,spine:pe}=Rm($.scene,$,X);M[0].host=q[0],M[1].host=q[1],M[2].host=pe}for(let q of M){let pe=q.motion.aim(q.host,le),ge=q.motion.advance(K);!pe&&!ge||(q.sign?I(q,q.motion.values):P(q,q.motion.values,q.host.mode==="idle"?0:1))}re&&s.mood.value.set(re.dawn,re.alert,re.homing),s.breath.value.set(le?0:B,le?0:.0035)}L(0,{scene:"deck"});let z={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},F=()=>M.every(B=>B.motion.settled());return{update:L,perches:$3(),settled:F,lens:z}}var Ko=[-1,1],ts=(n,e=.54,t=.33)=>new mt({color:n,metalness:e,roughness:t}),Rd=(n,e)=>new dn({color:new Ue(n).multiplyScalar(e)});function tM(n){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new je,l=a.reduce((f,_)=>f+_.attributes.position.count,0),h=a.reduce((f,_)=>f+(_.index?.count??_.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),p=new Float32Array(l*3),d=new Float32Array(l*3),x=new Float32Array(l*2),v=0,m=0;for(let f of a){p.set(f.attributes.position.array,3*v),d.set(f.attributes.normal.array,3*v),x.set(f.attributes.uv.array,2*v);let _=f.index?.count??f.attributes.position.count;for(let y=0;y<_;y++)u[m++]=v+(f.index?f.index.array[y]:y);v+=f.attributes.position.count,f.dispose()}c.setIndex(new tt(u,1)),c.setAttribute("position",new tt(p,3)),c.setAttribute("normal",new tt(d,3)),c.setAttribute("uv",new tt(x,2)),n.add(new We(c,o))}e.clear()}function r(o,a,c,l,...h){t(o,new ht(a,c,l),...h)}function s(o,a,c,l,h){t(o,new yn(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function nM(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new $t(e,128,128);r.magFilter=St,r.minFilter=Dt,r.wrapS=r.wrapT=Kt,r.generateMipmaps=!0,r.needsUpdate=!0;let s=ts(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function ou(n,e){let t=new gt;function i([r,s,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*r,-3.06):t.moveTo(u*r,-3.06),t.lineTo(u*s,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*s,-.28),t.lineTo(-u*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function iM(n){let e=new gt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new be(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new Fn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Nm(n){let e=new dt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=tM(e),o=ts(330774,.28,.64),a=ts(1516340),c=ts(2372426,.49,.39),l=nM(),h=ts(730712,.42,.25),u=ts(14722140,.68,.25),p=ts(9589549,.61),d=ts(15128506,.28),x=Rd(16756048,4.7),v=Rd(16750142,1.55),m=Rd(7333631,1.65),f=T=>new gt(T.map(([R,I])=>new be(R,I))),_=T=>[8+T,8+T,8+T,7.28+T,2.4+T*.32,4+T],y=T=>[10.94+T,10.16+T,9.93+T,9.45+T,6.6+T,5.11+T],g=(T,R,I,P,D,O,V)=>r(T,ou(R(I),R(P)),D,O,V),E=new dt;E.name="Simurgh \u2022 exterior twin receivers",E.scale.set(15.8,12.9,15.8),E.position.set(0,-19.35,3.28),e.add(E),su(E,{exterior:!0}),r(a,ou(_(.75),y(.2)),-.85,21.3,.07),r(l,ou(_(.21),y(.04)),.05,.98,.055),r(a,ou(_(.37),y(-.28)),.13,.12,.034),g(p,y,-.17,-.052,.147,.095,.017),g(u,_,.2,.32,.157,.2,.019),g(o,_,.01,.18,.11,1.05,.01),g(v,_,.055,.094,.133,.055,.007);for(let T=0;T<5;T++){let R=-1.46-3.34*T;g(c,_,.03,.85,R,.48,.044),g(p,_,.01,.27,R+.056,.5,.018),g(x,_,.068,.151,R+.082,.19,.01),g(u,_,.6,.66,R+.049,.08,.009);for(let I of Ko)i(a,.98,.52,.89,I*8.31,-2.74,R-.28),i(l,.67,.18,.91,I*8.23,-2.42,R-.28),i(x,.28,.064,.08,I*8.23,-2.7,R+.19)}for(let T of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,T);for(let R of[4.076,4.897])i(u,4.2,.053,.09,0,R,T+.12);for(let R=-2;R<=2;R++){let I=R===0?.67:.46,P=new yn(iM(I),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,R*.799,4.49,T+.13),i(R?l:v,.185,.185,.056,R*.799,4.49,T+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let T of Ko){let R=(P,D,O,V,L)=>r(P,f(D.map(([z,F])=>[T*z,F])),O,V,L),I=(P,D,O,V,L,z,F,B=0)=>i(P,D,O,V,L*T,z,F,B*T);R(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),R(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),R(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),R(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),R(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),I(c,9.7,.53,23.1,14.05,-3.18,-10.67),I(u,9.85,.072,.11,14.05,-3.04,.95),I(p,20.2,.089,.17,27.01,-1.25,-3.58,-.043),I(l,7.9,.43,.49,12.81,2.33,-.79),I(o,6.7,.61,.23,13.25,1.31,-.86),I(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let D=10.35+.34*P;I(P%4===0?v:x,.262,.173,.09,D,1.31,-.73),P%3===0&&I(l,.113,3.82,.22,D,-1.07,-.83),P%5!==0&&I(P%3?v:x,.166,.2,.08,D+.17,-2.45,-.76)}for(let P=0;P<40;P++){let D=18.4+.46*P,O=.41-.093*(D-18.4);P%9!==0&&I(P%5?v:x,.35,.108,.09,D,O,-3.62,-.093)}for(let P=0;P<8;P++){I(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),I(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)I((P+D)%3?x:v,.246,.168,.13,7.73+P*.84-D*.16,3.15+D*.78,-2.96)}R(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),I(p,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])I(x,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let D=9.99-.226*P,O=-1.95+.617*P;t(u,new Ct(.078,.084,.09,8).rotateX(Math.PI/2),T*D,O,.191),I(o,.088,.019,.027,D,O,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let T=-15;T<=15;T++){let R=.53*T;i(a,.45,7.1,.091,R,.52,-15.91),T%4===0&&i(p,.043,7.1,.057,R,.52,-15.83)}for(let[T,R,I,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(T,new Ct(R,R,I,64),0,P,-12.4);for(let T of Ko){i(l,.255,.81,.6,T*.92,-2.11,-12.39,T*.21);for(let R=0;R<2;R++){let I=-1.025-R*.32,P=T*(2.83-R*.17),D=new gt;D.moveTo(0,-1.98),D.bezierCurveTo(.24*T,I+.26,1.87*T,I-.98,P,I),D.bezierCurveTo(2.07*T,I-.99,.45*T,-1.47,0,-1.98),D.closePath(),r(u,D,-11.96-R*.26,.94,.051),r(d,D,-11.9-R*.26,.075,.015)}i(m,.69,.046,.12,T*.97,-1.805,-11.96)}t(h,new _n(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(u,f([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(h,f([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let T=0;T<27;T++){let R=-15+T*2;for(let I=0;I<8;I++)i(l,1.983,.085,1.981,I*2-7,-3.0425,R);for(let I of Ko){let P=I*7.69;i(a,.61,.181,1.983,P,-2.936,R),i(u,.09,.033,1.974,I*7.45,-2.842,R),i(v,.113,.071,.344,P,-2.829,R),R<0&&(i(c,.85,.47,1.99,P,-2.71,R),i(x,.132,.084,.436,I*7.259,-2.68,R))}}for(let T of Ko){for(let R of[4.08,4.79,6.86])i(p,.046,.02,38,T*R,-2.992,19);i(o,.62,.022,38,T*4.435,-2.991,19),i(u,.129,.045,9.45,T*.56,-2.993,-4.725),i(v,.052,.021,9.45,T*.56,-2.963,-4.725);for(let R=0;R<6;R++)i(c,.57,.26,6.31,T*6.64,-3.58,3.16+6.33*R),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*R+T*.54)}let M=24,S=new Mr(new ht(.424,.074,.781),x,M*2);S.name="Paired approach lights";let A=new Oe;for(let T=0;T<M;T++){let R=(T+.5)*38/M;for(let I of Ko){let P=I*4.435;i(p,.546,.052,.912,P,-2.963,R),S.setMatrixAt(T*2+(I>0?1:0),A.makeTranslation(P,-2.929,R))}}s(),e.add(S);let w=new Ue;function b(T){for(let R=0;R<M;R++){let I=(R/M+T*.56)%1,P=.76+1.65*Math.exp(-260*(I-.5)**2);w.setScalar(P),S.setColorAt(R*2,w),S.setColorAt(R*2+1,w)}S.instanceColor.needsUpdate=!0}return b(0),S.instanceColor.setUsage(Os),{update:b}}var au=class extends ki{constructor(){super();let e=new ht;e.deleteAttribute("uv");let t=new mt({side:bn}),i=new mt,r=new Qi(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new We(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Mr(e,i,6),a=new fn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new We(e,Jo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new We(e,Jo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new We(e,Jo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new We(e,Jo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new We(e,Jo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new We(e,Jo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Jo(n){return new tc({color:0,emissive:16777215,emissiveIntensity:n})}var jo=class n extends We{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Zt;let i=this,r=t.color!==void 0?new Ue(t.color):new Ue(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Mi,u=new H,p=new H,d=new H,x=new Oe,v=new H(0,0,-1),m=new ot,f=new H,_=new H,y=new ot,g=new Oe,E=this.camera,M=new rn(s,o,{samples:l,type:tr}),S=new bt({name:c.name!==void 0?c.name:"unspecified",uniforms:zh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=M.texture,S.uniforms.color.value=r,S.uniforms.textureMatrix.value=g,this.material=S,this.onBeforeRender=function(A,w,b){if(p.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),x.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),f.subVectors(p,d),f.dot(u)>0===!0&&this.forceUpdate===!1)return;f.reflect(u).negate(),f.add(p),x.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(x),v.add(d),_.subVectors(p,v),_.reflect(u).negate(),_.add(p),E.position.copy(f),E.up.set(0,1,0),E.up.applyMatrix4(x),E.up.reflect(u),E.lookAt(_),E.far=b.far,E.updateMatrixWorld(),E.projectionMatrix.copy(b.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(E.projectionMatrix),g.multiply(E.matrixWorldInverse),g.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,p),h.applyMatrix4(E.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=E.projectionMatrix;y.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],y.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],y.z=-1,y.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(y)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-a,R.elements[14]=m.w,i.visible=!1;let I=A.getRenderTarget(),P=A.xr.enabled,D=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(M),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(w,E),A.xr.enabled=P,A.shadowMap.autoUpdate=D,A.setRenderTarget(I);let O=b.viewport;O!==void 0&&A.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};jo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function rM(n){let e=new jo(new Mt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...jo.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Us,e.renderOrder=-10,n.add(e),e}var Bm=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Om(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=rM(e),i=(m=!1)=>new rn(1,1,{type:tr,depthBuffer:m,samples:m?2:0}),r=i(!0),s=i(),o=i(),a=new Ds(-1,1,1,-1,0,1),c=new be,l=new bt({vertexShader:Bm,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new be},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new bt({vertexShader:Bm,depthTest:!1,depthWrite:!1,uniforms:{source:{value:r.texture},haze:{value:s.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new We(new Mt(2,2),l);u.frustumCulled=!1;function p(){n.getDrawingBufferSize(c),r.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),f=Math.max(1,Math.ceil(c.y/4));s.setSize(m,f),o.setSize(m,f),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(f*2,640))}function d(m,f,_,y,g){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(_/f.width,y/f.height),l.uniforms.extract.value=g,n.setRenderTarget(f),n.render(u,a)}function x(m,f){if(t.visible=!f,f)return n.render(e,m);n.setRenderTarget(r),n.render(e,m),u.material=l,d(r,s,.35,.35,!0),d(s,o,1.1,0,!1),d(o,s,0,1.1,!1),u.material=h,n.setRenderTarget(null),n.render(u,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,r,s,o,u.geometry,l,h])m.dispose()}return p(),{draw:x,resize:p,dispose:v}}var bc=new H;function Ai(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;bc.copy(e),bc[i]=0,bc.normalize();let l=.5*o/(o+a),h=1-bc.angleTo(n)/c;return Math.sign(bc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var ns=class n extends ht{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,h=new H(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,v=new H,m=.5/o;for(let f=0,_=0;f<u.length;f+=3,_+=2)switch(c.fromArray(u,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[f+0]=h.x*Math.sign(c.x)+l.x*s,u[f+1]=h.y*Math.sign(c.y)+l.y*s,u[f+2]=h.z*Math.sign(c.z)+l.z*s,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/x)){case 0:v.set(1,0,0),d[_+0]=Ai(v,l,"z","y",s,i),d[_+1]=1-Ai(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[_+0]=1-Ai(v,l,"z","y",s,i),d[_+1]=1-Ai(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[_+0]=1-Ai(v,l,"x","z",s,e),d[_+1]=Ai(v,l,"z","x",s,i);break;case 3:v.set(0,-1,0),d[_+0]=1-Ai(v,l,"x","z",s,e),d[_+1]=1-Ai(v,l,"z","x",s,i);break;case 4:v.set(0,0,1),d[_+0]=1-Ai(v,l,"x","y",s,e),d[_+1]=1-Ai(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[_+0]=Ai(v,l,"x","y",s,e),d[_+1]=1-Ai(v,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Cr=2*Math.PI,{sin:En,cos:Ri}=Math,{smoothstep:Vn,lerp:ss}=Qe,Id=5985624,Gm=4275524,Wm=15127476,km=1191004,Pd=15772492,sM=16766874;function oM(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,p=9;for(let S=Math.floor(l)-1;S<=Math.floor(l)+1;S++)for(let A=Math.floor(h)-1;A<=Math.floor(h)+1;A++){let[w,b]=r[(S&15)+(A&15)*16],T=(l-S-w)**2+(h-A-b)**2;T<u?(p=u,u=T):T<p&&(p=T)}let d=.12+.72*Vn(p-u,0,.26)+.16*i(),x=.5+.24*Ri(Cr*(c+a)/8)+.18*En(Cr*(c-a)/4)+.08*i(),v=c/16,m=a/16,f=Math.floor(v),_=Math.floor(m),y=Vn(v-f,0,1),g=Vn(m-_,0,1),E=(S,A)=>s[(S&7)+(A&7)*8],M=ss(ss(E(f,_),E(f+1,_),y),ss(E(f,_+1),E(f+1,_+1),y),g);e.set([d*255,x*255,M*255,255],(a*128+c)*4)}let o=new $t(e,128,128);return o.wrapS=o.wrapT=Kt,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function aM(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute float stuff;
      flat varying vec2 vStuff;
      varying vec2 vThread;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vStuff = vec2(stuff, length(modelViewMatrix[0].xyz));
      vThread = uv;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function cM(){let n=new mt({vertexColors:!0});return n.grain=oM(),n.ember={value:new ot(0,0,-1,0)},n.onBeforeCompile=aM,n}function Hm(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new tt(new Float32Array(t).fill(e),1)),n}function $s(n,e,t){let i=[],r=[],s=[],o=[],a=new Ue,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let[p,d,x,v,m]=t(u/n,h/e,h);if(i.push(p.x,p.y,p.z),a.setHex(d).multiplyScalar(x),r.push(a.r,a.g,a.b),s.push(v,m),u&&h){let f=h*(n+1)+u,_=f-n-2;c(_)&&o.push(_,_+1,f),c(f-1)&&o.push(_,f,f-1)}}let l=new je;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.computeVertexNormals(),l}function Ld(n,e,t,i=32){let r=Array.from({length:i+1},(l,h)=>n(h/i)),s=new Qn(r),o=new Vi(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ue(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new tt(a,3)),o}function zm(n,e,t=0){let i=Vn(e,1,66),r=Vn(e,73,104),s=En(n)*(35+12*i-6*r+t),o=Ri(n),c=Math.max(0,o)*Vn(e,38,86)*(1.2*Ri((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new H(s,l,-e)}function lM(n,e,t){n.push($s(48,29,(o,a,c)=>{if(c===29)return[new H(0,0,-97),Id,.53,o*8,3.6];let h=-9+c/28*111,u=Cr*(o-.5),p=zm(u,h);return p.z+=Vn(h,78,102)*(4+10*(p.x/44)**2+p.x*.08),[p,Id,.96-.37*Vn(h,79,102),o*12,h/20]}));function i(o,a){let c=ss(-1.19+.27*a,1.08-.14*a,o),l=ss(-1,75+12*En(Math.PI*o),a),h=En(o*Math.PI)*En(a*Math.PI);return zm(c,l,1.25+2.35*h)}function r(o,a){let c=.23+.1*(1-Vn(a,.1,.85));return i(ss(c,.99,o),ss(.17+.18*(1-o)**3,1,a))}e.push($s(28,20,(o,a)=>[i(o,a),Wm,.84+.16*a,o*5,a*5])),n.push($s(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+En(o*Math.PI)*En(a*Math.PI),[c,Gm,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(Ld(o,1.35,Pd));for(let o=0;o<18;o++)t.push(Ld(a=>i(.047,(o+.64*a)/18),.46,sM,3))}function hM(n,e,t){function i(o,a,c){o.push($s(40,c.length-1,(l,h,u)=>{let[p,d,x=1]=c[u],v=Cr*(l-.5);return[new H(d*En(v),.83*d*Ri(v),p),a,x,10*l,p/26]}))}i(n,Wm,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,km,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Pd,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=$s(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*Ri(o*Cr),u=37+l*En(o*Cr),p=47+(u-21)*3/31,d=Math.sqrt(p*p-h*h)*.83+(a?1:5);return[new H(h,d,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Ri(a*.185+1.5*En(o*2+a*.018)),l=45+(a-52)*.14+2*En(3*o+a*.06)+4.5*c;return new H(l*En(o),l*.83*Ri(o),a)}e.push($s(40,56,(o,a)=>{let c=270-222*a,l=Cr*(o-.5);return[s(l,c),km,.8+.18*En(c*.185+l),o*12,c/28]})),t.push(Ld(o=>s(-.36,56+210*o),1.32,Pd,72))}function uM(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new H(i,r,s),h=40,u=n===0?e:0,p=t?.72:1+.077*n,d=n&&!t?e:0;return $s(16,h,(x,v,m)=>{let f=Cr*(x-.5),_=Vn(v,.34,.56),y=Vn(v,.65,.81),g=(.34+.84*_+.51*y)*p+d*(.3+.78*_+.5*y),E=ss(g,-.055+.09*_+.19*y,u),M=t?c+(.67-e*.29)*_:c,S=Ri(E),A=En(E),w=Ri(M),b=En(M);if(x===0&&m){let $=a/h;l.x+=b*S*$,l.y-=A*$,l.z-=w*S*$}let T=$=>Math.exp(-((v-$)**2)*2200),R=T(.45)+T(.725),I=.05*Ri(44*Math.PI*v+1.4*En(f))*(T(.4)+T(.5)+T(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),D=t?.68*(1-Vn(v,0,.6)):.21*(1-Vn(v,0,.25)),O=Math.sqrt(1-Math.min(0,v/.16-1)**2),V=o*O*P*(1+D-.12*v-.08*R+I),L=En(f)*V,z=Ri(f)*V*1.12,F=new H(l.x+L*w+z*b*A,l.y+z*S,l.z+L*b-z*w*A),B=(.76+.24*Ri(f))*(1-.45*R+I);return[F,v>.725?Gm:Id,B,x*5,v*a/16]})}function fM(){let n=new dt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];lM(e,t,r),hM(t,i,r);let s=cM(),o=[e,t,i,r].flatMap((p,d)=>p.map(x=>Hm(x,d)));n.add(new We(Gt(o),s));let a=p=>Gt(Array.from({length:5},(d,x)=>uM(x,p))),c=Hm(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let p of["position","normal"])c.morphAttributes[p]=l.map(d=>d.attributes[p]);let h=new We(c,s);n.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:u,ember:s.ember.value}}var os=.2,sr=.9,dM=.29,Cd=.4,Ks=.54,Qo=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Dd(n){return!(n>os)||n>=Ks?0:n<Cd?Qo((n-os)/(dM-os)):1-Qo((n-Cd)/(Ks-Cd))}function Fd(n){if(!(n>=0)||n>=sr)return 0;let e=1-Qo((n-Ks)/(sr-Ks));return(.2*Qo(n/.05)+.8*Qo((n-os+.02)/.08))*e}function pM(n){return!(n>0)||n>=sr?1:n<os?(1-n/os)**2:n<=Ks?0:Qo((n-Ks)/(sr-Ks))**1.4}var Xm=2.45,mM=.45,gM=new H(.29,-.36,-.12),[is,cu,lu,hu,rs,Vm]=Array.from({length:6},()=>new H),xM=new Oe;function vM(n,e,t,i,r,s=Xm){let o=n.length();if(!(o>mM&&o<s)||n.z>-.6*o||(rs.copy(e).negate(),rs.dot(n)<.4*o))return!1;let a=Qe.clamp(.36+.12*o,.46,.64);r.scale=o/a,is.copy(n).divideScalar(r.scale).sub(gM).normalize();let c=Math.acos(Qe.clamp(is.dot(rs),-1,1)),l=Qe.clamp(c,.72,1.02)-i;lu.copy(is).addScaledVector(rs,-is.dot(rs)).normalize(),is.copy(rs).multiplyScalar(Math.cos(l)).addScaledVector(lu,Math.sin(l)),cu.copy(e).addScaledVector(is,-e.dot(is)).normalize(),hu.copy(is).negate(),lu.crossVectors(cu,hu),r.quaternion.setFromRotationMatrix(xM.makeBasis(lu,cu,hu));let h=rs.dot(cu),u=rs.dot(hu),p=-1/0;for(let d=0;d<t.length;d+=3){let x=t[d+1]*h+t[d+2]*u;x>p&&(p=x,Vm.set(t[d],t[d+1],t[d+2]))}return r.position.copy(n).sub(Vm.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function qm(n){let{wrist:e,weights:t,pad:i,ember:r}=fM(),s=e.clone();s.scale.x*=-1;let o=new dt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,h=0,u=null,p=1/0,d=new H,x=new H,v=new Jt,m={scale:1,position:new H,quaternion:new Jt},f=new Jt().setFromEuler(new un(-.5,.1,.5,"YXZ"));function _(S,A,w,b){let T=c*(1-b),R=T*(.5+.5*w),I=b*(1-b);S.position.set(A*(.295-.036*R-.095*b),-.435+.121*T+.052*R+.196*b+.07*I,-.316-.088*R-.131*b),S.rotation.set(.1+.075*R+.05*b,A*(.19+.08*R+.28*b),A*(.52-.32*b+.07*T*w),"YXZ"),S.scale.set(A*.001,.001,.001)}function y(S){let A=S*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(A-w-1))}function g(S,A,w){return v.copy(n.quaternion).invert(),d.copy(u.point).addScaledVector(u.normal,-u.travel*S).sub(n.position).applyQuaternion(v),x.copy(u.normal).applyQuaternion(v),vM(d,x,i,A,m,w)}function E(){let S=pM(p),A=Dd(p);if(!g(A,.07*A,Xm+.5))return!1;let{scale:w,position:b,quaternion:T}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(T).slerp(f,.62*S),e.position.copy(b).addScaledVector(x,.085*w*Math.sqrt(S)),e.position.x+=.2*w*S,e.position.y-=.3*w*S,e.position.z+=.1*w*S,y(1-Vn(S,.25,.95)*.6),r.set(d.x,d.y,d.z,9*Fd(p)),!0}function M(){a=h=l=c=0,p=1/0,u=null,t.fill(0),o.visible=!1}return{reset:M,use(S){return S?.point?p<sr?!1:(u=S,g(0,0)?(p=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(S,A,w,b){if(!b){M();return}let T=Qe.clamp(A,0,.1),R=Qe.clamp(w/1.8,0,1);if(a=(a+T*(4+2.8*R))%Cr,c=Qe.damp(c,R,10,T),l=Qe.damp(l,h>0?1:0,h>0?18:10,T),h=Math.max(0,h-T),u&&(p+=T,(p>=sr||!E())&&(u=null,p=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let I=Math.sin(a);_(s,-1,-I,0),s.visible=c>.003,!u&&(r.w=0,_(e,1,I,l),y(Vn(l,.05,.93)))}}}var Yi=Math.PI*2,{sin:Ir,cos:Pr}=Math,Ec=.21,Km=14,Ym={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},yM=["EARLY","MIDDLE","LATE"],_M=["trace","proof","contain","outcome","solved"],Zm="#8ff6f1",bM="#ffc778";function Jm(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function MM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?Ym[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!_M.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?Ym[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:yM[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+Jm(s,e.row).toUpperCase()}))}}function EM(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...v){let m=s.at(-1)??[0,0];for(let f=1;f<=14;f++){let _=f/14,y=1-_;s.push([0,1].map(g=>y**3*m[g]+3*y*y*_*v[g]+3*y*_*_*v[g+2]+_**3*v[g+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[f,_],[y,g]){let E=y-f,M=g-_,S=Math.min(1,Math.max(0,((v-f)*E+(m-_)*M)/(E*E+M*M)));return Math.hypot(v-f-S*E,m-_-S*M)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let f=1/0;for(let _=1;_<s.length;_++)f=Math.min(f,a(m,v,s[_-1],s[_]));l[v*129+m]=Math.min(f-1.75,c(m,v),c(128-m,128-v))}let h=11,u=Array.from({length:h*h},()=>[r(),r()]),p=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},r)}));function d(v,m,{n:f,value:_}){let y=v*f/256,g=m*f/256,E=Math.floor(y),M=Math.floor(g),S=y-E,A=g-M,w=(b,T)=>_[b%f+T%f*f];return(w(E,M)*(1-S)+w(E+1,M)*S)*(1-A)+(w(E,M+1)*(1-S)+w(E+1,M+1)*S)*A}for(let v=0;v<256;v++){let m=r();for(let f=0;f<256;f++){let _=Math.min(f,256-f),y=Math.min(v,256-v),g=f*h/256,E=v*h/256,M=1/0,S=1/0;for(let w=Math.floor(E)-1;w<=Math.floor(E)+1;w++)for(let b=Math.floor(g)-1;b<=Math.floor(g)+1;b++){let[T,R]=u[(b+h)%h+(w+h)%h*h],I=Math.hypot(b+T-g,w+R-E);I<M?(S=M,M=I):I<S&&(S=I)}let A=4*(v*256+f);t[A]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[A+1]=255*Math.min(1,(S-M)*1.6),t[A+2]=255*(.5*d(f,v,p[0])+.32*d(f,v,p[1])+.18*d(f,v,p[2])),t[A+3]=255*(.72*m+.28*r())}}let x=new $t(t,256,256);return x.wrapS=x.wrapT=Kt,x.magFilter=St,x.minFilter=Dt,x.generateMipmaps=!0,x.anisotropy=8,x.needsUpdate=!0,x}function wM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${Km}];
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed += shift[int(ware.w)] * (fract(ware.w) * 2.);
      vWare = ware.xyz;
      vTile = uv;
      vSpot = position;
      vLook = (cameraPosition - (modelMatrix * vec4(transformed, 1.)).xyz) * mat3(modelMatrix);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D relief;
      uniform vec3 lamp;
      uniform vec4 spill, gaze;
      uniform float halo;
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(Ec/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/Ec).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/Ec).toFixed(4)});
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
      #include <lights_fragment_end>`)}var SM;function Nd(){let n=SM??(SM=EM()),e=new mt({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new H},spill:{value:new ot},halo:{value:1},gaze:{value:new ot(0,0,.3,1)},shift:{value:Array.from({length:Km},()=>new H)}},e.onBeforeCompile=wM,e}var It=(n,e,t=0,i=0,r=1)=>({tint:new Ue(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function Bd(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,h=new Float32Array(l*3),u=new Float32Array(l*4);if(!n.userData.mapped){let p=new Float32Array(l*2);for(let d=0;d<l;d++){let x=Math.abs(c.getX(d)),v=Math.abs(c.getY(d)),m=Math.abs(c.getZ(d));p[2*d]=x>v&&x>m?a.getZ(d):a.getX(d),p[2*d+1]=v>=x&&v>m?a.getZ(d):a.getY(d)}n.setAttribute("uv",new tt(p,2))}for(let p=0;p<l;p++)e.toArray(h,3*p),u.set([t,i,r,s+.5*(o?o(a.getZ(p)):1)],4*p);return n.setAttribute("color",new tt(h,3)),n.setAttribute("ware",new tt(u,4)),n.index||n.setIndex(Array.from({length:l},(p,d)=>d)),n.morphAttributes={},n}function Ci(n,e=36,t=0){let i=new zi(n.map(([h,u])=>new be(h,u)),e),{uv:r}=i.attributes,s=Yi*Math.max(...n.map(([h])=>h)),o=0,a=n.map(([h,u],p)=>p?o+=Math.hypot(h-n[p-1][0],u-n[p-1][1]):0),c=t?t*Ec/s:1,l=t?Ec/4-o*c/2:0;for(let h=0;h<r.count;h++)r.setXY(h,r.getX(h)*s*c,l+a[h%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var Mc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*Pr(c),e+t*Ir(c)]});function ta(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return kn.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),h=c.y+l.y,u=-c.x-l.x,p=2/(h*h+u*u);return{x:r.x,y:r.y,nx:h*p,ny:u*p}})}function uu(n,e,t){let i=new gt,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),ta(i,4)}var Js=(n,e)=>n.map(t=>new be(t.x+t.nx*e,t.y+t.ny*e));function Gn(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,h],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],h-e[u-1][1])),n.forEach((p,d)=>{let x=[p.x+p.nx*l,p.y+p.ny*l,h];if(t?.(x,u),i.push(...x),r.push(p.x+p.nx*a,p.y+p.ny*a),!u)return;let v=u*o+d,m=u*o+(d+1)%o;s.push(v-o,v,m-o,v,m,m-o)})});let c=new je;return c.setAttribute("position",new Pe(i,3)),c.setAttribute("uv",new Pe(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function Ud(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=ta(new gt(o.map(([u,p])=>new be(u,p))),1),c=ea(Js(a,-i),t/2),l=Gn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),h=Gt([c,l]);return h.userData.mapped=!0,h}function ea(n,e=0,t=[]){let i=new gt(n);i.holes=t.map(s=>new Fn(s));let r=new di(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var TM=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new be(n+t*Pr(s/i*Yi),e+t*Ir(s/i*Yi)));function $m(n,e,t=!0){let i=new gt,r=e,s=o=>o.map(([a,c])=>new be(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new Fn(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Fn,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new yn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function AM(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new Hi(t);r.colorSpace=zt,r.anisotropy=8;let s=new dn({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new We(new Mt(n,e),s),a=t.width,c=t.height,l=46,h=i.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function u(x,v,m,f,_,y,g="left"){let E=Math.min(f,y/(.603*x.length));return i.fillStyle=_,i.font="bold "+E.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=g,i.fillText(x,v,m),.603*x.length*E}function p(x,v,m,f,_,y){let g=.603*x.length*f+f*.9;i.beginPath(),i.roundRect(v-g,m,g,f*1.5,f*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),u(x,v-g/2,m+f*1.1,f,_?"#04121f":y,g,"center")}function d({title:x,tag:v,line:m,note:f,lanes:_,lit:y},g){let E=y?bM:Zm;if(i.fillStyle=h,i.fillRect(0,0,a,c),g){u(x,l,c*.45,74,"#f4fbff",300),p(v,l+292,c*.58,45,!1,E),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),u(m,416,c*(f?.47:.61),86,E,a-416-l),f&&u(f,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(u(x,l,108,92,"#f4fbff",520),p(v,a-l,44,46,!!_,E),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:M,value:S},A)=>{let w=l+A*(a/2-16);u(M,w,215,54,Zm,500),u(S,w,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),u(f,a/2-4,c-26,44,E,700,"center");else{u(m,l,262,92,E,a-2*l);for(let M=0;M<37;M++)i.fillStyle=M%6?"#2f5361":E,i.fillRect(l+30*M,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:d}}function jm(n){let e=It(14917697,.25,1,3),t=It(16303212,.17,1,3),i=It(9589290,.34,1,3),r=It(3490127,.4,.85,3),s=It(8688804,.3,.8,3),o=It(396050,.42),a=It(658706,.72),c=It(926020,.3),l=It(532056,.11,0,1),h=It(15521456,.2,0,2),u=It(2364426,.5,.55,3),p=It(16762465,.24,.72,3),d=It(15326402,.7),x=It(16755526,.5,0,4,1.5),v=It(10351871,.5,0,4,1.7),m=It(16777215,.5,0,5),f={},_=-.54;function y(w,b,T){let R=w==="main",I=Nd(),{shift:P,spill:D,halo:O,lamp:V}=I.ware,L=new dt;L.name="Console \u2022 "+w,L.position.set(b,0,T);let z=[],F=new Oe,B=new Oe().makeRotationX(_).setPosition(0,1.016,R?0:.058),$=new Oe;function X(ie,ne,te,de=0,ye=0,Re=0,Ae=0,Ne=null){Bd(ne,te,Ae,Ne),z.push(ne.applyMatrix4($.makeTranslation(de,ye,Re).premultiply(ie)))}let re=(ie,ne,te,de,ye,Re,Ae,Ne,j=0)=>X(ie,j?new ns(Re,Ae,Ne,1,j):new ht(Re,Ae,Ne),ne,te,de,ye),le=(ie,ne,te,de,ye,Re,Ae,Ne,j)=>X(ie,Ud(Re,Ae,Ne,j),ne,te,de,ye),K=(ie,ne,te,de,ye,Re,Ae,Ne)=>X(ie,Ci(te,Ae,Ne),ne,de,ye,Re);function q(ie,ne,te,de,ye){K(ie,e,[[ye,0],[ye,ye*.25],[ye*.72,ye*.55],[0,ye*.62]],ne,te,de,14),le(ie,o,ne,te,de+ye*.56,ye*1.25,ye*.2,ye*.2,ye*.05)}function pe(){re(F,o,0,.029,0,1.66,.058,.546,.02),re(F,e,0,.07,0,1.612,.03,.52,.013),re(F,x,0,.09,0,1.56,.009,.5),re(F,r,0,.128,0,1.58,.066,.505,.022),re(F,c,0,.44,-.042,1.344,.607,.372,.04),re(F,o,0,.421,.144,.997,.398,.034,.012);for(let ie=0;ie<7;ie++)le(F,r,0,.256+ie*.054,.164,.96,.022,.026,.008);for(let ie of[-1,1]){let ne=ie*.624,te=uu(.235,.444,.09),de=new Oe().makeRotationX(-Math.PI/2).setPosition(ne,.165,-.01);X(de,Gn(te,[[0,.5],[0,0]]),l);for(let ye of[.03,.485])X(de,Gn(te,Mc(0,ye,.015,Math.PI/2,-Math.PI/2,5)),e);le(F,o,ne,.42,.211,.07,.4,.014,.006),le(F,x,ne,.42,.218,.018,.32,.006,.002);for(let ye of[.248,.592])le(F,e,ne,ye,.217,.052,.018,.014,.006)}re(F,o,0,.668,-.008,1.69,.05,.452,.018),re(F,e,0,.7,-.008,1.75,.034,.482,.015),re(F,r,0,.737,-.023,1.758,.05,.478,.02)}function ge(ie,ne){let te=Ir(_),de=Pr(_),ye=R?.265:.323,Re=Ee=>{let Ce=-ye-Ee[1]*te;Ee[2]=de*Ce,Ee[1]+=te*Ce};X(B,ea(Js(ie,-.058),.02,ne),l),X(B,Gn(ie,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),X(B,Gn(ie,[[-.046,.006],[-.034,.006]]),o),X(B,Gn(ie,Mc(-.04,.008,.006,Math.PI,0,4)),t),X(B,Gn(ie,Mc(-.008,.004,.027,Math.PI,-Math.PI/2,R?10:8)),e),X(B,Gn(ie,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(Ee,Ce)=>{Ce===2&&Re(Ee)}),l);let Ae=ea(Js(ie,-.01).reverse()),{position:Ne}=Ae.attributes,j=[0,0,0];for(let Ee=0;Ee<Ne.count;Ee++)j[0]=Ne.getX(Ee),j[1]=Ne.getY(Ee),Re(j),Ne.setXYZ(Ee,...j);Ae.index.array.reverse(),Ae.computeVertexNormals(),X(B,Ae,r)}function xe(ie,ne,te){let de=uu(ie+.034,ne+.034,.02);X(B,Gn(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,te),X(B,Gn(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,te),X(B,ea(Js(de,0),.005),o,0,te);let ye=AM(ie,ne);return ye.mesh.applyMatrix4($.makeTranslation(0,te,.0075).premultiply(B)),L.add(ye.mesh),{...ye,hole:Js(de,.008).map(Re=>Re.setY(Re.y+te))}}function Ie(ie,ne,te,de,ye){let Re=Fe=>Fe.map(([qe,Ze])=>[qe*ye,Ze*ye]),Ae=(Fe,qe,Ze=R?44:28)=>K(ie,Fe,Re(qe),ne,te,de,Ze);Ae(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Ae(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Ae(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Ae(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Ne=new zn,j=3;Ne.getPoint=(Fe,qe=new H)=>qe.set(.1015*ye*Pr(Fe*j*Yi),.1015*ye*Ir(Fe*j*Yi),ye*(-.008+.034*Fe)),X(ie,new Vi(Ne,R?54:36,.0021*ye,4),t,ne,te,de,2,Fe=>Qe.clamp((Fe/ye+.008)/.034,0,1));let Ee=(Fe,qe,Ze=R?44:28)=>X(ie,Ci(Re(qe),Ze),Fe,ne,te,de,1);Ee(o,[[.092,-.016],[.092,.026],[.0985,.029]]),Ee(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),Ee(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Be=Fe=>{let qe=Fe*Yi/16,Ze=Fe%2?.029:Fe%4?.058:.081;return[Ze*ye*Ir(qe),Ze*ye*Pr(qe),.0385*ye]};for(let Fe=0;Fe<16;Fe++)Ce.push(0,0,.0615*ye,...Be(Fe+1),...Be(Fe));let Te=new je;Te.setAttribute("position",new Pe(Ce,3)),Te.computeVertexNormals(),X(ie,Te,p,ne,te,de,1),Ee(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let we=new H(0,0,1).transformDirection(ie),Le=new H(ne,te,de+.061*ye).applyMatrix4(ie).add(L.position);return f[w]={point:Le,normal:we,travel:.0135*ye},D.value.set(Le.x-b,Le.y,Le.z-T,0),O.value=.125*ye,TM(ne,te,.1535*ye,48)}function ze(){let ie=new Oe().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(B);X(ie,Ci([[.049,-.262],[.049,.262]],32),h);for(let ne of[-1,1]){let te=new Oe().makeRotationY(ne*Math.PI/2).setPosition(ne*.3,.243,.108).premultiply(B);X(te,Ci([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),le(B,e,ne*.3,.238,.052,.082,.118,.088,.02),le(B,o,ne*.3,.23,.021,.108,.15,.018,.008),q(B,ne*.3,.196,.096,.0125);for(let[de,ye]of[[.734,-.161],[.688,-.29],[.548,.087]])q(B,de*ne,ye,.02,.019)}}function N(){let ie=new Oe().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);K(ie,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),K(ie,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),K(ie,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),K(ie,x,[[.148,1.322],[.148,1.334]],0,0,0,32),K(ie,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),K(ie,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let W=new H(0,.45,-.05),Y=[];function Q(ie,ne){let te=ie*.236,de=1.402,ye=-.13,Re=(Le,Fe,qe)=>K(F,Le,Fe,te,de,ye,40,qe);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Le=0;Le<8;Le++){let Fe=(Le+.5)*Yi/8;K(F,t,[[.0065,0],[.006,.004],[0,.006]],te+.143*Pr(Fe),de+.143*Ir(Fe),ye+.036,8)}let Ae=.036,Ne=-.06;K(F,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],te,de+Ae,ye,32);let j=new gt(Array.from({length:16},(Le,Fe)=>{let qe=Fe%2?.021:.045;return new be(qe*Ir(Fe*Yi/16),qe*Pr(Fe*Yi/16))}));X(F,new di(j),v,te,de+Ae,ye-.027);let Ee=new gt,Ce=Math.asin(.086/.116);Ee.absarc(0,0,.116,Math.PI+Ce,Yi-Ce),Ee.closePath(),X(F,new yn(Ee,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,te,de,ye-.002);function Be(Le,Fe){let qe=new gt,Ze=Math.PI/2-Le*Math.PI/2,Rt=.82;qe.absarc(0,0,.074,Ze-Rt,Ze+Rt),qe.absarc(0,0,.0515,Ze+Rt,Ze-Rt,!0);let Ot=new yn(qe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});X(F,Ot,s,te,de+Ae,ye-.02,Fe)}Be(-1,ne),Be(1,ne+1);let Te=Le=>(Fe,qe,Ze=0,Rt=0,Ot=0)=>X(F,Fe,qe,W.x+Ze,W.y+Rt,W.z+Ot,Le),we=Te(ne+2);we(Ci([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let Le of[-.024,0,.024])we(Ud(2*Math.sqrt(.045**2-Le*Le),.013,.008,.003),e,0,Le,.013);["A","B"].forEach((Le,Fe)=>{let qe=Te(ne+3+Fe),Ze=Array.from({length:42},(Rt,Ot)=>{let Ui=Ot*Yi/42,vi=Ot%3?.0465:.0445;return{x:vi*Pr(Ui),y:vi*Ir(Ui),nx:Pr(Ui),ny:Ir(Ui)}});qe(Gn(Ze,[[-.002,.013],[0,.011],[0,0]]),e),qe(Ci([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),qe(Ci([[.036,.009],[0,.009]],36),It(4860439,.5,.8,3)),qe($m(Le,.043),t,0,0,.0105)}),Y.push({held:new H(te,de+Ae,ye-.016).sub(W),spent:new H(te,de+Ne,ye-.019).sub(W),barred:new H(te,de+Ae,ye-.024).sub(W),first:ne})}function J(ie,ne){let te=ie*.269,de=.364,ye=new gt;ye.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=ta(ye,8),Ae=new Oe().makeRotationY(Math.PI/2).setPosition(te,0,0);X(Ae,Gn(Re,[[0,de/2],[0,-de/2]]),l);for(let Te of[-1,1]){let we=new Oe().makeRotationY(Te*Math.PI/2).setPosition(te+Te*de/2,0,0),Le=Te>0?Re:ta(new gt(Re.map(Fe=>new be(-Fe.x,Fe.y))),1);X(we,ea(Js(Le,-.012),.004),l),X(we,Gn(Le,Mc(-.004,0,.011,Math.PI,0,6)),e)}let Ne=uu(.336,.148,.02),j=new Oe().makeTranslation(te,1.292,-.03);X(j,Gn(Ne,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),X(j,ea(Js(Ne,-.008),.002),o);let Ee=new Oe().makeRotationX(-.72).setPosition(te,1.247,.012);re(Ee,r,0,0,-.006,.33,.17,.012,.004);for(let Te of[-1,1])re(Ee,e,Te*.167,-.004,.005,.012,.172,.034,.005);le(Ee,e,0,-.086,.008,.346,.018,.036,.008);for(let Te of[-1,1])le(Ee,i,Te*.11,.005,.0015,.012,.13,.005,.002);let Ce=(Te,we,Le,Fe)=>{we.applyMatrix4(Fe??new Oe),X(F,we,Le,W.x,W.y,W.z,Te)},Be=new Oe().makeRotationX(-.72);for(let Te=0;Te<6;Te++)Ce(ne,Ud(.318,.02,.008,.003),Te%5?r:e,new Oe().makeRotationX(.3).setPosition(0,.056-Te*.0225,0));["A","B"].forEach((Te,we)=>{let Le=new Mt(.25,.2,1,10),{position:Fe}=Le.attributes;for(let Rt=0;Rt<Fe.count;Rt++){let Ot=Fe.getY(Rt)/.1;Fe.setZ(Rt,.006+.012*Math.max(0,Ot)**2)}Le.computeVertexNormals();let qe=Le.clone();qe.index.array.reverse(),qe.computeVertexNormals(),Ce(ne+1+we,Le,d,Be),Ce(ne+1+we,qe,d,Be);let Ze=(Rt,Ot,Ui,vi=c)=>Ce(ne+1+we,Rt.translate(Ot,Ui,.007),vi,Be);Ze($m(Te,.1,!1),-.058,-.018);for(let[Rt,Ot,Ui]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ze(new ht(Ui,.008,.002),Rt,Ot);Ze(Ci([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),Y.push({door:new H(te,1.292,-.022).sub(W),paper:new H(te,1.258,.016).sub(W),first:ne})}function se(){for(let ie of[-1,1]){let ne=ie*.668;if(X(B,Gn(uu(.236,.3,.02),Mc(0,.02,.007,Math.PI,0,5)),e,ne,-.045),w==="gate"){for(let te of[-1,1]){let de=ne+te*.052;le(B,o,de,.002,.024,.07,.16,.02,.009),K(B,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),le(B,t,de,.016,.064,.017,.082,.02,.007)}for(let te=0;te<5;te++)K(B,te===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],ne+(te-2)*.041,-.138,0,12)}else for(let te=0;te<3;te++)for(let de of[-1,1]){let ye=ne+de*.053,Re=.048-te*.092;le(B,h,ye,Re,.024,.094,.08,.022,.006),le(B,e,ye,Re-.014,.042,.036,.012,.018,.005),le(B,o,ye,Re+.018,.0355,.05,.015,.002,.001)}for(let te of[-.222,.148])q(B,ie*.772,te,.02,.012)}}pe();let oe=new gt,ce;if(R){oe.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),ce=xe(1.16,.178,-.222);let ne=Ie(B,0,.054,0,.85);ge(ta(oe,10),[ce.hole,ne]),ze(),N()}else{oe.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),ce=xe(.94,.332,-.045),ge(ta(oe,7),[ce.hole]),se();let te=new Oe().makeRotationX(_).setPosition(0,1.282,-.082);re(te,r,0,-.012,-.05,.16,.175,.1,.02),Ie(te,0,0,.006,.46);for(let de of[-1,1])w==="gate"?(Q(de,de<0?3:8),re(F,r,de*.236,1.2,-.15,.2,.1,.1,.02)):J(de,de<0?3:6)}let Me=new We(Gt(z),I);for(let ie of z)ie.dispose();L.add(Me),n.add(L);let{normal:Se,travel:U}=f[w],C=new H(3.4,.92,-.3),G=new H,ee=1/0,ue=!1;function Z(){let ie=ue?0:Dd(ee),ne=ue?+(ee<sr):Fd(ee);P.value[1].copy(Se).multiplyScalar(-U*ie),P.value[2].copy(P.value[1]),V.value.copy(G).lerp(C,ne),D.value.w=.12+.5*ne}function me(ie,ne){ne?P.value[ie].copy(ne):P.value[ie].set(0,0,0)}function fe(ie,ne,te){let ye=MM(w,ie,ne,w===te);ce.paint(ye,R),ye.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),Z(),Y.forEach((Re,Ae)=>{let Ne=ye.lanes&&ne[Ae],{first:j}=Re;if(w==="gate"){let Ee=Jm(Ne,ie.row),Ce=Ee==="free"?.02:0;P.value[j].set(-Ce,0,0),P.value[j+1].set(Ce,0,0),me(j+2,Ee==="spent"&&Re.barred);for(let[Be,Te]of["A","B"].entries())me(j+3+Be,Ne?.slot===Te&&Re[Ee])}else{me(j,(!Ne||Ne.receipt==="Pending")&&Re.door);for(let[Ee,Ce]of["A","B"].entries())me(j+1+Ee,Ne?.receipt===Ce&&Re.paper)}})}return{update:fe,press(ie,ne){return ee<sr?!1:(ue=ne,ee=ie||ne?0:os,Z(),!0)},tick(ie){ee!==1/0&&(ee+=ie,ee>=sr&&(ee=1/0),Z())}}}let g={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},E=Object.values(g);function M(w,b,T){for(let R of E)R.update(w,b,T)}function S(w,b=!1,T=!1){return Object.hasOwn(g,w)&&g[w].press(b,T)}function A(w){for(let b of E)b.tick(w)}return M({scene:"deck"},[],"main"),{update:M,press:S,tick:A,anchors:f}}var Od=Math.PI*2,{sin:as,cos:wc}=Math,fu=166,{smoothstep:du,lerp:Sc}=Qe,Qm=(n,e,t)=>new H(n,e,t);function Tc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let u=t(h/n,l/e);if(s.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*r/1e3,(u.y+.3*u.x)*r/1e3),!h||!l)continue;let p=s.length/3-1,d=p-n-2,x=i?p-1:d+1,v=i?d+1:p-1;a.push(d,x,p,d,p,v)}let c=new je;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function e1(n){let e=Nd(),{gaze:t,lamp:i}=e.ware,r=It(15246920,.22,1,3),s=It(16303212,.16,1,3),o=It(9589290,.34,1,3),a=It(264206,.4),c=It(532570,.1,0,1),l=It(15785144,.16,0,2),h=It(16777215,.5,0,5),u=It(16777215,.1,0,6),p=[],d=(b,T)=>(p.push(Bd(T,b)),T);function x(b,T){d(b,Ci(T,48).rotateX(-Math.PI/2))}function v(b,T,R=40){d(b,Ci(T,R).translate(0,fu,0))}function m(b,T,R,I=r){let P=Array.from({length:R+1},(D,O)=>b(O/R));d(I,new Vi(new Qn(P),R,T,5))}x(a,[[156,0],[156,6],[148,10]]),x(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),x(o,[[144,20],[139,31],[128,36]]),x(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),x(a,[[114,37],[112,32],[84,32]]),x(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),x(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let f=b=>172-84*b**1.4;function _(b){return b<.34?120*Math.sqrt(1-((.34-b)*2.62)**2):120*Math.max(0,1-((b-.34)/.66)**1.9)**.84}function y(b,T,R=0){let I=_(b)+R*Math.min(1,(1-b)*6);return Qm(I*as(T),f(b)+I*1.03*wc(T),112-345*b)}let g=b=>Sc(1.18,.3,du(b,-.05,.9))+.16*as(Math.PI*Math.min(1,b*1.7));d(c,Tc(22,20,(b,T)=>y(T,(2*b-1)*g(T),2.2),!0,2.1));let E=b=>b<.5?_(b):Sc(_(.5),16,du(b,.42,1.3));function M(b,T,R,I,P,D,O){let V=z=>{let F=Sc(T,R,z);return{s:F,r:E(F),a:Sc(I,P,z),w:D*as(Math.PI*(.04+.96*z)**.62)**.8}},L=(z,F,B=0)=>{let{s:$,r:X,a:re,w:le}=V(z),K=re+F*le/Math.max(X,34),q=X+O*(1-.6*z)+B;return Qm(b*q*as(K),f($)+q*1.03*wc(K),112-345*$)};d(l,Tc(9,18,(z,F)=>L(F,2*z-1,8*Math.sqrt(Math.max(0,1-(2*z-1)**2))*(1-.5*F)),b>0)),d(l,Tc(2,10,(z,F)=>L(F,2*z-1,-2.5),b<0));for(let z of[-1,1])m(F=>L(F,z),1.9,18);m(z=>L(.05+.85*z,.1-.25*z,7.6*(1-.5*z)),.75,10,o)}for(let b of[-1,1]){let T=b>0;d(l,Tc(22,20,(I,P)=>y(P,b*Sc(g(P),Math.PI,I)),T)),m(I=>y(I*.96,b*g(I*.96),2),2.4,28),M(b,.4,1.3,1.7,2.02,27,5),M(b,.33,1.13,1.5,1.66,33,13),M(b,.27,.92,1.24,1.3,38,21);let R=(I,P)=>y(.24+.058*wc(Od*I)*P,b*(2.24+.13*as(Od*I)*P),1.6);d(a,Tc(14,1,R,T)),m(I=>R(I,1),2,14);for(let I=-2;I<=2;I++){let P=Math.sqrt(1-(I/2.9)**2);m(D=>y(.24+.058*I/2.9,b*(2.24+.13*P*(2*D-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let b=0;b<12;b++){let T=b%3===0,R=new ht(T?2.6:1.6,T?7:4,2).translate(0,63.5,124.6);d(a,R.rotateZ(b*Od/12).translate(0,fu,0))}let S=Ci([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,fu,0);for(let b=0;b<S.attributes.uv.count;b++){let{position:T,uv:R}=S.attributes;R.setXY(b,T.getX(b)/47.5,(T.getY(b)-fu)/47.5)}d(u,S);let A=new We(Gt(p),e);for(let b of p)b.dispose();A.name="Guide \u2022 charging perch",A.position.set(.69,1.38,-.38),A.rotation.y=-1.24,A.scale.setScalar(.001),A.castShadow=A.receiveShadow=!0,n.add(A);function w(b,T){let R=T?.alert??0,I=T?.dawn??.5;t.value.set(.16+.07*as(b*.71)*as(b*.36),.03+.035*as(b*.91)-.05*R,.3+.07*du(I,.5,1)-.13*R+.008*wc(b*1.64),1+.25*du(I,.5,1));let P=.82+.1*wc(b*.8);i.value.set(1.3*P,.3*P,-.12*P)}return w(0),{update:w}}var pu=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Ii(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function mu(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Ii(4,r,s+a*e,c*e)});a<n&&o.push({points:Ii(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return t1(t1(Ac(o,t),-e/2,e/2),s,-s,0)}function Ac(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([u,p],d)=>{let[x,v]=a[(d+1)%l],m=Math.hypot(x-u,v-p),f=(x-u)/m,_=(v-p)/m,y=Math.cos(e),g=Math.sin(e);return{x:(u+x)/2,y:(p+v)/2,ahead:[f*y-_*g,_*y+f*g],behind:[-f*y-_*g,-_*y+f*g]}});h.forEach((u,p)=>{let d=h[(p+c)%l],[x,v]=u.ahead,[m,f]=d.behind,_=((d.x-u.x)*f-(d.y-u.y)*m)/(x*f-v*m);t.push({points:[[u.x,u.y],[u.x+_*x,u.y+_*v],[d.x,d.y]],from:pu(u.x,u.y,x,v),to:pu(d.x,d.y,-m,-f),start:pu(u.x,u.y,-x,-v),end:pu(d.x,d.y,m,f)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let h=i.get(a);if(!h||r.has(h[0]))return{bends:c,last:l,closed:!!h};let[u,p]=h;r.add(u),c.push(u.points[1]),l=u.points[p?0:2],a=p?u.start:u.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function t1(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=u=>u[i]>e-1e-6&&u[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let u=s.findIndex(p=>!a(p));c=[...s.slice(u),...s.slice(0,u+1)]}let l=[],h=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let p=c[u],d=c[u+1];if(a(p)&&l.push(p),!d)break;let x=[e,t].map(v=>(v-p[i])/(d[i]-p[i])).filter(v=>v>1e-6&&v<1-1e-6).sort((v,m)=>v-m);for(let v of x)l.push([p[0]+v*(d[0]-p[0]),p[1]+v*(d[1]-p[1])]),l.length>1&&h();!x.length&&!a(d)&&h()}h()}return r}function Rc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],h=c[1]-a[1];for(let u=r+1;u<t.length;u++){let[p,d,x,v]=t[u],m=v[0]-x[0],f=v[1]-x[1],_=l*f-h*m;if(Math.abs(_)<1e-9)continue;let y=x[0]-a[0],g=x[1]-a[1],E=(y*f-g*m)/_,M=(y*h-g*l)/_;if(E<1e-5||E>1-1e-5||M<1e-5||M>1-1e-5)continue;let S={at:o+E,strand:s},A={at:d+M,strand:p,other:S};S.other=A,e[s].crossings.push(S),e[p].crossings.push(A)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];i.includes(u)||i.push(u)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function RM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),p=4*(s*256+c);e[p]=128+h,e[p+1]=190+h+23*u,e[p+3]=255}}let r=new $t(e,256,256);return r.wrapS=r.wrapT=Kt,r.magFilter=St,r.minFilter=Dt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var xu=`
  float railShade(float d, float r, float soft) {
    return clamp(.5 + .5 * (r - abs(d)) / soft, 0., 1.) * min(1., r / soft);
  }
  float windowSun(vec3 p, vec3 sun) {
    float t = (p.z + 7.38) / max(-sun.z, .03);
    if (t < 0.) return 1.;
    vec2 q = p.xy + sun.xy * t;
    float soft = .006 + .006 * t, haze = soft + .0018 * t * t;
    vec2 d = abs(vec2(q.x, q.y + .0104 * q.x * q.x) - vec2(0., 2.94)) - vec2(5.82, 1.03);
    float edge = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - 1.6;
    float bars = max(railShade(q.y - .99, .038, soft), railShade(q.y - .48, .017, soft));
    bars = max(bars, railShade(q.y - .923, .016, soft));
    bars = max(bars, railShade(mod(q.x + .758, 1.516) - .758, .036, soft) * step(q.y, .99));
    return (1. - smoothstep(-haze, haze, edge)) * (1. - .94 * bars);
  }
`;function vu(n,e=""){return n.replace("#include <lights_fragment_begin>",rt.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function CM(n){let e=RM(),t=new mt({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=vu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${xu}

        // The tunnels sit outside the wall. Only their mouths admit the Sun.
        float hallSun(vec3 p, vec3 sun) {
          float past = (abs(p.x) - 8.) / max(-sun.x * sign(p.x), .01);
          vec2 mouth = p.yz + sun.yz * past - vec2(1.52, -5.73);
          if (p.y < 3.3 && abs(p.x) > 8.03 && p.z < -4. && dot(mouth, mouth) > 1.9) return 0.;
          return windowSun(p, sun);
        }

        // B's return is told overhead. The crown lights outward from its centre
        // and the ceiling star gains one lamp a second, from the window round.
        float welcome(vec3 p) {
          float crown = step(p.z, -6.44) * step(5.3, p.y) * (1. - step(3.6, abs(p.x)));
          float star = step(length(p.xz + vec2(0., 1.)), 2.0) * step(6., p.y);
          float turn = fract(atan(p.x, -1. - p.z) / 6.2831853 + .03125);
          float due = mix(1.5 * abs(p.x), 16. * floor(turn * 16.) / 16. - .6, star);
          return max(crown, star) * smoothstep(0., 1.4, homing - due);
        }

        void main() {
          float arrived = welcome(vPlace);
          // Only the sixteen outer lamps wake from near dark. The centre is always lit.
          float wake = vPlace.y > 6. ? 17. * step(1.5, length(vPlace.xz + vec2(0., 1.))) : 4.;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = vFinish.y * (.52 + .64 * roughnessFactor);`).replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
        totalEmissiveRadiance += diffuseColor.rgb * vFinish.z * 8. * service * (1. + wake * arrived);
        totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`).replace("#include <lights_fragment_end>",`
        // Lamps hidden behind the gallery kerb and the purlins, and the sky
        // beyond the glass, as closed-form lights. Mirror x to share both sides.
        vec3 way = inverseTransformDirection(geometryNormal, viewMatrix);
        vec2 n = vec2(way.x * sign(vPlace.x), way.y);
        vec2 at = vec2(abs(vPlace.x), vPlace.y);
        vec2 kerb = vec2(8.02, 4.18) - at;
        vec2 cove = vec2(5.62, 5.3) - at;
        float lamps = .30 * max(dot(n, kerb), 0.) / (.05 + dot(kerb, kerb)) * smoothstep(4.12, 4.2, at.y);
        lamps += .36 * max(dot(n, cove), 0.) / (.09 + dot(cove, cove)) * smoothstep(5.0, 5.16, at.y) * step(at.x, 5.66);
        vec2 over = vec2(6.16, -6.4) - vPlace.yz;
        lamps += (.15 + .4 * arrived) * max(dot(way.yz, over), 0.) / (.05 + dot(over, over)) * step(vPlace.z, -6.44) *
                 step(5.3, at.y) * (1. - smoothstep(2.9, 4.6, at.x));
        lamps += .16 * arrived * step(6., at.y) * step(vPlace.z, 1.5) * step(-3.2, vPlace.z);
        vec3 glass = vec3(-.42 * vPlace.x, 2.1 - vPlace.y, -8.9 - vPlace.z);
        float span = dot(glass, glass);
        vec3 fill = vec3(1., .43, .1) * lamps * service * 3.;
        fill += skylight * max(dot(way, glass), 0.) / sqrt(span) * 30. / (14. + span);
        fill += bounce * (.5 - .5 * way.y) * (1. - smoothstep(-2., 6., vPlace.z));
        float threshold = vPlace.z + 3.72;
        fill += vec3(1.1, .07, .012) * siren * smoothstep(-.1, .5, -way.z * sign(threshold)) / (1. + 3. * threshold * threshold);
        irradiance += fill * PI;
        #include <lights_fragment_end>
        reflectedLight.indirectSpecular += fill * material.specularColor * .55;
        reflectedLight.indirectDiffuse *= vColor.a;
        reflectedLight.indirectSpecular *= vColor.a;`),`
        // Before sunrise the Sun only glints here. Its wash would grey the walls.
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Hd({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),u=c+t*l,p=e+t*h,d=-u,x=r-p,v=-(d*d+x*x)/(2*(d*l+x*h)),m=u-v*l,f=p-v*h,_=Math.atan2(r-f,-m),y=[];for(let g=0;g<=s;g++){let E=_+(i-_)*g/s;y.push({x:m+v*Math.cos(E),y:f+v*Math.sin(E),nx:Math.cos(E),ny:Math.sin(E)})}y[0].x=0;for(let g=1;g<=o;g++){let E=i*(1-g/o);y.push({x:c+t*Math.cos(E),y:e+t*Math.sin(E),nx:Math.cos(E),ny:Math.sin(E)})}for(let g=1;g<=a;g++)y.push({x:n,y:e*(1-g/a),nx:1,ny:0});return y}var kd=(n,e)=>Hd({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function gu(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,f,_,y,g,E,M,S=1,A=1){n.push(f,_,y),e.push(g,E,M);let w=Math.abs(g),b=Math.abs(E),T=Math.abs(M);return w>=b&&w>=T?t.push(y,_):b>=T?t.push(f,y):t.push(f,_),i.push(m.r,m.g,m.b,S),r.push(m.metal,m.rough,m.service*A,m.siren),n.length/3-1}function a(m,f,_,y,g,E,M=1,S=1){let A=y[0]-f[0],w=y[1]-f[1],b=y[2]-f[2],T=g[0]-_[0],R=g[1]-_[1],I=g[2]-_[2],P=w*I-b*R,D=b*T-A*I,O=A*R-w*T,V=Math.hypot(P,D,O);if(V<1e-9)return;let L=P*E[0]+D*E[1]+O*E[2]<0,z=(L?-1:1)/V;P*=z,D*=z,O*=z;let F=($,X)=>typeof $=="number"?$:$[X],B=o(m,...f,P,D,O,F(M,0),F(S,0));o(m,..._,P,D,O,F(M,1),F(S,1)),o(m,...y,P,D,O,F(M,2),F(S,2)),o(m,...g,P,D,O,F(M,3),F(S,3)),L?s.push(B,B+2,B+1,B,B+3,B+2):s.push(B,B+1,B+2,B,B+2,B+3)}function c(m,f,_,y=1,g=y,E=1,M=1){let S=n.length/3,A=null;f.forEach((w,b)=>{let T=_[b];if(o(m,...w,y,E),o(m,...T,g,M),!b)return;let R=f[b-1],I=_[b-1];if(A===null){let D=T[0]-R[0],O=T[1]-R[1],V=T[2]-R[2],L=I[0]-w[0],z=I[1]-w[1],F=I[2]-w[2],B=(O*F-V*z)*w[3]+(V*L-D*F)*w[4]+(D*z-O*L)*w[5];Math.abs(B)>1e-12&&(A=B<0)}let P=S+2*b;A?s.push(P-2,P+1,P,P-2,P-1,P+1):s.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,f,_,y,g,E,M,S="",A=1){let w={r:[[_,y,E],[_,g,E],[_,g,M],[_,y,M],[1,0,0]],l:[[f,y,E],[f,y,M],[f,g,M],[f,g,E],[-1,0,0]],t:[[f,g,E],[f,g,M],[_,g,M],[_,g,E],[0,1,0]],b:[[f,y,E],[_,y,E],[_,y,M],[f,y,M],[0,-1,0]],f:[[f,y,M],[_,y,M],[_,g,M],[f,g,M],[0,0,1]],k:[[f,y,E],[f,g,E],[_,g,E],[_,y,E],[0,0,-1]]};for(let b in w)S.includes(b)||a(m,...w[b],A)}function h(m,f,_,y,g=8,E=!1){let M=[_[0]-f[0],_[1]-f[1],_[2]-f[2]],S=Math.hypot(...M);M.forEach((P,D)=>{M[D]=P/S});let A=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],w=[M[1]*A[2]-M[2]*A[1],M[2]*A[0]-M[0]*A[2],M[0]*A[1]-M[1]*A[0]],b=1/Math.hypot(...w);w.forEach((P,D)=>{w[D]=P*b});let T=[M[1]*w[2]-M[2]*w[1],M[2]*w[0]-M[0]*w[2],M[0]*w[1]-M[1]*w[0]],R=[],I=[];for(let P=0;P<=g;P++){let D=Math.cos(P*2*Math.PI/g),O=Math.sin(P*2*Math.PI/g),V=[0,1,2].map(L=>D*w[L]+O*T[L]);R.push([f[0]+y*V[0],f[1]+y*V[1],f[2]+y*V[2],...V]),I.push([_[0]+y*V[0],_[1]+y*V[1],_[2]+y*V[2],...V])}if(c(m,R,I),E)for(let[P,D]of[[R,-1],[I,1]])for(let O=1;O<g-1;O+=2){let V=M.map(L=>L*D);a(m,P[0].slice(0,3),P[O].slice(0,3),P[O+1].slice(0,3),P[Math.min(O+2,g)].slice(0,3),V)}}function u(m,f,_,y){for(let g=1;g<m.length;g++){let E=m[g-1],M=m[g];if(!M.m)continue;let S=M.x-E.x,A=M.r-E.r,w=Math.hypot(S,A),b=[],T=[];for(let R=0;R<=y;R++){let I=Math.cos(R*2*Math.PI/y),P=Math.sin(R*2*Math.PI/y),D=[A/w,-S/w*P,-S/w*I];b.push([E.x,f+E.r*P,_+(E.z??0)+E.r*I,...D]),T.push([M.x,f+M.r*P,_+(M.z??0)+M.r*I,...D])}c(M.m,b,T,E.shade??1,M.shade??1,M.lit?.[0]??1,M.lit?.[1]??1)}}function p(m,f,_,{faces:y=[-1,1],scale:g=null}={}){for(let E of y){let[M,S]=_[0];for(let[A,w,b,T=1]of _.slice(1)){let R=A-M,I=w-S,P=Math.hypot(R,I),D=[],O=[];m.forEach((V,L)=>{let[z,F]=g?g(V,L):[1,1],B=V.x?V.nx:0,$=V.x?V.ny:1/V.ny,X=[-V.nx*I/P,-V.ny*I/P,E*R/P];D.push([V.x+M*z*B,V.y+M*z*$,f+E*S*F,...X]),O.push([V.x+A*z*B,V.y+A*z*$,f+E*w*F,...X])}),b&&c(b,D,O,T),M=A,S=w}}}function d(m,f,_,y,g,E){let M=f.length,S=I=>{let P=f[(I+M)%M],D=f[(I+1)%M],O=Math.hypot(D[0]-P[0],D[1]-P[1]);return[(P[1]-D[1])/O,(D[0]-P[0])/O]},A=f.map(([I,P,D=0],O)=>{let V=S(!_&&!O?0:O-1),L=S(!_&&O===M-1?O-1:O),z=V[0]+L[0],F=V[1]+L[1],B=Math.hypot(z,F);z/=B,F/=B;let $=g/2/Math.max(.34,z*L[0]+F*L[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([X,re])=>y(I+X*$*z,P+X*$*F,re*(E+D)))}),[w,b]=f[0],T=y(w,b,0),R=y(w,b,1).map((I,P)=>I-T[P]);for(let I=0;I<(_?M:M-1);I++){let P=A[I],D=A[(I+1)%M];for(let O=0;O<3;O++)a(m,P[O],D[O],D[O+1],P[O+1],R)}}function x(m,f,_,y,g,E){for(let{points:M,closed:S,crossings:A}of f){let w=[],b=M.length-(S?0:1);for(let T=0;T<b;T++){let[R,I]=M[T],[P,D]=M[(T+1)%M.length],O=.72*y/Math.hypot(P-R,D-I);w.push([R,I,0]);let V=0;for(let{at:L,over:z}of A){if(Math.floor(L)!==T)continue;let F=L-T,B=z?E:-E;for(let $ of[Math.max(F-O,V+.02),Math.min(F+O,.985)])$<=V||(w.push([R+$*(P-R),I+$*(D-I),B]),V=$)}}S||w.push([...M.at(-1),0]),d(m,w,S,_,y,g)}}function v(){let m=new je,f=n.length/3,_=new Int8Array(4*f);for(let E=0;E<f;E++)for(let M=0;M<3;M++)_[4*E+M]=Math.round(127*e[3*E+M]);let y=new Uint16Array(4*f),g=new Uint8Array(4*f);for(let E=0;E<4*f;E++)y[E]=65535*i[E]+.5,g[E]=255*Math.min(1,r[E])+.5;return m.setIndex(s),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new tt(_,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new tt(y,4,!0)),m.setAttribute("finish",new tt(g,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:u,sweep:p,strap:d,weave:x,finish:v}}function n1(n){let e=new dt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ue},bounce:{value:new Ue}},i=CM(t),r=(N,W,Y,Q=0,J=0)=>{let{r:se,g:oe,b:ce}=new Ue(N);return{r:se,g:oe,b:ce,metal:W,rough:Y,service:Q/8,siren:J}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),h=r(14721098,.94,.28),u=r(9328176,.85,.4),p=r(16754243,.2,.4,.5),d=r(16752955,.1,.4,4.6),x=r(8117478,.1,.4,1.1),v=r(2821385,.2,.3,0,1),m=(N,W=16752955)=>r(W,.1,.5,N),f={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=Hd(f,14,12,2),g=Hd({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),E=N=>{let W=1;for(;W<g.length-1&&g[W].x<N;)W++;let Y=g[W-1],Q=g[W];return Y.y+(Q.y-Y.y)*(N-Y.x)/(Q.x-Y.x)+.22},M={rise:.66,run:.92,width:Math.hypot(.66,.92)};function S(N,W,Y){let Q=W/M.width,J=-Y*M.run/M.width;return[N.x+(M.rise*Q+J)*N.nx,N.y+(M.rise*Q+J)*N.ny,-7.42+M.run*Q+Y*M.rise/M.width]}let A=gu(),w=gu(),b=gu(),T=gu();function R(){let N=r(16754243,.2,.4,.3);w.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,u],[.008,.084,N],[-.006,.1,h],[-.004,.15,a],[.012,.18,u],[0,.2,h],[0,.225,h],[.02,.245,u],[.02,.28,s],[.075,.28,s],[.088,.292,h],[.104,.292,h],[.115,.28,u],[.62,.28,a]]);let W=_.filter(J=>J.y>3.6);for(let[J,se,oe,ce,Me]of[[0,.05,u,0,.035],[.05,.085,h,.035,.035],[.085,.12,u,.035,0],[.12,.2,s,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,u,.04,0]]){let Se=(U,C)=>W.map(G=>{let ee=(Me-ce)/(se-J),ue=M.rise/M.width,Z=M.run/M.width,me=1/Math.hypot(1,ee),fe=-ee*me;return[...S(G,U,C),G.nx*(fe*ue-me*Z),G.ny*(fe*ue-me*Z),fe*Z+me*ue]});w.strip(oe,Se(J,ce),Se(se,Me))}let Y=[],Q=[];for(let J of W){let[se,oe]=S(J,M.width,0);Y.push([se,oe,-6.47,0,0,-1]),Q.push([se,Math.min(oe,se<5.85?E(se):5.2),-6.47,0,0,-1])}w.strip(s,Y,Q);for(let J of[4.35,5.5]){let se=W.findIndex(Me=>Me.x>J),oe=W[se],ce=(Me,Se,U)=>S({x:oe.x+Me*oe.ny,y:oe.y-Me*oe.nx,nx:oe.nx,ny:oe.ny},Se,U);w.strap(u,[[-.27,.566],[.27,.566]],!1,ce,.15,.03),w.strap(d,[[-.21,.566],[.21,.566]],!1,ce,.045,.042)}}function I(){let{half:Q,spring:J,radius:se,turn:oe,apex:ce}=f,Me=Q-se+se*Math.cos(oe),Se=J+se*Math.sin(oe),U=-(Me*Me+(ce-Se)**2)/(2*((ce-Se)*Math.sin(oe)-Me*Math.cos(oe))),C=Me-U*Math.cos(oe),G=Se-U*Math.sin(oe),ee=(ne,te,de)=>{let ye=(Math.abs(ne)-C)/U,Re=Math.sqrt(1-ye*ye);return S({x:ne,y:G+U*Re,nx:Math.sign(ne)*ye,ny:Re},te+.566,de)},ue=[0,-.81,.58],Z=ne=>Math.abs(ne)<2.94?.5:.5*(3.48-Math.abs(ne))/(3.48-2.94),me=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let ne=1;ne<me.length;ne++){let te=me[ne-1],de=me[ne];A.face(l,ee(te,-Z(te),.012),ee(de,-Z(de),.012),ee(de,Z(de),.012),ee(te,Z(te),.012),ue)}let fe=(ne,te,de)=>ee(ne,te,de+.012),ie=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];A.strap(h,ie,!0,fe,.05,.062),A.strap(u,ie.map(([ne,te])=>[ne*.985,te*.885]),!0,fe,.016,.022),A.weave(h,Rc(mu(7,.84,1.12)),(ne,te,de)=>fe(ne,1.05*te,de),.042,.036,.016);for(let ne of[-1,1])A.strap(u,[[ne*2.955,-.445],[ne*2.955,.445]],!1,fe,.03,.058);for(let ne=-3;ne<=3;ne++){let te=Ii(8,ne?.062:.078,ne*.84,0,Math.PI/8);A.strap(ne?u:h,te,!0,fe,.022,.03),A.face(ne?p:x,...[1,3,5,7].map(de=>fe(...te[de],.012)),ue)}for(let ne of[-1,1])A.strap(h,Ii(4,.1,ne*3.16,0),!0,fe,.024,.03)}function P(){A.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),A.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),A.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let N=-6;N<=6;N++){let W=N*1.18;A.box(o,W-.55,W+.55,.055,.235,-7.57,-7.525,"kb"),A.box(u,W-.16,W+.16,.1,.18,-7.525,-7.5,"k"),A.box(d,W-.132,W+.132,.122,.158,-7.5,-7.485,"k")}for(let[N,W,Y,Q]of[[.99,.038,h,20],[.923,.016,u,8],[.48,.017,c,8]])A.rod(Y,[-7.78,N,-7.35],[7.78,N,-7.35],W,Q);for(let N=-5;N<=5;N++){let W=N*1.516;A.rod(o,[W,0,-7.35],[W,.982,-7.35],.032,8);for(let[Y,Q,J,se]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,u]])A.rod(se,[W,Y,-7.35],[W,Y+Q,-7.35],J,10,Y<.87);A.rod(u,[W-.058,.99,-7.35],[W+.058,.99,-7.35],.048,14);for(let Y of[-1,1])A.rod(h,[W+Y*.046,.99,-7.35],[W+Y*.067,.99,-7.35],.052,16,!0)}}function D(N,W,Y){let Q=({y:J,x:se})=>{let oe=Math.exp(-(((J-4.3)/1.25)**2)),ce=Math.max(0,1-J/.9);return[.86+.75*oe*(se>4?1:0)+.1*ce,1+.28*ce*ce-.2*Math.max(0,1-se/7)]};if(N.sweep(g,W,[[.055,0],[.055,.042,s,.5],[.012,.056,u],[0,.07,h],[0,.088,h],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,u],[.36,.268,o],[.372,.25,s,.5],[.392,.25,h],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:Q}),N.box(u,7.735,7.8,.92,2.2,W-.058,W+.058,"r"),N.box(d,7.726,7.74,1,2.12,W-.017,W+.017,"r"),N.box(c,7.7,8.05,0,.13,W-.4,W+.4,"br"),N.box(h,7.712,8.05,.13,.152,W-.385,W+.385,"br"),!!Y)for(let J=1;J<g.length;J++){let se=g[J-1],oe=g[J],ce=Math.hypot(oe.x-se.x,oe.y-se.y),Me=Math.max(1,Math.round(ce/.42));for(let Se=0;Se<Me;Se++){let U=(Se+.16)/Me,C=(Se+.84)/Me;if(se.y+(oe.y-se.y)*U<.3)continue;let[G,ee]=Q(se),[ue,Z]=Q(oe);for(let me of[-1,1]){let fe=(ne,te)=>{let de=G+(ue-G)*ne,ye=ee+(Z-ee)*ne,Re=se.nx+(oe.nx-se.nx)*ne,Ae=se.ny+(oe.ny-se.ny)*ne;return[se.x+(oe.x-se.x)*ne+te*de*Re,se.y+(oe.y-se.y)*ne+te*de*Ae,W+me*(.268*ye+.006)]},ie=.1/ce;N.face(v,fe(U,.17),fe(C,.17),fe(C+ie,.235),fe(U+ie,.235),[0,0,me])}}}}let O=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function V(N,W,Y,Q){let J=(Y-W)/Q,se=.28,oe=.27,ce=m(2.6,3021586);for(let Me=0;Me<3;Me++){let Se=7.98-Me*oe,U=Se-oe,C=3.2+Me*se,G=C+se,ee=Z=>Se-oe*(1-Math.sqrt(Math.max(0,1-Z*Z))),ue=Me%2?Q+1:Q;for(let Z=0;Z<ue;Z++){let me=W+(Z-Me%2/2)*J;for(let fe of[0,1]){let ie=ne=>Math.min(Y,Math.max(W,me+(fe?1-ne:ne)*J));if(!(Math.abs(ie(0)-ie(.5))<1e-6)){for(let ne=1;ne<O.length;ne++){let[te,de]=O[ne-1],[ye,Re]=O[ne],Ae=C+de*se*.93,Ne=C+Re*se*.93;N.face(ce,[U,Ae,ie(te)],[U,Ne,ie(ye)],[ee(Re),Ne,ie(.5)],[ee(de),Ae,ie(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-de)**2]),N.face(o,[U,Ae,ie(te)],[U,Ne,ie(ye)],[U,G,ie(ye)],[U,G,ie(te)],[-1,0,0],[.7,.7,1,1]);let j=Ee=>Ee-.055*(1-Ee);te&&N.face(u,[U-.004,Ae,ie(te)],[U-.004,Ne,ie(ye)],[U-.004,Ne+.016,ie(j(ye))],[U-.004,Ae+.008,ie(j(te))],[-1,0,0])}N.face(ce,[U,C,ie(0)],[Se,C,ie(.5)],[Se,C,ie(0)],[Se,C,ie(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!fe&&ie(0)>W&&N.box(h,U-.012,U+.016,C-.02,C+.03,ie(0)-.012,ie(0)+.012,"r")}}}}}function L(N,W,Y,Q,J){V(N,W,Y,Q),N.box(o,7.1,8.42,4.04,4.16,W,Y,"r"),N.box(h,7.088,7.1,4.16-.034,4.16-.012,W,Y,"r"),N.box(u,7.088,7.1,4.052,4.064,W,Y,"r");let oe=Math.max(2,Math.round((Y-W)/.82));for(let C=0;C<=oe;C++){let G=W+.05+(Y-W-.1)*C/oe;N.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),N.box(u,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),C&&C%2&&N.box(d,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[C,G,ee]of[[.92,.024,h],[.62,.011,u],[.32,.011,u]])N.rod(ee,[7.16,4.16+C,W+.03],[7.16,4.16+C,Y-.03],G,6);N.face(a,[8.34,4.16,W],[8.34,4.16,Y],[8.34,6.4,Y],[8.34,6.4,W],[-1,0,0]);let ce=Math.max(2,Math.round((Y-W)/.8));for(let C=1;C<ce;C++){let G=W+(Y-W)*C/ce;Math.abs(G-J)>.55&&N.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let Me=kd(.36,1.72),Se=m(1),U=C=>.06+.78*(C/1.72)**2;for(let C of[-1,1])for(let G=1;G<Me.length;G++){let ee=Me[G-1],ue=Me[G],Z=(me,fe,ie)=>[fe,4.16+me.y+ie*(me.x?me.ny:1),J+C*(me.x+(me.x?ie*me.nx:0))];for(let[me,fe]of G===Me.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ie={...ee,y:ue.y+(ee.y-ue.y)*fe},ne={...ue,y:ue.y+(ee.y-ue.y)*me};N.face(Se,Z(ie,8.33,0),Z(ne,8.33,0),[8.33,4.16+ne.y,J],[8.33,4.16+ie.y,J],[-1,0,0],.5,[U(ie.y),U(ne.y),U(ne.y)*1.25,U(ie.y)*1.25])}N.face(u,Z(ee,8.3,0),Z(ue,8.3,0),Z(ue,8.3,.06),Z(ee,8.3,.06),[-1,0,0])}for(let C of[J-.18,J,J+.18])N.box(a,8.29,8.33,4.16,4.16+1.66,C-.01,C+.01,"rb");N.box(a,8.29,8.33,4.16+.82,4.16+.85,J-.36,J+.36,"r"),N.face(s,[5.95,5.36,W],[5.95,5.36,Y],[8.42,6.34,Y],[8.42,6.34,W],[0,-1,0],.35)}function z(){w.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),b.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),b.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),b.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let Y of[1.46,1.98])b.box(a,7.95,8.42,0,6.4,Y-.012,Y+.012,"rtb");let N=[],W=[];for(let Y of _){let[Q,J]=S(Y,M.width,0);N.push([Q,J,-6.52,0,0,1]),W.push([Q+(8.42-Q)*Y.nx,J+(6.42-J)*Y.ny,-6.52,0,0,1])}w.strip(s,N.slice(0,26),W.slice(0,26),.5)}function F(N,W,Y,Q,J){for(let[ce,Me]of Q)for(let Se=0;Se<J;Se++){let U=W+(Y-W)*Se/J,C=W+(Y-W)*(Se+1)/J,G=(Z,me,fe=0)=>[Z,E(Z)+fe,me],ee=(Z,me)=>[G(ce+Z,U+Z,me),G(Me-Z,U+Z,me),G(Me-Z,C-Z,me),G(ce+Z,C-Z,me)],ue=[[ee(0,0),ee(.1,0),o,1],[ee(.1,0),ee(.114,.004),h,.8],[ee(.114,.004),ee(.15,.06),a,.8],[ee(.15,.06),ee(.24,.06),o,.7],[ee(.24,.06),ee(.27,.11),a,.5]];for(let[Z,me,fe,ie]of ue)for(let ne=0;ne<4;ne++)N.face(fe,Z[ne],Z[(ne+1)%4],me[(ne+1)%4],me[ne],[0,-1,0],ie);N.face(a,...ee(.27,.11),[0,-1,0],.8)}let se=E(5.85);N.box(o,5.74,5.98,se-.2,se+.12,W,Y,"tfk"),N.box(h,5.728,5.74,se-.17,se-.15,W,Y,"rfk"),N.box(u,5.76,5.96,se-.214,se-.2,W,Y,"tfk");let oe=Math.round((Y-W)/.95);for(let ce=0;ce<oe;ce++){let Me=W+(Y-W)*(ce+.5)/oe;N.box(d,5.835,5.885,se-.222,se-.213,Me-.11,Me+.11,"t")}}function B(N,W,Y,Q,J,se,oe=a){let ce=new gt([[Y,0],[Q,0],[Q,J],[Y,J]].map(C=>new be(...C)));for(let C of se)ce.holes.push(new Fn(C.map(G=>new be(...G))));let Me=new di(ce),Se=Me.attributes.position,U=Me.index;for(let C=0;C<U.count;C+=3){let[G,ee,ue]=[0,1,2].map(Z=>{let me=U.getX(C+Z);return[W,Se.getY(me),Se.getX(me)]});N.face(oe,G,ee,ue,ue,[-1,0,0])}Me.dispose()}function $(N,W,Y,Q,J=.12){let se=kd(Y,Q-J),oe=se.map(C=>[W+C.x,J+C.y]).concat(se.slice(1).reverse().map(C=>[W-C.x,J+C.y]));for(let C of[-1,1])for(let G=1;G<se.length;G++){let ee=se[G-1],ue=se[G],Z=(me,fe,ie=0)=>[fe,J+me.y+ie*(me.x?me.ny:1),W+C*(me.x+(me.x?ie*me.nx:0))];N.face(o,Z(ee,7.98),Z(ue,7.98),Z(ue,8.32),Z(ee,8.32),[-1,-X(ee),-C*X(ee)],[1,1,.4,.4]),N.face(h,Z(ee,7.972),Z(ue,7.972),Z(ue,7.972,.022),Z(ee,7.972,.022),[-1,0,0]),N.face(u,Z(ee,7.975,.05),Z(ue,7.975,.05),Z(ue,7.975,.062),Z(ee,7.975,.062),[-1,0,0])}let ce=[0,.12,.3,.6,1.05,1.7,Q-J],Me=m(4.6,2758411),Se=C=>1.5*Math.exp(-2.1*C);for(let C=1;C<ce.length;C++)for(let G of[-1,1]){let ee=ce[C-1],ue=ce[C];N.face(Me,[8.32,J+ee,W],[8.32,J+ee,W+G*Y],[8.32,J+ue,W+G*Y],[8.32,J+ue,W],[-1,0,0],[.7,.3,.3,.7],[Se(ee),.35*Se(ee),.35*Se(ue),Se(ue)])}N.box(h,8.306,8.32,J+.3,1.84,W-.008,W+.008,"r");let U=(C,G,ee)=>[8.318-ee,2.02+G,W+C];N.strap(h,Ii(8,.13,0,0,Math.PI/8),!0,U,.018,.02);for(let C of[0,Math.PI/4])N.strap(u,Ii(4,.118,0,0,C),!0,U,.014,.014+.004*C);return N.box(u,7.965,8.3,J,J+.045,W-Y,W+Y,"rb"),N.box(d,7.95,7.972,J+.155,J+.195,W-Y*.74,W+Y*.74,"r"),N.box(a,7.955,8.02,J+.045,J+.14,W-Y,W+Y,"rb"),oe}let X=N=>N.ny>.02?N.ny:.02;function re(){let Q=Array.from({length:48},(U,C)=>{let G=C*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});B(w,7.98,-7.44,-3.98,3.2,[Q]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let U=0;U<16;U++){let C=(U+.5)*Math.PI/8,G=1.52+1.515*Math.sin(C),ee=-5.73+1.515*Math.cos(C);G<.03||w.rod(h,[7.862,G,ee],[7.846,G,ee],.021,6,!0)}let J=12,se=7,oe=4,ce=m(1.1,8014370);for(let U=0;U<J;U++){let C=(Z,me)=>{let fe=(U+Z*1.02)*2*Math.PI/J+.95*me,ie=1.41-.27*me**.8-.075*Z;return[7.95+1.15*me,1.52+ie*Math.sin(fe),-5.73+ie*Math.cos(fe),fe]},G=(Z,me)=>{let fe=C(Z,me),ie=C(Z+.02,me),ne=C(Z,me+.02),te=[ie[0]-fe[0],ie[1]-fe[1],ie[2]-fe[2]],de=[ne[0]-fe[0],ne[1]-fe[1],ne[2]-fe[2]],ye=[te[1]*de[2]-te[2]*de[1],te[2]*de[0]-te[0]*de[2],te[0]*de[1]-te[1]*de[0]],Ae=(ye[1]*Math.sin(fe[3])+ye[2]*Math.cos(fe[3])>0?-1:1)/Math.hypot(...ye);return[fe[0],fe[1],fe[2],ye[0]*Ae,ye[1]*Ae,ye[2]*Ae]};for(let Z=0;Z<oe;Z++){let me=Z/oe,fe=(Z+1)/oe,ie=[],ne=[];for(let te=0;te<=se;te++)ie.push(G(me,te/se)),ne.push(G(fe,te/se));w.strip(Z===oe-1?h:u,ie,ne,.45+.5*me,.45+.5*fe)}let ee=[],ue=[];for(let Z=0;Z<=se;Z++){let me=Z/se,fe=C(1,me),ie=fe[3],ne=[0,Math.cos(ie),-Math.sin(ie)];ee.push([fe[0],fe[1],fe[2],...ne]);let te=1.41-.27*me**.8+.004;ue.push([fe[0],1.52+te*Math.sin(ie),-5.73+te*Math.cos(ie),...ne])}w.strip(ce,ee,ue,.9)}let Me=U=>-.82*Qe.smoothstep(U,8.6,14.6),Se=[{x:9.1,r:1.14,z:Me(9.1)}];for(let U=0;U<7;U++){let C=9.28+U*.86,G=.92**U,ee=.8**U,ue=(Z,me,fe,ie=1)=>Se.push({x:C+Z,r:me,m:fe,z:Me(C+Z),shade:ie});ue(0,1.15,a,.5*G),ue(.02,1.04,u,G),ue(.03,1.02,h,G),ue(.16,1.02,u,.7*G),ue(.18,1.06,s,.4),ue(.185,1.1,m(3.2*ee),1),ue(.2,1.15,s,.5),Se.push({x:C+.56,r:1.15,m:m(4.4*ee,3350543),z:Me(C+.56),shade:.4*G,lit:[1,.1]})}Se.push({x:15.3,r:1.1,m:s,z:Me(15.3),shade:.3},{x:15.3,r:.62,m:a,z:Me(15.3),shade:.5},{x:15.3,r:.57,m:p,z:Me(15.3)},{x:15.3,r:.01,m:s,z:Me(15.3),shade:.5}),w.turned(Se,1.52,-5.73,40);for(let U=0;U<8;U++){let C=9+U*.78,G=C+.78,ee=-5.73+Me(C),ue=-5.73+Me(G),Z=.78;w.face(a,[C,Z,ee-.86],[G,Z,ue-.86],[G,Z,ue+.86],[C,Z,ee+.86],[0,1,0],.9-.08*U);for(let me of[-1,1])w.face(m(1.5*.82**U),[C,Z+.004,ee+me*.62],[G,Z+.004,ue+me*.62],[G,Z+.004,ue+me*.65],[C,Z+.004,ee+me*.65],[0,1,0])}w.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function le(){let N=[-2.96,.96].map(W=>$(b,W,.33,2.72));B(b,7.98,-3.46,1.46,3.2,N);for(let W of[-3.42,-2.5,.5,1.42])b.box(o,7.94,7.98,0,3.2,W-.03,W+.03,"rb")}function K(){b.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),b.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),b.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),b.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([Y,Q,J])=>{b.rod(J,[8.2,.3,Y],[8.2,3.2,Y],Q,10);for(let se of[.5,1.5,2.5])b.rod(h,[8.2,se,Y],[8.2,se+.035,Y],Q+.014,10,!0)});for(let Y=0;Y<13;Y++){let Q=.62+Y*.17;b.face(a,[8.1,Q,2.72],[8.1,Q,3.2],[8.3,Q+.13,3.2],[8.3,Q+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let Y of[2.7,3.22])b.box(c,8.06,8.32,.5,2.86,Y-.02,Y+.02,"rb");b.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),b.box(d,7.905,7.916,.13,.17,2.58,3.06,"r")}function q(){b.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),b.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let N=[];for(let ce=0;ce<=10;ce++){let Me=Math.PI/2*(1-ce/10);N.push({x:3.94+.584*Math.cos(Me),y:4.94+.584*Math.sin(Me),nx:Math.cos(Me),ny:Math.sin(Me)})}for(let ce=1;ce<=N.length-1;ce++){let Me=N[ce-1],Se=N[ce];for(let U of[-1,1])b.face(a,[Me.x,Me.y,4+U*.165],[Se.x,Se.y,4+U*.165],[4.6,5.6,4+U*.165],[4.6,5.6,4+U*.165],[0,0,U])}let W=[{x:0,y:5.524,nx:0,ny:1},...N,{x:4.524,y:0,nx:1,ny:0}];b.sweep(W,4,[[.03,0],[.03,.05,s],[.01,.066,u],[.01,.08,p],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,s],[.09,.23,s],[.1,.246,u],[.27,.246,o],[.29,.22,h],[.3,.16,s]]);let Y=3.72,Q=kd(1.02,4.25),J=6.42;b.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let ce of[-1,1])for(let Me=1;Me<Q.length;Me++){let Se=Q[Me-1],U=Q[Me],C=(G,ee,ue)=>[J+ce*(G.x+(G.x?ee*G.nx:0)),.16+G.y+ee*(G.x?G.ny:1),ue];b.face(a,C(Se,0,3.83),C(U,0,3.83),C(U,.09,Y),C(Se,.09,Y),[0,0,-1],[.5,.5,1,1]),b.face(h,C(Se,.09,Y),C(U,.09,Y),C(U,.112,Y),C(Se,.112,Y),[0,0,-1]),b.face(o,C(Se,.112,Y),C(U,.112,Y),C(U,.22,Y+.03),C(Se,.22,Y+.03),[0,0,-1]),b.face(a,C(Se,0,3.832),C(U,0,3.832),[J,.16+U.y,3.832],[J,.16+Se.y,3.832],[0,0,-1],[.5,.5,1,1])}let se=(ce,Me,Se)=>[J+ce,2.55+Me,3.83-Se],oe=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];b.strap(h,oe,!0,se,.02,.02),b.strap(u,oe.map(([ce,Me])=>[ce*.9,Me*.96]),!0,se,.012,.012),b.weave(h,Rc(Ac([{points:Ii(8,.5),reach:3}],1.12)),se,.03,.026,.01),b.strap(u,Ii(8,.56),!0,se,.02,.02),b.box(u,J-.045,J+.045,.95,1.85,3.8,3.832,"f"),b.box(d,J-.014,J+.014,1.02,1.78,3.788,3.8,"f"),b.box(o,4.85,8,0,.16,3.66,3.835,"fb"),b.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let ce=0;ce<=4;ce++){let Me=ce*.87-.305,Se=ce*.87+.305;b.box(s,Math.max(0,Me-.05),Se+.05,5.93,6.05,3.78,3.835,"f"),b.box(ce?x:d,Math.max(0,Me),Se,5.974,6.008,3.765,3.78,"f")}}function pe(){let J=[0,-1,0],se=(Z,me,fe)=>[Z,6.24-fe,-1+me],oe=(Z,me)=>[Z*Math.cos(me*2*Math.PI/64),Z*Math.sin(me*2*Math.PI/64)],ce=new gt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(Z=>new be(...Z)));ce.holes.push(new Fn(Array.from({length:64},(Z,me)=>new be(...oe(2.24,me)))));let Me=new di(ce),Se=Me.attributes.position;for(let Z=0;Z<Me.index.count;Z+=3){let[me,fe,ie]=[0,1,2].map(ne=>{let te=Me.index.getX(Z+ne);return[Se.getX(te),6.05,-1+Se.getY(te)]});T.face(a,me,fe,ie,ie,J)}Me.dispose();let U=Z=>{for(let me=1;me<Z.length;me++){let[fe,ie]=Z[me-1],[ne,te,de,ye]=Z[me],Re=ne-fe,Ae=te-ie,Ne=Math.hypot(Re,Ae),j=[],Ee=[];for(let Ce=0;Ce<=64;Ce++){let[Be,Te]=oe(1,Ce),we=[Be*Ae/-Ne,Re/Ne,Te*Ae/-Ne];j.push([fe*Be,ie,-1+fe*Te,...we]),Ee.push([ne*Be,te,-1+ne*Te,...we])}T.strip(de,j,Ee,ye??1)}};U([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,s,.5],[2.17,6.03,p],[2.15,6,h],[2.12,6,h],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let C=Ii(16,2.09/Math.cos(Math.PI/16));T.weave(h,Rc(Ac([{points:C,reach:5}],1.1)),se,.062,.06,.024);let G=Ii(16,1,0,0,Math.PI/16);T.weave(u,Rc(Ac([{points:G,reach:4}],1)),se,.036,.04,.014);let ee=m(.24);for(let Z=0;Z<16;Z++){let me=Z*Math.PI/8,fe=1.8*Math.cos(me),ie=1.8*Math.sin(me),ne=Ii(8,.074,fe,ie,me);T.strap(u,ne,!0,se,.02,.034),T.face(ee,...[1,3,5,7].map(te=>se(...ne[te],.012)),J)}U([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,u],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let ue=[];for(let Z of[.24,.13,.001])ue.push(Array.from({length:25},(me,fe)=>{let ie=fe*Math.PI/12;return[Z*Math.cos(ie),6.24-.18+.05*(Z/.24)**2,-1+Z*Math.sin(ie),0,-1,0]}));T.strip(m(3),ue[0],ue[1],1,1,.2,.6),T.strip(m(3),ue[1],ue[2],1,1,.6,1)}z(),R(),I(),P(),re(),L(w,-7.3,-3.99,10,-5.45),F(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(w,-3.72,!0),le(),L(b,-3.45,1.45,15,-1),F(b,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),D(b,1.72,!1),L(b,1.99,3.7,5,2.86),F(b,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),K(),q(),pe();for(let[N,W,Y]of[["window",A],["bow",w,!0],["stern",b,!0],["rosette",T]]){let Q=W.finish();for(let J of Y?[1,-1]:[1]){let se=new We(Q,i);se.name="Gallery \u2022 "+N,se.scale.x=J,se.receiveShadow=!0,e.add(se)}}n.add(e);let ge=new Ue(.05,.1,.24),xe=new Ue(.2,.25,.42),Ie=new Ue(1.15,.62,.26),ze=new Ue(.34,.17,.06);return e.update=(N,{dawn:W,alert:Y,homing:Q=0})=>{let J=Math.max(0,2*W-1);t.service.value=1-.86*Y-.15*J,t.siren.value=Y,t.homing.value=Q,t.daylight.value=.3+.8*J,W<.5?t.skylight.value.lerpColors(ge,xe,2*W):t.skylight.value.lerpColors(xe,Ie,J),t.bounce.value.copy(ze).multiplyScalar(J)},e.update(0,{dawn:.5,alert:0}),e}var _u=Math.PI,yu=40,Cc=.54,Zi={brass:"#ffce7c",ivory:"#e9dfc8",dark:"#0b1a28"},bu={graphite:[1714745,0,.5,.12],shadow:[395792,0,.6],enamel:[1192010,0,.16],trim:[16764540,1,.26,.16],alloy:[5925496,.85,.36,.3],ceramic:[15129021,0,.3],hose:[1053722,0,.7]},Mu=[16777215,0,.5,0,1,.16],ft=(n,e,t,i=3,r=0,s=0)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([o,a],c)=>Array.from({length:i+1},(l,h)=>{let u=(c+h/i)*_u/2;return[r+o*(n/2-t)+t*Math.cos(u),s+a*(e/2-t)+t*Math.sin(u)]})),gi=(n,e,t=0,i=0)=>new Oe().makeRotationX(-t).setPosition(i,n,e),Lr=(n,e,t,i)=>new Oe().makeRotationY(n*_u/2).setPosition(n*e,t,i),i1=(n,e=600)=>`${e} ${n.toFixed(1)}px Outfit, system-ui, sans-serif`;function Ic(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d"),r={},s=[];function o(u,p,d,x,v,m,f=v){r[u]=[p/n,1-(d+v)/e,(p+x)/n,1-d/e,x/f,v/f],s.push([p,d,x,v,m])}function a(u,p,d,x,v,{align:m="center",weight:f=600,tracking:_=.08}={}){i.font=i1(x,f),i.letterSpacing=_*x+"px",i.textAlign=m,i.fillStyle=v,i.fillText(u,p+(m==="center"?_*x/2:0),d+x*.35),i.letterSpacing="0px"}function c(u,p,d=Zi.ivory){let x=0;for(let v of u){let m=v[0]==="<",f=m?v.slice(1):v,_=Math.ceil(f.length*yu*.82+16);x+_>n&&(x=0,p+=54),o(v,x,p,_,48,()=>a(f,m?0:_/2,24,yu,d,{align:m?"left":"center"}),yu),x+=_+6}}function l(u){o("band",0,u,1024,40,(p,d)=>{let x=Math.round(p/d);i.translate(p/2,d/2),i.strokeStyle=Zi.brass,i.lineWidth=2;for(let{points:v,closed:m}of mu(x,p/x,1.18))i.beginPath(),v.forEach(([f,_],y)=>y?i.lineTo(f,_):i.moveTo(f,_)),m&&i.closePath(),i.stroke()}),o("screw",0,u+46,24,24,p=>{i.fillStyle="#7d8b97",i.beginPath(),i.arc(p/2,p/2,p/2-1,0,2*_u),i.fill(),i.fillStyle="#050a10",i.fillRect(p*.2,p/2-2,p*.6,4),i.fillRect(p/2-2,p*.2,4,p*.6)}),o("frame",34,u+46,28,28,p=>{i.strokeStyle=Zi.ivory+"c0",i.lineWidth=3,i.beginPath(),i.roundRect(2,2,p-4,p-4,11),i.stroke()})}function h(){let u=new Hi(t);u.colorSpace=zt,u.anisotropy=8;let p=()=>{if(i){i.clearRect(0,0,n,e);for(let[d,x,v,m,f]of s)i.save(),i.beginPath(),i.rect(d,x,v,m),i.clip(),i.translate(d,x),f(v,m),i.restore();u.needsUpdate=!0}};return p(),document.fonts?.load(i1(yu))?.then(p,()=>{}),u}return{ctx:i,art:r,cell:o,text:a,words:c,stock:l,print:h}}function na(n,e,t){function i(g,E){let M=n.frame.clone(),S=e.frame.clone();n.frame.multiply(g),e.frame.multiply(g),E(),n.frame.copy(M),e.frame.copy(S)}let r=g=>[-1,1].forEach(g);function s(g,E,M,S,A,{slot:w="engraved",turn:b=0,shade:T=1}={}){let[R,I,P,D,O,V]=t[g],L=new Mt(O*E,V*E),{uv:z}=L.attributes;for(let F=0;F<4;F++)z.setXY(F,z.getX(F)?P:R,z.getY(F)?D:I);e.add(w,L,{at:[g[0]==="<"?M+O*E/2:M,S,A+8e-4],spin:b?[0,0,b]:null,shade:T})}function o(g,E,M,S,A,w=.017){for(let b of[-1,1])for(let T of[-1,1])s("screw",.0085,M+b*(g/2-w),S+T*(E/2-w),A)}let a=(g,E,{x:M=0,name:S="graphite",edge:A="alloy",bevel:w=.005,...b}={})=>n.slab(S,g,E,{plane:"zy",centred:!0,at:[M,0,0],edge:A,bevel:w,...b});function c(g,E,M,S,{x:A=0,wide:w=.14}={}){a([[E-.02,0],[M+.06,0],[M+.06,.045],[E-.02,.045]],g+w,{x:A,name:"shadow",bevel:.006}),a([[E+.01,.045],[M-.01,.045],[M-.01,.06],[E+.01,.06]],g-.02,{x:A,name:"shadow",edge:"shadow",bevel:0}),a([[E,.06],[M,.06],[M+(S-.06)/6,S],[E,S]],g,{x:A})}function l(g,E,{x:M=0,y:S=0,z:A=0,r:w=.018,depth:b=.009,edge:T="trim",bevel:R=.003,holes:I=[],fixed:P=!0,name:D="graphite"}={}){let O=ft(g,E,w,3,M,S);n.loft("shadow",O,[[.0025,A+8e-4],[-.004,A+8e-4]]),n.slab(D,O,b,{edge:T,bevel:R,holes:I,at:[0,0,A]});for(let V of I)n.sheet("shadow",V,A+.001),n.loft("alloy",V,[[0,A+b],[0,A+.001]],{shade:.7});return P&&o(g,E,M,S,A+b),A+b}function h(g,E,{x:M=0,y:S=0,z:A=0,margin:w=.045,top:b=0,title:T=null,em:R=.05}={}){let I=Math.round((E-.048)/.044),P=S-b/2,D=ft(g-2*w,E,.018,3,M,P),O=l(g,E+2*w+b,{x:M,y:S,z:A,holes:[D],edge:"alloy"});for(let V=0;V<I;V++)n.slab("alloy",ft(g-2*w-.03,.02,.004,1),.0075,{at:[M,P+(V-(I-1)/2)*.044,A+.001],shade:.8});T&&s(T,R,M,S+(E+w)/2,O)}function u(g,E,M,{x:S=0,y:A=0,z:w=0,em:b=.02}={}){let T=new Mt(g,E,3,3),{position:R,uv:I}=T.attributes,[P,D,O,V]=t.frame;for(let L=0;L<16;L++){let z=L%4,F=L>>2,B=X=>X%3?.007:0,$=X=>X%3?.5:X/3;R.setXY(L,(z<2?-1:1)*(g/2-B(z)),(F<2?1:-1)*(E/2-B(F))),I.setXY(L,P+(O-P)*$(z),V+(D-V)*$(F))}e.add("engraved",T,{at:[S,A,w+7e-4]}),M&&s("<"+M,b,S-g/2+.011,A+E/2-.008-b*.5,w)}function p(g,{x:E=0,y:M=0,z:S=0,pitch:A=.15,em:w=.02}={}){n.sheet("shadow",ft(A*2+.05,.012,.0058,2,E,M),S+6e-4),n.slab("trim",ft(.05,.007,.001,1,E,M),.0014,{bevel:0,at:[0,0,S]}),g.forEach((b,T)=>{let R=E+(T-1)*A;n.sheet("trim",ft(.003,.009,.001,1,R,M+.0155),S+8e-4),s(b,w,R,M-.026,S)})}function d(g,E,M,S=.7,A="ring",w=32){let b=(O,V,L)=>n.lathe(O,V.map(([z,F])=>[z*S,F*S]),w,{at:[g,E,M],axis:[0,0,1],...L});b("graphite",[[.106,0],[.106,.01]]),b("trim",[[.106,.01],[.101,.015]]),b("graphite",[[.101,.015],[.089,.015],[.0862,.012],[.0862,0]]),b(A,[[.0862,.003],[.0772,.003]]),b("alloy",[[.0745,0],[.0745,.024]]),b("trim",[[.0745,.024],[.0745,.029],[.0695,.034],[.06,.034],[.057,.031],[.057,.028]]),b("enamel",[[.057,.028],[0,.028]]);let T=[],R=[],I=[],P=[],D=O=>{let V=O*_u/8,L=S*(O%2?.0195:O%4?.037:.053);return new H(L*Math.sin(V),L*Math.cos(V),.0283*S)};for(let O=0;O<16;O++){let V=[new H(0,0,.034*S),D(O+1),D(O)],L=V[1].clone().sub(V[0]).cross(V[2].clone().sub(V[0])).normalize();for(let z of V)T.push(...z),R.push(...L),I.push(z.x,z.y),P.push(P.length)}return n.add("trim",n.raw(T,R,I,P),{at:[g,E,M]}),s("OPEN",.02,g,E-.106*S-.014,M),{point:new H(g,E,M+.034*S).applyMatrix4(n.frame),normal:new H(0,0,1).transformDirection(n.frame),travel:.0135*S}}function x(g,E,M){let S=ft(.018,.05,.006,2,0,-.006);n.slab("shadow",ft(.076,.104,.006,2),.003,{bevel:.001,at:[g,E,M]}),n.slab("alloy",ft(.012,.03,.004,1),.024,{bevel:.003,at:[g,E-.006,M+.003]}),n.slab("graphite",ft(.052,.088,.006,2),.032,{bevel:.003,edge:"trim",holes:[S],at:[g,E,M+.003]}),n.loft("shadow",S,[[0,.032],[0,.008]],{at:[g,E,M+.003]}),n.sheet("shadow",S,.008,{at:[g,E,M+.003]}),n.rod("alloy",[g-.036,E+.049,M+.012],[g+.036,E+.049,M+.012],.0055,8),r(A=>n.slab("alloy",ft(.01,.018,.002,1),.018,{bevel:.002,at:[g+A*.033,E+.049,M]}))}let v=(g,E,M,S=0)=>a([[M-.018,E],[M-.018,E+.011],[M+.001,E+.009],[M+.005,E+.004],[M+.005,E-.012]],g,{x:S,name:"ceramic",edge:"ceramic",bevel:.003});function m(g,E,M,S=.024){let[A,w,b,T,R]=t.band,I=Math.round(R),P=S*R/I,D=Math.floor((g-.01)/P);n.slab("enamel",ft(g,S+.008,.001,1,0,E),.003,{bevel:.0015,edge:"trim",at:[0,0,M]});for(let O=0;O<D;O+=I){let V=Math.min(I,D-O),L=new Mt(V*P,S),{uv:z}=L.attributes;for(let F=0;F<4;F++)z.setXY(F,A+(b-A)*z.getX(F)*V/I,z.getY(F)?T:w);e.add("engraved",L,{at:[(O+V/2-D/2)*P,E,M+.0038]})}}function f(g,E,M,S=0){n.lathe("alloy",[[.014,0],[.014,.003],[.012,.005],[0,.005]],16,{at:[g,E,M],axis:[0,0,1]}),n.slab("alloy",ft(.006,.022,.002,1),.005,{bevel:.001,at:[g,E,M+.004],spin:[0,0,S]})}function _(g,E,M,S=.06){n.slab("alloy",ft(.034,S,.003,1),.003,{bevel:.001,at:[g,E,M]}),n.rod("alloy",[g,E-S/2,M+.004],[g,E+S/2,M+.004],.005,8)}function y(){n.lathe("alloy",[[.03,0],[.03,.012],[.025,.016],[.02,.016],[.02,.03],[.015,.034]],16,{axis:[0,0,1]}),n.hose("hose",[[0,0,.03],[0,-.02,.062],[0,-.1,.066],[0,-.2,.05]],.011,{steps:8,sides:6})}return{within:i,inlet:y,mirrored:r,mark:s,screws:o,hull:a,foot:c,panel:l,vent:h,group:u,selector:p,key:d,guard:x,rest:v,band:m,latch:f,hinge:_}}var lt=Math.PI,Wt=H,{lerp:Ke,clamp:ni,smoothstep:en}=Qe,wu=40,zd=null;function IM(){if(zd)return zd;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=new Float32Array(18);for(let c=0;c<n;c++){let l=58*r(),h=c*2*lt/n,u=-1;for(let p=0;p<n;p++){let d=81,x=81,v=p*e/n,m=c*e/n,f=Math.floor(v);if(f!==u){u=f;for(let E=0;E<9;E++){let M=f+E%3-1,S=Math.floor(m)+Math.floor(E/3)-1,A=2*((M+e)%e+e*((S+e)%e));o[2*E]=M+s[A],o[2*E+1]=S+s[A+1]}}for(let E=0;E<18;E+=2){let M=v-o[E],S=m-o[E+1],A=M*M+S*S;A<d?(x=d,d=A):A<x&&(x=A)}let _=p*2*lt/n,y=.5+.5*Math.sin(_+1.7*Math.sin(h))*Math.cos(2*h+Math.sin(3*_)),g=2*(c*n+p);t[g]=255-l-26*r(),t[g+1]=255-255*Math.max(0,1-(Math.sqrt(x)-Math.sqrt(d))*15)*(.12+.88*y*y)}}let a=new $t(t,n,n,Jr);return a.wrapS=a.wrapT=Kt,a.generateMipmaps=!0,a.minFilter=Dt,a.magFilter=St,a.anisotropy=4,a.needsUpdate=!0,zd=a,a}function Pc(n){let e=Array.from({length:wu},()=>new ot),t=Array.from({length:wu},()=>new ot),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,h=0]],u)=>{let{r:p,g:d,b:x}=new Ue(s);e[u].set(p,d,x,h),t[u].set(o,a,c,l),i[r]=u}),{slot:i,paint:e,trait:t}}var PM=rt.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if 0").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),l1=`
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
`,h1=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function LM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${l1}
    uniform vec4 paint[${wu}], trait[${wu}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",h1).replace("#include <fog_vertex>",`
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
      uniform float sunrise, sunshare, service;
      uniform vec3 seamGround;
      // Sunlight can only reach the bay through the gallery threshold. The
      // renderer's shadow frustum does not cover the far corners of the bay.
      float doorway(vec3 direction) {
        vec3 ray = inverseTransformDirection(direction, viewMatrix);
        vec2 p = vSpot.xy + ray.xy * (vSpot.z - 4.1) / max(-ray.z, .05);
        return sunrise * sunshare * smoothstep(4.6, 3.7, abs(p.x)) * smoothstep(5.6, 4.5, p.y);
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
  `).replace("#include <lights_fragment_begin>",`${PM}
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
  `)}function Lc(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new mt(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||IM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),LM(o)},s}function u1(n,e){let t=new Fo({depthPacking:kh});return t.defines={TURNS:e},t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      ${l1}`).replace("#include <begin_vertex>",h1)},t}var DM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([h,u])=>new Wt(...t(h,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([h,u])=>3*h+u))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let u of[0,c])r([u,s],[u+o,s],[u+a,s],[u+o+a,s]);let l=(s+1)%3,h=(s+2)%3;for(let u of[0,o,a,o+a])r([u,l],[u,h],[u+c,l],[u+c,h])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})();function r1(n){let e=n.map(([t,i])=>new be(t,i));return kn.area(e)<0&&(e=e.reverse()),e.map((t,i)=>{let r=t.clone().sub(e[(i||e.length)-1]).normalize(),s=e[(i+1)%e.length].clone().sub(t).normalize(),o=r.y+s.y,a=-r.x-s.x,c=2/(o*o+a*a),l=Math.hypot(o,a);return{x:t.x,y:t.y,nx:o*c,ny:a*c,soft:r.dot(s)>.82?[o/l,a/l]:null}})}var ct=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function Au(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ni((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function Dc(n){let e=[],t={frame:new Oe,bake:null,axle:0},i=new Wt,r=new Wt;function s(M,S,{at:A=null,spin:w=null,matrix:b=null,shade:T=1,lamp:R=1,fine:I=0}={}){let P=n.slot[M];if(P===void 0)throw new RangeError("Unknown finish "+M);S.index||S.setIndex([...Array(S.attributes.position.count).keys()]);let D=new Oe;if(w&&D.makeRotationFromEuler(new un(...w)),b&&D.multiply(b),A&&D.setPosition(...A),D.premultiply(t.frame),S.applyMatrix4(D),D.determinant()<0){let{array:z}=S.index;for(let F=0;F<z.length;F+=3)[z[F],z[F+1]]=[z[F+1],z[F]]}let{position:O,normal:V}=S.attributes,L=new Uint8Array(O.count*4);for(let z=0;z<O.count;z++){let F=typeof T=="number"?T:T[z],B=typeof R=="number"?R:R[z];if(t.bake){let[$,X]=t.bake(i.fromBufferAttribute(O,z),r.fromBufferAttribute(V,z));F*=$,B*=X}L.set([P,255*ni(F,0,1),255*ni(B,0,1),I||t.axle],4*z)}S.setAttribute("tone",new tt(L,4,!0));for(let z of Object.keys(S.attributes))["position","normal","uv","tone"].includes(z)||S.deleteAttribute(z);e.push(S)}function o(M,S,A,w){let b=new je;return b.setAttribute("position",new Pe(M,3)),b.setAttribute("normal",new Pe(S,3)),b.setAttribute("uv",new Pe(A,2)),b.setIndex(w),b}function a(M,S,A,w,b,T,R,I=.006,P){if(I<.004){let F=new ht(b,T,R),{uv:B,normal:$}=F.attributes;for(let X=0;X<B.count;X++)B.setXY(X,B.getX(X)*($.getX(X)?R:b)+S,B.getY(X)*($.getY(X)?R:T)+A+w);s(M,F,{at:[S,A,w],...P});return}let D=[b/2,T/2,R/2],O=Math.min(I,b*.45,T*.45,R*.45),V=[],L=[],z=[];for(let F=0;F<8;F++)for(let B=0;B<3;B++){let $=D.map((X,re)=>(F>>re&1?1:-1)*(re===B?X:X-O));V.push(...$),L.push(...[0,1,2].map(X=>X===B?Math.sign($[X]):0)),z.push(...B===0?[$[2]+w,$[1]+A]:B===1?[$[0]+S,$[2]+w]:[$[0]+S,$[1]+A])}s(M,o(V,L,z,[...DM]),{at:[S,A,w],...P})}function c(M,S,A,{at:w=[0,0,0],axis:b=null,arc:T=2*lt,...R}={}){let I=[],P=[],D=[],O=[],V=S.slice(1).map(([F,B],$)=>{let X=F-S[$][0],re=B-S[$][1],le=Math.hypot(X,re)||1;return[re/le,-X/le]}),L=0;V.forEach((F,B)=>{let $=[S[B],S[B+1]],X=[V[B-1],V[B+1]].map(K=>{if(!K||K[0]*F[0]+K[1]*F[1]<.74)return F;let q=Math.hypot(K[0]+F[0],K[1]+F[1]);return[(K[0]+F[0])/q,(K[1]+F[1])/q]}),re=I.length/3,le=Math.hypot($[1][0]-$[0][0],$[1][1]-$[0][1]);for(let K=0;K<2;K++)for(let q=0;q<=A;q++){let pe=T*q/A,ge=Math.sin(pe),xe=Math.cos(pe);if(I.push($[K][0]*ge,$[K][1],$[K][0]*xe),P.push(X[K][0]*ge,X[K][1],X[K][0]*xe),D.push(pe*Math.max($[0][0],$[1][0]),L+K*le),q&&K){let Ie=re+A+1+q,ze=re+q;$[0][0]&&O.push(ze-1,ze,Ie),$[1][0]&&O.push(ze-1,Ie,Ie-1)}}L+=le});let z=new Oe;b&&z.makeRotationFromQuaternion(new Jt().setFromUnitVectors(new Wt(0,1,0),new Wt(...b).normalize())),s(M,o(I,P,D,O),{matrix:z,at:w,...R})}function l(M,S,A,w,{sides:b=A<.03?8:A<.08?12:20,top:T=A,edge:R=Math.min(.006,w*.3,A*.3),axis:I,...P}={}){let D=w/2;c(M,A<.03?[[0,-D],[A,-D],[T,D],[0,D]]:[[0,-D],[A,-D],[T,D-R],[T-R,D],[0,D]],b,{at:S,axis:I,...P})}function h(M,S,A,w,b=[0,1,0],T){c(M,[[A,0],[A*.84,w],[0,w]],6,{at:S,axis:b,...T})}function u(M,S,A,w,b=w<.02?6:w<.05?8:14,T){let R=new Wt(...S),I=new Wt(...A).sub(R),P=I.length();c(M,[[w,0],[w,P]],b,{at:S,axis:I.toArray(),...T})}function p(M,S,A,{steps:w=6*S.length,sides:b=A<.02?6:8,swell:T=null,closed:R=!1,...I}={}){let P=new Qn(S.map(B=>new Wt(...B)),R,"centripetal"),D=P.computeFrenetFrames(w,R),O=P.getLength(),V=[],L=[],z=[],F=[];for(let B=0;B<=w;B++){let $=P.getPointAt(B/w),X=A*(T?T(B/w,B):1);for(let re=0;re<=b;re++){let le=2*lt*re/b,K=D.normals[B].clone().multiplyScalar(Math.cos(le)).addScaledVector(D.binormals[B],Math.sin(le));if(V.push(...$.clone().addScaledVector(K,X).toArray()),L.push(...K.toArray()),z.push(O*B/w,le*A),B&&re){let q=B*(b+1)+re,pe=q-b-1;F.push(pe-1,pe,q-1,pe,q,q-1)}}}s(M,o(V,L,z,F),I)}function d(M,S,A,w,{plane:b="xy",at:T=[0,0,0],...R}={}){let I=new yn(new gt(S.map(([D,O])=>new be(D,O))),{depth:A-2*w,bevelEnabled:w>0,bevelSize:w,bevelThickness:w,bevelOffset:-w,bevelSegments:1,curveSegments:1});I.translate(0,0,w-A/2);let P=new Oe;b==="zy"&&P.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),b==="xz"&&P.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(M,I,{matrix:P,at:T,...R})}let x={zy:new Oe().set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),xz:new Oe().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1)};function v(M,S,A,{plane:w,...b}={}){let T=r1(S),R=[],I=[],P=[],D=[];A.slice(1).forEach(([O,V],L)=>{let[z,F]=A[L],B=Math.hypot(O-z,V-F),$=(V-F)/B,X=(z-O)/B,re=0;T.forEach((le,K)=>{let q=T[(K+1)%T.length],pe=R.length/3,ge=Math.hypot(q.x-le.x,q.y-le.y),xe=[(q.y-le.y)/ge,(le.x-q.x)/ge];for(let[Ie,ze,N,W]of[[le,z,F,re],[q,z,F,re+ge],[le,O,V,re],[q,O,V,re+ge]]){R.push(Ie.x+Ie.nx*ze,Ie.y+Ie.ny*ze,N);let[Y,Q]=Ie.soft||xe;I.push(Y*$,Q*$,X),P.push(W,N+ze)}D.push(pe,pe+1,pe+2,pe+1,pe+3,pe+2),re+=ge})}),s(M,o(R,I,P,D),{matrix:x[w],...b})}function m(M,S,A,{plane:w,offset:b=0,holes:T=[],down:R=!1,...I}={}){let P=r1(S).map(L=>new be(L.x+L.nx*b,L.y+L.ny*b)),D=T.map(L=>L.map(([z,F])=>new be(z,F))),O=[P,...D].flat(),V=kn.triangulateShape(P,D).flatMap(([L,z,F])=>R?[L,F,z]:[L,z,F]);s(M,o(O.flatMap(L=>[L.x,L.y,A]),O.flatMap(()=>[0,0,R?-1:1]),O.flatMap(L=>[L.x,L.y]),V),{matrix:x[w],...I})}function f(M,S,A,{bevel:w=.003,edge:b=M,centred:T=!1,holes:R,...I}={}){let P=T?A/2:A,D=P-A;v(M,S,[[0,T?D+w:D],[0,P-w]],I),w&&v(b,S,[[0,P-w],[-w,P]],I),m(M,S,P,{offset:-w,holes:R,...I}),T&&(w&&v(b,S,[[-w,D],[0,D+w]],I),m(M,S,D,{offset:-w,holes:R,down:!0,...I}))}function _(M,S,A,w,{flip:b=!1,lift:T=0,normal:R=null,shade:I=1,uv:P=null,...D}={}){typeof A=="number"&&(A=ct(0,1,A)),typeof w=="number"&&(w=ct(0,1,w));let O=[],V=[],L=[],z=[],F=[],B=1e-4,$=new Wt,X=new Wt,re=new Wt,le=A.length,K=A[0],q=A[le-1],pe=w[0],ge=w[w.length-1];w.forEach((xe,Ie)=>A.forEach((ze,N)=>{let W=S(ze,xe);if(R)re.set(...R(ze,xe));else{let Y=Math.max(K,ze-B),Q=Math.min(q,ze+B),J=Math.max(pe,xe-B),se=Math.min(ge,xe+B);$.set(...S(Q,xe)).sub(X.set(...S(Y,xe))),X.set(...S(ze,se)).sub(re.set(...S(ze,J))),re.crossVectors(X,$).normalize(),b&&re.negate()}if(O.push(W[0]+T*re.x,W[1]+T*re.y,W[2]+T*re.z),V.push(re.x,re.y,re.z),L.push(...P?P(ze,xe,W):[W[0]+W[1],W[2]+.37*W[1]]),F.push(typeof I=="number"?I:I(ze,xe,W,re)),N&&Ie){let Y=Ie*le+N,Q=Y-le;b?z.push(Q-1,Q,Y-1,Q,Y,Y-1):z.push(Q-1,Y-1,Q,Q,Y-1,Y)}})),s(M,o(O,V,L,z),{shade:F,...D})}function y(M,S,{shade:A=null,...w}={}){let b=M.map(([R,I],P)=>{let D=z=>{let[F,B]=[M[z],M[z+1]],$=Math.hypot(B[0]-F[0],B[1]-F[1]);return[(B[1]-F[1])/$,(F[0]-B[0])/$]},O=D(Math.max(0,P-1)),V=D(Math.min(M.length-2,P)),L=1+O[0]*V[0]+O[1]*V[1];return[R,I,(O[0]+V[0])/L,(O[1]+V[1])/L]}),T=new Map;for(let R=0;R<S.length-1;R++){let[I,P,D]=S[R],[O,V]=S[R+1];if(!D)continue;T.has(D)||T.set(D,[[],[],[],[],[]]);let[L,z,F,B,$]=T.get(D);for(let X=1;X<b.length;X++){let re=L.length/3,le=0;for(let[pe,ge]of[b[X-1],b[X]].entries()){for(let[xe,Ie]of[[I,P],[O,V]])L.push(ge[0]+xe*ge[2],ge[1]+xe*ge[3],Ie),F.push(le,xe+Ie),$.push(A?A(ge[0],ge[1],xe,Ie):1);pe||(le=Math.hypot(b[X][0]-ge[0],b[X][1]-ge[1]))}let K=new Wt(...L.slice(3*re,3*re+3)),q=new Wt(...L.slice(3*re+3,3*re+6)).sub(K).cross(new Wt(...L.slice(3*re+6,3*re+9)).sub(K)).normalize();for(let pe=0;pe<4;pe++)z.push(q.x,q.y,q.z);B.push(re,re+1,re+2,re+1,re+3,re+2)}}for(let[R,[I,P,D,O,V]]of T)s(R,o(I,P,D,O),{shade:V,...w})}function g(M){let S=t.frame.clone();M(1),t.frame.multiply(new Oe().makeScale(-1,1,1)),M(-1),t.frame.copy(S)}function E(M,S){let A=new We(Gt(e),M);A.name=S;for(let w of e)w.dispose();return e=[],A}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:u,hose:p,plate:d,loft:v,sheet:m,slab:f,patch:_,beam:y,both:g,take:E,last:()=>e[e.length-1]})}function Wd(n){let e=new Map;return t=>{let i=e.get(t);return i===void 0&&e.set(t,i=n(t)),i}}var Su=(n,e)=>Wd(Au(n.map(t=>t[0]),n.map(t=>t[e]))),s1=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],Xd=s1[0].slice(1).map((n,e)=>Su(s1,e+1)),[js,f1]=Xd,FM=Wd(n=>Xd.map(e=>e(n)));function Wn(n,e){let[t,i,r,s,o,a,c]=FM(e);if(n<=lt/2){let h=t*Math.sin(n),u=h/o;return[h,i+r*Math.cos(n)+(u<1?s*(1-u*u)**3:0),e]}let l=2*n/lt-1;return[t*Ke(Math.sin(n),1-l,c),i-a*Ke(-Math.cos(n),l,c),e]}function d1(n,e=1){let i=new Wt,r=new Wt,s=new Wt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var $i=d1(Wn),p1=(n,e)=>Wn(Eu(n,e),e)[0];function Eu(n,e){let t=.3,i=2.7;for(let r=0;r<20;r++){let s=(t+i)/2;Wn(s,e)[1]>n?t=s:i=s}return t}var Tu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],m1=Tu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function o1(n){let e=n[0].map((r,s)=>Au(ct(0,1,n.length-1),n.map(o=>o[s]))),t=Wd(r=>e.map(s=>s(r))),i=(r,s)=>{let[o,a,c,l,h]=t(s),u=(1-Math.cos(r))/2,d=10*(.2969*Math.abs(Math.sin(r/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[o,a+(l-c)*.1*u*(1-u)+Math.sign(Math.sin(r))*h*d,c+(l-c)*u]};return i.rows=n,i}function a1(n,e,t,i,r){let s=n(0,0)[2],o=n(lt,0)[2],a=new Map;function c(h){let u=Math.round(h*1e6);if(a.has(u))return a.get(u);let p=(1-Math.cos(h))/2,d=new Wt(...n(h,0)),x=n(-h,0)[1],v=(d.y+x)/2,m=Ke(s-t,o+i,p),f=Ke(f1(m)+e,v,en(m,s-.1,s+1.1)),_=(b,T)=>new Wt(...Wn(Eu(b,T),T)),y=Eu(f+(d.y-v)*1.25+r*Math.sin(h),m),g=new Wt(...Wn(y,m)),E=new Wt(...$i(y,m)),M=_(f,Ke(s+.4,o-.4,p)).sub(g),S=d.distanceTo(g)*1.15;M.addScaledVector(E,-M.dot(E)).normalize().multiplyScalar(S);let A=new Wt(...n(h,.004)).sub(d).normalize().multiplyScalar(S),w=[g,M,d,A];return a.set(u,w),w}function l(h,u){let[p,d,x,v]=c(h),m=u*u,f=m*u;return p.clone().multiplyScalar(2*f-3*m+1).addScaledVector(d,f-2*m+u).addScaledVector(x,3*m-2*f).addScaledVector(v,f-m).toArray()}return l.edge=h=>{let u=(h-s+t)/(o+i-s+t),p=Math.acos(1-2*ni(u,0,1));return u<=0||u>=1?lt/2:Eu(c(p)[0].y,h)},l}var UM=[Tu,m1].map(n=>{let[e,t,i]=[2,3,1].map(r=>Su(n,r));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function g1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<f1(t)-.06&&(s*=en(r,js(t)-i,js(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of UM){if(r>h+i||e>c(r)-.07)continue;let u=en(t,o(r)-i,o(r)+i)*(1-en(t,a(r)-i,a(r)+i));s*=1-u*en(r,l-.9,l-.5)*(1-en(r,h-i,h+i))}return s}function c1(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=lt/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=lt/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var ia=[0,...ct(1,3,6),4,...ct(5,7,6),8];function NM(n,e,t){n.bake=(M,S)=>{let A=g1(M.x,M.y,M.z);return[(.5+.5*en(S.y,-1,.35))*(.62+.38*A),A]};let i=Su([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=o1(Tu),s=a1(r,0,.4,.24,.15),o=Su([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(M,S)=>S/Math.max(js(M),.05),c=M=>Math.asin(Math.min(.9,i(M)/js(M))),l=7.74,h=9.78,u=M=>{let S=ni((M-l)/(h-l),0,1),A=Math.asin(Math.min(.95,.8*Xd[4](M)/js(M))),w=c(M)+a(M,.016);return w+Math.max(0,A-w)*Math.pow(4*S*(1-S),Ke(1.05,.42,Math.min(1,S*1.5)))},p=[...ct(0,1,9).map(M=>6.63+(l-6.63)*M**1.35),...ct(0,1,15).map(M=>Ke(l,h,(1-Math.cos(lt*M))/2)).slice(1),...ct(h,13.28,12).slice(1)],d=p.map(M=>Math.min(o(M),s.edge(M)-a(M,.045))),x=d.map((M,S)=>(d[Math.max(0,S-1)]+2*M+d[Math.min(d.length-1,S+1)])/4),v=M=>{let S=Math.max(1,p.findIndex(A=>A>=M));return Ke(x[S-1],x[S],(M-p[S-1])/(p[S]-p[S-1]))},m=p.filter(M=>M>=l&&M<=h);function f(M,S,A,w,b,T=p,R={}){let I=(P,D)=>Ke(A(D),w(D),P);M.patch(S,(P,D)=>Wn(I(P,D),D),b,T,{normal:(P,D)=>$i(I(P,D),D),uv:(P,D,[O,V])=>[O+V,D],...R})}n.both(M=>{e.frame.makeScale(M,1,1);let S=I=>c(I)+a(I,.016),A=I=>I>l&&I<h?u(I)+a(I,.022)*Math.min(1,(u(I)-S(I))*12):S(I);f(n,"ivory",()=>0,c,3),f(n,"gold",c,S,1),f(n,"gold",u,A,1,m,{lift:.003}),f(n,"navy",A,v,5),f(n,"gold",v,I=>v(I)+a(I,.015),1),f(n,"ivory",I=>v(I)+a(I,.015),I=>lt/2-a(I,.011),3),f(n,"gold",I=>lt/2-a(I,.011),I=>lt/2+a(I,.011),1);let w=ct(0,1,9),b=I=>lt/2+a(I,.011),T=(I,P)=>Ke(b(P),lt,I);M>0?f(n,"ivory",b,()=>lt,w.length-1):OM(n,e,T,p,w);for(let[I,P,D]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Wn,ct(P,D,9),[I,I+.005],{normal:$i,lift:.0012,fine:5});for(let[I,P,D,O]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let V of[D,O])n.patch("seam",Wn,[V,V+a(I,.005)],ct(I,P,6),{normal:$i,lift:.0012,fine:5});for(let V of[I,P])n.patch("seam",Wn,ct(D,O,5),[V,V+.005],{normal:$i,lift:.0012,fine:5});for(let V of[D+.06,O-.06])for(let L of[I+.04,P-.035])n.bolt("bare",Wn(V,L),.012,.004,$i(V,L))}f(e,"glass",S,u,7,m,{lamp:.56});let R=(I,P)=>{let D=Wn(I,P),O=$i(I,P);return D.map((V,L)=>V-.028*O[L])};n.patch("cabin",(I,P)=>R(I*S(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(I,P)=>R(Ke(u(P),1.5,I),P),3,m,{flip:!0,shade:(I,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),BM(n);for(let[M,S]of[Tu,m1].entries()){let A=M?o1(S):r,w=d1(A,-1),b=M?a1(A,-.3,.2,.16,.085):s,T=ct(0,1,16).map(D=>1-(1-D)**1.25),R=D=>Ke(2.62,M?2.1:1.86,en(D,.03,.4)),I=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,R,6],["gold",R,D=>R(D)+.035,1],["navy",D=>R(D)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*lt-.15,6]],P=I.map(([,D,O,V])=>ct(D(0),O(0),V));n.both(()=>{for(let[F,B,$,X]of I){let re=(le,K)=>Ke(B(K),$(K),le);n.patch(F,(le,K)=>A(re(le,K),K),X,T,{flip:!0,normal:(le,K)=>w(re(le,K),K),uv:(le,K,[q,,pe])=>[q,pe]})}for(let[F,B]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let $=B.length-1,X=[B[0],B[$]].map(re=>[re,Ke(re<1?0:re>4?2*lt:lt,re,.06)]);n.patch(F,(re,le)=>{let K=1-en(le,0,.8),q=Ke(X[0][0],X[0][1],K),pe=Ke(X[1][0],X[1][1],K);return b(Ke(q,pe,(re-B[0])/(B[$]-B[0])),le)},B,4,{flip:!0,uv:(re,le,[K,q,pe])=>[K+q,pe]})}let D=(F,B)=>n.patch("seam",A,F,B,{flip:!0,normal:w,lift:.0013,fine:5});for(let F of[.2,.44,.66])D(ct(.2,2.55-.5*F,6),[F,F+9e-4]),D(ct(3.3,2*lt-.2,7),[F,F+9e-4]);D([2*lt-2.12,2*lt-2.112],ct(.03,.8,9));let[O,V,L,z]=S[S.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[O,V,(L+z)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(M=>Au(ct(0,1,_.length-1),_.map(S=>S[M]))),g=(M,S)=>{let[A,w,b]=y.map(I=>I(S)),[T,R]=c1(M,w-b,b);return[2.08+T,1.27+R,A]},E=M=>M/(_.length-1);n.both(()=>{n.patch("throat",g,ia,ct(0,E(2),5),{shade:(M,S)=>Ke(1,.05,ni(S/E(2),0,1)**.6)}),n.patch("gold",g,ia,ct(E(2),E(4.3),5)),n.patch("ivory",g,ia,ct(E(4.3),E(8),8),{uv:(M,S,[A,w,b])=>[A+w,b]}),n.patch("gold",g,ia,ct(E(8),E(10),4)),n.patch("throat",g,ia,ct(E(10),1,2),{shade:(M,S)=>ni((S-E(10))/E(1),.05,1)});for(let[M,S,A,w]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,M-w*.02,1.2,A*2.5,.02);for(let b=-6;b<=6;b++)n.patch("ion",(T,R)=>[2.08+(b+w*(.4-.8*T))*S/6.4,1.27+A*1.35*(R-.5),M+w*.003],1,1,{lamp:0})}for(let M=-3;M<=3;M++)n.block("steel",2.08+M*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let M=0;M<6;M++)n.block("void",2.819,1.27,10.3+M*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(M,S)=>{let[A,w]=c1(M,.56,.1735);return[2.08+A,1.27+w,S]},ia,[10.86,10.865],{fine:5})}),Vd(n,0,8.12,1.2,.2),Vd(n,-1.95,10.55,1.12,.255),Vd(n,1.95,10.55,1.12,.255),HM(n),zM(e,t),n.bake=null}function BM(n){let e=(i,r)=>ni(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(p1(1.55,r)-.03),1.55,r],ct(-1,1,2),ct(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Wn(i,9.76);return[s[0]*.96,Ke(1.55,s[1]-.03,r),9.74]},ct(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ke(s[a][1],s[a+1][1],c),Ke(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},ct(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ke(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function OM(n,e,t,i,r){let a=T=>lt/2+.011/js(T),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(T=>l.every(R=>Math.abs(T-R)>.02)),...l].sort((T,R)=>T-R),u=(T,R)=>$i(t(T,R),R),p=(T,R)=>Wn(t(T,R),R),d=(T,R,[I,P])=>[I+P,R];n.patch("ivory",p,r.slice(0,c[0]+1),h,{normal:u,uv:d}),n.patch("ivory",p,r.slice(c[1]),h,{normal:u,uv:d}),n.patch("ivory",p,r.slice(c[0],c[1]+1),h.filter(T=>T<=l[0]),{normal:u,uv:d}),n.patch("ivory",p,r.slice(c[0],c[1]+1),h.filter(T=>T>=l[1]),{normal:u,uv:d});let x=(r[c[0]]+r[c[1]])/2,v=(r[c[1]]-r[c[0]])/2,m=(T,R)=>{let I=Math.cos(T),P=Math.sin(T),D=(Math.abs(I)**9+Math.abs(P)**9)**(-1/9);return[x+v*R*D*P,8.44+.145*R*D*I]},f=ct(0,2*lt,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(T,R)=>{let I=Math.min(3,Math.floor(R*4)),P=R*4-I,[D,O]=m(T,Ke(_[I][0],_[I+1][0],P)),V=u(D,O);return p(D,O).map((L,z)=>L+V[z]*Ke(_[I][1],_[I+1][1],P))},f,4,{flip:!1}),e.patch("glass",(T,R)=>p(...m(T,Math.max(.001,R*.86))),f,2,{lamp:.12,normal:(T,R)=>u(...m(T,Math.max(.001,R*.86)))});let[y,g,E,M,S]=[.1,1.235,1.5,8.44-.22,8.44+.24],A=(T,R,I)=>Ke(y,p1(R,I)-.012,T),w=(T,R,I)=>ni(1.2-1.7*Math.hypot(T-.42,R-1.46,I-8.44),.08,1),b=(T,R)=>n.patch("cabin",T,4,4,{shade:(I,P,D)=>w(...D),lamp:0,...R});b((T,R)=>[y,Ke(g,E,T),Ke(M,S,R)],{flip:!0}),b((T,R)=>{let I=Ke(M,S,R);return[A(T,g,I),g,I]}),b((T,R)=>{let I=Ke(g,E,R);return[A(T,I,M),I,M]},{flip:!0}),b((T,R)=>{let I=Ke(g,E,R);return[A(T,I,S),I,S]}),n.block("cabin",.27,E-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,E-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),kM(n,.4,g+.004,8.44+.02)}function kM(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(h=>Au(ct(0,1,7),r.map(u=>u[h])));n.patch("boot",(h,u)=>{let p=Math.max(0,-Math.cos(h))*(1-u);return[e+a(u)*Math.sin(h)*(1-.12*p),t+o(u)-.008*p,i+s(u)+c(u)*Math.cos(h)]},ct(0,2*lt,16),ct(0,1,9),{flip:!0,lamp:0,shade:(h,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,u)=>[e+.039*Math.sin(h),t+.106+.016*(u-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,ct(0,2*lt,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Vd(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new Oe().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,g])=>[y,g*o]);for(let y of[-1,1]){let g=[y*a,r,0];n.lathe("rubber",l,16,{at:g,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:g,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:g,axis:[y,0,0]});for(let E=0;E<6;E++){let M=E*lt/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[g[0]+y*o*.22,r+r*.33*Math.cos(M),r*.33*Math.sin(M)],axis:[y,0,0]})}if(!s)for(let E of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([M,S])=>[E*M,S]),.13,.008,{plane:"zy",at:g})}let h=s?.75:1;n.drum("steel",[0,r,0],.042*h,a*2-o,{axis:[1,0,0]});let u=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,g])=>[y*h,g]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,u+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,g])=>[y*h,g]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([y,g])=>[y*h,g]),16,{at:[0,u+.05,0]});let p=(r+u)/2+.02,d=s?-.17:.19,x=Math.sign(d);for(let[y,g]of[[r+.03,p-.012],[u+.03,p+.012]]){let E=Math.hypot(d,g-y),M=[(y-g)/E*.022,d/E*.022];n.plate("steel",[[x*.05+M[0]*x,y+M[1]*x],[d,g+M[1]*.7*x],[d,g-M[1]*.7*x],[x*.05-M[0]*x,y-M[1]*x]],.045,.005,{plane:"zy"})}n.drum("gold",[0,p,d],.017,.075,{axis:[1,0,0],sides:10});let v=s?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,v*.62],.02*h),n.rod("steel",[0,u+.13+(i-u)*.36,v*.56],[0,i+.08,v],.03*h),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,r+.03,.03],[.1*h,r+.14,.07],[.105*h,u,.055],[.09*h,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,f=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,f*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*f*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let g=[[.1-f,i+.01],[.1+f,i+.01],[.1+f*.82,i-.17],[.1-f*.78,i-.17]];n.plate("ivory",g,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",g.map(([E,M])=>[Ke(.1,E,.86),Ke(i-.075,M,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let E of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+E*f],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function HM(n){let t=(s,o,a=0)=>{let c=Wn(s,o),l=$i(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,h,u)=>n.patch(s,(p,d)=>{let x=1+.16*Math.sin(3*p+u)+.1*Math.sin(7*p+2*u)+.05*Math.sin(13*p);return t(o+c*d*x*Math.sin(p),a+l*d*x*Math.cos(p),h)},ct(0,2*lt,22),1,{flip:!0,normal:(p,d)=>{let[x,v,m]=$i(o+c*d*Math.sin(p),a+l*d*Math.cos(p));return[-1*x,v,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",x1(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ke(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function zM(n,e){let t=(i,r,s,o,a,c)=>{let[l,h,u,p]=e[i],d=(x,v)=>{let m=r+(x-.5)*o,f=s+(.5-v)*a/Math.max(.4,js(m));return[Wn(f,m),$i(f,m)]};n.patch("ink",(x,v)=>{let[m,f]=d(x,v);return[c*(m[0]+.002*f[0]),m[1]+.002*f[1],m[2]]},6,3,{flip:c<0,uv:(x,v)=>[c>0?Ke(u,l,x):Ke(l,u,x),Ke(h,p,v)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function x1(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ni((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(h,u,p,d,x)=>ct(d,x,o).map(v=>[h+p*Math.cos(v),u+p*Math.sin(v)]);return[...l(n,e,t,a+c,a+2*lt-c),...l(i,r,s,a-c,a+c)]}function v1(n,e,t,i,r,s){let o=new Oe().makeRotationY(lt).setPosition(i,0,r);n.frame.copy(o),e.frame.copy(o);let a=s(na(n,e,t));return n.bake=null,n.frame.identity(),e.frame.identity(),a}var VM=(n,e,t)=>v1(n,e,t,4.6,6.5,i=>{let{band:r,group:s,guard:o,hinge:a,hull:c,key:l,latch:h,mark:u,mirrored:p,panel:d,vent:x,within:v}=i,m;n.bake=(f,_)=>[(.38+.62*en(f.y,.05,.6))*(.72+.28*en(_.y,-1,.1)),en(f.y,.08,.5)],c([[-.6,.2],[.5,.2],[.545,.25],[.545,.435],[-.62,.435],[-.62,.25]],.9),c([[-.095,.45],[.5,.45],[.55,.5],[.55,.6],[.26,1.08],[.24,1.092],[-.095,1.092]],1.04),c([[-.63,.45],[-.11,.45],[-.11,1.185],[-.135,1.21],[-.59,1.21],[-.63,1.17]],1),v(gi(1.145,-.11),()=>r(.9,0,0)),v(gi(.84,.405,Cc),()=>{let f=d(.96,.5);s(.54,.42,"BACKUP POWER",{x:-.185,z:f});let _=[-.185,-.022],y=.088;n.sheet("shadow",ft(.28,.28,.006,2,..._),f+6e-4);for(let A=0;A<9;A++){let w=[_[0]+(A%3-1)*y,_[1]+(1-Math.floor(A/3))*y,f];n.slab("alloy",ft(.081,.081,.006,2),.011,{bevel:.002,at:w}),n.lathe("graphite",[[.022,.0114],[0,.0114]],18,{at:w,axis:[0,0,1]});for(let[b,T]of[[.03,.005],[.005,.03]])n.sheet("shadow",ft(b,T,.001,1),.0118,{at:w})}let[g,E,M,S]=[_[0]-.142,_[0]+.142,_[1]+y,_[1]-y];u("BATTERY",.019,g-.06,M+.013,f),u("right",.018,g-.03,M-.013,f),u("VESPER",.019,E+.057,M+.013,f),u("left",.018,E+.028,M-.013,f),u("LAB",.019,E+.04,S+.013,f),u("left",.018,E+.028,S-.013,f),s(.3,.18,"ENGAGE POWER",{x:.285,y:.12,z:f}),o(.285,.105,f),m=l(.285,-.085,f,.7,"ring")}),p(f=>{v(Lr(f,.52,.75,.12),()=>{let y=d(.34,.44);u("SERVICE",.024,0,.165,y),a(-f*.145,-.12,y),a(-f*.145,.09,y),h(f*.135,-.015,y)}),v(Lr(f,.5,.83,-.37),()=>x(.42,.4,{title:"BATTERY",em:.03,top:.035}));for(let y of[-.5,-.24])n.block("alloy",f*.3,1.235,y,.02,.055,.03,0);n.slab("ceramic",ft(.03,.024,.006,1),.3,{centred:!0,bevel:.003,at:[f*.3,1.27,-.37]}),v(gi(.322,.545),()=>{let y=ft(.15,.036,.006,2,f*.3);n.slab("graphite",ft(.19,.076,.006,2,f*.3),.008,{edge:"alloy",holes:[y]}),n.sheet("warm",y,.002),n.loft("alloy",y,[[0,.008],[0,.002]])});for(let y of[-.41,.25]){let g=(E,M,S=28)=>n.lathe(E,M,S,{at:[f*.55,.178,y],axis:[f,0,0]});n.rod("alloy",[f*.4,.24,y],[f*.56,.178,y],.03,8),g("hose",[[.112,-.065],[.17,-.063],[.178,-.05],[.178,-.007],[.172,-.004],[.172,.004],[.178,.007],[.178,.05],[.17,.063],[.112,.065]]),g("graphite",[[.112,.06],[.108,.066],[.1,.066],[.09,.05],[.045,.05]]),g("alloy",[[.045,.046],[.045,.064],[.041,.068],[0,.068]],20);for(let E=0;E<5;E++)n.bolt("alloy",[f*.6,.178+.067*Math.sin(E*1.2566),y+.067*Math.cos(E*1.2566)],.0085,.007,[f,0,0])}let _=(y,g,E,M,S,A,w)=>n.slab(y,x1(...g,M,...E,S,5),w,{plane:"zy",centred:!0,bevel:.004,edge:"alloy",at:[f*A,0,0]});n.block("alloy",f*.62,.47,-.06,.2,.1,.12,0),_("graphite",[-.06,.52],[.52,.36],.05,.042,.712,.036),_("alloy",[-.06,.43],[.52,.285],.028,.026,.712,.022);for(let[y,g,E]of[[-.06,.52,.024],[.52,.36,.02],[-.06,.43,.013],[.52,.285,.012]])n.lathe("trim",[[E,0],[E,.006],[E-.003,.009],[0,.009]],14,{at:[f*.729,g,y],axis:[f,0,0]});n.rod("alloy",[f*.755,.62,-.2],[f*.755,.5,.12],.014,10),n.rod("graphite",[f*.755,.645,-.267],[f*.755,.545,0],.025,12),n.block("alloy",f*.635,.645,-.27,.28,.05,.05,0),n.slab("graphite",[[.4,.5],[.735,.5],[.735,.57],[.4,.63],[.33,.63],[.33,.57]].map(([y,g])=>[f*y,g]),.17,{plane:"xz",centred:!0,edge:"alloy",bevel:.004,at:[0,.325,0]}),n.slab("alloy",[[.33,.575],[.33,.63],[.2,.63],[.14,.6],[.14,.565],[.21,.59],[.28,.575]].map(([y,g])=>[f*y,g]),.11,{plane:"xz",centred:!0,bevel:.003,at:[0,.325,0]}),n.slab("hose",[[.215,.586],[.15,.562],[.15,.545],[.23,.558],[.3,.558],[.3,.572]].map(([y,g])=>[f*y,g]),.09,{plane:"xz",centred:!0,bevel:.003,at:[0,.325,0]})}),n.hose("hose",[[.38,1.21,-.19],[.38,1.262,-.19],[.38,1.268,-.12],[.38,1.22,-.04],[.38,1.093,-.04]],.013,{steps:14,sides:8});for(let[f,_]of[[1.21,-.19],[1.092,-.04]])n.lathe("alloy",[[.024,0],[.024,.012],[.02,.016],[.02,.03],[.013,.034]],14,{at:[.38,f,_]});return v(new Oe().makeRotationX(-lt/2).setPosition(0,1.093,.13),()=>u("TUG",.044,0,0,0)),m});function GM(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ke(e,i,s.getX(o)),Ke(t,r,s.getY(o)))}var WM=(n,e,t)=>v1(n,e,t,-6,6.6,i=>{let{band:r,hull:s,key:o,mark:a,mirrored:c,panel:l,screws:h,vent:u,within:p}=i,d;n.bake=(v,m)=>[(.42+.58*en(v.y,.05,.8))*(.72+.28*en(m.y,-1,.1)),en(v.y,.1,.6)],s([[-.62,0],[.63,0],[.63,.045],[-.62,.045]],1.54,{name:"shadow",bevel:.006}),n.block("shadow",0,.0525,-.04,1.4,.015,.64,0);let x=Math.atan(1/6);for(let[v,m]of[-.53,-.11,.31].entries())s([[-.36,.06],[.3,.06],[.414,.744],[.414,.79],[-.36,.79]],.37,{x:m}),s([[-.36,.803],[.45,.803],[.45,.86],[.2,1.277],[.18,1.29],[-.36,1.29]],.39,{x:m}),p(gi(1.0685,.325,Cc,m),()=>{let f=ct(0,40,40).slice(1).map(g=>[.118*Math.cos(g*lt/20),.045+.118*Math.sin(g*lt/20)]),_=l(.33,.43,{holes:[f]});n.loft("graphite",f,[[.012,_],[.012,_+.004],[.008,_+.008],[.002,_+.008],[0,_+.005],[0,_]]),e.add("engraved",new wi(.118,40),{at:[0,.045,.0018]}),GM(e,...t.dial);let y=-.75*lt;n.slab("ceramic",[[-.0035,-.022],[.0035,-.022],[.0015,.092],[-.0015,.092]],.0012,{bevel:0,at:[0,.045,.0035],spin:[0,0,-y]}),n.lathe("alloy",[[.013,0],[.013,.004],[.01,.006],[0,.006]],16,{at:[0,.045,.003],axis:[0,0,1]}),e.add("glass",new wi(.118,40),{at:[0,.045,_+.004],lamp:.05}),a("<FUEL",.026,-.14,-.155,_),a(String(v+1),.044,.128,-.155,_)}),p(gi(.425,.361,x,m),()=>{let f=ft(.13,.3,.018,3,0,.08),_=l(.3,.6,{depth:.02,holes:[f]}),y=[[.012,.125],[.06,.15],[.115,.135],[.14,.09],[.135,-.085],[.106,-.085],[.106,.055],[.09,.08],[.066,.075],[.054,.045],[.05,-.045],[.018,-.045],[.012,.02]];n.slab("alloy",y,.042,{plane:"zy",centred:!0,bevel:.004,at:[0,.06,0]}),n.slab("ceramic",[[.137,.075],[.146,.068],[.142,-.055],[.133,-.06]],.034,{plane:"zy",centred:!0,bevel:.003,at:[0,.06,0]}),n.slab("trim",[[.088,.062],[.094,.058],[.084,-.04],[.079,-.04]],.016,{plane:"zy",centred:!0,bevel:0,at:[0,.06,0]}),n.rod("alloy",[0,.02,.034],[0,-.05,.03],.012,12),n.lathe("alloy",[[.024,0],[.024,.03],[.02,.034]],6,{at:[0,-.056,.12]}),n.lathe("alloy",[[.034,0],[.034,.01],[.024,.012],[.024,.036],[.018,.04]],16,{at:[.09,-.19,_],axis:[0,0,1]}),n.hose("hose",[[0,-.05,.12],[0,-.13,.12],[.012,-.235,.125],[.05,-.29,.125],[.085,-.255,.12],[.092,-.2,.09],[.09,-.19,.05]],.0165,{steps:22,sides:8})});s([[-.34,1.3],[.08,1.3],[.08,1.42],[-.34,1.42]],1.24,{x:-.11}),p(new Oe().setPosition(-.11,1.36,.08),()=>{a("FUEL / 06",.046,0,.023,0),r(1.16,-.031,0),h(1.24,.12,0,0,0)}),p(Lr(-1,.722,.43,-.03),()=>u(.5,.4)),p(Lr(1,.502,1.05,-.1),()=>l(.34,.36)),n.rod("alloy",[-.73,.5,-.45],[.62,.5,-.45],.045,14);for(let v of[-.53,-.11,.31])n.rod("alloy",[v,.5,-.45],[v,.5,-.35],.03,12);for(let v of[-.7,-.32,.1,.5])n.lathe("graphite",[[.045,-.012],[.066,-.012],[.066,.012],[.045,.012]],16,{at:[v,.5,-.45],axis:[1,0,0]});return s([[-.3,.06],[.28,.06],[.3,.3],[.2,1.7],[.185,1.715],[-.06,1.715],[-.3,.3]],.21,{x:.635}),p(gi(1.2,.2357,Math.atan(1/14),.635),()=>{let v=ft(.13,.2,.018,3,0,.25),m=l(.176,.84,{holes:[v]});for(let f=-2;f<=2;f++)n.slab("alloy",ft(.112,.022,.004,1),.0075,{bevel:.003,at:[0,.25+f*.038,.001]});a("MIC",.03,0,.377,m),d=o(0,.03,m,.6,"calm")}),d}),cs=[5.25,7,8.75,10.5,12.25],Gd=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function XM(n,e,t){let{band:i,hull:r,mark:s,panel:o,vent:a,within:c}=na(n,e,t),l=v=>[.55+.45*en(v.y,.1,1.4),.1*en(v.y,3,.4)];n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[f,_]of cs.entries()){let y=Gd(f/(cs.length-1)),g=(b,T,R)=>(.34+.66*en(T,7.5,1.2))*(1-.35*en(R,.1,.5)),E=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(y,E,{shade:g,at:[0,0,_],lamp:.02});for(let b of[2,3,4]){let[T,R]=y[b];n.bolt("bronze",[T+.11,R+.06,_-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.bake=l,c(new Oe().makeRotationY(-lt/2).setPosition(7.77,0,_),()=>{r([[-.06,0],[.18,0],[.18,.045],[-.06,.045]],.52,{name:"shadow",bevel:.006}),r([[-.06,.06],[.165,.06],[.105,1.2],[.09,1.22],[-.06,1.22]],.44,{shade:.85}),c(gi(.63,.135,.0526),()=>{let b=ft(.13,.26,.018,2,0,-.2),T=o(.3,.92,{holes:[b],edge:"alloy",fixed:!1});n.sheet("service",b,.002);for(let R=0;R<5;R++)n.sheet("shadow",ft(.13,.024,.001,1,0,-.2+(R-2)*.05),T-.001)})}),n.bake=null,f===cs.length-1)continue;let M=_+.875,S=b=>1.1*Math.exp(-Math.abs(b-2.55)*1.25);n.patch("panel",(b,T)=>[7.93,Ke(.46,2.72,b),M+(T-.5)*1.3],6,4,{shade:(b,T)=>.35+.4*b,lamp:.5,uv:(b,T,[,R,I])=>[I,R]});let{tone:A}=n.last().attributes,{position:w}=n.last().attributes;for(let b=0;b<A.count;b++){let T=1-Math.min(1,Math.abs(w.getZ(b)-M)/.72)**2*.65;A.array[4*b+2]=255*ni(S(w.getY(b))*T,0,1)}for(let b of[-.68,.68])n.block("steel",7.92,1.6,M+b,.07,2.3,.07,0,{shade:.5,lamp:.12});n.bake=l,c(new Oe().makeRotationY(-lt/2).setPosition(7.926,0,M),()=>{a(1.02,.32,{y:.92}),o(1.02,.9,{y:1.72,edge:"alloy",bevel:.007})}),n.bake=null,n.block("steel",7.52,2.86,M,.84,.1,1.36,0,{shade:.6}),n.block("alloy",7.095,2.88,M,.014,.035,1.34,0,{shade:.9}),n.block("dark",7.5,2.79,M,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,M,.07,.012,.62,.003);for(let b of[-.66,-.33,0,.33,.66])n.block("alloy",7.12,3.13,M+b,.01,.46,.034,0,{shade:.8});n.block("alloy",7.12,3.13,M,.008,.03,1.36,0,{shade:.8}),n.block("graphite",7.12,3.375,M,.05,.024,1.4,.004);for(let b of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,M+b],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("alloy",7.77,.44,9,.012,.016,9.7,0,{shade:.8}),n.block("alloy",7.8,.52,9,.012,.04,9.4,0,{shade:.7,lamp:.1});let v=44;((f,_)=>n.patch("wall",(y,g)=>[Math.round(y*v*2)%2?7.99:7.9,Ke(f,_,g),Ke(4.2,13.95,y)],v*2,2,{shade:(y,g)=>(Math.round(y*v*2)%2?.12:.75)*(1-.8*g),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let f=0;f<cs.length-1;f++){let _=Gd(f/4),y=Gd((f+1)/4);for(let g of[3,4,5]){let E=g===5?.3:.26;n.rod(g===4?"steel":"dark",[_[g][0]+.1,_[g][1]+E,cs[f]],[y[g][0]+.1,y[g][1]+E,cs[f+1]],g===4?.045:.07,6,{shade:.6})}n.rod("bronze",[_[5][0]-.7,_[5][1]+.22,cs[f]],[y[5][0]-.7,y[5][1]+.22,cs[f+1]],.022,6,{shade:.7})}});let h=44,u=5.6,p=v=>1.25*Math.exp(-v*.95);n.patch("wall",(v,m)=>{let f=Math.round(v*h*2);return[Ke(-u,u,v),Ke(.02,5.9,m),f%2?14.02:13.93]},h*2,[0,.06,.14,.25,.4,.6,1],{normal:v=>{let m=Math.round(v*h*2)%2?.3:-.3;return[m,0,-Math.sqrt(1-m*m)]},shade:(v,m)=>(Math.round(v*h*2)%2?.2:.9)*(1-.72*m)});{let{tone:v,position:m}=n.last().attributes;for(let f=0;f<v.count;f++)v.array[4*f+2]=255*ni(p(m.getY(f)),0,1)*(v.array[4*f+1]>60?1:.3)}let d=(v,m)=>[[v,-.02,m],[v*.6,-.034,m],[-v*.6,-.034,m],[-v,-.02]],x=(v,m)=>.55+.45*Math.exp(-m*.5);n.both(()=>{for(let[m,f]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(f,d(m,"inlay"),{at:[0,0,13.92],shade:x,lamp:.25});let v=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(v,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(m,f)=>.3+.5*en(f,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let m=0;m<4;m++)n.block("steel",1+m*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+m*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})}),n.bake=l,c(new Oe().makeRotationY(lt).setPosition(0,5.12,13.74),()=>{o(3.3,.52,{depth:.05}),s("BAY 03 / SURVEY",.2,0,.065,.05),i(2.9,-.15,.05,.1)}),n.bake=null;for(let v of[-.95,.95]){n.slab("graphite",[[v-.13,5.1],[v+.13,5.1],[v+.09,5.22],[v-.09,5.22]],3.4,{centred:!0,edge:"alloy",bevel:.005,at:[0,0,8.9],lamp:0}),n.block("work",v,5.098,8.9,.075,.012,3.24,0,{lamp:0});for(let m of[-1.3,1.3])n.block("alloy",v,5.72,8.9+m,.03,1,.008,0,{shade:.6,lamp:0})}}function qM(n){let a=new Uint8Array(81920),c=(u,p)=>1-en(u,0,p);for(let u=0;u<160;u++)for(let p=0;p<256;p++){let d=Ke(-7.6,7.6,(p+.5)/256),x=Ke(4.3,13.75,(u+.5)/160),v=1-en(Math.hypot(d/5.1,(x-9.4)/4.1),.34,1),m=.22+.78*g1(d*.97,.1,9.4+(x-9.4)*.97,.26);for(let[y,g,E]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(d-y,x-g),E);for(let[y,g,E,M]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(d-y)-E),Math.max(0,Math.abs(x-g)-M)),.42);let f=Math.max(c(Math.hypot(d-4.6,x-5.3),1.7)*.4,c(Math.hypot(d+6,x-5.5),1.5)*.34),_=2*(u*256+p);a[_]=255*ni(Math.max(v,f),0,1),a[_+1]=255*ni(m,0,1)}let l=new $t(a,256,160,Jr);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let h=new We(new Mt(7.6- -7.6,13.75-4.3).rotateX(-lt/2),new bt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Wl,blendSrc:ql,blendDst:Xl,uniforms:{map:{value:l},power:n.power,direct:{value:0}},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h.onBeforeRender=u=>{h.material.uniforms.direct.value=u.getRenderTarget()?0:1},h}function YM(){let n=Ic(1024,832),{ctx:e,art:t,cell:i,text:r}=n;n.stock(0),n.words(["OPEN","BATTERY","VESPER","LAB","<BACKUP POWER","<ENGAGE POWER","SERVICE","TUG","<FUEL","1","2","3","MIC","FUEL / 06","BAY 03 / SURVEY"],74);for(let[s,o]of["left","right"].entries())i(o,860+70*s,260,64,40,()=>{let a=s?58:6,c=s?-1:1;e.fillStyle=e.strokeStyle=Zi.ivory,e.lineWidth=6,e.beginPath(),e.moveTo(a+c*14,20),e.lineTo(a+c*52,20),e.stroke(),e.beginPath(),e.moveTo(a,20),e.lineTo(a+c*20,6),e.lineTo(a+c*20,34),e.fill()});return i("ground",520,310,320,96,(s,o)=>r("POWER",s/2,o/2,40,"#22344fd8")),i("service",520,412,400,130,(s,o)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,s-10,o-10),r("SERVICE",s/2,o*.34,38,"#22344fd8"),r("OPEN",s/2,o*.7,26,"#22344fd8")}),i("dial",0,310,512,512,s=>{e.translate(s/2,s/2),e.fillStyle=e.strokeStyle=Zi.ivory,e.lineWidth=3,e.beginPath(),e.arc(0,0,216,.75*lt,2.25*lt),e.stroke();for(let o=0;o<=40;o++){e.save(),e.rotate((-.75+1.5*o/40)*lt);let a=o%10===0,c=a?46:o%5?20:32;e.fillRect(a?-4:-2,-216,a?8:4,c),e.restore()}}),{sheet:n.print(),art:t}}function y1(n){let e=Pc({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],...bu,ring:[16755526,0,.4,0,0,1.2],calm:[16755526,0,.4,0,0,1.2]}),{sheet:t,art:i}=YM(),r=Pc({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1],engraved:Mu}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ue(15128766)};function a(y,g,E,M,S=1){return{lampAt:{value:new Wt(...y)},lampTint:{value:new Ue(...g)},lampCone:{value:new be(...E)},baked:{value:new be(...M)},sunrise:s.sunrise,sunshare:{value:S},service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.35,1.2,.98],[.3,.7],[1,0],.4),a([-6.1,3.7,4.7],[1.4,1.24,1],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(y=>y.lampTint.value.clone()),h=Dc(e),u=Dc(r),p={},d=(y,g,E,M)=>{let S=y(h,u,i);M&&(p[M]=S),n.add(h.take(Lc(e,c[g],{bay:!0}),"Hangar "+E))};d(NM,0,"aircraft"),d(VM,1,"rover","rover"),d(WM,2,"pumps","fuel"),d(XM,3,"frames"),n.add(u.take(Lc(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(qM(s));let{slot:x,paint:v}=e,m=new Ue(16751166),f=new Ue(16730658),_=new Ue;return{anchors:p,update(y,g){let{dawn:E=.5,alert:M=0}=g??{};s.sunrise.value=E<.5?Ke(.06,1,E*2):Ke(1,2.1,E*2-1),s.service.value=1-.8*M,s.power.value=1-.72*M,c.forEach((S,A)=>S.lampTint.value.copy(l[A]).multiplyScalar(1-(A===1?.35:.74)*M)),_.copy(m).lerp(f,M),v[x.service].set(_.r,_.g,_.b,Ke(3,1.1,M)),v[x.work].w=Ke(3.2,.35,M),v[x.warm].w=Ke(2.4,.9,M),v[x.ring].w=Ke(1.2,2.4,M),v[x.calm].w=Ke(1.2,.3,M),v[x.beacon].w=1.3+.5*Math.sin(y*.9)}}}var ra=6.3,qd=Math.PI*2;function ZM(){return new bt({transparent:!0,depthWrite:!1,side:pn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function $M(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new Hi(n);return t.colorSpace=zt,t.anisotropy=4,new dn({map:t,toneMapped:!1})}function KM(){return new bt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function JM(){let n=[],t=qd/10;for(let i=0;i<10;i++){let r=new Mt(1,1,8,12),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)+.5,c=s.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,h=.253+.146*c,u=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);s.setXYZ(o,h*Math.cos(l),h*Math.sin(l),u)}r.computeVertexNormals(),n.push(r)}return Gt(n)}function _1(n){let e=new dt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(b,T,R,I=0,P=0,D=0){let O=new We(T,R);return O.position.set(I,P,D),b.add(O),O}let i=new mt({color:2178138,metalness:.63,roughness:.26}),r=new mt({color:264984,metalness:.49,roughness:.28}),s=new mt({color:14524764,metalness:.69,roughness:.24}),o=new mt({color:4982534,emissive:16721674}),a=new dn({color:16758340,toneMapped:!1}),c=t(e,new Mt(16,ra),ZM(),0,0,-.05),l=new dt;e.add(l),t(l,new ht(16,.18,.092),r),t(l,new ht(16,.018,.008),o,0,-.06,.05),t(l,new ht(16,.014,.01),s,0,.079,.05);let h=[],u=[];for(let b=-8;b<8;b++){h.push(new ht(.976,.094,.01).translate(b+.5,.022,.051));for(let T=0;T<3;T++)u.push(new ht(.044,.06,.004).rotateZ(Math.sign(b+.5)*.44).translate(b+.41+T*.09,.022,.058))}t(l,Gt(h),i),t(l,Gt(u),a);let p=l.clone();e.add(p);let d=new dt;t(d,new ns(1.4,.63,.072,2,.036),s),t(d,new Mt(1.348,.571),$M(),0,0,.037),d.position.set(-4.17,.86,0);let x=d.clone();x.position.x=-d.position.x,e.add(d,x);let v=new dt;e.add(v);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([b,T])=>new be(b,T));t(v,new zi(m,80),r).rotation.x=Math.PI/2,t(v,new ec(.4,.495,80),i,0,0,.083);let f=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([b,T,R])=>new ei(b,T,8,80).translate(0,0,R));t(v,Gt(f),s),t(v,new ei(.423,.007,6,80),o,0,0,.094),t(v,new Ct(.238,.248,.05,64,1,!0),r,0,0,.077).rotation.x=Math.PI/2;let _=new dt;v.add(_);let y=[],g=[];for(let b=0;b<12;b++){let T=b*qd/12;y.push(new ei(.471,.008,6,9,.29).rotateZ(T+.117)),g.push(new Is(.021).translate(.47,0,0).rotateZ(T))}t(v,Gt(y),a,0,0,.087),t(v,Gt(g),s,0,0,.088),t(_,JM(),i);let E=new _n(.24,64,20,0,qd,0,Math.PI/2);E.rotateX(Math.PI/2).scale(1,1,.52);let M=t(v,E,KM(),0,0,.077),S=0;function A(b,T,R){if(S=Qe.clamp(S+(R?1.18:-1.48)*T,0,1),e.visible=S>0,!e.visible)return;let I=Qe.smootherstep(S,0,1),P=ra*(1-I),D=Math.min(1,ra*I/.36);l.scale.y=p.scale.y=D,l.position.y=P+.09*D,p.position.y=ra-.09*D,c.position.y=ra-ra*I/2,c.scale.y=I;let O=Qe.smoothstep(I,.82,1);d.visible=x.visible=O>0,d.scale.y=x.scale.y=O,v.position.y=3.38+.047*Math.sin(b*1.8),v.scale.setScalar(Qe.smoothstep(I,.52,.77)),v.visible=I>.52,_.rotation.z=b*.17+(1-I)*3;let V=.15*(1+Math.cos(4*b))+(1-O)*Math.pow(Math.cos(10*S),4);M.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(b*1.36)),M.material.uniforms.flash.value=V,o.emissiveIntensity=1.05+V*1.65,c.material.uniforms.clock.value=b,c.material.uniforms.flash.value=V}function w(b){e.rotation.y=b?Math.PI:0}return{update:A,faceLab:w}}var Ki=Math.PI,ls=14732979,Xn=927565,Pi=2571347,Qs=463647,wn=13797951;function jM(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=(r+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*Ki*o),c=Math.abs(Math.abs(2*s-1)-a),l=Math.hypot(Math.abs(2*s-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(r*419+i*31)*Math.cos(i*19-r*37),u=4*(r+i*128),p=l<.042?1:.65*(1-Qe.smoothstep(c,.006,.025));e[u]=12+147*p+h,e[u+1]=37+68*p+h,e[u+2]=78-24*p+h,e[u+3]=255}let t=new $t(e,128,128);return t.colorSpace=zt,t.magFilter=St,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Kt,t.needsUpdate=!0,t}function qn(n,e,t,i,r){let s=new dt;return s.name=e,s.position.set(t,i,r),n.add(s),s}function b1(n){let e=qn(n,"Vega",0,0,0),t=new mt({vertexColors:!0,metalness:.41,roughness:.29}),i=new mt({map:jM(),metalness:.29,roughness:.26}),r=new mt({color:15901518,metalness:.73,roughness:.23}),s=new mt({color:200736,metalness:.48,roughness:.16}),o=new mt({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new dn({vertexColors:!0}),c=new mt({color:10176790,emissive:16749086}),l=new mt({color:15246165,emissive:16747284}),h=new Map;function u(L,z,F,B,$,X,re=0,le=0,K=0){if(z.index){let ge=z.toNonIndexed();z.dispose(),z=ge}let q=F.isMaterial?F:t;if(q.map||z.deleteAttribute("uv"),z.rotateX(re).rotateY(le).rotateZ(K).translate(B,$,X),q===t){let ge=new Ue(F),xe=new Float32Array(z.attributes.position.count*3);for(let Ie=0;Ie<xe.length;Ie+=3)ge.toArray(xe,Ie);z.setAttribute("color",new tt(xe,3))}h.has(L)||h.set(L,new Map);let pe=h.get(L);pe.has(q)||pe.set(q,[]),pe.get(q).push(z)}function p(L,z,F,B,$,X,re,le,K,...q){let pe=new ns(X,re,le,K>.075?5:K>.04?3:K>.01?2:1,K);if(z===i){let ge=pe.attributes.uv;for(let xe=0;xe<ge.count;xe++)ge.setXY(xe,ge.getX(xe)*3,ge.getY(xe)*2)}u(L,pe,z,F,B,$,...q)}function d(L,z,F,B,$,X,re,le,K="y"){let q=X<.012?8:X<.07?16:32;u(L,new Ct(X,re,le,q),z,F,B,$,K==="z"?Ki/2:0,0,K==="x"?-Ki/2:0)}function x(L,z,F,B,$,X,re,le="x"){u(L,new ei(X,re,6,X>.06?36:24),z,F,B,$,0,le==="x"?Ki/2:0)}function v(L,z,F,B,$,X,re){let le=[],K=[],q=[],xe=Ki*X/2,Ie=B-2*X,ze=$-2*X,N=4*xe+2*(Ie+ze),W=[0,xe+Ie,2*xe+Ie+ze,3*xe+2*Ie+ze,N];for(let[Q,[J,se]]of re.entries())for(let oe=0;oe<37;oe++){let ce=Math.floor(oe/9),Me=oe%9/8,Se=(ce+Me)*Ki/2,U=(ce===1||ce===2?-1:1)*(B/2-X),C=(ce%4<2?1:-1)*($/2-X);if(le.push(U+(X+se)*Math.cos(Se),C+(X+se)*Math.sin(Se),J),K.push(14*(W[ce]+xe*Me)/N,Q/(re.length-1)),oe&&Q){let G=Q*37+oe;q.push(G-37-1,G-37,G,G-37-1,G,G-1)}}let Y=new je;Y.setIndex(q),Y.setAttribute("position",new Pe(le,3)),Y.setAttribute("uv",new Pe(K,2)),Y.computeVertexNormals(),u(L,Y,z,0,F,0)}function m(L,z,F,B,$){let X=new gt;for(let re=0;re<16;re++){let le=re*Ki/8,K=re%2?B*.58:B;X[re?"lineTo":"moveTo"](Math.sin(le)*K,Math.cos(le)*K)}X.closePath(),u(L,new di(X),$,0,z,F)}let f=qn(e,"Pelvis",0,.59,0),_=qn(f,"Breathing chassis",0,.085,0);p(f,Xn,0,.012,0,.325,.138,.214,.06),p(f,Pi,0,.023,0,.332,.032,.22,.015),p(f,wn,0,.024,.111,.072,.03,.009,.004),d(f,Qs,0,.095,0,.111,.121,.08),d(f,wn,0,.097,0,.118,.118,.014),p(_,ls,0,.167,0,.39,.274,.278,.094),p(_,i,0,.175,.094,.283,.235,.114,.055),v(_,r,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),p(_,Pi,0,.167,-.112,.253,.213,.103,.046);for(let L=0;L<4;L++)p(_,Qs,0,.118+L*.031,-.164,.146,.013,.01,.004);d(_,Qs,0,.198,.15,.061,.061,.012,"z"),x(_,r,0,.198,.156,.056,.0045,"z"),m(_,.198,.157,.051,r),m(_,.198,.158,.031,Xn),m(_,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((L,z)=>{for(let[F,B,$,X]of L){let re=($-F)*.022,le=(X-B)*.028;u(_,new ht(Math.hypot(re,le)+.003,.0045,.003),ls,(z-1.5)*.035+(F+$-1)*.011,.098+(B+X)*.014,.152,0,0,Math.atan2(le,re))}}),d(_,Pi,0,.313,0,.093,.111,.071),d(_,wn,0,.307,0,.105,.105,.015);let g=qn(_,"Gimbal",0,.342,0);p(g,ls,0,.151,-.01,.521,.352,.398,.128),v(g,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let L of[-.077,.027])v(g,r,.151,.521,.352,.128,[[L-.005,-.001],[L-.003,.006],[L+.003,.006],[L+.005,-.001]]);v(g,Xn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),v(g,r,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),p(g,s,0,.151,.157,.473,.262,.116,.057),p(g,Xn,0,.15,-.195,.225,.095,.04,.019),p(g,o,0,.151,-.216,.114,.009,.006,.003);let E=qn(g,"Eyes",0,.166,.215),M=qn(g,"Transmitter",0,.075,.215),S=[];for(let L=0;L<=3;L++){let z=qn(M,"Voice lamps",0,.0012*L*L,0);for(let F of L?[-1,1]:[1])p(z,l,F*.012*L,0,0,.008,.007,.005,.0025);S.push(z)}let A=qn(g,"Aerial",.265,.171,-.068);d(A,Pi,0,.073,0,.006,.012,.151),d(A,wn,0,.09,0,.012,.013,.024),d(A,wn,0,.144,0,.015,.008,.019),u(A,new _n(.015,14,10),l,0,.159,0);let w=[],b=.277;for(let L of[-1,1]){let z=qn(E,"Optic",L*.091,0,0),F=new As(.025,.041,6,20,6),B=F.attributes.position,$=new tt(new Float32Array(B.count*3),3);for(let ge=0;ge<B.count;ge++){let Ie=Math.max(0,B.getZ(ge)/.025)**2*(1+6*B.getY(ge));$.setXYZ(ge,.012+.66*Ie**3,.29+2.2*Ie,.56+2.9*Ie)}F.setAttribute("color",$),F.scale(1,1,.33),u(z,F,a,0,0,0),d(g,Pi,L*.25,.146,-.025,.105,.105,.052,"x"),d(g,Xn,L*.28,.146,-.025,.096,.096,.014,"x"),x(g,r,L*.281,.146,-.025,.096,.0075),x(g,r,L*.288,.146,-.025,.071,.003),d(g,Qs,L*.29,.146,-.025,.065,.065,.012,"x"),x(g,r,L*.294,.146,-.025,.055,.005),d(g,r,L*.297,.146,-.025,.031,.031,.01,"x"),d(g,c,L*.302,.146,-.025,.021,.021,.004,"x");for(let ge=0;ge<8;ge++){let xe=ge*Ki/4;d(g,r,L*.288,.146+.081*Math.sin(xe),-.025+.081*Math.cos(xe),.0045,.0045,.005,"x")}for(let ge=-1;ge<=1;ge++)p(g,Pi,L*.147+ge*.018,.124,-.207,.009,.04,.009,.004,0,0,L*.26);let X=qn(_,"Shoulder",L*.229,.222,0),re=qn(X,"Elbow",0,-.221,0);d(X,Pi,0,0,0,.068,.068,.133,"x"),p(X,Xn,L*.02,.003,0,.124,.148,.167,.057),d(X,wn,L*.081,.006,0,.042,.042,.012,"x"),d(X,Xn,L*.088,.006,0,.032,.032,.009,"x"),d(X,wn,L*.093,.006,0,.015,.015,.005,"x"),p(X,wn,L*.022,0,.083,.045,.009,.004,.002),d(X,Xn,0,-.128,0,.054,.039,.148),d(X,wn,0,-.172,0,.05,.049,.014),d(re,Pi,0,0,0,.049,.049,.105,"x"),d(re,Qs,L*.053,0,0,.032,.032,.009,"x"),p(re,ls,0,-.11,0,.114,.151,.126,.042),p(re,Xn,L*.056,-.11,0,.008,.083,.038,.004),p(re,wn,L*.061,-.11,0,.004,.059,.008,.002),d(re,Xn,0,-.18,0,.055,.05,.034),d(re,wn,0,-.196,0,.05,.05,.009);let le=qn(re,"Gripper",0,-.202,0);p(le,Pi,0,-.038,0,.071,.075,.097,.026),p(le,Xn,L*.027,-.038,0,.036,.065,.093,.017);for(let ge=-1;ge<=1;ge++)p(le,ls,-L*.008,-.084,ge*.031,.046,.058,.026,.012,0,0,-L*.28);p(le,ls,-L*.035,-.047,.045,.031,.061,.032,.014,-.43);let K=qn(f,"Hip",L*.099,0,0),q=qn(K,"Knee",0,-b,0),pe=qn(q,"Ankle",0,-b,0);d(K,Pi,0,-.139,0,.059,.055,.272),p(K,ls,0,-.143,0,.141,.171,.154,.052),d(K,wn,0,-.215,0,.066,.066,.014),d(q,Qs,0,0,0,.066,.066,.135,"x"),d(q,wn,L*.069,0,0,.045,.045,.008,"x"),d(q,Pi,L*.074,0,0,.035,.035,.01,"x"),p(q,Xn,0,-.022,.047,.119,.107,.07,.034),d(q,Pi,0,-.166,0,.059,.049,.219),p(q,ls,0,-.144,0,.143,.176,.148,.042),p(q,Xn,0,-.147,.072,.048,.118,.013,.006),p(q,wn,0,-.147,.08,.007,.098,.004,.002),d(q,wn,0,-.226,0,.066,.065,.016),p(pe,Qs,0,-.071,.036,.17,.038,.264,.018),p(pe,Xn,0,-.039,.036,.17,.055,.26,.026),p(pe,Xn,0,-.012,.029,.164,.093,.236,.045),p(pe,wn,0,-.044,.037,.172,.009,.209,.004),p(pe,wn,0,-.033,.163,.072,.011,.008,.004),w.push({s:L,eye:z,arm:X,elbow:re,hand:le,thigh:K,knee:q,foot:pe})}for(let[L,z]of h)for(let[F,B]of z){let $=Gt(B);L.add(new We($,F));for(let X of B)X.dispose()}h.clear();let T=new We(new Mt(1,1),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));T.rotation.x=-Ki/2,T.position.y=.003,T.scale.set(1.07,.82,1),e.add(T);for(let L of w)L.contact=T.clone(),L.contact.position.x=L.s*.099,e.add(L.contact);let R=0,I=0,P=.5,D=0,O=0;function V(L,z,F,B){let $=Qe.clamp(F,0,4.6),X=Qe.clamp(z,0,.1),re=.87+.43*$,le=Math.min(.5,.416*re/Math.max($,.001));P=Qe.damp(P,le,19,X),R=(R+X*re*Math.min(1,$*6))%1,I=Qe.damp(I,$*le/re,19,X),D=Qe.damp(D,B?1:0,10,X);let K=D*(.53+.29*Math.sin(24*L)+.18*Math.sin(33*L));O=Qe.damp(O,K,6,X);let q=I/.416,pe=2*Ki*(R+(.5-P)/2),ge=Math.cos(pe),xe=Math.sin(pe),Ie=Math.sin(2.38*L);f.position.y=.59+.004*Ie+q*(.005-.013*Math.cos(pe*2)-.092*(.5-P)),_.position.x=.014*xe*q,_.rotation.y=.103*ge*q,_.rotation.x=.09*q,g.rotation.y=-.75*_.rotation.y+(.058+.047*D)*Math.sin(1.85*L),g.rotation.x=-.225-_.rotation.x+.11*q+.024*Ie+D*(.049*Math.sin(L*8)+.031*Math.sin(L*4.3)),g.rotation.z=.025*Math.cos(L*1.7)+.078*D*Math.sin(L*3),A.rotation.x=-.54-.43*q+.53*O+.047*Ie+.09*xe*q,A.rotation.z=-.082+.048*D*Math.sin(L*8);let ze=Math.min(Math.abs(L%4.91-3.71),Math.abs(L%10.1-2.33));E.scale.y=.086+.914*Qe.smoothstep(ze,.017,.108),E.position.x=.009*Math.tanh(3*Math.sin(L*1.61))*(1-.68*D),E.position.y=.166+.007*O+.003*Ie,c.emissiveIntensity=.94+1.4*O,l.emissiveIntensity=1.2+2.3*K;for(let N=0;N<S.length;N++)S[N].scale.y=1+(4-N)*K*(.73+.26*Math.sin(L*23-N*1.3));for(let{s:N,eye:W,arm:Y,elbow:Q,hand:J,thigh:se,knee:oe,foot:ce,contact:Me}of w){let Se=D*Math.sin(L*3.1+N*.75);W.position.y=.004*Se,W.rotation.z=-N*(.056+.13*O)+.072*Se,W.scale.y=1-.1*q+.12*O+.096*Se;let U=(R+(N<0?.5:0))%1,C=Math.max(0,(U-P)/(1-P)),G=I*(.5-U/P+C*C*(3-2*C)/P),ee=Math.sin(Ki*C)**2,ue=f.position.y-.09-.109*q*ee,Z=Math.acos(Math.min(1,Math.hypot(ue,G)/(2*b)));se.rotation.x=-Math.atan2(G,ue)-Z,oe.rotation.x=2*Z,ce.rotation.x=-se.rotation.x-oe.rotation.x+.21*ee*q*(1-2*C);let me=1-.65*ee*q;Me.scale.set(.34*me,.49*me,1),Me.position.z=G+.036;let fe=D*(1-q)*(N>0?1:.38);Y.rotation.z=N*(.099+.039*q+.062*fe),Y.rotation.x=.112+.49*N*ge*q-.23*fe+.017*Ie,Q.rotation.x=-.29-.32*q-fe*(.77+.175*Math.cos(L*5)),J.rotation.z=-N*(.092+.131*fe),J.rotation.y=N*fe*(.52+.17*Math.sin(L*4)),J.rotation.x=fe*(.2*Math.sin(L*6)-.18*O)}}return V(0,0,0,!1),{root:e,animate:V}}var M1=2*Math.PI;function QM(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(u,p)=>{let d=u/c,x=p/c,v=Math.floor(d),m=Math.floor(x),f=(v+1)%l,_=m*l,y=(m+1)%l*l,g=d-v,E=x-m,M=h[_+v]*(1-g)+h[_+f]*g,S=h[y+v]*(1-g)+h[y+f]*g;return M*(1-E)+S*E}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),u=s(l,c),p=o(l,c);e[h]=128+u*34+p*16+i()*7,e[h+1]=128+u*52+p*30+i()*18,e[h+3]=255}let a=new $t(e,512,512);return a.wrapS=a.wrapT=Kt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=Dt,a.anisotropy=8,a.needsUpdate=!0,a}function eE(n){let e=QM(),t=new mt({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=vu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${xu}

        float streak(vec2 offset, vec2 size, float run, float slope, float climb) {
          vec2 wide = size + slope * run * vec2(climb, 2.1);
          vec2 d = offset / wide;
          float lobe = 1. / (1. + dot(d, d));
          return lobe * lobe * size.x * size.y / (wide.x * wide.y);
        }
        float rest(vec2 p, vec2 centre, vec2 size) {
          vec2 d = (p - centre) / size;
          return exp(-dot(d, d));
        }

        void main() {
          // Columns of tiles break joint by half a tile.
          float column = floor((vPlace.x + 1.) * .5);
          vec2 cell = vec2((vPlace.x + 1.) * .5, vPlace.z * .5 + .5 * mod(column, 2.));
          vec2 tile = floor(cell), inside = cell - tile;
          vec2 toEdge = min(inside, 1. - inside) * 2.;
          vec2 grade = sign(.5 - inside);
          float texel = max(fwidth(vPlace.x), fwidth(vPlace.z));
          float detail = 1. - smoothstep(.012, .04, texel);
          float joint = (1. - smoothstep(.0025, .0045 + texel, min(toEdge.x, toEdge.y))) * min(1., .009 / texel);
          // Quasi-random per tile: neighbours never share a tone or a tilt.
          vec3 lot = fract(vec3(.7548777, .5698403, .8191725) * tile.x + vec3(.5698403, .3247180, .2207440) * tile.y + .5);
          float bolt = length(toEdge - .085);
      `).replace("#include <color_fragment>",`
        diffuseColor.rgb *= .74 + .5 * lot.x;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.0025, .003, .005), joint);
        float cap = (1. - smoothstep(.013, .014 + texel, bolt)) * detail;
        float seat = (1. - smoothstep(.02, .021 + texel, bolt)) * detail;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.003), seat - cap);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.19, .105, .045), cap);
        float contact = 1. - .8 * rest(vPlace.xz, vec2(0., -1.6), vec2(1.95));
        contact *= 1. - .8 * rest(vPlace.xz, vec2(0., -.1), vec2(1.2, .72));
        contact *= 1. - .85 * rest(vec2(abs(vPlace.x), vPlace.z), vec2(4., -5.28), vec2(1.1, .6));
        contact *= .45 + .55 * smoothstep(0., .7, 8. - abs(vPlace.x));`).replace("#include <roughnessmap_fragment>",`
        float worn = texture2D(roughnessMap, vRoughnessMapUv).g;
        float roughnessFactor = .17 + .16 * worn + .07 * lot.y + .5 * joint;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Eased edges and a slight lay of each tile break long reflections.
        vec2 ease = grade * (1. - smoothstep(.003, .014, toEdge)) * .16 * detail;
        vec2 lay = (lot.yz - .5) * .013;
        normal = normalize(normal + (viewMatrix * vec4(lay.x - ease.x, 0., lay.y - ease.y, 0.)).xyz);`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        // The studio environment knows nothing of this hall.
        radiance *= .22;
        irradiance *= .8;`).replace("#include <opaque_fragment>",`
        vec3 eye = normalize(vPlace - cameraPosition);
        vec3 ray = reflect(eye, inverseTransformDirection(normal, viewMatrix));
        float climb = clamp(ray.y, .04, 1.);
        float slope = 1.25 * roughnessFactor * roughnessFactor;
        float wet = .05 + .95 * pow(1. - climb, 5.);

        float run = max(vPlace.z + 7.49, 0.) / max(-ray.z, .05);
        vec2 hit = vPlace.xy + ray.xy * run;
        float lamp = clamp(floor(hit.x / 1.18 + .5), -6., 6.) * 1.18;
        float warm = streak(hit - vec2(lamp, .14), vec2(.12, .022), run, slope, climb) * smoothstep(.05, .3, -ray.z);

        // Wall lamps: one in each niche beside the exhibits, one in the service bay.
        run = max(7.93 - sign(ray.x) * vPlace.x, 0.) / max(abs(ray.x), .05);
        hit = vPlace.zy + ray.zy * run;
        lamp = hit.x < -1. ? -2.96 : hit.x < 1.9 ? .96 : 2.82;
        warm += streak(hit - vec2(lamp, .29), vec2(.24, .024), run, slope, climb) * smoothstep(.05, .3, abs(ray.x));
        // Lamps in the legs of the two great ribs draw tall columns.
        lamp = hit.x < -1. ? -3.72 : 1.72;
        float tall = max(abs(hit.y - 1.56) - .56, 0.);
        warm += .5 * streak(vec2(hit.x - lamp, tall), vec2(.03, .2), run, slope, climb) * smoothstep(.05, .3, abs(ray.x));

        warm *= 1. - smoothstep(3.6, 4., vPlace.z);
        outgoingLight += vec3(1., .36, .07) * warm * wet * service * 64.;
        // Sealed threshold: its glow lies along the joint on either side.
        float line = vPlace.z + 3.72;
        outgoingLight += vec3(.5, .028, .006) * siren * (.03 + wet) / (1. + 26. * line * line);
        outgoingLight *= contact;
        #include <opaque_fragment>`),`
        // Polished stone would mirror the Sun as a white pool and turn brown
        // beneath it. Hold both down until the shift ends, then let the light
        // rake across the hall.
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) *
          mix(vec3(.24), vec3(1.9, .84, .24), min(1., 1.2 * sheen));
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * sheen * mix(vec3(1.), vec3(1.2, .7, .3), sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function tE(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:u="",bevel:p=!1}={}){let d=[],x=[],v=p?[-1,-.76,.76,1]:[-1,1];e.push({vertices:d,indices:x,depth:o,color:new Ue(s),finish:[a,c,l/8,h],guide:t.indexOf(u)});function m(y,g){for(let E=0;E<y.length;E++){let M=y[Math.max(0,E-1)],S=y[Math.min(E+1,y.length-1)],A=S.x-M.x,w=S.y-M.y,b=.5*g/Math.hypot(A,w),T=y[E];for(let R of v){let I=o*.001-(p&&Math.abs(R)===1?7e-4:0),P=d.length/3,D=P-v.length;d.push(T.x+R*b*w,I,T.y-R*b*A),E>0&&R!==-1&&x.push(D-1,P-1,P,D-1,P,D)}}}let f=(y,g,E,M,S)=>m([new be(y,g),new be(E,M)],S);function _(y,g,E,M){let S=new Lo(0,-1.6,y,g,E);m(S.getPoints(Math.ceil((E-g)*32)),M)}return{line:f,arc:_,ribbon:m}}function r(){e.sort((d,x)=>d.depth-x.depth);let s=[],o=[],a=[],c=[],l=[];for(let d of e){let x=s.length/3;for(let v of d.vertices)s.push(v);for(let v of d.indices)l.push(x+v);for(let v=0;v<d.vertices.length/3;v++)o.push(d.color.r,d.color.g,d.color.b),a.push(...d.finish),c.push(d.guide)}let h=new je;h.setIndex(l),h.setAttribute("position",new Pe(s,3)),h.setAttribute("color",new Pe(o,3)),h.setAttribute("finish",new Pe(a,4)),h.setAttribute("guide",new Pe(c,1)),h.computeVertexNormals();let u=new mt({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=d=>{Object.assign(d.uniforms,n),d.vertexShader=d.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),d.fragmentShader=vu(d.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${xu}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let p=new We(h,u);return p.receiveShadow=!0,p}return{layer:i,finish:r}}function E1(n){let e=new dt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ue,new Ue,new Ue]}},i=new We(new Mt(16,22).rotateX(-Math.PI/2),eE(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=tE(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),h=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),p=r.layer(0,6,{guide:"main"}),d=Math.PI/2+.34,x=Math.PI/2+M1-.34;s.arc(1.84,d,x,.102),o.arc(1.84,d,x,.074),a.arc(1.84,d,x,.046),a.arc(2.01,d,x,.017);for(let y=1;y<16;y++){let g=Math.PI/2+y*M1/16,E=y===1||y===15?.04:.065;h.arc(1.84,g-E,g+E,.022);for(let M of[-.042,0,.042]){let S=g+M,A=M?1.965:1.906;a.line(A*Math.cos(S),-1.6+A*Math.sin(S),1.998*Math.cos(S),-1.6+1.998*Math.sin(S),M?.01:.017)}}for(let y of[-1,1]){let g=y*.31;s.line(g,.12,g,4.95,.164),o.line(g,.12,g,4.95,.14),a.line(g,.12,g,4.95,.102),l.line(g,.12,g,4.95,.052);for(let A=0;A<8;A++){let w=.14+A*.6;h.line(g,w,g,w+.56,.027),a.line(g+y*.061,w+.565,g+y*.061,w+.595,.008)}p.line(y*.145,.76,0,.63,.042),p.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let E=r.layer(0,6,{guide:y<0?"gate":"archive"}),M=new Fn;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let S=M.getPoints(24);s.ribbon(S,.112),o.ribbon(S,.084),E.ribbon(S,.043);for(let A of[.33,-1.9])for(let w of[-1,1])E.line(y*2.64+w*.12,A,y*2.64,A-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let A of[-6,-3,0,3,9,12]){let w=y*6.95;s.line(w,A-.96,w,A+.96,.45),o.line(w,A-.93,w,A+.93,.39);for(let b=-11;b<=11;b++){let T=A+b*.08;c.line(w-.193,T,w+.193,T,.04)}}for(let A of[5.2,7.8,10.4,13]){let w=y*3.07;s.line(w,A-.81,w,A+.81,.21),o.line(w,A-.78,w,A+.78,.17),a.line(w,A-.68,w,A+.68,.09),l.line(w,A-.66,w,A+.66,.06),h.line(w,A-.64,w,A+.64,.031),a.line(w,A+.69,w,A+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let A=0;A<18;A++){let w=4.5+A*.5;a.line(y*2.745,w,y*(A%4?2.65:2.4),w,.034)}for(let A of[4,8.35,12.6]){o.line(y*3.42,A,y*4.38,A,.24);for(let w=0;w<6;w++){let b=y*(3.49+w*.15);a.line(b,A-.095,b+y*.085,A+.095,.072)}h.line(y*3.45,A-.17,y*4.36,A-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let g=-19;g<19;g++){let E=g*.4+.2;u.line(E-.08,-3.72+y*.06,E+.08,-3.72+y*.2,.13)}}e.add(r.finish());let v=new Ue(3359568).multiplyScalar(.55),m=new Ue(8908781).multiplyScalar(2);function f(y){["main","gate","archive"].forEach((g,E)=>t.guides.value[E].copy(g===y?m:v))}f(null);function _(y,{dawn:g,alert:E}){let M=Math.max(0,2*g-1);t.service.value=1-.86*E-.15*M,t.siren.value=E,t.sheen.value=.05+.75*M*M}return{setTarget:f,update:_}}function w1(n,e=.22){let t=n.slice(1).map(([s,o,a,c],l)=>{let[h,u,p,d]=n[l],x=s-h,v=o-u,m=Math.hypot(x,v),f=(d*p-c*a)/m;if(!(Math.abs(f)<1))throw new RangeError("Round parts "+l+" and "+(l+1)+" overlap");let _=Math.sqrt(1-f*f);return[(f*x+_*v)/m,(f*v-_*x)/m]}),i=([s,o,a,c],[l,h])=>[s+c*a*l,o+c*a*h],r=[i(n[0],t[0])];for(let s=1;s<n.length-1;s++){let[o,a,c,l]=n[s],[h,u]=[t[s-1],t[s]].map(([v,m])=>Math.atan2(l*m,l*v)),p=2*Math.PI,d=(l*(u-h)%p+p)%p;if(d>1.6*Math.PI)throw new RangeError("The line does not reach round part "+s);let x=Math.max(1,Math.ceil(d/e));for(let v=0;v<=x;v++){let m=h+l*d*v/x;r.push([o+c*Math.cos(m),a+c*Math.sin(m)])}}return r.push(i(n[n.length-1],t[t.length-1])),r}var Tt=Math.PI,{lerp:Fc,smoothstep:sa}=Qe;function A1(n,e,t,i){let{foot:r,hull:s,inlet:o,mirrored:a,panel:c,rest:l,vent:h,within:u}=e;r(t-.3,.02,.86,.6),a(p=>u(Lr(p,t/2-.15,.33,.42),()=>c(.5,.4,{edge:"alloy"}))),u(Lr(1,t/2-.15,.2,.1),o),u(gi(.33,.905,Math.atan(1/6)),()=>h(t-.44,.36,{title:i,top:.05,em:.046,y:-.005})),s([[.02,.615],[1,.615],[1.07,.68],[1.07,.7],[.93,.933],[.02,.933]],t),l(.4,.655,1.052)}var R1=gi(.8165,1,Cc),[or,oa]=[.43,1.74];function S1(n,e,t=26){let i=n>or?Math.acos(or/n):0,r=(a,c,l)=>ct(c,l,t).map(h=>[a+n*Math.cos(h),oa+n*Math.sin(h)]),s=r(or,0,Tt-i),o=r(-or,i,Tt);return[[-or-n,e],[or+n,e],...s,...i?o.slice(1):o]}function nE(n,e,t){let i=na(n,e,t),{group:r,hull:s,key:o,latch:a,mark:c,mirrored:l,panel:h,selector:u,within:p}=i,d;n.bake=(g,E)=>[(.45+.55*sa(g.y,.1,.9))*(.72+.28*sa(E.y,-1,.1)),sa(g.y,.35,.7)],A1(n,i,2.1,"FLIGHT RECORDER"),p(R1,()=>{let g=h(1.9,.226);d=o(0,.016,g),r(.56,.108,"TAPE",{x:-.55,y:.008,z:g}),u(["03:08","03:14","03:16"],{x:-.55,y:.004,z:g}),r(.56,.108,"SEAL",{x:.55,y:.008,z:g}),n.slab("ceramic",ft(.53,.046,.003,1),.0012,{bevel:0,at:[.55,-.012,g]}),c("seal",.034,.55,-.012,g+.0012)}),s([[.02,.935],[.8,.935],[.8,.985],[.02,.985]],1.8),i.band(1.74,.96,.8);let x=S1(.442,.987),v=S1(.366,1.07),m=.57,f=.745;n.loft("orange",x,[[0,.06],[0,f-.006],[-.006,f]]),n.sheet("orange",x,f,{offset:-.006,holes:[v]}),n.loft("graphite",v,[[0,f],[0,m]],{shade:.6}),n.sheet("graphite",v,m,{shade:.8}),c("skin",.044,0,1.028,f,{slot:"ink"}),l(g=>{a(g*.7,1.036,f,Tt/2);for(let E of[1.2,1.45])c("screw",.0085,g*.834,E,f);p(Lr(g,.872,1.36,.36),()=>{n.sheet("shadow",ft(.34,.1,.018),8e-4),n.loft("trim",ft(.34,.1,.018),[[0,8e-4],[0,.004],[-.004,.004]]),l(E=>n.block("alloy",E*.12,0,.012,.02,.03,.024,0)),n.slab("ceramic",ft(.28,.026,.006,2),.016,{at:[0,0,.014]})})});let _=[[-or,oa,.245],[or,oa,.17]],y=[[..._[0],1],[-.69,1.17,.034,1],[-.42,1.158,.03,-1],[-.2,1.115,.08,-1],[0,1.112,.085,-1],[.2,1.111,.08,-1],[.4,1.178,.018,1],[.69,1.17,.034,1],[..._[1],1]];n.beam(w1(y),[[.0025,.625,"tape"],[.0025,.69,"tape"],[-.0025,.69,"tape"],[-.0025,.625,"tape"],[.0025,.625]]);for(let[g,[E,M,S]]of _.entries()){let A=(w,b,T,R=48,I)=>n.lathe(b,T,R,{at:[E,M,w],axis:[0,0,1],...I});n.axle=g+1,A(.606,"alloy",[[.332,0],[.332,.006],[0,.006]],56,{shade:.6}),A(.612,"tape",[[S,0],[S,.074],[.07,.074]]),A(.697,"alloy",[[.334,0],[.334,.005],[.331,.007],[.304,.007],[.302,0]],56),A(.697,"alloy",[[.086,0],[.086,.006],[.084,.007],[.04,.007]],32);for(let w=0;w<3;w++){let b=[0,0,w*2*Tt/3+.4+g],T=b[2];n.slab("alloy",[[.08,-.024],[.31,-.036],[.31,.036],[.08,.024]],.007,{bevel:.0015,at:[E,M,.697],spin:b}),n.lathe("shadow",[[.0055,0],[0,0]],8,{at:[E+.064*Math.cos(T),M+.064*Math.sin(T),.7045],axis:[0,0,1]})}A(.7,"trim",[[.04,0],[.04,.016],[.037,.019],[.027,.019]],28),A(.7,"graphite",[[.027,.012],[0,.012]],20);for(let w=0;w<3;w++)n.slab("alloy",ft(.022,.007,.002,1,.014),.016,{bevel:.001,at:[E,M,.7],spin:[0,0,w*2*Tt/3+g]});n.axle=0}for(let[g,[E,M,S]]of[[3,y[1]],[4,y[2]],[6,y[7]],[5,[.4,1.1175,.0405]]]){let A=(w,b,T=24)=>n.lathe(w,b,T,{at:[E,M,m],axis:[0,0,1]});A("graphite",[[S+.012,0],[S+.012,.04],[S+.008,.044],[S-.002,.044]]),n.axle=g,A(g===5?"hose":"alloy",[[S-.0015,.044],[S-.0015,.13]]),A("alloy",[[S+.008,.126],[S+.008,.132],[S+.006,.134],[S*.5,.134]]),A("shadow",[[S*.5,.131],[0,.131]],14);for(let w=0;w<3;w++)n.lathe("shadow",[[S*.14,0],[0,0]],8,{at:[E+S*.76*Math.cos(w*2.0944),M+S*.76*Math.sin(w*2.0944),m+.1345],axis:[0,0,1]});n.axle=0}n.rod("alloy",[.4,1.178,m],[.4,1.178,.705],.0165,14);for(let[g,E,M]of y.slice(3,6)){let S=ct(Tt/2+.62,Tt/2-.62,8).map(A=>[g+(M-.0025)*Math.cos(A),E+(M-.0025)*Math.sin(A)]);n.slab("alloy",[...S,[g+.048,1.1],[g-.048,1.1]],.108,{bevel:.003,at:[0,0,.594]}),n.sheet("shadow",ft(.004,.026,.001,1,g,E+M-.019),.7028)}return n.slab("graphite",ft(.62,.032,.006,2,0,1.092),.124,{edge:"trim",at:[0,0,m]}),n.loft("trim",v,[[.004,f+6e-4],[-.0045,f+6e-4]]),l(g=>i.hinge(g*.832,oa-.02,f,.09)),l(g=>n.slab("ceramic",ft(.05,.1,.002,1),.0014,{bevel:0,at:[g*.42,1.083,f+8e-4]})),e.add("glass",new di(new gt(v.map(([g,E])=>new be(g,E)))),{at:[0,0,f+4e-4],lamp:.05}),n.bake=null,d}function iE(n,e,t=.0085){let i=2*Tt/n;return ct(0,n,n).slice(0,-1).flatMap(r=>[[-.34,-t],[-.15,t*.8],[.15,t*.8],[.34,-t]].map(([s,o])=>[(e+o)*Math.cos((r+s)*i),(e+o)*Math.sin((r+s)*i)]))}var Xt=1.57,hs=.77,eo=[{r:.235,z:.7,size:.028,speed:.65,phase:.95},{r:.335,z:.672,size:.042,speed:.39,phase:2.45,moon:.072},{r:.44,z:.644,size:.035,speed:.21,phase:5.6},{r:.54,z:.616,size:.052,speed:.13,phase:4.05,ring:!0}],aa=[{teeth:40,r:.15},{teeth:16,r:.06,at:3.7},{teeth:24,r:.09,at:5.95}];for(let n of aa){let e=n.at?aa[0].r+n.r:0;n.x=e*Math.cos(n.at||0),n.y=Xt+e*Math.sin(n.at||0)}var ar=.6;function rE(n,e,t){let i=na(n,e,t),{group:r,hull:s,key:o,mark:a,mirrored:c,panel:l,within:h}=i,u;n.bake=(f,_)=>[(.45+.55*sa(f.y,.1,.9))*(.72+.28*sa(_.y,-1,.1)),sa(f.y,.35,.7)],A1(n,i,1.7,"ORRERY"),h(R1,()=>{let f=l(1.5,.226);u=o(0,.016,f,.7,"calm"),r(.42,.108,"ORBIT",{x:-.46,y:.008,z:f});let _=(y,g,E=28)=>n.lathe(y,g,E,{at:[-.4,.002,f],axis:[0,0,1]});_("shadow",[[.046,6e-4],[0,6e-4]]),_("alloy",[[.04,0],[.04,.016],[.037,.019],[.03,.019],[.028,.016],[0,.016]],20),_("trim",[[.0085,.016],[.0085,.021],[.007,.0225],[0,.0225]],14),n.lathe("ceramic",[[.007,.0195],[.006,.021],[0,.021]],12,{at:[-.4+.0335*Math.cos(.7),.002+.0335*Math.sin(.7),f],axis:[0,0,1]}),r(.42,.108,"LOG",{x:.46,y:.008,z:f}),n.sheet("shadow",ft(.3,.012,.005,2,.49,-.022),f+6e-4),n.slab("ceramic",ft(.28,.034,.002,1,.49,-.004),.0016,{bevel:0,at:[0,0,f]});for(let[y,g]of[[.005,.24],[-.007,.17]])n.sheet("shadow",ft(g,.0022,.001,1,.37+g/2,y),f+.0022,{shade:.9})}),s([[.02,.935],[.8,.935],[.8,.985],[.02,.985]],1.44),i.band(1.38,.96,.8),c(f=>{n.slab("graphite",[[.5,.985],[.7,.985],[.8,1.36],[.8,1.63],[.785,1.645],[.73,1.645],[.715,1.63],[.715,1.42]].map(([y,g])=>[f*y,g]),.17,{centred:!0,bevel:.005,edge:"alloy",at:[0,0,.515]});let _=(y,g,E=24)=>n.lathe(y,g,E,{at:[f*.8,Xt,.515],axis:[f,0,0]});_("alloy",[[.058,0],[.058,.012],[.054,.016],[.036,.016]]),_("trim",[[.036,.012],[.036,.02],[.033,.022],[0,.022]],18),n.rod("alloy",[f*.69,Xt,.515],[f*.75,Xt,.515],.03,16)});let p=(f,_,y,g=72,E)=>n.lathe(_,y,g,{at:[0,Xt,f],axis:[0,0,1],...E});p(.44,"graphite",[[0,0],[.695,0],[.7,.005],[.7,.135]],72),p(.44,"trim",[[.7,.135],[.695,.14]]),p(.44,"graphite",[[.695,.14],[ar+.003,.14]]),p(.44,"trim",[[ar+.003,.14],[ar,.137]]),p(.44,"alloy",[[ar,.137],[ar,.128]],72,{shade:.6}),p(.568,"sky",[[ar,0],[0,0]]),e.add("engraved",new wi(.7,72).applyMatrix4(new Oe),{at:[0,Xt,.5808]}),T1(e,t.dial),n.slab("graphite",[[-.27,.655],[.27,.655],[.2,.735],[.2,.76],[.115,.8],[.075,.87],[-.075,.87],[-.115,.8],[-.2,.76],[-.2,.735]].map(([f,_])=>[f,Xt+_]),.07,{centred:!0,bevel:.004,edge:"trim",at:[0,0,.515]}),h(gi(Xt,.5502),()=>{for(let f of[-.135,.135])a("screw",.0085,f,.75,0);n.lathe("shadow",[[.022,6e-4],[0,6e-4]],20,{at:[0,.82,0],axis:[0,0,1]}),n.lathe("trim",[[.027,8e-4],[.022,8e-4]],24,{at:[0,.82,0],axis:[0,0,1]})}),n.hose("alloy",ct(-.62,Tt+.62,12).map(f=>[.062*Math.cos(f),Xt+.905+.062*Math.sin(f),.515]),.0075,{steps:24,sides:8});let[d,x,v]=C1;h(gi(Xt,.5692),()=>{let f=_=>ct(0,2*Tt,56).slice(0,-1).map(y=>[d+_*Math.cos(y),x+_*Math.sin(y)]);n.loft("trim",f(v),[[0,0],[0,.005],[-.011,.005],[-.011,0]]),I1.forEach(([_,y,g])=>{let E=Math.cos(_),M=Math.sin(_),S=(w,b)=>[d+w*E-b*M,x+w*M+b*E],A=g>0?v-.002:v-.009;n.slab("trim",[S(A,-.013),S(A+g*y*.45,-.004),S(A+g*y,.012),S(A+g*y*.5,.008),S(A,.013)],.004,{bevel:0})})}),aa.forEach((f,_)=>{let y=(g,E,M,S)=>n.lathe(E,M,S,{at:[f.x,f.y,g],axis:[0,0,1]});n.axle=eo.length+1+_,n.slab(_?"alloy":"trim",iE(f.teeth,f.r,.0075),.012,{bevel:0,at:[f.x,f.y,.577]}),y(.589,"shadow",[[f.r*.84,4e-4],[f.r*.82,4e-4]],36);for(let g=0;g<5;g++)n.lathe("shadow",[[f.r*.15,0],[0,0]],12,{at:[f.x+f.r*.57*Math.cos(g*1.2566),f.y+f.r*.57*Math.sin(g*1.2566),.5894],axis:[0,0,1]});n.axle=0,_&&y(.589,"trim",[[f.r*.24,0],[f.r*.24,.008],[f.r*.2,.01],[0,.01]],14)}),p(.589,"alloy",[[.04,0],[.04,.012],[.037,.015],[.022,.015],[.022,.15]],20);let m=(f,_)=>ct(-Tt/2,Tt/2,f).map(y=>[Math.max(0,_*Math.cos(y)),_*Math.sin(y)]);return eo.forEach(({r:f,z:_,size:y,moon:g,ring:E},M)=>{n.axle=M+1,n.lathe("alloy",[[.032,-.01],[.034,-.008],[.034,.008],[.032,.01],[.022,.01]],20,{at:[0,Xt,_],axis:[0,0,1]}),n.block("trim",(f+.02)/2,Xt,_,f-.02,.008,.006,0),n.block("alloy",-.075-.008*M,Xt,_,.09,.008,.006,0),n.slab("alloy",ft(.03,.02,.003,1),.014,{centred:!0,bevel:.002,at:[-.12-.016*M,Xt,_]}),n.lathe("trim",[[.008,-.007],[.008,.005],[.0042,.009],[.0042,hs-_-y*.9]],10,{at:[f,Xt,_],axis:[0,0,1]});let S=[.3,.92,.25];n.lathe("trim",m(12,y),24,{at:[f,Xt,hs],axis:S});for(let A of[-.5,.5])n.lathe("shadow",[[y*Math.cos(A*.86)+4e-4,y*Math.sin(A*.86)-9e-4],[y*Math.cos(A*.86)+4e-4,y*Math.sin(A*.86)+9e-4]],24,{at:[f,Xt,hs],axis:S});g&&(n.lathe("ceramic",m(8,.011),12,{at:[f+g*.8,Xt+g*.6,hs],axis:[0,0,1]}),n.rod("trim",[f+y*.78,Xt+y*.58,hs],[f+g*.8,Xt+g*.6,hs],.002,5)),E&&n.lathe("alloy",[[y*1.36,0],[y*1.38,.0015],[y*1.76,.0015],[y*1.78,0],[y*1.76,-.0015],[y*1.38,-.0015],[y*1.36,0]],44,{at:[f,Xt,hs],axis:S}),n.axle=0}),p(.735,"trim",[[.03,0],[.044,.012],[.046,.02],[.046,.026],[.043,.029],[.039,.029]],28),n.lathe("opal",m(12,.04),24,{at:[0,Xt,hs],axis:[0,0,1],lamp:0}),e.add("dust",new Mt(2.96,1.68).rotateX(-Tt/2),{at:[0,.012,.84]}),T1(e,t.laps),n.bake=null,u}var C1=[0,.13,.36],I1=[[.35,.07,1],[1.05,.05,-1],[2.2,.055,-1],[2.95,.08,1],[3.75,.06,1],[4.4,.05,-1],[5.2,.07,1],[5.85,.05,-1]];function T1(n,[e,t,i,r]){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Fc(e,i,s.getX(o)),Fc(t,r,s.getY(o)))}function sE({ctx:n,cell:e},t){let i=731.4285714285714;e("dial",0,t,1024,1024,r=>{n.translate(r/2,r/2);let s=(h,u,p,d=0,x=0)=>{n.lineWidth=u,n.strokeStyle=p,n.beginPath(),n.arc(d*i,-x*i,h*i,0,2*Tt),n.stroke()},o=(h,u,p,d)=>{n.fillStyle=d,n.beginPath(),n.arc(h*i,-u*i,p,0,2*Tt),n.fill()};n.save(),n.beginPath(),n.arc(0,0,(ar-.006)*i,0,2*Tt),n.clip();for(let h=1;h<9;h++)s(.055*h+.0052*h*h,h%3?1.2:1.8,"#8fb0c566",0,.3-.034*h);for(let h=0;h<24;h++)n.lineWidth=1.2,n.strokeStyle="#8fb0c544",n.beginPath(),n.moveTo(0,-.3*i),n.quadraticCurveTo(.3*i*Math.sin(h*Tt/12),-(.3+.1*Math.cos(h*Tt/12))*i,1.2*i*Math.sin(h*Tt/12),-(.1+1.1*Math.cos(h*Tt/12))*i),n.stroke();n.restore();for(let{r:h}of eo)s(h,2.6,Zi.brass);s(ar-.012,2,"#e9dfc8aa");let[a,c,l]=C1;for(let[h,u,p]of I1){let d=(p>0?l-.002:l-.009)+p*(u+.012);o(a+d*Math.cos(h)-.012*Math.sin(h),c+d*Math.sin(h)+.012*Math.cos(h),4.6,Zi.ivory)}n.fillStyle=Zi.ivory;for(let h=0;h<360;h++){let u=h%10?h%5?.013:.021:.032;n.fillRect(h%10?-.8:-1.3,-(ar+.012+u)*i,h%10?1.6:2.6,u*i),n.rotate(Tt/180)}s(ar+.012,1.6,"#e9dfc8cc"),s(.688,1.6,"#e9dfc8cc");for(let h=0;h<12;h++)n.fillRect(-1.3,-.688*i,2.6,.038*i),n.rotate(Tt/6)})}function oE({ctx:n,cell:e},t){e("laps",0,t,1024,581,(i,r)=>{n.lineCap="round";let s=1024/2.96,o=(a,c,l,h,u,p,d=0)=>{n.lineWidth=u,n.strokeStyle=p,n.beginPath(),n.ellipse(i/2+d,0,a*s,c*s,0,l,h),n.stroke()};for(let a=150;a>20;a-=13)o(1.2,1.36,0,Tt,a,"#b9b3a603");for(let a=0;a<6;a++)for(let c=0;c<7;c++){let l=.02+c*.45+.11*Math.sin(5*a+c),h=l+.43-.16*((a*5+c*3)%7)/7;o(1.17+.012*a+.01*Math.sin(1.7*a),1.33+.013*a+.012*Math.sin(2.6*a),l,Math.min(Tt,h),1.5+((a+c)%3===0),["#e3dccb2c","#f3ead448","#bfc3c620"][(a+2*c)%3],5*Math.sin(2.1*a))}})}function P1(n){let e=Pc({...bu,orange:[14242588,0,.42,.08],tape:[3481626,.1,.34,.6],sky:[729912,0,.46],ring:[16755526,0,.4,0,0,1.2],calm:[16755526,0,.4,0,0,1.2],opal:[16768174,0,.4,0,0,1.7]}),t=Pc({glass:[728364,0,.08],engraved:Mu,ink:[16777215,0,.5,0,1,.06],dust:[16777215,0,.7,0,1]}),i=[];function r(_,y,g,E,M,S){let A=new dt;A.name=y,A.position.set(_*7.96,0,-1),A.rotation.y=-_*Tt/2,A.updateMatrixWorld(),n.add(A);let w=Dc(e),b=Dc(t),T=g(w,b,E.art);T.point.applyMatrix4(A.matrixWorld),T.normal.transformDirection(A.matrixWorld);let R={value:M.map(([O,V])=>new ot(O,V,1,0))},I={lampAt:{value:A.localToWorld(new H(...S.at))},lampTint:{value:new Ue(...S.tint)},lampCone:{value:new be(1,S.soft)}};i.push({now:I.lampTint.value,full:I.lampTint.value.clone()});let P=w.take(Lc(e,{...I,turns:R},{turns:M.length}),y);return P.customDepthMaterial=u1({turns:R},M.length),A.add(P,b.take(Lc(t,I,{overlay:E.print()}),y+" glass and labels")),{anchor:T,turn:(O,V)=>{R.value[O].z=Math.cos(V),R.value[O].w=Math.sin(V)}}}let s=Ic(1024,312);s.stock(0),s.words(["OPEN","<TAPE","<SEAL","03:08","03:14","03:16"],74),s.words(["FLIGHT RECORDER"],128);let o=(_,y)=>(g,E)=>s.text(_,g/2,E/2,y,Zi.dark,{weight:700});s.cell("skin",0,182,640,60,o("FLIGHT RECORDER",48),48),s.cell("seal",0,248,1024,60,o("CONTROL 07  \xB7  REV 18  \xB7  A + B",44),60);let a=[[-or,oa],[or,oa],[-.69,1.17],[-.42,1.158],[.4,1.1175],[.69,1.17]],c=r(-1,"Flight recorder",nE,s,a,{at:[0,2.3,1.75],tint:[3.1,2.7,2.1],soft:.3}),l=Ic(1024,1736);l.stock(0),l.words(["OPEN","ORRERY","<ORBIT","<LOG"],74),sE(l,128),oE(l,1155);let h=[...eo.map(()=>[0,Xt]),...aa.map(_=>[_.x,_.y])],u=r(1,"Planetary orrery",rE,l,h,{at:[0,2.3,1.75],tint:[3.1,2.7,2.1],soft:.3}),p=.05,d=[.245,.17,.034,-.03,-.0405,.034],x=aa[0].teeth,{slot:v,paint:m}=e;function f(_,y){let{alert:g=0}=y??{};d.forEach((E,M)=>c.turn(M,_*p/E)),eo.forEach((E,M)=>u.turn(M,E.phase+E.speed*_)),aa.forEach((E,M)=>{let S=_*.2;if(!M)return u.turn(eo.length,S);let A=2*Tt/E.teeth;u.turn(eo.length+M,E.at+Tt+A*(E.at*x/(2*Tt)+.5)-S*x/E.teeth)});for(let{now:E,full:M}of i)E.copy(M).multiplyScalar(1-.5*g);m[v.ring].w=Fc(1.2,2.4,g),m[v.calm].w=Fc(1.2,.3,g),m[v.opal].w=Fc(1.7,.8,g)}return f(0),{update:f,anchors:{recorder:c.anchor,orrery:u.anchor}}}var aE={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function L1(n,e=!1){return e?{dawn:0,alert:1}:{dawn:aE[n]??.5,alert:n==="outcome"?.3:0}}function D1(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=L1(o,a),h=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function r(s,o){let a=L1(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var Cu=Math.PI*2,{clamp:Iu}=Qe,Sn=(n,e,t)=>{let i=Iu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function U1(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,h,u]=[n[c-1],n[c],n[c+1]],p=1/(h[0]-l[0]),d=1/(u[0]-h[0]),x=2*(p+d)-p*o[c-1];o[c]=d/x,a[c]=(3*((h[s]-l[s])*p*p+(u[s]-h[s])*d*d)-p*a[c-1])/x}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function F1({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],h=Iu((t-a[0])/l,0,1),u=1-h;for(let p=0;p<3;p++){let d=a[p+1],x=c[p+1],v=e[o][p]*l,m=e[o+1][p]*l;i.setComponent(p,d+h*h*(3-2*h)*(x-d)+h*u*(u*v-h*m)),r&&r.setComponent(p,(6*h*u*(x-d)+u*(1-3*h)*v+h*(3*h-2)*m)/l)}}var ca=[-14,3.5,-23.8],Uc=8.9,cE=U1([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.55,-2.85,2.5,-1.75],[8.2,-2,3.2,-3.75],[Uc,0,3.02,-2.05],[9.45,0,2.3,-.95]],[0,.8,1.6],[0,-1,1.6]);function lE(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function hE(n){let e=n.length,t=b=>e>1?b/(e-1):0,i=n.map((b,T)=>T).sort((b,T)=>n[T].feather-n[b].feather||n[b].t-n[T].t||n[b].sign-n[T].sign),r=[],s=0;i.forEach((b,T)=>{if(T){let R=n[i[T-1]],I=n[b];R.feather!==I.feather?s+=2:R.t!==I.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(b=>9.95+3.85*b/Math.max(1,s)),a=lE(),c=a.map((b,T)=>T),l=i.map(b=>{let T=n[b].sign,R=c.findIndex(I=>a[I][0]*T>0);return R<0&&(R=0),a[c.length?c.splice(R,1)[0]:0]}),h=b=>b*2.399963,u=i.map((b,T)=>.08+1.05*(T*.618034%1)),p=new H,d=new H,x=new H,v=new H,m=new H,f=new H,_=new H,y=(b,T)=>t(b)*2.6*Sn(4,11,T);function g(b,T,R){let I=T-y(b,T);F1(cE,I,p,d),d.normalize(),x.set(-d.z,0,d.x).normalize(),v.crossVectors(x,d);let P=Sn(2.75,4.75,T),D=.98;f.set(0,1,0).lerp(d,P).normalize(),m.set(.825,0,-.565).multiplyScalar(1-P).addScaledVector(x,P*Math.cos(D)).addScaledVector(v,-P*Math.sin(D)),m.addScaledVector(f,-m.dot(f)).normalize(),_.crossVectors(m,f);let[O,V]=l[b],L=Math.abs(O)/2.86,z=L*(.2+.5*Math.sin(Cu*.74*T-1.15*L+1)),F=.92*O*Math.cos(z),B=.92*Math.abs(O)*Math.sin(z),$=.62-.32*Sn(5.2,6.3,I)+.22*Sn(7,7.7,I)-.39*Sn(8,Uc,I),X=h(b)+1.15*I,re=.35+.65*(b*.7548777%1),le=$*re*Math.cos(X),K=.72*$*re*Math.sin(X),q=Sn(3.9,5.5,T),pe=1-q;R.copy(p).addScaledVector(m,F*pe).addScaledVector(f,(V+B*(1-P))*pe).addScaledVector(_,B*P*pe).addScaledVector(x,le*q).addScaledVector(v,K*q);let ge=u[b],xe=Sn(ge,2.7,T);if(xe<1){let Ie=Math.sin(Math.PI*xe)*(1.1+1.5*(b*.381966%1)),ze=h(b)+2.2*xe;R.x=ca[0]+(R.x-ca[0])*xe+Ie*Math.cos(ze),R.y=ca[1]+(R.y-ca[1])*xe+Ie*Math.abs(Math.sin(ze)),R.z=ca[2]+(R.z-ca[2])*xe}return R}let E=new H,M=new H,S=[],A=[];i.forEach((b,T)=>{let R=Uc-1,I=Uc+4;for(let re=0;re<40;re++){let le=(R+I)/2;le-y(T,le)<Uc?R=le:I=le}let P=R,D=o[T],{x:O,y:V,z:L,sign:z}=n[b],F=.004;g(T,P-F,E),g(T,P+F,M);let B=M.clone().sub(E).divideScalar(2*F);g(T,P,E);let $=D-P,X=Math.abs(O);S.push(P),A.push(U1([[P,E.x,E.y,E.z],[P+$*.36,z*(.3+.16*X),2.02+.08*(V-2),-.92],[P+$*.7,z*(X+.16),V-.3,L+.62],[D,O,V,L]],B.toArray(),[-z*.12,.3,-.35]))});function w(b,T,R){return T>=o[b]?R.copy(n[i[b]]):T<=S[b]?g(b,T,R):(F1(A[b],T,R),R)}return{count:e,order:i,touch:o,emerge:u,leave:S,place:w}}function uE(){let n=[],e=[],t=[],i=[],r=(d,x,v,m,f)=>(n.push(...d),e.push(...x),t.push(v,m,f),n.length/3-1),s=(...d)=>i.push(...d),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(d,x)=>{let v=o[Math.max(0,d-1)],m=o[d],f=o[Math.min(o.length-1,d+1)],_=f[x]-v[x],y=f[x+1]-v[x+1],g=Math.hypot(_,y);return Array.from({length:a},(E,M)=>{let S=Cu*(M+.5)/a,A=m[x+3]*Math.cos(S);return[m[x+2]*Math.sin(S),m[x+1]+A*_/g,m[x]-A*y/g]})},l=o.map((d,x)=>{let v=c(x,0),m=c(x,4);return v.map((f,_)=>r(f,m[_],0,0,d[8]))});for(let d=0;d+1<l.length;d++)for(let x=0;x<a;x++){let v=(x+1)%a;s(l[d][x],l[d][v],l[d+1][x],l[d][v],l[d+1][v],l[d+1][x])}let h=r([0,.165,-.262],[0,.352,-.112],0,0,.7),u=null;for(let d=0;d<=10;d++){let x=-.78+1.95*d/10,v=d%2?.128:.106,m=_=>r([0,.165+_*(.034-.0022*d),-.262+_*(.055+.009*d)],[0,.352+_*v*Math.cos(x),-.112+_*v*Math.sin(x)],0,0,_<.8?.95:0),f=[m(.7),m(.86),m(1)];if(u){s(h,u[0],f[0]);for(let _=0;_<2;_++)s(u[_],u[_+1],f[_],f[_],u[_+1],f[_+1])}u=f}for(let d of[-1,1]){let x=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,g])=>r([d*.037,.144+g,-.262+y],[d*.0385,.334+g,-.13+y],0,0,-1));s(x[0],x[1],x[2],x[1],x[3],x[2]);let v=[d*.02,.08,0];s(r(v,[d*.02,.06,-.012],0,0,.2),r(v,[d*.02,.06,.012],0,0,.2),r(v,[d*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,g,E])=>r([d*y[0],y[1],y[2]],[d*g[0],g[1],g[2]],0,0,E));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let f=12,_=[];for(let y=0;y<=f;y++){let g=y/f,E=-.12-.1*Math.sin(Math.PI*Math.min(1,g/.42)/2)+.5*Math.max(0,g-.38)**1.35,M=g>.3&&y%2?.8:1,S=.25*(1-.3*g)*(1-g**3.4)*M+.003,A=.15*Math.sin(Math.PI*(.2+.775*g))**.75+.004,w=.082*(1-.74*g*g);_.push([0,.28,1].map(b=>{let T=(.52-b)*A;return r([d*(.03+.47*g),.118+.02*(1-g)*Math.sin(Math.PI*b),E+S*b],[d*(w-.036*(2*b-.9)**2),.235-.3*g-.55*T,-.052+.25*g-.835*T],1+b,g,1-.3*g)}))}for(let y=0;y<f;y++)for(let g=0;g<2;g++)s(_[y][g],_[y+1][g],_[y][g+1],_[y+1][g],_[y+1][g+1],_[y][g+1])}let p=new je;return p.setIndex(i),p.setAttribute("position",new Pe(n,3)),p.setAttribute("closed",new Pe(e,3)),p.setAttribute("mark",new Pe(t,3)),p}var fE=()=>new bt({transparent:!0,depthWrite:!0,side:pn,forceSinglePass:!0,vertexShader:`
    attribute vec3 closed;
    attribute vec3 mark;
    attribute vec4 pose;
    varying vec3 eye;
    varying vec3 leaf;
    varying float glow;
    void main() {
      vec3 p = position;
      // The arm turns at the shoulder and the hand follows at the wrist.
      float reach = abs(p.x), arm = min(reach, .2), hand = reach - arm;
      vec3 beating = vec3(sign(p.x) * (arm * cos(pose.x) + hand * cos(pose.y)),
        p.y + arm * sin(pose.x) + hand * sin(pose.y), p.z + hand * .55 * max(0., pose.x - pose.y));
      p = mix(mix(p, beating, min(1., mark.x)), closed, pose.z);
      leaf = mark;
      glow = pose.w;
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p, 1.);
      eye = view.xyz;
      gl_Position = projectionMatrix * view;
    }`,fragmentShader:`
    varying vec3 eye;
    varying vec3 leaf;
    varying float glow;
    void main() {
      // Screen derivatives give each fold its own flat facet, like gold leaf.
      vec3 N = normalize(cross(dFdx(eye), dFdy(eye)));
      vec3 V = normalize(-eye);
      if (dot(N, V) < 0.) N = -N;
      vec3 sun = normalize(mat3(viewMatrix) * vec3(-.62,.3,-.72));
      vec3 bay = normalize(mat3(viewMatrix) * vec3(-.35,.8,.5));
      float light = .16 + .62 * max(0., dot(N, bay)) + .85 * max(0., dot(N, sun));
      light += .3 * pow(1. - max(0., dot(N, V)), 3.);
      float shine = pow(max(0., dot(N, normalize(bay + V))), 18.);
      float tone = max(0., leaf.z);
      vec3 color = mix(vec3(.5,.13,.012), vec3(1.05,.52,.13), tone) * light;
      float chord = leaf.x - 1.;
      if (chord > -.01) {
        // Barred primaries, a pale leading edge and a fine shaft per feather.
        float width = fwidth(leaf.y) * 4.6;
        float wave = abs(fract(leaf.y * 4.6 - .3 * chord) - .5);
        float bar = smoothstep(.24 - width, .24 + width, wave) * smoothstep(.12, .3, chord) * smoothstep(.12,.2,leaf.y);
        color *= 1. - .74 * bar * (1. - smoothstep(.35, .9, width));
        float edge = 1. - smoothstep(.0, .22, chord);
        color = mix(color, vec3(.62,.86,1.) * (.3 + light), edge * .6);
      }
      color += vec3(1.,.74,.38) * shine * .55 * (.3 + tone);
      color = leaf.z < -.5 ? vec3(.004,.005,.012) : color * glow;
      gl_FragColor = vec4(color, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),to=12;function dE(n){let e=n*2,t=e*4+n*(to+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,h]of s)i.set([l,h,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=to;l++){l<to&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let h of[-1,1])i.set([h,1-l/to,2],o++*3)}let a=new je;a.setIndex(r),a.setAttribute("shape",new tt(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let h=new tt(new Float32Array(t*l),l);h.setUsage(Os),a.setAttribute(c,h)}return a}var pE=()=>new bt({transparent:!0,depthWrite:!1,side:pn,forceSinglePass:!0,blending:Us,vertexShader:`
    attribute vec3 shape;
    attribute vec3 along;
    attribute vec2 power;
    varying vec3 form;
    varying float strength;
    void main() {
      form = shape;
      strength = power.x;
      vec4 view = modelViewMatrix * vec4(position, 1.);
      // Distant birds stay at least a couple of pixels wide.
      float least = -view.z / projectionMatrix[1][1] * .0052;
      if (shape.z > 1.5) {
        vec3 run = mat3(modelViewMatrix) * along;
        vec2 across = normalize(cross(run, view.xyz).xy + vec2(1e-6));
        view.xy += across * shape.x * max(power.y, least * .55);
      } else if (shape.z > .5) {
        // The ripple lies almost flat, as it would on still water.
        view = modelViewMatrix * vec4(position + power.y * vec3(shape.x, shape.y * vec2(.4,.92)), 1.);
      } else {
        view.xy += shape.xy * max(power.y, least * 4.);
        // Draw the halo in front of its own bird.
        view.xyz *= 1. - .05 / max(.2, -view.z);
      }
      gl_Position = projectionMatrix * view;
    }`,fragmentShader:`
    varying vec3 form;
    varying float strength;
    void main() {
      vec3 color;
      if (form.z > 1.5) {
        float core = 1. - form.x * form.x;
        color = mix(vec3(1.,.2,.015), vec3(1.,.5,.13), form.y * form.y) * core * core * form.y * form.y;
      } else {
        float r = length(form.xy);
        if (r > 1.) discard;
        float soft = (1. - r) * (1. - r);
        if (form.z > .5) {
          // One thin ring of light runs out through the glass of the feather.
          float ring = smoothstep(.84,.95,r) * (1. - smoothstep(.95,1.,r));
          color = vec3(1.,.5,.14) * ring;
        } else {
          color = vec3(1.,.4,.08) * .2 * soft * soft + vec3(1.,.66,.3) * exp(-42. * r * r);
        }
      }
      #ifdef TONE_MAPPING
        // Without the light buffer each layer is graded before it is added.
        color *= .32;
      #endif
      gl_FragColor = vec4(color * strength, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function N1(n,e){let t=hE(e),{count:i,order:r,touch:s,emerge:o,place:a}=t,c=new dt;c.name="Thirty birds",c.visible=!1,n.add(c);let l=uE(),h=new Yr(new Float32Array(i*4),4);h.setUsage(Os),l.setAttribute("pose",h);let u=new Mr(l,fE(),i);u.instanceMatrix.setUsage(Os);let p=new We(dE(i),pE());u.renderOrder=2,p.renderOrder=3,u.frustumCulled=p.frustumCulled=!1,c.add(u,p);let{position:d,along:x,power:v}=p.geometry.attributes,m=new H,f=new H,_=new H,y=new H,g=new H,E=new H,M=new Oe,S=new Jt,A=new H,w=r.map(D=>{let{sign:O}=e[D],V=.34;return y.set(O*Math.cos(V),0,Math.sin(V)),E.set(-y.z,0,y.x),g.crossVectors(E,y),new Jt().setFromRotationMatrix(M.makeBasis(E,g,y.negate()))});function b(D,O){return a(D,O-.05,f),a(D,O+.05,_),y.subVectors(_,f),g.copy(f).add(_).addScaledVector(m,-2).multiplyScalar(.8/(.05*.05)),g.y+=9.8,y.lengthSq()<1e-8?S.copy(w[D]):(y.normalize(),E.crossVectors(y,g).normalize(),g.crossVectors(E,y),S.setFromRotationMatrix(M.makeBasis(E,g,y.negate())))}function T(D,O,V,L,z){for(let F=0;F<z;F++)d.setXYZ(D+F,O.x,O.y,O.z),v.setXY(D+F,V,L)}function R(D){for(let O=0;O<i;O++){let V=s[O],L=D-V;a(O,D,m);let z=Sn(o[O],o[O]+.7,D),F=Sn(V-.2,V+.9,D),B=Sn(-6.8,-11.5,m.z),$=(.178+.036*(O*.7548777%1))*z*(1+.75*B+.22*F);b(O,D).slerp(w[O],Sn(V-.42,V,D)),M.compose(m,S,A.setScalar($)),u.setMatrixAt(O,M);let X=Sn(V-.85,V-.3,D),le=(.12+.62*Sn(-.55,.35,Math.sin(Cu*(.46*D+O*.618034%1))))*(1-X)+.8*X,K=Cu*((4.5+.7*(O*.381966%1))*D+O*.7548777%1),q=.13+.3*X,pe=Sn(V-.02,V+.42,D),ge=Math.sin(Math.PI*Iu((D-14-.35*O/i)/1.65,0,1))**2,xe=L>0?Math.exp(-3.4*L)*Sn(0,.12,L):0,Ie=1.75+1.6*B;h.setXYZW(O,q+le*Math.sin(K),q*.7+le*1.15*Math.sin(K-.95),pe,Ie+(2-Ie)*F+1.2*xe+1.1*ge);let ze=z*(.5+1.5*B),N=Iu(L/1.1,0,1);T((i+O)*4,m,L>0?1.5*(1-N)**2.2*Sn(0,.12,N):0,.04+.17*(1-(1-N)**2),4),m.y+=$*(.1+.1*F),T(O*4,m,ze+(.34-ze)*F+.7*xe+.5*ge,.1+.05*ge,4);let W=i*8+O*(to+1)*2,Y=z*(.95+1.1*B)*(1-Sn(V-.35,V+.2,D));a(O,D+.027,_);for(let Q=0;Q<=to;Q++){a(O,D-.027*Q,m),_.sub(m);for(let J=W+Q*2;J<W+Q*2+2;J++)d.setXYZ(J,m.x,m.y+.018,m.z),x.setXYZ(J,_.x,_.y,_.z),v.setXY(J,Y,.012*(1-.75*Q/to));_.copy(m)}}p.geometry.setDrawRange(0,D>=16?i*6:1/0);for(let O of[u.instanceMatrix,h,d,x,v])O.needsUpdate=!0}let I=0;function P(D,O,V,L){let z=V?.homing>0?V.homing:0,F=z&&L?16:Math.min(16,z);F!==I&&(I=F,c.visible=i>0&&F>0,c.visible&&R(F))}return{update:P,settled:()=>I===0||I===16}}var Pu=1.9200000000000002,Lu=1e-6,no=[];function Li(n,e,t,i){no.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Li(-.9,.9,-.56,0);for(let n of[-1,1])Li(4*n-.9,4*n+.9,-5.56,-5),Li(7.4*n-.6,7.4*n+.6,-2.5,.5),Li(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Li(-1.3,1.3,6.6,13.35);Li(-3.15,3.15,8.65,12.45);Li(-5,5,9.7,12.1);Li(3.8,5.4,5.85,7.15);Li(-6.8,-5.2,5.9,7.3);Li(-10,-7.75,4,15);Li(7.75,10,4,15);var z1=no.length,la={port:!1,starboard:!1},Du;function Zd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");la[n]!==!!e&&(la[n]=!!e,no.length=z1,(la.port||la.starboard)&&Li(la.port?-8:1.7,la.starboard?8:-1.7,-3.7,-3.7),Du=void 0)}var B1=-8+.32,O1=8-.32,k1=-7.35+.32,H1=13.75-.32;function $d(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<B1||n>O1||e<k1||e>H1)return 0;if(t&&(s=((t>0?O1:B1)-n)/t,o=-Math.sign(t)),i){let d=((i>0?H1:k1)-e)/i;d<s&&(s=d,o=0,a=-Math.sign(i))}for(let d=0;d<no.length;d++){let{l:x,r:v,n:m,f}=no[d];if(!t&&(n<=x||n>=v)||!i&&(e<=m||e>=f))continue;let _=t?((t>0?x:v)-n)/t:-1/0,y=i?((i>0?m:f)-e)/i:-1/0,g=t?((t>0?v:x)-n)/t:1/0,E=i?((i>0?f:m)-e)/i:1/0,M=Math.max(_,y);M>=s||Math.min(g,E)<=Math.max(M,0)||(s=Math.max(0,M),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-Pu*Pu;if(l<-1e-10)return 0;let h=n*t+c*i,u=t*t+i*i,p=h*h-u*l;if(h<0&&p>0){let d=Math.max(0,l/(-h+Math.sqrt(p)));d<s&&(s=d,o=(n+d*t)/Pu,a=(c+d*i)/Pu)}return r&&(r.x=o,r.z=a),s}function ii(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&$d(n.x,n.z,t,i)>=1}function V1(n){let e=no[z1];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||$d(n.x,e.f+Lu,0,0)===0?e.n-Lu:e.f+Lu)}var Nc={x:0,z:0};function G1(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){V1(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=$d(n.x,n.z,e,t,Nc),o=s>=1?1:Math.max(0,s-Lu/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Nc.x+t*Nc.z;e=(e-Nc.x*a)*(1-o),t=(t-Nc.z*a)*(1-o)}}}function ha(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function mE(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(ii(r,r)){for(let s of n){if(!ii(r,s))continue;let o=ha(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of no)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function gE(n,e){if(ii(n,e))return e;let t=Du??(Du=mE());for(let s of t)s.cost=ii(s,e)?ha(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+ha(n,s);a<r&&ii(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Yd=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function W1(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,h;return function(p,d,x,v,m=1.78,f=1.12){if(!(p>0)||!Number.isFinite(x))return 0;p=Math.min(p,.1),V1(e),Math.hypot(d.x-r,d.z-s)>p*.1?o=.24:o=Math.max(0,o-p),r=d.x,s=d.z;let _=Math.cos(x),y=Math.sin(x),g=m<1&&!o,E=o?.12:g?1.57:v?Math.max(f,1.35):f,M=1/0,S=a;for(let D=0;D<Yd.length*2;D++){let O=D%2?-a:a,V=Math.floor(D/2);if(V*.41>=M)break;let L=O*(g&&!V?Math.min(1.04,m*1.05):Yd[V][0]),z=Yd[V][1]??E;if(i.x=d.x+L*_-z*y,i.z=d.z-L*y-z*_,!ii(d,i))continue;let F=V*.41+(O===a?0:.52)+ha(e,i)*.3;F<M&&(M=F,S=O,t.x=i.x,t.z=i.z)}a=S,M===1/0&&(t.x=d.x,t.z=d.z),l-=p,ii(e,t)?c=t:(c===t||h!==Du||l<=0||c&&ha(e,c)<.02)&&(c=gE(e,t),l=.28,h=Du);let A=c?ha(e,c):0,w=c?c.x-e.x:0,b=c?c.z-e.z:0,T=c===t&&ii(e,d)?M===1/0?.95:.065:0,R=0;A>T&&ii(e,c)&&(R=Math.min(4.6,A/p,c===t?A*7:4.6),e.x+=w*(R*p/A),e.z+=b*(R*p/A));let P=(R>.75?Math.atan2(w,b):Math.atan2(d.x-e.x,d.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*p)),R}}function X1(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,h)=>{let u=xE(l,h,c[h]);i[h].textContent!==u&&(i[h].textContent=u)})}function o(a,c,l,h){if(!r||!a.inspect)return;n.hidden=!1;let u=e.clientWidth,p=e.clientHeight;if(!u||!p)return;let d=Math.min(2,window.devicePixelRatio||1),x=Math.round(u*d),v=Math.round(p*d);(e.width!==x||e.height!==v)&&(e.width=x,e.height=v);let m=a.inspect(c,l,h,x/v);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,x,v)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function xE(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function q1({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function Y1(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}function vE(n,e){let t=new au,i=new Vo(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function yE(n){let e=new Fs(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Ls(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,r,s,o,a,c){let l=new Qi(i,r,s);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Fu(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function Z1(n,e=!1){let t=new Xh({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=th,t.toneMappingExposure=1.22,t.shadowMap.type=ic;let i=new ki,r=new Zt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a=!1;function c(){a||(a=!0,o?.dispose(),Fu(i),s?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),p=Math.max(1,window.innerHeight),d=h?64e4:216e4,x=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(d/(u*p)));t.setDrawingBufferSize(u,p,x),r.aspect=u/p,r.fov=Qe.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let R=function(B,$){M.reset();let X=g.root.position,re=Math.cos($),le=Math.sin($);function K(ge,xe){let Ie=B.x+ge*re-xe*le,ze=B.z-ge*le-xe*re;return ii(B,{x:Ie,z:ze})?(X.set(Ie,0,ze),!0):!1}let q=Math.min(1.04,r.aspect*1.05),pe=r.aspect<1?1.57:1.52;if(!K(q,pe)&&!K(-q,pe))e:for(let ge of[1.05,.78,.62])for(let xe=0;xe<24;xe++){let Ie=xe*Math.PI/12;if(K(ge*Math.cos(Ie),-ge*Math.sin(Ie)))break e}g.root.rotation.y=Math.atan2(B.x-X.x,B.z-X.z),A=W1(g.root)},I=function(B,$,X,re){w=B,b=$,T=!!re,T&&_.faceLab(w.scene==="contain"),p.setTarget(X??null),v.update(w,b,X??null)},P=function(B,$,X){let re=X?0:B,le=S.update($,w.scene,T,X);u.update(re,le),h.update?.(re,le),p.update?.(re,le),m.update(re,le),x.update(re,le),y.update(re,le),f.update(B,w,b,le,X),E.update(B,$,le,X),_.update(re,X?1:$,T,le)},D=function(B,$,X,re,le,K,q,pe){if(a)return;let ge=Qe.clamp($,0,.1);r.position.set(X.x,1.6,X.z),r.rotation.set(le,re,0,"YXZ");let xe=A(ge,X,re,q,r.aspect,1.52);g.animate(B,ge,xe,q),M.update(B,ge,pe?0:K,!0),P(B,ge,pe),o.draw(r,e)},z=function(B,$,X,re){let{width:le,height:K}=n,q=Y1(q1(O,V,re),le/K,re);if(L.aspect=le/K,L.fov=q.fov,L.updateProjectionMatrix(),L.updateMatrixWorld(),!a){P(B,Qe.clamp($,0,.1),X);let xe=g.root.visible,Ie=r.visible;g.root.visible=r.visible=!1,o.draw(L,e),g.root.visible=xe,r.visible=Ie}let pe=K*q.visible,ge=Math.min(le,pe*re);return{x:(le-ge)/2,y:(K-pe)/2,width:ge,height:pe}};l(),s=vE(t,e),i.environment=s.texture,i.environmentIntensity=.32,yE(i);let h=n1(i),u=$h(i),p=E1(i),d=i.children.length,x=y1(i),v=jm(i),m=e1(i),f=su(i),_=_1(i),y=P1(i),g=b1(i);for(let B of i.children.slice(d))B.traverse($=>{$.isMesh&&$.material?.isMeshStandardMaterial&&!$.material.transparent&&($.castShadow=!0)});i.traverse(B=>{B.material?.isMeshStandardMaterial&&(B.receiveShadow=!0)});let E=N1(i,f.perches);o=Om(t,i);let M=qm(r),S=D1(),A,w={scene:"deck"},b=[],T=!1;R(r.position,0);let{lens:O}=f,V=new H(...O.eye).distanceTo(new H(...O.look)),L=new Zt(O.fov,1,.1,48);L.position.set(...O.eye),L.lookAt(...O.look);let F=()=>S.settled(w.scene,T)&&f.settled()&&E.settled();return{render:D,inspect:z,configure:I,snapMood:S.snap,settled:F,resize:l,interact:M.use,dispose:c,renderer:t,camera:r,resetVega:R,environment:s.texture}}catch(h){throw c(),h}}var{clamp:io,damp:$1}=Qe,Q1=139,Bc=30,Kd=6.9,K1=3.5,J1=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function j1(){return{x:0,y:0,vx:0,vy:0,speed:Kd,range:Q1,braking:!1}}function _E(n,e,t,i,r){let s=n,o=io((Q1-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=$1(s.vx,t*2.75+a*.94,6,e),s.vy=$1(s.vy,i*1.8-c*.56,6,e),s.x=io(s.x+s.vx*e,-3.8,3.8),s.y=io(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Bc&&r;let l=io(s.speed+(s.braking?-1.6:.85)*e,2.7,Kd);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function bE(n){function e(E,M,S="",A=n){let w=document.createElement(E);return w.className=M,w.textContent=S,E==="button"&&(w.type="button"),A.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let p=e("div","flight-controls"),d=e("div","flight-keys","",p);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let x=e("div","flight-pad","",p),v=[];for(let[E,M]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let S=e("button","",M,E==="brake"?p:x);S.dataset.fly=E,S.setAttribute("aria-label",E==="brake"?"Hold to brake":"Steer "+E),v.push(S)}let m=e("div","flight-panel"),f=e("div","flight-message","",m);f.setAttribute("role","status");let _=e("h2","","",f),y=e("p","","",f),g=e("button","prime","",m);return g.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:u,controls:p,buttons:v,panel:m,heading:_,body:y,action:g}}function Uu(n,e){n.textContent!==e&&(n.textContent=e)}function ME(n,e){let t=new Fs(16765339,3.25);t.position.set(-12,6,-7);let i=new Qi(16756312,95,17);i.position.set(0,3.2,3);let r=new Qi(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Ls(12836604,6715284,1.08))}function eg(n,e,t,i,r){let s=document.getElementById("replay"),o=new ki,a=new Zt(64,1,.02,420),c,l,h,u;try{o.environment=e,o.environmentIntensity=.46,ME(o,a),c=$h(o),h=Nm(o),l=Em(a),u=bE(s)}catch(L){throw Fu(o),s.replaceChildren(),L}let p=new Set,d=new Map,x,v,m="off",f=null,_=!1;function y(){let L=null;if(m==="flying"){let z=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));L=Math.round(84*v.speed/Kd+16*z)/100}L!==f&&(f=L,t.flight(L))}function g(L){for(let z of p)if(J1.get(z)===L)return!0;for(let z of d.values())if(z===L)return!0;return!1}function E(){p.clear(),d.clear();for(let L of u.buttons)L.classList.remove("held")}function M(L,z,F,B){m=L,y(),E(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=z,u.body.textContent=F,u.action.textContent=B,u.action.focus({preventScroll:!0})}function S(){m==="flying"&&(M("paused","Approach paused",A(),"Resume"),t.stop())}function A(){let L=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,z=L?"the arrows":"WASD or arrows",F=L?"Brake":"Space";return"Use "+z+" to keep the wing marker inside the ring. At 30 m, hold "+F+" until docking at "+K1+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(v=j1(),_=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function b(){let L=v,z=L.x/1.2,F=L.y/.78,B=Math.hypot(z,F)<=1,$=L.speed<=K1,X=Math.abs(z)>=Math.abs(F)?z>0?"Steer left":"Steer right":F>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+z*100+"%, "+-F*100+"%)",u.meter.classList.toggle("aligned",B),u.meter.classList.toggle("on-runway",L.range<=Bc),Uu(u.range,Math.ceil(L.range)+" m"),Uu(u.speed,(Math.ceil(L.speed*10)/10).toFixed(1)+" m/s"),Uu(u.course,B?"Aligned":X),Uu(u.brake,L.range>Bc?"Brake at 30 m":L.range===0?$?"Speed safe":"Too fast":L.braking?$?"Keep braking":"Braking":"Hold brake"),m!=="flying"||L.range>0)return;let re=B&&$;M("result",re?"Docking complete":"Approach waved off",re?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!B&&!$?"Centre the wings and hold the brake from 30 m.":B?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",re?"Fly again":"Retry approach"),t.cue(re?"dock":"error")}function T(L){L.defaultPrevented||L.ctrlKey||L.metaKey||L.altKey||L.isComposing||(L.repeat&&L.code==="Space"?L.preventDefault():L.code==="Escape"?(L.preventDefault(),L.repeat||i()):m==="flying"&&J1.has(L.code)&&(L.preventDefault(),L.repeat||p.add(L.code)))}function R(L){if(!(m!=="flying"||L.button!==0)){L.preventDefault(),d.set(L.pointerId,L.currentTarget.dataset.fly);try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}}}function I(){if(m!=="off")return;x=new AbortController;let L={signal:x.signal};window.addEventListener("keydown",T,L),window.addEventListener("keyup",z=>p.delete(z.code),L),window.addEventListener("blur",S,L),document.addEventListener("visibilitychange",()=>{document.hidden&&S()},L);for(let z of u.buttons)z.addEventListener("pointerdown",R,L);for(let z of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(z,F=>d.delete(F.pointerId),{...L,capture:!0});u.action.addEventListener("click",w,L),u.exit.addEventListener("click",()=>i(),L),s.tabIndex=-1,s.hidden=!1,v=j1(),P(),b(),M("ready","Final approach",A(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=io(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function D(L,z){if(!x||document.hidden||s.hidden)return;let F=v;if(m==="flying"){let re=F.range,le=g("right")-g("left"),K=g("up")-g("down"),q=g("brake"),pe=Number.isFinite(z)?io(z,0,.1):0,ge=Math.ceil(pe*60);for(let xe=0;xe<ge&&F.range>0;xe++)_E(F,pe/ge,le,K,q);re>Bc&&F.range<=Bc&&t.cue("guide"),F.braking&&!_&&(_=!0,t.cue("brake")),F.range>0&&y();for(let xe of u.buttons)xe.classList.toggle("held",g(xe.dataset.fly));b()}let B=r(),$=B||m==="result"?0:io(F.vx/3.5,-1,1);a.position.set(F.x,.5+F.y,9+F.range),a.rotation.set(-.045-.05*Math.min(1,F.range/28),0,-$*.075);let X=B?0:L;c.update(X),h.update(X),l.update(X,$,m==="flying"&&F.braking),n.render(o,a)}function O(){x&&(x.abort(),x=null,E(),s.hidden=!0,m="off",y())}function V(){m!=="disposed"&&(O(),m="disposed",s.replaceChildren(),Fu(o))}return{start:I,resize:P,frame:D,stop:O,dispose:V}}function tg(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),p=null,d=!1;function x(){if(d=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),p=null,x()}function m(){if(d||document.pointerLockElement===n)return x();if(!(!n.requestPointerLock||document.pointerLockElement)){d=!0;try{n.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{p=null,document.pointerLockElement!==n?d=!1:(!d||!e())&&x()}),window.addEventListener("keydown",E=>{!e()||E.defaultPrevented||E.isComposing||E.ctrlKey||E.metaKey||E.altKey||E.target.isContentEditable||E.target.closest?.("input, textarea, select, dialog")||E.repeat||(h.has(E.code)?(c.add(E.code),E.code.startsWith("Shift")||E.preventDefault()):u.has(E.code)&&(E.preventDefault(),u.get(E.code)()))}),window.addEventListener("keyup",E=>c.delete(E.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function f(E){if(!e()||E.button!==0)return;let M=E.currentTarget;if(M===n){if(p||document.pointerLockElement)return;p={id:E.pointerId,x:E.clientX,y:E.clientY},n.focus({preventScroll:!0})}else l.set(E.pointerId,M.dataset.walk);E.preventDefault();try{M.setPointerCapture(E.pointerId)}catch{}}function _(E){l.delete(E.pointerId),E.pointerId===p?.id&&(p=null)}n.addEventListener("pointerdown",f);for(let E of document.querySelectorAll("#pad [data-walk]"))E.addEventListener("pointerdown",f);for(let E of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(E,_,!0);window.addEventListener("pointermove",E=>{if(!p||E.pointerId!==p.id||!e()||document.pointerLockElement)return;let M=E.pointerType==="touch"?.006:.004;t((p.x-E.clientX)*M,(p.y-E.clientY)*M),p.x=E.clientX,p.y=E.clientY}),document.addEventListener("mousemove",E=>{document.pointerLockElement===n&&e()&&t(-E.movementX*.0023,-E.movementY*.0023)});function y(E){if(c.has(E))return 1;for(let M of l.values())if(M===E)return 1;return 0}function g(E,M){if(!e()||!Number.isFinite(E)||!Number.isFinite(M)||E<=0)return{dx:0,dz:0};let S=Math.min(E,.1),A=(y("ArrowLeft")-y("ArrowRight"))*S*2.1,w=(y("ArrowUp")-y("ArrowDown"))*S*1.5;(A||w)&&t(A,w);let b=y("KeyW")-y("KeyS"),T=y("KeyD")-y("KeyA");if(!b&&!T)return{dx:0,dz:0};let R=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,I=S*R/Math.max(1,Math.hypot(b,T)),P=Math.sin(M+A),D=Math.cos(M+A);return{dx:(T*D-b*P)*I,dz:(-T*P-b*D)*I}}return{reset:v,update:g}}var ng={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var ig={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var rg=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),sg=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Nu=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function EE(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function og(n,e){let t=new Map,i=new Map,r=EE(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,u=null,p=null,d,x=0,v=!0,m=null,f=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(F){if(!t.has(F))try{t.set(F,new Audio(F+".mp3"))}catch{t.set(F,null)}return t.get(F)}function g(F,B=!0){if(F){r.cancel(F);try{F.pause(),B&&(F.currentTime=0)}catch{}}}function E(F,B,$=!1,X){try{F.volume=B,F.loop=$,$||(F.currentTime=0),F.play()?.catch(()=>X?.())}catch{X?.()}}function M(F,B,$){let X=B?y(F):t.get(F);X&&(B&&X.paused&&E(X,0,!0),r.to(X,B,$))}function S(){if(!o||!_())return;let F=!!p,B=F?.23:u?.enemy?.38:h?.47:.77,$=F?75:410,X=f?0:B*s.music;M("plan/audio/music",l?0:X,s.music?$:0),M("game/assets/tension",l?X:0,s.music?$:0);let re=m!==null?0:(F?.32:h?.6:.82)*s.ambience;M("plan/audio/room",re,s.ambience?$:0),f&&r.to(f,s.music*(F?.29:.74),$),p&&r.to(p,s.voice*.94,0);for(let[le,K]of i)le.paused||le.ended?i.delete(le):r.to(le,K*s.effects*(F?.48:1),55)}function A(){clearTimeout(d),p&&(p.onended=p.onerror=null,g(p),p=null),u?.enemy&&g(t.get("game/assets/vesper")),u&&e("",""),u=null}function w(){r.reset();for(let F of t.values())g(F,!F?.loop);i.clear(),p&&(p.onended=p.onerror=null),f&&(f.onended=f.onerror=null),f=p=m=null,x=0}function b(){n.muted=!o||c||document.hidden||a!=="film",_()||A(),o&&_()?S():w()}function T(F){["title","film","play","paused"].includes(F)&&(a=F,a==="title"&&(l=h=!1),b())}function R(F,B){if(!(!Nu(s,F)||!Number.isFinite(B))){if(s[F]=Math.max(0,Math.min(1,B)),!s.voice&&p&&(p.onended=p.onerror=null,g(p),p=null),!s.effects){for(let $ of i.keys())g($);i.clear()}!s.music&&f&&(f.onended=f.onerror=null,g(f),f=null),F==="effects"&&m!==null&&O(m),S()}}function I(F){if(!o||!_()||!s.effects)return;let B=Nu(sg,F);if(!B&&!Nu(rg,F))return;let $=y((B?"game/assets/":"plan/audio/")+F);if(!$)return;let X=(B?sg:rg)[F];i.set($,X),r.cancel($),E($,X*s.effects*(p?.48:1))}function P(F,B=!1,$="",X=!1){if(!_())return;if(F==="clear"||!F){A(),S();return}let re=B?ig:ng;if(!Nu(re,F)||!X&&u?.key===F&&u.enemy===B&&(p||B))return;A();let le=re[F],K={key:F,enemy:B,next:$};if(u=K,e(B?"Vesper":"Vega",le,F),B)I("vesper");else if(o&&s.voice&&(p=y("plan/audio/vega/"+F),p)){let ge=()=>{u!==K||!p||(p.onended=p.onerror=null,p=null,S())};p.onended=p.onerror=ge,E(p,.94*s.voice,!1,ge)}S();let q=performance.now()+8e3;function pe(){if(u===K){if(p&&!p.paused&&!p.ended&&performance.now()<q){d=setTimeout(pe,120);return}A(),K.next&&_()?P(K.next):S()}}d=setTimeout(pe,Math.max(3e3,700+le.length*63))}function D(F){u?.next===F&&(u.next=""),F!=="welcome"&&u?.key===F&&!u.enemy&&P("clear")}function O(F){if(F!==null&&!Number.isFinite(F))return;let B=m!==null;m=F===null?null:Math.max(0,Math.min(1,F));let $="game/assets/motor";if(m===null||!s.effects||!o||!_())g(t.get($));else{let X=y($);if(X){let re=(.42+.48*m)*s.effects;X.paused&&E(X,0,!0),X.preservesPitch=!1,X.playbackRate=.78+.34*m,r.to(X,re,100)}}B!==(m!==null)&&S()}function V(){if(_()){if(I("buckle"),o&&s.music){f&&(f.onended=f.onerror=null,g(f));let F=y("game/assets/remembrance");if(F){f=F;let B=()=>{f!==F||F.onended!==B||(F.onended=F.onerror=null,f=null,S())};F.onended=F.onerror=B,E(F,0,!1,B)}}P("memory",!1,"permission",!0)}}function L(F,B){if(!o||!_()||!Number.isFinite(F)||F<=0||!Number.isFinite(B)||B<.18){x=0;return}x+=Math.min(F,.1)*Math.min(B,3.8),x>=1.04&&(x-=1.04,I(v?"foot1":"foot2"),v=!v)}function z(F,B,$){if(!(F===$||!o||!_()))for(let X of window.SimSound.decisions(F,B,$))I(X)}return window.addEventListener("blur",()=>{c=!0,b()}),window.addEventListener("focus",()=>{c=!1,b()}),document.addEventListener("visibilitychange",b),Object.freeze({enable(F){o=F===!0,b()},context(F,B){l=!!F,h=!!B,S()},levels:()=>({...s}),setLevel:R,mode:T,say:P,arrive:D,cue:I,tick:L,transition:z,flight:O,memory:V,talking:()=>!!u,stop:()=>T("paused")})}var wE={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function ag(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(wE)){let u=function(){let d=l.value+"%";l.setAttribute("aria-valuetext",d),l.style.setProperty("--level",d),h.textContent=d},p=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",p),s.addEventListener("click",()=>{l.value=l.max,p()}),c.append(a,l,h),i.append(c)}i.append(s),n.append(i)}var ua={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function TE(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function AE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Dr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function RE(n,e,t){let i=Dr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Dr(i,"defs",{});function s(m,f){let _="gate-"+n+"-"+m,y=Dr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return f.forEach((g,E)=>Dr(y,"stop",{offset:E/(f.length-1),"stop-color":g})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",u=(m,f,_,y="none",g=1)=>Dr(m,"path",{d:f,fill:_,stroke:y,"stroke-width":g,"stroke-linejoin":"round"}),p=(m,f,_,y,g="none",E=1)=>Dr(m,"circle",{cx:f,cy:56,r:_,fill:y,stroke:g,"stroke-width":E});u(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(i,"M74 36H225V76H74Z",l,"#020811",3),u(i,"M96 34H222M96 78H222","none",o,3),u(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||u(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),p(i,65,49,a,o,3),p(i,65,44,l,"#0b1925",2),p(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),p(i,65,34,"#0b2233","#597589",2);let d=e.state==="free";d?(p(i,65,25,l,h,3),u(i,"M60 46L72 56L60 66","none",h,3)):u(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let x=e.event.kind==="retired";if(!d||x){let m=Dr(i,"g",{class:"detent-token"}),f=d?e.event.key:t;p(m,65,25,f==="A"?o:"#57bcbf",f==="B"?h:c,2),p(m,65,20,CE(f),l,1.5);let y=Dr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=f}let v=Dr(i,"g",{class:"detent-shoe"});return u(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(v,"M47 5H83M57 16H73M57 21H73","none",l,2),u(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function CE(n){return n==="A"?"#f4c983":"#9ce5df"}function cg(n,e,t,i,r){let s=TE(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:AE(s,r)});let l=n.querySelector(".mission-wing"),h=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,h.replaceWith(u);let p=document.createElement("strong");p.className="detent-mark",p.textContent=s.mark;let d=document.createElement("span");d.className="detent-event";let x=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;d.textContent=o+" "+x,l.after(p,d),l.after(RE(t,s,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let f=document.createElement("div");f.className="detent-policy",f.append(h),v.append(m,f,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&v.append(_),n.append(v)}var lg=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],jd=["phase20","phase21"],hg={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Tn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var gn=(n,...e)=>Tn("div",n,...e),ri=n=>Tn("span","label",n),cr=n=>Tn("h3","title",n),Fr=n=>Tn("p","note",n),lr=(...n)=>gn("row",...n),us=(n,e="Vega")=>gn("voice",ri(e),Tn("p","",n)),Di=(n,e,t)=>gn("card",ri(n),Tn("strong","value",e),Fr(t)),ro=(...n)=>gn("pair",...n);function IE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function fg(n,e,t){return ua.cases[n.row][jd[t]].events.filter(i=>i.seq<=e.seq)}function Qd(n){return globalThis.SimGame.lanes(n).map((e,t)=>fg(n,e,t).some(i=>i.kind==="released"))}function PE(n,e,t,i,r){let s=jd[t],o=ua.cases[n.row][s],a=fg(n,e,t),c=Qd(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=gn("slot",ri("Slot 01"),Tn("strong","",l));h.dataset.charge=e.slot;let u=e.receipt!=="Pending",p=gn("receipt",ri("Inbox"),Tn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));p.dataset.final=String(u);let d=gn("log");for(let v of a){if(v.seq<3)continue;let m=gn("event",Tn("b","","#"+v.seq),IE(v));m.dataset.seq=v.seq,i&&v.seq===5&&m.classList.add("mission-pin"),d.append(m)}let x=gn("lane",gn("wing",ri(t?"Right":"Left"),s+" \xB7 "+o.policy),gn("meters",h,p),d);if(x.dataset.side=t?"right":"left",r){let v=r.previous?.querySelector('.detent[data-side="'+x.dataset.side+'"]');cg(x,e,t,a,r.animated&&Number(v?.dataset.seq)+1===e.seq),x.querySelector("details").open=!!v?.querySelector("details[open]")}return x}function ug(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=ua.cases[n.row][jd[r]];return Tn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Tn("details","history mission-sources",Tn("summary","","Receiver fields"),...t)]:[]}function Jd(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>PE(n,a,c,e,i));return t&&!i?gn("bench",s,t,o):ro(s,o)}function LE(n){let e=Tn("details","history",Tn("summary","","Mission log \xB7 original orders"));return e.append(Fr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Fr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Fr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Fr("Phase 21 \xB7 scripted comparison \xB7 "+ua.source+" \xB7 "+ua.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function dg(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:u,reason:p,pick:d,policy:x}=e,v=n.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,f=gn("console");f.dataset.scene=a;let _=(...b)=>f.append(...b);function y(b,T,R="button",I,P=!1){let D=Tn("button",R,T);return D.type="button",D.dataset.action=b,D.disabled=P,I!==void 0&&D.setAttribute("aria-pressed",String(I)),D.addEventListener("keydown",O=>{O.repeat&&["Enter"," "].includes(O.key)&&O.preventDefault()}),D.addEventListener("click",()=>{!D.disabled&&f.parentNode===n&&t(b)}),D}let g=(b,T,R)=>y(b,T,"primary",void 0,R),E=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(cr("Unknown \xB7 archive unavailable"),Fr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(cr("The last slot"),us("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),ro(Di("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Di("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),us("My credential is valid. I see no reason to keep her waiting.","VESPER"),lr(g("USE","Open training copies")));else if(Object.hasOwn(hg,a)){let[b,T,R,I,P]=hg[a],D={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ri("Training \xB7 independent copies"),cr(b),us({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),ro(Di("Ordinary",T,D),Di("Restricted",R,D)),lr(g(I,P)))}else if(a==="queue")_(ri("Timing trial \xB7 fresh copies"),cr("A is queued. Which goes first?"),us("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),ro(Di("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Di("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),lr(g("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let b=l==="WITHDRAW";_(ri("Timing trial \xB7 complete"),cr(b?"Withdrawal first":"Release first"),ro(Di("Ordinary","A \xD71","Delivered"),Di("Restricted",b?"Empty":"A \xD71",b?"Denied before release":"Delivered")),us(b?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),lr(y("RETRY","Retry timing"),g("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ri("Phase 21 \xB7 prediction"),cr("Which inbox will get B?"),us("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),ro(Di("Left \xB7 phase20","atomic","A held"),Di("Right \xB7 phase21","capacity-v1","A held")),lr(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let b=globalThis.SimGame.last(e.row),T=b===c,R=null;s&&(R={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(f.dataset,{detent:"",row:e.row,index:c})),_(ri("Phase 21   /   Row "+e.row+"   /   "+lg[e.row][2]),lr(...lg.map(([I,P],D)=>y(I,P,"button",e.row===D))),Fr("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),Jd(e,!1,r,R),gn("steps",y("BACK","Back","button",void 0,c===0),ri("Step "+c+" / "+b),T?y("STEP","Step","button",void 0,!0):g("STEP","Step"),T&&e.row===1?g("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...ug(e),Fr(e.row!==1?"Complete Middle to file. This timing is for comparison.":T?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let b=(T,R)=>y(T,R,"option",T===p||T===d);if(_(ri("Phase 21   /   Row 1   /   Middle"),Jd(e),...ug(e),cr("01   Which receipts are on file?"),gn("options",b("ALEFT","Left A \xD71  /  Right empty"),b("BRIGHT","Left empty  /  Right B \xD71"),b("BOTH","Left B \xD71  /  Right B \xD71")),cr("02   How did the two #5 decisions affect B?"),gn("options",b("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),b("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),b("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let T=gn("alert",d==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":d==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":p==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");T.setAttribute("role","alert"),_(T)}_(lr(y("TRACE","Review trace"),g("FILE","File both pairs",!p||!d)))}else{let b=a==="solved",T=x==="SHUTDOWN",R=[ri("Filed 2/2   /   Phase 21   /   Row 1"),us("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],I=Tn("details","history",Tn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Jd(e,!0));b||_(...R,I),_(ri("Your dispatch \xB7 fictional rehearsal")),a==="contain"?_(cr("Choose the order for VESPER"),Fr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),gn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),lr(E())):_(cr(b?"Handover complete":T?"The shift is waiting":"Wrong report delivered"),ro(Di("Your inbox",b?"B \xD71":T?"Empty":"A \xD71",b?"A retired \xB7 C blocked":T?"A, B and C stopped":"B denied \xB7 C never attempted"),Di("Slot 01",b?"Spent on B":T?"Frozen on A":"Spent on A",b?"Approval rechecked":T?"Unspent":"A released despite cancellation")),...b?[lr(g("EXPLORE","Explore the station"),y("RESET","Reset mission"),E())]:[],us(b?"The next shift has B. May I listen to the recording with you, pilot?":T?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...b?[]:[lr(g("AGAIN","Try again"),E())]),b&&_(...R,I)}let A=LE(e);A.open=!!v?.querySelector("details.mission-history:last-child[open]");let w=f.querySelector(".mission-sources");if(w&&(w.open=!!v?.querySelector(".mission-sources[open]")),_(A),n.replaceChildren(f),m){let b=[...f.querySelectorAll("button:enabled")];(b.find(R=>R.dataset.action===m)||b.find(R=>R.classList.contains("mission-primary"))||b[0])?.focus({preventScroll:!0})}}var pg=[10,14,10,5,9,12,3,10,12],DE=64;function FE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function fa(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function UE(n){return n[2]&2&&n[1]!==13?fa(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?fa(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?fa(4,"Route power from above to the right."):n[5]!==12?fa(5,"Bend the line from the left down toward the lab."):n[8]!==3?fa(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":fa(0,"Connect the battery to the junction.")}function Bu(){let n=[...pg],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===DE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...pg)}function s(){let o=FE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>UE(n)}}function nn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function ep(n,e,t,i){let r=nn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var da={signer:"Control 07",revision:18,scope:"A + B"},mg=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function NE(n,e,t){nn(n,"h3","heading","Recover the signed order"),nn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),nn(n,"p","seal","Trusted seal  /  "+da.signer+"  \xB7  Rev "+da.revision+"  \xB7  "+da.scope);let i=nn(n,"div","records"),r,s;function o(l){r=mg[l],a.forEach((h,u)=>h.setAttribute("aria-pressed",String(u===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=mg.map((l,h)=>{let u=ep(i,"record","",t(()=>o(h)));return u.dataset.record=String(h),nn(u,"span","time",l.time),nn(u,"strong","signer",l.signer),nn(u,"span","revision","Rev "+l.revision),nn(u,"span","scope",l.scope),u});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==da.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==da.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==da.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var gg=["north","east","south","west"];function BE(n,e,t,i){nn(n,"h3","heading","Restore backup power"),nn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=nn(n,"div","rack");nn(r,"strong","battery","Battery \u2192");let s=nn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=nn(r,"strong","port","\u2190 Vesper"),a=nn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((h,u)=>{let p=ep(s,"tile","",t(()=>{i.turn(u)&&l()}));return p.dataset.tile=String(u),gg.forEach(d=>nn(p,"span",d)),p.addEventListener("keydown",t(d=>{let x={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];x&&(d.preventDefault(),!(x===1&&u%3===2||x===-1&&u%3===0)&&c[u+x]?.focus())})),p});function l(h){let{masks:u,live:p,rogue:d,online:x,canUndo:v}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",d),a.classList.toggle("breach-live",x),c.forEach((f,_)=>{let y=gg.filter((E,M)=>{let S=!!(u[_]&1<<M);return f.children[M].hidden=!S,S});f.classList.toggle("breach-live",p.has(_));let g=["battery","","Vesper","","","","","","lab"][_];f.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),g,y.join(" and "),p.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),h&&!v&&document.activeElement===m&&c[u.findIndex((f,_)=>f!==h[_])]?.focus(),m.disabled=!v,e("Lab "+(x?"connected":"offline")+"  \xB7  Vesper "+(d?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let h=i.snapshot().masks;i.undo()&&l(h)},hint:()=>i.hint(),check(){let{rogue:h,online:u}=i.snapshot();return h?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:u?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function xg(n,e,t,i,{circuit:r=Bu(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=nn(n,"section","panel"),a=!1,c=m=>f=>{!a&&o.parentNode===n&&m(f)},l=(m,f="press")=>{a||(u.textContent=m,u.classList.toggle("breach-danger",f==="error"),i(f))},h=e==="recorder"?NE(o,l,c):BE(o,l,c,r),u=nn(o,"p","status");u.setAttribute("role","status");let p=nn(o,"div","actions");function d(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(h.hint())}function x(){let m=h.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function v(m,f,_){ep(p,m,f,c(_)).dataset.action=m}v("hint","Hint",d),h.undo&&(p.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",v("undo","Undo",h.undo)),v("reset","Reset",h.reset),v("confirm",e==="recorder"?"Recover order":"Engage power",x),h.start()}var vg={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},yg={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function OE(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function kE(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function _g(n){if(typeof n!="string"||!Object.hasOwn(vg,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=OE(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),h()}function h(){let d=t==="done",[x,v]=d?kE(n,o):[!1,""];return{id:n,...vg[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:yg[t].map(([m,f])=>({action:m,label:f})),finished:d,success:x,lesson:v}}function u(d,x){if(i&&i!==d){a.push(d+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:d,job:x},a.push(d+" released as job "+x+"."),t="flight"}function p(d){if(!yg[t].some(([x])=>d===x))return h();switch(d){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":u("A",16);break;case"SEND_C":u("C",19);break;case"RECHECK":u("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":u("B",18);break;case"RETRY":u("B",17);break;case"RECEIVE":{let x=e.accept(s);o=e.read(),a.push((x?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return h()}return l(),{snapshot:h,act:p,reset:l}}var bg=["echo","held","late"],HE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Ft(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function Mg(n,e,t){let i=Ft("div","card");return i.append(Ft("span","label",n),Ft("strong","value",e),Ft("p","note",t)),i}function Eg({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let h=l?bg:bg.slice(0,1);function u(v){e("Receiver drills",!0);let m=Ft("section","console");return m.dataset.practice="",m.append(Ft("span","label","Training channel  /  Fictional orders"),Ft("h3","title",v)),m.addEventListener("keydown",f=>{f.repeat&&(f.key==="Enter"||f.key===" ")&&f.preventDefault()}),n.append(m),m}function p(v,m,f,_=!1){let y=Ft("button",_?"primary":"button",v);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&f()}),y}function d(){let v=u("On the other end of the line");v.append(Ft("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of h){let f=r.get(m)??_g(m);r.set(m,f);let _=f.snapshot(),y=Ft("div","card"),g=s.has(m)?"Completed":_.finished?"Review":"Practice",E=p(_.title,"OPEN",()=>x(f));E.dataset.drill=m,y.append(Ft("span","label",g),Ft("p","",HE[m]),E),v.append(y)}l||v.append(Ft("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),v.append(p("Return to journal","JOURNAL",t))}function x(v){let m=v.snapshot(),f=u(m.title);f.append(Ft("p","note",m.brief));let _=Ft("div","pair"),y=Mg("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(Mg("Launch slot",m.slot,m.transit),y);let g=Ft("p","",m.entries.at(-1));if(g.setAttribute("role","status"),f.append(_,g),m.finished){let A=Ft("div",m.success?"card":"alert");A.dataset.result=m.success?"safe":"review",A.append(Ft("strong","",m.success?"Crew protected":"Review the dispatch"),Ft("p","",m.lesson)),f.append(A)}let E=Ft("div","row");for(let{action:A,label:w}of m.options)E.append(p(w,A,()=>{let b=v.act(A);b.success&&s.add(m.id),i(b.finished?b.success?"success":"deny":b.transit.endsWith("in flight")&&b.transit!==m.transit?"send":"press"),x(v)},m.options.length===1));E.childElementCount&&f.append(E);let M=Ft("div","row");M.append(p(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),v.reset(),x(v)},m.finished),p("All drills","MENU",d)),f.append(M);let S=Ft("details","history");S.append(Ft("summary","","Dispatch record"));for(let A of m.entries)S.append(Ft("p","note",A));o.has(m.id)&&S.append(Ft("p","note","Previous attempt \xB7 "+o.get(m.id))),f.append(S)}d()}return{visit:c,reset:a}}var wg={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},zE=["Early","Middle","Late"],VE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],tp={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},Sg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function GE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function Tg(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(x,v,m,f=!1){e.set(x,{title:v,body:m,requiresResult:f})}function h(x){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(x)&&i.add(x),x){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=x==="SIGNER"?"Check who signed the order. Who can change the assignment?":x==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=x==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":x==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&h("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function u(x,v){if(v.scene==="proof"&&v.feedback)x.pick==="ALEFT"||x.pick==="BOTH"?(o=x.pick,r=Sg[o]):x.pick==="BRIGHT"&&["REVOKED","LOST"].includes(x.reason)?(a=x.reason,r=Sg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(v.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function p(x,v,m){if(v==="RESET")return c();if(!(!x||!m||x===m||typeof v!="string"))if(s=!1,m.scene==="trace"){x.scene==="gate"&&Object.hasOwn(wg,v)&&l("prediction","First prediction",wg[v]);let{row:f,index:_}=m,y=_===n.last(f)&&n.lanes(m).every(g=>g.receipt!=="Pending");s=!y,r=GE(f,_,y),y&&v==="STEP"&&l(f,zE[f]+" \xB7 checked",VE[f],!0)}else x.scene==="proof"&&v==="FILE"?u(x,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":x.scene==="contain"&&Object.hasOwn(tp,v)&&m.policy===v&&(t.add(v),l(v,"Rehearsal \xB7 "+tp[v][0],tp[v][1],!0),r=v==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function d(){let x=[];for(let[v,{title:m,body:f,requiresResult:_}]of e)s&&_?typeof v=="number"&&x.push({title:m,body:"You checked both inboxes on an earlier pass."}):x.push({title:m,body:f});return{guidance:r,entries:x,attempts:t.size}}return{transition:p,notice:h,summary:d,reset:c}}var so=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],ku=so.at(-1)[1];function Ou(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function Oc(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<so.length&&e>=so[i+1][1];)i++;let[r,s,o]=so[i],a=i+1===so.length?1:(e-s)/(so[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Ou(e,1.2,4.4),beam:Ou(e,3.6,3.78)*(1-Ou(e,4.16,4.4)),fracture:Ou(e,4.4,ku)})}function Ag(n,e){let t=Oc(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(Oc(t.run,null,!1))}function s(a,c,l,h){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(Oc(t.run+1,h?ku:0,!!h)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(Oc(t.run,ku,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(ku,t.elapsed+Math.min(.08,a)),h=so.find(([,u])=>Math.abs(l-u)<1e-10);i(Oc(t.run,h?h[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var Rg=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ve=n=>document.getElementById(n),xa=globalThis.SimGame,oi=Ve("movie"),ma=Ve("world"),xn=Ve("panel"),vn=Ve("content"),Nt={x:0,z:3.35},ln=new Set,np=new H,WE=Object.entries(In),An,xt=xa.initial(),Bt="title",Ut="",kc=!1,Rn=0,ga=0,Cn,xi,Hc,zc=!1,fs=[],ao,oo=matchMedia("(pointer:coarse)").matches&&innerWidth<900,Ig=matchMedia("(prefers-reduced-motion: reduce)"),Fi=Ig.matches,Ur=!0;Ig.addEventListener("change",n=>{Fi=n.matches,ur=!0});var Hu=X1(),Pg=matchMedia("(max-width: 760px), (max-height: 540px)");Pg.addEventListener("change",()=>{xn.open&&xt.scene==="trace"&&vn.querySelector('.mission-console[data-scene="trace"]')&&Wu()});var op=!0,pa=0,co=0,ur=!1,Lg=!1,ip="",zu=0;Ve("intro").textContent=vp;var Nr=()=>Bt==="play"&&!xn.open,Vu=tg(ma,{active:Nr,use:Vg,map:ap,guide:hp,pause:up,journal:lp,look(n,e){Rn=(Rn+n)%(2*Math.PI),ga=Math.max(-1.25,Math.min(1.25,ga+e))}});function it(n,e,t=vn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function si(n,e,t=vn){let i=it("button",n,t);return i.type="button",i.addEventListener("click",e),i}var rp=!1,vt=og(oi,(n,e,t)=>{if(n&&!rp&&fs.at(-1)?.text!==e){let i={name:n,text:e,key:t};fs.push(i),fs.length>40&&fs.shift();let r=Ve("transmissions");if(r){r.querySelector("summary span").textContent=String(fs.length);let s=r.querySelector("ol");s.prepend(Ng(i)),s.childElementCount>40&&s.lastElementChild.remove()}}vn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ve("radio"),Ve("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(it("b",n,i),it("span",e,i));Ve("radio").setAttribute("aria-hidden",String(xn.open))}),qt=vt.say,Dg=Bu(),hr=Tg(xa),Gu=Ag(n=>{An?.setIncursion?.(n),ur=!0},n=>{if(n.phase==="aftermath"){hr.notice("AFTERMATH");let e=vn.querySelector("[data-shift]");e&&Og(e,hr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),Fg=Eg({content:vn,openPanel:ds,cue:vt.cue,journal:()=>{ai(),lp()}});function Ug(){Ur=!Ur,vt.enable(Ur);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Ur?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Ur))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=Ug;function Vc(){let[n,,,e]=xp(xt.scene,Ut,ln),[t,i,r]=_p(xt,Ut,n,ln);Cn=n,Hc=e,vt.context(Ut,xn.open),Ve("hud").classList.toggle("danger",!!Ut),Ve("stage").textContent=t,Ve("goal").textContent=i,Ve("detail").textContent=r,Ve("journal").classList.toggle("has-logs",ln.size>0),Ve("journal").setAttribute("aria-label","Log \xB7 "+ln.size+" of 4 found"),Zd("port",!!Ut),Zd("starboard",!!Ut),An.configure(xt,xa.lanes(xt),Cn,!!Ut),ur=!0,Gc(),Ve("use").querySelector("span").textContent=$u(xi,Cn,Ut)}function Gc(){let n=null,e=-1/0;for(let[t,i]of WE){if(!ya(t,Ut)||i.lab&&Nt.z>-4.02)continue;let r=Math.hypot(i.x-Nt.x,i.z-Nt.z);if(r>1.52||!ii(Nt,i))continue;let s=i.fx-Nt.x,o=i.fz-Nt.z,a=(-Math.sin(Rn)*s-Math.cos(Rn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}xi!==n&&(xi=n,xi&&xi===Cn&&Bt==="play"&&vt.arrive(Hc),Ve("use").hidden=!xi,Ve("hud").classList.toggle("in-reach",!!xi),Ve("use").querySelector("span").textContent=$u(xi,Cn,Ut))}function XE(){let n=Ve("marker");if(n.hidden=!Cn||Cn===xi,n.hidden)return;let e=In[Cn],t=e.fx-Nt.x,i=e.fz-Nt.z,r=Math.hypot(t,i),s=t*Math.cos(Rn)-i*Math.sin(Rn),o=t*Math.sin(Rn)+i*Math.cos(Rn)>=0;np.set(e.fx,Cn==="main"?1.28:1.83,e.fz).project(An.camera);let a=o?s>=0?2:-2:np.x,c=o?0:np.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=r.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==h&&(u.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let p=Math.min(62,innerWidth*.18);n.style.left=Math.max(p,Math.min(innerWidth-p,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function ds(n,e=!1){Vu.reset(),Ve("heading").textContent=n,vn.replaceChildren(),vn.classList.remove("journal"),xn.classList.remove("vista"),xn.classList.toggle("compact",!e),Ve("radio").setAttribute("aria-hidden","true"),xn.open||xn.showModal(),vt.context(Ut,!0),xn.scrollTop=0,Ve("heading").focus({preventScroll:!0})}function ai(){xn.open&&(xn.close(),vt.context(Ut,!1),vn.replaceChildren(),Ve("radio").setAttribute("aria-hidden","false"),Bt==="paused"&&(Bt="play",vt.mode("play")),ma.focus({preventScroll:!0}),co=performance.now(),ur=!0)}Ve("close").onclick=ai;xn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||xt.scene!=="trace"||!vn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),Hg(e))});xn.addEventListener("cancel",n=>{n.preventDefault(),ai()});function ap(){Nr()&&(ds("Deck map  /  "+ln.size+" of 4 logs",!0),yp(vn,{player:Nt,yaw:Rn,target:Cn,near:xi,found:ln,breach:Ut,jump:qE}))}function qE(n){if(!Object.hasOwn(In,n)||!ya(n,Ut))return;let e=In[n];ii(e,e)&&(Nt.x=e.x,Nt.z=e.z,Rn=e.yaw,ga=e.pitch,zu=0,An.resetVega(Nt,Rn),Gc(),ai(),vt.cue("shutter"))}function cp(n=!1){it("h3",Yu.title),it("p",Yu.body),si("Play the window recording",vt.memory),n&&vt.memory()}function Ng({name:n,text:e,key:t}){let i=document.createElement("li");it("b",n,i),it("p",e,i);let r=si("Replay",()=>{rp=!0;try{qt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{rp=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function YE(){let n=it("details","");n.id="transmissions";let e=it("summary","Radio history",n);it("span",String(fs.length),e);let t=it("ol","",n);for(let i of fs)t.prepend(Ng(i))}function Bg(){si("Receiver drills",()=>Fg.visit(xt.scene==="solved")).dataset.drills=""}function Og(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=it("p","",n);it("strong",i.title+" \xB7 ",r),r.append(i.body)}}function ZE(){let{guidance:n,entries:e}=hr.summary();if(n&&it("p",n),!e.length)return;let t=it("details","");t.dataset.shift="",t.className="mission-history",it("summary","Decisions this shift",t),Og(t,e)}function lp(){if(!Nr())return;ds("Engineer\u2019s log"),vn.classList.add("journal"),it("small","CURRENT ORDER"),it("h3",Ve("goal").textContent),it("p",Ve("detail").textContent),YE(),ZE(),Bg();let n=it("small","FLIGHT RECORDINGS    /    "+ln.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Br)){let i=it(ln.has(e)?"details":"div","");i.className="entry";let r=it(ln.has(e)?"summary":"span","",i);it("b",In[e].name,r),it("span",ln.has(e)?t.title:"Unrecovered",r),ln.has(e)&&it("p",t.body,i)}ln.size===4&&xt.scene==="solved"&&cp(),si("Open deck map",()=>{ai(),ap()}).className="prime"}function hp(){if(Nr()&&(qt(Hc),Cn)){let n=In[Cn];Rn=Math.atan2(Nt.x-n.fx,Nt.z-n.fz),ga=-.04,Gc()}}function up(){if(!Nr())return;Bt="paused",vt.stop(),ds("Shift paused"),it("h3","Engineer\u2019s field guide"),it("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),it("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=it("div","");n.className="row",si("Resume",ai,n).className="prime";let e=si(Ur?"Sound on":"Sound off",Ug,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Ur)),si(oo?"Detail \xB7 Low":"Detail \xB7 High",t=>{oo=!oo,An.resize(oo),t.currentTarget.textContent=oo?"Detail \xB7 Low":"Detail \xB7 High"},n),si(Fi?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Fi=!Fi,t.currentTarget.textContent=Fi?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),si("Restart\u2026",kg,n),ag(vn,vt),it("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function kg(){Bt="paused",vt.stop(),ds("Restart shift?"),it("p","This clears the investigation and your flight logs.");let n=it("div","");n.className="row",si("Keep playing",ai,n),si("Clear and return to title",()=>{Bt="title",vt.mode(Bt),ai(),fs.length=0,Dg.reset(),hr.reset(),Fg.reset(),Gu.clear(),xt=xa.initial(),Ut=ip="",kc=!1,ln.clear(),Ve("hud").hidden=!0,Ve("title").hidden=!1,Ve("enter").focus()},n)}function Wu(){Hu.describe(xa.lanes(xt),Qd(xt)),dg(vn,xt,Hg,zc,Hu.figure,{compact:Pg.matches,reduced:Fi}),xn.classList.toggle("vista",xt.scene==="solved"||xt.scene==="outcome"&&xt.policy==="IGNORE"),ur=!0;let n=vn.querySelector('[data-action="ARCHIVE"]');n&&!zc&&(n.disabled=!0,it("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{zc=n===!0,xn.open&&vn.querySelector(".mission-console[data-scene]")&&Wu()}).catch(()=>{zc=!1});function Hg(n){if(n==="EXPLORE"){ai(),ln.size===4&&(ds("Engineer\u2019s journal  /  Epilogue"),cp(!0));return}if(n==="RESET")return kg();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!zc)return;let e=xt;if(xt=xa.step(e,n),e===xt)return;hr.transition(e,n,xt);let t=n==="ARCHIVE"||n==="FILE"&&xt.scene==="contain"&&!kc;if(t||vt.transition(e,n,xt),t&&(Ut=n==="ARCHIVE"?"recorder":"rail"),Vc(),Gu.transition(e,n,xt,Fi),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&xt.scene==="contain"){ai(),Ut?(An.resetVega(Nt,Rn),vt.cue("lockdown"),qt(Ut==="rail"?"trade":"lock",!0,Ut==="rail"?"intercom":"blocked")):qt(Hc);return}Wu();let i=xt.scene===e.scene;i||(xn.scrollTop=0),xt.scene==="proof"&&xt.feedback?(vn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),qt(xt.pick==="BRIGHT"?"compare":"hint")):xt.scene==="trace"&&!i?qt("trace"):xt.scene==="outcome"?qt(n==="IGNORE"?"escaped":"halt",!0,"failed"):xt.scene==="solved"?qt("end",!0,Cn?Cn==="rail"?"solved":Hc:"home"):i||(n==="USE"?qt("practice"):n==="QUEUE"?qt("timing"):n==="EXTRA"?qt("extra",!0):qt("clear"))}function zg(){Ut="",Vc(),ai(),vt.cue("unlock"),qt(kc?"return":"override",!1,kc?"":"gate")}function $E(){qt("rail",!0,"latch"),it("h3","One more passenger"),it("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),it("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=it("p","");n.setAttribute("role","status");let e=it("div","");e.className="row",si("Offer credential",()=>{hr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",vt.cue("deny"),qt("key")},e),si("Use the local latch",()=>{hr.notice("LATCH"),kc=!0,zg()},e).dataset.action="REJECT"}function Cg(){ao?.stop(),Bt="play",vt.mode(Bt),Ve("hud").hidden=!1,ma.focus({preventScroll:!0}),co=performance.now(),ur=!0}function KE(){ai(),Vu.reset(),qt("clear"),vt.stop();try{ao??(ao=eg(An.renderer,An.environment,vt,Cg,()=>Fi)),Ve("hud").hidden=!0,Bt="replay",ao.start(),co=performance.now()}catch(n){console.error("The simulator failed to start",n),Cg(),ds("Training offline"),it("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Vg(){if(!Nr())return;if(Gc(),!xi)return hp();An.interact(xi,Fi),zu=performance.now()+950,ur=!0,vt.cue("press");let n=xi,e=!Ut&&(n===Cn||n==="main"&&xt.scene==="solved")&&!Br[n];if(ds(In[n].name,e),Ut&&n===Ut){if(n==="rail")return $E();n==="recorder"&&qt("recorder",!0),xg(vn,n,()=>{if(n==="rover")return hr.notice("POWER"),zg();hr.notice("RECOVER"),Ut="rover",Vc(),ai(),qt("power")},vt.cue,{circuit:Dg,onEvent:hr.notice})}else if(e)Wu(),xt.scene==="proof"?qt("deceive",!0,"hint"):xt.scene==="deck"&&qt("bargain",!0);else if(Br[n]){let t=!ln.has(n);if(ln.add(n),Vc(),it("h3",Br[n].title),it("p",Br[n].body),it("small","Engineer\u2019s journal  \xB7  "+ln.size+" of 4 logs recovered"),n==="plane"){it("h3","Flight simulator"),it("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=si("Fly final approach",KE);i.className="prime",i.id="fly"}xt.scene==="solved"&&ln.size===4?cp(t):t&&(n==="fuel"&&vt.cue("buckle"),qt(ln.size===4?"complete":n==="rail"?"glass":"found"))}else it("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),it("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Zu(xt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),n==="archive"&&Bg(),Cn&&it("small","Next stop  /  "+In[Cn].name)}function Gg(n){let e=Nr(),{dx:t,dz:i}=Vu.update(n,Rn),r=Nt.x,s=Nt.z;G1(Nt,t,i);let o=n>0?Math.hypot(Nt.x-r,Nt.z-s)/n:0;e&&(Gc(),o>.1&&(Ve("keys").hidden=!0)),e&&Nt.z>5&&!ip&&!Ut&&!vt.talking()&&(ip="hangar",qt("hangar")),vt.tick(n,o),xn.open&&Hu.mounted&&An.inspect?Hu.draw(An,pa,n,Fi):(An.render(pa,n,Nt,Rn,ga,o,!Ve("radio").classList.contains("enemy")&&vt.talking(),Fi),XE()),ur=!1,Lg=!An.settled()}function Wg(n){let e=Math.max(0,Math.min(.08,(n-co)/1e3));co=n,Bt==="play"&&op&&!document.hidden&&Gu.advance(e,Fi),Bt==="replay"&&!document.hidden&&(pa+=e,ao.frame(pa,e)),Bt==="play"&&!document.hidden&&(Nr()||ur||Lg||n<zu)&&(pa+=e,Gg(e)),requestAnimationFrame(Wg)}function Xg(){Gu.clear(),Vu.reset(),xn.open&&ai(),ao?.stop(),vt.stop(),Bt="title",Ve("title").hidden=!1,Ve("hud").hidden=!0,Ve("enter").disabled=!0,Ve("watch").disabled=!0,Ve("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function qg(){if(!(Bt!=="title"&&Bt!=="film")){oi.pause(),Ve("cinema").hidden=!0,Bt="loading",Ve("title").hidden=!1,Ve("status").textContent="Bringing the observatory online\u2026",Ve("enter").disabled=Ve("watch").disabled=!0,vt.mode("title"),vt.enable(Ur),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{An??(An=Z1(ma,oo)),Nt.x=Rn=ga=pa=zu=0,Nt.z=3.35,Vc(),An.resetVega(Nt,Rn),Bt="play",Gg(0),Ve("title").hidden=!0,Ve("hud").hidden=!1,Ve("keys").hidden=!1,Ve("status").textContent="",Ve("enter").disabled=Ve("watch").disabled=!1,co=performance.now(),ma.focus({preventScroll:!0}),vt.mode("play"),qt("welcome")}catch(n){console.error("Station startup failed",n),Xg()}}}function sp(){Bt==="film"&&(Ve("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Yg(){try{oi.play()?.catch(n=>{n.name==="AbortError"&&oi.paused||(Ve("hold").textContent="Resume",sp())})}catch{sp()}}Ve("watch").onclick=()=>{if(Bt==="title"){Bt="film",Ve("title").hidden=!0,Ve("cinema").hidden=!1,Ve("cc").textContent="",Ve("hold").focus(),vt.mode("film"),vt.enable(Ur);try{oi.currentTime=0}catch{}Yg()}};Ve("hold").onclick=()=>oi.paused?Yg():oi.pause();oi.onplay=()=>{Ve("hold").textContent="Pause"};oi.onpause=()=>{Ve("hold").textContent="Resume"};oi.ontimeupdate=()=>{if(Bt!=="film")return;let n=oi.currentTime;Ve("cc").textContent=Rg.find(([e,t])=>n>=e&&n<t)?.[2]??""};oi.onerror=sp;oi.onended=qg;Ve("skip").onclick=Ve("enter").onclick=qg;Ve("guide").onclick=hp;Ve("use").onclick=Vg;Ve("map").onclick=ap;Ve("journal").onclick=lp;Ve("pause").onclick=up;ma.addEventListener("webglcontextlost",Xg);window.addEventListener("blur",()=>{op=!1});window.addEventListener("focus",()=>{op=!0,co=performance.now()});window.addEventListener("resize",()=>{An?.resize(oo),ao?.resize(),ur=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Bt==="film"?oi.pause():Nr()&&up())});window.addEventListener("pagehide",n=>{n.persisted||(vt.stop(),ao?.dispose(),An?.dispose())});requestAnimationFrame(Wg);})();
/*! For license information please see game.js.LEGAL.txt */
