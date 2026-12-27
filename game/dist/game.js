(()=>{var Ui=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),ln={gate:Ui("Gate overlook",-4,-4.22),rail:Ui("Window rail",0,-6.1,0,.06),archive:Ui("Receiver archive",4,-4.22),recorder:Ui("Flight recorder",-5.75,-1,Math.PI/2),main:Ui("Main console",0,1.45,0,-.09,1.5),orrery:Ui("Orrery",5.75,-1,-Math.PI/2),fuel:Ui("Fuel pumps",-6,5,Math.PI),plane:Ui("Aircraft",0,5.4,Math.PI,.08),rover:Ui("Service rover",4.6,4.85,Math.PI)};function rf(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function lo(i,e){return!e||ln[i].lab===(e==="rail")}var of="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",ss={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},th={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Xm=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],qm=`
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
  </svg>`;function As(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function Ym(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":ss[i]?"Flight log":ln[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function af(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=qm;let u=l.querySelector("svg");o&&As(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let h=document.createElement("div");h.className="chart-index",Xm.forEach(([x,m,p],M)=>{let{name:_,fx:v,fz:b}=ln[x],E=document.createElement("button");E.type="button",E.dataset.jump=x,E.disabled=!lo(x,o);let L=E.disabled?"sealed":x===n?"target":x===s?"here":"";E.className=(m<0?"port ":"starboard ")+L,E.style.top=(p+9)/24*100+"%";let I=document.createElement("span");I.textContent=String(M+1).padStart(2,"0"),I.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=Ym(x,E.disabled,n,s,r),E.append(I,_,w),E.addEventListener("click",()=>a(x)),h.append(E);let y=As(u,"g",{class:"chart-pin "+L}),S=m*Math.max(2,8.85-Math.abs(p-b));As(y,"path",{class:"chart-leader",d:`M${v} ${b}H${S}L${m*8.85} ${p}H${m*10.4}`}),As(y,"circle",{cx:v,cy:b,r:.65}),As(y,"text",{x:v,y:b+.24,"text-anchor":"middle"}).textContent=M+1,E.disabled||(As(y,"circle",{cx:v,cy:b,r:1.18,fill:"transparent",stroke:"none"}),y.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>y.classList.add("lit"),E.onblur=E.onpointerleave=()=>y.classList.remove("lit"))}),As(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(d,g),c.append(l,h,f),i.replaceChildren(c)}function cf(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+ln[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function nh(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":ln[i].name:""}var Nf=0,zh=1,Bf=2;var qo=1,Of=2,Ai=3,Hi=0,nn=1,Kt=2,Xi=0,Ds=1,Yo=2,Hh=3,Vh=4,kf=5,ds=100,zf=101,Hf=102,Vf=103,Gf=104,Wf=200,Xf=201,qf=202,Yf=203,Ja=204,$a=205,Zf=206,Jf=207,$f=208,Kf=209,jf=210,Qf=211,ed=212,td=213,nd=214,Ec=0,wc=1,Sc=2,Us=3,Tc=4,Ac=5,Rc=6,Cc=7,Ic=0,id=1,sd=2,qi=0,rd=1,od=2,ad=3,cd=4,ld=5,Pc=6,hd=7;var Gh=300,Xs=301,qs=302,Lc=303,Dc=304,Zo=306,Pt=1e3,fs=1001,Ka=1002,Dn=1003,ud=1004;var Jo=1005;var vt=1006,Uc=1007;var Lt=1008;var gi=1009,Wh=1010,Xh=1011,Br=1012,Fc=1013,gs=1014,xi=1015,Ri=1016,Nc=1017,Bc=1018,Or=1020,qh=35902,Yh=35899,Zh=1021,Jh=1022,ei=1023,Tr=1026,kr=1027,Oc=1028,kc=1029,$h=1030,zc=1031;var Hc=1033,$o=33776,Ko=33777,jo=33778,Qo=33779,Vc=35840,Gc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Zc=37496,Jc=37808,$c=37809,Kc=37810,jc=37811,Qc=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,cl=37821,ll=36492,hl=36494,ul=36495,fl=36283,dl=36284,pl=36285,ml=36286;var Eo=2300,ja=2301,Za=2302,Ch=2400,Ih=2401,Ph=2402;var fd=3200,dd=3201;var gl=0,pd=1,Yi="",Tt="srgb",Fs="srgb-linear",wo="linear",pt="srgb";var Ls=7680;var Lh=519,md=512,gd=513,xd=514,Kh=515,vd=516,yd=517,_d=518,Md=519,Dh=35044,ea=35048;var jh="300 es",di=2e3,So=2001;var Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,yo=Math.PI/180,Ar=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Qh(i,e){return(i%e+e)%e}function Zm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jm(i,e,t){return i!==e?(t-i)/(e-i):0}function _o(i,e,t){return(1-t)*i+t*e}function $m(i,e,t,n){return _o(i,e,1-Math.exp(-t*n))}function Km(i,e=1){return e-Math.abs(Qh(i,e*2)-e)}function jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function e0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function t0(i,e){return i+Math.random()*(e-i)}function n0(i){return i*(.5-Math.random())}function i0(i){i!==void 0&&(lf=i);let e=lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s0(i){return i*yo}function r0(i){return i*Ar}function o0(i){return(i&i-1)===0&&i!==0}function a0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function c0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function l0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tt={DEG2RAD:yo,RAD2DEG:Ar,generateUUID:Ys,clamp:ot,euclideanModulo:Qh,mapLinear:Zm,inverseLerp:Jm,lerp:_o,damp:$m,pingpong:Km,smoothstep:jm,smootherstep:Qm,randInt:e0,randFloat:t0,randFloatSpread:n0,seededRandom:i0,degToRad:s0,radToDeg:r0,isPowerOfTwo:o0,ceilPowerOfTwo:a0,floorPowerOfTwo:c0,setQuaternionFromProperEuler:l0,normalize:bn,denormalize:wr},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),E=Math.atan2(b,p*M);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let v=a*M;if(c=c*m+f*v,l=l*m+d*v,u=u*m+g*v,h=h*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new V,hf=new en,nt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],_=s[4],v=s[7],b=s[2],E=s[5],L=s[8];return r[0]=o*x+a*M+c*b,r[3]=o*m+a*_+c*E,r[6]=o*p+a*v+c*L,r[1]=l*x+u*M+h*b,r[4]=l*m+u*_+h*E,r[7]=l*p+u*v+h*L,r[2]=f*x+d*M+g*b,r[5]=f*m+d*_+g*E,r[8]=f*p+d*v+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sh.makeScale(e,t)),this}rotate(e){return this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sh=new nt;function eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function To(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bd(){let i=To("canvas");return i.style.display="block",i}var uf={};function Rr(i){i in uf||(uf[i]=!0,console.warn(i))}function Ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ff=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var ut=h0();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=To("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=To("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u0=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rh(s[o].image)):r.push(rh(s[o]))}else r=rh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f0=0,oh=new V,En=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fs,s=fs,r=vt,o=Lt,a=ei,c=gi,l=i.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ys(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pt:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pt:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Gh;En.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,b=(p+1)/2,E=(u+f)/4,L=(h+x)/4,I=(g+m)/4;return _>v&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=L/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=I/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=L/r,s=I/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new En(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Aa.subVectors(this.max,ho),fr.subVectors(e.a,ho),dr.subVectors(e.b,ho),pr.subVectors(e.c,ho),rs.subVectors(dr,fr),os.subVectors(pr,dr),Rs.subVectors(fr,pr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Rs.z,Rs.y,rs.z,0,-rs.x,os.z,0,-os.x,Rs.z,0,-Rs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Rs.y,Rs.x,0];return!ah(t,fr,dr,pr,Aa)||(t=[1,0,0,0,1,0,0,0,1],!ah(t,fr,dr,pr,Aa))?!1:(Ra.crossVectors(rs,os),t=[Ra.x,Ra.y,Ra.z],ah(t,fr,dr,pr,Aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new V,new V,new V,new V,new V,new V,new V,new V],hi=new V,Ta=new wi,fr=new V,dr=new V,pr=new V,rs=new V,os=new V,Rs=new V,ho=new V,Aa=new V,Ra=new V,Cs=new V;function ah(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=e.dot(Cs),l=t.dot(Cs),u=n.dot(Cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var d0=new wi,uo=new V,ch=new V,Si=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(ch)),this.expandByPoint(uo.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ni=new V,lh=new V,Ca=new V,as=new V,hh=new V,Ia=new V,uh=new V,nc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),as.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=as.dot(this.direction),c=-as.dot(Ca),l=as.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lh).addScaledVector(Ca,f),d}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){hh.subVectors(t,e),Ia.subVectors(n,e),uh.crossVectors(hh,Ia);let o=this.direction.dot(uh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let c=a*this.direction.dot(Ia.crossVectors(as,Ia));if(c<0)return null;let l=a*this.direction.dot(hh.cross(as));if(l<0||c+l>o)return null;let u=-a*as.dot(uh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p0,e,m0)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),cs.crossVectors(n,Vn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),cs.crossVectors(n,Vn)),cs.normalize(),Pa.crossVectors(Vn,cs),s[0]=cs.x,s[4]=Pa.x,s[8]=Vn.x,s[1]=cs.y,s[5]=Pa.y,s[9]=Vn.y,s[2]=cs.z,s[6]=Pa.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],_=n[7],v=n[11],b=n[15],E=s[0],L=s[4],I=s[8],w=s[12],y=s[1],S=s[5],T=s[9],C=s[13],D=s[2],k=s[6],O=s[10],U=s[14],R=s[3],B=s[7],P=s[11],z=s[15];return r[0]=o*E+a*y+c*D+l*R,r[4]=o*L+a*S+c*k+l*B,r[8]=o*I+a*T+c*O+l*P,r[12]=o*w+a*C+c*U+l*z,r[1]=u*E+h*y+f*D+d*R,r[5]=u*L+h*S+f*k+d*B,r[9]=u*I+h*T+f*O+d*P,r[13]=u*w+h*C+f*U+d*z,r[2]=g*E+x*y+m*D+p*R,r[6]=g*L+x*S+m*k+p*B,r[10]=g*I+x*T+m*O+p*P,r[14]=g*w+x*C+m*U+p*z,r[3]=M*E+_*y+v*D+b*R,r[7]=M*L+_*S+v*k+b*B,r[11]=M*I+_*T+v*O+b*P,r[15]=M*w+_*C+v*U+b*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,_=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,v=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,b=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,E=t*M+n*_+s*v+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return e[0]=M*L,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*L,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*L,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*L,e[4]=_*L,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*L,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*L,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*L,e[8]=v*L,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*L,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*L,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*L,e[12]=b*L,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*m+t*h*m)*L,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*L,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,M=c*l,_=c*u,v=c*h,b=n.x,E=n.y,L=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+v)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+_)*L,s[9]=(m-M)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);let l=1/r,u=1/o,h=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=di,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===di)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===So)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===di)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===So)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new V,ui=new Ye,p0=new V(0,0,0),m0=new V(1,1,1),cs=new V,Pa=new V,Vn=new V,pf=new Ye,mf=new en,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g0=0,gf=new V,gr=new en,Bi=new Ye,La=new V,fo=new V,x0=new V,v0=new en,xf=new V(1,0,0),vf=new V(0,1,0),yf=new V(0,0,1),_f={type:"added"},y0={type:"removed"},xr={type:"childadded",child:null},fh={type:"childremoved",child:null},$t=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new fn,n=new en,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new nt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?La.copy(e):La.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(fo,La,this.up):Bi.lookAt(La,fo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Bi),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_f),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y0),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_f),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,x0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,v0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new V(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new V,Oi=new V,dh=new V,ki=new V,vr=new V,yr=new V,Mf=new V,ph=new V,mh=new V,gh=new V,xh=new at,vh=new at,yh=new at,us=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Oi.subVectors(n,t),dh.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Oi),c=fi.dot(dh),l=Oi.dot(Oi),u=Oi.dot(dh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return xh.setScalar(0),vh.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,n),yh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xh,r.x),o.addScaledVector(vh,r.y),o.addScaledVector(yh,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Oi.subVectors(e,t),fi.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),fi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),yr.subVectors(r,n),ph.subVectors(e,n);let c=vr.dot(ph),l=yr.dot(ph);if(c<=0&&l<=0)return t.copy(n);mh.subVectors(e,s);let u=vr.dot(mh),h=yr.dot(mh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(vr,o);gh.subVectors(e,r);let d=vr.dot(gh),g=yr.dot(gh);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(yr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Mf.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Mf,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Da={h:0,s:0,l:0};function _h(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Qh(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_h(o,r,e+1/3),this.g=_h(o,r,e),this.b=_h(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return ut.workingToColorSpace(un.copy(this),e),Math.round(ot(un.r*255,0,255))*65536+Math.round(ot(un.g*255,0,255))*256+Math.round(ot(un.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Tt){ut.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Da);let n=_o(ls.h,Da.h,t),s=_o(ls.s,Da.s,t),r=_o(ls.l,Da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Oe;Oe.NAMES=wd;var _0=0,Gi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ds,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new V,Ua=new Ee,M0=0,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dh&&(e.usage=this.usage),e}};var Co=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},b0=0,Kn=new Ye,Mh=new $t,_r=new V,Gn=new wi,po=new wi,Jt=new V,et=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?Io:Co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Mh.lookAt(e),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Gn.min,po.min),Gn.expandByPoint(Jt),Jt.addVectors(Gn.max,po.max),Gn.expandByPoint(Jt)):(Gn.expandByPoint(po.min),Gn.expandByPoint(po.max))}Gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Jt.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(e,l),Jt.add(_r)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new V,c[I]=new V;let l=new V,u=new V,h=new V,f=new Ee,d=new Ee,g=new Ee,x=new V,m=new V;function p(I,w,y){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(S),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(S),a[I].add(x),a[w].add(x),a[y].add(x),c[I].add(m),c[w].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,w=M.length;I<w;++I){let y=M[I],S=y.start,T=y.count;for(let C=S,D=S+T;C<D;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new V,v=new V,b=new V,E=new V;function L(I){b.fromBufferAttribute(s,I),E.copy(b);let w=a[I];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(E,w);let S=v.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,S)}for(let I=0,w=M.length;I<w;++I){let y=M[I],S=y.start,T=y.count;for(let C=S,D=S+T;C<D;C+=3)L(e.getX(C+0)),L(e.getX(C+1)),L(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Qe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new Ye,Is=new nc,Fa=new Si,Ef=new V,Na=new V,Ba=new V,Oa=new V,bh=new V,ka=new V,wf=new V,za=new V,Ve=class extends $t{constructor(e=new et,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(bh.fromBufferAttribute(h,e),o?ka.addScaledVector(bh,u):ka.addScaledVector(bh.sub(t),u))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Fa.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Fa,Ef)===null||Is.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(bf.copy(r).invert(),Is.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,b=_;v<b;v+=3){let E=a.getX(v),L=a.getX(v+1),I=a.getX(v+2);s=Ha(this,p,e,n,l,u,h,E,L,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Ha(this,o,e,n,l,u,h,M,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,b=_;v<b;v+=3){let E=v,L=v+1,I=v+2;s=Ha(this,p,e,n,l,u,h,E,L,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,v=m+2;s=Ha(this,o,e,n,l,u,h,M,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function E0(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hi,a),c===null)return null;za.copy(a),za.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(za);return l<t.near||l>t.far?null:{distance:l,point:za.clone(),object:i}}function Ha(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Na),i.getVertexPosition(c,Ba),i.getVertexPosition(l,Oa);let u=E0(i,e,t,n,Na,Ba,Oa,wf);if(u){let h=new V;us.getBarycoord(wf,Na,Ba,Oa,h),s&&(u.uv=us.getInterpolatedAttribute(s,a,c,l,h,new Ee)),r&&(u.uv1=us.getInterpolatedAttribute(r,a,c,l,h,new Ee)),o&&(u.normal=us.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};us.getNormal(Na,Ba,Oa,f.normal),u.face=f,u.barycoord=h}return u}var rt=class i extends et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2));function g(x,m,p,M,_,v,b,E,L,I,w){let y=v/L,S=b/I,T=v/2,C=b/2,D=E/2,k=L+1,O=I+1,U=0,R=0,B=new V;for(let P=0;P<O;P++){let z=P*S-C;for(let Z=0;Z<k;Z++){let W=Z*y-T;B[x]=W*M,B[m]=z*_,B[p]=D,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=E>0?1:-1,u.push(B.x,B.y,B.z),h.push(Z/L),h.push(1-P/I),U+=1}}for(let P=0;P<I;P++)for(let z=0;z<L;z++){let Z=f+z+k*P,W=f+z+k*(P+1),Q=f+(z+1)+k*(P+1),se=f+(z+1)+k*P;c.push(Z,W,se),c.push(W,Q,se),R+=6}a.addGroup(d,R,w),d+=R,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function w0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var xl={clone:Zs,merge:mn},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Po=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new V,Sf=new Ee,Tf=new Ee,Ht=class extends Po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,Tf),t.subVectors(Tf,Sf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=-90,br=1,ic=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Mr,br,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Mr,br,e,t);r.layers=this.layers,this.add(r);let o=new Ht(Mr,br,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Mr,br,e,t);a.layers=this.layers,this.add(a);let c=new Ht(Mr,br,e,t);c.layers=this.layers,this.add(c);let l=new Ht(Mr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lo=class extends En{constructor(e=[],t=Xs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Xi});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===Lt&&(t.minFilter=vt),new ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Wi=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gt=class extends En{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Dn,u=Dn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pr=class extends Qe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new Ye,Af=new Ye,Va=[],Rf=new wi,R0=new Ye,mo=new Ve,go=new Si,Ns=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,R0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Rf.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),go.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Af.multiplyMatrices(n,Er),mo.matrixWorld=Af,mo.raycast(e,Va);for(let o=0,a=Va.length;o<a;o++){let c=Va[o];c.instanceId=r,c.object=this,t.push(c)}Va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gt(new Float32Array(s*this.count),s,this.count,Oc,xi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eh=new V,C0=new V,I0=new nt,jn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eh.subVectors(n,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Eh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I0.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new Si,P0=new Ee(.5,.5),Ga=new V,Lr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],_=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,p-g,b-M).normalize(),s[1].setComponents(l+o,d+u,p+g,b+M).normalize(),s[2].setComponents(l+a,d+h,p+x,b+_).normalize(),s[3].setComponents(l-a,d-h,p-x,b-_).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,b-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-v).normalize(),t===di)s[5].setComponents(l+c,d+f,p+m,b+v).normalize();else if(t===So)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=P0.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fn=class extends En{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Do=class extends En{constructor(e,t,n=gs,s,r,o,a=Dn,c=Dn,l,u=Tr,h=1){if(u!==Tr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uo=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fo=class i extends et{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,x=s+1,m=new V,p=new V;for(let M=0;M<=g;M++){let _=0,v=0,b=0,E=0;if(M<=n){let w=M/n,y=w*Math.PI/2;v=-u-e*Math.cos(y),b=e*Math.sin(y),E=-e*Math.cos(y),_=w*h}else if(M<=n+r){let w=(M-n)/r;v=-u+w*t,b=e,E=0,_=h+w*f}else{let w=(M-n-r)/n,y=w*Math.PI/2;v=u+e*Math.sin(y),b=e*Math.cos(y),E=e*Math.sin(y),_=h+f+w*h}let L=Math.max(0,Math.min(1,_/d)),I=0;M===0?I=.5/s:M===g&&(I=-.5/s);for(let w=0;w<=s;w++){let y=w/s,S=y*Math.PI*2,T=Math.sin(S),C=Math.cos(S);p.x=-b*C,p.y=v,p.z=b*T,a.push(p.x,p.y,p.z),m.set(-b*C,E,b*T),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+I,L)}if(M>0){let w=(M-1)*x;for(let y=0;y<s;y++){let S=w+y,T=w+y+1,C=M*x+y,D=M*x+y+1;o.push(S,T,C),o.push(T,D,C)}}}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bs=class i extends et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,u=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bt=class i extends et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2));function M(){let v=new V,b=new V,E=0,L=(t-e)/n;for(let I=0;I<=r;I++){let w=[],y=I/r,S=y*(t-e)+e;for(let T=0;T<=s;T++){let C=T/s,D=C*c+a,k=Math.sin(D),O=Math.cos(D);b.x=S*k,b.y=-y*n+m,b.z=S*O,h.push(b.x,b.y,b.z),v.set(k,L,O).normalize(),f.push(v.x,v.y,v.z),d.push(C,1-y),w.push(g++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let y=x[w][I],S=x[w+1][I],T=x[w+1][I+1],C=x[w][I+1];(e>0||w!==0)&&(u.push(y,S,C),E+=3),(t>0||w!==r-1)&&(u.push(S,T,C),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){let b=g,E=new Ee,L=new V,I=0,w=v===!0?e:t,y=v===!0?1:-1;for(let T=1;T<=s;T++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let S=g;for(let T=0;T<=s;T++){let D=T/s*c+a,k=Math.cos(D),O=Math.sin(D);L.x=w*O,L.y=m*y,L.z=w*k,h.push(L.x,L.y,L.z),f.push(0,y,0),E.x=k*.5+.5,E.y=O*.5*y+.5,d.push(E.x,E.y),g++}for(let T=0;T<s;T++){let C=b+T,D=S+T;v===!0?u.push(D,D+1,C):u.push(D+1,D,C),I+=3}l.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rc=class i extends et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new V,v=new V,b=new V;for(let E=0;E<t.length;E+=3)d(t[E+0],_),d(t[E+1],v),d(t[E+2],b),c(_,v,b,M)}function c(M,_,v,b){let E=b+1,L=[];for(let I=0;I<=E;I++){L[I]=[];let w=M.clone().lerp(v,I/E),y=_.clone().lerp(v,I/E),S=E-I;for(let T=0;T<=S;T++)T===0&&I===E?L[I][T]=w:L[I][T]=w.clone().lerp(y,T/S)}for(let I=0;I<E;I++)for(let w=0;w<2*(E-I)-1;w++){let y=Math.floor(w/2);w%2===0?(f(L[I][y+1]),f(L[I+1][y]),f(L[I][y])):(f(L[I][y+1]),f(L[I+1][y+1]),f(L[I+1][y]))}}function l(M){let _=new V;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let M=new V;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let v=m(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;o.push(v,1-b)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){let _=o[M+0],v=o[M+2],b=o[M+4],E=Math.max(_,v,b),L=Math.min(_,v,b);E>.9&&L<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){let v=M*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let M=new V,_=new V,v=new V,b=new V,E=new Ee,L=new Ee,I=new Ee;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(o[y+0],o[y+1]),L.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),b.copy(M).add(_).add(v).divideScalar(3);let S=m(b);x(E,y+0,M,S),x(L,y+2,_,S),x(I,y+4,v,S)}}function x(M,_,v,b){b<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ee:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,c=new Ye;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ur=class extends Dr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Wa=new V,wh=new nu,Sh=new nu,Th=new nu,Nn=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),wh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),Sh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),Th.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Sh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Th.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(wh.calc(c),Sh.calc(c),Th.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function L0(i,e){let t=1-i;return t*t*e}function D0(i,e){return 2*(1-i)*i*e}function U0(i,e){return i*i*e}function Mo(i,e,t,n){return L0(i,e)+D0(i,t)+U0(i,n)}function F0(i,e){let t=1-i;return t*t*t*e}function N0(i,e){let t=1-i;return 3*t*t*i*e}function B0(i,e){return 3*(1-i)*i*i*e}function O0(i,e){return i*i*i*e}function bo(i,e,t,n,s){return F0(i,e)+N0(i,t)+B0(i,n)+O0(i,s)}var No=class extends wn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends wn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y),bo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends wn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends wn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends wn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends wn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y),Mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Cf(a,c.x,l.x,u.x,h.x),Cf(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:Ur,CatmullRomCurve3:Nn,CubicBezierCurve:No,CubicBezierCurve3:oc,EllipseCurve:Dr,LineCurve:Bo,LineCurve3:ac,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:ko,SplineCurve:Os}),lc=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cc[s.type]().fromJSON(s))}return this}},dn=class extends lc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oo(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new No(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Os(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Dr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dt=class extends dn{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dn().fromJSON(s))}return this}};function k0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=W0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return zo(r,o,t,a,c,l,0),o}function Sd(i,e,t,n,s){let r;if(s===tg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=If(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=If(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(Vo(r),r=r.next),r}function ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&J0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?H0(i,n,s,r):z0(i)){e.push(c.i,i.i,l.i),Vo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=V0(ks(i),e),zo(i,e,t,n,s,r,2)):o===2&&G0(i,e,t,n,s,r):zo(ks(i),e,t,n,s,r,1);break}}}function z0(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&vo(s,a,r,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function H0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),p=Uh(d,g,e,t,n),M=Uh(x,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&vo(a,u,c,h,l,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vo(a,u,c,h,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&vo(a,u,c,h,l,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&vo(a,u,c,h,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function V0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fr(n,s)&&Ad(n,t,t.next,s)&&Ho(n,s)&&Ho(s,n)&&(e.push(n.i,t.i,s.i),Vo(t),Vo(t.next),t=i=s),t=t.next}while(t!==i);return ks(t)}function G0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j0(o,a)){let c=Rd(o,a);o=ks(o,o.next),c=ks(c,c.next),zo(o,e,t,n,s,r,0),zo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function W0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Sd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(K0(l))}s.sort(X0);for(let r=0;r<s.length;r++)t=q0(s[r],t);return t}function X0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function q0(i,e){let t=Y0(i,e);if(!t)return e;let n=Rd(t,i);return ks(n,n.next),ks(t,t.next)}function Y0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,t))return t;do{if(Fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Td(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ho(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Z0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Z0(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function J0(i,e,t,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$0(s)}function $0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Uh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function K0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Td(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function vo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Td(i,e,t,n,s,r,o,a)}function j0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Q0(i,e)&&(Ho(i,e)&&Ho(e,i)&&eg(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Fr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function Ad(i,e,t,n){let s=qa(Nt(i,e,t)),r=qa(Nt(i,e,n)),o=qa(Nt(t,n,i)),a=qa(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Xa(i,t,e)||r===0&&Xa(i,n,e)||o===0&&Xa(t,i,n)||a===0&&Xa(t,e,n))}function Xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qa(i){return i>0?1:i<0?-1:0}function Q0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ho(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function eg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rd(i,e){let t=Fh(i.i,i.x,i.y),n=Fh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function If(i,e,t,n){let s=Fh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nh=class{static triangulate(e,t,n=2){return k0(e,t,n)}},Qn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pf(e),Lf(n,e);let o=e.length;t.forEach(Pf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Lf(n,t[c]);let a=Nh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pn=class i extends et{constructor(e=new dt([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:ng,_,v=!1,b,E,L,I;p&&(_=p.getSpacedPoints(u),v=!0,f=!1,b=p.computeFrenetFrames(u,!1),E=new V,L=new V,I=new V),f||(m=0,d=0,g=0,x=0);let w=a.extractPoints(l),y=w.shape,S=w.holes;if(!Qn.isClockWise(y)){y=y.reverse();for(let q=0,$=S.length;q<$;q++){let re=S[q];Qn.isClockWise(re)&&(S[q]=re.reverse())}}function C(q){let re=10000000000000001e-36,j=q[0];for(let ae=1;ae<=q.length;ae++){let he=ae%q.length,fe=q[he],_e=fe.x-j.x,Te=fe.y-j.y,F=_e*_e+Te*Te,A=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(j.x),Math.abs(j.y)),G=re*A*A;if(F<=G){q.splice(he,1),ae--;continue}j=fe}}C(y),S.forEach(C);let D=S.length,k=y;for(let q=0;q<D;q++){let $=S[q];y=y.concat($)}function O(q,$,re){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector($,re)}let U=y.length;function R(q,$,re){let j,ae,he,fe=q.x-$.x,_e=q.y-$.y,Te=re.x-q.x,F=re.y-q.y,A=fe*fe+_e*_e,G=fe*F-_e*Te;if(Math.abs(G)>Number.EPSILON){let K=Math.sqrt(A),le=Math.sqrt(Te*Te+F*F),X=$.x-_e/K,pe=$.y+fe/K,ue=re.x-F/le,ie=re.y+Te/le,te=((ue-X)*F-(ie-pe)*Te)/(fe*F-_e*Te);j=X+fe*te-q.x,ae=pe+_e*te-q.y;let ee=j*j+ae*ae;if(ee<=2)return new Ee(j,ae);he=Math.sqrt(ee/2)}else{let K=!1;fe>Number.EPSILON?Te>Number.EPSILON&&(K=!0):fe<-Number.EPSILON?Te<-Number.EPSILON&&(K=!0):Math.sign(_e)===Math.sign(F)&&(K=!0),K?(j=-_e,ae=fe,he=Math.sqrt(A)):(j=fe,ae=_e,he=Math.sqrt(A/2))}return new Ee(j/he,ae/he)}let B=[];for(let q=0,$=k.length,re=$-1,j=q+1;q<$;q++,re++,j++)re===$&&(re=0),j===$&&(j=0),B[q]=R(k[q],k[re],k[j]);let P=[],z,Z=B.concat();for(let q=0,$=D;q<$;q++){let re=S[q];z=[];for(let j=0,ae=re.length,he=ae-1,fe=j+1;j<ae;j++,he++,fe++)he===ae&&(he=0),fe===ae&&(fe=0),z[j]=R(re[j],re[he],re[fe]);P.push(z),Z=Z.concat(z)}let W;if(m===0)W=Qn.triangulateShape(k,S);else{let q=[],$=[];for(let re=0;re<m;re++){let j=re/m,ae=d*Math.cos(j*Math.PI/2),he=g*Math.sin(j*Math.PI/2)+x;for(let fe=0,_e=k.length;fe<_e;fe++){let Te=O(k[fe],B[fe],he);ye(Te.x,Te.y,-ae),j===0&&q.push(Te)}for(let fe=0,_e=D;fe<_e;fe++){let Te=S[fe];z=P[fe];let F=[];for(let A=0,G=Te.length;A<G;A++){let K=O(Te[A],z[A],he);ye(K.x,K.y,-ae),j===0&&F.push(K)}j===0&&$.push(F)}}W=Qn.triangulateShape(q,$)}let Q=W.length,se=g+x;for(let q=0;q<U;q++){let $=f?O(y[q],Z[q],se):y[q];v?(L.copy(b.normals[0]).multiplyScalar($.x),E.copy(b.binormals[0]).multiplyScalar($.y),I.copy(_[0]).add(L).add(E),ye(I.x,I.y,I.z)):ye($.x,$.y,0)}for(let q=1;q<=u;q++)for(let $=0;$<U;$++){let re=f?O(y[$],Z[$],se):y[$];v?(L.copy(b.normals[q]).multiplyScalar(re.x),E.copy(b.binormals[q]).multiplyScalar(re.y),I.copy(_[q]).add(L).add(E),ye(I.x,I.y,I.z)):ye(re.x,re.y,h/u*q)}for(let q=m-1;q>=0;q--){let $=q/m,re=d*Math.cos($*Math.PI/2),j=g*Math.sin($*Math.PI/2)+x;for(let ae=0,he=k.length;ae<he;ae++){let fe=O(k[ae],B[ae],j);ye(fe.x,fe.y,h+re)}for(let ae=0,he=S.length;ae<he;ae++){let fe=S[ae];z=P[ae];for(let _e=0,Te=fe.length;_e<Te;_e++){let F=O(fe[_e],z[_e],j);v?ye(F.x,F.y+_[u-1].y,_[u-1].x+re):ye(F.x,F.y,h+re)}}}Y(),ne();function Y(){let q=s.length/3;if(f){let $=0,re=U*$;for(let j=0;j<Q;j++){let ae=W[j];Ae(ae[2]+re,ae[1]+re,ae[0]+re)}$=u+m*2,re=U*$;for(let j=0;j<Q;j++){let ae=W[j];Ae(ae[0]+re,ae[1]+re,ae[2]+re)}}else{for(let $=0;$<Q;$++){let re=W[$];Ae(re[2],re[1],re[0])}for(let $=0;$<Q;$++){let re=W[$];Ae(re[0]+U*u,re[1]+U*u,re[2]+U*u)}}n.addGroup(q,s.length/3-q,0)}function ne(){let q=s.length/3,$=0;me(k,$),$+=k.length;for(let re=0,j=S.length;re<j;re++){let ae=S[re];me(ae,$),$+=ae.length}n.addGroup(q,s.length/3-q,1)}function me(q,$){let re=q.length;for(;--re>=0;){let j=re,ae=re-1;ae<0&&(ae=q.length-1);for(let he=0,fe=u+m*2;he<fe;he++){let _e=U*he,Te=U*(he+1),F=$+j+_e,A=$+ae+_e,G=$+ae+Te,K=$+j+Te;De(F,A,G,K)}}}function ye(q,$,re){c.push(q),c.push($),c.push(re)}function Ae(q,$,re){Xe(q),Xe($),Xe(re);let j=s.length/3,ae=M.generateTopUV(n,s,j-3,j-2,j-1);N(ae[0]),N(ae[1]),N(ae[2])}function De(q,$,re,j){Xe(q),Xe($),Xe(j),Xe($),Xe(re),Xe(j);let ae=s.length/3,he=M.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);N(he[0]),N(he[1]),N(he[3]),N(he[1]),N(he[2]),N(he[3])}function Xe(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function N(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ig(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cc[s.type]().fromJSON(s)),new i(n,e.options)}},ng={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ee(r,o),new Ee(a,c),new Ee(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-h),new Ee(f,1-g),new Ee(x,1-p)]:[new Ee(a,1-c),new Ee(u,1-h),new Ee(d,1-g),new Ee(m,1-p)]}};function ig(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pi=class i extends et{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new V,f=new Ee,d=new V,g=new V,x=new V,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let _=n+M*u*s,v=Math.sin(_),b=Math.cos(_);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*v,h.y=e[E].y,h.z=e[E].x*b,o.push(h.x,h.y,h.z),f.x=M/t,f.y=E/(e.length-1),a.push(f.x,f.y);let L=c[3*E+0]*v,I=c[3*E+1],w=c[3*E+0]*b;l.push(L,I,w)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let v=_+M*e.length,b=v,E=v+e.length,L=v+e.length+1,I=v+1;r.push(b,E,I),r.push(L,I,E)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Go=class i extends rc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yt=class i extends et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*f-o;for(let _=0;_<l;_++){let v=_*h-r;g.push(v,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,v=M+l*(p+1),b=M+1+l*(p+1),E=M+1+l*p;d.push(_,v,E),d.push(v,b,E)}this.setIndex(d),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zs=class i extends et{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new V,g=new Ee;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,_=M,v=M+n+1,b=M+n+2,E=M+1;a.push(_,v,E),a.push(v,b,E)}}this.setIndex(a),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},mi=class i extends et{constructor(e=new dt([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Qn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];Qn.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=Qn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){let M=x[m],_=M[0]+h,v=M[1]+h,b=M[2]+h;n.push(_,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function sg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var qt=class i extends et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new V,f=new V,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let E=b/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-_),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let _=u[p][M+1],v=u[p][M],b=u[p+1][M],E=u[p+1][M+1];(p!==0||o>0)&&d.push(_,v,E),(p!==n-1||c<Math.PI)&&d.push(v,b,E)}this.setIndex(d),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tn=class i extends et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new V,h=new V,f=new V;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Sn=class i extends et{constructor(e=new ko(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new Ee,u=new V,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),M(),p()}function m(_){u=e.getPointAt(_/t,u);let v=o.normals[_],b=o.binormals[_];for(let E=0;E<=s;E++){let L=E/s*Math.PI*2,I=Math.sin(L),w=-Math.cos(L);c.x=w*v.x+I*b.x,c.y=w*v.y+I*b.y,c.z=w*v.z+I*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let b=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),L=(s+1)*_+v,I=(s+1)*(_-1)+v;g.push(b,E,I),g.push(E,L,I)}}function M(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new cc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ke=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hc=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=e,a=2*t-n;break;case Ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:o=e,c=2*n-t;break;case Ph:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+M*o[l+b]+_*o[c+b]+v*o[h+b];return r}},dc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},pc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&rg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=ja;var ps=class extends Wn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Eo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};mc.prototype.ValueTypeName="color";var gc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};gc.prototype.ValueTypeName="number";var xc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Wn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Eo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};vc.prototype.ValueTypeName="vector";var yc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cd=new yc,_c=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vs=class extends Nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ah=new Ye,Df=new V,Uf=new V,Mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uf),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ff=new Ye,xo=new V,Rh=new V,Bh=class extends Mc{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(xo),Rh.copy(n.position),Rh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rh),n.updateMatrixWorld(),s.makeTranslation(-xo.x,-xo.y,-xo.z),Ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff,n.coordinateSystem,n.reversedDepth)}},Ti=class extends Nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gs=class extends Po{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends Mc{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var iu="\\[\\]\\.:\\/",og=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",ag="[^"+iu.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",su),lg=/(WCOD+)?/.source.replace("WCOD",ag),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),fg=new RegExp("^"+cg+lg+hg+ug+"$"),dg=["material","materials","bones","map"],kh=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){let t=fg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=kh;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);function ru(i,e,t,n){let s=pg(n);switch(t){case Zh:return i*e;case Oc:return i*e/s.components*s.byteLength;case kc:return i*e/s.components*s.byteLength;case $h:return i*e*2/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Hc:return i*e*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Xc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Wc:return Math.max(i,8)*Math.max(e,8)/2;case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pg(i){switch(i){case gi:case Wh:return{byteLength:1,components:1};case Br:case Xh:case Ri:return{byteLength:2,components:1};case Nc:case Bc:return{byteLength:2,components:4};case gs:case Fc:case xi:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,M1=`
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,Qx=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:bg,alphahash_pars_fragment:Eg,alphamap_fragment:wg,alphamap_pars_fragment:Sg,alphatest_fragment:Tg,alphatest_pars_fragment:Ag,aomap_fragment:Rg,aomap_pars_fragment:Cg,batching_pars_vertex:Ig,batching_vertex:Pg,begin_vertex:Lg,beginnormal_vertex:Dg,bsdfs:Ug,iridescence_fragment:Fg,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:kg,clipping_planes_vertex:zg,color_fragment:Hg,color_pars_fragment:Vg,color_pars_vertex:Gg,color_vertex:Wg,common:Xg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:$g,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:e1,envmap_common_pars_fragment:t1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:s1,fog_vertex:r1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:c1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:h1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:x1,lights_phong_pars_fragment:v1,lights_physical_fragment:y1,lights_physical_pars_fragment:_1,lights_fragment_begin:M1,lights_fragment_maps:b1,lights_fragment_end:E1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:A1,map_fragment:R1,map_pars_fragment:C1,map_particle_fragment:I1,map_particle_pars_fragment:P1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:U1,morphcolor_vertex:F1,morphnormal_vertex:N1,morphtarget_pars_vertex:B1,morphtarget_vertex:O1,normal_fragment_begin:k1,normal_fragment_maps:z1,normal_pars_fragment:H1,normal_pars_vertex:V1,normal_vertex:G1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:J1,packing:$1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:ex,roughnessmap_fragment:tx,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:ax,skinning_pars_vertex:cx,skinning_vertex:lx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:fx,tonemapping_fragment:dx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:vx,uv_vertex:yx,worldpos_vertex:_x,background_vert:Mx,background_frag:bx,backgroundCube_vert:Ex,backgroundCube_frag:wx,cube_vert:Sx,cube_frag:Tx,depth_vert:Ax,depth_frag:Rx,distanceRGBA_vert:Cx,distanceRGBA_frag:Ix,equirect_vert:Px,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Ux,meshbasic_vert:Fx,meshbasic_frag:Nx,meshlambert_vert:Bx,meshlambert_frag:Ox,meshmatcap_vert:kx,meshmatcap_frag:zx,meshnormal_vert:Hx,meshnormal_frag:Vx,meshphong_vert:Gx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:Zx,points_vert:Jx,points_frag:$x,shadow_vert:Kx,shadow_frag:jx,sprite_vert:Qx,sprite_frag:ev},Be={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ci={basic:{uniforms:mn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:mn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:mn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:mn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:mn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:mn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:mn([Be.points,Be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:mn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:mn([Be.common,Be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:mn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:mn([Be.sprite,Be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:mn([Be.common,Be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:mn([Be.lights,Be.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ci.physical={uniforms:mn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var vl={r:0,b:0,g:0},Js=new fn,tv=new Ye;function nv(i,e,t,n,s,r,o){let a=new Oe(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=g(_);b===null?p(a,c):b&&b.isColor&&(p(b,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Zo)?(u===void 0&&(u=new Ve(new rt(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Zs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Js.copy(v.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(Js)),u.material.toneMapped=ut.getTransfer(b.colorSpace)!==pt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ve(new yt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Zs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ut.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(vl,tu(i)),n.buffers.color.setClear(vl.r,vl.g,vl.b,v,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:M}}function iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,S,T,C,D){let k=!1,O=h(C,T,S);r!==O&&(r=O,l(r.object)),k=d(y,C,T,D),k&&g(y,C,T,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(y,S,T,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,S,T){let C=T.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let k=D[S.id];k===void 0&&(k={},D[S.id]=k);let O=k[C];return O===void 0&&(O=f(c()),k[C]=O),O}function f(y){let S=[],T=[],C=[];for(let D=0;D<t;D++)S[D]=0,T[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:T,attributeDivisors:C,object:y,attributes:{},index:null}}function d(y,S,T,C){let D=r.attributes,k=S.attributes,O=0,U=T.getAttributes();for(let R in U)if(U[R].location>=0){let P=D[R],z=k[R];if(z===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),P===void 0||P.attribute!==z||z&&P.data!==z.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function g(y,S,T,C){let D={},k=S.attributes,O=0,U=T.getAttributes();for(let R in U)if(U[R].location>=0){let P=k[R];P===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(P=y.instanceColor));let z={};z.attribute=P,P&&P.data&&(z.data=P.data),D[R]=z,O++}r.attributes=D,r.attributesNum=O,r.index=C}function x(){let y=r.newAttributes;for(let S=0,T=y.length;S<T;S++)y[S]=0}function m(y){p(y,0)}function p(y,S){let T=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;T[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),D[y]!==S&&(i.vertexAttribDivisor(y,S),D[y]=S)}function M(){let y=r.newAttributes,S=r.enabledAttributes;for(let T=0,C=S.length;T<C;T++)S[T]!==y[T]&&(i.disableVertexAttribArray(T),S[T]=0)}function _(y,S,T,C,D,k,O){O===!0?i.vertexAttribIPointer(y,S,T,D,k):i.vertexAttribPointer(y,S,T,C,D,k)}function v(y,S,T,C){x();let D=C.attributes,k=T.getAttributes(),O=S.defaultAttributeValues;for(let U in k){let R=k[U];if(R.location>=0){let B=D[U];if(B===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),B!==void 0){let P=B.normalized,z=B.itemSize,Z=e.get(B);if(Z===void 0)continue;let W=Z.buffer,Q=Z.type,se=Z.bytesPerElement,Y=Q===i.INT||Q===i.UNSIGNED_INT||B.gpuType===Fc;if(B.isInterleavedBufferAttribute){let ne=B.data,me=ne.stride,ye=B.offset;if(ne.isInstancedInterleavedBuffer){for(let Ae=0;Ae<R.locationSize;Ae++)p(R.location+Ae,ne.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ae=0;Ae<R.locationSize;Ae++)m(R.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ae=0;Ae<R.locationSize;Ae++)_(R.location+Ae,z/R.locationSize,Q,P,me*se,(ye+z/R.locationSize*Ae)*se,Y)}else{if(B.isInstancedBufferAttribute){for(let ne=0;ne<R.locationSize;ne++)p(R.location+ne,B.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ne=0;ne<R.locationSize;ne++)m(R.location+ne);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ne=0;ne<R.locationSize;ne++)_(R.location+ne,z/R.locationSize,Q,P,z*se,z/R.locationSize*ne*se,Y)}}else if(O!==void 0){let P=O[U];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(R.location,P);break;case 3:i.vertexAttrib3fv(R.location,P);break;case 4:i.vertexAttrib4fv(R.location,P);break;default:i.vertexAttrib1fv(R.location,P)}}}}M()}function b(){I();for(let y in n){let S=n[y];for(let T in S){let C=S[T];for(let D in C)u(C[D].object),delete C[D];delete S[T]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let T in S){let C=S[T];for(let D in C)u(C[D].object),delete C[D];delete S[T]}delete n[y.id]}function L(y){for(let S in n){let T=n[S];if(T[y.id]===void 0)continue;let C=T[y.id];for(let D in C)u(C[D].object),delete C[D];delete T[y.id]}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function sv(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==ei&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let I=L===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==gi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==xi&&!I)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:E}}function ov(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,_=M*4,v=p.clippingState||null;c.value=v,v=u(g,f,_,d);for(let b=0;b!==_;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function av(i){let e=new WeakMap;function t(o,a){return a===Lc?o.mapping=Xs:a===Dc&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Dc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new sc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Hr=4,Id=[.125,.215,.35,.446,.526,.582],js=20,ou=new Gs,Pd=new Oe,au=null,cu=0,lu=0,hu=!1,Ks=(1+Math.sqrt(5))/2,zr=1/Ks,Ld=[new V(-Ks,zr,0),new V(Ks,zr,0),new V(-zr,0,Ks),new V(zr,0,Ks),new V(0,Ks,-zr),new V(0,Ks,zr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],cv=new V,Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cv}=r;au=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),lu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(au,cu,lu),this._renderer.xr.enabled=hu,e.scissorTest=!1,yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),au=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),lu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:Ri,format:ei,colorSpace:Fs,depthBuffer:!1},s=Dd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lv(r)),this._blurMaterial=hv(r,e,t)}return s}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,ou)}_sceneToCubeUV(e,t,n,s,r){let c=new Ht(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Pd),h.toneMapping=qi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new At({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new Ve(new rt,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Pd),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let b=this._cubeSize;yl(s,v*b,_>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;yl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ou)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ld[(s-r-1)%Ld.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ve(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*js-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let p=[],M=0;for(let L=0;L<js;++L){let I=L/x,w=Math.exp(-I*I/2);p.push(w),L===0?M+=w:L<m&&(M+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],b=3*v*(s>_-Hr?s-_+Hr:0),E=4*(this._cubeSize-v);yl(t,b,E,3*v,2*v),c.setRenderTarget(t),c.render(h,ou)}};function lv(i){let e=[],t=[],n=[],s=i,r=i-Hr+1+Id.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Hr?c=Id[o-i+Hr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let L=E%3*2/3-1,I=E>2?0:-1,w=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];M.set(w,x*g*E),_.set(f,m*g*E);let y=[E,E,E,E,E,E];v.set(y,p*g*E)}let b=new et;b.setAttribute("position",new Qe(M,x)),b.setAttribute("uv",new Qe(_,m)),b.setAttribute("faceIndex",new Qe(v,p)),e.push(b),s>Hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dd(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hv(i,e,t){let n=new Float32Array(js),s=new V(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ud(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_u(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Fd(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function _u(){return`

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
	`}function uv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Lc||c===Dc,u=c===Xs||c===qs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Gr(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Gr(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dv(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let _=0,v=M.length;_<v;_+=3){let b=M[_+0],E=M[_+1],L=M[_+2];f.push(b,E,E,L,L,b)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){let b=_+0,E=_+1,L=_+2;f.push(b,E,E,L,L,b)}}else return;let m=new(eu(f)?Io:Co)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function pv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function mv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gv(i,e,t){let n=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*h),L=new Ao(E,v,b,h);L.type=xi,L.needsUpdate=!0;let I=_*4;for(let y=0;y<h;y++){let S=m[y],T=p[y],C=M[y],D=v*b*4*y;for(let k=0;k<S.count;k++){let O=k*I;d===!0&&(s.fromBufferAttribute(S,k),E[D+O+0]=s.x,E[D+O+1]=s.y,E[D+O+2]=s.z,E[D+O+3]=0),g===!0&&(s.fromBufferAttribute(T,k),E[D+O+4]=s.x,E[D+O+5]=s.y,E[D+O+6]=s.z,E[D+O+7]=0),x===!0&&(s.fromBufferAttribute(C,k),E[D+O+8]=s.x,E[D+O+9]=s.y,E[D+O+10]=s.z,E[D+O+11]=C.itemSize===4?s.w:1)}}f={count:h,texture:L,size:new Ee(v,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ep=new En,Nd=new Do(1,1),tp=new Ao,np=new tc,ip=new Lo,Bd=[],Od=[],kd=new Float32Array(16),zd=new Float32Array(9),Hd=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bl(i,e){let t=Od[e];t===void 0&&(t=new Int32Array(e),Od[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),Zt(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),Zt(t,n)}}function wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),Zt(t,n)}}function Sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nd.compareFunction=Kh,r=Nd):r=ep,t.setTexture2D(e||r,s)}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||np,s)}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ip,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tp,s)}function Bv(i){switch(i){case 5126:return vv;case 35664:return yv;case 35665:return _v;case 35666:return Mv;case 35674:return bv;case 35675:return Ev;case 35676:return wv;case 5124:case 35670:return Sv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Ov(i,e){i.uniform1fv(this.addr,e)}function kv(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function zv(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hv(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vv(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gv(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wv(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xv(i,e){i.uniform1iv(this.addr,e)}function qv(i,e){i.uniform2iv(this.addr,e)}function Yv(i,e){i.uniform3iv(this.addr,e)}function Zv(i,e){i.uniform4iv(this.addr,e)}function Jv(i,e){i.uniform1uiv(this.addr,e)}function $v(i,e){i.uniform2uiv(this.addr,e)}function Kv(i,e){i.uniform3uiv(this.addr,e)}function jv(i,e){i.uniform4uiv(this.addr,e)}function Qv(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ep,r[o])}function ey(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||np,r[o])}function ty(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ip,r[o])}function ny(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tp,r[o])}function iy(i){switch(i){case 5126:return Ov;case 35664:return kv;case 35665:return zv;case 35666:return Hv;case 35674:return Vv;case 35675:return Gv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return $v;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bv(t.type)}},du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iy(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function Vd(i,e){i.seq.push(e),i.map[e.id]=e}function sy(i,e,t){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),o=uu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vd(t,l===void 0?new fu(a,i,e):new du(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new pu(a),Vd(t,h)),t=h}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);sy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ry=37297,oy=0;function ay(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wd=new nt;function cy(i){ut._getMatrix(Wd,ut.workingColorSpace,i);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ay(i.getShaderSource(e),a)}else return r}function ly(i,e){let t=cy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hy(i,e){let t;switch(e){case rd:t="Linear";break;case od:t="Reinhard";break;case ad:t="Cineon";break;case cd:t="ACESFilmic";break;case Pc:t="AgX";break;case hd:t="Neutral";break;case ld:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new V;function uy(){ut.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function dy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function py(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(my,xy)}var gy=new Map;function xy(i,e){let t=it[e];if(t===void 0){let n=gy.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mu(t)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(vy,yy)}function yy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _y(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function My(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case Zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function by(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ey(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case id:e="ENVMAP_BLENDING_MIX";break;case sd:e="ENVMAP_BLENDING_ADD";break}return e}function wy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=_y(t),l=My(t),u=by(t),h=Ey(t),f=wy(t),d=fy(t),g=dy(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?it.tonemapping_pars_fragment:"",t.toneMapping!==qi?hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ly("linearToOutputTexel",t.outputColorSpace),uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=mu(o),o=qd(o,t),o=Yd(o,t),a=mu(a),a=qd(a,t),a=Yd(a,t),o=Zd(o),a=Zd(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,v=M+p+a,b=Gd(s,s.VERTEX_SHADER,_),E=Gd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(S){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(E)||"",k=T.trim(),O=C.trim(),U=D.trim(),R=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,E);else{let P=Xd(s,b,"vertex"),z=Xd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+k+`
`+P+`
`+z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||U==="")&&(B=!1);B&&(S.diagnostics={runnable:R,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(b),s.deleteShader(E),I=new Vr(s,x),w=py(s,x)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ry)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var Ty=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=Ty++,this.code=e,this.usedTimes=0}};function Ay(i,e,t,n,s,r,o){let a=new Ro,c=new gu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,y,S,T,C){let D=T.fog,k=C.geometry,O=w.isMeshStandardMaterial?T.environment:null,U=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),R=U&&U.mapping===Zo?U.image.height:null,B=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let P=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,z=P!==void 0?P.length:0,Z=0;k.morphAttributes.position!==void 0&&(Z=1),k.morphAttributes.normal!==void 0&&(Z=2),k.morphAttributes.color!==void 0&&(Z=3);let W,Q,se,Y;if(B){let Ze=Ci[B];W=Ze.vertexShader,Q=Ze.fragmentShader}else W=w.vertexShader,Q=w.fragmentShader,c.update(w),se=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);let ne=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),ye=C.isInstancedMesh===!0,Ae=C.isBatchedMesh===!0,De=!!w.map,Xe=!!w.matcap,N=!!U,q=!!w.aoMap,$=!!w.lightMap,re=!!w.bumpMap,j=!!w.normalMap,ae=!!w.displacementMap,he=!!w.emissiveMap,fe=!!w.metalnessMap,_e=!!w.roughnessMap,Te=w.anisotropy>0,F=w.clearcoat>0,A=w.dispersion>0,G=w.iridescence>0,K=w.sheen>0,le=w.transmission>0,X=Te&&!!w.anisotropyMap,pe=F&&!!w.clearcoatMap,ue=F&&!!w.clearcoatNormalMap,ie=F&&!!w.clearcoatRoughnessMap,te=G&&!!w.iridescenceMap,ee=G&&!!w.iridescenceThicknessMap,de=K&&!!w.sheenColorMap,xe=K&&!!w.sheenRoughnessMap,Re=!!w.specularMap,Se=!!w.specularColorMap,Ue=!!w.specularIntensityMap,J=le&&!!w.transmissionMap,Me=le&&!!w.thicknessMap,Ce=!!w.gradientMap,Fe=!!w.alphaMap,we=w.alphaTest>0,be=!!w.alphaHash,Ie=!!w.extensions,Le=qi;w.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Le=i.toneMapping);let We={shaderID:B,shaderType:w.type,shaderName:w.name,vertexShader:W,fragmentShader:Q,defines:w.defines,customVertexShaderID:se,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&C._colorsTexture!==null,instancing:ye,instancingColor:ye&&C.instanceColor!==null,instancingMorph:ye&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Fs,alphaToCoverage:!!w.alphaToCoverage,map:De,matcap:Xe,envMap:N,envMapMode:N&&U.mapping,envMapCubeUVHeight:R,aoMap:q,lightMap:$,bumpMap:re,normalMap:j,displacementMap:f&&ae,emissiveMap:he,normalMapObjectSpace:j&&w.normalMapType===pd,normalMapTangentSpace:j&&w.normalMapType===gl,metalnessMap:fe,roughnessMap:_e,anisotropy:Te,anisotropyMap:X,clearcoat:F,clearcoatMap:pe,clearcoatNormalMap:ue,clearcoatRoughnessMap:ie,dispersion:A,iridescence:G,iridescenceMap:te,iridescenceThicknessMap:ee,sheen:K,sheenColorMap:de,sheenRoughnessMap:xe,specularMap:Re,specularColorMap:Se,specularIntensityMap:Ue,transmission:le,transmissionMap:J,thicknessMap:Me,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===Ds&&w.alphaToCoverage===!1,alphaMap:Fe,alphaTest:we,alphaHash:be,combine:w.combine,mapUv:De&&x(w.map.channel),aoMapUv:q&&x(w.aoMap.channel),lightMapUv:$&&x(w.lightMap.channel),bumpMapUv:re&&x(w.bumpMap.channel),normalMapUv:j&&x(w.normalMap.channel),displacementMapUv:ae&&x(w.displacementMap.channel),emissiveMapUv:he&&x(w.emissiveMap.channel),metalnessMapUv:fe&&x(w.metalnessMap.channel),roughnessMapUv:_e&&x(w.roughnessMap.channel),anisotropyMapUv:X&&x(w.anisotropyMap.channel),clearcoatMapUv:pe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(w.sheenRoughnessMap.channel),specularMapUv:Re&&x(w.specularMap.channel),specularColorMapUv:Se&&x(w.specularColorMap.channel),specularIntensityMapUv:Ue&&x(w.specularIntensityMap.channel),transmissionMapUv:J&&x(w.transmissionMap.channel),thicknessMapUv:Me&&x(w.thicknessMap.channel),alphaMapUv:Fe&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(j||Te),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(De||Fe),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:Z,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:De&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:he&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Kt,flipSided:w.side===nn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ie&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&w.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let S in w.defines)y.push(S),y.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(M(y,w),_(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let y=g[w.type],S;if(y){let T=Ci[y];S=xl.clone(T.uniforms)}else S=w.uniforms;return S}function b(w,y){let S;for(let T=0,C=u.length;T<C;T++){let D=u[T];if(D.cacheKey===y){S=D,++S.usedTimes;break}}return S===void 0&&(S=new Sy(i,y,w,r),u.push(S)),S}function E(w){if(--w.usedTimes===0){let y=u.indexOf(w);u[y]=u[u.length-1],u.pop(),w.destroy()}}function L(w){c.remove(w)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:L,programs:u,dispose:I}}function Ry(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $d(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Cy),n.length>1&&n.sort(f||$d),s.length>1&&s.sort(f||$d)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Iy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kd,i.set(n,[o])):s>=r.length?(o=new Kd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Py(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Oe};break;case"SpotLight":t={position:new V,direction:new V,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Ly(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dy=0;function Uy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fy(i){let e=new Py,t=Ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new Ye,o=new Ye;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,_=0,v=0,b=0,E=0,L=0;l.sort(Uy);for(let w=0,y=l.length;w<y;w++){let S=l[w],T=S.color,C=S.intensity,D=S.distance,k=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=T.r*C,h+=T.g*C,f+=T.b*C;else if(S.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(S.sh.coefficients[O],C);L++}else if(S.isDirectionalLight){let O=e.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let U=S.shadow,R=t.get(S);R.shadowIntensity=U.intensity,R.shadowBias=U.bias,R.shadowNormalBias=U.normalBias,R.shadowRadius=U.radius,R.shadowMapSize=U.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=S.shadow.matrix,M++}n.directional[d]=O,d++}else if(S.isSpotLight){let O=e.get(S);O.position.setFromMatrixPosition(S.matrixWorld),O.color.copy(T).multiplyScalar(C),O.distance=D,O.coneCos=Math.cos(S.angle),O.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),O.decay=S.decay,n.spot[x]=O;let U=S.shadow;if(S.map&&(n.spotLightMap[b]=S.map,b++,U.updateMatrices(S),S.castShadow&&E++),n.spotLightMatrix[x]=U.matrix,S.castShadow){let R=t.get(S);R.shadowIntensity=U.intensity,R.shadowBias=U.bias,R.shadowNormalBias=U.normalBias,R.shadowRadius=U.radius,R.shadowMapSize=U.mapSize,n.spotShadow[x]=R,n.spotShadowMap[x]=k,v++}x++}else if(S.isRectAreaLight){let O=e.get(S);O.color.copy(T).multiplyScalar(C),O.halfWidth.set(S.width*.5,0,0),O.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=O,m++}else if(S.isPointLight){let O=e.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity),O.distance=S.distance,O.decay=S.decay,S.castShadow){let U=S.shadow,R=t.get(S);R.shadowIntensity=U.intensity,R.shadowBias=U.bias,R.shadowNormalBias=U.normalBias,R.shadowRadius=U.radius,R.shadowMapSize=U.mapSize,R.shadowCameraNear=U.camera.near,R.shadowCameraFar=U.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=S.shadow.matrix,_++}n.point[g]=O,g++}else if(S.isHemisphereLight){let O=e.get(S);O.skyColor.copy(S.color).multiplyScalar(C),O.groundColor.copy(S.groundColor).multiplyScalar(C),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==b||I.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=b,I.numLightProbes=L,n.version=Dy++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function jd(i){let e=new Fy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ny(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jd(i),e.set(s,[a])):r>=o.length?(a=new jd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`;function ky(i,e,t){let n=new Lr,s=new Ee,r=new Ee,o=new at,a=new hc({depthPacking:dd}),c=new uc,l={},u=t.maxTextureSize,h={[Hi]:nn,[nn]:Hi,[Kt]:Kt},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:By,fragmentShader:Oy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new et;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let p=this.type;this.render=function(E,L,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Xi),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let C=p!==Ai&&this.type===Ai,D=p===Ai&&this.type!==Ai;for(let k=0,O=E.length;k<O;k++){let U=E[k],R=U.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let B=R.getFrameExtents();if(s.multiply(B),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,R.mapSize.y=r.y)),R.map===null||C===!0||D===!0){let z=this.type!==Ai?{minFilter:Dn,magFilter:Dn}:{};R.map!==null&&R.map.dispose(),R.map=new Un(s.x,s.y,z),R.map.texture.name=U.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let P=R.getViewportCount();for(let z=0;z<P;z++){let Z=R.getViewport(z);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),T.viewport(o),R.updateMatrices(U,z),n=R.getFrustum(),v(L,I,R.camera,U,this.type)}R.isPointLightShadow!==!0&&this.type===Ai&&M(R,I),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,S)};function M(E,L){let I=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,I,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,I,d,x,null)}function _(E,L,I,w){let y=null,S=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)y=S;else if(y=I.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let T=y.uuid,C=L.uuid,D=l[T];D===void 0&&(D={},l[T]=D);let k=D[C];k===void 0&&(k=y.clone(),D[C]=k,L.addEventListener("dispose",b)),y=k}if(y.visible=L.visible,y.wireframe=L.wireframe,w===Ai?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:h[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let T=i.properties.get(y);T.light=I}return y}function v(E,L,I,w,y){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Ai)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let C=e.update(E),D=E.material;if(Array.isArray(D)){let k=C.groups;for(let O=0,U=k.length;O<U;O++){let R=k[O],B=D[R.materialIndex];if(B&&B.visible){let P=_(E,B,w,y);E.onBeforeShadow(i,E,L,I,C,P,R),i.renderBufferDirect(I,null,C,P,E,R),E.onAfterShadow(i,E,L,I,C,P,R)}}}else if(D.visible){let k=_(E,D,w,y);E.onBeforeShadow(i,E,L,I,C,k,null),i.renderBufferDirect(I,null,C,k,E,null),E.onAfterShadow(i,E,L,I,C,k,null)}}let T=E.children;for(let C=0,D=T.length;C<D;C++)v(T[C],L,I,w,y)}function b(E){E.target.removeEventListener("dispose",b);for(let I in l){let w=l[I],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var zy={[Ec]:wc,[Sc]:Rc,[Tc]:Cc,[Us]:Ac,[wc]:Ec,[Rc]:Sc,[Cc]:Tc,[Ac]:Us};function Hy(i,e){function t(){let J=!1,Me=new at,Ce=null,Fe=new at(0,0,0,0);return{setMask:function(we){Ce!==we&&!J&&(i.colorMask(we,we,we,we),Ce=we)},setLocked:function(we){J=we},setClear:function(we,be,Ie,Le,We){We===!0&&(we*=Le,be*=Le,Ie*=Le),Me.set(we,be,Ie,Le),Fe.equals(Me)===!1&&(i.clearColor(we,be,Ie,Le),Fe.copy(Me))},reset:function(){J=!1,Ce=null,Fe.set(-1,0,0,0)}}}function n(){let J=!1,Me=!1,Ce=null,Fe=null,we=null;return{setReversed:function(be){if(Me!==be){let Ie=e.get("EXT_clip_control");be?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Me=be;let Le=we;we=null,this.setClear(Le)}},getReversed:function(){return Me},setTest:function(be){be?ne(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(be){Ce!==be&&!J&&(i.depthMask(be),Ce=be)},setFunc:function(be){if(Me&&(be=zy[be]),Fe!==be){switch(be){case Ec:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=be}},setLocked:function(be){J=be},setClear:function(be){we!==be&&(Me&&(be=1-be),i.clearDepth(be),we=be)},reset:function(){J=!1,Ce=null,Fe=null,we=null,Me=!1}}}function s(){let J=!1,Me=null,Ce=null,Fe=null,we=null,be=null,Ie=null,Le=null,We=null;return{setTest:function(Ze){J||(Ze?ne(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(Ze){Me!==Ze&&!J&&(i.stencilMask(Ze),Me=Ze)},setFunc:function(Ze,Mt,Dt){(Ce!==Ze||Fe!==Mt||we!==Dt)&&(i.stencilFunc(Ze,Mt,Dt),Ce=Ze,Fe=Mt,we=Dt)},setOp:function(Ze,Mt,Dt){(be!==Ze||Ie!==Mt||Le!==Dt)&&(i.stencilOp(Ze,Mt,Dt),be=Ze,Ie=Mt,Le=Dt)},setLocked:function(Ze){J=Ze},setClear:function(Ze){We!==Ze&&(i.clearStencil(Ze),We=Ze)},reset:function(){J=!1,Me=null,Ce=null,Fe=null,we=null,be=null,Ie=null,Le=null,We=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,b=null,E=null,L=new Oe(0,0,0),I=0,w=!1,y=null,S=null,T=null,C=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,U=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(R)[1]),O=U>=1):R.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),O=U>=2);let B=null,P={},z=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),W=new at().fromArray(z),Q=new at().fromArray(Z);function se(J,Me,Ce,Fe){let we=new Uint8Array(4),be=i.createTexture();i.bindTexture(J,be),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<Ce;Ie++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Me+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return be}let Y={};Y[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Us),re(!1),j(zh),ne(i.CULL_FACE),q(Xi);function ne(J){u[J]!==!0&&(i.enable(J),u[J]=!0)}function me(J){u[J]!==!1&&(i.disable(J),u[J]=!1)}function ye(J,Me){return h[J]!==Me?(i.bindFramebuffer(J,Me),h[J]=Me,J===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),J===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ae(J,Me){let Ce=d,Fe=!1;if(J){Ce=f.get(Me),Ce===void 0&&(Ce=[],f.set(Me,Ce));let we=J.textures;if(Ce.length!==we.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ie=we.length;be<Ie;be++)Ce[be]=i.COLOR_ATTACHMENT0+be;Ce.length=we.length,Fe=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ce)}function De(J){return g!==J?(i.useProgram(J),g=J,!0):!1}let Xe={[ds]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};Xe[Vf]=i.MIN,Xe[Gf]=i.MAX;let N={[Wf]:i.ZERO,[Xf]:i.ONE,[qf]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[jf]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function q(J,Me,Ce,Fe,we,be,Ie,Le,We,Ze){if(J===Xi){x===!0&&(me(i.BLEND),x=!1);return}if(x===!1&&(ne(i.BLEND),x=!0),J!==kf){if(J!==m||Ze!==w){if((p!==ds||v!==ds)&&(i.blendEquation(i.FUNC_ADD),p=ds,v=ds),Ze)switch(J){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}M=null,_=null,b=null,E=null,L.set(0,0,0),I=0,m=J,w=Ze}return}we=we||Me,be=be||Ce,Ie=Ie||Fe,(Me!==p||we!==v)&&(i.blendEquationSeparate(Xe[Me],Xe[we]),p=Me,v=we),(Ce!==M||Fe!==_||be!==b||Ie!==E)&&(i.blendFuncSeparate(N[Ce],N[Fe],N[be],N[Ie]),M=Ce,_=Fe,b=be,E=Ie),(Le.equals(L)===!1||We!==I)&&(i.blendColor(Le.r,Le.g,Le.b,We),L.copy(Le),I=We),m=J,w=!1}function $(J,Me){J.side===Kt?me(i.CULL_FACE):ne(i.CULL_FACE);let Ce=J.side===nn;Me&&(Ce=!Ce),re(Ce),J.blending===Ds&&J.transparent===!1?q(Xi):q(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Fe=J.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),he(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(J){y!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),y=J)}function j(J){J!==Nf?(ne(i.CULL_FACE),J!==S&&(J===zh?i.cullFace(i.BACK):J===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),S=J}function ae(J){J!==T&&(O&&i.lineWidth(J),T=J)}function he(J,Me,Ce){J?(ne(i.POLYGON_OFFSET_FILL),(C!==Me||D!==Ce)&&(i.polygonOffset(Me,Ce),C=Me,D=Ce)):me(i.POLYGON_OFFSET_FILL)}function fe(J){J?ne(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function _e(J){J===void 0&&(J=i.TEXTURE0+k-1),B!==J&&(i.activeTexture(J),B=J)}function Te(J,Me,Ce){Ce===void 0&&(B===null?Ce=i.TEXTURE0+k-1:Ce=B);let Fe=P[Ce];Fe===void 0&&(Fe={type:void 0,texture:void 0},P[Ce]=Fe),(Fe.type!==J||Fe.texture!==Me)&&(B!==Ce&&(i.activeTexture(Ce),B=Ce),i.bindTexture(J,Me||Y[J]),Fe.type=J,Fe.texture=Me)}function F(){let J=P[B];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function K(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function le(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ue(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ie(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function te(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ee(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function de(J){W.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),W.copy(J))}function xe(J){Q.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),Q.copy(J))}function Re(J,Me){let Ce=l.get(Me);Ce===void 0&&(Ce=new WeakMap,l.set(Me,Ce));let Fe=Ce.get(J);Fe===void 0&&(Fe=i.getUniformBlockIndex(Me,J.name),Ce.set(J,Fe))}function Se(J,Me){let Fe=l.get(Me).get(J);c.get(Me)!==Fe&&(i.uniformBlockBinding(Me,Fe,J.__bindingPointIndex),c.set(Me,Fe))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,P={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,b=null,E=null,L=new Oe(0,0,0),I=0,w=!1,y=null,S=null,T=null,C=null,D=null,W.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:me,bindFramebuffer:ye,drawBuffers:Ae,useProgram:De,setBlending:q,setMaterial:$,setFlipSided:re,setCullFace:j,setLineWidth:ae,setPolygonOffset:he,setScissorTest:fe,activeTexture:_e,bindTexture:Te,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:te,texImage3D:ee,updateUBOMapping:Re,uniformBlockBinding:Se,texStorage2D:ue,texStorage3D:ie,texSubImage2D:K,texSubImage3D:le,compressedTexSubImage2D:X,compressedTexSubImage3D:pe,scissor:de,viewport:xe,reset:Ue}}function Vy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return d?new OffscreenCanvas(F,A):To("canvas")}function x(F,A,G){let K=1,le=Te(F);if((le.width>G||le.height>G)&&(K=G/Math.max(le.width,le.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let X=Math.floor(K*le.width),pe=Math.floor(K*le.height);h===void 0&&(h=g(X,pe));let ue=A?g(X,pe):h;return ue.width=X,ue.height=pe,ue.getContext("2d").drawImage(F,0,0,X,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+X+"x"+pe+")."),ue}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(F,A,G,K,le=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let X=A;if(A===i.RED&&(G===i.FLOAT&&(X=i.R32F),G===i.HALF_FLOAT&&(X=i.R16F),G===i.UNSIGNED_BYTE&&(X=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.R8UI),G===i.UNSIGNED_SHORT&&(X=i.R16UI),G===i.UNSIGNED_INT&&(X=i.R32UI),G===i.BYTE&&(X=i.R8I),G===i.SHORT&&(X=i.R16I),G===i.INT&&(X=i.R32I)),A===i.RG&&(G===i.FLOAT&&(X=i.RG32F),G===i.HALF_FLOAT&&(X=i.RG16F),G===i.UNSIGNED_BYTE&&(X=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RG8UI),G===i.UNSIGNED_SHORT&&(X=i.RG16UI),G===i.UNSIGNED_INT&&(X=i.RG32UI),G===i.BYTE&&(X=i.RG8I),G===i.SHORT&&(X=i.RG16I),G===i.INT&&(X=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGB8UI),G===i.UNSIGNED_SHORT&&(X=i.RGB16UI),G===i.UNSIGNED_INT&&(X=i.RGB32UI),G===i.BYTE&&(X=i.RGB8I),G===i.SHORT&&(X=i.RGB16I),G===i.INT&&(X=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),G===i.UNSIGNED_INT&&(X=i.RGBA32UI),G===i.BYTE&&(X=i.RGBA8I),G===i.SHORT&&(X=i.RGBA16I),G===i.INT&&(X=i.RGBA32I)),A===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),A===i.RGBA){let pe=le?wo:ut.getTransfer(K);G===i.FLOAT&&(X=i.RGBA32F),G===i.HALF_FLOAT&&(X=i.RGBA16F),G===i.UNSIGNED_BYTE&&(X=pe===pt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(F,A){let G;return F?A===null||A===gs||A===Or?G=i.DEPTH24_STENCIL8:A===xi?G=i.DEPTH32F_STENCIL8:A===Br&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===gs||A===Or?G=i.DEPTH_COMPONENT24:A===xi?G=i.DEPTH_COMPONENT32F:A===Br&&(G=i.DEPTH_COMPONENT16),G}function b(F,A){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Dn&&F.minFilter!==vt?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function E(F){let A=F.target;A.removeEventListener("dispose",E),I(A),A.isVideoTexture&&u.delete(A)}function L(F){let A=F.target;A.removeEventListener("dispose",L),y(A)}function I(F){let A=n.get(F);if(A.__webglInit===void 0)return;let G=F.source,K=f.get(G);if(K){let le=K[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&w(F),Object.keys(K).length===0&&f.delete(G)}n.remove(F)}function w(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let G=F.source,K=f.get(G);delete K[A.__cacheKey],o.memory.textures--}function y(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let le=0;le<A.__webglFramebuffer[K].length;le++)i.deleteFramebuffer(A.__webglFramebuffer[K][le]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=F.textures;for(let K=0,le=G.length;K<le;K++){let X=n.get(G[K]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(F)}let S=0;function T(){S=0}function C(){let F=S;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),S+=1,F}function D(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function k(F,A){let G=n.get(F);if(F.isVideoTexture&&fe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&G.__version!==F.version){let K=F.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,F,A);return}}else F.isExternalTexture&&(G.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function O(F,A){let G=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){Y(G,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function U(F,A){let G=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){Y(G,F,A);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function R(F,A){let G=n.get(F);if(F.version>0&&G.__version!==F.version){ne(G,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}let B={[Pt]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},P={[Dn]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[Lt]:i.LINEAR_MIPMAP_LINEAR},z={[md]:i.NEVER,[Md]:i.ALWAYS,[gd]:i.LESS,[Kh]:i.LEQUAL,[xd]:i.EQUAL,[_d]:i.GEQUAL,[vd]:i.GREATER,[yd]:i.NOTEQUAL};function Z(F,A){if(A.type===xi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===vt||A.magFilter===Uc||A.magFilter===Jo||A.magFilter===Lt||A.minFilter===vt||A.minFilter===Uc||A.minFilter===Jo||A.minFilter===Lt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,B[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,B[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,B[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,P[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,P[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,z[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dn||A.minFilter!==Jo&&A.minFilter!==Lt||A.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function W(F,A){let G=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",E));let K=A.source,le=f.get(K);le===void 0&&(le={},f.set(K,le));let X=D(A);if(X!==F.__cacheKey){le[X]===void 0&&(le[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[X].usedTimes++;let pe=le[F.__cacheKey];pe!==void 0&&(le[F.__cacheKey].usedTimes--,pe.usedTimes===0&&w(A)),F.__cacheKey=X,F.__webglTexture=le[X].texture}return G}function Q(F,A,G){return Math.floor(Math.floor(F/G)/A)}function se(F,A,G,K){let X=F.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,G,K,A.data);else{X.sort((ee,de)=>ee.start-de.start);let pe=0;for(let ee=1;ee<X.length;ee++){let de=X[pe],xe=X[ee],Re=de.start+de.count,Se=Q(xe.start,A.width,4),Ue=Q(de.start,A.width,4);xe.start<=Re+1&&Se===Ue&&Q(xe.start+xe.count-1,A.width,4)===Se?de.count=Math.max(de.count,xe.start+xe.count-de.start):(++pe,X[pe]=xe)}X.length=pe+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),ie=i.getParameter(i.UNPACK_SKIP_PIXELS),te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ee=0,de=X.length;ee<de;ee++){let xe=X[ee],Re=Math.floor(xe.start/4),Se=Math.ceil(xe.count/4),Ue=Re%A.width,J=Math.floor(Re/A.width),Me=Se,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,Ue,J,Me,Ce,G,K,A.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function Y(F,A,G){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let le=W(F,A),X=A.source;t.bindTexture(K,F.__webglTexture,i.TEXTURE0+G);let pe=n.get(X);if(X.version!==pe.__version||le===!0){t.activeTexture(i.TEXTURE0+G);let ue=ut.getPrimaries(ut.workingColorSpace),ie=A.colorSpace===Yi?null:ut.getPrimaries(A.colorSpace),te=A.colorSpace===Yi||ue===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ee=x(A.image,!1,s.maxTextureSize);ee=_e(A,ee);let de=r.convert(A.format,A.colorSpace),xe=r.convert(A.type),Re=_(A.internalFormat,de,xe,A.colorSpace,A.isVideoTexture);Z(K,A);let Se,Ue=A.mipmaps,J=A.isVideoTexture!==!0,Me=pe.__version===void 0||le===!0,Ce=X.dataReady,Fe=b(A,ee);if(A.isDepthTexture)Re=v(A.format===kr,A.type),Me&&(J?t.texStorage2D(i.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Re,ee.width,ee.height,0,de,xe,null));else if(A.isDataTexture)if(Ue.length>0){J&&Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Re,Ue[0].width,Ue[0].height);for(let we=0,be=Ue.length;we<be;we++)Se=Ue[we],J?Ce&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,de,xe,Se.data):t.texImage2D(i.TEXTURE_2D,we,Re,Se.width,Se.height,0,de,xe,Se.data);A.generateMipmaps=!1}else J?(Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Re,ee.width,ee.height),Ce&&se(A,ee,de,xe)):t.texImage2D(i.TEXTURE_2D,0,Re,ee.width,ee.height,0,de,xe,ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){J&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Re,Ue[0].width,Ue[0].height,ee.depth);for(let we=0,be=Ue.length;we<be;we++)if(Se=Ue[we],A.format!==ei)if(de!==null)if(J){if(Ce)if(A.layerUpdates.size>0){let Ie=ru(Se.width,Se.height,A.format,A.type);for(let Le of A.layerUpdates){let We=Se.data.subarray(Le*Ie/Se.data.BYTES_PER_ELEMENT,(Le+1)*Ie/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Le,Se.width,Se.height,1,de,We)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,ee.depth,de,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,Re,Se.width,Se.height,ee.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,ee.depth,de,xe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,Re,Se.width,Se.height,ee.depth,0,de,xe,Se.data)}else{J&&Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Re,Ue[0].width,Ue[0].height);for(let we=0,be=Ue.length;we<be;we++)Se=Ue[we],A.format!==ei?de!==null?J?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,de,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,we,Re,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Ce&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Se.width,Se.height,de,xe,Se.data):t.texImage2D(i.TEXTURE_2D,we,Re,Se.width,Se.height,0,de,xe,Se.data)}else if(A.isDataArrayTexture)if(J){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Re,ee.width,ee.height,ee.depth),Ce)if(A.layerUpdates.size>0){let we=ru(ee.width,ee.height,A.format,A.type);for(let be of A.layerUpdates){let Ie=ee.data.subarray(be*we/ee.data.BYTES_PER_ELEMENT,(be+1)*we/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,ee.width,ee.height,1,de,xe,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,xe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,de,xe,ee.data);else if(A.isData3DTexture)J?(Me&&t.texStorage3D(i.TEXTURE_3D,Fe,Re,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,xe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,de,xe,ee.data);else if(A.isFramebufferTexture){if(Me)if(J)t.texStorage2D(i.TEXTURE_2D,Fe,Re,ee.width,ee.height);else{let we=ee.width,be=ee.height;for(let Ie=0;Ie<Fe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Re,we,be,0,de,xe,null),we>>=1,be>>=1}}else if(Ue.length>0){if(J&&Me){let we=Te(Ue[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Re,we.width,we.height)}for(let we=0,be=Ue.length;we<be;we++)Se=Ue[we],J?Ce&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,de,xe,Se):t.texImage2D(i.TEXTURE_2D,we,Re,de,xe,Se);A.generateMipmaps=!1}else if(J){if(Me){let we=Te(ee);t.texStorage2D(i.TEXTURE_2D,Fe,Re,we.width,we.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,xe,ee)}else t.texImage2D(i.TEXTURE_2D,0,Re,de,xe,ee);m(A)&&p(K),pe.__version=X.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function ne(F,A,G){if(A.image.length!==6)return;let K=W(F,A),le=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+G);let X=n.get(le);if(le.version!==X.__version||K===!0){t.activeTexture(i.TEXTURE0+G);let pe=ut.getPrimaries(ut.workingColorSpace),ue=A.colorSpace===Yi?null:ut.getPrimaries(A.colorSpace),ie=A.colorSpace===Yi||pe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let te=A.isCompressedTexture||A.image[0].isCompressedTexture,ee=A.image[0]&&A.image[0].isDataTexture,de=[];for(let be=0;be<6;be++)!te&&!ee?de[be]=x(A.image[be],!0,s.maxCubemapSize):de[be]=ee?A.image[be].image:A.image[be],de[be]=_e(A,de[be]);let xe=de[0],Re=r.convert(A.format,A.colorSpace),Se=r.convert(A.type),Ue=_(A.internalFormat,Re,Se,A.colorSpace),J=A.isVideoTexture!==!0,Me=X.__version===void 0||K===!0,Ce=le.dataReady,Fe=b(A,xe);Z(i.TEXTURE_CUBE_MAP,A);let we;if(te){J&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ue,xe.width,xe.height);for(let be=0;be<6;be++){we=de[be].mipmaps;for(let Ie=0;Ie<we.length;Ie++){let Le=we[Ie];A.format!==ei?Re!==null?J?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,0,0,Le.width,Le.height,Re,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,Ue,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,0,0,Le.width,Le.height,Re,Se,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,Ue,Le.width,Le.height,0,Re,Se,Le.data)}}}else{if(we=A.mipmaps,J&&Me){we.length>0&&Fe++;let be=Te(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ue,be.width,be.height)}for(let be=0;be<6;be++)if(ee){J?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,de[be].width,de[be].height,Re,Se,de[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ue,de[be].width,de[be].height,0,Re,Se,de[be].data);for(let Ie=0;Ie<we.length;Ie++){let We=we[Ie].image[be].image;J?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,0,0,We.width,We.height,Re,Se,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,Ue,We.width,We.height,0,Re,Se,We.data)}}else{J?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Re,Se,de[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ue,Re,Se,de[be]);for(let Ie=0;Ie<we.length;Ie++){let Le=we[Ie];J?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,0,0,Re,Se,Le.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,Ue,Re,Se,Le.image[be])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),X.__version=le.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function me(F,A,G,K,le,X){let pe=r.convert(G.format,G.colorSpace),ue=r.convert(G.type),ie=_(G.internalFormat,pe,ue,G.colorSpace),te=n.get(A),ee=n.get(G);if(ee.__renderTarget=A,!te.__hasExternalTextures){let de=Math.max(1,A.width>>X),xe=Math.max(1,A.height>>X);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,X,ie,de,xe,A.depth,0,pe,ue,null):t.texImage2D(le,X,ie,de,xe,0,pe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,le,ee.__webglTexture,0,ae(A)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,le,ee.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(F,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let K=A.depthTexture,le=K&&K.isDepthTexture?K.type:null,X=v(A.stencilBuffer,le),pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=ae(A);he(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,X,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,X,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,X,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,F)}else{let K=A.textures;for(let le=0;le<K.length;le++){let X=K[le],pe=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),ie=_(X.internalFormat,pe,ue,X.colorSpace),te=ae(A);G&&he(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ie,A.width,A.height):he(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let le=K.__webglTexture,X=ae(A);if(A.depthTexture.format===Tr)he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(A.depthTexture.format===kr)he(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function De(F){let A=n.get(F),G=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let K=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",le)};K.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=K}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=F.texture.mipmaps;K&&K.length>0?Ae(A.__webglFramebuffer[0],F):Ae(A.__webglFramebuffer,F)}else if(G){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),ye(A.__webglDepthbuffer[K],F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,X)}}else{let K=F.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ye(A.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(F,A,G){let K=n.get(F);A!==void 0&&me(K.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&De(F)}function N(F){let A=F.texture,G=n.get(F),K=n.get(A);F.addEventListener("dispose",L);let le=F.textures,X=F.isWebGLCubeRenderTarget===!0,pe=le.length>1;if(pe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,o.memory.textures++),X){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let ie=0;ie<A.mipmaps.length;ie++)G.__webglFramebuffer[ue][ie]=i.createFramebuffer()}else G.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)G.__webglFramebuffer[ue]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pe)for(let ue=0,ie=le.length;ue<ie;ue++){let te=n.get(le[ue]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&he(F)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let ie=le[ue];G.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);let te=r.convert(ie.format,ie.colorSpace),ee=r.convert(ie.type),de=_(ie.internalFormat,te,ee,ie.colorSpace,F.isXRRenderTarget===!0),xe=ae(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,de,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(G.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Z(i.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)me(G.__webglFramebuffer[ue][ie],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ie);else me(G.__webglFramebuffer[ue],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let ue=0,ie=le.length;ue<ie;ue++){let te=le[ue],ee=n.get(te),de=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),Z(de,te),me(G.__webglFramebuffer,F,te,i.COLOR_ATTACHMENT0+ue,de,0),m(te)&&p(de)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),Z(ue,A),A.mipmaps&&A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)me(G.__webglFramebuffer[ie],F,A,i.COLOR_ATTACHMENT0,ue,ie);else me(G.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,ue,0);m(A)&&p(ue),t.unbindTexture()}F.depthBuffer&&De(F)}function q(F){let A=F.textures;for(let G=0,K=A.length;G<K;G++){let le=A[G];if(m(le)){let X=M(F),pe=n.get(le).__webglTexture;t.bindTexture(X,pe),p(X),t.unbindTexture()}}}let $=[],re=[];function j(F){if(F.samples>0){if(he(F)===!1){let A=F.textures,G=F.width,K=F.height,le=i.COLOR_BUFFER_BIT,X=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(F),ue=A.length>1;if(ue)for(let te=0;te<A.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ie=F.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let te=0;te<A.length;te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[te]);let ee=n.get(A[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,le,i.NEAREST),c===!0&&($.length=0,re.length=0,$.push(i.COLOR_ATTACHMENT0+te),F.depthBuffer&&F.resolveDepthBuffer===!1&&($.push(X),re.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let te=0;te<A.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,pe.__webglColorRenderbuffer[te]);let ee=n.get(A[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ae(F){return Math.min(s.maxSamples,F.samples)}function he(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function fe(F){let A=o.render.frame;u.get(F)!==A&&(u.set(F,A),F.update())}function _e(F,A){let G=F.colorSpace,K=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||G!==Fs&&G!==Yi&&(ut.getTransfer(G)===pt?(K!==ei||le!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Te(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=T,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=U,this.setTextureCube=R,this.rebindTextures=Xe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=me,this.useMultisampledRTT=he}function Gy(i,e){function t(n,s=Yi){let r,o=ut.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===ei)return i.RGBA;if(n===Tr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===$h)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===$o||n===Ko||n===jo||n===Qo)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===hl||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new vu,p={},M=t.getContextAttributes(),_=null,v=null,b=[],E=[],L=new Ee,I=null,w=new Ht;w.viewport=new at;let y=new Ht;y.viewport=new at;let S=[w,y],T=new bc,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=b[Y];return ne===void 0&&(ne=new Ir,b[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=b[Y];return ne===void 0&&(ne=new Ir,b[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=b[Y];return ne===void 0&&(ne=new Ir,b[Y]=ne),ne.getHandSpace()};function k(Y){let ne=E.indexOf(Y.inputSource);if(ne===-1)return;let me=b[ne];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||o),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<b.length;Y++){let ne=E[Y];ne!==null&&(E[Y]=null,b[Y].disconnect(ne))}C=null,D=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(_),d=null,f=null,h=null,s=null,v=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ye=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?kr:Tr,ye=M.stencil?Or:gs);let De={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Un(f.textureWidth,f.textureHeight,{format:ei,type:gi,depthTexture:new Do(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Un(d.framebufferWidth,d.framebufferHeight,{format:ei,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(Y){for(let ne=0;ne<Y.removed.length;ne++){let me=Y.removed[ne],ye=E.indexOf(me);ye>=0&&(E[ye]=null,b[ye].disconnect(me))}for(let ne=0;ne<Y.added.length;ne++){let me=Y.added[ne],ye=E.indexOf(me);if(ye===-1){for(let De=0;De<b.length;De++)if(De>=E.length){E.push(me),ye=De;break}else if(E[De]===null){E[De]=me,ye=De;break}if(ye===-1)break}let Ae=b[ye];Ae&&Ae.connect(me)}}let R=new V,B=new V;function P(Y,ne,me){R.setFromMatrixPosition(ne.matrixWorld),B.setFromMatrixPosition(me.matrixWorld);let ye=R.distanceTo(B),Ae=ne.projectionMatrix.elements,De=me.projectionMatrix.elements,Xe=Ae[14]/(Ae[10]-1),N=Ae[14]/(Ae[10]+1),q=(Ae[9]+1)/Ae[5],$=(Ae[9]-1)/Ae[5],re=(Ae[8]-1)/Ae[0],j=(De[8]+1)/De[0],ae=Xe*re,he=Xe*j,fe=ye/(-re+j),_e=fe*-re;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_e),Y.translateZ(fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Te=Xe+fe,F=N+fe,A=ae-_e,G=he+(ye-_e),K=q*N/F*Te,le=$*N/F*Te;Y.projectionMatrix.makePerspective(A,G,K,le,Te,F),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function z(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ne=Y.near,me=Y.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(me=m.depthFar)),T.near=y.near=w.near=ne,T.far=y.far=w.far=me,(C!==T.near||D!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),C=T.near,D=T.far),T.layers.mask=Y.layers.mask|6,w.layers.mask=T.layers.mask&3,y.layers.mask=T.layers.mask&5;let ye=Y.parent,Ae=T.cameras;z(T,ye);for(let De=0;De<Ae.length;De++)z(Ae[De],ye);Ae.length===2?P(T,w,y):T.projectionMatrix.copy(w.projectionMatrix),Z(Y,T,ye)};function Z(Y,ne,me){me===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ar*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(Y){return p[Y]};let W=null;function Q(Y,ne){if(u=ne.getViewerPose(l||o),g=ne,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ye=!1;me.length!==T.cameras.length&&(T.cameras.length=0,ye=!0);for(let N=0;N<me.length;N++){let q=me[N],$=null;if(d!==null)$=d.getViewport(q);else{let j=h.getViewSubImage(f,q);$=j.viewport,N===0&&(e.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(v))}let re=S[N];re===void 0&&(re=new Ht,re.layers.enable(N),re.viewport=new at,S[N]=re),re.matrix.fromArray(q.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(q.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set($.x,$.y,$.width,$.height),N===0&&(T.matrix.copy(re.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ye===!0&&T.cameras.push(re)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let N=h.getDepthInformation(me[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let N=0;N<me.length;N++){let q=me[N].camera;if(q){let $=p[q];$||($=new Uo,p[q]=$);let re=h.getCameraImage(q);$.sourceTexture=re}}}}for(let me=0;me<b.length;me++){let ye=E[me],Ae=b[me];ye!==null&&Ae!==void 0&&Ae.update(ye,ne,l||o)}W&&W(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let se=new Qd;se.setAnimationLoop(Q),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}},$s=new fn,qy=new Ye;function Yy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,tu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,$s.copy(v),$s.x*=-1,$s.y*=-1,$s.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler($s)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let v=_.program;n.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(g(M),v=u(M),s[M.id]=v,M.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(M,b);let E=e.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function u(M){let _=h();M.__bindingPointIndex=_;let v=i.createBuffer(),b=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],v=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,L=v.length;E<L;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,y=I.length;w<y;w++){let S=I[w];if(d(S,E,w,b)===!0){let T=S.__offset,C=Array.isArray(S.value)?S.value:[S.value],D=0;for(let k=0;k<C.length;k++){let O=C[k],U=x(O);typeof O=="number"||typeof O=="boolean"?(S.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,T+D,S.__data)):O.isMatrix3?(S.__data[0]=O.elements[0],S.__data[1]=O.elements[1],S.__data[2]=O.elements[2],S.__data[3]=0,S.__data[4]=O.elements[3],S.__data[5]=O.elements[4],S.__data[6]=O.elements[5],S.__data[7]=0,S.__data[8]=O.elements[6],S.__data[9]=O.elements[7],S.__data[10]=O.elements[8],S.__data[11]=0):(O.toArray(S.__data,D),D+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,_,v,b){let E=M.value,L=_+"_"+v;if(b[L]===void 0)return typeof E=="number"||typeof E=="boolean"?b[L]=E:b[L]=E.clone(),!0;{let I=b[L];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return b[L]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(M){let _=M.uniforms,v=0,b=16;for(let L=0,I=_.length;L<I;L++){let w=Array.isArray(_[L])?_[L]:[_[L]];for(let y=0,S=w.length;y<S;y++){let T=w[y],C=Array.isArray(T.value)?T.value:[T.value];for(let D=0,k=C.length;D<k;D++){let O=C[D],U=x(O),R=v%b,B=R%U.boundary,P=R+B;v+=B,P!==0&&b-P<U.storage&&(v+=b-P),T.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=v,v+=U.storage}}}let E=v%b;return E>0&&(v+=b-E),M.__size=v,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ml=class{constructor(e={}){let{canvas:t=bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Tt;let E=0,L=0,I=null,w=-1,y=null,S=new at,T=new at,C=null,D=new Oe(0),k=0,O=t.width,U=t.height,R=1,B=null,P=null,z=new at(0,0,O,U),Z=new at(0,0,O,U),W=!1,Q=new Lr,se=!1,Y=!1,ne=new Ye,me=new V,ye=new at,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Xe(){return I===null?R:1}let N=n;function q(H,oe){return t.getContext(H,oe)}try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let oe="webgl2";if(N=q(oe,H),N===null)throw q(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let $,re,j,ae,he,fe,_e,Te,F,A,G,K,le,X,pe,ue,ie,te,ee,de,xe,Re,Se,Ue;function J(){$=new fv(N),$.init(),Re=new Gy(N,$),re=new rv(N,$,e,Re),j=new Hy(N,$),re.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ae=new mv(N),he=new Ry,fe=new Vy(N,$,j,he,re,Re,ae),_e=new av(v),Te=new uv(v),F=new Mg(N),Se=new iv(N,F),A=new dv(N,F,ae,Se),G=new xv(N,A,F,ae),ee=new gv(N,re,fe),ue=new ov(he),K=new Ay(v,_e,Te,$,re,Se,ue),le=new Yy(v,he),X=new Iy,pe=new Ny($),te=new nv(v,_e,Te,j,G,d,c),ie=new ky(v,G,re),Ue=new Zy(N,ae,re,j),de=new sv(N,$,ae),xe=new pv(N,$,ae),ae.programs=K.programs,v.capabilities=re,v.extensions=$,v.properties=he,v.renderLists=X,v.shadowMap=ie,v.state=j,v.info=ae}J();let Me=new yu(v,N);this.xr=Me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let H=$.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=$.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(H){H!==void 0&&(R=H,this.setSize(O,U,!1))},this.getSize=function(H){return H.set(O,U)},this.setSize=function(H,oe,ge=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=H,U=oe,t.width=Math.floor(H*R),t.height=Math.floor(oe*R),ge===!0&&(t.style.width=H+"px",t.style.height=oe+"px"),this.setViewport(0,0,H,oe)},this.getDrawingBufferSize=function(H){return H.set(O*R,U*R).floor()},this.setDrawingBufferSize=function(H,oe,ge){O=H,U=oe,R=ge,t.width=Math.floor(H*ge),t.height=Math.floor(oe*ge),this.setViewport(0,0,H,oe)},this.getCurrentViewport=function(H){return H.copy(S)},this.getViewport=function(H){return H.copy(z)},this.setViewport=function(H,oe,ge,ve){H.isVector4?z.set(H.x,H.y,H.z,H.w):z.set(H,oe,ge,ve),j.viewport(S.copy(z).multiplyScalar(R).round())},this.getScissor=function(H){return H.copy(Z)},this.setScissor=function(H,oe,ge,ve){H.isVector4?Z.set(H.x,H.y,H.z,H.w):Z.set(H,oe,ge,ve),j.scissor(T.copy(Z).multiplyScalar(R).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(H){j.setScissorTest(W=H)},this.setOpaqueSort=function(H){B=H},this.setTransparentSort=function(H){P=H},this.getClearColor=function(H){return H.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(H=!0,oe=!0,ge=!0){let ve=0;if(H){let ce=!1;if(I!==null){let Pe=I.texture.format;ce=Pe===Hc||Pe===zc||Pe===kc}if(ce){let Pe=I.texture.type,ke=Pe===gi||Pe===gs||Pe===Br||Pe===Or||Pe===Nc||Pe===Bc,Ge=te.getClearColor(),He=te.getClearAlpha(),$e=Ge.r,je=Ge.g,qe=Ge.b;ke?(g[0]=$e,g[1]=je,g[2]=qe,g[3]=He,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=$e,x[1]=je,x[2]=qe,x[3]=He,N.clearBufferiv(N.COLOR,0,x))}else ve|=N.COLOR_BUFFER_BIT}oe&&(ve|=N.DEPTH_BUFFER_BIT),ge&&(ve|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),te.dispose(),X.dispose(),pe.dispose(),he.dispose(),_e.dispose(),Te.dispose(),G.dispose(),Se.dispose(),Ue.dispose(),K.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Dt),Me.removeEventListener("sessionend",li),Zn.stop()};function Ce(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let H=ae.autoReset,oe=ie.enabled,ge=ie.autoUpdate,ve=ie.needsUpdate,ce=ie.type;J(),ae.autoReset=H,ie.enabled=oe,ie.autoUpdate=ge,ie.needsUpdate=ve,ie.type=ce}function we(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function be(H){let oe=H.target;oe.removeEventListener("dispose",be),Ie(oe)}function Ie(H){Le(H),he.remove(H)}function Le(H){let oe=he.get(H).programs;oe!==void 0&&(oe.forEach(function(ge){K.releaseProgram(ge)}),H.isShaderMaterial&&K.releaseShaderCache(H))}this.renderBufferDirect=function(H,oe,ge,ve,ce,Pe){oe===null&&(oe=Ae);let ke=ce.isMesh&&ce.matrixWorld.determinant()<0,Ge=km(H,oe,ge,ve,ce);j.setMaterial(ve,ke);let He=ge.index,$e=1;if(ve.wireframe===!0){if(He=A.getWireframeAttribute(ge),He===void 0)return;$e=2}let je=ge.drawRange,qe=ge.attributes.position,ct=je.start*$e,gt=(je.start+je.count)*$e;Pe!==null&&(ct=Math.max(ct,Pe.start*$e),gt=Math.min(gt,(Pe.start+Pe.count)*$e)),He!==null?(ct=Math.max(ct,0),gt=Math.min(gt,He.count)):qe!=null&&(ct=Math.max(ct,0),gt=Math.min(gt,qe.count));let zt=gt-ct;if(zt<0||zt===1/0)return;Se.setup(ce,ve,Ge,ge,He);let wt,xt=de;if(He!==null&&(wt=F.get(He),xt=xe,xt.setIndex(wt)),ce.isMesh)ve.wireframe===!0?(j.setLineWidth(ve.wireframeLinewidth*Xe()),xt.setMode(N.LINES)):xt.setMode(N.TRIANGLES);else if(ce.isLine){let Je=ve.linewidth;Je===void 0&&(Je=1),j.setLineWidth(Je*Xe()),ce.isLineSegments?xt.setMode(N.LINES):ce.isLineLoop?xt.setMode(N.LINE_LOOP):xt.setMode(N.LINE_STRIP)}else ce.isPoints?xt.setMode(N.POINTS):ce.isSprite&&xt.setMode(N.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if($.get("WEBGL_multi_draw"))xt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Je=ce._multiDrawStarts,Ut=ce._multiDrawCounts,ft=ce._multiDrawCount,zn=He?F.get(He).bytesPerElement:1,hr=he.get(ve).currentProgram.getUniforms();for(let Hn=0;Hn<ft;Hn++)hr.setValue(N,"_gl_DrawID",Hn),xt.render(Je[Hn]/zn,Ut[Hn])}else if(ce.isInstancedMesh)xt.renderInstances(ct,zt,ce.count);else if(ge.isInstancedBufferGeometry){let Je=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ut=Math.min(ge.instanceCount,Je);xt.renderInstances(ct,zt,Ut)}else xt.render(ct,zt)};function We(H,oe,ge){H.transparent===!0&&H.side===Kt&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,Sa(H,oe,ge),H.side=Hi,H.needsUpdate=!0,Sa(H,oe,ge),H.side=Kt):Sa(H,oe,ge)}this.compile=function(H,oe,ge=null){ge===null&&(ge=H),p=pe.get(ge),p.init(oe),_.push(p),ge.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),H!==ge&&H.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),p.setupLights();let ve=new Set;return H.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Pe=ce.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){let Ge=Pe[ke];We(Ge,ge,ce),ve.add(Ge)}else We(Pe,ge,ce),ve.add(Pe)}),p=_.pop(),ve},this.compileAsync=function(H,oe,ge=null){let ve=this.compile(H,oe,ge);return new Promise(ce=>{function Pe(){if(ve.forEach(function(ke){he.get(ke).currentProgram.isReady()&&ve.delete(ke)}),ve.size===0){ce(H);return}setTimeout(Pe,10)}$.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ze=null;function Mt(H){Ze&&Ze(H)}function Dt(){Zn.stop()}function li(){Zn.start()}let Zn=new Qd;Zn.setAnimationLoop(Mt),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(H){Ze=H,Me.setAnimationLoop(H),H===null?Zn.stop():Zn.start()},Me.addEventListener("sessionstart",Dt),Me.addEventListener("sessionend",li),this.render=function(H,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(oe),oe=Me.getCamera()),H.isScene===!0&&H.onBeforeRender(v,H,oe,I),p=pe.get(H,_.length),p.init(oe),_.push(p),ne.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Q.setFromProjectionMatrix(ne,di,oe.reversedDepth),Y=this.localClippingEnabled,se=ue.init(this.clippingPlanes,Y),m=X.get(H,M.length),m.init(),M.push(m),Me.enabled===!0&&Me.isPresenting===!0){let Pe=v.xr.getDepthSensingMesh();Pe!==null&&Ql(Pe,oe,-1/0,v.sortObjects)}Ql(H,oe,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(B,P),De=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,De&&te.addToRenderList(m,H),this.info.render.frame++,se===!0&&ue.beginShadows();let ge=p.state.shadowsArray;ie.render(ge,H,oe),se===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=m.opaque,ce=m.transmissive;if(p.setupLights(),oe.isArrayCamera){let Pe=oe.cameras;if(ce.length>0)for(let ke=0,Ge=Pe.length;ke<Ge;ke++){let He=Pe[ke];ef(ve,ce,H,He)}De&&te.render(H);for(let ke=0,Ge=Pe.length;ke<Ge;ke++){let He=Pe[ke];Qu(m,H,He,He.viewport)}}else ce.length>0&&ef(ve,ce,H,oe),De&&te.render(H),Qu(m,H,oe);I!==null&&L===0&&(fe.updateMultisampleRenderTarget(I),fe.updateRenderTargetMipmap(I)),H.isScene===!0&&H.onAfterRender(v,H,oe),Se.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],se===!0&&ue.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ql(H,oe,ge,ve){if(H.visible===!1)return;if(H.layers.test(oe.layers)){if(H.isGroup)ge=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(oe);else if(H.isLight)p.pushLight(H),H.castShadow&&p.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||Q.intersectsSprite(H)){ve&&ye.setFromMatrixPosition(H.matrixWorld).applyMatrix4(ne);let ke=G.update(H),Ge=H.material;Ge.visible&&m.push(H,ke,Ge,ge,ye.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||Q.intersectsObject(H))){let ke=G.update(H),Ge=H.material;if(ve&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),ye.copy(H.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ye.copy(ke.boundingSphere.center)),ye.applyMatrix4(H.matrixWorld).applyMatrix4(ne)),Array.isArray(Ge)){let He=ke.groups;for(let $e=0,je=He.length;$e<je;$e++){let qe=He[$e],ct=Ge[qe.materialIndex];ct&&ct.visible&&m.push(H,ke,ct,ge,ye.z,qe)}}else Ge.visible&&m.push(H,ke,Ge,ge,ye.z,null)}}let Pe=H.children;for(let ke=0,Ge=Pe.length;ke<Ge;ke++)Ql(Pe[ke],oe,ge,ve)}function Qu(H,oe,ge,ve){let ce=H.opaque,Pe=H.transmissive,ke=H.transparent;p.setupLightsView(ge),se===!0&&ue.setGlobalState(v.clippingPlanes,ge),ve&&j.viewport(S.copy(ve)),ce.length>0&&wa(ce,oe,ge),Pe.length>0&&wa(Pe,oe,ge),ke.length>0&&wa(ke,oe,ge),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ef(H,oe,ge,ve){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ve.id]===void 0&&(p.state.transmissionRenderTarget[ve.id]=new Un(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Ri:gi,minFilter:Lt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[ve.id],ke=ve.viewport||S;Pe.setSize(ke.z*v.transmissionResolutionScale,ke.w*v.transmissionResolutionScale);let Ge=v.getRenderTarget(),He=v.getActiveCubeFace(),$e=v.getActiveMipmapLevel();v.setRenderTarget(Pe),v.getClearColor(D),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),De&&te.render(ge);let je=v.toneMapping;v.toneMapping=qi;let qe=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),p.setupLightsView(ve),se===!0&&ue.setGlobalState(v.clippingPlanes,ve),wa(H,ge,ve),fe.updateMultisampleRenderTarget(Pe),fe.updateRenderTargetMipmap(Pe),$.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let gt=0,zt=oe.length;gt<zt;gt++){let wt=oe[gt],xt=wt.object,Je=wt.geometry,Ut=wt.material,ft=wt.group;if(Ut.side===Kt&&xt.layers.test(ve.layers)){let zn=Ut.side;Ut.side=nn,Ut.needsUpdate=!0,tf(xt,ge,ve,Je,Ut,ft),Ut.side=zn,Ut.needsUpdate=!0,ct=!0}}ct===!0&&(fe.updateMultisampleRenderTarget(Pe),fe.updateRenderTargetMipmap(Pe))}v.setRenderTarget(Ge,He,$e),v.setClearColor(D,k),qe!==void 0&&(ve.viewport=qe),v.toneMapping=je}function wa(H,oe,ge){let ve=oe.isScene===!0?oe.overrideMaterial:null;for(let ce=0,Pe=H.length;ce<Pe;ce++){let ke=H[ce],Ge=ke.object,He=ke.geometry,$e=ke.group,je=ke.material;je.allowOverride===!0&&ve!==null&&(je=ve),Ge.layers.test(ge.layers)&&tf(Ge,oe,ge,He,je,$e)}}function tf(H,oe,ge,ve,ce,Pe){H.onBeforeRender(v,oe,ge,ve,ce,Pe),H.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ce.onBeforeRender(v,oe,ge,ve,H,Pe),ce.transparent===!0&&ce.side===Kt&&ce.forceSinglePass===!1?(ce.side=nn,ce.needsUpdate=!0,v.renderBufferDirect(ge,oe,ve,ce,H,Pe),ce.side=Hi,ce.needsUpdate=!0,v.renderBufferDirect(ge,oe,ve,ce,H,Pe),ce.side=Kt):v.renderBufferDirect(ge,oe,ve,ce,H,Pe),H.onAfterRender(v,oe,ge,ve,ce,Pe)}function Sa(H,oe,ge){oe.isScene!==!0&&(oe=Ae);let ve=he.get(H),ce=p.state.lights,Pe=p.state.shadowsArray,ke=ce.state.version,Ge=K.getParameters(H,ce.state,Pe,oe,ge),He=K.getProgramCacheKey(Ge),$e=ve.programs;ve.environment=H.isMeshStandardMaterial?oe.environment:null,ve.fog=oe.fog,ve.envMap=(H.isMeshStandardMaterial?Te:_e).get(H.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&H.envMap===null?oe.environmentRotation:H.envMapRotation,$e===void 0&&(H.addEventListener("dispose",be),$e=new Map,ve.programs=$e);let je=$e.get(He);if(je!==void 0){if(ve.currentProgram===je&&ve.lightsStateVersion===ke)return sf(H,Ge),je}else Ge.uniforms=K.getUniforms(H),H.onBeforeCompile(Ge,v),je=K.acquireProgram(Ge,He),$e.set(He,je),ve.uniforms=Ge.uniforms;let qe=ve.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(qe.clippingPlanes=ue.uniform),sf(H,Ge),ve.needsLights=Hm(H),ve.lightsStateVersion=ke,ve.needsLights&&(qe.ambientLightColor.value=ce.state.ambient,qe.lightProbe.value=ce.state.probe,qe.directionalLights.value=ce.state.directional,qe.directionalLightShadows.value=ce.state.directionalShadow,qe.spotLights.value=ce.state.spot,qe.spotLightShadows.value=ce.state.spotShadow,qe.rectAreaLights.value=ce.state.rectArea,qe.ltc_1.value=ce.state.rectAreaLTC1,qe.ltc_2.value=ce.state.rectAreaLTC2,qe.pointLights.value=ce.state.point,qe.pointLightShadows.value=ce.state.pointShadow,qe.hemisphereLights.value=ce.state.hemi,qe.directionalShadowMap.value=ce.state.directionalShadowMap,qe.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,qe.spotShadowMap.value=ce.state.spotShadowMap,qe.spotLightMatrix.value=ce.state.spotLightMatrix,qe.spotLightMap.value=ce.state.spotLightMap,qe.pointShadowMap.value=ce.state.pointShadowMap,qe.pointShadowMatrix.value=ce.state.pointShadowMatrix),ve.currentProgram=je,ve.uniformsList=null,je}function nf(H){if(H.uniformsList===null){let oe=H.currentProgram.getUniforms();H.uniformsList=Vr.seqWithValue(oe.seq,H.uniforms)}return H.uniformsList}function sf(H,oe){let ge=he.get(H);ge.outputColorSpace=oe.outputColorSpace,ge.batching=oe.batching,ge.batchingColor=oe.batchingColor,ge.instancing=oe.instancing,ge.instancingColor=oe.instancingColor,ge.instancingMorph=oe.instancingMorph,ge.skinning=oe.skinning,ge.morphTargets=oe.morphTargets,ge.morphNormals=oe.morphNormals,ge.morphColors=oe.morphColors,ge.morphTargetsCount=oe.morphTargetsCount,ge.numClippingPlanes=oe.numClippingPlanes,ge.numIntersection=oe.numClipIntersection,ge.vertexAlphas=oe.vertexAlphas,ge.vertexTangents=oe.vertexTangents,ge.toneMapping=oe.toneMapping}function km(H,oe,ge,ve,ce){oe.isScene!==!0&&(oe=Ae),fe.resetTextureUnits();let Pe=oe.fog,ke=ve.isMeshStandardMaterial?oe.environment:null,Ge=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Fs,He=(ve.isMeshStandardMaterial?Te:_e).get(ve.envMap||ke),$e=ve.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,je=!!ge.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),qe=!!ge.morphAttributes.position,ct=!!ge.morphAttributes.normal,gt=!!ge.morphAttributes.color,zt=qi;ve.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(zt=v.toneMapping);let wt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,xt=wt!==void 0?wt.length:0,Je=he.get(ve),Ut=p.state.lights;if(se===!0&&(Y===!0||H!==y)){let Mn=H===y&&ve.id===w;ue.setState(ve,H,Mn)}let ft=!1;ve.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Ut.state.version||Je.outputColorSpace!==Ge||ce.isBatchedMesh&&Je.batching===!1||!ce.isBatchedMesh&&Je.batching===!0||ce.isBatchedMesh&&Je.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&Je.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&Je.instancing===!1||!ce.isInstancedMesh&&Je.instancing===!0||ce.isSkinnedMesh&&Je.skinning===!1||!ce.isSkinnedMesh&&Je.skinning===!0||ce.isInstancedMesh&&Je.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Je.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Je.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Je.instancingMorph===!1&&ce.morphTexture!==null||Je.envMap!==He||ve.fog===!0&&Je.fog!==Pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ue.numPlanes||Je.numIntersection!==ue.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==je||Je.morphTargets!==qe||Je.morphNormals!==ct||Je.morphColors!==gt||Je.toneMapping!==zt||Je.morphTargetsCount!==xt)&&(ft=!0):(ft=!0,Je.__version=ve.version);let zn=Je.currentProgram;ft===!0&&(zn=Sa(ve,oe,ce));let hr=!1,Hn=!1,co=!1,Ft=zn.getUniforms(),Jn=Je.uniforms;if(j.useProgram(zn.program)&&(hr=!0,Hn=!0,co=!0),ve.id!==w&&(w=ve.id,Hn=!0),hr||y!==H){j.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),Ft.setValue(N,"projectionMatrix",H.projectionMatrix),Ft.setValue(N,"viewMatrix",H.matrixWorldInverse);let Ln=Ft.map.cameraPosition;Ln!==void 0&&Ln.setValue(N,me.setFromMatrixPosition(H.matrixWorld)),re.logarithmicDepthBuffer&&Ft.setValue(N,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Ft.setValue(N,"isOrthographic",H.isOrthographicCamera===!0),y!==H&&(y=H,Hn=!0,co=!0)}if(ce.isSkinnedMesh){Ft.setOptional(N,ce,"bindMatrix"),Ft.setOptional(N,ce,"bindMatrixInverse");let Mn=ce.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ft.setValue(N,"boneTexture",Mn.boneTexture,fe))}ce.isBatchedMesh&&(Ft.setOptional(N,ce,"batchingTexture"),Ft.setValue(N,"batchingTexture",ce._matricesTexture,fe),Ft.setOptional(N,ce,"batchingIdTexture"),Ft.setValue(N,"batchingIdTexture",ce._indirectTexture,fe),Ft.setOptional(N,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Ft.setValue(N,"batchingColorTexture",ce._colorsTexture,fe));let $n=ge.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ee.update(ce,ge,zn),(Hn||Je.receiveShadow!==ce.receiveShadow)&&(Je.receiveShadow=ce.receiveShadow,Ft.setValue(N,"receiveShadow",ce.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(Jn.envMap.value=He,Jn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&oe.environment!==null&&(Jn.envMapIntensity.value=oe.environmentIntensity),Hn&&(Ft.setValue(N,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&zm(Jn,co),Pe&&ve.fog===!0&&le.refreshFogUniforms(Jn,Pe),le.refreshMaterialUniforms(Jn,ve,R,U,p.state.transmissionRenderTarget[H.id]),Vr.upload(N,nf(Je),Jn,fe)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(Vr.upload(N,nf(Je),Jn,fe),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Ft.setValue(N,"center",ce.center),Ft.setValue(N,"modelViewMatrix",ce.modelViewMatrix),Ft.setValue(N,"normalMatrix",ce.normalMatrix),Ft.setValue(N,"modelMatrix",ce.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Mn=ve.uniformsGroups;for(let Ln=0,eh=Mn.length;Ln<eh;Ln++){let Ts=Mn[Ln];Ue.update(Ts,zn),Ue.bind(Ts,zn)}}return zn}function zm(H,oe){H.ambientLightColor.needsUpdate=oe,H.lightProbe.needsUpdate=oe,H.directionalLights.needsUpdate=oe,H.directionalLightShadows.needsUpdate=oe,H.pointLights.needsUpdate=oe,H.pointLightShadows.needsUpdate=oe,H.spotLights.needsUpdate=oe,H.spotLightShadows.needsUpdate=oe,H.rectAreaLights.needsUpdate=oe,H.hemisphereLights.needsUpdate=oe}function Hm(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(H,oe,ge){let ve=he.get(H);ve.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),he.get(H.texture).__webglTexture=oe,he.get(H.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:ge,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,oe){let ge=he.get(H);ge.__webglFramebuffer=oe,ge.__useDefaultFramebuffer=oe===void 0};let Vm=N.createFramebuffer();this.setRenderTarget=function(H,oe=0,ge=0){I=H,E=oe,L=ge;let ve=!0,ce=null,Pe=!1,ke=!1;if(H){let He=he.get(H);if(He.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(N.FRAMEBUFFER,null),ve=!1;else if(He.__webglFramebuffer===void 0)fe.setupRenderTarget(H);else if(He.__hasExternalTextures)fe.rebindTextures(H,he.get(H.texture).__webglTexture,he.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let qe=H.depthTexture;if(He.__boundDepthTexture!==qe){if(qe!==null&&he.has(qe)&&(H.width!==qe.image.width||H.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(H)}}let $e=H.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(ke=!0);let je=he.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(je[oe])?ce=je[oe][ge]:ce=je[oe],Pe=!0):H.samples>0&&fe.useMultisampledRTT(H)===!1?ce=he.get(H).__webglMultisampledFramebuffer:Array.isArray(je)?ce=je[ge]:ce=je,S.copy(H.viewport),T.copy(H.scissor),C=H.scissorTest}else S.copy(z).multiplyScalar(R).floor(),T.copy(Z).multiplyScalar(R).floor(),C=W;if(ge!==0&&(ce=Vm),j.bindFramebuffer(N.FRAMEBUFFER,ce)&&ve&&j.drawBuffers(H,ce),j.viewport(S),j.scissor(T),j.setScissorTest(C),Pe){let He=he.get(H.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+oe,He.__webglTexture,ge)}else if(ke){let He=oe;for(let $e=0;$e<H.textures.length;$e++){let je=he.get(H.textures[$e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+$e,je.__webglTexture,ge,He)}}else if(H!==null&&ge!==0){let He=he.get(H.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,ge)}w=-1},this.readRenderTargetPixels=function(H,oe,ge,ve,ce,Pe,ke,Ge=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=he.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke]),He){j.bindFramebuffer(N.FRAMEBUFFER,He);try{let $e=H.textures[Ge],je=$e.format,qe=$e.type;if(!re.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=H.width-ve&&ge>=0&&ge<=H.height-ce&&(H.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ge),N.readPixels(oe,ge,ve,ce,Re.convert(je),Re.convert(qe),Pe))}finally{let $e=I!==null?he.get(I).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(H,oe,ge,ve,ce,Pe,ke,Ge=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=he.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke]),He)if(oe>=0&&oe<=H.width-ve&&ge>=0&&ge<=H.height-ce){j.bindFramebuffer(N.FRAMEBUFFER,He);let $e=H.textures[Ge],je=$e.format,qe=$e.type;if(!re.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,Pe.byteLength,N.STREAM_READ),H.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ge),N.readPixels(oe,ge,ve,ce,Re.convert(je),Re.convert(qe),0);let gt=I!==null?he.get(I).__webglFramebuffer:null;j.bindFramebuffer(N.FRAMEBUFFER,gt);let zt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ed(N,zt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Pe),N.deleteBuffer(ct),N.deleteSync(zt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,oe=null,ge=0){let ve=Math.pow(2,-ge),ce=Math.floor(H.image.width*ve),Pe=Math.floor(H.image.height*ve),ke=oe!==null?oe.x:0,Ge=oe!==null?oe.y:0;fe.setTexture2D(H,0),N.copyTexSubImage2D(N.TEXTURE_2D,ge,0,0,ke,Ge,ce,Pe),j.unbindTexture()};let Gm=N.createFramebuffer(),Wm=N.createFramebuffer();this.copyTextureToTexture=function(H,oe,ge=null,ve=null,ce=0,Pe=null){Pe===null&&(ce!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=ce,ce=0):Pe=0);let ke,Ge,He,$e,je,qe,ct,gt,zt,wt=H.isCompressedTexture?H.mipmaps[Pe]:H.image;if(ge!==null)ke=ge.max.x-ge.min.x,Ge=ge.max.y-ge.min.y,He=ge.isBox3?ge.max.z-ge.min.z:1,$e=ge.min.x,je=ge.min.y,qe=ge.isBox3?ge.min.z:0;else{let $n=Math.pow(2,-ce);ke=Math.floor(wt.width*$n),Ge=Math.floor(wt.height*$n),H.isDataArrayTexture?He=wt.depth:H.isData3DTexture?He=Math.floor(wt.depth*$n):He=1,$e=0,je=0,qe=0}ve!==null?(ct=ve.x,gt=ve.y,zt=ve.z):(ct=0,gt=0,zt=0);let xt=Re.convert(oe.format),Je=Re.convert(oe.type),Ut;oe.isData3DTexture?(fe.setTexture3D(oe,0),Ut=N.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(fe.setTexture2DArray(oe,0),Ut=N.TEXTURE_2D_ARRAY):(fe.setTexture2D(oe,0),Ut=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,oe.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,oe.unpackAlignment);let ft=N.getParameter(N.UNPACK_ROW_LENGTH),zn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),hr=N.getParameter(N.UNPACK_SKIP_PIXELS),Hn=N.getParameter(N.UNPACK_SKIP_ROWS),co=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(N.UNPACK_SKIP_ROWS,je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);let Ft=H.isDataArrayTexture||H.isData3DTexture,Jn=oe.isDataArrayTexture||oe.isData3DTexture;if(H.isDepthTexture){let $n=he.get(H),Mn=he.get(oe),Ln=he.get($n.__renderTarget),eh=he.get(Mn.__renderTarget);j.bindFramebuffer(N.READ_FRAMEBUFFER,Ln.__webglFramebuffer),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,eh.__webglFramebuffer);for(let Ts=0;Ts<He;Ts++)Ft&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(H).__webglTexture,ce,qe+Ts),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(oe).__webglTexture,Pe,zt+Ts)),N.blitFramebuffer($e,je,ke,Ge,ct,gt,ke,Ge,N.DEPTH_BUFFER_BIT,N.NEAREST);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ce!==0||H.isRenderTargetTexture||he.has(H)){let $n=he.get(H),Mn=he.get(oe);j.bindFramebuffer(N.READ_FRAMEBUFFER,Gm),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,Wm);for(let Ln=0;Ln<He;Ln++)Ft?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$n.__webglTexture,ce,qe+Ln):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$n.__webglTexture,ce),Jn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mn.__webglTexture,Pe,zt+Ln):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Mn.__webglTexture,Pe),ce!==0?N.blitFramebuffer($e,je,ke,Ge,ct,gt,ke,Ge,N.COLOR_BUFFER_BIT,N.NEAREST):Jn?N.copyTexSubImage3D(Ut,Pe,ct,gt,zt+Ln,$e,je,ke,Ge):N.copyTexSubImage2D(Ut,Pe,ct,gt,$e,je,ke,Ge);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Jn?H.isDataTexture||H.isData3DTexture?N.texSubImage3D(Ut,Pe,ct,gt,zt,ke,Ge,He,xt,Je,wt.data):oe.isCompressedArrayTexture?N.compressedTexSubImage3D(Ut,Pe,ct,gt,zt,ke,Ge,He,xt,wt.data):N.texSubImage3D(Ut,Pe,ct,gt,zt,ke,Ge,He,xt,Je,wt):H.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Pe,ct,gt,ke,Ge,xt,Je,wt.data):H.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Pe,ct,gt,wt.width,wt.height,xt,wt.data):N.texSubImage2D(N.TEXTURE_2D,Pe,ct,gt,ke,Ge,xt,Je,wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ft),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,zn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,hr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,co),Pe===0&&oe.generateMipmaps&&N.generateMipmap(Ut),j.unbindTexture()},this.initRenderTarget=function(H){he.get(H).__webglFramebuffer===void 0&&fe.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?fe.setTextureCube(H,0):H.isData3DTexture?fe.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?fe.setTexture2DArray(H,0):fe.setTexture2D(H,0),j.unbindTexture()},this.resetState=function(){E=0,L=0,I=null,j.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Jy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=u=>u*u*(3-2*u),o=u=>Math.min(255,Math.max(0,Math.round(u*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let u=4,h=.23;u<=512;u*=2,h*=.74){let f=new Float32Array(u*u);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let g=d*u/512;c[d]=Math.floor(g),a[d]=r(g-c[d])}for(let d=0;d<512;++d){let g=c[d]*u,x=(g+u)%f.length,m=a[d];for(let p=0;p<512;++p){let M=c[p],_=M+1&u-1,v=a[p],b=f[g+M]*(1-v)+f[g+_]*v,E=f[x+M]*(1-v)+f[x+_]*v;e[d*512+p]+=h*(b+(E-b)*m)}}}for(let u=0;u<e.length;++u){t[u*4]=o(e[u]+.5);let h=u+41&511,f=Math.floor(u/512)+173&511;t[u*4+1]=o(e[f*512+h]+.5),t[u*4+2]=o(s()),t[u*4+3]=o(s())}let l=new Gt(t,512,512);return l.wrapS=l.wrapT=Pt,l.magFilter=vt,l.minFilter=Lt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var $y=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Ky=`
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
`;function El(i){let e={weather:{value:Jy()},seconds:{value:0}},t=new Ve(new yt(2,2),new Rt({uniforms:e,vertexShader:$y,fragmentShader:Ky,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function bt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new et,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=sp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=sp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function sp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Qe(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Zi=Math.PI*2,Xr=461329,ia=1579814,Mu=662328,wl=1127786,xn=15115087,yi=16764291,vi=9391138,na=4275002,Sl=2301730,sa=15125937;function Qs(i){let e=new Map;function t(c,l,u,h=0,f=0,d=0){let g=u.index?u.toNonIndexed():u;g.translate(h,f,d);let x=g.attributes.position,m=new Oe(l),p=new Float32Array(x.count*3),M=new Float32Array(x.count*2);for(let _=0;_<x.count;_++)m.toArray(p,3*_),M[_*2]=(x.getX(_)+x.getZ(_)*.38)/95,M[_*2+1]=(x.getY(_)+x.getZ(_)*.19)/95;g.setAttribute("color",new Qe(p,3)),g.setAttribute("uv",new Qe(M,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function n(c,l,u,h,f,d){let g=new dt(u.map(([x,m])=>new Ee(x,m)));t(c,l,new pn(g,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,h-f-d)}function s(c,l,u,h,f=8){let d=new Nn(u.map(g=>new V(...g)));t(c,l,new Sn(d,(u.length-1)*5,h,f))}function r(c,l,u,h,f,d,g,x=d,m=40){let p=new Bt(d,x,g,m).rotateX(Math.PI/2);t(c,l,p,u,h,f-g/2)}function o(c,l,u,h,f,d,g){t(c,l,new tn(d,g,8,d>25?56:28),u,h,f)}function a(c=!1){for(let[l,u]of e){let h=bt(u),f=new Ve(h,l);if(i.add(f),c){let d=f.clone();d.scale.x=-1,i.add(d)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function op(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new Fn(t);return s.colorSpace=Tt,s.anisotropy=4,s}function jy(){let i=op(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Zi/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});i.wrapS=i.wrapT=Pt;let e=(t,n,s)=>new Ke({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new At({vertexColors:!0,color:new Oe(1.6,1.6,1.6)}),lamp:new At({vertexColors:!0})}}function ap(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let h=u*Zi/8,f=h+(a?1:-1)*Zi/16,d=r*(u%2?.74:1),g=[d*Math.cos(h),d*Math.sin(h),0],x=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];c.push(0,0,r*.26,...a?g:x,...a?x:g)}let l=new et;l.setAttribute("position",new Ne(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),i.cast(e,a?yi:xn,l,t,n,s)}}function Qy(i,{metal:e,shell:t,edge:n}){let s=Qs(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Os(r(x).map(([m,p])=>new Ee(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,M]of[[a,-27,Mu,7],[c,-15,sa,7]]){let _=o(x);s.plate(t,p,[..._,[-_[0][0],-1500],[_[0][0],-1500]],m,16,M)}let u=o(c).map(([x,m])=>[x*.944,m-12]);s.plate(t,ia,[...u,[980,-1300],[-980,-1300]],0,21,5);let h=o(l).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...h,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,M,_,v]of[[a,0,-22,10,Xr,t],[a,4,-14,2.7,yi,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,vi,e],[c,3,-9,3.4,xn,e],[c,5,-7,1.25,yi,e],[l,4,6,4,ia,e],[l,0,9,1.1,vi,e]])s.wire(v,_,r(x).map(([b,E])=>[b,E+m,p]),M);s.wire(e,xn,r(c).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let f=Qs(i),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,Mu,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,M,_]of[[24,-29,25,ia,t],[15,-14,13,vi,e],[10,-8,8,sa,t],[1,-5,3,yi,e],[0,-2,1,10344186,n],[20,-4,2,xn,e],[39,-9,4,vi,e]])f.wire(_,M,d.map(([v,b],E)=>[v+x*Math.min(1,E/3),b,m-(E===0?32:0)]),p);f.wire(e,vi,g.map(([x,m])=>[x+18,m,-17]),12),f.wire(e,yi,g.map(([x,m])=>[x+16,m,-6]),3),f.wire(e,xn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,xn,702,-71,0,4,8,5,12),f.finish(!0)}function rp(i){let e=i==="attitude",t=i==="trim",n=op(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;s.fillRect(-u/2,52*l,u,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,Zi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Zi/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=u?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),s.restore(),!e&&u&&s.fillText(String((c+25)%60/5*(i==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new At({map:n,color:new Oe(1.65,1.65,1.65)})}function e2(i,{metal:e,shell:t,edge:n,lamp:s}){let r=Qs(i),o=rp("trim");function a(p,M,_,v){r.disc(t,Xr,M,_,7,v+7,9,v+10),r.disc(e,vi,M,_,12,v+4,6,v+7),r.rim(e,yi,M,_,12,v+3,2.3),r.rim(e,Xr,M,_,13,v,1.55);let b=new Ve(new Bs(v,64),p==="trim"?o:rp(p));return b.position.set(M,_,12.5),i.add(b),b}let c=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,xn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let M of[76,217])for(let _ of[M===76?-155:-172,-265])r.disc(e,vi,p*M,_,5,4.3,5,5,12),r.disc(e,Xr,p*M,_,5.4,2,1,2,6)}r.finish();let h=new lt,f=Qs(h);f.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,yi,0,0,4,4,3,5,16),f.finish();let d=h.clone();h.position.copy(l.position),d.position.copy(u.position),i.add(h,d);let g=Qs(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,vi,x,12,18,5),g.plate(e,yi,x,14,5,3),g.plate(t,ia,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,xn,m,12,16,5),g.plate(t,wl,m,14,4,2);for(let p=0;p<3;p++){let M=364+28*p;g.disc(e,Xr,M,-313,19,12,4,13,24),g.rim(e,xn,M,-313,19,9.5,1.8),g.cast(s,16777215,new qt(8,16,10).scale(1,1,.49),M,-313,19)}for(let[p,M,_]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Xr,p,M,_+2,20,3,21),g.disc(e,vi,p,M,_+12,16,10,18);for(let v=0;v<20;v++){let b=Zi*v/20;g.cast(e,xn,new rt(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),M+16.6*Math.sin(b),_+7)}g.rim(e,yi,p,M,_+12,15.5,1.4),g.disc(e,xn,p,M,_+12.5,14.3,2),g.wire(e,vi,[[p-5,M+12,_+13],[p-2,M+5,_+13]],1)}return g.finish(!0),{needle:h,second:d,horizon:c}}function t2(i,{glove:e,metal:t}){let n=new V(278,42,10),s=new V(.61,-.51,.67).normalize(),r=new V(-.46,.65,.86).projectOnPlane(s).normalize(),o=new V().crossVectors(s,r),a=new Ye().makeBasis(o,s,r).setPosition(n),c=(m,p,M=0)=>new V(Math.sin(M)*p,m,Math.cos(M)*p).applyMatrix4(a);function l(m,p,M,_=0,v=Zi){let b=M.map(([L,I])=>new Ee(I,L)),E=new pi(b,Math.ceil(32*v/Zi),_,v);i.cast(m,p,E.applyMatrix4(a))}let u=(m,p,M)=>i.wire(t,xn,m.map(([_,v])=>c(_,v,p).toArray()),M,6);l(e,na,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,sa,f,-.44,.97);for(let m of[-.44,.53])u(f,m,1.25);l(e,sa,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,Mu,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,xn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=c(103,50.5);ap(i,t,d.x,d.y,d.z,14,new en().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,M=213+m*4,_=[12.8,13,12.2,10.5][m],v=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[M+5,p-1,-22],[M,p-4,-7],[M+4,p-8,7]];i.wire(e,Sl,v,_,12),i.cast(e,na,new qt(_,12,8).scale(1,.98,1.2),...v[5]),i.wire(e,na,v.slice(1,5),_+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,Sl,x,16,14),i.wire(e,na,x.slice(1,4),17.2,14),i.cast(e,na,new qt(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function n2(i,e){let{shell:t,glove:n,metal:s}=e,r=Qs(i);r.plate(t,ia,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,vi,0,0,7,59,41,56),r.disc(t,wl,0,0,21,51,15,60),r.rim(s,xn,0,0,21,48.5,4.4),r.disc(n,Sl,0,0,22,44,6),r.rim(s,yi,0,0,22,43,1.3),ap(r,s,0,0,23,32),r.finish();let o=Qs(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,Sl,a,2,20,9),o.plate(s,xn,a,8,5,5),o.plate(t,wl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,xn,c,13,3,3),o.plate(n,7558212,c,15,3,1),o.wire(n,sa,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,yi,new qt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,wl,new qt(20,24,12).scale(1,.42,.76),234,98,-2),t2(o,e),o.finish(!0)}function cp(i){let e=new lt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new lt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=jy();Qy(e,n);let s=e2(e,n);n2(t,n),i.add(e);function r(o,a,c){let l=tt.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*Zi*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var qr=Math.PI*2,oa=(i,e,t)=>new V(i,e,t),Ji=(i,e=.54,t=.31)=>new Ke({color:i,metalness:e,roughness:t}),ra=i=>new At({color:i,toneMapped:!1}),bu=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function aa(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function i2(i,e,t){let[n,s,r]=bu[e],o=[],a=[],c=[],l=[],u=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),h=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=u.length-1;for(let x=0;x<=f;x++){let m=x/f,p=aa(n,m),M=aa(s,m),_=aa(r,m),v=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let b=0;b<=d;b++){let E=u[b],L=b>10?-.16:.24,I=(M-_)*(L*Math.sin(Math.PI*E)-.11*E);t&&new Oe(h[b]).toArray(l,l.length);let w=o.length/3;if(o.push(i*p,tt.lerp(M,_,E),v+I),a.push(m,E),x<f&&b<d){let y=w+d+1;c.push(w,w+1,y,y,w+1,y+1)}}}let g=new et;return g.setAttribute("position",new Ne(o,3)),g.setAttribute("uv",new Ne(a,2)),t&&g.setAttribute("color",new Ne(l,3)),g.setIndex(c),g.computeVertexNormals(),g}function s2(){return new Rt({transparent:!0,depthWrite:!1,side:Kt,forceSinglePass:!0,vertexShader:`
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
      }`})}function r2(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new Qe(new Float32Array(120*o.length*3),3);c.setUsage(ea);let l=[],u=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let M=l.length/3,_=M+o.length,v=new Oe(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(v.r,v.g,v.b),m<14&&p<o.length-1&&u.push(M,_,M+1,M+1,_,_+1)}let h=new et;h.setIndex(u),h.setAttribute("position",c),h.setAttribute("color",new Ne(l,3)),h.boundingSphere=new Si(oa(0,0,0),.36);let f=Ji(16777215,.61,.37);f.side=Kt,f.vertexColors=!0;let d=new Ve(h,f);d.position.set(e,t,.099),i.add(d);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:tt.lerp(g,x,m);let p=0;for(let M=0;M<8;M++)for(let _=0;_<=14;_++){let v=tt.lerp(g,.34,_/14),b=n*(2.5*(v-g)+.65*(v-.34));for(let E of o){let L=b+(M+E)*qr/8;c.setXYZ(p++,v*Math.cos(L),v*Math.sin(L),.026*v*Math.sin(E*Math.PI))}}c.needsUpdate=!0,h.computeVertexNormals()}}function o2(){let i=[];for(let e of[-1,1])bu.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;i.push({x:e*aa(t,a),y:aa(n,a),z:c-1.6,sign:e,feather:s,t:a})}});return i}function Tl(i,{exterior:e=!1}={}){let t=new lt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=Ji(15050586,.64,.25),s=Ji(16766352,.57,.24),r=Ji(861258,.38),o=Ji(730197,.29,.23),a=e?new Ke({vertexColors:!0,side:Kt,metalness:.39,roughness:.3}):s2(),c=Ji(11033639,.64,.27),l=Ji(2372426),u=Ji(530216),h=Ji(12364945,.45),f=ra(9304319),d=ra(16759637),g=ra(4959187),x=new Map;function m(y,S,T,C,D,k=0,O=0){S.rotateX(O).rotateZ(k).translate(T,C,D),x.has(y)||x.set(y,[]),S.index||S.setIndex(Array.from({length:S.attributes.position.count},(U,R)=>R)),x.get(y).push(S)}let p=(y,S,T,C,...D)=>m(y,new rt(S,T,C),...D),M=(y,S,T,C,D,k,O=!1)=>m(y,new tn(S,T,6,S>.5?96:S>.2?64:20),C,D,k,0,O?Math.PI/2:0),_=(y,S,T,C)=>m(y,new Bt(S,S,T,128),0,C,0);function v(y,S,T){let C=new Nn(S);m(y,new Sn(C,Math.max(4,S.length),T,5,!1),0,0,0)}function b(y,S,T,C,D){m(y,new pn(S,{depth:C,bevelEnabled:D>0,bevelSegments:2,bevelThickness:D,bevelSize:D}),0,0,T)}if(!e){_(u,1.6,.085,.0425),_(n,1.571,.025,.095),_(l,1.54,.188,.201),_(n,1.552,.035,.311),_(r,1.523,.045,.35),_(u,1.42,.045,.369),_(l,1.025,.016,.397);for(let[S,T,C,D]of[[1.581,.009,.083,d],[1.539,.012,.26,u],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,n]])M(D,S,T,0,C,0,!0);for(let S=0;S<64;S++){let T=qr*S/64,C=Math.sin(T),D=Math.cos(T),k=new rt(.018,.008,S%4?.05:.175);m(S%4?l:n,k.rotateY(T),C*1.245,.393,D*1.245),!(S%4)&&(m(u,new rt(.29,.122,.035).rotateY(T),C*1.54,.184,D*1.54),m(d,new rt(.21,.028,.015).rotateY(T),C*1.56,.183,D*1.56))}_(r,.21,.044,.426),M(f,.144,.01,0,.45,0,!0),m(f,new Bt(.007,.025,.185,16),0,.539,0);let y=ra(7659519);y.transparent=!0,y.depthWrite=!1,y.opacity=.33,m(y,new Bt(.004,.012,.632,12),0,.91,0),M(f,.974,.008,0,.417,0,!0),M(g,.484,.005,0,.419,0,!0),M(c,1.538,.014,0,.28,0,!0),M(s,1.52,.009,0,.365,0,!0)}function E(y,S,T,C,D=.004){let k=new dt(S.map(([O,U])=>new Ee(O,U)));k.closePath(),b(y,k,T,C,D)}E(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),E(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),E(u,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),E(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),E(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),E(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let y of[-1,1]){E(y<0?h:l,[[0,1.27],[y*.045,1.782],[0,1.756]],.15,.014);for(let S=0;S<4;S++){let T=1.889+S*.084;v(S%2?n:s,[oa(0,T-.044,.213),oa(y*.052,T,.213),oa(0,T+.044,.213)],.005),p(n,.062,.006,.009,y*.041,T,.212,y*.81)}}p(s,.008,.34,.009,0,2.016,.214);let L=[];for(let y of[-1,1]){let R=function(Q,se,Y,ne,me,ye){let Ae=[[se,ne+ye],[se+ye,ne],[Y-ye,ne],[Y,ne+ye],[Y,me-ye],[Y-ye,me],[se+ye,me],[se,me-ye],[se,ne+ye]].map(([De,Xe])=>new Ee(De,Xe));m(Q,new pi(Ae,72),S,T,0,0,Math.PI/2)};for(let Q=bu.length-1;Q>=0;Q--)m(a,i2(y,Q,e),0,0,0);let S=y*.732,T=2.511,C=Math.atan(.57)*y,D=Q=>1.867+.57*Q,k=(Q,se,...Y)=>E(Q,se.map(([ne,me])=>[y*ne,me]),...Y);k(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),k(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),k(h,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,y*.267,2.17,.077,y*.384),p(u,.153,.05,.012,y*.267,2.17,.096,y*.384);for(let Q=-3;Q<=3;Q++){let se=.267+Q*.019;p(s,.005,.044,.006,y*se,2.17+(se-.267)*.404,.105,-y*.36)}let O=ra(8843263),U=(Q,se,Y,ne,me=0)=>p(Q,1.712,se,Y,.84*y,D(.84)+me,ne,C);U(u,.145,.098,-.038),U(c,.119,.029,.022),U(l,.096,.022,.046),U(r,.06,.01,.061),U(O,.025,.01,.071),U(s,.009,.013,.042,-.065);for(let Q of[.263,.342,1.2,1.285])p(n,.028,.172,.103,y*Q,D(Q),-.034,C);for(let Q of[-1,1]){let se=S+Q*.395;k(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([ne,me])=>[.732+Q*y*ne,me]),-.102,.202),p(s,.018,.326,.013,se+Q*.008,T-.17,.108,Q*.205);let Y=(ne,me,ye,Ae)=>m(ne,new Bt(me,me,ye,24),se,T,Ae,0,Math.PI/2);Y(c,.065,.263,.012),Y(s,.053,.012,.151),Y(l,.044,.014,.166),Y(n,.026,.011,.18),M(s,.024,.004,se,T,.187)}R(l,.314,.399,-.125,.105,.012),R(n,.305,.41,.104,.153,.008),R(o,.319,.385,.15,.174,.005),M(s,.402,.009,S,T,.154),M(c,.394,.008,S,T,.151),M(s,.385,.005,S,T,.171),M(n,.396,.013,S,T,-.113),M(s,.315,.007,S,T,.165),M(c,.313,.009,S,T,-.081);for(let Q=0;Q<16;Q++){let se=qr*Q/16,Y=(De,Xe)=>[S+Math.cos(De)*Xe,T+Math.sin(De)*Xe];p(n,.026,.031,.203,...Y(se,.397),-.004,se),p(c,.014,.013,.19,...Y(se,.412),-.004,se);let ne=[];for(let De=0;De<=8;De++){let Xe=De/8;ne.push(oa(...Y(se+Xe*qr/16,.347+.022*Math.sin(Math.PI*Xe)),.177))}if(v(n,ne,.0026),Q%2)continue;let[me,ye]=Y(se,.349),Ae=[];for(let De=0;De<16;De++){let Xe=se+De*qr/16,N=De%2?.012:.024;Ae.push([me+N*Math.cos(Xe),ye+N*Math.sin(Xe)])}E(s,Ae,.177,.005,0),p(o,.014,.014,.007,me,ye,.185,se+qr/8)}let B=1.471,P=D(B);p(u,.424,.207,.187,B*y,P,.022,C),p(n,.406,.192,.025,B*y,P,.129,C),p(l,.383,.164,.025,B*y,P,.148,C);for(let Q of[-1,1]){let se=Q*.205;p(s,.022,.206,.176,B*y+se*Math.cos(C),P+se*Math.sin(C),.097,C)}let z=[];for(let Q=0;Q<3;Q++){let se=(Q-1)*.123,Y=B*y+se*Math.cos(C),ne=P+se*Math.sin(C);if(p(u,.11,.139,.014,Y,ne,.166,C),Q===2)continue;let me=new lt;me.position.set(Y,ne,.185),me.rotation.z=C;let ye=new Ve(new rt(.103,.129,.014),f);me.add(ye);let Ae=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][Q].map(([De,Xe,N,q])=>new rt(.013*Math.hypot(N-De,q-Xe)+.01,.012,.006).rotateZ(Math.atan2(q-Xe,N-De)).translate((De+N-4)*.0065,(Xe+q-6)*.0065,.01));me.add(new Ve(bt(Ae),u)),t.add(me),me.visible=!1,z.push(me)}p(n,.274,.092,.09,S,T-.395,.155);for(let Q of[-.078,0,.078])p(n,.009,.049,.009,S+Q,T-.395,.22);p(u,.25,.069,.024,S,T-.395,.209);let Z=new Ve(new rt(.08,.057,.026),s);Z.position.set(S,T-.395,.23),t.add(Z);let W=new Ve(new rt(.078,.044,.013),f);W.rotation.z=C,t.add(W),L.push({stamps:z,counter:Z,pulse:W,track:O,sign:y,x:S,railY:D,iris:r2(t,S,T,y)})}for(let[y,S]of x){let T=bt(S);t.add(new Ve(T,y));for(let C of S)C.dispose()}x.clear();let I=-1;function w(y,S,T){let C=I<0?1:1-Math.exp(-13*Math.max(0,y-I));I=y;let D=S.scene,k=D==="gate"||D==="trace"||D==="proof";for(let O=0;O<2;O++){let U=L[O],R=k?T?.[O]:null,B="",P="",z=!1,Z=!1;R?(P=R.slot,(R.receipt==="A"||R.receipt==="B")&&(B=R.receipt),z=R.receipt==="Empty"||/denied|blocked|suppressed/.test(R.label),Z=R.label==="B released"):D==="pair"||D==="extra"?(z=D==="extra"&&O===1,B="AB"):D==="queue"||D==="contain"?P="A":D==="comparison"?(z=O===1&&S.choice==="WITHDRAW",z||(B="A")):D==="outcome"?(P="A",z=S.policy==="SHUTDOWN",z||(B="A")):D==="solved"&&(B="B",P="B"),U.iris(z?.003:P==="A"&&!B?.145:.302,C),U.counter.position.x=U.x+(P==="A"?-.078:P==="B"?.078:0),U.track.color.setHex(z?16753477:P==="A"&&!B?16174726:8843263),U.pulse.visible=Z;let W=.185+y*.83%1*1.128;U.pulse.position.set(W*U.sign,U.railY(W),.084);for(let Q=0;Q<U.stamps.length;Q++)U.stamps[Q].visible=B.includes("AB"[Q])}}return w(0,{scene:"deck"}),{update:w,perches:e?[]:o2()}}var Yr=[-1,1],xs=(i,e=.54,t=.33)=>new Ke({color:i,metalness:e,roughness:t}),Eu=(i,e)=>new At({color:new Oe(i).multiplyScalar(e)});function a2(i){let e=new Map;function t(o,a,c=0,l=0,u=0,h=0){h&&a.rotateZ(h),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let c=new et,l=a.reduce((p,M)=>p+M.attributes.position.count,0),u=a.reduce((p,M)=>p+(M.index?.count??M.attributes.position.count),0),h=l>65535?new Uint32Array(u):new Uint16Array(u),f=new Float32Array(l*3),d=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*x),d.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let M=p.index?.count??p.attributes.position.count;for(let _=0;_<M;_++)h[m++]=x+(p.index?p.index.array[_]:_);x+=p.attributes.position.count,p.dispose()}c.setIndex(new Qe(h,1)),c.setAttribute("position",new Qe(f,3)),c.setAttribute("normal",new Qe(d,3)),c.setAttribute("uv",new Qe(g,2)),i.add(new Ve(c,o))}e.clear()}function s(o,a,c,l,...u){t(o,new rt(a,c,l),...u)}function r(o,a,c,l,u){t(o,new pn(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:n}}function c2(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*n()+a,e[l+1]=182+a+37*n()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Gt(e,128,128);s.magFilter=vt,s.minFilter=Lt,s.wrapS=s.wrapT=Pt,s.generateMipmaps=!0,s.needsUpdate=!0;let r=xs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function Al(i,e){let t=new dt;function n([s,r,o,a,c,l],u){let h=u?1:-1;u?t.lineTo(h*s,-3.06):t.moveTo(h*s,-3.06),t.lineTo(h*r,-.28),t.quadraticCurveTo(h*o,.59,h*a,1.05),t.lineTo(h*c,l-.16),t.quadraticCurveTo(h*(c-.28),l,h*(c-.65),l),t.lineTo(-h*(c-.65),l),t.quadraticCurveTo(-h*(c-.28),l,-h*c,l-.16),t.lineTo(-h*a,1.05),t.quadraticCurveTo(-h*o,.59,-h*r,-.28),t.lineTo(-h*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function l2(i){let e=new dt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new Ee(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(i)),e.closePath();let n=new dn(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function lp(i){let e=new lt;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=a2(e),o=xs(330774,.28,.64),a=xs(1516340),c=xs(2372426,.49,.39),l=c2(),u=xs(730712,.42,.25),h=xs(14722140,.68,.25),f=xs(9589549,.61),d=xs(15128506,.28),g=Eu(16756048,4.7),x=Eu(16750142,1.55),m=Eu(7333631,1.65),p=S=>new dt(S.map(([T,C])=>new Ee(T,C))),M=S=>[8+S,8+S,8+S,7.28+S,2.4+S*.32,4+S],_=S=>[10.94+S,10.16+S,9.93+S,9.45+S,6.6+S,5.11+S],v=(S,T,C,D,k,O,U)=>s(S,Al(T(C),T(D)),k,O,U),b=new lt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),Tl(b,{exterior:!0}),s(a,Al(M(.75),_(.2)),-.85,21.3,.07),s(l,Al(M(.21),_(.04)),.05,.98,.055),s(a,Al(M(.37),_(-.28)),.13,.12,.034),v(f,_,-.17,-.052,.147,.095,.017),v(h,M,.2,.32,.157,.2,.019),v(o,M,.01,.18,.11,1.05,.01),v(x,M,.055,.094,.133,.055,.007);for(let S=0;S<5;S++){let T=-1.46-3.34*S;v(c,M,.03,.85,T,.48,.044),v(f,M,.01,.27,T+.056,.5,.018),v(g,M,.068,.151,T+.082,.19,.01),v(h,M,.6,.66,T+.049,.08,.009);for(let C of Yr)n(a,.98,.52,.89,C*8.31,-2.74,T-.28),n(l,.67,.18,.91,C*8.23,-2.42,T-.28),n(g,.28,.064,.08,C*8.23,-2.7,T+.19)}for(let S of[.21,-4.62,-11.3]){n(u,4.13,.85,.21,0,4.49,S);for(let T of[4.076,4.897])n(h,4.2,.053,.09,0,T,S+.12);for(let T=-2;T<=2;T++){let C=T===0?.67:.46,D=new pn(l2(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(h,D,T*.799,4.49,S+.13),n(T?l:x,.185,.185,.056,T*.799,4.49,S+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(c,24.7,.51,27.8,0,-3.34,-11.7),n(h,24.76,.074,.12,0,-3.32,2.24),n(c,22.8,1.38,15.25,0,5.64,-14.7);for(let S of Yr){let T=(D,k,O,U,R)=>s(D,p(k.map(([B,P])=>[S*B,P])),O,U,R),C=(D,k,O,U,R,B,P,z=0)=>n(D,k,O,U,R*S,B,P,z*S);T(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),T(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),T(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),T(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),T(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(h,9.85,.072,.11,14.05,-3.04,.95),C(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(h,6.73,.042,.09,13.25,1.04,-.72);for(let D=0;D<18;D++){let k=10.35+.34*D;C(D%4===0?x:g,.262,.173,.09,k,1.31,-.73),D%3===0&&C(l,.113,3.82,.22,k,-1.07,-.83),D%5!==0&&C(D%3?x:g,.166,.2,.08,k+.17,-2.45,-.76)}for(let D=0;D<40;D++){let k=18.4+.46*D,O=.41-.093*(k-18.4);D%9!==0&&C(D%5?x:g,.35,.108,.09,k,O,-3.62,-.093)}for(let D=0;D<8;D++){C(l,.37,2.36-.155*D,.54,19.25+D*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+D*.84,4.04,-3.04,.22);for(let k=0;k<2;k++)C((D+k)%3?g:x,.246,.168,.13,7.73+D*.84-k*.16,3.15+k*.78,-2.96)}T(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(f,2.45,.08,.31,10.11,-2.33,.57);for(let D of[9.62,10.15,10.68])C(g,.197,.126,.048,D,-2.66,.68);for(let D=0;D<5;D++){let k=9.99-.226*D,O=-1.95+.617*D;t(h,new Bt(.078,.084,.09,8).rotateX(Math.PI/2),S*k,O,.191),C(o,.088,.019,.027,k,O,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let S=-15;S<=15;S++){let T=.53*S;n(a,.45,7.1,.091,T,.52,-15.91),S%4===0&&n(f,.043,7.1,.057,T,.52,-15.83)}for(let[S,T,C,D]of[[o,3.21,.14,-2.93],[h,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(S,new Bt(T,T,C,64),0,D,-12.4);for(let S of Yr){n(l,.255,.81,.6,S*.92,-2.11,-12.39,S*.21);for(let T=0;T<2;T++){let C=-1.025-T*.32,D=S*(2.83-T*.17),k=new dt;k.moveTo(0,-1.98),k.bezierCurveTo(.24*S,C+.26,1.87*S,C-.98,D,C),k.bezierCurveTo(2.07*S,C-.99,.45*S,-1.47,0,-1.98),k.closePath(),s(h,k,-11.96-T*.26,.94,.051),s(d,k,-11.9-T*.26,.075,.015)}n(m,.69,.046,.12,S*.97,-1.805,-11.96)}t(u,new qt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(h,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let S=0;S<27;S++){let T=-15+S*2;for(let C=0;C<8;C++)n(l,1.983,.085,1.981,C*2-7,-3.0425,T);for(let C of Yr){let D=C*7.69;n(a,.61,.181,1.983,D,-2.936,T),n(h,.09,.033,1.974,C*7.45,-2.842,T),n(x,.113,.071,.344,D,-2.829,T),T<0&&(n(c,.85,.47,1.99,D,-2.71,T),n(g,.132,.084,.436,C*7.259,-2.68,T))}}for(let S of Yr){for(let T of[4.08,4.79,6.86])n(f,.046,.02,38,S*T,-2.992,19);n(o,.62,.022,38,S*4.435,-2.991,19),n(h,.129,.045,9.45,S*.56,-2.993,-4.725),n(x,.052,.021,9.45,S*.56,-2.963,-4.725);for(let T=0;T<6;T++)n(c,.57,.26,6.31,S*6.64,-3.58,3.16+6.33*T),n(l,15.9,.17,.21,0,-3.46,2.95+6.32*T+S*.54)}let E=24,L=new Ns(new rt(.424,.074,.781),g,E*2);L.name="Paired approach lights";let I=new Ye;for(let S=0;S<E;S++){let T=(S+.5)*38/E;for(let C of Yr){let D=C*4.435;n(f,.546,.052,.912,D,-2.963,T),L.setMatrixAt(S*2+(C>0?1:0),I.makeTranslation(D,-2.929,T))}}r(),e.add(L);let w=new Oe;function y(S){for(let T=0;T<E;T++){let C=(T/E+S*.56)%1,D=.76+1.65*Math.exp(-260*(C-.5)**2);w.setScalar(D),L.setColorAt(T*2,w),L.setColorAt(T*2+1,w)}L.instanceColor.needsUpdate=!0}return y(0),L.instanceColor.setUsage(ea),{update:y}}var Rl=class extends Wi{constructor(){super();let e=new rt;e.deleteAttribute("uv");let t=new Ke({side:nn}),n=new Ke,s=new Ti(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ve(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ns(e,n,6),a=new $t;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ve(e,Zr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ve(e,Zr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Ve(e,Zr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ve(e,Zr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ve(e,Zr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ve(e,Zr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zr(i){return new Wo({color:0,emissive:16777215,emissiveIntensity:i})}var Jr=class i extends Ve{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ht;let n=this,s=t.color!==void 0?new Oe(t.color):new Oe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new jn,h=new V,f=new V,d=new V,g=new Ye,x=new V(0,0,-1),m=new at,p=new V,M=new V,_=new at,v=new Ye,b=this.camera,E=new Un(r,o,{samples:l,type:Ri}),L=new Rt({name:c.name!==void 0?c.name:"unspecified",uniforms:xl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});L.uniforms.tDiffuse.value=E.texture,L.uniforms.color.value=s,L.uniforms.textureMatrix.value=v,this.material=L,this.onBeforeRender=function(I,w,y){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),M.subVectors(f,x),M.reflect(h).negate(),M.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(h),b.lookAt(M),b.far=y.far,b.updateMatrixWorld(),b.projectionMatrix.copy(y.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b.projectionMatrix),v.multiply(b.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let T=b.projectionMatrix;_.x=(Math.sign(m.x)+T.elements[8])/T.elements[0],_.y=(Math.sign(m.y)+T.elements[9])/T.elements[5],_.z=-1,_.w=(1+T.elements[10])/T.elements[14],m.multiplyScalar(2/m.dot(_)),T.elements[2]=m.x,T.elements[6]=m.y,T.elements[10]=m.z+1-a,T.elements[14]=m.w,n.visible=!1;let C=I.getRenderTarget(),D=I.xr.enabled,k=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(E),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(w,b),I.xr.enabled=D,I.shadowMap.autoUpdate=k,I.setRenderTarget(C);let O=y.viewport;O!==void 0&&I.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};Jr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function h2(i){let e=new Jr(new yt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Jr.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Yo,e.renderOrder=-10,i.add(e),e}var hp=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function up(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=h2(e),n=(m=!1)=>new Un(1,1,{type:Ri,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new Gs(-1,1,1,-1,0,1),c=new Ee,l=new Rt({vertexShader:hp,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new Ee},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new Rt({vertexShader:hp,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new Ve(new yt(2,2),l);h.frustumCulled=!1;function f(){i.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,M,_,v){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(M/p.width,_/p.height),l.uniforms.extract.value=v,i.setRenderTarget(p),i.render(h,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),h.material=l,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),h.material=u,i.setRenderTarget(null),i.render(h,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,h.geometry,l,u])m.dispose()}return f(),{draw:g,resize:f,dispose:x}}var ca=new V;function ti(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ca.copy(e),ca[n]=0,ca.normalize();let l=.5*o/(o+a),u=1-ca.angleTo(i)/c;return Math.sign(ca[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ni=class i extends rt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new V,m=.5/o;for(let p=0,M=0;p<h.length;p+=3,M+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=ti(x,l,"z","y",r,n),d[M+1]=1-ti(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[M+0]=1-ti(x,l,"z","y",r,n),d[M+1]=1-ti(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[M+0]=1-ti(x,l,"x","z",r,e),d[M+1]=ti(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-ti(x,l,"x","z",r,e),d[M+1]=1-ti(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-ti(x,l,"x","y",r,e),d[M+1]=1-ti(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[M+0]=ti(x,l,"x","y",r,e),d[M+1]=1-ti(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var $i=2*Math.PI,{sin:sn,cos:ii}=Math,{smoothstep:Tn,lerp:_s}=tt,Su=5985624,gp=4275524,xp=15127476,fp=1191004,Tu=15772492,u2=16766874;function f2(){let e=new Uint8Array(65536),t=1949;function n(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let s=Array.from({length:256},()=>[n(),n()]),r=Array.from({length:64},n);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,u=a/8,h=9,f=9;for(let L=Math.floor(l)-1;L<=Math.floor(l)+1;L++)for(let I=Math.floor(u)-1;I<=Math.floor(u)+1;I++){let[w,y]=s[(L&15)+(I&15)*16],S=(l-L-w)**2+(u-I-y)**2;S<h?(f=h,h=S):S<f&&(f=S)}let d=.12+.72*Tn(f-h,0,.26)+.16*n(),g=.5+.24*ii($i*(c+a)/8)+.18*sn($i*(c-a)/4)+.08*n(),x=c/16,m=a/16,p=Math.floor(x),M=Math.floor(m),_=Tn(x-p,0,1),v=Tn(m-M,0,1),b=(L,I)=>r[(L&7)+(I&7)*8],E=_s(_s(b(p,M),b(p+1,M),_),_s(b(p,M+1),b(p+1,M+1),_),v);e.set([d*255,g*255,E*255,255],(a*128+c)*4)}let o=new Gt(e,128,128);return o.wrapS=o.wrapT=Pt,o.generateMipmaps=!0,o.minFilter=Lt,o.magFilter=vt,o.anisotropy=4,o.needsUpdate=!0,o}function d2(i){i.uniforms.grain={value:this.grain},i.uniforms.ember=this.ember,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function p2(){let i=new Ke({vertexColors:!0});return i.grain=f2(),i.ember={value:new at(0,0,-1,0)},i.onBeforeCompile=d2,i}function dp(i,e){let t=i.attributes.position.count;return i.setAttribute("stuff",new Qe(new Float32Array(t).fill(e),1)),i}function er(i,e,t){let n=[],s=[],r=[],o=[],a=new Oe,c=u=>n[3*u]!==n[3*u+3]||n[3*u+1]!==n[3*u+4]||n[3*u+2]!==n[3*u+5];for(let u=0;u<=e;u++)for(let h=0;h<=i;h++){let[f,d,g,x,m]=t(h/i,u/e,u);if(n.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),h&&u){let p=u*(i+1)+h,M=p-i-2;c(M)&&o.push(M,M+1,p),c(p-1)&&o.push(M,p,p-1)}}let l=new et;return l.setIndex(o),l.setAttribute("position",new Ne(n,3)),l.setAttribute("color",new Ne(s,3)),l.setAttribute("uv",new Ne(r,2)),l.computeVertexNormals(),l}function Au(i,e,t,n=32){let s=Array.from({length:n+1},(l,u)=>i(u/n)),r=new Nn(s),o=new Sn(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Oe(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new Qe(a,3)),o}function pp(i,e,t=0){let n=Tn(e,1,66),s=Tn(e,73,104),r=sn(i)*(35+12*n-6*s+t),o=ii(i),c=Math.max(0,o)*Tn(e,38,86)*(1.2*ii((r+10)*.28)-r*.055),l=o*(26-4*n-8*s+t)+c;return new V(r,l,-e)}function m2(i,e,t){i.push(er(48,29,(o,a,c)=>{if(c===29)return[new V(0,0,-97),Su,.53,o*8,3.6];let u=-9+c/28*111,h=$i*(o-.5),f=pp(h,u);return f.z+=Tn(u,78,102)*(4+10*(f.x/44)**2+f.x*.08),[f,Su,.96-.37*Tn(u,79,102),o*12,u/20]}));function n(o,a){let c=_s(-1.19+.27*a,1.08-.14*a,o),l=_s(-1,75+12*sn(Math.PI*o),a),u=sn(o*Math.PI)*sn(a*Math.PI);return pp(c,l,1.25+2.35*u)}function s(o,a){let c=.23+.1*(1-Tn(a,.1,.85));return n(_s(c,.99,o),_s(.17+.18*(1-o)**3,1,a))}e.push(er(28,20,(o,a)=>[n(o,a),xp,.84+.16*a,o*5,a*5])),i.push(er(22,18,(o,a)=>{let c=s(o,a);return c.y+=1.1+sn(o*Math.PI)*sn(a*Math.PI),[c,gp,.96,o*3.4,a*3.7]}));let r=[o=>n(0,o),o=>s(0,o),o=>s(o,0),o=>n(1,o),o=>n(o,1)];for(let o of r)t.push(Au(o,1.35,Tu));for(let o=0;o<18;o++)t.push(Au(a=>n(.047,(o+.64*a)/18),.46,u2,3))}function g2(i,e,t){function n(o,a,c){o.push(er(40,c.length-1,(l,u,h)=>{let[f,d,g=1]=c[h],x=$i*(l-.5);return[new V(d*sn(x),.83*d*ii(x),f),a,g,10*l,f/26]}))}n(i,xp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,fp,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,Tu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=er(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*ii(o*$i),h=37+l*sn(o*$i),f=47+(h-21)*3/31,d=Math.sqrt(f*f-u*u)*.83+(a?1:5);return[new V(u,d,h),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=ii(a*.185+1.5*sn(o*2+a*.018)),l=45+(a-52)*.14+2*sn(3*o+a*.06)+4.5*c;return new V(l*sn(o),l*.83*ii(o),a)}e.push(er(40,56,(o,a)=>{let c=270-222*a,l=$i*(o-.5);return[r(l,c),fp,.8+.18*sn(c*.185+l),o*12,c/28]})),t.push(Au(o=>r(-.36,56+210*o),1.32,Tu,72))}function x2(i,e){let t=i===4,[n,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],l=new V(n,s,r),u=40,h=i===0?e:0,f=t?.72:1+.077*i,d=i&&!t?e:0;return er(16,u,(g,x,m)=>{let p=$i*(g-.5),M=Tn(x,.34,.56),_=Tn(x,.65,.81),v=(.34+.84*M+.51*_)*f+d*(.3+.78*M+.5*_),b=_s(v,-.055+.09*M+.19*_,h),E=t?c+(.67-e*.29)*M:c,L=ii(b),I=sn(b),w=ii(E),y=sn(E);if(g===0&&m){let Z=a/u;l.x+=y*L*Z,l.y-=I*Z,l.z-=w*L*Z}let S=Z=>Math.exp(-((x-Z)**2)*2200),T=S(.45)+S(.725),C=.05*ii(44*Math.PI*x+1.4*sn(p))*(S(.4)+S(.5)+S(.675)),D=Math.sqrt(Math.max(0,1-Math.max(0,(x-.875)/.125)**2)),k=t?.68*(1-Tn(x,0,.6)):.21*(1-Tn(x,0,.25)),O=Math.sqrt(1-Math.min(0,x/.16-1)**2),U=o*O*D*(1+k-.12*x-.08*T+C),R=sn(p)*U,B=ii(p)*U*1.12,P=new V(l.x+R*w+B*y*I,l.y+B*L,l.z+R*y-B*w*I),z=(.76+.24*ii(p))*(1-.45*T+C);return[P,x>.725?gp:Su,z,g*5,x*a/16]})}function v2(){let i=new lt;i.scale.setScalar(.001);let e=[],t=[],n=[],s=[];m2(e,t,s),g2(t,n,s);let r=p2(),o=[e,t,n,s].flatMap((f,d)=>f.map(g=>dp(g,d)));i.add(new Ve(bt(o),r));let a=f=>bt(Array.from({length:5},(d,g)=>x2(g,f))),c=dp(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let f of["position","normal"])c.morphAttributes[f]=l.map(d=>d.attributes[f]);let u=new Ve(c,r);i.add(u);let h=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:i,weights:u.morphTargetInfluences,pad:h,ember:r.ember.value}}var Ms=.2,Ii=.9,y2=.29,wu=.4,tr=.54,$r=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)};function Ru(i){return!(i>Ms)||i>=tr?0:i<wu?$r((i-Ms)/(y2-Ms)):1-$r((i-wu)/(tr-wu))}function Cu(i){if(!(i>=0)||i>=Ii)return 0;let e=1-$r((i-tr)/(Ii-tr));return(.2*$r(i/.05)+.8*$r((i-Ms+.02)/.08))*e}function _2(i){return!(i>0)||i>=Ii?1:i<Ms?(1-i/Ms)**2:i<=tr?0:$r((i-tr)/(Ii-tr))**1.4}var vp=2.45,M2=.45,b2=new V(.29,-.36,-.12),[vs,Cl,Il,Pl,ys,mp]=Array.from({length:6},()=>new V),E2=new Ye;function w2(i,e,t,n,s,r=vp){let o=i.length();if(!(o>M2&&o<r)||i.z>-.6*o||(ys.copy(e).negate(),ys.dot(i)<.4*o))return!1;let a=tt.clamp(.36+.12*o,.46,.64);s.scale=o/a,vs.copy(i).divideScalar(s.scale).sub(b2).normalize();let c=Math.acos(tt.clamp(vs.dot(ys),-1,1)),l=tt.clamp(c,.72,1.02)-n;Il.copy(vs).addScaledVector(ys,-vs.dot(ys)).normalize(),vs.copy(ys).multiplyScalar(Math.cos(l)).addScaledVector(Il,Math.sin(l)),Cl.copy(e).addScaledVector(vs,-e.dot(vs)).normalize(),Pl.copy(vs).negate(),Il.crossVectors(Cl,Pl),s.quaternion.setFromRotationMatrix(E2.makeBasis(Il,Cl,Pl));let u=ys.dot(Cl),h=ys.dot(Pl),f=-1/0;for(let d=0;d<t.length;d+=3){let g=t[d+1]*u+t[d+2]*h;g>f&&(f=g,mp.set(t[d],t[d+1],t[d+2]))}return s.position.copy(i).sub(mp.multiplyScalar(s.scale*.001).applyQuaternion(s.quaternion)),!0}function yp(i){let{wrist:e,weights:t,pad:n,ember:s}=v2(),r=e.clone();r.scale.x*=-1;let o=new lt;o.name="Pilot gloves",o.visible=!1,o.add(r,e),i.add(o);let a=0,c=0,l=0,u=0,h=null,f=1/0,d=new V,g=new V,x=new en,m={scale:1,position:new V,quaternion:new en},p=new en().setFromEuler(new fn(-.5,.1,.5,"YXZ"));function M(L,I,w,y){let S=c*(1-y),T=S*(.5+.5*w),C=y*(1-y);L.position.set(I*(.295-.036*T-.095*y),-.435+.121*S+.052*T+.196*y+.07*C,-.316-.088*T-.131*y),L.rotation.set(.1+.075*T+.05*y,I*(.19+.08*T+.28*y),I*(.52-.32*y+.07*S*w),"YXZ"),L.scale.set(I*.001,.001,.001)}function _(L){let I=L*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(I-w-1))}function v(L,I,w){return x.copy(i.quaternion).invert(),d.copy(h.point).addScaledVector(h.normal,-h.travel*L).sub(i.position).applyQuaternion(x),g.copy(h.normal).applyQuaternion(x),w2(d,g,n,I,m,w)}function b(){let L=_2(f),I=Ru(f);if(!v(I,.07*I,vp+.5))return!1;let{scale:w,position:y,quaternion:S}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(S).slerp(p,.62*L),e.position.copy(y).addScaledVector(g,.085*w*Math.sqrt(L)),e.position.x+=.2*w*L,e.position.y-=.3*w*L,e.position.z+=.1*w*L,_(1-Tn(L,.25,.95)*.6),s.set(d.x,d.y,d.z,9*Cu(f)),!0}function E(){a=u=l=c=0,f=1/0,h=null,t.fill(0),o.visible=!1}return{reset:E,use(L){return L?.point?f<Ii?!1:(h=L,v(0,0)?(f=l=u=0,!0):(h=null,!1)):(u=.25,!1)},update(L,I,w,y){if(!y){E();return}let S=tt.clamp(I,0,.1),T=tt.clamp(w/1.8,0,1);if(a=(a+S*(4+2.8*T))%$i,c=tt.damp(c,T,10,S),l=tt.damp(l,u>0?1:0,u>0?18:10,S),u=Math.max(0,u-S),h&&(f+=S,(f>=Ii||!b())&&(h=null,f=1/0)),o.visible=!!h||c+l>.003,!o.visible)return;let C=Math.sin(a);M(r,-1,-C,0),r.visible=c>.003,!h&&(s.w=0,M(e,1,C,l),_(Tn(l,.05,.93)))}}}var _i=Math.PI*2,{sin:Ki,cos:ji}=Math,ha=.21,Ep=14,_p={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},S2=["EARLY","MIDDLE","LATE"],T2=["trace","proof","contain","outcome","solved"],Mp="#8ff6f1",A2="#ffc778";function wp(i,e){return!i||i.slot==="Free"?"free":e===2||/released|observed/.test(i.label)?"spent":"held"}function R2(i,e,t,n){let s={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[i];if(i==="main"){let r=e.scene==="solved";return{title:s,tag:"REHEARSAL",lit:n||r,line:r||n?_p[e.scene]:"Dispatch paused",note:r?"B \xD71 in your inbox":""}}return!T2.includes(e.scene)||t.length<2?{title:s,tag:"NO RECORD OPEN",lit:n,line:n?_p[e.scene]:"Awaiting link",note:""}:{title:s,tag:"SAVED RECORD",lit:!0,note:S2[e.row]+" TRIAL",lanes:t.map((r,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+r.seq,value:i==="archive"?r.receipt==="A"||r.receipt==="B"?r.receipt+" \xD71":r.receipt.toUpperCase():r.slot==="Free"?"FREE":r.slot+" "+wp(r,e.row).toUpperCase()}))}}function C2(){let t=new Uint8Array(262144),n=4889;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=[];function o(...x){let m=r.at(-1)??[0,0];for(let p=1;p<=14;p++){let M=p/14,_=1-M;r.push([0,1].map(v=>_**3*m[v]+3*_*_*M*x[v]+3*_*M*M*x[v+2]+M**3*x[v+4]))}}r.push([0,0]),o(13,60,48,59,57,71),r.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(x,m,[p,M],[_,v]){let b=_-p,E=v-M,L=Math.min(1,Math.max(0,((x-p)*b+(m-M)*E)/(b*b+E*E)));return Math.hypot(x-p-L*b,m-M-L*E)}let c=(x,m)=>Math.min(Math.hypot((x-9.5)/1.9,m)*1.25-5,Math.hypot(x,(m-9.5)/1.9)*1.25-5,Math.hypot(x,m)-3),l=new Float32Array(129**2);for(let x=0;x<=128;x++)for(let m=0;m<=128;m++){let p=1/0;for(let M=1;M<r.length;M++)p=Math.min(p,a(m,x,r[M-1],r[M]));l[x*129+m]=Math.min(p-1.75,c(m,x),c(128-m,128-x))}let u=11,h=Array.from({length:u*u},()=>[s(),s()]),f=[8,32,128].map(x=>({n:x,value:Float32Array.from({length:x*x},s)}));function d(x,m,{n:p,value:M}){let _=x*p/256,v=m*p/256,b=Math.floor(_),E=Math.floor(v),L=_-b,I=v-E,w=(y,S)=>M[y%p+S%p*p];return(w(b,E)*(1-L)+w(b+1,E)*L)*(1-I)+(w(b,E+1)*(1-L)+w(b+1,E+1)*L)*I}for(let x=0;x<256;x++){let m=s();for(let p=0;p<256;p++){let M=Math.min(p,256-p),_=Math.min(x,256-x),v=p*u/256,b=x*u/256,E=1/0,L=1/0;for(let w=Math.floor(b)-1;w<=Math.floor(b)+1;w++)for(let y=Math.floor(v)-1;y<=Math.floor(v)+1;y++){let[S,T]=h[(y+u)%u+(w+u)%u*u],C=Math.hypot(y+S-v,w+T-b);C<E?(L=E,E=C):C<L&&(L=C)}let I=4*(x*256+p);t[I]=255*Math.min(1,Math.max(0,(l[_*129+M]+4)/28)),t[I+1]=255*Math.min(1,(L-E)*1.6),t[I+2]=255*(.5*d(p,x,f[0])+.32*d(p,x,f[1])+.18*d(p,x,f[2])),t[I+3]=255*(.72*m+.28*s())}}let g=new Gt(t,256,256);return g.wrapS=g.wrapT=Pt,g.magFilter=vt,g.minFilter=Lt,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function I2(i){Object.assign(i.uniforms,this.ware),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${Ep}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(ha/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/ha).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/ha).toFixed(4)});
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
      #include <lights_fragment_end>`)}var P2;function Pu(){let i=P2??(P2=C2()),e=new Ke({vertexColors:!0});return e.relief=i,e.ware={relief:{value:i},lamp:{value:new V},spill:{value:new at},halo:{value:1},gaze:{value:new at(0,0,.3,1)},shift:{value:Array.from({length:Ep},()=>new V)}},e.onBeforeCompile=I2,e}var Et=(i,e,t=0,n=0,s=1)=>({tint:new Oe(i).multiplyScalar(s),roughness:e,metalness:t,kind:n});function Lu(i,{tint:e,roughness:t,metalness:n,kind:s},r=0,o=null){let{position:a,normal:c}=i.attributes,l=a.count,u=new Float32Array(l*3),h=new Float32Array(l*4);if(!i.userData.mapped){let f=new Float32Array(l*2);for(let d=0;d<l;d++){let g=Math.abs(c.getX(d)),x=Math.abs(c.getY(d)),m=Math.abs(c.getZ(d));f[2*d]=g>x&&g>m?a.getZ(d):a.getX(d),f[2*d+1]=x>=g&&x>m?a.getZ(d):a.getY(d)}i.setAttribute("uv",new Qe(f,2))}for(let f=0;f<l;f++)e.toArray(u,3*f),h.set([t,n,s,r+.5*(o?o(a.getZ(f)):1)],4*f);return i.setAttribute("color",new Qe(u,3)),i.setAttribute("ware",new Qe(h,4)),i.index||i.setIndex(Array.from({length:l},(f,d)=>d)),i.morphAttributes={},i}function si(i,e=36,t=0){let n=new pi(i.map(([u,h])=>new Ee(u,h)),e),{uv:s}=n.attributes,r=_i*Math.max(...i.map(([u])=>u)),o=0,a=i.map(([u,h],f)=>f?o+=Math.hypot(u-i[f-1][0],h-i[f-1][1]):0),c=t?t*ha/r:1,l=t?ha/4-o*c/2:0;for(let u=0;u<s.count;u++)s.setXY(u,s.getX(u)*r*c,l+a[u%i.length]*c);return n.userData.mapped=!0,n.rotateX(Math.PI/2)}var la=(i,e,t,n,s,r)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*ji(c),e+t*Ki(c)]});function jr(i,e){let t=i.getPoints(e),n=t.filter((s,r)=>s.distanceTo(t[(r+1)%t.length])>1e-5);return Qn.area(n)<0&&n.reverse(),n.map((s,r)=>{let o=n[(r||n.length)-1],a=n[(r+1)%n.length],c=s.clone().sub(o).normalize(),l=a.clone().sub(s).normalize(),u=c.y+l.y,h=-c.x-l.x,f=2/(u*u+h*h);return{x:s.x,y:s.y,nx:u*f,ny:h*f}})}function Ll(i,e,t){let n=new dt,s=i/2,r=e/2;return n.moveTo(t-s,-r).lineTo(s-t,-r).quadraticCurveTo(s,-r,s,t-r).lineTo(s,r-t).quadraticCurveTo(s,r,s-t,r).lineTo(t-s,r).quadraticCurveTo(-s,r,-s,r-t).lineTo(-s,t-r).quadraticCurveTo(-s,-r,t-s,-r),jr(n,4)}var nr=(i,e)=>i.map(t=>new Ee(t.x+t.nx*e,t.y+t.ny*e));function An(i,e,t){let n=[],s=[],r=[],o=i.length,a=e[0][0];e.forEach(([l,u],h)=>{h&&(a+=Math.hypot(l-e[h-1][0],u-e[h-1][1])),i.forEach((f,d)=>{let g=[f.x+f.nx*l,f.y+f.ny*l,u];if(t?.(g,h),n.push(...g),s.push(f.x+f.nx*a,f.y+f.ny*a),!h)return;let x=h*o+d,m=h*o+(d+1)%o;r.push(x-o,x,m-o,x,m,m-o)})});let c=new et;return c.setAttribute("position",new Ne(n,3)),c.setAttribute("uv",new Ne(s,2)),c.setIndex(r),c.computeVertexNormals(),c.userData.mapped=!0,c}function Iu(i,e,t,n){let s=i/2,r=e/2,o=[[n-s,-r],[s-n,-r],[s,n-r],[s,r-n],[s-n,r],[n-s,r],[-s,r-n],[-s,n-r]],a=jr(new dt(o.map(([h,f])=>new Ee(h,f))),1),c=Kr(nr(a,-n),t/2),l=An(a,[[-n,t/2],[-n*.25,t/2-n*.25],[0,t/2-n],[0,-t/2]]),u=bt([c,l]);return u.userData.mapped=!0,u}function Kr(i,e=0,t=[]){let n=new dt(i);n.holes=t.map(r=>new dn(r));let s=new mi(n,1).translate(0,0,e);return s.userData.mapped=!0,s}var L2=(i,e,t,n=40)=>Array.from({length:n},(s,r)=>new Ee(i+t*ji(r/n*_i),e+t*Ki(r/n*_i)));function bp(i,e,t=!0){let n=new dt,s=e,r=o=>o.map(([a,c])=>new Ee(a*s,c*s));if(i==="A")n.setFromPoints(r([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),n.holes.push(new dn(r([[-.125,-.12],[0,.3],[.125,-.12]])));else{n.moveTo(-.34*s,-.5*s).lineTo(.06*s,-.5*s).bezierCurveTo(.44*s,-.5*s,.44*s,-.02*s,.15*s,.02*s).bezierCurveTo(.38*s,.08*s,.36*s,.5*s,.04*s,.5*s).lineTo(-.34*s,.5*s).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new dn,l=(o+a)/2;c.moveTo(-.16*s,o*s).lineTo(-.16*s,a*s).lineTo(.02*s,a*s).quadraticCurveTo(.17*s,a*s,.17*s,l*s).quadraticCurveTo(.17*s,o*s,.02*s,o*s),n.holes.push(c)}}return new pn(n,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function D2(i,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/i);let n=t.getContext("2d");if(!n)throw new Error("Terminal displays require Canvas 2D.");let s=new Fn(t);s.colorSpace=Tt,s.anisotropy=8;let r=new At({map:s,toneMapped:!1});r.color.setScalar(.88);let o=new Ve(new yt(i,e),r),a=t.width,c=t.height,l=46,u=n.createLinearGradient(0,0,0,c);u.addColorStop(0,"#0c2a3e"),u.addColorStop(.3,"#05182b"),u.addColorStop(1,"#020d1a");function h(g,x,m,p,M,_,v="left"){let b=Math.min(p,_/(.603*g.length));return n.fillStyle=M,n.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",n.textAlign=v,n.fillText(g,x,m),.603*g.length*b}function f(g,x,m,p,M,_){let v=.603*g.length*p+p*.9;n.beginPath(),n.roundRect(x-v,m,v,p*1.5,p*.22),M?(n.fillStyle=_,n.fill()):(n.strokeStyle=_,n.lineWidth=3,n.stroke()),h(g,x-v/2,m+p*1.1,p,M?"#04121f":_,v,"center")}function d({title:g,tag:x,line:m,note:p,lanes:M,lit:_},v){let b=_?A2:Mp;if(n.fillStyle=u,n.fillRect(0,0,a,c),v){h(g,l,c*.45,74,"#f4fbff",300),f(x,l+292,c*.58,45,!1,b),n.fillStyle="#4c7486",n.fillRect(376,c*.16,3,c*.68),h(m,416,c*(p?.47:.61),86,b,a-416-l),p&&h(p,416,c*.82,56,"#f4fbff",a-416-l),s.needsUpdate=!0;return}if(h(g,l,108,92,"#f4fbff",520),f(x,a-l,44,46,!!M,b),n.fillStyle="#4c7486",n.fillRect(l,146,a-2*l,3),M)M.forEach(({label:E,value:L},I)=>{let w=l+I*(a/2-16);h(E,w,215,54,Mp,500),h(L,w,324,104,"#ffffff",500)}),n.fillStyle="#35586a",n.fillRect(a/2-6,176,3,160),h(p,a/2-4,c-26,44,b,700,"center");else{h(m,l,262,92,b,a-2*l);for(let E=0;E<37;E++)n.fillStyle=E%6?"#2f5361":b,n.fillRect(l+30*E,346,15,9)}s.needsUpdate=!0}return{mesh:o,paint:d}}function Sp(i){let e=Et(14917697,.25,1,3),t=Et(16303212,.17,1,3),n=Et(9589290,.34,1,3),s=Et(3490127,.4,.85,3),r=Et(8688804,.3,.8,3),o=Et(396050,.42),a=Et(658706,.72),c=Et(926020,.3),l=Et(532056,.11,0,1),u=Et(15521456,.2,0,2),h=Et(2364426,.5,.55,3),f=Et(16762465,.24,.72,3),d=Et(15326402,.7),g=Et(16755526,.5,0,4,1.5),x=Et(10351871,.5,0,4,1.7),m=Et(16777215,.5,0,5),p={},M=-.54;function _(w,y,S){let T=w==="main",C=Pu(),{shift:D,spill:k,halo:O,lamp:U}=C.ware,R=new lt;R.name="Console \u2022 "+w,R.position.set(y,0,S);let B=[],P=new Ye,z=new Ye().makeRotationX(M).setPosition(0,1.016,T?0:.058),Z=new Ye;function W(ie,te,ee,de=0,xe=0,Re=0,Se=0,Ue=null){Lu(te,ee,Se,Ue),B.push(te.applyMatrix4(Z.makeTranslation(de,xe,Re).premultiply(ie)))}let Q=(ie,te,ee,de,xe,Re,Se,Ue,J=0)=>W(ie,J?new ni(Re,Se,Ue,1,J):new rt(Re,Se,Ue),te,ee,de,xe),se=(ie,te,ee,de,xe,Re,Se,Ue,J)=>W(ie,Iu(Re,Se,Ue,J),te,ee,de,xe),Y=(ie,te,ee,de,xe,Re,Se,Ue)=>W(ie,si(ee,Se,Ue),te,de,xe,Re);function ne(ie,te,ee,de,xe){Y(ie,e,[[xe,0],[xe,xe*.25],[xe*.72,xe*.55],[0,xe*.62]],te,ee,de,14),se(ie,o,te,ee,de+xe*.56,xe*1.25,xe*.2,xe*.2,xe*.05)}function me(){Q(P,o,0,.029,0,1.66,.058,.546,.02),Q(P,e,0,.07,0,1.612,.03,.52,.013),Q(P,g,0,.09,0,1.56,.009,.5),Q(P,s,0,.128,0,1.58,.066,.505,.022),Q(P,c,0,.44,-.042,1.344,.607,.372,.04),Q(P,o,0,.421,.144,.997,.398,.034,.012);for(let ie=0;ie<7;ie++)se(P,s,0,.256+ie*.054,.164,.96,.022,.026,.008);for(let ie of[-1,1]){let te=ie*.624,ee=Ll(.235,.444,.09),de=new Ye().makeRotationX(-Math.PI/2).setPosition(te,.165,-.01);W(de,An(ee,[[0,.5],[0,0]]),l);for(let xe of[.03,.485])W(de,An(ee,la(0,xe,.015,Math.PI/2,-Math.PI/2,5)),e);se(P,o,te,.42,.211,.07,.4,.014,.006),se(P,g,te,.42,.218,.018,.32,.006,.002);for(let xe of[.248,.592])se(P,e,te,xe,.217,.052,.018,.014,.006)}Q(P,o,0,.668,-.008,1.69,.05,.452,.018),Q(P,e,0,.7,-.008,1.75,.034,.482,.015),Q(P,s,0,.737,-.023,1.758,.05,.478,.02)}function ye(ie,te){let ee=Ki(M),de=ji(M),xe=T?.265:.323,Re=Me=>{let Ce=-xe-Me[1]*ee;Me[2]=de*Ce,Me[1]+=ee*Ce};W(z,Kr(nr(ie,-.058),.02,te),l),W(z,An(ie,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),W(z,An(ie,[[-.046,.006],[-.034,.006]]),o),W(z,An(ie,la(-.04,.008,.006,Math.PI,0,4)),t),W(z,An(ie,la(-.008,.004,.027,Math.PI,-Math.PI/2,T?10:8)),e),W(z,An(ie,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(Me,Ce)=>{Ce===2&&Re(Me)}),l);let Se=Kr(nr(ie,-.01).reverse()),{position:Ue}=Se.attributes,J=[0,0,0];for(let Me=0;Me<Ue.count;Me++)J[0]=Ue.getX(Me),J[1]=Ue.getY(Me),Re(J),Ue.setXYZ(Me,...J);Se.index.array.reverse(),Se.computeVertexNormals(),W(z,Se,s)}function Ae(ie,te,ee){let de=Ll(ie+.034,te+.034,.02);W(z,An(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,ee),W(z,An(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,ee),W(z,Kr(nr(de,0),.005),o,0,ee);let xe=D2(ie,te);return xe.mesh.applyMatrix4(Z.makeTranslation(0,ee,.0075).premultiply(z)),R.add(xe.mesh),{...xe,hole:nr(de,.008).map(Re=>Re.setY(Re.y+ee))}}function De(ie,te,ee,de,xe){let Re=Le=>Le.map(([We,Ze])=>[We*xe,Ze*xe]),Se=(Le,We,Ze=T?44:28)=>Y(ie,Le,Re(We),te,ee,de,Ze);Se(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Se(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Se(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Se(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Ue=new wn,J=3;Ue.getPoint=(Le,We=new V)=>We.set(.1015*xe*ji(Le*J*_i),.1015*xe*Ki(Le*J*_i),xe*(-.008+.034*Le)),W(ie,new Sn(Ue,T?54:36,.0021*xe,4),t,te,ee,de,2,Le=>tt.clamp((Le/xe+.008)/.034,0,1));let Me=(Le,We,Ze=T?44:28)=>W(ie,si(Re(We),Ze),Le,te,ee,de,1);Me(o,[[.092,-.016],[.092,.026],[.0985,.029]]),Me(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),Me(h,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Fe=Le=>{let We=Le*_i/16,Ze=Le%2?.029:Le%4?.058:.081;return[Ze*xe*Ki(We),Ze*xe*ji(We),.0385*xe]};for(let Le=0;Le<16;Le++)Ce.push(0,0,.0615*xe,...Fe(Le+1),...Fe(Le));let we=new et;we.setAttribute("position",new Ne(Ce,3)),we.computeVertexNormals(),W(ie,we,f,te,ee,de,1),Me(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let be=new V(0,0,1).transformDirection(ie),Ie=new V(te,ee,de+.061*xe).applyMatrix4(ie).add(R.position);return p[w]={point:Ie,normal:be,travel:.0135*xe},k.value.set(Ie.x-y,Ie.y,Ie.z-S,0),O.value=.125*xe,L2(te,ee,.1535*xe,48)}function Xe(){let ie=new Ye().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(z);W(ie,si([[.049,-.262],[.049,.262]],32),u);for(let te of[-1,1]){let ee=new Ye().makeRotationY(te*Math.PI/2).setPosition(te*.3,.243,.108).premultiply(z);W(ee,si([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),se(z,e,te*.3,.238,.052,.082,.118,.088,.02),se(z,o,te*.3,.23,.021,.108,.15,.018,.008),ne(z,te*.3,.196,.096,.0125);for(let[de,xe]of[[.734,-.161],[.688,-.29],[.548,.087]])ne(z,de*te,xe,.02,.019)}}function N(){let ie=new Ye().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);Y(ie,s,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),Y(ie,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),Y(ie,n,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),Y(ie,g,[[.148,1.322],[.148,1.334]],0,0,0,32),Y(ie,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),Y(ie,s,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let q=new V(0,.45,-.05),$=[];function re(ie,te){let ee=ie*.236,de=1.402,xe=-.13,Re=(Ie,Le,We)=>Y(P,Ie,Le,ee,de,xe,40,We);Re(n,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Ie=0;Ie<8;Ie++){let Le=(Ie+.5)*_i/8;Y(P,t,[[.0065,0],[.006,.004],[0,.006]],ee+.143*ji(Le),de+.143*Ki(Le),xe+.036,8)}let Se=.036,Ue=-.06;Y(P,n,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],ee,de+Se,xe,32);let J=new dt(Array.from({length:16},(Ie,Le)=>{let We=Le%2?.021:.045;return new Ee(We*Ki(Le*_i/16),We*ji(Le*_i/16))}));W(P,new mi(J),x,ee,de+Se,xe-.027);let Me=new dt,Ce=Math.asin(.086/.116);Me.absarc(0,0,.116,Math.PI+Ce,_i-Ce),Me.closePath(),W(P,new pn(Me,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,ee,de,xe-.002);function Fe(Ie,Le){let We=new dt,Ze=Math.PI/2-Ie*Math.PI/2,Mt=.82;We.absarc(0,0,.074,Ze-Mt,Ze+Mt),We.absarc(0,0,.0515,Ze+Mt,Ze-Mt,!0);let Dt=new pn(We,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});W(P,Dt,r,ee,de+Se,xe-.02,Le)}Fe(-1,te),Fe(1,te+1);let we=Ie=>(Le,We,Ze=0,Mt=0,Dt=0)=>W(P,Le,We,q.x+Ze,q.y+Mt,q.z+Dt,Ie),be=we(te+2);be(si([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),s);for(let Ie of[-.024,0,.024])be(Iu(2*Math.sqrt(.045**2-Ie*Ie),.013,.008,.003),e,0,Ie,.013);["A","B"].forEach((Ie,Le)=>{let We=we(te+3+Le),Ze=Array.from({length:42},(Mt,Dt)=>{let li=Dt*_i/42,Zn=Dt%3?.0465:.0445;return{x:Zn*ji(li),y:Zn*Ki(li),nx:ji(li),ny:Ki(li)}});We(An(Ze,[[-.002,.013],[0,.011],[0,0]]),e),We(si([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),We(si([[.036,.009],[0,.009]],36),Et(4860439,.5,.8,3)),We(bp(Ie,.043),t,0,0,.0105)}),$.push({held:new V(ee,de+Se,xe-.016).sub(q),spent:new V(ee,de+Ue,xe-.019).sub(q),barred:new V(ee,de+Se,xe-.024).sub(q),first:te})}function j(ie,te){let ee=ie*.269,de=.364,xe=new dt;xe.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=jr(xe,8),Se=new Ye().makeRotationY(Math.PI/2).setPosition(ee,0,0);W(Se,An(Re,[[0,de/2],[0,-de/2]]),l);for(let we of[-1,1]){let be=new Ye().makeRotationY(we*Math.PI/2).setPosition(ee+we*de/2,0,0),Ie=we>0?Re:jr(new dt(Re.map(Le=>new Ee(-Le.x,Le.y))),1);W(be,Kr(nr(Ie,-.012),.004),l),W(be,An(Ie,la(-.004,0,.011,Math.PI,0,6)),e)}let Ue=Ll(.336,.148,.02),J=new Ye().makeTranslation(ee,1.292,-.03);W(J,An(Ue,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),W(J,Kr(nr(Ue,-.008),.002),o);let Me=new Ye().makeRotationX(-.72).setPosition(ee,1.247,.012);Q(Me,s,0,0,-.006,.33,.17,.012,.004);for(let we of[-1,1])Q(Me,e,we*.167,-.004,.005,.012,.172,.034,.005);se(Me,e,0,-.086,.008,.346,.018,.036,.008);for(let we of[-1,1])se(Me,n,we*.11,.005,.0015,.012,.13,.005,.002);let Ce=(we,be,Ie,Le)=>{be.applyMatrix4(Le??new Ye),W(P,be,Ie,q.x,q.y,q.z,we)},Fe=new Ye().makeRotationX(-.72);for(let we=0;we<6;we++)Ce(te,Iu(.318,.02,.008,.003),we%5?s:e,new Ye().makeRotationX(.3).setPosition(0,.056-we*.0225,0));["A","B"].forEach((we,be)=>{let Ie=new yt(.25,.2,1,10),{position:Le}=Ie.attributes;for(let Mt=0;Mt<Le.count;Mt++){let Dt=Le.getY(Mt)/.1;Le.setZ(Mt,.006+.012*Math.max(0,Dt)**2)}Ie.computeVertexNormals();let We=Ie.clone();We.index.array.reverse(),We.computeVertexNormals(),Ce(te+1+be,Ie,d,Fe),Ce(te+1+be,We,d,Fe);let Ze=(Mt,Dt,li,Zn=c)=>Ce(te+1+be,Mt.translate(Dt,li,.007),Zn,Fe);Ze(bp(we,.1,!1),-.058,-.018);for(let[Mt,Dt,li]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ze(new rt(li,.008,.002),Mt,Dt);Ze(si([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),$.push({door:new V(ee,1.292,-.022).sub(q),paper:new V(ee,1.258,.016).sub(q),first:te})}function ae(){for(let ie of[-1,1]){let te=ie*.668;if(W(z,An(Ll(.236,.3,.02),la(0,.02,.007,Math.PI,0,5)),e,te,-.045),w==="gate"){for(let ee of[-1,1]){let de=te+ee*.052;se(z,o,de,.002,.024,.07,.16,.02,.009),Y(z,n,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),se(z,t,de,.016,.064,.017,.082,.02,.007)}for(let ee=0;ee<5;ee++)Y(z,ee===2?e:s,[[.0135,.018],[.013,.028],[0,.03]],te+(ee-2)*.041,-.138,0,12)}else for(let ee=0;ee<3;ee++)for(let de of[-1,1]){let xe=te+de*.053,Re=.048-ee*.092;se(z,u,xe,Re,.024,.094,.08,.022,.006),se(z,e,xe,Re-.014,.042,.036,.012,.018,.005),se(z,o,xe,Re+.018,.0355,.05,.015,.002,.001)}for(let ee of[-.222,.148])ne(z,ie*.772,ee,.02,.012)}}me();let he=new dt,fe;if(T){he.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),fe=Ae(1.16,.178,-.222);let te=De(z,0,.054,0,.85);ye(jr(he,10),[fe.hole,te]),Xe(),N()}else{he.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),fe=Ae(.94,.332,-.045),ye(jr(he,7),[fe.hole]),ae();let ee=new Ye().makeRotationX(M).setPosition(0,1.282,-.082);Q(ee,s,0,-.012,-.05,.16,.175,.1,.02),De(ee,0,0,.006,.46);for(let de of[-1,1])w==="gate"?(re(de,de<0?3:8),Q(P,s,de*.236,1.2,-.15,.2,.1,.1,.02)):j(de,de<0?3:6)}let _e=new Ve(bt(B),C);for(let ie of B)ie.dispose();R.add(_e),i.add(R);let{normal:Te,travel:F}=p[w],A=new V(3.4,.92,-.3),G=new V,K=1/0,le=!1;function X(){let ie=le?0:Ru(K),te=le?+(K<Ii):Cu(K);D.value[1].copy(Te).multiplyScalar(-F*ie),D.value[2].copy(D.value[1]),U.value.copy(G).lerp(A,te),k.value.w=.12+.5*te}function pe(ie,te){te?D.value[ie].copy(te):D.value[ie].set(0,0,0)}function ue(ie,te,ee){let xe=R2(w,ie,te,w===ee);fe.paint(xe,T),xe.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),X(),$.forEach((Re,Se)=>{let Ue=xe.lanes&&te[Se],{first:J}=Re;if(w==="gate"){let Me=wp(Ue,ie.row),Ce=Me==="free"?.02:0;D.value[J].set(-Ce,0,0),D.value[J+1].set(Ce,0,0),pe(J+2,Me==="spent"&&Re.barred);for(let[Fe,we]of["A","B"].entries())pe(J+3+Fe,Ue?.slot===we&&Re[Me])}else{pe(J,(!Ue||Ue.receipt==="Pending")&&Re.door);for(let[Me,Ce]of["A","B"].entries())pe(J+1+Me,Ue?.receipt===Ce&&Re.paper)}})}return{update:ue,press(ie,te){return K<Ii?!1:(le=te,K=ie||te?0:Ms,X(),!0)},tick(ie){K!==1/0&&(K+=ie,K>=Ii&&(K=1/0),X())}}}let v={main:_("main",0,-.28),gate:_("gate",-4,-5.28),archive:_("archive",4,-5.28)},b=Object.values(v);function E(w,y,S){for(let T of b)T.update(w,y,S)}function L(w,y=!1,S=!1){return Object.hasOwn(v,w)&&v[w].press(y,S)}function I(w){for(let y of b)y.tick(w)}return E({scene:"deck"},[],"main"),{update:E,press:L,tick:I,anchors:p}}var Du=Math.PI*2,{sin:bs,cos:ua}=Math,Dl=166,{smoothstep:Ul,lerp:fa}=tt,Tp=(i,e,t)=>new V(i,e,t);function da(i,e,t,n=!1,s=1){let r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let u=0;u<=i;u++){let h=t(u/i,l/e);if(r.push(h.x,h.y,h.z),o.push((h.z-.3*h.x)*s/1e3,(h.y+.3*h.x)*s/1e3),!u||!l)continue;let f=r.length/3-1,d=f-i-2,g=n?f-1:d+1,x=n?d+1:f-1;a.push(d,g,f,d,f,x)}let c=new et;return c.setAttribute("position",new Ne(r,3)),c.setAttribute("uv",new Ne(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function Ap(i){let e=Pu(),{gaze:t,lamp:n}=e.ware,s=Et(15246920,.22,1,3),r=Et(16303212,.16,1,3),o=Et(9589290,.34,1,3),a=Et(264206,.4),c=Et(532570,.1,0,1),l=Et(15785144,.16,0,2),u=Et(16777215,.5,0,5),h=Et(16777215,.1,0,6),f=[],d=(y,S)=>(f.push(Lu(S,y)),S);function g(y,S){d(y,si(S,48).rotateX(-Math.PI/2))}function x(y,S,T=40){d(y,si(S,T).translate(0,Dl,0))}function m(y,S,T,C=s){let D=Array.from({length:T+1},(k,O)=>y(O/T));d(C,new Sn(new Nn(D),T,S,5))}g(a,[[156,0],[156,6],[148,10]]),g(s,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(s,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(u,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(s,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=y=>172-84*y**1.4;function M(y){return y<.34?120*Math.sqrt(1-((.34-y)*2.62)**2):120*Math.max(0,1-((y-.34)/.66)**1.9)**.84}function _(y,S,T=0){let C=M(y)+T*Math.min(1,(1-y)*6);return Tp(C*bs(S),p(y)+C*1.03*ua(S),112-345*y)}let v=y=>fa(1.18,.3,Ul(y,-.05,.9))+.16*bs(Math.PI*Math.min(1,y*1.7));d(c,da(22,20,(y,S)=>_(S,(2*y-1)*v(S),2.2),!0,2.1));let b=y=>y<.5?M(y):fa(M(.5),16,Ul(y,.42,1.3));function E(y,S,T,C,D,k,O){let U=B=>{let P=fa(S,T,B);return{s:P,r:b(P),a:fa(C,D,B),w:k*bs(Math.PI*(.04+.96*B)**.62)**.8}},R=(B,P,z=0)=>{let{s:Z,r:W,a:Q,w:se}=U(B),Y=Q+P*se/Math.max(W,34),ne=W+O*(1-.6*B)+z;return Tp(y*ne*bs(Y),p(Z)+ne*1.03*ua(Y),112-345*Z)};d(l,da(9,18,(B,P)=>R(P,2*B-1,8*Math.sqrt(Math.max(0,1-(2*B-1)**2))*(1-.5*P)),y>0)),d(l,da(2,10,(B,P)=>R(P,2*B-1,-2.5),y<0));for(let B of[-1,1])m(P=>R(P,B),1.9,18);m(B=>R(.05+.85*B,.1-.25*B,7.6*(1-.5*B)),.75,10,o)}for(let y of[-1,1]){let S=y>0;d(l,da(22,20,(C,D)=>_(D,y*fa(v(D),Math.PI,C)),S)),m(C=>_(C*.96,y*v(C*.96),2),2.4,28),E(y,.4,1.3,1.7,2.02,27,5),E(y,.33,1.13,1.5,1.66,33,13),E(y,.27,.92,1.24,1.3,38,21);let T=(C,D)=>_(.24+.058*ua(Du*C)*D,y*(2.24+.13*bs(Du*C)*D),1.6);d(a,da(14,1,T,S)),m(C=>T(C,1),2,14);for(let C=-2;C<=2;C++){let D=Math.sqrt(1-(C/2.9)**2);m(k=>_(.24+.058*C/2.9,y*(2.24+.13*D*(2*k-1)),2),1.2,4)}}x(o,[[68,88],[69,108],[66,114]]),x(s,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),x(a,[[54,114],[52,110],[49,110]]),x(r,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let y=0;y<12;y++){let S=y%3===0,T=new rt(S?2.6:1.6,S?7:4,2).translate(0,63.5,124.6);d(a,T.rotateZ(y*Du/12).translate(0,Dl,0))}let L=si([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Dl,0);for(let y=0;y<L.attributes.uv.count;y++){let{position:S,uv:T}=L.attributes;T.setXY(y,S.getX(y)/47.5,(S.getY(y)-Dl)/47.5)}d(h,L);let I=new Ve(bt(f),e);for(let y of f)y.dispose();I.name="Guide \u2022 charging perch",I.position.set(.69,1.38,-.38),I.rotation.y=-1.24,I.scale.setScalar(.001),I.castShadow=I.receiveShadow=!0,i.add(I);function w(y,S){let T=S?.alert??0,C=S?.dawn??.5;t.value.set(.16+.07*bs(y*.71)*bs(y*.36),.03+.035*bs(y*.91)-.05*T,.3+.07*Ul(C,.5,1)-.13*T+.008*ua(y*1.64),1+.25*Ul(C,.5,1));let D=.82+.1*ua(y*.8);n.value.set(1.3*D,.3*D,-.12*D)}return w(0),{update:w}}var Fl=(i,e,t,n)=>[i,e,t,n].map(s=>Math.round(s*1e4)+0).join();function ri(i,e,t=0,n=0,s=0){return Array.from({length:i},(r,o)=>{let a=s+o*2*Math.PI/i;return[t+e*Math.cos(a),n+e*Math.sin(a)]})}function Cp(i,e,t){let n=e/2/Math.cos(Math.PI/8),s=n*Math.sin(Math.PI/8)*Math.SQRT2,r=-i*e/2,o=[];for(let a=0;a<=i;a++){for(let c of[-.5,.5])o.push({points:ri(4,s,r+a*e,c*e)});a<i&&o.push({points:ri(8,n,r+(a+.5)*e,0,Math.PI/8),reach:2})}return Rp(Rp(pa(o,t),-e/2,e/2),r,-r,0)}function pa(i,e){let t=[];for(let{points:a,reach:c=1}of i){let l=a.length,u=a.map(([h,f],d)=>{let[g,x]=a[(d+1)%l],m=Math.hypot(g-h,x-f),p=(g-h)/m,M=(x-f)/m,_=Math.cos(e),v=Math.sin(e);return{x:(h+g)/2,y:(f+x)/2,ahead:[p*_-M*v,M*_+p*v],behind:[-p*_-M*v,-M*_+p*v]}});u.forEach((h,f)=>{let d=u[(f+c)%l],[g,x]=h.ahead,[m,p]=d.behind,M=((d.x-h.x)*p-(d.y-h.y)*m)/(g*p-x*m);t.push({points:[[h.x,h.y],[h.x+M*g,h.y+M*x],[d.x,d.y]],from:Fl(h.x,h.y,g,x),to:Fl(d.x,d.y,-m,-p),start:Fl(h.x,h.y,-g,-x),end:Fl(d.x,d.y,m,p)})})}let n=new Map;for(let a of t)n.set(a.from,[a,!1]),n.set(a.end,[a,!0]);let s=new Set;function r(a){let c=[],l;for(;;){let u=n.get(a);if(!u||s.has(u[0]))return{bends:c,last:l,closed:!!u};let[h,f]=u;s.add(h),c.push(h.points[1]),l=h.points[f?0:2],a=f?h.start:h.to}}let o=[];for(let a of t){if(s.has(a))continue;s.add(a);let c=r(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=r(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function Rp(i,e,t,n=1){let s=[];for(let{points:r,closed:o}of i){let a=h=>h[n]>e-1e-6&&h[n]<t+1e-6;if(o&&r.every(a)){s.push({points:r,closed:o});continue}let c=o?[...r,r[0]]:r;if(o){let h=r.findIndex(f=>!a(f));c=[...r.slice(h),...r.slice(0,h+1)]}let l=[],u=()=>{l.length>1&&s.push({points:l,closed:!1}),l=[]};for(let h=0;h<c.length;h++){let f=c[h],d=c[h+1];if(a(f)&&l.push(f),!d)break;let g=[e,t].map(x=>(x-f[n])/(d[n]-f[n])).filter(x=>x>1e-6&&x<1-1e-6).sort((x,m)=>x-m);for(let x of g)l.push([f[0]+x*(d[0]-f[0]),f[1]+x*(d[1]-f[1])]),l.length>1&&u();!g.length&&!a(d)&&u()}u()}return s}function ma(i){let e=i.map(s=>({...s,crossings:[]})),t=[];e.forEach((s,r)=>{let o=s.points.length-(s.closed?0:1);for(let a=0;a<o;a++)t.push([r,a,s.points[a],s.points[(a+1)%s.points.length]])});for(let s=0;s<t.length;s++){let[r,o,a,c]=t[s],l=c[0]-a[0],u=c[1]-a[1];for(let h=s+1;h<t.length;h++){let[f,d,g,x]=t[h],m=x[0]-g[0],p=x[1]-g[1],M=l*p-u*m;if(Math.abs(M)<1e-9)continue;let _=g[0]-a[0],v=g[1]-a[1],b=(_*p-v*m)/M,E=(_*u-v*l)/M;if(b<1e-5||b>1-1e-5||E<1e-5||E>1-1e-5)continue;let L={at:o+b,strand:r},I={at:d+E,strand:f,other:L};L.other=I,e[r].crossings.push(L),e[f].crossings.push(I)}}for(let s of e)s.crossings.sort((r,o)=>r.at-o.at);let n=[];for(let s of e)if(!(!s.crossings.length||s.crossings[0].over!==void 0)){s.crossings[0].over=!0,n.push(s);for(let r of n){let o=r.crossings.findIndex(l=>l.over!==void 0);r.crossings.forEach((l,u)=>{if(l.over!==void 0)return;l.over=r.crossings[o].over===((u-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let h=e[l.other.strand];n.includes(h)||n.push(h)});let a=r.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];n.includes(c)||n.push(c)}n.length=0}return e}function U2(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*n(),h=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),f=4*(r*256+c);e[f]=128+u,e[f+1]=190+u+23*h,e[f+3]=255}}let s=new Gt(e,256,256);return s.wrapS=s.wrapT=Pt,s.magFilter=vt,s.minFilter=Lt,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var Bl=`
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
`;function Ol(i,e=""){return i.replace("#include <lights_fragment_begin>",it.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function F2(i){let e=U2(),t=new Ke({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),n.fragmentShader=Ol(n.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${Bl}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Fu({half:i,spring:e,radius:t,turn:n,apex:s},r=12,o=12,a=3){let c=i-t,l=Math.cos(n),u=Math.sin(n),h=c+t*l,f=e+t*u,d=-h,g=s-f,x=-(d*d+g*g)/(2*(d*l+g*u)),m=h-x*l,p=f-x*u,M=Math.atan2(s-p,-m),_=[];for(let v=0;v<=r;v++){let b=M+(n-M)*v/r;_.push({x:m+x*Math.cos(b),y:p+x*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}_[0].x=0;for(let v=1;v<=o;v++){let b=n*(1-v/o);_.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let v=1;v<=a;v++)_.push({x:i,y:e*(1-v/a),nx:1,ny:0});return _}var Uu=(i,e)=>Fu({half:i,spring:e-.86*i,radius:.62*i,turn:1.01,apex:e},4,5,1);function Nl(){let i=[],e=[],t=[],n=[],s=[],r=[];function o(m,p,M,_,v,b,E,L=1,I=1){i.push(p,M,_),e.push(v,b,E);let w=Math.abs(v),y=Math.abs(b),S=Math.abs(E);return w>=y&&w>=S?t.push(_,M):y>=S?t.push(p,_):t.push(p,M),n.push(m.r,m.g,m.b,L),s.push(m.metal,m.rough,m.service*I,m.siren),i.length/3-1}function a(m,p,M,_,v,b,E=1,L=1){let I=_[0]-p[0],w=_[1]-p[1],y=_[2]-p[2],S=v[0]-M[0],T=v[1]-M[1],C=v[2]-M[2],D=w*C-y*T,k=y*S-I*C,O=I*T-w*S,U=Math.hypot(D,k,O);if(U<1e-9)return;let R=D*b[0]+k*b[1]+O*b[2]<0,B=(R?-1:1)/U;D*=B,k*=B,O*=B;let P=(Z,W)=>typeof Z=="number"?Z:Z[W],z=o(m,...p,D,k,O,P(E,0),P(L,0));o(m,...M,D,k,O,P(E,1),P(L,1)),o(m,..._,D,k,O,P(E,2),P(L,2)),o(m,...v,D,k,O,P(E,3),P(L,3)),R?r.push(z,z+2,z+1,z,z+3,z+2):r.push(z,z+1,z+2,z,z+2,z+3)}function c(m,p,M,_=1,v=_,b=1,E=1){let L=i.length/3,I=null;p.forEach((w,y)=>{let S=M[y];if(o(m,...w,_,b),o(m,...S,v,E),!y)return;let T=p[y-1],C=M[y-1];if(I===null){let k=S[0]-T[0],O=S[1]-T[1],U=S[2]-T[2],R=C[0]-w[0],B=C[1]-w[1],P=C[2]-w[2],z=(O*P-U*B)*w[3]+(U*R-k*P)*w[4]+(k*B-O*R)*w[5];Math.abs(z)>1e-12&&(I=z<0)}let D=L+2*y;I?r.push(D-2,D+1,D,D-2,D-1,D+1):r.push(D-2,D,D+1,D-2,D+1,D-1)})}function l(m,p,M,_,v,b,E,L="",I=1){let w={r:[[M,_,b],[M,v,b],[M,v,E],[M,_,E],[1,0,0]],l:[[p,_,b],[p,_,E],[p,v,E],[p,v,b],[-1,0,0]],t:[[p,v,b],[p,v,E],[M,v,E],[M,v,b],[0,1,0]],b:[[p,_,b],[M,_,b],[M,_,E],[p,_,E],[0,-1,0]],f:[[p,_,E],[M,_,E],[M,v,E],[p,v,E],[0,0,1]],k:[[p,_,b],[p,v,b],[M,v,b],[M,_,b],[0,0,-1]]};for(let y in w)L.includes(y)||a(m,...w[y],I)}function u(m,p,M,_,v=8,b=!1){let E=[M[0]-p[0],M[1]-p[1],M[2]-p[2]],L=Math.hypot(...E);E.forEach((D,k)=>{E[k]=D/L});let I=Math.abs(E[1])>.9?[1,0,0]:[0,1,0],w=[E[1]*I[2]-E[2]*I[1],E[2]*I[0]-E[0]*I[2],E[0]*I[1]-E[1]*I[0]],y=1/Math.hypot(...w);w.forEach((D,k)=>{w[k]=D*y});let S=[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],T=[],C=[];for(let D=0;D<=v;D++){let k=Math.cos(D*2*Math.PI/v),O=Math.sin(D*2*Math.PI/v),U=[0,1,2].map(R=>k*w[R]+O*S[R]);T.push([p[0]+_*U[0],p[1]+_*U[1],p[2]+_*U[2],...U]),C.push([M[0]+_*U[0],M[1]+_*U[1],M[2]+_*U[2],...U])}if(c(m,T,C),b)for(let[D,k]of[[T,-1],[C,1]])for(let O=1;O<v-1;O+=2){let U=E.map(R=>R*k);a(m,D[0].slice(0,3),D[O].slice(0,3),D[O+1].slice(0,3),D[Math.min(O+2,v)].slice(0,3),U)}}function h(m,p,M,_){for(let v=1;v<m.length;v++){let b=m[v-1],E=m[v];if(!E.m)continue;let L=E.x-b.x,I=E.r-b.r,w=Math.hypot(L,I),y=[],S=[];for(let T=0;T<=_;T++){let C=Math.cos(T*2*Math.PI/_),D=Math.sin(T*2*Math.PI/_),k=[I/w,-L/w*D,-L/w*C];y.push([b.x,p+b.r*D,M+(b.z??0)+b.r*C,...k]),S.push([E.x,p+E.r*D,M+(E.z??0)+E.r*C,...k])}c(E.m,y,S,b.shade??1,E.shade??1,E.lit?.[0]??1,E.lit?.[1]??1)}}function f(m,p,M,{faces:_=[-1,1],scale:v=null}={}){for(let b of _){let[E,L]=M[0];for(let[I,w,y,S=1]of M.slice(1)){let T=I-E,C=w-L,D=Math.hypot(T,C),k=[],O=[];m.forEach((U,R)=>{let[B,P]=v?v(U,R):[1,1],z=U.x?U.nx:0,Z=U.x?U.ny:1/U.ny,W=[-U.nx*C/D,-U.ny*C/D,b*T/D];k.push([U.x+E*B*z,U.y+E*B*Z,p+b*L*P,...W]),O.push([U.x+I*B*z,U.y+I*B*Z,p+b*w*P,...W])}),y&&c(y,k,O,S),E=I,L=w}}}function d(m,p,M,_,v,b){let E=p.length,L=C=>{let D=p[(C+E)%E],k=p[(C+1)%E],O=Math.hypot(k[0]-D[0],k[1]-D[1]);return[(D[1]-k[1])/O,(k[0]-D[0])/O]},I=p.map(([C,D,k=0],O)=>{let U=L(!M&&!O?0:O-1),R=L(!M&&O===E-1?O-1:O),B=U[0]+R[0],P=U[1]+R[1],z=Math.hypot(B,P);B/=z,P/=z;let Z=v/2/Math.max(.34,B*R[0]+P*R[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([W,Q])=>_(C+W*Z*B,D+W*Z*P,Q*(b+k)))}),[w,y]=p[0],S=_(w,y,0),T=_(w,y,1).map((C,D)=>C-S[D]);for(let C=0;C<(M?E:E-1);C++){let D=I[C],k=I[(C+1)%E];for(let O=0;O<3;O++)a(m,D[O],k[O],k[O+1],D[O+1],T)}}function g(m,p,M,_,v,b){for(let{points:E,closed:L,crossings:I}of p){let w=[],y=E.length-(L?0:1);for(let S=0;S<y;S++){let[T,C]=E[S],[D,k]=E[(S+1)%E.length],O=.72*_/Math.hypot(D-T,k-C);w.push([T,C,0]);let U=0;for(let{at:R,over:B}of I){if(Math.floor(R)!==S)continue;let P=R-S,z=B?b:-b;for(let Z of[Math.max(P-O,U+.02),Math.min(P+O,.985)])Z<=U||(w.push([T+Z*(D-T),C+Z*(k-C),z]),U=Z)}}L||w.push([...E.at(-1),0]),d(m,w,L,M,_,v)}}function x(){let m=new et,p=i.length/3,M=new Int8Array(4*p);for(let b=0;b<p;b++)for(let E=0;E<3;E++)M[4*b+E]=Math.round(127*e[3*b+E]);let _=new Uint16Array(4*p),v=new Uint8Array(4*p);for(let b=0;b<4*p;b++)_[b]=65535*n[b]+.5,v[b]=255*Math.min(1,s[b])+.5;return m.setIndex(r),m.setAttribute("position",new Ne(i,3)),m.setAttribute("normal",new Qe(M,4,!0)),m.setAttribute("uv",new Ne(t,2)),m.setAttribute("color",new Qe(_,4,!0)),m.setAttribute("finish",new Qe(v,4,!0)),m}return{face:a,strip:c,box:l,rod:u,turned:h,sweep:f,strap:d,weave:g,finish:x}}function Ip(i){let e=new lt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Oe},bounce:{value:new Oe}},n=F2(t),s=(N,q,$,re=0,j=0)=>{let{r:ae,g:he,b:fe}=new Oe(N);return{r:ae,g:he,b:fe,metal:q,rough:$,service:re/8,siren:j}},r=s(329999,.3,.74),o=s(1713202,.5,.5),a=s(923169,.42,.58),c=s(3556954,.7,.4),l=s(666211,.3,.36),u=s(14721098,.94,.28),h=s(9328176,.85,.4),f=s(16754243,.2,.4,.5),d=s(16752955,.1,.4,4.6),g=s(8117478,.1,.4,1.1),x=s(2821385,.2,.3,0,1),m=(N,q=16752955)=>s(q,.1,.5,N),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},M=Fu(p,14,12,2),v=Fu({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=N=>{let q=1;for(;q<v.length-1&&v[q].x<N;)q++;let $=v[q-1],re=v[q];return $.y+(re.y-$.y)*(N-$.x)/(re.x-$.x)+.22},E={rise:.66,run:.92,width:Math.hypot(.66,.92)};function L(N,q,$){let re=q/E.width,j=-$*E.run/E.width;return[N.x+(E.rise*re+j)*N.nx,N.y+(E.rise*re+j)*N.ny,-7.42+E.run*re+$*E.rise/E.width]}let I=Nl(),w=Nl(),y=Nl(),S=Nl();function T(){let N=s(16754243,.2,.4,.3);w.sweep(M,-7.7,[[.02,0],[.02,.046,r],[.008,.058,h],[.008,.084,N],[-.006,.1,u],[-.004,.15,a],[.012,.18,h],[0,.2,u],[0,.225,u],[.02,.245,h],[.02,.28,r],[.075,.28,r],[.088,.292,u],[.104,.292,u],[.115,.28,h],[.62,.28,a]]);let q=M.filter(j=>j.y>3.6);for(let[j,ae,he,fe,_e]of[[0,.05,h,0,.035],[.05,.085,u,.035,.035],[.085,.12,h,.035,0],[.12,.2,r,0,0],[.2,.214,u,.006,.006],[.214,.93,a,0,0],[.93,.944,u,.006,.006],[.944,1.02,r,0,0],[1.02,1.06,h,0,.04],[1.06,1.1,u,.04,.04],[1.1,1.132,h,.04,0]]){let Te=(F,A)=>q.map(G=>{let K=(_e-fe)/(ae-j),le=E.rise/E.width,X=E.run/E.width,pe=1/Math.hypot(1,K),ue=-K*pe;return[...L(G,F,A),G.nx*(ue*le-pe*X),G.ny*(ue*le-pe*X),ue*X+pe*le]});w.strip(he,Te(j,fe),Te(ae,_e))}let $=[],re=[];for(let j of q){let[ae,he]=L(j,E.width,0);$.push([ae,he,-6.47,0,0,-1]),re.push([ae,Math.min(he,ae<5.85?b(ae):5.2),-6.47,0,0,-1])}w.strip(r,$,re);for(let j of[4.35,5.5]){let ae=q.findIndex(_e=>_e.x>j),he=q[ae],fe=(_e,Te,F)=>L({x:he.x+_e*he.ny,y:he.y-_e*he.nx,nx:he.nx,ny:he.ny},Te,F);w.strap(h,[[-.27,.566],[.27,.566]],!1,fe,.15,.03),w.strap(d,[[-.21,.566],[.21,.566]],!1,fe,.045,.042)}}function C(){let{half:re,spring:j,radius:ae,turn:he,apex:fe}=p,_e=re-ae+ae*Math.cos(he),Te=j+ae*Math.sin(he),F=-(_e*_e+(fe-Te)**2)/(2*((fe-Te)*Math.sin(he)-_e*Math.cos(he))),A=_e-F*Math.cos(he),G=Te-F*Math.sin(he),K=(te,ee,de)=>{let xe=(Math.abs(te)-A)/F,Re=Math.sqrt(1-xe*xe);return L({x:te,y:G+F*Re,nx:Math.sign(te)*xe,ny:Re},ee+.566,de)},le=[0,-.81,.58],X=te=>Math.abs(te)<2.94?.5:.5*(3.48-Math.abs(te))/(3.48-2.94),pe=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let te=1;te<pe.length;te++){let ee=pe[te-1],de=pe[te];I.face(l,K(ee,-X(ee),.012),K(de,-X(de),.012),K(de,X(de),.012),K(ee,X(ee),.012),le)}let ue=(te,ee,de)=>K(te,ee,de+.012),ie=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];I.strap(u,ie,!0,ue,.05,.062),I.strap(h,ie.map(([te,ee])=>[te*.985,ee*.885]),!0,ue,.016,.022),I.weave(u,ma(Cp(7,.84,1.12)),(te,ee,de)=>ue(te,1.05*ee,de),.042,.036,.016);for(let te of[-1,1])I.strap(h,[[te*2.955,-.445],[te*2.955,.445]],!1,ue,.03,.058);for(let te=-3;te<=3;te++){let ee=ri(8,te?.062:.078,te*.84,0,Math.PI/8);I.strap(te?h:u,ee,!0,ue,.022,.03),I.face(te?f:g,...[1,3,5,7].map(de=>ue(...ee[de],.012)),le)}for(let te of[-1,1])I.strap(u,ri(4,.1,te*3.16,0),!0,ue,.024,.03)}function D(){I.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),I.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),I.box(u,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let N=-6;N<=6;N++){let q=N*1.18;I.box(o,q-.55,q+.55,.055,.235,-7.57,-7.525,"kb"),I.box(h,q-.16,q+.16,.1,.18,-7.525,-7.5,"k"),I.box(d,q-.132,q+.132,.122,.158,-7.5,-7.485,"k")}for(let[N,q,$,re]of[[.99,.038,u,20],[.923,.016,h,8],[.48,.017,c,8]])I.rod($,[-7.78,N,-7.35],[7.78,N,-7.35],q,re);for(let N=-5;N<=5;N++){let q=N*1.516;I.rod(o,[q,0,-7.35],[q,.982,-7.35],.032,8);for(let[$,re,j,ae]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,u],[.87,.1,.046,h]])I.rod(ae,[q,$,-7.35],[q,$+re,-7.35],j,10,$<.87);I.rod(h,[q-.058,.99,-7.35],[q+.058,.99,-7.35],.048,14);for(let $ of[-1,1])I.rod(u,[q+$*.046,.99,-7.35],[q+$*.067,.99,-7.35],.052,16,!0)}}function k(N,q,$){let re=({y:j,x:ae})=>{let he=Math.exp(-(((j-4.3)/1.25)**2)),fe=Math.max(0,1-j/.9);return[.86+.75*he*(ae>4?1:0)+.1*fe,1+.28*fe*fe-.2*Math.max(0,1-ae/7)]};if(N.sweep(v,q,[[.055,0],[.055,.042,r,.5],[.012,.056,h],[0,.07,u],[0,.088,u],[.012,.1,h],[.012,.2,o],[.045,.252,c],[.05,.262,u],[.07,.262,u],[.08,.25,r,.5],[.1,.25,r,.5],[.108,.268,h],[.36,.268,o],[.372,.25,r,.5],[.392,.25,u],[.402,.232,r,.5],[.72,.2,a,.7]],{scale:re}),N.box(h,7.735,7.8,.92,2.2,q-.058,q+.058,"r"),N.box(d,7.726,7.74,1,2.12,q-.017,q+.017,"r"),N.box(c,7.7,8.05,0,.13,q-.4,q+.4,"br"),N.box(u,7.712,8.05,.13,.152,q-.385,q+.385,"br"),!!$)for(let j=1;j<v.length;j++){let ae=v[j-1],he=v[j],fe=Math.hypot(he.x-ae.x,he.y-ae.y),_e=Math.max(1,Math.round(fe/.42));for(let Te=0;Te<_e;Te++){let F=(Te+.16)/_e,A=(Te+.84)/_e;if(ae.y+(he.y-ae.y)*F<.3)continue;let[G,K]=re(ae),[le,X]=re(he);for(let pe of[-1,1]){let ue=(te,ee)=>{let de=G+(le-G)*te,xe=K+(X-K)*te,Re=ae.nx+(he.nx-ae.nx)*te,Se=ae.ny+(he.ny-ae.ny)*te;return[ae.x+(he.x-ae.x)*te+ee*de*Re,ae.y+(he.y-ae.y)*te+ee*de*Se,q+pe*(.268*xe+.006)]},ie=.1/fe;N.face(x,ue(F,.17),ue(A,.17),ue(A+ie,.235),ue(F+ie,.235),[0,0,pe])}}}}let O=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function U(N,q,$,re){let j=($-q)/re,ae=.28,he=.27,fe=m(2.6,3021586);for(let _e=0;_e<3;_e++){let Te=7.98-_e*he,F=Te-he,A=3.2+_e*ae,G=A+ae,K=X=>Te-he*(1-Math.sqrt(Math.max(0,1-X*X))),le=_e%2?re+1:re;for(let X=0;X<le;X++){let pe=q+(X-_e%2/2)*j;for(let ue of[0,1]){let ie=te=>Math.min($,Math.max(q,pe+(ue?1-te:te)*j));if(!(Math.abs(ie(0)-ie(.5))<1e-6)){for(let te=1;te<O.length;te++){let[ee,de]=O[te-1],[xe,Re]=O[te],Se=A+de*ae*.93,Ue=A+Re*ae*.93;N.face(fe,[F,Se,ie(ee)],[F,Ue,ie(xe)],[K(Re),Ue,ie(.5)],[K(de),Se,ie(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-de)**2]),N.face(o,[F,Se,ie(ee)],[F,Ue,ie(xe)],[F,G,ie(xe)],[F,G,ie(ee)],[-1,0,0],[.7,.7,1,1]);let J=Me=>Me-.055*(1-Me);ee&&N.face(h,[F-.004,Se,ie(ee)],[F-.004,Ue,ie(xe)],[F-.004,Ue+.016,ie(J(xe))],[F-.004,Se+.008,ie(J(ee))],[-1,0,0])}N.face(fe,[F,A,ie(0)],[Te,A,ie(.5)],[Te,A,ie(0)],[Te,A,ie(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!ue&&ie(0)>q&&N.box(u,F-.012,F+.016,A-.02,A+.03,ie(0)-.012,ie(0)+.012,"r")}}}}}function R(N,q,$,re,j){U(N,q,$,re),N.box(o,7.1,8.42,4.04,4.16,q,$,"r"),N.box(u,7.088,7.1,4.16-.034,4.16-.012,q,$,"r"),N.box(h,7.088,7.1,4.052,4.064,q,$,"r");let he=Math.max(2,Math.round(($-q)/.82));for(let A=0;A<=he;A++){let G=q+.05+($-q-.1)*A/he;N.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),N.box(h,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),A&&A%2&&N.box(d,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[A,G,K]of[[.92,.024,u],[.62,.011,h],[.32,.011,h]])N.rod(K,[7.16,4.16+A,q+.03],[7.16,4.16+A,$-.03],G,6);N.face(a,[8.34,4.16,q],[8.34,4.16,$],[8.34,6.4,$],[8.34,6.4,q],[-1,0,0]);let fe=Math.max(2,Math.round(($-q)/.8));for(let A=1;A<fe;A++){let G=q+($-q)*A/fe;Math.abs(G-j)>.55&&N.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let _e=Uu(.36,1.72),Te=m(1),F=A=>.06+.78*(A/1.72)**2;for(let A of[-1,1])for(let G=1;G<_e.length;G++){let K=_e[G-1],le=_e[G],X=(pe,ue,ie)=>[ue,4.16+pe.y+ie*(pe.x?pe.ny:1),j+A*(pe.x+(pe.x?ie*pe.nx:0))];for(let[pe,ue]of G===_e.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ie={...K,y:le.y+(K.y-le.y)*ue},te={...le,y:le.y+(K.y-le.y)*pe};N.face(Te,X(ie,8.33,0),X(te,8.33,0),[8.33,4.16+te.y,j],[8.33,4.16+ie.y,j],[-1,0,0],.5,[F(ie.y),F(te.y),F(te.y)*1.25,F(ie.y)*1.25])}N.face(h,X(K,8.3,0),X(le,8.3,0),X(le,8.3,.06),X(K,8.3,.06),[-1,0,0])}for(let A of[j-.18,j,j+.18])N.box(a,8.29,8.33,4.16,4.16+1.66,A-.01,A+.01,"rb");N.box(a,8.29,8.33,4.16+.82,4.16+.85,j-.36,j+.36,"r"),N.face(r,[5.95,5.36,q],[5.95,5.36,$],[8.42,6.34,$],[8.42,6.34,q],[0,-1,0],.35)}function B(){w.box(r,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(r,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(r,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),y.face(r,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),y.face(r,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),y.face(r,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let $ of[1.46,1.98])y.box(a,7.95,8.42,0,6.4,$-.012,$+.012,"rtb");let N=[],q=[];for(let $ of M){let[re,j]=L($,E.width,0);N.push([re,j,-6.52,0,0,1]),q.push([re+(8.42-re)*$.nx,j+(6.42-j)*$.ny,-6.52,0,0,1])}w.strip(r,N.slice(0,26),q.slice(0,26),.5)}function P(N,q,$,re,j){for(let[fe,_e]of re)for(let Te=0;Te<j;Te++){let F=q+($-q)*Te/j,A=q+($-q)*(Te+1)/j,G=(X,pe,ue=0)=>[X,b(X)+ue,pe],K=(X,pe)=>[G(fe+X,F+X,pe),G(_e-X,F+X,pe),G(_e-X,A-X,pe),G(fe+X,A-X,pe)],le=[[K(0,0),K(.1,0),o,1],[K(.1,0),K(.114,.004),u,.8],[K(.114,.004),K(.15,.06),a,.8],[K(.15,.06),K(.24,.06),o,.7],[K(.24,.06),K(.27,.11),a,.5]];for(let[X,pe,ue,ie]of le)for(let te=0;te<4;te++)N.face(ue,X[te],X[(te+1)%4],pe[(te+1)%4],pe[te],[0,-1,0],ie);N.face(a,...K(.27,.11),[0,-1,0],.8)}let ae=b(5.85);N.box(o,5.74,5.98,ae-.2,ae+.12,q,$,"tfk"),N.box(u,5.728,5.74,ae-.17,ae-.15,q,$,"rfk"),N.box(h,5.76,5.96,ae-.214,ae-.2,q,$,"tfk");let he=Math.round(($-q)/.95);for(let fe=0;fe<he;fe++){let _e=q+($-q)*(fe+.5)/he;N.box(d,5.835,5.885,ae-.222,ae-.213,_e-.11,_e+.11,"t")}}function z(N,q,$,re,j,ae,he=a){let fe=new dt([[$,0],[re,0],[re,j],[$,j]].map(A=>new Ee(...A)));for(let A of ae)fe.holes.push(new dn(A.map(G=>new Ee(...G))));let _e=new mi(fe),Te=_e.attributes.position,F=_e.index;for(let A=0;A<F.count;A+=3){let[G,K,le]=[0,1,2].map(X=>{let pe=F.getX(A+X);return[q,Te.getY(pe),Te.getX(pe)]});N.face(he,G,K,le,le,[-1,0,0])}_e.dispose()}function Z(N,q,$,re,j=.12){let ae=Uu($,re-j),he=ae.map(A=>[q+A.x,j+A.y]).concat(ae.slice(1).reverse().map(A=>[q-A.x,j+A.y]));for(let A of[-1,1])for(let G=1;G<ae.length;G++){let K=ae[G-1],le=ae[G],X=(pe,ue,ie=0)=>[ue,j+pe.y+ie*(pe.x?pe.ny:1),q+A*(pe.x+(pe.x?ie*pe.nx:0))];N.face(o,X(K,7.98),X(le,7.98),X(le,8.32),X(K,8.32),[-1,-W(K),-A*W(K)],[1,1,.4,.4]),N.face(u,X(K,7.972),X(le,7.972),X(le,7.972,.022),X(K,7.972,.022),[-1,0,0]),N.face(h,X(K,7.975,.05),X(le,7.975,.05),X(le,7.975,.062),X(K,7.975,.062),[-1,0,0])}let fe=[0,.12,.3,.6,1.05,1.7,re-j],_e=m(4.6,2758411),Te=A=>1.5*Math.exp(-2.1*A);for(let A=1;A<fe.length;A++)for(let G of[-1,1]){let K=fe[A-1],le=fe[A];N.face(_e,[8.32,j+K,q],[8.32,j+K,q+G*$],[8.32,j+le,q+G*$],[8.32,j+le,q],[-1,0,0],[.7,.3,.3,.7],[Te(K),.35*Te(K),.35*Te(le),Te(le)])}N.box(u,8.306,8.32,j+.3,1.84,q-.008,q+.008,"r");let F=(A,G,K)=>[8.318-K,2.02+G,q+A];N.strap(u,ri(8,.13,0,0,Math.PI/8),!0,F,.018,.02);for(let A of[0,Math.PI/4])N.strap(h,ri(4,.118,0,0,A),!0,F,.014,.014+.004*A);return N.box(h,7.965,8.3,j,j+.045,q-$,q+$,"rb"),N.box(d,7.95,7.972,j+.155,j+.195,q-$*.74,q+$*.74,"r"),N.box(a,7.955,8.02,j+.045,j+.14,q-$,q+$,"rb"),he}let W=N=>N.ny>.02?N.ny:.02;function Q(){let re=Array.from({length:48},(F,A)=>{let G=A*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});z(w,7.98,-7.44,-3.98,3.2,[re]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:h},{x:7.95,r:1.665,m:u},{x:7.965,r:1.655,m:r,shade:.5},{x:7.965,r:1.635,m:r,shade:.5},{x:7.87,r:1.625,m:h},{x:7.845,r:1.6,m:u},{x:7.845,r:1.575,m:u},{x:7.862,r:1.56,m:r,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:u},{x:7.85,r:1.43,m:u},{x:7.9,r:1.415,m:h},{x:7.965,r:1.415,m:r,shade:.4},{x:7.965,r:1.32,m:r,shade:.3}],1.52,-5.73,56);for(let F=0;F<16;F++){let A=(F+.5)*Math.PI/8,G=1.52+1.515*Math.sin(A),K=-5.73+1.515*Math.cos(A);G<.03||w.rod(u,[7.862,G,K],[7.846,G,K],.021,6,!0)}let j=12,ae=7,he=4,fe=m(1.1,8014370);for(let F=0;F<j;F++){let A=(X,pe)=>{let ue=(F+X*1.02)*2*Math.PI/j+.95*pe,ie=1.41-.27*pe**.8-.075*X;return[7.95+1.15*pe,1.52+ie*Math.sin(ue),-5.73+ie*Math.cos(ue),ue]},G=(X,pe)=>{let ue=A(X,pe),ie=A(X+.02,pe),te=A(X,pe+.02),ee=[ie[0]-ue[0],ie[1]-ue[1],ie[2]-ue[2]],de=[te[0]-ue[0],te[1]-ue[1],te[2]-ue[2]],xe=[ee[1]*de[2]-ee[2]*de[1],ee[2]*de[0]-ee[0]*de[2],ee[0]*de[1]-ee[1]*de[0]],Se=(xe[1]*Math.sin(ue[3])+xe[2]*Math.cos(ue[3])>0?-1:1)/Math.hypot(...xe);return[ue[0],ue[1],ue[2],xe[0]*Se,xe[1]*Se,xe[2]*Se]};for(let X=0;X<he;X++){let pe=X/he,ue=(X+1)/he,ie=[],te=[];for(let ee=0;ee<=ae;ee++)ie.push(G(pe,ee/ae)),te.push(G(ue,ee/ae));w.strip(X===he-1?u:h,ie,te,.45+.5*pe,.45+.5*ue)}let K=[],le=[];for(let X=0;X<=ae;X++){let pe=X/ae,ue=A(1,pe),ie=ue[3],te=[0,Math.cos(ie),-Math.sin(ie)];K.push([ue[0],ue[1],ue[2],...te]);let ee=1.41-.27*pe**.8+.004;le.push([ue[0],1.52+ee*Math.sin(ie),-5.73+ee*Math.cos(ie),...te])}w.strip(fe,K,le,.9)}let _e=F=>-.82*tt.smoothstep(F,8.6,14.6),Te=[{x:9.1,r:1.14,z:_e(9.1)}];for(let F=0;F<7;F++){let A=9.28+F*.86,G=.92**F,K=.8**F,le=(X,pe,ue,ie=1)=>Te.push({x:A+X,r:pe,m:ue,z:_e(A+X),shade:ie});le(0,1.15,a,.5*G),le(.02,1.04,h,G),le(.03,1.02,u,G),le(.16,1.02,h,.7*G),le(.18,1.06,r,.4),le(.185,1.1,m(3.2*K),1),le(.2,1.15,r,.5),Te.push({x:A+.56,r:1.15,m:m(4.4*K,3350543),z:_e(A+.56),shade:.4*G,lit:[1,.1]})}Te.push({x:15.3,r:1.1,m:r,z:_e(15.3),shade:.3},{x:15.3,r:.62,m:a,z:_e(15.3),shade:.5},{x:15.3,r:.57,m:f,z:_e(15.3)},{x:15.3,r:.01,m:r,z:_e(15.3),shade:.5}),w.turned(Te,1.52,-5.73,40);for(let F=0;F<8;F++){let A=9+F*.78,G=A+.78,K=-5.73+_e(A),le=-5.73+_e(G),X=.78;w.face(a,[A,X,K-.86],[G,X,le-.86],[G,X,le+.86],[A,X,K+.86],[0,1,0],.9-.08*F);for(let pe of[-1,1])w.face(m(1.5*.82**F),[A,X+.004,K+pe*.62],[G,X+.004,le+pe*.62],[G,X+.004,le+pe*.65],[A,X+.004,K+pe*.65],[0,1,0])}w.face(h,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function se(){let N=[-2.96,.96].map(q=>Z(y,q,.33,2.72));z(y,7.98,-3.46,1.46,3.2,N);for(let q of[-3.42,-2.5,.5,1.42])y.box(o,7.94,7.98,0,3.2,q-.03,q+.03,"rb")}function Y(){y.face(r,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),y.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),y.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),y.box(u,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,h],[2.55,.05,h],[3.38,.085,c]].forEach(([$,re,j])=>{y.rod(j,[8.2,.3,$],[8.2,3.2,$],re,10);for(let ae of[.5,1.5,2.5])y.rod(u,[8.2,ae,$],[8.2,ae+.035,$],re+.014,10,!0)});for(let $=0;$<13;$++){let re=.62+$*.17;y.face(a,[8.1,re,2.72],[8.1,re,3.2],[8.3,re+.13,3.2],[8.3,re+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let $ of[2.7,3.22])y.box(c,8.06,8.32,.5,2.86,$-.02,$+.02,"rb");y.box(h,7.915,7.93,.1,.2,2.5,3.14,"r"),y.box(d,7.905,7.916,.13,.17,2.58,3.06,"r")}function ne(){y.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),y.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let N=[];for(let fe=0;fe<=10;fe++){let _e=Math.PI/2*(1-fe/10);N.push({x:3.94+.584*Math.cos(_e),y:4.94+.584*Math.sin(_e),nx:Math.cos(_e),ny:Math.sin(_e)})}for(let fe=1;fe<=N.length-1;fe++){let _e=N[fe-1],Te=N[fe];for(let F of[-1,1])y.face(a,[_e.x,_e.y,4+F*.165],[Te.x,Te.y,4+F*.165],[4.6,5.6,4+F*.165],[4.6,5.6,4+F*.165],[0,0,F])}let q=[{x:0,y:5.524,nx:0,ny:1},...N,{x:4.524,y:0,nx:1,ny:0}];y.sweep(q,4,[[.03,0],[.03,.05,r],[.01,.066,h],[.01,.08,f],[0,.096,u],[.004,.18,o],[.03,.232,c],[.034,.244,u],[.052,.244,u],[.066,.23,r],[.09,.23,r],[.1,.246,h],[.27,.246,o],[.29,.22,u],[.3,.16,r]]);let $=3.72,re=Uu(1.02,4.25),j=6.42;y.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let fe of[-1,1])for(let _e=1;_e<re.length;_e++){let Te=re[_e-1],F=re[_e],A=(G,K,le)=>[j+fe*(G.x+(G.x?K*G.nx:0)),.16+G.y+K*(G.x?G.ny:1),le];y.face(a,A(Te,0,3.83),A(F,0,3.83),A(F,.09,$),A(Te,.09,$),[0,0,-1],[.5,.5,1,1]),y.face(u,A(Te,.09,$),A(F,.09,$),A(F,.112,$),A(Te,.112,$),[0,0,-1]),y.face(o,A(Te,.112,$),A(F,.112,$),A(F,.22,$+.03),A(Te,.22,$+.03),[0,0,-1]),y.face(a,A(Te,0,3.832),A(F,0,3.832),[j,.16+F.y,3.832],[j,.16+Te.y,3.832],[0,0,-1],[.5,.5,1,1])}let ae=(fe,_e,Te)=>[j+fe,2.55+_e,3.83-Te],he=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];y.strap(u,he,!0,ae,.02,.02),y.strap(h,he.map(([fe,_e])=>[fe*.9,_e*.96]),!0,ae,.012,.012),y.weave(u,ma(pa([{points:ri(8,.5),reach:3}],1.12)),ae,.03,.026,.01),y.strap(h,ri(8,.56),!0,ae,.02,.02),y.box(h,j-.045,j+.045,.95,1.85,3.8,3.832,"f"),y.box(d,j-.014,j+.014,1.02,1.78,3.788,3.8,"f"),y.box(o,4.85,8,0,.16,3.66,3.835,"fb"),y.box(u,4.85,8,.16,.176,3.67,3.835,"fb");for(let fe=0;fe<=4;fe++){let _e=fe*.87-.305,Te=fe*.87+.305;y.box(r,Math.max(0,_e-.05),Te+.05,5.93,6.05,3.78,3.835,"f"),y.box(fe?g:d,Math.max(0,_e),Te,5.974,6.008,3.765,3.78,"f")}}function me(){let j=[0,-1,0],ae=(X,pe,ue)=>[X,6.24-ue,-1+pe],he=(X,pe)=>[X*Math.cos(pe*2*Math.PI/64),X*Math.sin(pe*2*Math.PI/64)],fe=new dt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(X=>new Ee(...X)));fe.holes.push(new dn(Array.from({length:64},(X,pe)=>new Ee(...he(2.24,pe)))));let _e=new mi(fe),Te=_e.attributes.position;for(let X=0;X<_e.index.count;X+=3){let[pe,ue,ie]=[0,1,2].map(te=>{let ee=_e.index.getX(X+te);return[Te.getX(ee),6.05,-1+Te.getY(ee)]});S.face(a,pe,ue,ie,ie,j)}_e.dispose();let F=X=>{for(let pe=1;pe<X.length;pe++){let[ue,ie]=X[pe-1],[te,ee,de,xe]=X[pe],Re=te-ue,Se=ee-ie,Ue=Math.hypot(Re,Se),J=[],Me=[];for(let Ce=0;Ce<=64;Ce++){let[Fe,we]=he(1,Ce),be=[Fe*Se/-Ue,Re/Ue,we*Se/-Ue];J.push([ue*Fe,ie,-1+ue*we,...be]),Me.push([te*Fe,ee,-1+te*we,...be])}S.strip(de,J,Me,xe??1)}};F([[2.3,6.05],[2.29,5.98,h],[2.25,5.96,u],[2.21,5.98,u],[2.19,6.03,r,.5],[2.17,6.03,f],[2.15,6,u],[2.12,6,u],[2.1,6.05,h],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let A=ri(16,2.09/Math.cos(Math.PI/16));S.weave(u,ma(pa([{points:A,reach:5}],1.1)),ae,.062,.06,.024);let G=ri(16,1,0,0,Math.PI/16);S.weave(h,ma(pa([{points:G,reach:4}],1)),ae,.036,.04,.014);let K=m(.24);for(let X=0;X<16;X++){let pe=X*Math.PI/8,ue=1.8*Math.cos(pe),ie=1.8*Math.sin(pe),te=ri(8,.074,ue,ie,pe);S.strap(h,te,!0,ae,.02,.034),S.face(K,...[1,3,5,7].map(ee=>ae(...te[ee],.012)),j)}F([[.52,6.24],[.5,6.24-.07,h],[.46,6.24-.1,u],[.43,6.24-.09,u],[.4,6.24-.02,r,.5],[.33,6.24-.02,r,.5],[.31,6.24-.16,h],[.27,6.24-.19,u],[.24,6.24-.18,u]]);let le=[];for(let X of[.24,.13,.001])le.push(Array.from({length:25},(pe,ue)=>{let ie=ue*Math.PI/12;return[X*Math.cos(ie),6.24-.18+.05*(X/.24)**2,-1+X*Math.sin(ie),0,-1,0]}));S.strip(m(3),le[0],le[1],1,1,.2,.6),S.strip(m(3),le[1],le[2],1,1,.6,1)}B(),T(),C(),D(),Q(),R(w,-7.3,-3.99,10,-5.45),P(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),k(w,-3.72,!0),se(),R(y,-3.45,1.45,15,-1),P(y,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),k(y,1.72,!1),R(y,1.99,3.7,5,2.86),P(y,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),Y(),ne(),me();for(let[N,q,$]of[["window",I],["bow",w,!0],["stern",y,!0],["rosette",S]]){let re=q.finish();for(let j of $?[1,-1]:[1]){let ae=new Ve(re,n);ae.name="Gallery \u2022 "+N,ae.scale.x=j,ae.receiveShadow=!0,e.add(ae)}}i.add(e);let ye=new Oe(.05,.1,.24),Ae=new Oe(.2,.25,.42),De=new Oe(1.15,.62,.26),Xe=new Oe(.34,.17,.06);return e.update=(N,{dawn:q,alert:$,homing:re=0})=>{let j=Math.max(0,2*q-1);t.service.value=1-.86*$-.15*j,t.siren.value=$,t.homing.value=re,t.daylight.value=.3+.8*j,q<.5?t.skylight.value.lerpColors(ye,Ae,2*q):t.skylight.value.lerpColors(Ae,De,j),t.bounce.value.copy(Xe).multiplyScalar(j)},e.update(0,{dawn:.5,alert:0}),e}var Mi=Math.PI,kl=V;function Pp(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let c=i?0:31*s();for(let l=0;l<256;l++){let u=255-c-18*s();if(i){let f=1/0,d=1/0,g=l/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[M,_]=r[(m&7)+8*(p&7)],v=(g-m-M)**2+(x-p-_)**2;v<f?(d=f,f=v):v<d&&(d=v)}u-=Math.max(0,1-19*(d-f))*43}let h=4*(a*256+l);t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}}let o=new Gt(t,256,256);return o.wrapS=o.wrapT=Pt,o.generateMipmaps=!0,o.minFilter=Lt,o.magFilter=vt,o.anisotropy=4,o.needsUpdate=!0,o}function Lp(i,e,t,n){let s=[],r=[];i.forEach((a,c)=>{for(let l=0;l<=e;l++)if(s.push(...t(a,l/e)),l&&c){let u=c*(e+1)+l,h=u-e-2;n?r.push(h,u,h+1,h,u-1,u):r.push(h,h+1,u,h,u,u-1)}});let o=new et;return o.setAttribute("position",new Ne(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function Dp(i){let e=new Map,t=Pp(!1),n=Pp(!0),s=(U,R,B,P=t)=>new Ke({color:U,metalness:R,roughness:B,map:P,roughnessMap:P}),r=(U,R)=>new Ke({color:U,emissive:U,emissiveIntensity:R}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),c=s(1055013,.37,.49),l=s(3358805,.58,.38),u=s(10132386,.65,.31),h=s(15245646,.64,.27),f=s(9654567,.61,.35),d=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),M=r(16737074,1);function _(U,R,B=0,P=0,z=0,Z){let W=R.index?R.toNonIndexed():R;if(Z&&W.applyMatrix4(new Ye().makeRotationFromEuler(new fn(...Z))),W.translate(B,P,z),!U.map)W.deleteAttribute("uv");else if(U.map===n||U.map===t){let Q=W.attributes.position,se=new Float32Array(2*Q.count);for(let Y=0;Y<Q.count;Y++)se[2*Y]=Q.getX(Y)+.73*Q.getZ(Y),se[2*Y+1]=Q.getY(Y)+.53*Q.getZ(Y);W.setAttribute("uv",new Qe(se,2))}e.has(U)||e.set(U,[]),e.get(U).push(W)}function v(){for(let[U,R]of e){let B=new Ve(bt(R),U);B.name="Hangar",i.add(B);for(let P of R)P.dispose()}e.clear()}function b(U,R,B,P,z,Z,W,Q=0,se){_(U,Q?new ni(z,Z,W,1,Q):new rt(z,Z,W),R,B,P,se)}function E(U,R,B,P,z,Z,W="y",Q=z){let se=z<.035?8:z<.1?14:28;_(U,new Bt(Q,z,Z,se),R,B,P,W==="x"?[0,0,-Mi/2]:W==="z"?[Mi/2,0,0]:null)}function L(U,R,B,P=16){let z=new Nn(R.map(Z=>new kl(...Z)));_(U,new Sn(z,P,B,8))}function I(U,R,B,P){let z=new kl(...R),Z=new kl(...B),W=z.clone().lerp(Z,.5),Q=new Bt(P,P,z.distanceTo(Z),8);Q.applyQuaternion(new en().setFromUnitVectors(new kl(0,1,0),Z.sub(z).normalize())),_(U,Q,W.x,W.y,W.z)}function w(U,R,B,P,z,Z){let W=new dt(R.map(([Q,se])=>new Ee(Q,se)));_(U,new pn(W,{depth:B,bevelSize:P,bevelThickness:P,bevelSegments:1}),...z,Z)}function y(U,R,B,P,z,Z){let W=document.createElement("canvas");W.width=1024,W.height=160;let Q=W.getContext("2d");if(!Q)return;Q.fillStyle="#0a1a30",Q.fillRect(0,0,1024,160),Q.strokeStyle="#dca562",Q.lineWidth=5,Q.strokeRect(10,10,1004,140),Q.font="600 92px sans-serif",Q.textAlign="center",Q.fillStyle="#ffe4b5",Q.fillText(U,512,114,904);let se=new Fn(W);se.colorSpace=Tt,se.anisotropy=4,_(new At({map:se}),new yt(z,Z),R,B,P,[0,Mi,0])}let S=document.createElement("canvas");S.width=S.height=128;let T=S.getContext("2d");if(T){let U=T.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"#000000ea"),U.addColorStop(.55,"#00000095"),U.addColorStop(1,"#00000000"),T.fillStyle=U,T.fillRect(0,0,128,128);let R=new At({map:new Fn(S),transparent:!0,depthWrite:!1});for(let[B,P,z,Z]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])_(R,new yt(z,Z),B,.016,P,[-Mi/2,0,0])}let C=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],D=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],k=D.map(([U,R,B,P,z])=>[.94*U,R-.545,B+(P-B)*.235,P-.1*(P-B),z*.83]);for(let U of[-1,1]){[[g,16],[h,1],[a,9],[h,1],[o,12],[h,1],[o,15]].forEach(([B,P],z)=>{_(B,Lp(C,P,([Z,W,Q,se,Y,ne],me)=>{let ye=[0,Y,Y+.035,ne,ne+.034,1.65,1.695,Mi],Ae=tt.lerp(ye[z],ye[z+1],me);return[U*Q*Math.sin(Ae),W+se*Math.cos(Ae),Z]},U>0))});for(let[B,P]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let Q=function(se,Y,ne,me,ye,Ae,De,Xe=0){b(se,U*(Z+Y*Math.cos(W)-ne*Math.sin(W)),2.296+ne*Math.cos(W)+Y*Math.sin(W),B+me,ye,Ae,De,Xe,[0,0,U*W])},z=Math.asin(.456/P),Z=1.2*Math.cos(z),W=Math.atan(1.2*Math.tan(z)/P);Q(h,-.018,0,0,.105,.217,.475,.052),Q(g,.006,0,0,.086,.185,.438,.042),Q(m,.052,-.047,0,.009,.018,.194),Q(f,.054,0,-.11,.012,.173,.015)}for(let B of[D,k]){let P=[0,.35,2.83,3.49,5.9,2*Mi];[h,o,h,a,h].forEach((z,Z)=>{_(z,Lp(B,Z===1||Z===3?16:3,([W,Q,se,Y,ne],me)=>{let ye=tt.lerp(P[Z],P[Z+1],me);return[U*W,Q+ne*Math.sin(ye),(se+Y-(Y-se)*Math.cos(ye))/2]},U<0))})}for(let[B,P,z,Z,W,Q,se]of[[a,1.438,10.751,1.71,.437,2.406,.204],[h,1.44,9.57,1.62,.294,.235,.113],[c,1.44,9.496,1.559,.24,.126,.058],[l,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[h,1.44,11.94,1.493,.328,.229,.095],[c,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])b(B,2.03*U,P,z,Z,W,Q,se);for(let B=0;B<5;B++)b(f,2.883*U,1.416,10.26+B*.174,.024,.199,.075,.011,[.25,0,0]);b(U>0?x:M,U*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[U,R]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){E(u,U,.77,R,.066,.93),E(l,U,.84,R,.109,.42),E(h,U,.65,R,.115,.075),I(l,[U,.38,R],[U*.83,1.2,R+.55],.058);for(let B of[-1,1])E(d,U+B*.149,.255,R,.255,.15,"x"),E(u,U+B*.226,.255,R,.147,.024,"x"),E(l,U+B*.247,.255,R,.07,.03,"x"),b(h,U,.085,R+B*.29,.52,.15,.16,.03)}b(a,0,.098,7.29,.91,.18,.32,.046),b(m,0,.122,7.12,.54,.04,.02);for(let U of[-1,1])I(h,[U*.36,.11,7.32],[U*.31,.35,7.76],.057),E(l,U*.31,.28,7.76,.12,.113,"x");let O=4.6;b(l,O,.452,6.664,1.492,.216,.926,.067),b(f,O,.564,6.662,1.37,.071,.879,.026),b(c,O,.916,6.646,1.263,.762,.86,.12),b(o,O,.914,6.681,1.39,.718,.824,.125),b(a,O,.968,6.617,.817,.792,.898,.094),b(h,O,1.298,6.577,.813,.078,.86,.035),b(o,O,1.341,6.576,.817,.113,.871,.054),b(c,O,1.164,6.174,.793,.281,.177,.056),b(l,O,1.168,6.077,.279,.23,.041,.02),b(d,O,1.168,6.052,.24,.191,.021);for(let U=-2;U<=2;U++)b(f,O,1.168+U*.034,6.037,.236,.011,.018);b(h,O,.918,6.155,.626,.211,.072,.029),b(c,O,.918,6.111,.589,.178,.043,.02),y("TUG   /   02",O,1.342,6.137,.523,.083);for(let U of[-.068,0,.068])E(x,O+U,.921,6.083,.015,.029,"z");for(let[U,R,B,P]of[[f,1.403,.314,.052],[h,1.432,.289,.046],[l,1.477,.269,.081],[h,1.52,.23,.015],[c,1.53,.203,.016],[u,1.54,.167,.014],[h,1.557,.073,.036],[M,1.58,.05,.018]])E(U,O,R,6.51,B,P);for(let U=0;U<12;U++){let R=U*Mi/6;E(f,O+.247*Math.cos(R),1.519,6.51+.247*Math.sin(R),.013,.012)}L(h,[[O-.35,1.313,6.972],[O-.34,1.507,6.972],[O-.25,1.546,6.972],[O+.25,1.546,6.972],[O+.34,1.507,6.972],[O+.35,1.313,6.972]],.025,24),b(l,O,1.394,6.915,.442,.149,.16,.052);for(let U of[-1,1]){let R=O+U*.552;for(let z of[6.352,6.928]){E(d,R,.189,z,.189,.157,"x");for(let Z of[-1,1])E(c,R+Z*.08,.189,z,.16,.019,"x"),E(h,R+Z*.093,.189,z,.125,.012,"x"),E(l,R+Z*.102,.189,z,.107,.012,"x");for(let Z=0;Z<16;Z++){let W=Z*Mi/8;b(l,R,.189+.188*Math.cos(W),z+.188*Math.sin(W),.147,.007,.011,0,[W,0,0])}I(h,[R+U*.12,.192,z],[R+U*.12,.36,z+.06],.041),E(f,R+U*.13,.189,z,.061,.06,"x"),E(h,R+U*.165,.189,z,.039,.019,"x"),b(l,R,.451,z,.433,.222,.383,.051),E(h,R+U*.174,.576,z,.03,.031)}b(f,O+U*.695,.931,6.7,.04,.453,.611,.02),b(o,O+U*.713,.931,6.7,.034,.427,.582,.016),b(h,O+U*.731,.961,6.71,.026,.289,.422,.012),b(d,O+U*.746,.961,6.71,.009,.251,.384);for(let z=-4;z<=4;z++)b(f,O+U*.751,.961,6.71+.04*z,.014,.243,.014);for(let z of[6.36,6.931])E(f,R,1.266,z,.049,.072),E(h,R,1.309,z,.043,.025);L(h,[[R,1.29,6.36],[R,1.414,6.383],[R,1.451,6.462],[R,1.451,6.835],[R,1.414,6.915],[R,1.29,6.931]],.026,24),L(d,[[O+U*.144,1.407,6.866],[O+U*.254,1.46,6.821],[O+U*.429,1.407,6.666],[R,1.34,6.465],[R,1.257,6.457]],.036),E(h,R,1.289,6.457,.049,.045);let B=O+U*.268;b(f,B,1.166,6.075,.222,.21,.109,.051),b(h,B,1.166,6.04,.207,.196,.083,.04),b(m,B,1.166,6.001,.167,.153,.048,.023),b(p,B,1.166,5.978,.125,.108,.008);for(let z of[-1,1])b(f,B+z*.036,1.166,5.968,.007,.16,.012),b(f,B,1.166+z*.032,5.968,.17,.007,.012);let P=O+U*.533;for(let[z,Z,W,Q]of[[c,6.271,.176,.14],[h,6.2,.161,.062],[l,6.157,.138,.077],[f,6.116,.13,.024],[u,6.051,.101,.131],[h,5.998,.116,.044]])E(z,P,.956,Z,W,Q,"z");L(d,[[P+U*.084,1.1,6.267],[P+U*.091,1.118,6.123],[P+U*.049,1.076,5.956],[P,1.02,5.953]],.019),E(l,P-U*.067,.956,5.954,.098,.299,"x"),E(h,P+U*.09,.956,5.954,.078,.038,"x"),E(c,P+U*.115,.956,5.954,.056,.025,"x");for(let z of[-1,1]){w(u,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([W,Q])=>[-U*W,z*Q]),.096,.009,[P,.956,5.891]);for(let[W,Q]of[[.202,.078],[.349,.111]])E(f,P-U*W,.956+z*Q,5.879,.017,.014,"z");for(let W=0;W<4;W++)b(c,P-U*(.263+.027*W),.956+z*.077,5.937,.021,.033,.093)}}b(l,-6,.121,6.6,1.58,.23,1.39,.04);for(let U of[-6.49,-6,-5.51]){for(let B of[6.32,6.88]){E(a,U,.971,B,.211,1.48),E(o,U,1.69,B,.212,.211,"y",.085),E(h,U,1.851,B,.062,.167),E(u,U,1.169,B,.215,.49);for(let P of[.53,1.56])E(h,U,P,B,.222,.083);E(l,U,1.93,B,.041,.32)}E(l,U,2.08,6.6,.045,.64,"z"),E(h,U,1.81,6.158,.128,.165,"z"),E(o,U,1.81,6.071,.089,.016,"z"),E(c,U,1.81,6.078,.109,.017,"z");for(let B=-3;B<=3;B++){let P=B*Mi/5;b(f,U-.073*Math.sin(P),1.81+.073*Math.cos(P),6.061,.006,.017,.007,0,[0,0,P])}let R=.43+(U+6)*.88;b(a,U-.033*Math.sin(R),1.81+.033*Math.cos(R),6.055,.009,.071,.009,0,[0,0,R]),E(h,U,1.81,6.05,.014,.017,"z"),L(f,[[U,1.81,6.18],[U,2.011,6.19],[U,2.08,6.32]],.034,9),b(c,U,1.061,6.108,.12,.241,.04,.018),b(x,U,1.061,6.084,.078,.171,.015)}E(h,-6,2.08,6.6,.054,1.39,"x");for(let U of[-6.747,-5.253]){for(let R of[5.96,7.24])b(l,U,1.182,R,.082,2.122,.087);b(l,U,2.232,6.6,.09,.087,1.36),b(h,U,1.29,6.6,.09,.083,1.34);for(let R of[.44,1.34,2.23])E(h,U,R,5.921,.04,.032,"z")}for(let U of[.44,1.34,2.23])b(l,-6,U,5.96,1.52,.091,.086);b(m,-6,2.224,5.913,1.19,.025,.009),y("FUEL   /   06",-6,1.344,5.911,1.23,.2),v(),b(c,0,3.15,14.08,16,6.3,.18),b(c,0,6.39,9,16,.18,10);for(let U of[-1,1]){b(c,U*8.09,3.15,9,.18,6.3,10),b(l,U*7.894,.226,9,.204,.452,10),b(h,U*7.788,.429,9,.037,.043,10),b(a,U*7.949,2.16,9,.079,3.235,10);for(let B=0;B<5;B++){let P=5+B*2;b(f,U*7.787,.241,P,.053,.159,.769),b(m,U*7.759,.241,P,.018,.087,.641);for(let se of[.684,.952])E(h,U*7.808,se,P,.015,2,"z");for(let se of[-1,1])E(h,U*7.808,.703,P+se*.496,.017,.509),b(c,U*7.868,2.196,P+se*.608,.072,3.071,.117);b(l,U*7.849,1.857,P,.097,.978,.186,.042),b(f,U*7.789,1.857,P,.048,.9,.134),b(m,U*7.762,1.857,P,.022,.762,.055),b(l,U*7.591,3.184,P,.794,.141,1.461,.053),b(h,U*7.192,3.215,P,.028,.033,1.333),b(m,U*7.19,3.151,P,.027,.052,.321);for(let se of[3.4,3.551])E(f,U*7.226,se,P,.016,1.335,"z");for(let se of[-.66,0,.66])E(h,U*7.226,3.4,P+se,.017,.316);b(l,U*4,6.222,P,7.91,.147,1.932);for(let se of[1.31,3.13,5.23])b(c,U*se,6.038,P,.236,.239,2);let z=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],Z=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],W=z.concat(Z.reverse()).map(([se,Y])=>[U*se,Y]),Q=P+.785;w(l,W,.144,.01,[0,0,Q]);for(let se=1;se<z.length;se++){let[Y,ne]=z[se-1],[me,ye]=z[se];I(h,[U*Y,ne,Q],[U*me,ye,Q],.029),se===5&&I(m,[U*Y,ne,Q-.027],[U*me,ye,Q-.027],.009)}}b(a,U*3.03,2.801,13.967,6.018,5.591,.098);for(let B=0;B<15;B++)b(c,U*(.274+B*.388),2.638,13.901,.369,5.261,.06);b(h,U*.103,2.656,13.843,.047,5.291,.059),b(l,U*6.095,2.768,13.882,.244,5.478,.179),b(m,U*6.041,2.138,13.784,.031,4.21,.031);let R=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let B=1;B<R.length;B++){let[P,z]=R[B-1],[Z,W]=R[B];I(f,[U*P,z,13.836],[U*Z,W,13.836],.047),I(h,[U*P,z,13.792],[U*Z,W,13.792],.014)}b(h,U*3.5,.336,13.835,6.943,.053,.071);for(let B of[1.241,3.071,4.958,6.992])b(f,U*B,.177,13.846,.671,.134,.126),b(m,U*B,.177,13.781,.563,.073,.032)}for(let U of[-1.13,0,1.13]){let R=Array.from({length:16},(B,P)=>{let z=P%2?.397:.521;return[U+z*Math.cos(P*Mi/8),5.377+z*Math.sin(P*Mi/8),13.753]});for(let B=0;B<16;B++)I(h,R[B],R[(B+1)%16],.032)}return b(a,0,5.363,13.888,3.527,1.077,.18),b(f,0,4.547,13.838,3.291,.563,.149,.045),y("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),v(),{update(U){M.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(U*4),6)}}}var Qr=6.3,Nu=Math.PI*2;function N2(){return new Rt({transparent:!0,depthWrite:!1,side:Kt,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function B2(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new Fn(i);return t.colorSpace=Tt,t.anisotropy=4,new At({map:t,toneMapped:!1})}function O2(){return new Rt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function k2(){let i=[],t=Nu/10;for(let n=0;n<10;n++){let s=new yt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(n-1.025*a)+.78*(1-c)**2,u=.253+.146*c,h=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,u*Math.cos(l),u*Math.sin(l),h)}s.computeVertexNormals(),i.push(s)}return bt(i)}function Up(i){let e=new lt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(y,S,T,C=0,D=0,k=0){let O=new Ve(S,T);return O.position.set(C,D,k),y.add(O),O}let n=new Ke({color:2178138,metalness:.63,roughness:.26}),s=new Ke({color:264984,metalness:.49,roughness:.28}),r=new Ke({color:14524764,metalness:.69,roughness:.24}),o=new Ke({color:4982534,emissive:16721674}),a=new At({color:16758340,toneMapped:!1}),c=t(e,new yt(16,Qr),N2(),0,0,-.05),l=new lt;e.add(l),t(l,new rt(16,.18,.092),s),t(l,new rt(16,.018,.008),o,0,-.06,.05),t(l,new rt(16,.014,.01),r,0,.079,.05);let u=[],h=[];for(let y=-8;y<8;y++){u.push(new rt(.976,.094,.01).translate(y+.5,.022,.051));for(let S=0;S<3;S++)h.push(new rt(.044,.06,.004).rotateZ(Math.sign(y+.5)*.44).translate(y+.41+S*.09,.022,.058))}t(l,bt(u),n),t(l,bt(h),a);let f=l.clone();e.add(f);let d=new lt;t(d,new ni(1.4,.63,.072,2,.036),r),t(d,new yt(1.348,.571),B2(),0,0,.037),d.position.set(-4.17,.86,0);let g=d.clone();g.position.x=-d.position.x,e.add(d,g);let x=new lt;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([y,S])=>new Ee(y,S));t(x,new pi(m,80),s).rotation.x=Math.PI/2,t(x,new zs(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([y,S,T])=>new tn(y,S,8,80).translate(0,0,T));t(x,bt(p),r),t(x,new tn(.423,.007,6,80),o,0,0,.094),t(x,new Bt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let M=new lt;x.add(M);let _=[],v=[];for(let y=0;y<12;y++){let S=y*Nu/12;_.push(new tn(.471,.008,6,9,.29).rotateZ(S+.117)),v.push(new Go(.021).translate(.47,0,0).rotateZ(S))}t(x,bt(_),a,0,0,.087),t(x,bt(v),r,0,0,.088),t(M,k2(),n);let b=new qt(.24,64,20,0,Nu,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let E=t(x,b,O2(),0,0,.077),L=0;function I(y,S,T){if(L=tt.clamp(L+(T?1.18:-1.48)*S,0,1),e.visible=L>0,!e.visible)return;let C=tt.smootherstep(L,0,1),D=Qr*(1-C),k=Math.min(1,Qr*C/.36);l.scale.y=f.scale.y=k,l.position.y=D+.09*k,f.position.y=Qr-.09*k,c.position.y=Qr-Qr*C/2,c.scale.y=C;let O=tt.smoothstep(C,.82,1);d.visible=g.visible=O>0,d.scale.y=g.scale.y=O,x.position.y=3.38+.047*Math.sin(y*1.8),x.scale.setScalar(tt.smoothstep(C,.52,.77)),x.visible=C>.52,M.rotation.z=y*.17+(1-C)*3;let U=.15*(1+Math.cos(4*y))+(1-O)*Math.pow(Math.cos(10*L),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(y*1.36)),E.material.uniforms.flash.value=U,o.emissiveIntensity=1.05+U*1.65,c.material.uniforms.clock.value=y,c.material.uniforms.flash.value=U}function w(y){e.rotation.y=y?Math.PI:0}return{update:I,faceLab:w}}var bi=Math.PI,Es=14732979,Rn=927565,oi=2571347,ir=463647,rn=13797951;function z2(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*bi*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),h=4*(s+n*128),f=l<.042?1:.65*(1-tt.smoothstep(c,.006,.025));e[h]=12+147*f+u,e[h+1]=37+68*f+u,e[h+2]=78-24*f+u,e[h+3]=255}let t=new Gt(e,128,128);return t.colorSpace=Tt,t.magFilter=vt,t.minFilter=Lt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Pt,t.needsUpdate=!0,t}function Cn(i,e,t,n,s){let r=new lt;return r.name=e,r.position.set(t,n,s),i.add(r),r}function Fp(i){let e=Cn(i,"Vega",0,0,0),t=new Ke({vertexColors:!0,metalness:.41,roughness:.29}),n=new Ke({map:z2(),metalness:.29,roughness:.26}),s=new Ke({color:15901518,metalness:.73,roughness:.23}),r=new Ke({color:200736,metalness:.48,roughness:.16}),o=new Ke({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new At({vertexColors:!0}),c=new Ke({color:10176790,emissive:16749086}),l=new Ke({color:15246165,emissive:16747284}),u=new Map;function h(R,B,P,z,Z,W,Q=0,se=0,Y=0){if(B.index){let ye=B.toNonIndexed();B.dispose(),B=ye}let ne=P.isMaterial?P:t;if(ne.map||B.deleteAttribute("uv"),B.rotateX(Q).rotateY(se).rotateZ(Y).translate(z,Z,W),ne===t){let ye=new Oe(P),Ae=new Float32Array(B.attributes.position.count*3);for(let De=0;De<Ae.length;De+=3)ye.toArray(Ae,De);B.setAttribute("color",new Qe(Ae,3))}u.has(R)||u.set(R,new Map);let me=u.get(R);me.has(ne)||me.set(ne,[]),me.get(ne).push(B)}function f(R,B,P,z,Z,W,Q,se,Y,...ne){let me=new ni(W,Q,se,Y>.075?5:Y>.04?3:Y>.01?2:1,Y);if(B===n){let ye=me.attributes.uv;for(let Ae=0;Ae<ye.count;Ae++)ye.setXY(Ae,ye.getX(Ae)*3,ye.getY(Ae)*2)}h(R,me,B,P,z,Z,...ne)}function d(R,B,P,z,Z,W,Q,se,Y="y"){let ne=W<.012?8:W<.07?16:32;h(R,new Bt(W,Q,se,ne),B,P,z,Z,Y==="z"?bi/2:0,0,Y==="x"?-bi/2:0)}function g(R,B,P,z,Z,W,Q,se="x"){h(R,new tn(W,Q,6,W>.06?36:24),B,P,z,Z,0,se==="x"?bi/2:0)}function x(R,B,P,z,Z,W,Q){let se=[],Y=[],ne=[],Ae=bi*W/2,De=z-2*W,Xe=Z-2*W,N=4*Ae+2*(De+Xe),q=[0,Ae+De,2*Ae+De+Xe,3*Ae+2*De+Xe,N];for(let[re,[j,ae]]of Q.entries())for(let he=0;he<37;he++){let fe=Math.floor(he/9),_e=he%9/8,Te=(fe+_e)*bi/2,F=(fe===1||fe===2?-1:1)*(z/2-W),A=(fe%4<2?1:-1)*(Z/2-W);if(se.push(F+(W+ae)*Math.cos(Te),A+(W+ae)*Math.sin(Te),j),Y.push(14*(q[fe]+Ae*_e)/N,re/(Q.length-1)),he&&re){let G=re*37+he;ne.push(G-37-1,G-37,G,G-37-1,G,G-1)}}let $=new et;$.setIndex(ne),$.setAttribute("position",new Ne(se,3)),$.setAttribute("uv",new Ne(Y,2)),$.computeVertexNormals(),h(R,$,B,0,P,0)}function m(R,B,P,z,Z){let W=new dt;for(let Q=0;Q<16;Q++){let se=Q*bi/8,Y=Q%2?z*.58:z;W[Q?"lineTo":"moveTo"](Math.sin(se)*Y,Math.cos(se)*Y)}W.closePath(),h(R,new mi(W),Z,0,B,P)}let p=Cn(e,"Pelvis",0,.59,0),M=Cn(p,"Breathing chassis",0,.085,0);f(p,Rn,0,.012,0,.325,.138,.214,.06),f(p,oi,0,.023,0,.332,.032,.22,.015),f(p,rn,0,.024,.111,.072,.03,.009,.004),d(p,ir,0,.095,0,.111,.121,.08),d(p,rn,0,.097,0,.118,.118,.014),f(M,Es,0,.167,0,.39,.274,.278,.094),f(M,n,0,.175,.094,.283,.235,.114,.055),x(M,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(M,oi,0,.167,-.112,.253,.213,.103,.046);for(let R=0;R<4;R++)f(M,ir,0,.118+R*.031,-.164,.146,.013,.01,.004);d(M,ir,0,.198,.15,.061,.061,.012,"z"),g(M,s,0,.198,.156,.056,.0045,"z"),m(M,.198,.157,.051,s),m(M,.198,.158,.031,Rn),m(M,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((R,B)=>{for(let[P,z,Z,W]of R){let Q=(Z-P)*.022,se=(W-z)*.028;h(M,new rt(Math.hypot(Q,se)+.003,.0045,.003),Es,(B-1.5)*.035+(P+Z-1)*.011,.098+(z+W)*.014,.152,0,0,Math.atan2(se,Q))}}),d(M,oi,0,.313,0,.093,.111,.071),d(M,rn,0,.307,0,.105,.105,.015);let v=Cn(M,"Gimbal",0,.342,0);f(v,Es,0,.151,-.01,.521,.352,.398,.128),x(v,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let R of[-.077,.027])x(v,s,.151,.521,.352,.128,[[R-.005,-.001],[R-.003,.006],[R+.003,.006],[R+.005,-.001]]);x(v,Rn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(v,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(v,r,0,.151,.157,.473,.262,.116,.057),f(v,Rn,0,.15,-.195,.225,.095,.04,.019),f(v,o,0,.151,-.216,.114,.009,.006,.003);let b=Cn(v,"Eyes",0,.166,.215),E=Cn(v,"Transmitter",0,.075,.215),L=[];for(let R=0;R<=3;R++){let B=Cn(E,"Voice lamps",0,.0012*R*R,0);for(let P of R?[-1,1]:[1])f(B,l,P*.012*R,0,0,.008,.007,.005,.0025);L.push(B)}let I=Cn(v,"Aerial",.265,.171,-.068);d(I,oi,0,.073,0,.006,.012,.151),d(I,rn,0,.09,0,.012,.013,.024),d(I,rn,0,.144,0,.015,.008,.019),h(I,new qt(.015,14,10),l,0,.159,0);let w=[],y=.277;for(let R of[-1,1]){let B=Cn(b,"Optic",R*.091,0,0),P=new Fo(.025,.041,6,20,6),z=P.attributes.position,Z=new Qe(new Float32Array(z.count*3),3);for(let ye=0;ye<z.count;ye++){let De=Math.max(0,z.getZ(ye)/.025)**2*(1+6*z.getY(ye));Z.setXYZ(ye,.012+.66*De**3,.29+2.2*De,.56+2.9*De)}P.setAttribute("color",Z),P.scale(1,1,.33),h(B,P,a,0,0,0),d(v,oi,R*.25,.146,-.025,.105,.105,.052,"x"),d(v,Rn,R*.28,.146,-.025,.096,.096,.014,"x"),g(v,s,R*.281,.146,-.025,.096,.0075),g(v,s,R*.288,.146,-.025,.071,.003),d(v,ir,R*.29,.146,-.025,.065,.065,.012,"x"),g(v,s,R*.294,.146,-.025,.055,.005),d(v,s,R*.297,.146,-.025,.031,.031,.01,"x"),d(v,c,R*.302,.146,-.025,.021,.021,.004,"x");for(let ye=0;ye<8;ye++){let Ae=ye*bi/4;d(v,s,R*.288,.146+.081*Math.sin(Ae),-.025+.081*Math.cos(Ae),.0045,.0045,.005,"x")}for(let ye=-1;ye<=1;ye++)f(v,oi,R*.147+ye*.018,.124,-.207,.009,.04,.009,.004,0,0,R*.26);let W=Cn(M,"Shoulder",R*.229,.222,0),Q=Cn(W,"Elbow",0,-.221,0);d(W,oi,0,0,0,.068,.068,.133,"x"),f(W,Rn,R*.02,.003,0,.124,.148,.167,.057),d(W,rn,R*.081,.006,0,.042,.042,.012,"x"),d(W,Rn,R*.088,.006,0,.032,.032,.009,"x"),d(W,rn,R*.093,.006,0,.015,.015,.005,"x"),f(W,rn,R*.022,0,.083,.045,.009,.004,.002),d(W,Rn,0,-.128,0,.054,.039,.148),d(W,rn,0,-.172,0,.05,.049,.014),d(Q,oi,0,0,0,.049,.049,.105,"x"),d(Q,ir,R*.053,0,0,.032,.032,.009,"x"),f(Q,Es,0,-.11,0,.114,.151,.126,.042),f(Q,Rn,R*.056,-.11,0,.008,.083,.038,.004),f(Q,rn,R*.061,-.11,0,.004,.059,.008,.002),d(Q,Rn,0,-.18,0,.055,.05,.034),d(Q,rn,0,-.196,0,.05,.05,.009);let se=Cn(Q,"Gripper",0,-.202,0);f(se,oi,0,-.038,0,.071,.075,.097,.026),f(se,Rn,R*.027,-.038,0,.036,.065,.093,.017);for(let ye=-1;ye<=1;ye++)f(se,Es,-R*.008,-.084,ye*.031,.046,.058,.026,.012,0,0,-R*.28);f(se,Es,-R*.035,-.047,.045,.031,.061,.032,.014,-.43);let Y=Cn(p,"Hip",R*.099,0,0),ne=Cn(Y,"Knee",0,-y,0),me=Cn(ne,"Ankle",0,-y,0);d(Y,oi,0,-.139,0,.059,.055,.272),f(Y,Es,0,-.143,0,.141,.171,.154,.052),d(Y,rn,0,-.215,0,.066,.066,.014),d(ne,ir,0,0,0,.066,.066,.135,"x"),d(ne,rn,R*.069,0,0,.045,.045,.008,"x"),d(ne,oi,R*.074,0,0,.035,.035,.01,"x"),f(ne,Rn,0,-.022,.047,.119,.107,.07,.034),d(ne,oi,0,-.166,0,.059,.049,.219),f(ne,Es,0,-.144,0,.143,.176,.148,.042),f(ne,Rn,0,-.147,.072,.048,.118,.013,.006),f(ne,rn,0,-.147,.08,.007,.098,.004,.002),d(ne,rn,0,-.226,0,.066,.065,.016),f(me,ir,0,-.071,.036,.17,.038,.264,.018),f(me,Rn,0,-.039,.036,.17,.055,.26,.026),f(me,Rn,0,-.012,.029,.164,.093,.236,.045),f(me,rn,0,-.044,.037,.172,.009,.209,.004),f(me,rn,0,-.033,.163,.072,.011,.008,.004),w.push({s:R,eye:B,arm:W,elbow:Q,hand:se,thigh:Y,knee:ne,foot:me})}for(let[R,B]of u)for(let[P,z]of B){let Z=bt(z);R.add(new Ve(Z,P));for(let W of z)W.dispose()}u.clear();let S=new Ve(new yt(1,1),new Rt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));S.rotation.x=-bi/2,S.position.y=.003,S.scale.set(1.07,.82,1),e.add(S);for(let R of w)R.contact=S.clone(),R.contact.position.x=R.s*.099,e.add(R.contact);let T=0,C=0,D=.5,k=0,O=0;function U(R,B,P,z){let Z=tt.clamp(P,0,4.6),W=tt.clamp(B,0,.1),Q=.87+.43*Z,se=Math.min(.5,.416*Q/Math.max(Z,.001));D=tt.damp(D,se,19,W),T=(T+W*Q*Math.min(1,Z*6))%1,C=tt.damp(C,Z*se/Q,19,W),k=tt.damp(k,z?1:0,10,W);let Y=k*(.53+.29*Math.sin(24*R)+.18*Math.sin(33*R));O=tt.damp(O,Y,6,W);let ne=C/.416,me=2*bi*(T+(.5-D)/2),ye=Math.cos(me),Ae=Math.sin(me),De=Math.sin(2.38*R);p.position.y=.59+.004*De+ne*(.005-.013*Math.cos(me*2)-.092*(.5-D)),M.position.x=.014*Ae*ne,M.rotation.y=.103*ye*ne,M.rotation.x=.09*ne,v.rotation.y=-.75*M.rotation.y+(.058+.047*k)*Math.sin(1.85*R),v.rotation.x=-.225-M.rotation.x+.11*ne+.024*De+k*(.049*Math.sin(R*8)+.031*Math.sin(R*4.3)),v.rotation.z=.025*Math.cos(R*1.7)+.078*k*Math.sin(R*3),I.rotation.x=-.54-.43*ne+.53*O+.047*De+.09*Ae*ne,I.rotation.z=-.082+.048*k*Math.sin(R*8);let Xe=Math.min(Math.abs(R%4.91-3.71),Math.abs(R%10.1-2.33));b.scale.y=.086+.914*tt.smoothstep(Xe,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(R*1.61))*(1-.68*k),b.position.y=.166+.007*O+.003*De,c.emissiveIntensity=.94+1.4*O,l.emissiveIntensity=1.2+2.3*Y;for(let N=0;N<L.length;N++)L[N].scale.y=1+(4-N)*Y*(.73+.26*Math.sin(R*23-N*1.3));for(let{s:N,eye:q,arm:$,elbow:re,hand:j,thigh:ae,knee:he,foot:fe,contact:_e}of w){let Te=k*Math.sin(R*3.1+N*.75);q.position.y=.004*Te,q.rotation.z=-N*(.056+.13*O)+.072*Te,q.scale.y=1-.1*ne+.12*O+.096*Te;let F=(T+(N<0?.5:0))%1,A=Math.max(0,(F-D)/(1-D)),G=C*(.5-F/D+A*A*(3-2*A)/D),K=Math.sin(bi*A)**2,le=p.position.y-.09-.109*ne*K,X=Math.acos(Math.min(1,Math.hypot(le,G)/(2*y)));ae.rotation.x=-Math.atan2(G,le)-X,he.rotation.x=2*X,fe.rotation.x=-ae.rotation.x-he.rotation.x+.21*K*ne*(1-2*A);let pe=1-.65*K*ne;_e.scale.set(.34*pe,.49*pe,1),_e.position.z=G+.036;let ue=k*(1-ne)*(N>0?1:.38);$.rotation.z=N*(.099+.039*ne+.062*ue),$.rotation.x=.112+.49*N*ye*ne-.23*ue+.017*De,re.rotation.x=-.29-.32*ne-ue*(.77+.175*Math.cos(R*5)),j.rotation.z=-N*(.092+.131*ue),j.rotation.y=N*ue*(.52+.17*Math.sin(R*4)),j.rotation.x=ue*(.2*Math.sin(R*6)-.18*O)}}return U(0,0,0,!1),{root:e,animate:U}}var Np=2*Math.PI;function H2(){let e=new Uint8Array(1048576),t=117,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function s(c){let l=512/c,u=Float32Array.from({length:l*l},n);return(h,f)=>{let d=h/c,g=f/c,x=Math.floor(d),m=Math.floor(g),p=(x+1)%l,M=m*l,_=(m+1)%l*l,v=d-x,b=g-m,E=u[M+x]*(1-v)+u[M+p]*v,L=u[_+x]*(1-v)+u[_+p]*v;return E*(1-b)+L*b}}let r=s(64),o=s(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let u=4*(512*c+l),h=r(l,c),f=o(l,c);e[u]=128+h*34+f*16+n()*7,e[u+1]=128+h*52+f*30+n()*18,e[u+3]=255}let a=new Gt(e,512,512);return a.wrapS=a.wrapT=Pt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=vt,a.minFilter=Lt,a.anisotropy=8,a.needsUpdate=!0,a}function V2(i){let e=H2(),t=new Ke({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),n.fragmentShader=Ol(n.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${Bl}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function G2(i){let e=[],t=["main","gate","archive"];function n(r,o,{metal:a=.8,rough:c=.3,service:l=0,siren:u=0,guide:h="",bevel:f=!1}={}){let d=[],g=[],x=f?[-1,-.76,.76,1]:[-1,1];e.push({vertices:d,indices:g,depth:o,color:new Oe(r),finish:[a,c,l/8,u],guide:t.indexOf(h)});function m(_,v){for(let b=0;b<_.length;b++){let E=_[Math.max(0,b-1)],L=_[Math.min(b+1,_.length-1)],I=L.x-E.x,w=L.y-E.y,y=.5*v/Math.hypot(I,w),S=_[b];for(let T of x){let C=o*.001-(f&&Math.abs(T)===1?7e-4:0),D=d.length/3,k=D-x.length;d.push(S.x+T*y*w,C,S.y-T*y*I),b>0&&T!==-1&&g.push(k-1,D-1,D,k-1,D,k)}}}let p=(_,v,b,E,L)=>m([new Ee(_,v),new Ee(b,E)],L);function M(_,v,b,E){let L=new Ur(0,-1.6,_,v,b);m(L.getPoints(Math.ceil((b-v)*32)),E)}return{line:p,arc:M,ribbon:m}}function s(){e.sort((d,g)=>d.depth-g.depth);let r=[],o=[],a=[],c=[],l=[];for(let d of e){let g=r.length/3;for(let x of d.vertices)r.push(x);for(let x of d.indices)l.push(g+x);for(let x=0;x<d.vertices.length/3;x++)o.push(d.color.r,d.color.g,d.color.b),a.push(...d.finish),c.push(d.guide)}let u=new et;u.setIndex(l),u.setAttribute("position",new Ne(r,3)),u.setAttribute("color",new Ne(o,3)),u.setAttribute("finish",new Ne(a,4)),u.setAttribute("guide",new Ne(c,1)),u.computeVertexNormals();let h=new Ke({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});h.onBeforeCompile=d=>{Object.assign(d.uniforms,i),d.vertexShader=d.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),d.fragmentShader=Ol(d.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${Bl}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let f=new Ve(u,h);return f.receiveShadow=!0,f}return{layer:n,finish:s}}function Bp(i){let e=new lt;e.name="Observatory deck",i.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Oe,new Oe,new Oe]}},n=new Ve(new yt(16,22).rotateX(-Math.PI/2),V2(t));n.position.z=3,n.receiveShadow=!0,e.add(n);let s=G2(t),r=s.layer(8013094,1,{rough:.34,bevel:!0}),o=s.layer(263948,2,{metal:.3,rough:.6}),a=s.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=s.layer(1845302,3,{rough:.42,bevel:!0}),l=s.layer(2364429,4,{rough:.42}),u=s.layer(16751925,5,{metal:0,rough:.5,service:2.6}),h=s.layer(1181189,5,{metal:0,rough:.7,siren:1}),f=s.layer(0,6,{guide:"main"}),d=Math.PI/2+.34,g=Math.PI/2+Np-.34;r.arc(1.84,d,g,.102),o.arc(1.84,d,g,.074),a.arc(1.84,d,g,.046),a.arc(2.01,d,g,.017);for(let _=1;_<16;_++){let v=Math.PI/2+_*Np/16,b=_===1||_===15?.04:.065;u.arc(1.84,v-b,v+b,.022);for(let E of[-.042,0,.042]){let L=v+E,I=E?1.965:1.906;a.line(I*Math.cos(L),-1.6+I*Math.sin(L),1.998*Math.cos(L),-1.6+1.998*Math.sin(L),E?.01:.017)}}for(let _ of[-1,1]){let v=_*.31;r.line(v,.12,v,4.95,.164),o.line(v,.12,v,4.95,.14),a.line(v,.12,v,4.95,.102),l.line(v,.12,v,4.95,.052);for(let I=0;I<8;I++){let w=.14+I*.6;u.line(v,w,v,w+.56,.027),a.line(v+_*.061,w+.565,v+_*.061,w+.595,.008)}f.line(_*.145,.76,0,.63,.042),f.line(_*.42,1.66,_*.8,1.66,.046),o.line(_*.42,1.66,_*.8,1.66,.096);let b=s.layer(0,6,{guide:_<0?"gate":"archive"}),E=new dn;E.moveTo(_*.91,1.66),E.bezierCurveTo(_*2.18,1.66,_*2.64,1.32,_*2.64,.5),E.lineTo(_*2.64,-2.16),E.bezierCurveTo(_*2.64,-3.52,_*4,-3.4,_*4,-4.6);let L=E.getPoints(24);r.ribbon(L,.112),o.ribbon(L,.084),b.ribbon(L,.043);for(let I of[.33,-1.9])for(let w of[-1,1])b.line(_*2.64+w*.12,I,_*2.64,I-.115,.041);a.line(_*3.45,-4.63,_*4.55,-4.63,.034);for(let I of[-6,-3,0,3,9,12]){let w=_*6.95;r.line(w,I-.96,w,I+.96,.45),o.line(w,I-.93,w,I+.93,.39);for(let y=-11;y<=11;y++){let S=I+y*.08;c.line(w-.193,S,w+.193,S,.04)}}for(let I of[5.2,7.8,10.4,13]){let w=_*3.07;r.line(w,I-.81,w,I+.81,.21),o.line(w,I-.78,w,I+.78,.17),a.line(w,I-.68,w,I+.68,.09),l.line(w,I-.66,w,I+.66,.06),u.line(w,I-.64,w,I+.64,.031),a.line(w,I+.69,w,I+.75,.105)}a.line(_*2.77,4.32,_*2.77,13.95,.045);for(let I=0;I<18;I++){let w=4.5+I*.5;a.line(_*2.745,w,_*(I%4?2.65:2.4),w,.034)}for(let I of[4,8.35,12.6]){o.line(_*3.42,I,_*4.38,I,.24);for(let w=0;w<6;w++){let y=_*(3.49+w*.15);a.line(y,I-.095,y+_*.085,I+.095,.072)}u.line(_*3.45,I-.17,_*4.36,I-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let _ of[-1,1]){a.line(-7.7,-3.72+_*.238,7.7,-3.72+_*.238,.014);for(let v=-19;v<19;v++){let b=v*.4+.2;h.line(b-.08,-3.72+_*.06,b+.08,-3.72+_*.2,.13)}}e.add(s.finish());let x=new Oe(3359568).multiplyScalar(.55),m=new Oe(8908781).multiplyScalar(2);function p(_){["main","gate","archive"].forEach((v,b)=>t.guides.value[b].copy(v===_?m:x))}p(null);function M(_,{dawn:v,alert:b}){let E=Math.max(0,2*v-1);t.service.value=1-.86*b-.15*E,t.siren.value=b,t.sheen.value=.05+.75*E*E}return{setTarget:p,update:M}}var vn=Math.PI,zl=3424336,Ei=1058889,on=396825,Op=15784635,_t=15904087,In=9982242,ga=12173001;function Hl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new Fn(n);return r.colorSpace=Tt,r.anisotropy=4,r}function W2(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*vn),i.stroke(),i.rotate(vn/2)}function X2(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*vn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(vn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*vn),i.fill()}}function kp(i){let e=new Ke({vertexColors:!0,metalness:.38,roughness:.32}),t=new Ke({vertexColors:!0,metalness:.65,roughness:.23}),n=Hl(256,256,W2);n&&(n.wrapS=n.wrapT=Pt,n.repeat.set(7,5));let s=new Ke({map:n,color:n?16777215:Ei,metalness:.32,roughness:.25}),r=new Ke({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Ke({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Ke({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new Ke({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,h;function f(T,C,D,k,O,U=0,R=0){let B=T.index?T.toNonIndexed():T;B!==T&&T.dispose(),B.rotateX(U).rotateZ(R).translate(D,k,O);let P=C===_t||C===In||C===ga,z=C.isMaterial?C:P?t:e;if(z.vertexColors){let Z=new Oe(C),W=new Float32Array(B.attributes.position.count*3);for(let Q=0;Q<W.length;Q+=3)Z.toArray(W,Q);B.setAttribute("color",new Qe(W,3))}u.has(z)||u.set(z,[]),u.get(z).push(B)}function d(T,C,D,k,O,U,R,B=0,P=0){f(B?new ni(O,U,R,1,B):new rt(O,U,R),T,C,D,k,0,P)}function g(T,C,D,k,O,U){f(new Bt(O,O,U,O>.2?64:O<.04?12:32),T,C,D,k,vn/2)}function x(T,C,D,k,O,U){f(new tn(O,U,6,O>.25?80:32),T,C,D,k)}function m(T,C,D,k){let O=[];for(let B=0;B<=16;B++){let P=B*vn/8,z=k*(B%2?.25:B%4?.73:1);O.push([z*Math.cos(P),z*Math.sin(P),0])}let U=[];for(let B=0;B<16;B++)U.push(0,0,k*.25,...O[B],...O[B+1]);let R=new et;R.setAttribute("position",new Ne(U,3)),R.setAttribute("uv",new Qe(new Float32Array(U.length/3*2),2)),R.computeVertexNormals(),f(R,_t,T,C,D)}function p(T,C,D,k,O,U,R,B=!1){let P=Math.round(1024*O/k),z=Hl(1024,P,Z=>{Z.fillStyle=B?"#ffe8b9":"#061221",Z.fillRect(0,0,1024,P),Z.strokeStyle=B?"#7f4217":"#bf873e",Z.lineWidth=3,Z.strokeRect(8,8,1008,P-16),Z.fillStyle=B?"#152432":"#f5ead4",Z.font="bold "+Math.round(P*.42)+"px sans-serif",Z.fillText(U,38,P*.49,948),Z.fillStyle=B?"#8b3011":"#92f3ed",Z.font="bold "+Math.round(P*.23)+"px monospace",Z.fillText(R,40,P*.83,944)});z&&f(new yt(k,O),new At({map:z,toneMapped:!1}),T,C,D)}function M(T,C,D){h=new lt,h.name=C,h.rotation.y=-T*vn/2,h.position.set(T*7.96,0,-1),i.add(h),d(on,0,1.48,.17,2.82,2.96,.34,.13),d(Ei,0,1.76,.32,2.68,2.26,.21,.1),d(on,0,1.69,.411,2.48,1.98,.08,.04),f(new yt(2.42,1.92),s,0,1.73,.453),d(on,0,.12,.53,2.68,.24,1.04,.065),d(In,0,.191,.545,2.71,.074,1.048,.025),d(Ei,0,.43,.56,2.73,.466,1.04,.07),d(zl,0,.71,.58,2.85,.13,1.116,.04),d(_t,0,.719,1.141,2.77,.038,.018),d(c,0,.657,1.119,2.58,.011,.012),d(_t,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,C,D),d(Ei,0,2.805,.51,2.83,.23,.94,.075),d(In,0,2.82,.976,2.69,.12,.029,.012),d(on,0,2.82,.989,2.62,.08,.019),d(_t,0,2.728,.965,2.68,.021,.028);for(let k=-2;k<=2;k++)d(c,k*.522,2.82,1,.403,.023,.013);for(let k of[-1,1]){let O=1.305*k;d(zl,O,1.73,.505,.196,1.936,.48,.052),d(_t,O,1.73,.735,.148,1.914,.053,.026),d(Ei,O,1.73,.756,.117,1.893,.033,.016),d(In,O,1.73,.776,.047,1.39,.018),d(c,O,1.73,.787,.013,1.272,.01),d(_t,1.203*k,1.73,.49,.032,1.932,.07),d(on,k*1.154,.43,1.075,.235,.285,.023);for(let U=-2;U<=2;U++)d(zl,k*1.154,.43+U*.05,1.097,.211,.02,.03);for(let U of[.919,2.541])g(on,O,U,.778,.097,.042),x(_t,O,U,.8,.089,.01),m(O,U,.801,.074)}}function _(){for(let[T,C]of u){h.add(new Ve(bt(C),T));for(let D of C)D.dispose()}u.clear()}M(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),d(In,0,1.987,.493,2.308,1.17,.08,.039),d(Ei,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let v=1.935,b=1.496;for(let T of[-1,1]){let C=T*.637,D=T<0?.328:.245;g(on,C,v,.589,.431,.068),x(In,C,v,.624,.418,.012),g(6500384,C,v,.674,D,.104);for(let se=D-.014;se>.126;se-=.027)x(3742742,C,v,.726,se,.003);x(_t,C,v,.756,.389,.022),x(ga,C,v,.762,.353,.009);for(let se=0;se<6;se++){let Y=se*vn/3+T*.28,ne=-Math.sin(Y),me=Math.cos(Y);d(_t,C+.24*ne,v+.24*me,.75,.066,.296,.03,.012,Y),d(Ei,C+.24*ne,v+.24*me,.765,.038,.214,.009,0,Y),g(Op,C+.389*ne,v+.389*me,.778,.012,.009)}g(In,C,v,.754,.119,.063),g(Ei,C,v,.795,.098,.026),x(_t,C,v,.807,.086,.009),m(C,v,.81,.071);let k=.365,O=.054,U=k-Math.abs(C),R=b-v,B=Math.atan2(R,U)+Math.acos((D-O)/Math.hypot(U,R)),P=C+T*D*Math.cos(B),z=v+D*Math.sin(B),Z=T*(k+O*Math.cos(B)),W=b+O*Math.sin(B);d(9848106,(P+Z)/2,(z+W)/2,.674,Math.hypot(P-Z,z-W),.009,.088,0,Math.atan2(W-z,Z-P)),g(ga,T*k,b,.647,O,.18);let Q=vn/2+B;f(new Bt(O+.004,O+.004,.088,12,1,!0,T<0?-Q:0,Q),9848106,T*k,b,.674,vn/2),g(_t,T*k,b,.743,.061,.018),g(on,T*k,b,.755,.024,.009);for(let se=0;se<4;se++)d(se===3?c:a,T*(.91+se*.052),1.513,.563,.033,.062,.018)}d(9848106,0,b-.058,.674,.73,.009,.088),d(on,0,1.512,.67,.39,.139,.227,.02),d(_t,0,1.512,.788,.29,.063,.021),d(on,0,1.512,.799,.237,.029,.01),g(on,0,v,.657,.195,.203),g(In,0,v,.768,.184,.083),x(_t,0,v,.801,.172,.019),g(o,0,v,.865,.143,.142);for(let T of[.829,.877,.925])x(_t,0,v,T,.144,.008);f(new qt(.138,32,18).scale(1,1,.61),o,0,v,.932),x(c,0,v,.999,.084,.01),g(c,0,v,1.012,.042,.014),d(on,-.21,.807,.785,1.68,.064,.613,.025),d(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let T of[-1,1]){let C=-.21+T*.622;d(In,C,1.114,.784,.107,.568,.564,.02),d(Op,C,1.114,1.068,.074,.519,.017);for(let D of[.903,1.324])g(on,C,D,1.079,.026,.015),g(_t,C,D,1.089,.018,.012),d(on,C,D,1.096,.023,.005,.004,0,T*.68);d(In,-.21,1.114+T*.202,1.053,1.073,.024,.026,.01)}d(on,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),d(In,.899,.802,.712,.438,.054,.462,.02),d(Ei,.899,1.101,.712,.405,.572,.436,.035),g(on,.899,1.197,.948,.137,.04),x(_t,.899,1.197,.976,.115,.014);for(let T=-2;T<=2;T++)d(T===2?c:a,.899+T*.053,.925,.939,.032,.068,.02);for(let T of[-.039,.039])for(let C of[-.039,.039])g(ga,.899+T,1.197+C,.98,.015,.028);_(),M(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let E=1.727;g(on,0,E,.467,.931,.032);let L=Hl(1024,1024,X2),I=new Ke({map:L,metalness:.18,roughness:.38,color:L?13886719:Ei});f(new Bs(.912,96),I,0,E,.485),x(In,0,E,.488,.911,.028),x(_t,0,E,.509,.919,.01),x(_t,0,E,.493,.821,.009),x(a,0,E,.488,.807,.003);for(let T=0;T<60;T++){let C=T*vn/30,D=-.857*Math.sin(C),k=E+.857*Math.cos(C);T%15===0?m(D,k,.488,.032):d(T%5?ga:_t,D,k,.493,.009,T%5?.026:.053,.013,0,C)}for(let T of[-1,1]){let C=T*1.109;d(In,C,E,.497,.088,1.691,.091,.028),d(_t,C,E,.541,.031,1.598,.016);for(let D of[E-.768,E+.768])g(In,C,D,.573,.081,.098),g(Ei,C,D,.629,.065,.025),x(_t,C,D,.643,.06,.007),m(C,D,.643,.049)}g(In,0,E,.531,.174,.09),x(_t,0,E,.567,.167,.014),g(zl,0,E,.644,.093,.147);for(let T=0;T<16;T++){let C=T*vn/8;d(_t,-.143*Math.sin(C),E+.143*Math.cos(C),.607,.015,.074,.067,0,C)}x(_t,0,E,.641,.16,.009),f(new qt(.133,36,24),c,0,E,.8);let w=Hl(256,128,T=>{for(let C=0;C<128;C++){let D=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);T.fillStyle="hsl(0 0% "+Math.round(100*D)+"%)",T.beginPath(),T.moveTo(0,135);for(let k=0;k<=256;k+=2){let O=k*vn/128;T.lineTo(k,C+Math.sin(C*vn/128)*(4*Math.sin(2*O)+2*Math.cos(5*O+C*.1)))}T.lineTo(256,135),T.fill()}});function y(T,C,D,k,O,U,R){let B=new tn(1,.006/T,6,120);B.scale(T,C,T),f(B,_t,0,E,.8,D);let P=new Ve(new qt(k,32,20),new Ke({color:O,map:w,metalness:.19,roughness:.22}));if(k>.08){let z=new Ve(new zs(k*1.24,k*1.57,64),new Ke({color:_t,metalness:.56,roughness:.29,side:Kt}));z.rotation.x=vn/2,P.add(z);let Z=new Ve(new tn(k*1.69,.003,6,64),z.material);z.add(Z),P.rotation.set(-.36,0,0,"ZXY")}h.add(P),l.push({planet:P,a:T,yRadius:C*Math.cos(D),depth:C*Math.sin(D),speed:U,phase:R,ringed:k>.08})}y(.315,.269,.33,.043,15631189,.65,.5),y(.528,.426,-.352,.062,5753832,.39,2.61),y(.77,.59,.257,.088,15840876,.21,4.16),y(1.012,.763,-.23,.057,12314592,.13,5.95),_();function S(T){for(let C of l){let D=C.phase+C.speed*T,k=Math.sin(D),O=Math.cos(D);C.planet.position.set(C.a*O,E+C.yRadius*k,.8+C.depth*k),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*k,C.yRadius*O)),C.planet.rotation.y=D*.65}o.emissiveIntensity=2.15+.42*Math.sin(T*2.2)}return S(0),{update:S}}var Vl=1.9200000000000002,Gl=1e-6,sr=[];function ai(i,e,t,n){sr.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}ai(-.9,.9,-.56,0);for(let i of[-1,1])ai(4*i-.9,4*i+.9,-5.56,-5),ai(7.4*i-.6,7.4*i+.6,-2.5,.5),ai(6.25*i-1.75,6.25*i+1.75,3.6,4.2);ai(-1.3,1.3,6.6,13.35);ai(-3.15,3.15,8.65,12.45);ai(-5,5,9.7,12.1);ai(3.8,5.4,5.85,7.15);ai(-6.8,-5.2,5.9,7.3);ai(-10,-7.75,4,15);ai(7.75,10,4,15);var Wp=sr.length,eo={port:!1,starboard:!1},Wl;function Ou(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");eo[i]!==!!e&&(eo[i]=!!e,sr.length=Wp,(eo.port||eo.starboard)&&ai(eo.port?-8:1.7,eo.starboard?8:-1.7,-3.7,-3.7),Wl=void 0)}var zp=-8+.32,Hp=8-.32,Vp=-7.35+.32,Gp=13.75-.32;function ku(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<zp||i>Hp||e<Vp||e>Gp)return 0;if(t&&(r=((t>0?Hp:zp)-i)/t,o=-Math.sign(t)),n){let d=((n>0?Gp:Vp)-e)/n;d<r&&(r=d,o=0,a=-Math.sign(n))}for(let d=0;d<sr.length;d++){let{l:g,r:x,n:m,f:p}=sr[d];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let M=t?((t>0?g:x)-i)/t:-1/0,_=n?((n>0?m:p)-e)/n:-1/0,v=t?((t>0?x:g)-i)/t:1/0,b=n?((n>0?p:m)-e)/n:1/0,E=Math.max(M,_);E>=r||Math.min(v,b)<=Math.max(E,0)||(r=Math.max(0,E),o=M>=_?-Math.sign(t):0,a=M<_?-Math.sign(n):0)}let c=e+1.6,l=i*i+c*c-Vl*Vl;if(l<-1e-10)return 0;let u=i*t+c*n,h=t*t+n*n,f=u*u-h*l;if(u<0&&f>0){let d=Math.max(0,l/(-u+Math.sqrt(f)));d<r&&(r=d,o=(i+d*t)/Vl,a=(c+d*n)/Vl)}return s&&(s.x=o,s.z=a),r}function Bn(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&ku(i.x,i.z,t,n)>=1}function Xp(i){let e=sr[Wp];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||ku(i.x,e.f+Gl,0,0)===0?e.n-Gl:e.f+Gl)}var xa={x:0,z:0};function qp(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Xp(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=ku(i.x,i.z,e,t,xa),o=r>=1?1:Math.max(0,r-Gl/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*xa.x+t*xa.z;e=(e-xa.x*a)*(1-o),t=(t-xa.z*a)*(1-o)}}}function to(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function q2(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Bn(s,s)){for(let r of i){if(!Bn(s,r))continue;let o=to(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of sr)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function Y2(i,e){if(Bn(i,e))return e;let t=Wl??(Wl=q2());for(let r of t)r.cost=Bn(r,e)?to(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return n;r.done=!0;let a=o+to(i,r);a<s&&Bn(i,r)&&(s=a,n=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Bu=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function Yp(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,c,l=0,u;return function(f,d,g,x,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(g))return 0;f=Math.min(f,.1),Xp(e),Math.hypot(d.x-s,d.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=d.x,r=d.z;let M=Math.cos(g),_=Math.sin(g),v=m<1&&!o,b=o?.12:v?1.57:x?Math.max(p,1.35):p,E=1/0,L=a;for(let k=0;k<Bu.length*2;k++){let O=k%2?-a:a,U=Math.floor(k/2);if(U*.41>=E)break;let R=O*(v&&!U?Math.min(1.04,m*1.05):Bu[U][0]),B=Bu[U][1]??b;if(n.x=d.x+R*M-B*_,n.z=d.z-R*_-B*M,!Bn(d,n))continue;let P=U*.41+(O===a?0:.52)+to(e,n)*.3;P<E&&(E=P,L=O,t.x=n.x,t.z=n.z)}a=L,E===1/0&&(t.x=d.x,t.z=d.z),l-=f,Bn(e,t)?c=t:(c===t||u!==Wl||l<=0||c&&to(e,c)<.02)&&(c=Y2(e,t),l=.28,u=Wl);let I=c?to(e,c):0,w=c?c.x-e.x:0,y=c?c.z-e.z:0,S=c===t&&Bn(e,d)?E===1/0?.95:.065:0,T=0;I>S&&Bn(e,c)&&(T=Math.min(4.6,I/f,c===t?I*7:4.6),e.x+=w*(T*f/I),e.z+=y*(T*f/I));let D=(T>.75?Math.atan2(w,y):Math.atan2(d.x-e.x,d.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(D),Math.cos(D))*(1-Math.exp(-10*f)),T}}var Z2={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Zp(i,e=!1){return e?{dawn:0,alert:1}:{dawn:Z2[i]??.5,alert:i==="outcome"?.3:0}}function Jp(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function n(r,o,a,c=!1){let l=Zp(o,a),u=Number.isFinite(r)?Math.max(0,r):0;return e||c?(i.dawn=l.dawn,i.alert=l.alert):(i.dawn=t(i.dawn,l.dawn,o==="solved"?.34:.8,u),i.alert=t(i.alert,l.alert,3.2,u)),o!=="solved"?i.homing=0:i.homing=c?16:Math.min(16,i.homing+u),e=!1,i}function s(r,o){let a=Zp(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function $p(){let i=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),n=[document.createElement("span"),document.createElement("span")];i.className="mission-cutaway",i.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...n),i.append(e,t);let s=e.getContext("2d",{alpha:!1});function r(a,c){a.forEach((l,u)=>{let h=J2(l,u,c[u]);n[u].textContent!==h&&(n[u].textContent=h)})}function o(a,c,l,u){if(!s||!a.inspect)return;i.hidden=!1;let h=e.clientWidth,f=e.clientHeight;if(!h||!f)return;let d=Math.min(2,window.devicePixelRatio||1),g=Math.round(h*d),x=Math.round(f*d);(e.width!==g||e.height!==x)&&(e.width=g,e.height=x);let m=a.inspect(c,l,u,g/x);s.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,x)}return{figure:i,describe:r,draw:o,get mounted(){return i.isConnected}}}function J2(i,e,t=!1){let n=i.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+i.slot;return(e?"Right":"Left")+" #"+i.seq+"  "+i.label+". "+n+"."}function Kp(i,e,t){let n=Math.min(1,e/t),s=Math.tan(i*Math.PI/360)/n;return{fov:Math.atan(s)*360/Math.PI,visible:n}}function $2(i,e){let t=new Rl,n=new Gr(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function K2(i){let e=new Ws(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new Vs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,c){let l=new Ti(n,s,r);l.position.set(o,a,c),i.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Xl(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function jp(i,e=!1){let t=new Ml({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Pc,t.toneMappingExposure=1.22,t.shadowMap.type=qo;let n=new Wi,s=new Ht(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),Xl(n),r?.dispose(),t.dispose())}function l(u=e){e=u;let h=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(d/(h*f)));t.setDrawingBufferSize(h,f,g),s.aspect=h/f,s.fov=tt.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let S=function(B,P){b.reset();let z=v.root.position,Z=Math.cos(P),W=Math.sin(P);function Q(ne,me){let ye=B.x+ne*Z-me*W,Ae=B.z-ne*W-me*Z;return Bn(B,{x:ye,z:Ae})?(z.set(ye,0,Ae),!0):!1}let se=Math.min(1.04,s.aspect*1.05),Y=s.aspect<1?1.57:1.52;if(!Q(se,Y)&&!Q(-se,Y))e:for(let ne of[1.05,.78,.62])for(let me=0;me<24;me++){let ye=me*Math.PI/12;if(Q(ne*Math.cos(ye),-ne*Math.sin(ye)))break e}v.root.rotation.y=Math.atan2(B.x-z.x,B.z-z.z),L=Yp(v.root)},T=function(B,P,z,Z){I=B,w=P,y=!!Z,y&&M.faceLab(I.scene==="contain"),f.setTarget(z??null),x.update(I,w,z??null)},C=function(B,P,z){let Z=z?0:B,W=E.update(P,I.scene,y,z);h.update(Z,W),u.update?.(Z,W),f.update?.(Z,W),m.update(Z,W),g.update(Z,W),_.update(Z,W),p.update(B,I,w,W,z),M.update(Z,z?1:P,y,W)},D=function(B,P,z,Z,W,Q,se,Y){if(a)return;let ne=tt.clamp(P,0,.1);s.position.set(z.x,1.6,z.z),s.rotation.set(W,Z,0,"YXZ");let me=L(ne,z,Z,se,s.aspect,1.52);v.animate(B,ne,me,se),b.update(B,ne,Y?0:Q,!0),C(B,ne,Y),o.draw(s,e)},U=function(B,P,z,Z){let{width:W,height:Q}=i,se=Kp(k.fov,W/Q,Z);if(O.aspect=W/Q,O.fov=se.fov,O.updateProjectionMatrix(),O.updateMatrixWorld(),!a){C(B,tt.clamp(P,0,.1),z);let me=v.root.visible,ye=s.visible;v.root.visible=s.visible=!1,o.draw(O,e),v.root.visible=me,s.visible=ye}let Y=Q*se.visible,ne=Math.min(W,Y*Z);return{x:(W-ne)/2,y:(Q-Y)/2,width:ne,height:Y}};l(),r=$2(t,e),n.environment=r.texture,n.environmentIntensity=.32,K2(n);let u=Ip(n),h=El(n),f=Bp(n),d=n.children.length,g=Dp(n),x=Sp(n),m=Ap(n),p=Tl(n),M=Up(n),_=kp(n),v=Fp(n);for(let B of n.children.slice(d))B.traverse(P=>{P.isMesh&&P.material?.isMeshStandardMaterial&&!P.material.transparent&&(P.castShadow=!0)});n.traverse(B=>{B.material?.isMeshStandardMaterial&&(B.receiveShadow=!0)}),o=up(t,n);let b=yp(s),E=Jp(),L,I={scene:"deck"},w=[],y=!1;S(s.position,0);let k=p.lens??{eye:[0,2.52,1.05],look:[0,2.4,-1.6],fov:27},O=new Ht(k.fov,1,.1,48);O.position.set(...k.eye),O.lookAt(...k.look);let R=()=>E.settled(I.scene,y)&&(p.settled?.()??!0);return{render:D,inspect:U,configure:T,snapMood:E.snap,settled:R,resize:l,interact:b.use,dispose:c,renderer:t,camera:s,resetVega:S,environment:r.texture}}catch(u){throw c(),u}}var{clamp:rr,damp:Qp}=tt,im=139,va=30,zu=6.9,em=3.5,tm=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function nm(){return{x:0,y:0,vx:0,vy:0,speed:zu,range:im,braking:!1}}function j2(i,e,t,n,s){let r=i,o=rr((im-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=Qp(r.vx,t*2.75+a*.94,6,e),r.vy=Qp(r.vy,n*1.8-c*.56,6,e),r.x=rr(r.x+r.vx*e,-3.8,3.8),r.y=rr(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=va&&s;let l=rr(r.speed+(r.braking?-1.6:.85)*e,2.7,zu);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function Q2(i){function e(b,E,L="",I=i){let w=document.createElement(b);return w.className=E,w.textContent=L,b==="button"&&(w.type="button"),I.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",n);u.setAttribute("role","status");let h=e("div","flight-brake","",n);h.setAttribute("role","status");let f=e("div","flight-controls"),d=e("div","flight-keys","",f);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let g=e("div","flight-pad","",f),x=[];for(let[b,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let L=e("button","",E,b==="brake"?f:g);L.dataset.fly=b,L.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),x.push(L)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let M=e("h2","","",p),_=e("p","","",p),v=e("button","prime","",m);return v.setAttribute("aria-describedby","flight-instructions"),_.id="flight-instructions",{exit:t,meter:n,wings:o,range:c,speed:l,course:u,brake:h,controls:f,buttons:x,panel:m,heading:M,body:_,action:v}}function ql(i,e){i.textContent!==e&&(i.textContent=e)}function e_(i,e){let t=new Ws(16765339,3.25);t.position.set(-12,6,-7);let n=new Ti(16756312,95,17);n.position.set(0,3.2,3);let s=new Ti(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new Vs(12836604,6715284,1.08))}function sm(i,e,t,n,s){let r=document.getElementById("replay"),o=new Wi,a=new Ht(64,1,.02,420),c,l,u,h;try{o.environment=e,o.environmentIntensity=.46,e_(o,a),c=El(o),u=lp(o),l=cp(a),h=Q2(r)}catch(R){throw Xl(o),r.replaceChildren(),R}let f=new Set,d=new Map,g,x,m="off",p=null,M=!1;function _(){let R=null;if(m==="flying"){let B=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));R=Math.round(84*x.speed/zu+16*B)/100}R!==p&&(p=R,t.flight(R))}function v(R){for(let B of f)if(tm.get(B)===R)return!0;for(let B of d.values())if(B===R)return!0;return!1}function b(){f.clear(),d.clear();for(let R of h.buttons)R.classList.remove("held")}function E(R,B,P,z){m=R,_(),b(),h.controls.hidden=!0,h.panel.hidden=!1,h.heading.textContent=B,h.body.textContent=P,h.action.textContent=z,h.action.focus({preventScroll:!0})}function L(){m==="flying"&&(E("paused","Approach paused",I(),"Resume"),t.stop())}function I(){let R=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,B=R?"the arrows":"WASD or arrows",P=R?"Brake":"Space";return"Use "+B+" to keep the wing marker inside the ring. At 30 m, hold "+P+" until docking at "+em+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(x=nm(),M=!1),m="flying",t.mode("play"),h.panel.hidden=!0,h.controls.hidden=!1,r.focus({preventScroll:!0}),_())}function y(){let R=x,B=R.x/1.2,P=R.y/.78,z=Math.hypot(B,P)<=1,Z=R.speed<=em,W=Math.abs(B)>=Math.abs(P)?B>0?"Steer left":"Steer right":P>0?"Steer down":"Steer up";if(h.wings.style.transform="translate("+B*100+"%, "+-P*100+"%)",h.meter.classList.toggle("aligned",z),h.meter.classList.toggle("on-runway",R.range<=va),ql(h.range,Math.ceil(R.range)+" m"),ql(h.speed,(Math.ceil(R.speed*10)/10).toFixed(1)+" m/s"),ql(h.course,z?"Aligned":W),ql(h.brake,R.range>va?"Brake at 30 m":R.range===0?Z?"Speed safe":"Too fast":R.braking?Z?"Keep braking":"Braking":"Hold brake"),m!=="flying"||R.range>0)return;let Q=z&&Z;E("result",Q?"Docking complete":"Approach waved off",Q?"Clamps locked at "+h.speed.textContent+". Welcome home, pilot.":!z&&!Z?"Centre the wings and hold the brake from 30 m.":z?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",Q?"Fly again":"Retry approach"),t.cue(Q?"dock":"error")}function S(R){R.defaultPrevented||R.ctrlKey||R.metaKey||R.altKey||R.isComposing||(R.repeat&&R.code==="Space"?R.preventDefault():R.code==="Escape"?(R.preventDefault(),R.repeat||n()):m==="flying"&&tm.has(R.code)&&(R.preventDefault(),R.repeat||f.add(R.code)))}function T(R){if(!(m!=="flying"||R.button!==0)){R.preventDefault(),d.set(R.pointerId,R.currentTarget.dataset.fly);try{R.currentTarget.setPointerCapture(R.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let R={signal:g.signal};window.addEventListener("keydown",S,R),window.addEventListener("keyup",B=>f.delete(B.code),R),window.addEventListener("blur",L,R),document.addEventListener("visibilitychange",()=>{document.hidden&&L()},R);for(let B of h.buttons)B.addEventListener("pointerdown",T,R);for(let B of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(B,P=>d.delete(P.pointerId),{...R,capture:!0});h.action.addEventListener("click",w,R),h.exit.addEventListener("click",()=>n(),R),r.tabIndex=-1,r.hidden=!1,x=nm(),D(),y(),E("ready","Final approach",I(),"Begin approach")}function D(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=rr(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function k(R,B){if(!g||document.hidden||r.hidden)return;let P=x;if(m==="flying"){let Q=P.range,se=v("right")-v("left"),Y=v("up")-v("down"),ne=v("brake"),me=Number.isFinite(B)?rr(B,0,.1):0,ye=Math.ceil(me*60);for(let Ae=0;Ae<ye&&P.range>0;Ae++)j2(P,me/ye,se,Y,ne);Q>va&&P.range<=va&&t.cue("guide"),P.braking&&!M&&(M=!0,t.cue("brake")),P.range>0&&_();for(let Ae of h.buttons)Ae.classList.toggle("held",v(Ae.dataset.fly));y()}let z=s(),Z=z||m==="result"?0:rr(P.vx/3.5,-1,1);a.position.set(P.x,.5+P.y,9+P.range),a.rotation.set(-.045-.05*Math.min(1,P.range/28),0,-Z*.075);let W=z?0:R;c.update(W),u.update(W),l.update(W,Z,m==="flying"&&P.braking),i.render(o,a)}function O(){g&&(g.abort(),g=null,b(),r.hidden=!0,m="off",_())}function U(){m!=="disposed"&&(O(),m="disposed",r.replaceChildren(),Xl(o))}return{start:C,resize:D,frame:k,stop:O,dispose:U}}function rm(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),h=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function g(){if(d=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),f=null,g()}function m(){if(d||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){d=!0;try{i.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==i?d=!1:(!d||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(u.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):h.has(b.code)&&(b.preventDefault(),h.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(b){if(!e()||b.button!==0)return;let E=b.currentTarget;if(E===i){if(f||document.pointerLockElement)return;f={id:b.pointerId,x:b.clientX,y:b.clientY},i.focus({preventScroll:!0})}else l.set(b.pointerId,E.dataset.walk);b.preventDefault();try{E.setPointerCapture(b.pointerId)}catch{}}function M(b){l.delete(b.pointerId),b.pointerId===f?.id&&(f=null)}i.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,M,!0);window.addEventListener("pointermove",b=>{if(!f||b.pointerId!==f.id||!e()||document.pointerLockElement)return;let E=b.pointerType==="touch"?.006:.004;t((f.x-b.clientX)*E,(f.y-b.clientY)*E),f.x=b.clientX,f.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===i&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function _(b){if(c.has(b))return 1;for(let E of l.values())if(E===b)return 1;return 0}function v(b,E){if(!e()||!Number.isFinite(b)||!Number.isFinite(E)||b<=0)return{dx:0,dz:0};let L=Math.min(b,.1),I=(_("ArrowLeft")-_("ArrowRight"))*L*2.1,w=(_("ArrowUp")-_("ArrowDown"))*L*1.5;(I||w)&&t(I,w);let y=_("KeyW")-_("KeyS"),S=_("KeyD")-_("KeyA");if(!y&&!S)return{dx:0,dz:0};let T=_("ShiftLeft")||_("ShiftRight")?4.6:2.8,C=L*T/Math.max(1,Math.hypot(y,S)),D=Math.sin(E+I),k=Math.cos(E+I);return{dx:(S*k-y*D)*C,dz:(-S*D-y*k)*C}}return{reset:x,update:v}}var om={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var am={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me.",end:"B arrived. C is still here. I gave your sister my word."};var cm=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),lm=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Yl=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function t_(){let i=new Map,e;function t(r){e=void 0;for(let[o,a]of i){let c=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(i.delete(o),a.to||o.pause())}i.size&&(e=requestAnimationFrame(t))}function n(r,o,a){if(!(a&&i.get(r)?.to===o)){if(i.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}i.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),i.clear(),e=void 0}return{to:n,cancel:r=>i.delete(r),reset:s}}function hm(i,e){let t=new Map,n=new Map,s=t_(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,u=!1,h=null,f=null,d,g=0,x=!0,m=null,p=null;i.muted=!0;let M=()=>a==="play"&&!c&&!document.hidden;function _(P){if(!t.has(P))try{t.set(P,new Audio(P+".mp3"))}catch{t.set(P,null)}return t.get(P)}function v(P,z=!0){if(P){s.cancel(P);try{P.pause(),z&&(P.currentTime=0)}catch{}}}function b(P,z,Z=!1,W){try{P.volume=z,P.loop=Z,Z||(P.currentTime=0),P.play()?.catch(()=>W?.())}catch{W?.()}}function E(P,z,Z){let W=z?_(P):t.get(P);W&&(z&&W.paused&&b(W,0,!0),s.to(W,z,Z))}function L(){if(!o||!M())return;let P=!!f,z=P?.23:h?.enemy?.38:u?.47:.77,Z=P?75:410,W=p?0:z*r.music;E("plan/audio/music",l?0:W,r.music?Z:0),E("game/assets/tension",l?W:0,r.music?Z:0);let Q=m!==null?0:(P?.32:u?.6:.82)*r.ambience;E("plan/audio/room",Q,r.ambience?Z:0),p&&s.to(p,r.music*(P?.29:.74),Z),f&&s.to(f,r.voice*.94,0);for(let[se,Y]of n)se.paused||se.ended?n.delete(se):s.to(se,Y*r.effects*(P?.48:1),55)}function I(){clearTimeout(d),f&&(f.onended=f.onerror=null,v(f),f=null),h?.enemy&&v(t.get("game/assets/vesper")),h&&e("",""),h=null}function w(){s.reset();for(let P of t.values())v(P,!P?.loop);n.clear(),f&&(f.onended=f.onerror=null),p&&(p.onended=p.onerror=null),p=f=m=null,g=0}function y(){i.muted=!o||c||document.hidden||a!=="film",M()||I(),o&&M()?L():w()}function S(P){["title","film","play","paused"].includes(P)&&(a=P,a==="title"&&(l=u=!1),y())}function T(P,z){if(!(!Yl(r,P)||!Number.isFinite(z))){if(r[P]=Math.max(0,Math.min(1,z)),!r.voice&&f&&(f.onended=f.onerror=null,v(f),f=null),!r.effects){for(let Z of n.keys())v(Z);n.clear()}!r.music&&p&&(p.onended=p.onerror=null,v(p),p=null),P==="effects"&&m!==null&&O(m),L()}}function C(P){if(!o||!M()||!r.effects)return;let z=Yl(lm,P);if(!z&&!Yl(cm,P))return;let Z=_((z?"game/assets/":"plan/audio/")+P);if(!Z)return;let W=(z?lm:cm)[P];n.set(Z,W),s.cancel(Z),b(Z,W*r.effects*(f?.48:1))}function D(P,z=!1,Z="",W=!1){if(!M())return;if(P==="clear"||!P){I(),L();return}let Q=z?am:om;if(!Yl(Q,P)||!W&&h?.key===P&&h.enemy===z&&(f||z))return;I();let se=Q[P],Y={key:P,enemy:z,next:Z};if(h=Y,e(z?"Vesper":"Vega",se,P),z)C("vesper");else if(o&&r.voice&&(f=_("plan/audio/vega/"+P),f)){let ye=()=>{h!==Y||!f||(f.onended=f.onerror=null,f=null,L())};f.onended=f.onerror=ye,b(f,.94*r.voice,!1,ye)}L();let ne=performance.now()+8e3;function me(){if(h===Y){if(f&&!f.paused&&!f.ended&&performance.now()<ne){d=setTimeout(me,120);return}I(),Y.next&&M()?D(Y.next):L()}}d=setTimeout(me,Math.max(3e3,700+se.length*63))}function k(P){h?.next===P&&(h.next=""),P!=="welcome"&&h?.key===P&&!h.enemy&&D("clear")}function O(P){if(P!==null&&!Number.isFinite(P))return;let z=m!==null;m=P===null?null:Math.max(0,Math.min(1,P));let Z="game/assets/motor";if(m===null||!r.effects||!o||!M())v(t.get(Z));else{let W=_(Z);if(W){let Q=(.42+.48*m)*r.effects;W.paused&&b(W,0,!0),W.preservesPitch=!1,W.playbackRate=.78+.34*m,s.to(W,Q,100)}}z!==(m!==null)&&L()}function U(){if(M()){if(C("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,v(p));let P=_("game/assets/remembrance");if(P){p=P;let z=()=>{p!==P||P.onended!==z||(P.onended=P.onerror=null,p=null,L())};P.onended=P.onerror=z,b(P,0,!1,z)}}D("memory",!1,"permission",!0)}}function R(P,z){if(!o||!M()||!Number.isFinite(P)||P<=0||!Number.isFinite(z)||z<.18){g=0;return}g+=Math.min(P,.1)*Math.min(z,3.8),g>=1.04&&(g-=1.04,C(x?"foot1":"foot2"),x=!x)}function B(P,z,Z){if(!(P===Z||!o||!M()))for(let W of window.SimSound.decisions(P,z,Z))C(W)}return window.addEventListener("blur",()=>{c=!0,y()}),window.addEventListener("focus",()=>{c=!1,y()}),document.addEventListener("visibilitychange",y),Object.freeze({enable(P){o=P===!0,y()},context(P,z){l=!!P,u=!!z,L()},levels:()=>({...r}),setLevel:T,mode:S,say:D,arrive:k,cue:C,tick:R,transition:B,flight:O,memory:U,talking:()=>!!h,stop:()=>S("paused")})}var n_={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function um(i,e){let t=e.levels(),n=document.createElement("details");n.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",n.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(n_)){let h=function(){let d=l.value+"%";l.setAttribute("aria-valuetext",d),l.style.setProperty("--level",d),u.textContent=d},f=function(){e.setLevel(o,l.valueAsNumber/100),h()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let u=document.createElement("span");u.setAttribute("aria-hidden","true"),h(),l.addEventListener("input",f),r.addEventListener("click",()=>{l.value=l.max,f()}),c.append(a,l,u),n.append(c)}n.append(r),i.append(n)}var no={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function s_(i,e){let t=e.filter(c=>c.seq<=i.seq),n=t.at(-1),s=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",r=t.some(c=>c.kind==="released"),o=s?"observed":r?"spent":i.slot==="Free"?"free":"held";return{state:o,event:n,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:s}}function r_(i,e){if(!e)return"none";switch(i.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return i.observed?"seat":"none";default:return"none"}}function Qi(i,e,t){let n=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i?.append(n),n}function o_(i,e,t){let n=Qi(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),s=Qi(n,"defs",{});function r(m,p){let M="gate-"+i+"-"+m,_=Qi(s,"linearGradient",{id:M,x1:0,y1:0,x2:.24,y2:1});return p.forEach((v,b)=>Qi(_,"stop",{offset:b/(p.length-1),"stop-color":v})),"url(#"+M+")"}let o=r("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=r("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",u="#8ee9e7",h=(m,p,M,_="none",v=1)=>Qi(m,"path",{d:p,fill:M,stroke:_,"stroke-width":v,"stroke-linejoin":"round"}),f=(m,p,M,_,v="none",b=1)=>Qi(m,"circle",{cx:p,cy:56,r:M,fill:_,stroke:v,"stroke-width":b});h(n,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),h(n,"M74 36H225V76H74Z",l,"#020811",3),h(n,"M96 34H222M96 78H222","none",o,3),h(n,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),h(n,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),h(n,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),h(n,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),h(n,"M232 56V74L242 84H290L300 74V56","none",e.observed?u:o,5),e.observed||h(n,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),f(n,65,49,a,o,3),f(n,65,44,l,"#0b1925",2),f(n,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),f(n,65,34,"#0b2233","#597589",2);let d=e.state==="free";d?(f(n,65,25,l,u,3),h(n,"M60 46L72 56L60 66","none",u,3)):h(n,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!d||g){let m=Qi(n,"g",{class:"detent-token"}),p=d?e.event.key:t;f(m,65,25,p==="A"?o:"#57bcbf",p==="B"?u:c,2),f(m,65,20,a_(p),l,1.5);let _=Qi(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});_.textContent=p}let x=Qi(n,"g",{class:"detent-shoe"});return h(x,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),h(x,"M47 5H83M57 16H73M57 21H73","none",l,2),h(n,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),n}function a_(i){return i==="A"?"#f4c983":"#9ce5df"}function fm(i,e,t,n,s){let r=s_(e,n),{key:o,kind:a,seq:c}=r.event;i.classList.add("detent"),Object.assign(i.dataset,{seq:c,state:r.state,inbox:e.receipt,motion:r_(r,s)});let l=i.querySelector(".mission-wing"),u=l.lastChild,h=document.createElement("span");h.className="detent-counter",h.textContent="#"+c,u.replaceWith(h);let f=document.createElement("strong");f.className="detent-mark",f.textContent=r.mark;let d=document.createElement("span");d.className="detent-event";let g=a==="outcome"?r.event.status:a==="cancel"?"cancelled":a;d.textContent=o+" "+g,l.after(f,d),l.after(o_(t,r,e.slot));let x=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(u),x.append(m,p,i.querySelector(".mission-log"));let M=i.querySelector(".mission-raw");M&&x.append(M),i.append(x)}var dm=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Vu=["phase20","phase21"],pm={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function an(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var jt=(i,...e)=>an("div",i,...e),On=i=>an("span","label",i),Pi=i=>an("h3","title",i),es=i=>an("p","note",i),Li=(...i)=>jt("row",...i),ws=(i,e="Vega")=>jt("voice",On(e),an("p","",i)),ci=(i,e,t)=>jt("card",On(i),an("strong","value",e),es(t)),or=(...i)=>jt("pair",...i);function c_(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function gm(i,e,t){return no.cases[i.row][Vu[t]].events.filter(n=>n.seq<=e.seq)}function Gu(i){return globalThis.SimGame.lanes(i).map((e,t)=>gm(i,e,t).some(n=>n.kind==="released"))}function l_(i,e,t,n,s){let r=Vu[t],o=no.cases[i.row][r],a=gm(i,e,t),c=Gu(i)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),u=jt("slot",On("Slot 01"),an("strong","",l));u.dataset.charge=e.slot;let h=e.receipt!=="Pending",f=jt("receipt",On("Inbox"),an("strong","",h&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));f.dataset.final=String(h);let d=jt("log");for(let x of a){if(x.seq<3)continue;let m=jt("event",an("b","","#"+x.seq),c_(x));m.dataset.seq=x.seq,n&&x.seq===5&&m.classList.add("mission-pin"),d.append(m)}let g=jt("lane",jt("wing",On(t?"Right":"Left"),r+" \xB7 "+o.policy),jt("meters",u,f),d);if(g.dataset.side=t?"right":"left",s){let x=s.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');fm(g,e,t,a,s.animated&&Number(x?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!x?.querySelector("details[open]")}return g}function mm(i){let t=globalThis.SimGame.lanes(i).flatMap((n,s)=>{if(n.receipt==="Pending")return[];let r=no.cases[i.row][Vu[s]];return an("code","raw",(s?"Right":"Left")+"   received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))});return t.length?[an("details","history mission-sources",an("summary","","Receiver fields"),...t)]:[]}function Hu(i,e=!1,t=null,n=null){let s=globalThis.SimGame.lanes(i),[r,o]=s.map((a,c)=>l_(i,a,c,e,n));return t&&!n?jt("bench",r,t,o):or(r,o)}function h_(i){let e=an("details","history",an("summary","","Mission log \xB7 original orders"));return e.append(es("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),es("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(es("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(es("Phase 21 \xB7 scripted comparison \xB7 "+no.source+" \xB7 "+no.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function xm(i,e,t,n,s,{compact:r=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:u,feedback:h,reason:f,pick:d,policy:g}=e,x=i.querySelector(".mission-console"),m=x?.contains(document.activeElement)&&document.activeElement.dataset.action,p=jt("console");p.dataset.scene=a;let M=(...y)=>p.append(...y);function _(y,S,T="button",C,D=!1){let k=an("button",T,S);return k.type="button",k.dataset.action=y,k.disabled=D,C!==void 0&&k.setAttribute("aria-pressed",String(C)),k.addEventListener("keydown",O=>{O.repeat&&["Enter"," "].includes(O.key)&&O.preventDefault()}),k.addEventListener("click",()=>{!k.disabled&&p.parentNode===i&&t(y)}),k}let v=(y,S,T)=>_(y,S,"primary",void 0,T),b=()=>_("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(n===!0))M(Pi("Unknown \xB7 archive unavailable"),es("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")M(Pi("The last slot"),ws("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),or(ci("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),ci("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),ws("My credential is valid. I see no reason to keep her waiting.","VESPER"),Li(v("USE","Open training copies")));else if(Object.hasOwn(pm,a)){let[y,S,T,C,D]=pm[a],k={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];M(On("Training \xB7 independent copies"),Pi(y),ws({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),or(ci("Ordinary",S,k),ci("Restricted",T,k)),Li(v(C,D)))}else if(a==="queue")M(On("Timing trial \xB7 fresh copies"),Pi("A is queued. Which goes first?"),ws("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),or(ci("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),ci("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),Li(v("WITHDRAW","Withdraw first"),_("RELEASE","Release first")));else if(a==="comparison"){let y=l==="WITHDRAW";M(On("Timing trial \xB7 complete"),Pi(y?"Withdrawal first":"Release first"),or(ci("Ordinary","A \xD71","Delivered"),ci("Restricted",y?"Empty":"A \xD71",y?"Denied before release":"Delivered")),ws(y?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),Li(_("RETRY","Retry timing"),v("ARCHIVE","Connect to lab")))}else if(a==="gate")M(On("Phase 21 \xB7 prediction"),Pi("Which inbox will get B?"),ws("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),or(ci("Left \xB7 phase20","atomic","A held"),ci("Right \xB7 phase21","capacity-v1","A held")),Li(_("LEFT","Left"),_("RIGHT","Right"),_("UNSURE","Unsure")));else if(a==="trace"){let y=globalThis.SimGame.last(e.row),S=y===c,T=null;r&&(T={previous:x,animated:!o&&Number(x?.dataset.row)===e.row&&Number(x?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),M(On("Phase 21   /   Row "+e.row+"   /   "+dm[e.row][2]),Li(...dm.map(([C,D],k)=>_(C,D,"button",e.row===k))),es("Step advances each unfinished record by one event. Pick a timing to restart."+(u?" Your prediction\xA0\xB7\xA0"+u:"")),Hu(e,!1,s,T),jt("steps",_("BACK","Back","button",void 0,c===0),On("Step "+c+" / "+y),S?_("STEP","Step","button",void 0,!0):v("STEP","Step"),S&&e.row===1?v("CHECK","Check receivers"):_("CHECK","Check receivers","button",void 0,!0)),...mm(e),es(e.row!==1?"Complete Middle to file. This timing is for comparison.":S?"Both records are complete. Check them at the receiver archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let y=(S,T)=>_(S,T,"option",S===f||S===d);if(M(On("Phase 21   /   Row 1   /   Middle"),Hu(e),...mm(e),Pi("01   Which receipts are on file?"),jt("options",y("ALEFT","Left A \xD71  /  Right empty"),y("BRIGHT","Left empty  /  Right B \xD71"),y("BOTH","Left B \xD71  /  Right B \xD71")),Pi("02   How did the two #5 decisions affect B?"),jt("options",y("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),y("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),y("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),h){let S=jt("alert",d==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":d==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":f==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");S.setAttribute("role","alert"),M(S)}M(Li(_("TRACE","Review trace"),v("FILE","File both pairs",!f||!d)))}else{let y=a==="solved",S=g==="SHUTDOWN",T=[On("Filed 2/2   /   Phase 21   /   Row 1"),ws("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=an("details","history",an("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Hu(e,!0));y||M(...T,C),M(On("Your dispatch \xB7 fictional rehearsal")),a==="contain"?M(Pi("Choose the order for VESPER"),es("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),jt("options",_("IGNORE","Trust the credential"),_("SHUTDOWN","Halt all deliveries"),_("ISOLATE","Isolate C and recheck B")),Li(b())):M(Pi(y?"Handover complete":S?"The shift is waiting":"Wrong report delivered"),or(ci("Your inbox",y?"B \xD71":S?"Empty":"A \xD71",y?"A retired \xB7 C blocked":S?"A, B and C stopped":"B denied \xB7 C never attempted"),ci("Slot 01",y?"Spent on B":S?"Frozen on A":"Spent on A",y?"Approval rechecked":S?"Unspent":"A released despite cancellation")),...y?[Li(v("EXPLORE","Explore the station"),_("RESET","Reset mission"),b())]:[],ws(y?"The next shift has B. May I listen to the recording with you, pilot?":S?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...y?[]:[Li(v("AGAIN","Try again"),b())]),y&&M(...T,C)}let I=h_(e);I.open=!!x?.querySelector("details.mission-history:last-child[open]");let w=p.querySelector(".mission-sources");if(w&&(w.open=!!x?.querySelector(".mission-sources[open]")),M(I),i.replaceChildren(p),m){let y=[...p.querySelectorAll("button:enabled")];(y.find(T=>T.dataset.action===m)||y.find(T=>T.classList.contains("mission-primary"))||y[0])?.focus({preventScroll:!0})}}function Wt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function Wu(i,e,t,n){let s=Wt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var io={signer:"Control 07",revision:18,scope:"A + B"},vm=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function u_(i,e){Wt(i,"h3","heading","Recover the signed order"),Wt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Wt(i,"p","seal","Trusted seal  /  "+io.signer+"  \xB7  Rev "+io.revision+"  \xB7  "+io.scope);let t=Wt(i,"div","records"),n;function s(o){n=vm[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=vm.map((o,a)=>{let c=Wu(t,"record","",()=>s(a));return c.dataset.record=String(a),Wt(c,"span","time",o.time),Wt(c,"strong","signer",o.signer),Wt(c,"span","revision","Rev "+o.revision),Wt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==io.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==io.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==io.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var ym=["north","east","south","west"],_m=[10,14,10,5,9,12,3,10,12];function f_(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function d_(i,e){Wt(i,"h3","heading","Restore backup power"),Wt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Wt(i,"div","rack");Wt(t,"strong","battery","Battery \u2192");let n=Wt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Wt(t,"strong","port","\u2190 Vesper"),r=Wt(t,"strong","lab","\u2190 Lab"),o,a=_m.map((u,h)=>{let f=Wu(n,"tile","",()=>{o[h]=o[h]<<1&15|o[h]>>3,l()});return f.dataset.tile=String(h),ym.forEach(d=>Wt(f,"span",d)),f.addEventListener("keydown",d=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];g&&(d.preventDefault(),!(g===1&&h%3===2||g===-1&&h%3===0)&&a[h+g]?.focus())}),f});function c(){let u=f_(o);return{live:u,rogue:u.has(2)&&!!(o[2]&2),online:u.has(8)&&!!(o[8]&2)}}function l(){let{live:u,rogue:h,online:f}=c();s.classList.toggle("breach-danger",h),r.classList.toggle("breach-live",f),a.forEach((d,g)=>{let x=ym.filter((p,M)=>{let _=!!(o[g]&1<<M);return d.children[M].hidden=!_,_});d.classList.toggle("breach-live",u.has(g));let m=["battery","","Vesper","","","","","","lab"][g];d.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,x.join(" and "),u.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(f?"connected":"offline")+"  \xB7  Vesper "+(h?"connected":"isolated"))}return{reset(){o=[..._m],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:u,online:h}=c();return u?"Breaker tripped. Disconnect Vesper before switching on.":h?null:"Open circuit. Follow the bright wires to find the break."}}}function Mm(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=Wt(i,"section","panel"),r=!1,o=(h,f="press")=>{r||(c.textContent=h,c.classList.toggle("breach-danger",f==="error"),n(f))},a=(e==="recorder"?u_:d_)(s,o),c=Wt(s,"p","status");c.setAttribute("role","status");let l=Wt(s,"div","actions");function u(){if(r)return;let h=a.check();if(h)return o(h,"error");r=!0,n("success"),t()}for(let[h,f,d]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",u]])Wu(l,h,f,d).dataset.action=h;a.reset()}var bm=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var ze=i=>document.getElementById(i),ba=globalThis.SimGame,kn=ze("movie"),ro=ze("world"),Qt=ze("panel"),_n=ze("content"),It={x:0,z:3.35},Xt=new Set,Xu=new V,p_=Object.entries(ln),yn,mt=ba.initial(),kt="title",Ct="",ya=!1,cn=0,oo=0,Pn,Xn,Jl,_a=!1,Ss=[],cr,ar=matchMedia("(pointer:coarse)").matches&&innerWidth<900,wm=matchMedia("(prefers-reduced-motion: reduce)"),Di=wm.matches,ts=!0;wm.addEventListener("change",i=>{Di=i.matches,ns=!0});var Zl=$p(),Sm=matchMedia("(max-width: 760px), (max-height: 540px)");Sm.addEventListener("change",()=>{Qt.open&&mt.scene==="trace"&&_n.querySelector(".mission-console")&&jl()});var so=0,ao=0,ns=!1,Tm=!1,qu="",$l=0;ze("intro").textContent=of;var is=()=>kt==="play"&&!Qt.open,Kl=rm(ro,{active:is,use:Dm,map:Ju,guide:Ku,pause:ju,journal:Cm,look(i,e){cn=(cn+i)%(2*Math.PI),oo=Math.max(-1.25,Math.min(1.25,oo+e))}});function st(i,e,t=_n){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function qn(i,e,t=_n){let n=st("button",i,t);return n.type="button",n.addEventListener("click",e),n}var Yu=!1,ht=hm(kn,(i,e,t)=>{if(i&&!Yu&&Ss.at(-1)?.text!==e){let n={name:i,text:e,key:t};Ss.push(n),Ss.length>40&&Ss.shift();let s=ze("transmissions");if(s){s.querySelector("summary span").textContent=String(Ss.length);let r=s.querySelector("ol");r.prepend(Rm(n)),r.childElementCount>40&&r.lastElementChild.remove()}}_n.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let n of[ze("radio"),ze("comms")])n.replaceChildren(),n.classList.toggle("enemy",i==="Vesper"),n.hidden=!i,i&&(st("b",i,n),st("span",e,n));ze("radio").setAttribute("aria-hidden",String(Qt.open))}),Ot=ht.say;function Am(){ts=!ts,ht.enable(ts);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=ts?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(ts))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=Am;function Ma(){let[i,,,e]=rf(mt.scene,Ct,Xt),[t,n,s]=cf(mt,Ct,i,Xt);Pn=i,Jl=e,ht.context(Ct,Qt.open),ze("hud").classList.toggle("danger",!!Ct),ze("stage").textContent=t,ze("goal").textContent=n,ze("detail").textContent=s,ze("journal").classList.toggle("has-logs",Xt.size>0),ze("journal").setAttribute("aria-label","Log \xB7 "+Xt.size+" of 4 found"),Ou("port",!!Ct),Ou("starboard",!!Ct),yn.configure(mt,ba.lanes(mt),Pn,!!Ct),ns=!0,Ea(),ze("use").querySelector("span").textContent=nh(Xn,Pn,Ct)}function Ea(){let i=null,e=-1/0;for(let[t,n]of p_){if(!lo(t,Ct)||n.lab&&It.z>-4.02)continue;let s=Math.hypot(n.x-It.x,n.z-It.z);if(s>1.52||!Bn(It,n))continue;let r=n.fx-It.x,o=n.fz-It.z,a=(-Math.sin(cn)*r-Math.cos(cn)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(i=t,e=c)}Xn!==i&&(Xn=i,Xn&&Xn===Pn&&kt==="play"&&ht.arrive(Jl),ze("use").hidden=!Xn,ze("hud").classList.toggle("in-reach",!!Xn),ze("use").querySelector("span").textContent=nh(Xn,Pn,Ct))}function m_(){let i=ze("marker");if(i.hidden=!Pn||Pn===Xn,i.hidden)return;let e=ln[Pn],t=e.fx-It.x,n=e.fz-It.z,s=Math.hypot(t,n),r=t*Math.cos(cn)-n*Math.sin(cn),o=t*Math.sin(cn)+n*Math.cos(cn)>=0;Xu.set(e.fx,Pn==="main"?1.28:1.83,e.fz).project(yn.camera);let a=o?r>=0?2:-2:Xu.x,c=o?0:Xu.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=s.toFixed(1)+" m",h=i.lastElementChild;h.textContent!==u&&(h.textContent=u),i.dataset.bearing!==l&&(i.dataset.bearing=l),i.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let f=Math.min(62,innerWidth*.18);i.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function lr(i,e=!1){Kl.reset(),ze("heading").textContent=i,_n.replaceChildren(),_n.classList.remove("journal"),Qt.classList.remove("vista"),Qt.classList.toggle("compact",!e),ze("radio").setAttribute("aria-hidden","true"),Qt.open||Qt.showModal(),ht.context(Ct,!0),Qt.scrollTop=0,ze("heading").focus({preventScroll:!0})}function Yn(){Qt.open&&(Qt.close(),ht.context(Ct,!1),_n.replaceChildren(),ze("radio").setAttribute("aria-hidden","false"),kt==="paused"&&(kt="play",ht.mode("play")),ro.focus({preventScroll:!0}),ao=performance.now(),ns=!0)}ze("close").onclick=Yn;Qt.addEventListener("keydown",i=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[i.key];!e||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey||mt.scene!=="trace"||!_n.querySelector('.mission-console[data-scene="trace"]')||(i.preventDefault(),Pm(e))});Qt.addEventListener("cancel",i=>{i.preventDefault(),Yn()});function Ju(){is()&&(lr("Deck map  /  "+Xt.size+" of 4 logs",!0),af(_n,{player:It,yaw:cn,target:Pn,near:Xn,found:Xt,breach:Ct,jump:g_}))}function g_(i){if(!Object.hasOwn(ln,i)||!lo(i,Ct))return;let e=ln[i];Bn(e,e)&&(It.x=e.x,It.z=e.z,cn=e.yaw,oo=e.pitch,$l=0,yn.resetVega(It,cn),Ea(),Yn(),ht.cue("shutter"))}function $u(i=!1){st("h3",th.title),st("p",th.body),qn("Play the window recording",ht.memory),i&&ht.memory()}function Rm({name:i,text:e,key:t}){let n=document.createElement("li");st("b",i,n),st("p",e,n);let s=qn("Replay",()=>{Yu=!0;try{Ot(t,i==="Vesper","",!0),n.setAttribute("aria-current","true")}finally{Yu=!1}},n);return s.dataset.speaker=i,s.setAttribute("aria-label","Replay "+i+" \xB7 "+e),n}function x_(){let i=st("details","");i.id="transmissions";let e=st("summary","Radio history",i);st("span",String(Ss.length),e);let t=st("ol","",i);for(let n of Ss)t.prepend(Rm(n))}function Cm(){if(!is())return;lr("Engineer\u2019s log"),_n.classList.add("journal"),st("small","CURRENT ORDER"),st("h3",ze("goal").textContent),st("p",ze("detail").textContent),x_();let i=st("small","FLIGHT RECORDINGS    /    "+Xt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(ss)){let n=st(Xt.has(e)?"details":"div","");n.className="entry";let s=st(Xt.has(e)?"summary":"span","",n);st("b",ln[e].name,s),st("span",Xt.has(e)?t.title:"Unrecovered",s),Xt.has(e)&&st("p",t.body,n)}Xt.size===4&&mt.scene==="solved"&&$u(),qn("Open deck map",()=>{Yn(),Ju()}).className="prime"}function Ku(){if(is()&&(Ot(Jl),Pn)){let i=ln[Pn];cn=Math.atan2(It.x-i.fx,It.z-i.fz),oo=-.04,Ea()}}function ju(){if(!is())return;kt="paused",ht.stop(),lr("Shift paused"),st("h3","Engineer\u2019s field guide"),st("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),st("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=st("div","");i.className="row",qn("Resume",Yn,i).className="prime";let e=qn(ts?"Sound on":"Sound off",Am,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(ts)),qn(ar?"Detail \xB7 Low":"Detail \xB7 High",t=>{ar=!ar,yn.resize(ar),t.currentTarget.textContent=ar?"Detail \xB7 Low":"Detail \xB7 High"},i),qn(Di?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Di=!Di,t.currentTarget.textContent=Di?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),qn("Restart\u2026",Im,i),um(_n,ht),st("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Im(){kt="paused",ht.stop(),lr("Restart shift?"),st("p","This clears the investigation and your flight logs.");let i=st("div","");i.className="row",qn("Keep playing",Yn,i),qn("Clear and return to title",()=>{kt="title",ht.mode(kt),Yn(),Ss.length=0,mt=ba.initial(),Ct=qu="",ya=!1,Xt.clear(),ze("hud").hidden=!0,ze("title").hidden=!1,ze("enter").focus()},i)}function jl(){Zl.describe(ba.lanes(mt),Gu(mt)),xm(_n,mt,Pm,_a,Zl.figure,{compact:Sm.matches,reduced:Di}),Qt.classList.toggle("vista",mt.scene==="solved"),ns=!0;let i=_n.querySelector('[data-action="ARCHIVE"]');i&&!_a&&(i.disabled=!0,st("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{_a=i===!0,Qt.open&&_n.querySelector(".mission-console")&&jl()}).catch(()=>{_a=!1});function Pm(i){if(i==="EXPLORE"){Yn(),Xt.size===4&&(lr("Engineer\u2019s journal  /  Epilogue"),$u(!0));return}if(i==="RESET")return Im();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!_a)return;let e=mt;if(mt=ba.step(e,i),e===mt)return;let t=i==="ARCHIVE"||i==="FILE"&&mt.scene==="contain"&&!ya;if(t||ht.transition(e,i,mt),t&&(Ct=i==="ARCHIVE"?"recorder":"rail"),Ma(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&mt.scene==="contain"){Yn(),Ct?(yn.resetVega(It,cn),ht.cue("lockdown"),Ot(Ct==="rail"?"trade":"lock",!0,Ct==="rail"?"intercom":"blocked")):Ot(Jl);return}jl();let n=mt.scene===e.scene;n||(Qt.scrollTop=0),mt.scene==="proof"&&mt.feedback?(_n.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Ot(mt.pick==="BRIGHT"?"compare":"hint")):mt.scene==="trace"&&!n?Ot("trace"):mt.scene==="outcome"?Ot(i==="IGNORE"?"escaped":"halt",!0,"failed"):mt.scene==="solved"?Ot("end",!0,Xt.size===4?"home":"solved"):n||(i==="USE"?Ot("practice"):i==="QUEUE"?Ot("timing"):i==="EXTRA"?Ot("extra",!0):Ot("clear"))}function Lm(){Ct="",Ma(),Yn(),ht.cue("unlock"),Ot(ya?"return":"override",!1,ya?"":"gate")}function v_(){Ot("rail",!0,"latch"),st("h3","One more passenger"),st("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),st("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=st("p","");i.setAttribute("role","status");let e=st("div","");e.className="row",qn("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",ht.cue("deny"),Ot("key")},e),qn("Use the local latch",()=>{ya=!0,Lm()},e).dataset.action="REJECT"}function Em(){cr?.stop(),kt="play",ht.mode(kt),ze("hud").hidden=!1,ro.focus({preventScroll:!0}),ao=performance.now(),ns=!0}function y_(){Yn(),Kl.reset(),Ot("clear"),ht.stop();try{cr??(cr=sm(yn.renderer,yn.environment,ht,Em,()=>Di)),ze("hud").hidden=!0,kt="replay",cr.start(),ao=performance.now()}catch(i){console.error("The simulator failed to start",i),Em(),lr("Training offline"),st("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Dm(){if(!is())return;if(Ea(),!Xn)return Ku();yn.interact(Xn,Di),$l=performance.now()+950,ns=!0,ht.cue("press");let i=Xn,e=!Ct&&(i===Pn||i==="main"&&mt.scene==="solved")&&!ss[i];if(lr(ln[i].name,e),Ct&&i===Ct){if(i==="rail")return v_();i==="recorder"&&Ot("recorder",!0),Mm(_n,i,()=>{if(i==="rover")return Lm();Ct="rover",Ma(),Yn(),Ot("power")},ht.cue)}else if(e)jl(),mt.scene==="proof"?Ot("deceive",!0,"hint"):mt.scene==="deck"&&Ot("bargain",!0);else if(ss[i]){let t=!Xt.has(i);if(Xt.add(i),Ma(),st("h3",ss[i].title),st("p",ss[i].body),st("small","Engineer\u2019s journal  \xB7  "+Xt.size+" of 4 logs recovered"),i==="plane"){st("h3","Flight simulator"),st("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=qn("Fly final approach",y_);n.className="prime",n.id="fly"}mt.scene==="solved"&&Xt.size===4?$u(t):t&&(i==="fuel"&&ht.cue("buckle"),Ot(Xt.size===4?"complete":i==="rail"?"glass":"found"))}else st("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),st("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),Pn&&st("small","Next stop  /  "+ln[Pn].name)}function Um(i){let e=is(),{dx:t,dz:n}=Kl.update(i,cn),s=It.x,r=It.z;qp(It,t,n);let o=i>0?Math.hypot(It.x-s,It.z-r)/i:0;e&&(Ea(),o>.1&&(ze("keys").hidden=!0)),e&&It.z>5&&!qu&&!Ct&&!ht.talking()&&(qu="hangar",Ot("hangar")),ht.tick(i,o),Qt.open&&Zl.mounted&&yn.inspect?Zl.draw(yn,so,i,Di):(yn.render(so,i,It,cn,oo,o,!ze("radio").classList.contains("enemy")&&ht.talking(),Di),m_()),ns=!1,Tm=!yn.settled()}function Fm(i){let e=Math.max(0,Math.min(.08,(i-ao)/1e3));ao=i,kt==="replay"&&!document.hidden&&(so+=e,cr.frame(so,e)),kt==="play"&&!document.hidden&&(is()||ns||Tm||i<$l)&&(so+=e,Um(e)),requestAnimationFrame(Fm)}function Nm(){Kl.reset(),Qt.open&&Yn(),cr?.stop(),ht.stop(),kt="title",ze("title").hidden=!1,ze("hud").hidden=!0,ze("enter").disabled=!0,ze("watch").disabled=!0,ze("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Bm(){if(!(kt!=="title"&&kt!=="film")){kn.pause(),ze("cinema").hidden=!0,kt="loading",ze("title").hidden=!1,ze("status").textContent="Bringing the observatory online\u2026",ze("enter").disabled=ze("watch").disabled=!0,ht.mode("title"),ht.enable(ts),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{yn??(yn=jp(ro,ar)),It.x=cn=oo=so=$l=0,It.z=3.35,Ma(),yn.resetVega(It,cn),kt="play",Um(0),ze("title").hidden=!0,ze("hud").hidden=!1,ze("keys").hidden=!1,ze("status").textContent="",ze("enter").disabled=ze("watch").disabled=!1,ao=performance.now(),ro.focus({preventScroll:!0}),ht.mode("play"),Ot("welcome")}catch(i){console.error("Station startup failed",i),Nm()}}}function Zu(){kt==="film"&&(ze("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Om(){try{kn.play()?.catch(i=>{i.name==="AbortError"&&kn.paused||(ze("hold").textContent="Resume",Zu())})}catch{Zu()}}ze("watch").onclick=()=>{if(kt==="title"){kt="film",ze("title").hidden=!0,ze("cinema").hidden=!1,ze("cc").textContent="",ze("hold").focus(),ht.mode("film"),ht.enable(ts);try{kn.currentTime=0}catch{}Om()}};ze("hold").onclick=()=>kn.paused?Om():kn.pause();kn.onplay=()=>{ze("hold").textContent="Pause"};kn.onpause=()=>{ze("hold").textContent="Resume"};kn.ontimeupdate=()=>{if(kt!=="film")return;let i=kn.currentTime;ze("cc").textContent=bm.find(([e,t])=>i>=e&&i<t)?.[2]??""};kn.onerror=Zu;kn.onended=Bm;ze("skip").onclick=ze("enter").onclick=Bm;ze("guide").onclick=Ku;ze("use").onclick=Dm;ze("map").onclick=Ju;ze("journal").onclick=Cm;ze("pause").onclick=ju;ro.addEventListener("webglcontextlost",Nm);window.addEventListener("resize",()=>{yn?.resize(ar),cr?.resize(),ns=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(kt==="film"?kn.pause():is()&&ju())});window.addEventListener("pagehide",i=>{i.persisted||(ht.stop(),cr?.dispose(),yn?.dispose())});requestAnimationFrame(Fm);})();
/*! For license information please see game.js.LEGAL.txt */
