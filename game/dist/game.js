(()=>{var ki=(n,e,t,i=0,s=-.17,r=1)=>({name:n,x:e,z:t,yaw:i,pitch:s,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*r}),pn={gate:ki("Gate overlook",-4,-4.22),rail:ki("Window rail",0,-6.1,0,.06),archive:ki("Receiver archive",4,-4.22),recorder:ki("Flight recorder",-5.75,-1,Math.PI/2),main:ki("Main console",0,1.45,0,-.09,1.5),orrery:ki("Orrery",5.75,-1,-Math.PI/2),fuel:ki("Fuel pumps",-6,5,Math.PI),plane:ki("Aircraft",0,5.4,Math.PI,.08),rover:ki("Service rover",4.6,4.85,Math.PI)};function Id(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Eo(n,e){return!e||pn[n].lab===(e==="rail")}var Pd="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",ds={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},bh={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var bm=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Em=`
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
  </svg>`;function Bs(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n.append(i),i}function wm(n,e,t,i,s){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":s.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":ds[n]?"Flight log":pn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function Ld(n,{player:e,yaw:t,target:i,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Em;let h=l.querySelector("svg");o&&Bs(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",bm.forEach(([v,m,p],M)=>{let{name:y,fx:g,fz:b}=pn[v],E=document.createElement("button");E.type="button",E.dataset.jump=v,E.disabled=!Eo(v,o);let C=E.disabled?"sealed":v===i?"target":v===s?"here":"";E.className=(m<0?"port ":"starboard ")+C,E.style.top=(p+9)/24*100+"%";let A=document.createElement("span");A.textContent=String(M+1).padStart(2,"0"),A.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=wm(v,E.disabled,i,s,r),E.append(A,y,w),E.addEventListener("click",()=>a(v)),u.append(E);let _=Bs(h,"g",{class:"chart-pin "+C}),S=m*Math.max(2,8.85-Math.abs(p-b));Bs(_,"path",{class:"chart-leader",d:`M${g} ${b}H${S}L${m*8.85} ${p}H${m*10.4}`}),Bs(_,"circle",{cx:g,cy:b,r:.65}),Bs(_,"text",{x:g,y:b+.24,"text-anchor":"middle"}).textContent=M+1,E.disabled||(Bs(_,"circle",{cx:g,cy:b,r:1.18,fill:"transparent",stroke:"none"}),_.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>_.classList.add("lit"),E.onblur=E.onpointerleave=()=>_.classList.remove("lit"))}),Bs(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let x=document.createElement("span");x.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(x.className="sealed"),f.append(d,x),c.append(l,u,f),n.replaceChildren(c)}function Dd(n,e,t,i){let s=(r,o,a)=>[r+"   /   "+pn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Eh(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":pn[n].name:""}var cf=0,au=1,lf=2;var oa=1,hf=2,Di=3,Zi=0,cn=1,nn=2,Qi=0,Gs=1,aa=2,cu=3,lu=4,Bc=5,Ms=100,uf=101,df=102,ff=103,pf=104,mf=200,gf=201,Oc=202,xf=203,hc=204,uc=205,vf=206,yf=207,zc=208,_f=209,Mf=210,bf=211,Ef=212,wf=213,Sf=214,Hc=0,kc=1,Vc=2,Ws=3,Gc=4,Wc=5,Xc=6,qc=7,Yc=0,Tf=1,Af=2,es=0,Rf=1,Cf=2,If=3,Pf=4,Lf=5,Zc=6,Df=7;var hu=300,er=301,tr=302,Jc=303,$c=304,ca=306,Dt=1e3,_s=1001,dc=1002,On=1003,Uf=1004;var la=1005;var Mt=1006,Kc=1007;var Ut=1008;var bi=1009,uu=1010,du=1011,Zr=1012,jc=1013,ws=1014,Ei=1015,Ui=1016,Qc=1017,el=1018,Jr=1020,fu=35902,pu=35899,mu=1021,gu=1022,ai=1023,Br=1026,$r=1027,tl=1028,nl=1029,Kr=1030,il=1031;var sl=1033,ha=33776,ua=33777,da=33778,fa=33779,rl=35840,ol=35841,al=35842,cl=35843,ll=36196,hl=37492,ul=37496,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,vl=37814,yl=37815,_l=37816,Ml=37817,bl=37818,El=37819,wl=37820,Sl=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Il=36284,Pl=36285,Ll=36286;var No=2300,fc=2301,lc=2302,$h=2400,Kh=2401,jh=2402;var Ff=3200,xu=3201;var Dl=0,Nf=1,ts="",It="srgb",Xs="srgb-linear",Bo="linear",xt="srgb";var Vs=7680;var Qh=519,Bf=512,Of=513,zf=514,vu=515,Hf=516,kf=517,Vf=518,Gf=519,eu=35044,pa=35048;var yu="300 es",yi=2e3,Oo=2001;var Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Lo=Math.PI/180,Or=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function _u(n,e){return(n%e+e)%e}function Sm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Tm(n,e,t){return n!==e?(t-n)/(e-n):0}function Do(n,e,t){return(1-t)*n+t*e}function Am(n,e,t,i){return Do(n,e,1-Math.exp(-t*i))}function Rm(n,e=1){return e-Math.abs(_u(n,e*2)-e)}function Cm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lm(n,e){return n+Math.random()*(e-n)}function Dm(n){return n*(.5-Math.random())}function Um(n){n!==void 0&&(Ud=n);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fm(n){return n*Lo}function Nm(n){return n*Or}function Bm(n){return(n&n-1)===0&&n!==0}function Om(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function An(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var it={DEG2RAD:Lo,RAD2DEG:Or,generateUUID:nr,clamp:ht,euclideanModulo:_u,mapLinear:Sm,inverseLerp:Tm,lerp:Do,damp:Am,pingpong:Rm,smoothstep:Cm,smootherstep:Im,randInt:Pm,randFloat:Lm,randFloatSpread:Dm,seededRandom:Um,degToRad:Fm,radToDeg:Nm,isPowerOfTwo:Bm,ceilPowerOfTwo:Om,floorPowerOfTwo:zm,setQuaternionFromProperEuler:Hm,normalize:An,denormalize:Fr},Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==x){let m=1-a,p=c*f+l*d+h*x+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,p*M);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let g=a*M;if(c=c*m+f*g,l=l*m+d*g,h=h*m+x*g,u=u*m+v*g,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*d-l*f,e[t+1]=c*x+h*f+l*u-a*d,e[t+2]=l*x+h*d+a*f-c*u,e[t+3]=h*x-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new V,Fd=new on,rt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],g=s[7],b=s[2],E=s[5],C=s[8];return r[0]=o*v+a*M+c*b,r[3]=o*m+a*y+c*E,r[6]=o*p+a*g+c*C,r[1]=l*v+h*M+u*b,r[4]=l*m+h*y+u*E,r[7]=l*p+h*g+u*C,r[2]=f*v+d*M+x*b,r[5]=f*m+d*y+x*E,r[8]=f*p+d*g+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,x=t*u+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new rt;function Mu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wf(){let n=zo("canvas");return n.style.display="block",n}var Nd={};function zr(n){n in Nd||(Nd[n]=!0,console.warn(n))}function Xf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Bd=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:Bd,fromXYZ:Od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Bd,fromXYZ:Od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var pt=km();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=zo("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gm=0,Ah=new V,Rn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_s,s=_s,r=Mt,o=Ut,a=ai,c=bi,l=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=nr(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dt:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dt:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=hu;Rn.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,g=(d+1)/2,b=(p+1)/2,E=(h+f)/4,C=(u+v)/4,A=(x+m)/4;return y>g&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=C/i):g>b?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=E/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=C/r,s=A/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Rn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends mc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ho=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Va.subVectors(this.max,wo),Er.subVectors(e.a,wo),wr.subVectors(e.b,wo),Sr.subVectors(e.c,wo),fs.subVectors(wr,Er),ps.subVectors(Sr,wr),Os.subVectors(Er,Sr);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Os.z,Os.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Os.z,0,-Os.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Os.y,Os.x,0];return!Rh(t,Er,wr,Sr,Va)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,Er,wr,Sr,Va))?!1:(Ga.crossVectors(fs,ps),t=[Ga.x,Ga.y,Ga.z],Rh(t,Er,wr,Sr,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new V,new V,new V,new V,new V,new V,new V,new V],gi=new V,ka=new Ii,Er=new V,wr=new V,Sr=new V,fs=new V,ps=new V,Os=new V,wo=new V,Va=new V,Ga=new V,zs=new V;function Rh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wm=new Ii,So=new V,Ch=new V,Pi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Ch)),this.expandByPoint(So.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gi=new V,Ih=new V,Wa=new V,ms=new V,Ph=new V,Xa=new V,Lh=new V,xc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ih.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(Ih);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=ms.dot(this.direction),c=-ms.dot(Wa),l=ms.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*c-a,f=o*a-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ih).addScaledVector(Wa,f),d}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,s,r){Ph.subVectors(t,e),Xa.subVectors(i,e),Lh.crossVectors(Ph,Xa);let o=this.direction.dot(Lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,e);let c=a*this.direction.dot(Xa.crossVectors(ms,Xa));if(c<0)return null;let l=a*this.direction.dot(Ph.cross(ms));if(l<0||c+l>o)return null;let h=-a*ms.dot(Lh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,x,v,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,x,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+x*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=x+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,x=l*h,v=l*u;t[0]=f+v*a,t[4]=x*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,x=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=x*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,qm)}lookAt(e,t,i){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),gs.crossVectors(i,Yn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),gs.crossVectors(i,Yn)),gs.normalize(),qa.crossVectors(Yn,gs),s[0]=gs.x,s[4]=qa.x,s[8]=Yn.x,s[1]=gs.y,s[5]=qa.y,s[9]=Yn.y,s[2]=gs.z,s[6]=qa.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],v=i[6],m=i[10],p=i[14],M=i[3],y=i[7],g=i[11],b=i[15],E=s[0],C=s[4],A=s[8],w=s[12],_=s[1],S=s[5],T=s[9],R=s[13],P=s[2],D=s[6],B=s[10],H=s[14],L=s[3],z=s[7],U=s[11],k=s[15];return r[0]=o*E+a*_+c*P+l*L,r[4]=o*C+a*S+c*D+l*z,r[8]=o*A+a*T+c*B+l*U,r[12]=o*w+a*R+c*H+l*k,r[1]=h*E+u*_+f*P+d*L,r[5]=h*C+u*S+f*D+d*z,r[9]=h*A+u*T+f*B+d*U,r[13]=h*w+u*R+f*H+d*k,r[2]=x*E+v*_+m*P+p*L,r[6]=x*C+v*S+m*D+p*z,r[10]=x*A+v*T+m*B+p*U,r[14]=x*w+v*R+m*H+p*k,r[3]=M*E+y*_+g*P+b*L,r[7]=M*C+y*S+g*D+b*z,r[11]=M*A+y*T+g*B+b*U,r[15]=M*w+y*R+g*H+b*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],v=e[7],m=e[11],p=e[15];return x*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],v=e[13],m=e[14],p=e[15],M=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,y=x*f*l-h*m*l-x*c*d+o*m*d+h*c*p-o*f*p,g=h*v*l-x*u*l+x*a*d-o*v*d-h*a*p+o*u*p,b=x*u*c-h*v*c-x*a*f+o*v*f+h*a*m-o*u*m,E=t*M+i*y+s*g+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=M*C,e[1]=(v*f*r-u*m*r-v*s*d+i*m*d+u*s*p-i*f*p)*C,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*C,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*C,e[4]=y*C,e[5]=(h*m*r-x*f*r+x*s*d-t*m*d-h*s*p+t*f*p)*C,e[6]=(x*c*r-o*m*r-x*s*l+t*m*l+o*s*p-t*c*p)*C,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*C,e[8]=g*C,e[9]=(x*u*r-h*v*r-x*i*d+t*v*d+h*i*p-t*u*p)*C,e[10]=(o*v*r-x*a*r+x*i*l-t*v*l-o*i*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*C,e[12]=b*C,e[13]=(h*v*s-x*u*s+x*i*f-t*v*f-h*i*m+t*u*m)*C,e[14]=(x*a*s-o*v*s-x*i*c+t*v*c+o*i*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,x=r*u,v=o*h,m=o*u,p=a*u,M=c*l,y=c*h,g=c*u,b=i.x,E=i.y,C=i.z;return s[0]=(1-(v+p))*b,s[1]=(d+g)*b,s[2]=(x-y)*b,s[3]=0,s[4]=(d-g)*E,s[5]=(1-(f+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(x+y)*C,s[9]=(m-M)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let l=1/r,h=1/o,u=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=yi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),x,v;if(c)x=r/(o-r),v=o*r/(o-r);else if(a===yi)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Oo)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=yi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),x,v;if(c)x=1/(o-r),v=o/(o-r);else if(a===yi)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Oo)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new V,xi=new Ge,Xm=new V(0,0,0),qm=new V(1,1,1),gs=new V,qa=new V,Yn=new V,zd=new Ge,Hd=new on,xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,kd=new V,Ar=new on,Wi=new Ge,Ya=new V,To=new V,Zm=new V,Jm=new on,Vd=new V(1,0,0),Gd=new V(0,1,0),Wd=new V(0,0,1),Xd={type:"added"},$m={type:"removed"},Rr={type:"childadded",child:null},Dh={type:"childremoved",child:null},tn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new xn,i=new on,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new rt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Gd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Gd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ya.copy(e):Ya.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(To,Ya,this.up):Wi.lookAt(Ya,To,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Wi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($m),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};tn.DEFAULT_UP=new V(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new V,Xi=new V,Uh=new V,qi=new V,Cr=new V,Ir=new V,qd=new V,Fh=new V,Nh=new V,Bh=new V,Oh=new lt,zh=new lt,Hh=new lt,ys=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){vi.subVectors(s,t),Xi.subVectors(i,t),Uh.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(Xi),c=vi.dot(Uh),l=Xi.dot(Xi),h=Xi.dot(Uh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Oh.setScalar(0),zh.setScalar(0),Hh.setScalar(0),Oh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(zh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(e,t,i,s){return vi.subVectors(i,t),Xi.subVectors(e,t),vi.cross(Xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),vi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,i),Ir.subVectors(r,i),Fh.subVectors(e,i);let c=Cr.dot(Fh),l=Ir.dot(Fh);if(c<=0&&l<=0)return t.copy(i);Nh.subVectors(e,s);let h=Cr.dot(Nh),u=Ir.dot(Nh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Cr,o);Bh.subVectors(e,r);let d=Cr.dot(Bh),x=Ir.dot(Bh);if(x>=0&&d<=x)return t.copy(r);let v=d*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(Ir,a);let m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return qd.subVectors(r,s),a=(u-h)/(u-h+(d-x)),t.copy(s).addScaledVector(qd,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(Cr,o).addScaledVector(Ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Za={h:0,s:0,l:0};function kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=_u(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=kh(o,r,e+1/3),this.g=kh(o,r,e),this.b=kh(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return pt.workingToColorSpace(gn.copy(this),e),Math.round(ht(gn.r*255,0,255))*65536+Math.round(ht(gn.g*255,0,255))*256+Math.round(ht(gn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=It){pt.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Za);let i=Do(xs.h,Za.h,t),s=Do(xs.s,Za.s,t),r=Do(xs.l,Za.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ue;Ue.NAMES=qf;var Km=0,$i=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Gs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==Ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new V,Ja=new Ee,jm=0,tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eu,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=An(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array),s=An(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eu&&(e.usage=this.usage),e}};var Vo=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Go=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qm=0,si=new Ge,Vh=new tn,Pr=new V,Zn=new Ii,Ao=new Ii,en=new V,nt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?Go:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Zn.min,Ao.min),Zn.expandByPoint(en),en.addVectors(Zn.max,Ao.max),Zn.expandByPoint(en)):(Zn.expandByPoint(Ao.min),Zn.expandByPoint(Ao.max))}Zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(Pr.fromBufferAttribute(e,l),en.add(Pr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new V,c[A]=new V;let l=new V,h=new V,u=new V,f=new Ee,d=new Ee,x=new Ee,v=new V,m=new V;function p(A,w,_){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),x.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),x.sub(f);let S=1/(d.x*x.y-x.x*d.y);isFinite(S)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(S),a[A].add(v),a[w].add(v),a[_].add(v),c[A].add(m),c[w].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,w=M.length;A<w;++A){let _=M[A],S=_.start,T=_.count;for(let R=S,P=S+T;R<P;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new V,g=new V,b=new V,E=new V;function C(A){b.fromBufferAttribute(s,A),E.copy(b);let w=a[A];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),g.crossVectors(E,w);let S=g.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,S)}for(let A=0,w=M.length;A<w;++A){let _=M[A],S=_.start,T=_.count;for(let R=S,P=S+T;R<P;R+=3)C(e.getX(R+0)),C(e.getX(R+1)),C(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[x++]=l[d++]}return new tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new Ge,Hs=new xc,$a=new Pi,Zd=new V,Ka=new V,ja=new V,Qa=new V,Gh=new V,ec=new V,Jd=new V,tc=new V,ke=class extends tn{constructor(e=new nt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ec.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Gh.fromBufferAttribute(u,e),o?ec.addScaledVector(Gh,h):ec.addScaledVector(Gh.sub(t),h))}t.add(ec)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!($a.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere($a,Zd)===null||Hs.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=M,b=y;g<b;g+=3){let E=a.getX(g),C=a.getX(g+1),A=a.getX(g+2);s=nc(this,p,e,i,l,h,u,E,C,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=x,p=v;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),g=a.getX(m+2);s=nc(this,o,e,i,l,h,u,M,y,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let g=M,b=y;g<b;g+=3){let E=g,C=g+1,A=g+2;s=nc(this,p,e,i,l,h,u,E,C,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=x,p=v;m<p;m+=3){let M=m,y=m+1,g=m+2;s=nc(this,o,e,i,l,h,u,M,y,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e1(n,e,t,i,s,r,o,a){let c;if(e.side===cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Zi,a),c===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(tc);return l<t.near||l>t.far?null:{distance:l,point:tc.clone(),object:n}}function nc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ka),n.getVertexPosition(c,ja),n.getVertexPosition(l,Qa);let h=e1(n,e,t,i,Ka,ja,Qa,Jd);if(h){let u=new V;ys.getBarycoord(Jd,Ka,ja,Qa,u),s&&(h.uv=ys.getInterpolatedAttribute(s,a,c,l,u,new Ee)),r&&(h.uv1=ys.getInterpolatedAttribute(r,a,c,l,u,new Ee)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};ys.getNormal(Ka,ja,Qa,f.normal),h.face=f,h.barycoord=u}return h}var ct=class n extends nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function x(v,m,p,M,y,g,b,E,C,A,w){let _=g/C,S=b/A,T=g/2,R=b/2,P=E/2,D=C+1,B=A+1,H=0,L=0,z=new V;for(let U=0;U<B;U++){let k=U*S-R;for(let j=0;j<D;j++){let J=j*_-T;z[v]=J*M,z[m]=k*y,z[p]=P,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[p]=E>0?1:-1,h.push(z.x,z.y,z.z),u.push(j/C),u.push(1-U/A),H+=1}}for(let U=0;U<A;U++)for(let k=0;k<C;k++){let j=f+k+D*U,J=f+k+D*(U+1),ie=f+(k+1)+D*(U+1),ce=f+(k+1)+D*U;c.push(j,J,ce),c.push(J,ie,ce),L+=6}a.addGroup(d,L,w),d+=L,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ir(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=ir(n[t]);for(let s in i)e[s]=i[s]}return e}function t1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Ul={clone:ir,merge:_n},n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=i1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=t1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Wo=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new V,$d=new Ee,Kd=new Ee,Gt=class extends Wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,$d,Kd),t.subVectors(Kd,$d)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lr=-90,Dr=1,vc=class extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Lr,Dr,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let o=new Gt(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let c=new Gt(Lr,Dr,e,t);c.layers=this.layers,this.add(c);let l=new Gt(Lr,Dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Xo=class extends Rn{constructor(e=[],t=er,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yc=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Qi});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===Ut&&(t.minFilter=Mt),new vc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},dt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},s1={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ki=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xt=class extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=On,h=On,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new Ge,jd=new Ge,ic=[],Qd=new Ii,r1=new Ge,Ro=new ke,Co=new Pi,qs=class extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,r1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),Qd.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ur),Co.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),jd.multiplyMatrices(i,Ur),Ro.matrixWorld=jd,Ro.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let c=ic[o];c.instanceId=r,c.object=this,t.push(c)}ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xt(new Float32Array(s*this.count),s,this.count,tl,Ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wh=new V,o1=new V,a1=new rt,ri=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Wh.subVectors(i,t).cross(o1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a1.getNormalMatrix(e),s=this.coplanarPoint(Wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Pi,c1=new Ee(.5,.5),sc=new V,Gr=class{constructor(e=new ri,t=new ri,i=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],v=r[9],m=r[10],p=r[11],M=r[12],y=r[13],g=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,p-x,b-M).normalize(),s[1].setComponents(l+o,d+h,p+x,b+M).normalize(),s[2].setComponents(l+a,d+u,p+v,b+y).normalize(),s[3].setComponents(l-a,d-u,p-v,b-y).normalize(),i)s[4].setComponents(c,f,m,g).normalize(),s[5].setComponents(l-c,d-f,p-m,b-g).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-g).normalize(),t===yi)s[5].setComponents(l+c,d+f,p+m,b+g).normalize();else if(t===Oo)s[5].setComponents(c,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=c1.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(sc.x=s.normal.x>0?e.max.x:e.min.x,sc.y=s.normal.y>0?e.max.y:e.min.y,sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jn=class extends Rn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qo=class extends Rn{constructor(e,t,i=ws,s,r,o,a=On,c=On,l,h=Br,u=1){if(h!==Br&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yo=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zo=class n extends nt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,x=i*2+r,v=s+1,m=new V,p=new V;for(let M=0;M<=x;M++){let y=0,g=0,b=0,E=0;if(M<=i){let w=M/i,_=w*Math.PI/2;g=-h-e*Math.cos(_),b=e*Math.sin(_),E=-e*Math.cos(_),y=w*u}else if(M<=i+r){let w=(M-i)/r;g=-h+w*t,b=e,E=0,y=u+w*f}else{let w=(M-i-r)/i,_=w*Math.PI/2;g=h+e*Math.sin(_),b=e*Math.cos(_),E=e*Math.sin(_),y=u+f+w*u}let C=Math.max(0,Math.min(1,y/d)),A=0;M===0?A=.5/s:M===x&&(A=-.5/s);for(let w=0;w<=s;w++){let _=w/s,S=_*Math.PI*2,T=Math.sin(S),R=Math.cos(S);p.x=-b*R,p.y=g,p.z=b*T,a.push(p.x,p.y,p.z),m.set(-b*R,E,b*T),m.normalize(),c.push(m.x,m.y,m.z),l.push(_+A,C)}if(M>0){let w=(M-1)*v;for(let _=0;_<s;_++){let S=w+_,T=w+_+1,R=M*v+_,P=M*v+_+1;o.push(S,T,R),o.push(T,P,R)}}}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ji=class n extends nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,h=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yt=class n extends nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,v=[],m=i/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(d,2));function M(){let g=new V,b=new V,E=0,C=(t-e)/i;for(let A=0;A<=r;A++){let w=[],_=A/r,S=_*(t-e)+e;for(let T=0;T<=s;T++){let R=T/s,P=R*c+a,D=Math.sin(P),B=Math.cos(P);b.x=S*D,b.y=-_*i+m,b.z=S*B,u.push(b.x,b.y,b.z),g.set(D,C,B).normalize(),f.push(g.x,g.y,g.z),d.push(R,1-_),w.push(x++)}v.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let _=v[w][A],S=v[w+1][A],T=v[w+1][A+1],R=v[w][A+1];(e>0||w!==0)&&(h.push(_,S,R),E+=3),(t>0||w!==r-1)&&(h.push(S,T,R),E+=3)}l.addGroup(p,E,0),p+=E}function y(g){let b=x,E=new Ee,C=new V,A=0,w=g===!0?e:t,_=g===!0?1:-1;for(let T=1;T<=s;T++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),x++;let S=x;for(let T=0;T<=s;T++){let P=T/s*c+a,D=Math.cos(P),B=Math.sin(P);C.x=w*B,C.y=m*_,C.z=w*D,u.push(C.x,C.y,C.z),f.push(0,_,0),E.x=D*.5+.5,E.y=B*.5*_+.5,d.push(E.x,E.y),x++}for(let T=0;T<s;T++){let R=b+T,P=S+T;g===!0?h.push(P,P+1,R):h.push(P+1,P,R),A+=3}l.addGroup(p,A,g===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _c=class n extends nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new V,g=new V,b=new V;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],g),d(t[E+2],b),c(y,g,b,M)}function c(M,y,g,b){let E=b+1,C=[];for(let A=0;A<=E;A++){C[A]=[];let w=M.clone().lerp(g,A/E),_=y.clone().lerp(g,A/E),S=E-A;for(let T=0;T<=S;T++)T===0&&A===E?C[A][T]=w:C[A][T]=w.clone().lerp(_,T/S)}for(let A=0;A<E;A++)for(let w=0;w<2*(E-A)-1;w++){let _=Math.floor(w/2);w%2===0?(f(C[A][_+1]),f(C[A+1][_]),f(C[A][_])):(f(C[A][_+1]),f(C[A+1][_+1]),f(C[A+1][_]))}}function l(M){let y=new V;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(M),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let M=new V;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let g=m(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;o.push(g,1-b)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],g=o[M+2],b=o[M+4],E=Math.max(y,g,b),C=Math.min(y,g,b);E>.9&&C<.1&&(y<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let g=M*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function x(){let M=new V,y=new V,g=new V,b=new V,E=new Ee,C=new Ee,A=new Ee;for(let w=0,_=0;w<r.length;w+=9,_+=6){M.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),g.set(r[w+6],r[w+7],r[w+8]),E.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),b.copy(M).add(y).add(g).divideScalar(3);let S=m(b);v(E,_+0,M,S),v(C,_+2,y,S),v(A,_+4,g,S)}}function v(M,y,g,b){b<0&&M.x===1&&(o[y]=M.x-1),g.x===0&&g.z===0&&(o[y]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ee:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],r=[],o=[],a=new V,c=new Ge;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wr=class extends Cn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xr=class extends Wr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eu(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var rc=new V,Xh=new Eu,qh=new Eu,Yh=new Eu,Hn=class extends Cn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(rc.subVectors(s[0],s[1]).add(s[0]),l=rc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Xh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,v,m),qh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,v,m),Yh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),qh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Yh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Xh.calc(c),qh.calc(c),Yh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ef(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function l1(n,e){let t=1-n;return t*t*e}function h1(n,e){return 2*(1-n)*n*e}function u1(n,e){return n*n*e}function Uo(n,e,t,i){return l1(n,e)+h1(n,t)+u1(n,i)}function d1(n,e){let t=1-n;return t*t*t*e}function f1(n,e){let t=1-n;return 3*t*t*n*e}function p1(n,e){return 3*(1-n)*n*n*e}function m1(n,e){return n*n*n*e}function Fo(n,e,t,i,s){return d1(n,e)+f1(n,t)+p1(n,i)+m1(n,s)}var Jo=class extends Cn{constructor(e=new Ee,t=new Ee,i=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fo(e,s.x,r.x,o.x,a.x),Fo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends Cn{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fo(e,s.x,r.x,o.x,a.x),Fo(e,s.y,r.y,o.y,a.y),Fo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends Cn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Cn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Cn{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Cn{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y),Uo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(ef(a,c.x,l.x,h.x,u.x),ef(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:Xr,CatmullRomCurve3:Hn,CubicBezierCurve:Jo,CubicBezierCurve3:Mc,EllipseCurve:Wr,LineCurve:$o,LineCurve3:bc,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:jo,SplineCurve:Ys}),wc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ec[s.type]().fromJSON(s))}return this}},vn=class extends wc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $o(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ko(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Jo(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ys(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Wr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gt=class extends vn{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new vn().fromJSON(s))}return this}};function g1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Yf(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=M1(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=n[f],x=n[f+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Qo(r,o,t,a,c,l,0),o}function Yf(n,e,t,i,s){let r;if(s===L1(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=tf(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=tf(o/i|0,n[o],n[o+1],r);return r&&qr(r,r.next)&&(ta(r),r=r.next),r}function Zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(qr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Qo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&T1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?v1(n,i,s,r):x1(n)){e.push(c.i,n.i,l.i),ta(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=y1(Zs(n),e),Qo(n,e,t,i,s,r,2)):o===2&&_1(n,e,t,i,s,r):Qo(Zs(n),e,t,i,s,r,1);break}}}function x1(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&Po(s,a,r,c,o,l,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function v1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),x=Math.min(h,u,f),v=Math.max(a,c,l),m=Math.max(h,u,f),p=tu(d,x,e,t,i),M=tu(v,m,e,t,i),y=n.prevZ,g=n.nextZ;for(;y&&y.z>=p&&g&&g.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Po(a,h,c,u,l,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=d&&g.x<=v&&g.y>=x&&g.y<=m&&g!==s&&g!==o&&Po(a,h,c,u,l,f,g.x,g.y)&&Ot(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Po(a,h,c,u,l,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=M;){if(g.x>=d&&g.x<=v&&g.y>=x&&g.y<=m&&g!==s&&g!==o&&Po(a,h,c,u,l,f,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function y1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!qr(i,s)&&Jf(i,t,t.next,s)&&ea(i,s)&&ea(s,i)&&(e.push(i.i,t.i,s.i),ta(t),ta(t.next),t=n=s),t=t.next}while(t!==n);return Zs(t)}function _1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C1(o,a)){let c=$f(o,a);o=Zs(o,o.next),c=Zs(c,c.next),Qo(o,e,t,i,s,r,0),Qo(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function M1(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Yf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(R1(l))}s.sort(b1);for(let r=0;r<s.length;r++)t=E1(s[r],t);return t}function b1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function E1(n,e){let t=w1(n,e);if(!t)return e;let i=$f(t,n);return Zs(i,i.next),Zs(t,t.next)}function w1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(qr(n,t))return t;do{if(qr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Zf(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ea(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&S1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function S1(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function T1(n,e,t,i){let s=n;do s.z===0&&(s.z=tu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,A1(s)}function A1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function tu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function R1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Po(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Zf(n,e,t,i,s,r,o,a)}function C1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!I1(n,e)&&(ea(n,e)&&ea(e,n)&&P1(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||qr(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function qr(n,e){return n.x===e.x&&n.y===e.y}function Jf(n,e,t,i){let s=ac(Ot(n,e,t)),r=ac(Ot(n,e,i)),o=ac(Ot(t,i,n)),a=ac(Ot(t,i,e));return!!(s!==r&&o!==a||s===0&&oc(n,t,e)||r===0&&oc(n,i,e)||o===0&&oc(t,n,i)||a===0&&oc(t,e,i))}function oc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ac(n){return n>0?1:n<0?-1:0}function I1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ea(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function P1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function $f(n,e){let t=nu(n.i,n.x,n.y),i=nu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function tf(n,e,t,i){let s=nu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ta(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var iu=class{static triangulate(e,t,i=2){return g1(e,t,i)}},oi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];nf(e),sf(i,e);let o=e.length;t.forEach(nf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,sf(i,t[c]);let a=iu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function nf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function sf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yn=class n extends nt{constructor(e=new gt([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:D1,y,g=!1,b,E,C,A;p&&(y=p.getSpacedPoints(h),g=!0,f=!1,b=p.computeFrenetFrames(h,!1),E=new V,C=new V,A=new V),f||(m=0,d=0,x=0,v=0);let w=a.extractPoints(l),_=w.shape,S=w.holes;if(!oi.isClockWise(_)){_=_.reverse();for(let W=0,Z=S.length;W<Z;W++){let se=S[W];oi.isClockWise(se)&&(S[W]=se.reverse())}}function R(W){let se=10000000000000001e-36,K=W[0];for(let oe=1;oe<=W.length;oe++){let he=oe%W.length,de=W[he],ye=de.x-K.x,Ae=de.y-K.y,F=ye*ye+Ae*Ae,I=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(K.x),Math.abs(K.y)),G=se*I*I;if(F<=G){W.splice(he,1),oe--;continue}K=de}}R(_),S.forEach(R);let P=S.length,D=_;for(let W=0;W<P;W++){let Z=S[W];_=_.concat(Z)}function B(W,Z,se){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Z,se)}let H=_.length;function L(W,Z,se){let K,oe,he,de=W.x-Z.x,ye=W.y-Z.y,Ae=se.x-W.x,F=se.y-W.y,I=de*de+ye*ye,G=de*F-ye*Ae;if(Math.abs(G)>Number.EPSILON){let $=Math.sqrt(I),le=Math.sqrt(Ae*Ae+F*F),X=Z.x-ye/$,me=Z.y+de/$,ue=se.x-F/le,ne=se.y+Ae/le,te=((ue-X)*F-(ne-me)*Ae)/(de*F-ye*Ae);K=X+de*te-W.x,oe=me+ye*te-W.y;let ee=K*K+oe*oe;if(ee<=2)return new Ee(K,oe);he=Math.sqrt(ee/2)}else{let $=!1;de>Number.EPSILON?Ae>Number.EPSILON&&($=!0):de<-Number.EPSILON?Ae<-Number.EPSILON&&($=!0):Math.sign(ye)===Math.sign(F)&&($=!0),$?(K=-ye,oe=de,he=Math.sqrt(I)):(K=de,oe=ye,he=Math.sqrt(I/2))}return new Ee(K/he,oe/he)}let z=[];for(let W=0,Z=D.length,se=Z-1,K=W+1;W<Z;W++,se++,K++)se===Z&&(se=0),K===Z&&(K=0),z[W]=L(D[W],D[se],D[K]);let U=[],k,j=z.concat();for(let W=0,Z=P;W<Z;W++){let se=S[W];k=[];for(let K=0,oe=se.length,he=oe-1,de=K+1;K<oe;K++,he++,de++)he===oe&&(he=0),de===oe&&(de=0),k[K]=L(se[K],se[he],se[de]);U.push(k),j=j.concat(k)}let J;if(m===0)J=oi.triangulateShape(D,S);else{let W=[],Z=[];for(let se=0;se<m;se++){let K=se/m,oe=d*Math.cos(K*Math.PI/2),he=x*Math.sin(K*Math.PI/2)+v;for(let de=0,ye=D.length;de<ye;de++){let Ae=B(D[de],z[de],he);be(Ae.x,Ae.y,-oe),K===0&&W.push(Ae)}for(let de=0,ye=P;de<ye;de++){let Ae=S[de];k=U[de];let F=[];for(let I=0,G=Ae.length;I<G;I++){let $=B(Ae[I],k[I],he);be($.x,$.y,-oe),K===0&&F.push($)}K===0&&Z.push(F)}}J=oi.triangulateShape(W,Z)}let ie=J.length,ce=x+v;for(let W=0;W<H;W++){let Z=f?B(_[W],j[W],ce):_[W];g?(C.copy(b.normals[0]).multiplyScalar(Z.x),E.copy(b.binormals[0]).multiplyScalar(Z.y),A.copy(y[0]).add(C).add(E),be(A.x,A.y,A.z)):be(Z.x,Z.y,0)}for(let W=1;W<=h;W++)for(let Z=0;Z<H;Z++){let se=f?B(_[Z],j[Z],ce):_[Z];g?(C.copy(b.normals[W]).multiplyScalar(se.x),E.copy(b.binormals[W]).multiplyScalar(se.y),A.copy(y[W]).add(C).add(E),be(A.x,A.y,A.z)):be(se.x,se.y,u/h*W)}for(let W=m-1;W>=0;W--){let Z=W/m,se=d*Math.cos(Z*Math.PI/2),K=x*Math.sin(Z*Math.PI/2)+v;for(let oe=0,he=D.length;oe<he;oe++){let de=B(D[oe],z[oe],K);be(de.x,de.y,u+se)}for(let oe=0,he=S.length;oe<he;oe++){let de=S[oe];k=U[oe];for(let ye=0,Ae=de.length;ye<Ae;ye++){let F=B(de[ye],k[ye],K);g?be(F.x,F.y+y[h-1].y,y[h-1].x+se):be(F.x,F.y,u+se)}}}q(),Q();function q(){let W=s.length/3;if(f){let Z=0,se=H*Z;for(let K=0;K<ie;K++){let oe=J[K];Te(oe[2]+se,oe[1]+se,oe[0]+se)}Z=h+m*2,se=H*Z;for(let K=0;K<ie;K++){let oe=J[K];Te(oe[0]+se,oe[1]+se,oe[2]+se)}}else{for(let Z=0;Z<ie;Z++){let se=J[Z];Te(se[2],se[1],se[0])}for(let Z=0;Z<ie;Z++){let se=J[Z];Te(se[0]+H*h,se[1]+H*h,se[2]+H*h)}}i.addGroup(W,s.length/3-W,0)}function Q(){let W=s.length/3,Z=0;pe(D,Z),Z+=D.length;for(let se=0,K=S.length;se<K;se++){let oe=S[se];pe(oe,Z),Z+=oe.length}i.addGroup(W,s.length/3-W,1)}function pe(W,Z){let se=W.length;for(;--se>=0;){let K=se,oe=se-1;oe<0&&(oe=W.length-1);for(let he=0,de=h+m*2;he<de;he++){let ye=H*he,Ae=H*(he+1),F=Z+K+ye,I=Z+oe+ye,G=Z+oe+Ae,$=Z+K+Ae;Le(F,I,G,$)}}}function be(W,Z,se){c.push(W),c.push(Z),c.push(se)}function Te(W,Z,se){Xe(W),Xe(Z),Xe(se);let K=s.length/3,oe=M.generateTopUV(i,s,K-3,K-2,K-1);N(oe[0]),N(oe[1]),N(oe[2])}function Le(W,Z,se,K){Xe(W),Xe(Z),Xe(K),Xe(Z),Xe(se),Xe(K);let oe=s.length/3,he=M.generateSideWallUV(i,s,oe-6,oe-3,oe-2,oe-1);N(he[0]),N(he[1]),N(he[3]),N(he[1]),N(he[2]),N(he[3])}function Xe(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function N(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return U1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ec[s.type]().fromJSON(s)),new n(i,e.options)}},D1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,c),new Ee(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],x=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-u),new Ee(f,1-x),new Ee(v,1-p)]:[new Ee(a,1-c),new Ee(h,1-u),new Ee(d,1-x),new Ee(m,1-p)]}};function U1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _i=class n extends nt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new V,f=new Ee,d=new V,x=new V,v=new V,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(x)}for(let M=0;M<=t;M++){let y=i+M*h*s,g=Math.sin(y),b=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*g,u.y=e[E].y,u.z=e[E].x*b,o.push(u.x,u.y,u.z),f.x=M/t,f.y=E/(e.length-1),a.push(f.x,f.y);let C=c[3*E+0]*g,A=c[3*E+1],w=c[3*E+0]*b;l.push(C,A,w)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let g=y+M*e.length,b=g,E=g+e.length,C=g+e.length+1,A=g+1;r.push(b,E,A),r.push(C,A,E)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},na=class n extends _c{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vt=class n extends nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let y=0;y<l;y++){let g=y*u-r;x.push(g,-M,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let y=M+l*p,g=M+l*(p+1),b=M+1+l*(p+1),E=M+1+l*p;d.push(y,g,E),d.push(g,b,E)}this.setIndex(d),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Js=class n extends nt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new V,x=new Ee;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}u+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let M=p+m,y=M,g=M+i+1,b=M+i+2,E=M+1;a.push(y,g,E),a.push(g,b,E)}}this.setIndex(a),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mi=class n extends nt{constructor(e=new gt([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,x=f.holes;oi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=x.length;m<p;m++){let M=x[m];oi.isClockWise(M)===!0&&(x[m]=M.reverse())}let v=oi.triangulateShape(d,x);for(let m=0,p=x.length;m<p;m++){let M=x[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){let M=v[m],y=M[0]+u,g=M[1]+u,b=M[2]+u;i.push(y,g,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return F1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function F1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var $t=class n extends nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,f=new V,d=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],y=p/i,g=0;p===0&&o===0?g=.5/t:p===i&&c===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let E=b/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+g,1-y),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let y=h[p][M+1],g=h[p][M],b=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&d.push(y,g,E),(p!==i-1||c<Math.PI)&&d.push(g,b,E)}this.setIndex(d),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var an=class n extends nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,u=new V,f=new V;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let v=x/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let v=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,M=(s+1)*d+x;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $n=class n extends nt{constructor(e=new jo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new Ee,h=new V,u=[],f=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(d,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),M(),p()}function m(y){h=e.getPointAt(y/t,h);let g=o.normals[y],b=o.binormals[y];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,A=Math.sin(C),w=-Math.cos(C);c.x=w*g.x+A*b.x,c.y=w*g.y+A*b.y,c.z=w*g.z+A*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let b=(s+1)*(y-1)+(g-1),E=(s+1)*y+(g-1),C=(s+1)*y+g,A=(s+1)*(y-1)+g;x.push(b,E,A),x.push(E,C,A)}}function M(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)l.x=y/t,l.y=g/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ec[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qe=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ia=class extends $i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sa=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function N1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=e,a=2*t-i;break;case jh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:o=e,c=2*i-t;break;case jh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,p=-f*m+2*f*v-f*x,M=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,y=(-1-d)*m+(1.5+d)*v+.5*x,g=d*m-d*v;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+M*o[l+b]+y*o[c+b]+g*o[u+b];return r}},Ac=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Rc=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cc(t,this.TimeBufferType),this.values=cc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cc(e.times,Array),values:cc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case No:t=this.InterpolantFactoryMethodDiscrete;break;case fc:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&N1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let x=0;x!==i;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[d+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=fc;var bs=class extends Kn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=No;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Cc.prototype.ValueTypeName="color";var Ic=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="number";var Pc=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)on.slerpFlat(r,0,o,l-a,o,l,c);return r}},ra=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Kn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=No;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Lc.prototype.ValueTypeName="vector";var Dc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kf=new Dc,Uc=class{constructor(e){this.manager=e!==void 0?e:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ks=class extends Yr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zh=new Ge,rf=new V,of=new V,Fc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var af=new Ge,Io=new V,Jh=new V,su=class extends Fc{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),i.position.copy(Io),Jh.copy(i.position),Jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Jh),i.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),af.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af,i.coordinateSystem,i.reversedDepth)}},Li=class extends Yr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},js=class extends Wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends Fc{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new ru}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Nc=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wu="\\[\\]\\.:\\/",B1=new RegExp("["+wu+"]","g"),Su="[^"+wu+"]",O1="[^"+wu.replace("\\.","")+"]",z1=/((?:WC+[\/:])*)/.source.replace("WC",Su),H1=/(WCOD+)?/.source.replace("WCOD",O1),k1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),V1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),G1=new RegExp("^"+z1+H1+k1+V1+"$"),W1=["material","materials","bones","map"],ou=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B1,"")}static parseTrackName(e){let t=G1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);W1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=ou;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bM=new Float32Array(1);function Tu(n,e,t,i){let s=X1(i);switch(t){case mu:return n*e;case tl:return n*e/s.components*s.byteLength;case nl:return n*e/s.components*s.byteLength;case Kr:return n*e*2/s.components*s.byteLength;case il:return n*e*2/s.components*s.byteLength;case gu:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case sl:return n*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(n,16)*Math.max(e,8)/4;case rl:case al:return Math.max(n,8)*Math.max(e,8)/2;case ll:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pl:case Ll:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X1(n){switch(n){case bi:case uu:return{byteLength:1,components:1};case Zr:case du:case Ui:return{byteLength:2,components:1};case Qc:case el:return{byteLength:2,components:4};case ws:case jc:case Ei:return{byteLength:4,components:1};case fu:case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Mp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function j1(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],v=u[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,Kg=`struct PhysicalMaterial {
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
}`,jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`#include <common>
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
}`,r2=`#if DEPTH_PACKING == 3200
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
}`,o2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`uniform float scale;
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
}`,u2=`uniform vec3 diffuse;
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
}`,d2=`#include <common>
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
}`,f2=`uniform vec3 diffuse;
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define MATCAP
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
}`,x2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,y2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,M2=`#define PHONG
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
}`,b2=`#define STANDARD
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
}`,E2=`#define STANDARD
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
}`,w2=`#define TOON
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
}`,S2=`#define TOON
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
}`,T2=`uniform float size;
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
}`,A2=`uniform vec3 diffuse;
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
}`,R2=`#include <common>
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
}`,C2=`uniform vec3 color;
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
}`,I2=`uniform float rotation;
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
}`,P2=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Q1,alphahash_pars_fragment:eg,alphamap_fragment:tg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:og,batching_pars_vertex:ag,batching_vertex:cg,begin_vertex:lg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:fg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:xg,color_fragment:vg,color_pars_fragment:yg,color_pars_vertex:_g,color_vertex:Mg,common:bg,cube_uv_reflection_fragment:Eg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:Xg,envmap_vertex:Fg,fog_vertex:Ng,fog_pars_vertex:Bg,fog_fragment:Og,fog_pars_fragment:zg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:kg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Zg,lights_phong_pars_fragment:Jg,lights_physical_fragment:$g,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ox,map_particle_fragment:ax,map_particle_pars_fragment:cx,metalnessmap_fragment:lx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:dx,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:yx,normal_vertex:_x,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Sx,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Ix,dithering_pars_fragment:Px,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Bx,skinbase_vertex:Ox,skinning_pars_vertex:zx,skinning_vertex:Hx,skinnormal_vertex:kx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:Zx,uv_pars_vertex:Jx,uv_vertex:$x,worldpos_vertex:Kx,background_vert:jx,background_frag:Qx,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:s2,depth_frag:r2,distanceRGBA_vert:o2,distanceRGBA_frag:a2,equirect_vert:c2,equirect_frag:l2,linedashed_vert:h2,linedashed_frag:u2,meshbasic_vert:d2,meshbasic_frag:f2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:x2,meshnormal_vert:v2,meshnormal_frag:y2,meshphong_vert:_2,meshphong_frag:M2,meshphysical_vert:b2,meshphysical_frag:E2,meshtoon_vert:w2,meshtoon_frag:S2,points_vert:T2,points_frag:A2,shadow_vert:R2,shadow_frag:C2,sprite_vert:I2,sprite_frag:P2},Oe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Fi={basic:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:_n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:_n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:_n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:_n([Oe.points,Oe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:_n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:_n([Oe.common,Oe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:_n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:_n([Oe.sprite,Oe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:_n([Oe.common,Oe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:_n([Oe.lights,Oe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Fi.physical={uniforms:_n([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Fl={r:0,b:0,g:0},sr=new xn,L2=new Ge;function D2(n,e,t,i,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function x(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?t:e).get(g)),g}function v(y){let g=!1,b=x(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),g=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,g){let b=x(g);b&&(b.isCubeTexture||b.mapping===ca)?(h===void 0&&(h=new ke(new ct(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:ir(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),sr.copy(g.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(sr)),h.material.toneMapped=pt.getTransfer(b.colorSpace)!==xt,(u!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ke(new vt(2,2),new Et({name:"BackgroundMaterial",uniforms:ir(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=pt.getTransfer(b.colorSpace)!==xt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,g){y.getRGB(Fl,bu(n)),i.buffers.color.setClear(Fl.r,Fl.g,Fl.b,g,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:M}}function U2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,S,T,R,P){let D=!1,B=u(R,T,S);r!==B&&(r=B,l(r.object)),D=d(_,R,T,P),D&&x(_,R,T,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,g(_,S,T,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,S,T){let R=T.wireframe===!0,P=i[_.id];P===void 0&&(P={},i[_.id]=P);let D=P[S.id];D===void 0&&(D={},P[S.id]=D);let B=D[R];return B===void 0&&(B=f(c()),D[R]=B),B}function f(_){let S=[],T=[],R=[];for(let P=0;P<t;P++)S[P]=0,T[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:T,attributeDivisors:R,object:_,attributes:{},index:null}}function d(_,S,T,R){let P=r.attributes,D=S.attributes,B=0,H=T.getAttributes();for(let L in H)if(H[L].location>=0){let U=P[L],k=D[L];if(k===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),U===void 0||U.attribute!==k||k&&U.data!==k.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function x(_,S,T,R){let P={},D=S.attributes,B=0,H=T.getAttributes();for(let L in H)if(H[L].location>=0){let U=D[L];U===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(U=_.instanceColor));let k={};k.attribute=U,U&&U.data&&(k.data=U.data),P[L]=k,B++}r.attributes=P,r.attributesNum=B,r.index=R}function v(){let _=r.newAttributes;for(let S=0,T=_.length;S<T;S++)_[S]=0}function m(_){p(_,0)}function p(_,S){let T=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;T[_]=1,R[_]===0&&(n.enableVertexAttribArray(_),R[_]=1),P[_]!==S&&(n.vertexAttribDivisor(_,S),P[_]=S)}function M(){let _=r.newAttributes,S=r.enabledAttributes;for(let T=0,R=S.length;T<R;T++)S[T]!==_[T]&&(n.disableVertexAttribArray(T),S[T]=0)}function y(_,S,T,R,P,D,B){B===!0?n.vertexAttribIPointer(_,S,T,P,D):n.vertexAttribPointer(_,S,T,R,P,D)}function g(_,S,T,R){v();let P=R.attributes,D=T.getAttributes(),B=S.defaultAttributeValues;for(let H in D){let L=D[H];if(L.location>=0){let z=P[H];if(z===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let U=z.normalized,k=z.itemSize,j=e.get(z);if(j===void 0)continue;let J=j.buffer,ie=j.type,ce=j.bytesPerElement,q=ie===n.INT||ie===n.UNSIGNED_INT||z.gpuType===jc;if(z.isInterleavedBufferAttribute){let Q=z.data,pe=Q.stride,be=z.offset;if(Q.isInstancedInterleavedBuffer){for(let Te=0;Te<L.locationSize;Te++)p(L.location+Te,Q.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Te=0;Te<L.locationSize;Te++)m(L.location+Te);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Te=0;Te<L.locationSize;Te++)y(L.location+Te,k/L.locationSize,ie,U,pe*ce,(be+k/L.locationSize*Te)*ce,q)}else{if(z.isInstancedBufferAttribute){for(let Q=0;Q<L.locationSize;Q++)p(L.location+Q,z.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Q=0;Q<L.locationSize;Q++)m(L.location+Q);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Q=0;Q<L.locationSize;Q++)y(L.location+Q,k/L.locationSize,ie,U,k*ce,k/L.locationSize*Q*ce,q)}}else if(B!==void 0){let U=B[H];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(L.location,U);break;case 3:n.vertexAttrib3fv(L.location,U);break;case 4:n.vertexAttrib4fv(L.location,U);break;default:n.vertexAttrib1fv(L.location,U)}}}}M()}function b(){A();for(let _ in i){let S=i[_];for(let T in S){let R=S[T];for(let P in R)h(R[P].object),delete R[P];delete S[T]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let S=i[_.id];for(let T in S){let R=S[T];for(let P in R)h(R[P].object),delete R[P];delete S[T]}delete i[_.id]}function C(_){for(let S in i){let T=i[S];if(T[_.id]===void 0)continue;let R=T[_.id];for(let P in R)h(R[P].object),delete R[P];delete T[_.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function F2(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function N2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ai&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==bi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ei&&!A)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:b,maxSamples:E}}function B2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ri,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,y=M*4,g=p.clippingState||null;c.value=g,g=h(x,f,y,d);for(let b=0;b!==y;++b)g[b]=t[b];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,g=d;y!==v;++y,g+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function O2(n){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=er:a===$c&&(o.mapping=tr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===$c)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Qr=4,jf=[.125,.215,.35,.446,.526,.582],ar=20,Au=new js,Qf=new Ue,Ru=null,Cu=0,Iu=0,Pu=!1,or=(1+Math.sqrt(5))/2,jr=1/or,ep=[new V(-or,jr,0),new V(or,jr,0),new V(-jr,0,or),new V(jr,0,or),new V(0,or,-jr),new V(0,or,jr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],z2=new V,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=z2}=r;Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ru,Cu,Iu),this._renderer.xr.enabled=Pu,e.scissorTest=!1,Nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===er||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Ui,format:ai,colorSpace:Xs,depthBuffer:!1},s=tp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H2(r)),this._blurMaterial=k2(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,i,s,r){let c=new Gt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Qf),u.toneMapping=es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Wt({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new ke(new ct,v),p=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(Qf),p=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):g===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;Nl(s,g*b,y>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===er||e.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=np());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Nl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Au)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ar-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):ar;m>ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ar}`);let p=[],M=0;for(let C=0;C<ar;++C){let A=C/v,w=Math.exp(-A*A/2);p.push(w),C===0?M+=w:C<m&&(M+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-i;let g=this._sizeLods[s],b=3*g*(s>y-Qr?s-y+Qr:0),E=4*(this._cubeSize-g);Nl(t,b,E,3*g,2*g),c.setRenderTarget(t),c.render(u,Au)}};function H2(n){let e=[],t=[],i=[],s=n,r=n-Qr+1+jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Qr?c=jf[o-n+Qr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,v=3,m=2,p=1,M=new Float32Array(v*x*d),y=new Float32Array(m*x*d),g=new Float32Array(p*x*d);for(let E=0;E<d;E++){let C=E%3*2/3-1,A=E>2?0:-1,w=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];M.set(w,v*x*E),y.set(f,m*x*E);let _=[E,E,E,E,E,E];g.set(_,p*x*E)}let b=new nt;b.setAttribute("position",new tt(M,v)),b.setAttribute("uv",new tt(y,m)),b.setAttribute("faceIndex",new tt(g,p)),e.push(b),s>Qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tp(n,e,t){let i=new zn(n,e,t);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function k2(n,e,t){let i=new Float32Array(ar),s=new V(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ku(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function np(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function ip(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function ku(){return`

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
	`}function V2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jc||c===$c,h=c===er||c===tr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new to(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new to(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function G2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function W2(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,x=u.attributes.position,v=0;if(d!==null){let M=d.array;v=d.version;for(let y=0,g=M.length;y<g;y+=3){let b=M[y+0],E=M[y+1],C=M[y+2];f.push(b,E,E,C,C,b)}}else if(x!==void 0){let M=x.array;v=x.version;for(let y=0,g=M.length/3-1;y<g;y+=3){let b=y+0,E=y+1,C=y+2;f.push(b,E,E,C,C,b)}}else return;let m=new(Mu(f)?Go:Vo)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function X2(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*o,x),t.update(d,i,x))}function h(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,i,1)}function u(f,d,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,x);let p=0;for(let M=0;M<x;M++)p+=d[M]*v[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function q2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Y2(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let g=a.attributes.position.count*y,b=1;g>e.maxTextureSize&&(b=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*b*4*u),C=new Ho(E,g,b,u);C.type=Ei,C.needsUpdate=!0;let A=y*4;for(let _=0;_<u;_++){let S=m[_],T=p[_],R=M[_],P=g*b*4*_;for(let D=0;D<S.count;D++){let B=D*A;d===!0&&(s.fromBufferAttribute(S,D),E[P+B+0]=s.x,E[P+B+1]=s.y,E[P+B+2]=s.z,E[P+B+3]=0),x===!0&&(s.fromBufferAttribute(T,D),E[P+B+4]=s.x,E[P+B+5]=s.y,E[P+B+6]=s.z,E[P+B+7]=0),v===!0&&(s.fromBufferAttribute(R,D),E[P+B+8]=s.x,E[P+B+9]=s.y,E[P+B+10]=s.z,E[P+B+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Ee(g,b)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Z2(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var bp=new Rn,sp=new qo(1,1),Ep=new Ho,wp=new gc,Sp=new Xo,rp=[],op=[],ap=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function no(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zl(n,e){let t=op[e];t===void 0&&(t=new Int32Array(e),op[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function J2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function j2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Q2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),jt(t,i)}}function ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;cp.set(i),n.uniformMatrix3fv(this.addr,!1,cp),jt(t,i)}}function tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;ap.set(i),n.uniformMatrix4fv(this.addr,!1,ap),jt(t,i)}}function nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function hv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sp.compareFunction=vu,r=sp):r=bp,t.setTexture2D(e||r,s)}function uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wp,s)}function dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Sp,s)}function fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ep,s)}function pv(n){switch(n){case 5126:return J2;case 35664:return $2;case 35665:return K2;case 35666:return j2;case 35674:return Q2;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(n,e){n.uniform1fv(this.addr,e)}function gv(n,e){let t=no(e,this.size,2);n.uniform2fv(this.addr,t)}function xv(n,e){let t=no(e,this.size,3);n.uniform3fv(this.addr,t)}function vv(n,e){let t=no(e,this.size,4);n.uniform4fv(this.addr,t)}function yv(n,e){let t=no(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _v(n,e){let t=no(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mv(n,e){let t=no(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bv(n,e){n.uniform1iv(this.addr,e)}function Ev(n,e){n.uniform2iv(this.addr,e)}function wv(n,e){n.uniform3iv(this.addr,e)}function Sv(n,e){n.uniform4iv(this.addr,e)}function Tv(n,e){n.uniform1uiv(this.addr,e)}function Av(n,e){n.uniform2uiv(this.addr,e)}function Rv(n,e){n.uniform3uiv(this.addr,e)}function Cv(n,e){n.uniform4uiv(this.addr,e)}function Iv(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bp,r[o])}function Pv(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wp,r[o])}function Lv(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Sp,r[o])}function Dv(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ep,r[o])}function Uv(n){switch(n){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return vv;case 35674:return yv;case 35675:return _v;case 35676:return Mv;case 5124:case 35670:return bv;case 35667:case 35671:return Ev;case 35668:case 35672:return wv;case 35669:case 35673:return Sv;case 5125:return Tv;case 36294:return Av;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}var Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}},Uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function hp(n,e){n.seq.push(e),n.map[e.id]=e}function Fv(n,e,t){let i=n.name,s=i.length;for(Lu.lastIndex=0;;){let r=Lu.exec(i),o=Lu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hp(t,l===void 0?new Du(a,n,e):new Uu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Fu(a),hp(t,u)),t=u}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Fv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function up(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Nv=37297,Bv=0;function Ov(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var dp=new rt;function zv(n){pt._getMatrix(dp,pt.workingColorSpace,n);let e=`mat3( ${dp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ov(n.getShaderSource(e),a)}else return r}function Hv(n,e){let t=zv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kv(n,e){let t;switch(e){case Rf:t="Linear";break;case Cf:t="Reinhard";break;case If:t="Cineon";break;case Pf:t="ACESFilmic";break;case Zc:t="AgX";break;case Df:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new V;function Vv(){pt.getLuminanceCoefficients(Bl);let n=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function Wv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ma(n){return n!==""}function pp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(qv,Zv)}var Yv=new Map;function Zv(n,e){let t=st[e];if(t===void 0){let i=Yv.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nu(t)}var Jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(n){return n.replace(Jv,$v)}function $v(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Kv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===oa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===hf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function jv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case er:case tr:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case tr:e="ENVMAP_MODE_REFRACTION";break}return e}function ey(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yc:e="ENVMAP_BLENDING_MULTIPLY";break;case Tf:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function ty(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ny(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Kv(t),l=jv(t),h=Qv(t),u=ey(t),f=ty(t),d=Gv(t),x=Wv(r),v=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ma).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(m=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?st.tonemapping_pars_fragment:"",t.toneMapping!==es?kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Hv("linearToOutputTexel",t.outputColorSpace),Vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=Nu(o),o=pp(o,t),o=mp(o,t),a=Nu(a),a=pp(a,t),a=mp(a,t),o=gp(o),a=gp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+o,g=M+p+a,b=up(s,s.VERTEX_SHADER,y),E=up(s,s.FRAGMENT_SHADER,g);s.attachShader(v,b),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(S){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(E)||"",D=T.trim(),B=R.trim(),H=P.trim(),L=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,E);else{let U=fp(s,b,"vertex"),k=fp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+U+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||H==="")&&(z=!1);z&&(S.diagnostics={runnable:L,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(E),A=new eo(s,v),w=Xv(s,v)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Nv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var iy=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ou(e),t.set(e,i)),i}},Ou=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};function sy(n,e,t,i,s,r,o){let a=new ko,c=new Bu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,S,T,R){let P=T.fog,D=R.geometry,B=w.isMeshStandardMaterial?T.environment:null,H=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),L=H&&H.mapping===ca?H.image.height:null,z=x[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let U=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,k=U!==void 0?U.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let J,ie,ce,q;if(z){let Je=Fi[z];J=Je.vertexShader,ie=Je.fragmentShader}else J=w.vertexShader,ie=w.fragmentShader,c.update(w),ce=c.getVertexShaderID(w),q=c.getFragmentShaderID(w);let Q=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),be=R.isInstancedMesh===!0,Te=R.isBatchedMesh===!0,Le=!!w.map,Xe=!!w.matcap,N=!!H,W=!!w.aoMap,Z=!!w.lightMap,se=!!w.bumpMap,K=!!w.normalMap,oe=!!w.displacementMap,he=!!w.emissiveMap,de=!!w.metalnessMap,ye=!!w.roughnessMap,Ae=w.anisotropy>0,F=w.clearcoat>0,I=w.dispersion>0,G=w.iridescence>0,$=w.sheen>0,le=w.transmission>0,X=Ae&&!!w.anisotropyMap,me=F&&!!w.clearcoatMap,ue=F&&!!w.clearcoatNormalMap,ne=F&&!!w.clearcoatRoughnessMap,te=G&&!!w.iridescenceMap,ee=G&&!!w.iridescenceThicknessMap,fe=$&&!!w.sheenColorMap,xe=$&&!!w.sheenRoughnessMap,Re=!!w.specularMap,Se=!!w.specularColorMap,Fe=!!w.specularIntensityMap,Y=le&&!!w.transmissionMap,_e=le&&!!w.thicknessMap,Ce=!!w.gradientMap,Ne=!!w.alphaMap,we=w.alphaTest>0,Me=!!w.alphaHash,Ie=!!w.extensions,De=es;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(De=n.toneMapping);let qe={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:J,fragmentShader:ie,defines:w.defines,customVertexShaderID:ce,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Te,batchingColor:Te&&R._colorsTexture!==null,instancing:be,instancingColor:be&&R.instanceColor!==null,instancingMorph:be&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xs,alphaToCoverage:!!w.alphaToCoverage,map:Le,matcap:Xe,envMap:N,envMapMode:N&&H.mapping,envMapCubeUVHeight:L,aoMap:W,lightMap:Z,bumpMap:se,normalMap:K,displacementMap:f&&oe,emissiveMap:he,normalMapObjectSpace:K&&w.normalMapType===Nf,normalMapTangentSpace:K&&w.normalMapType===Dl,metalnessMap:de,roughnessMap:ye,anisotropy:Ae,anisotropyMap:X,clearcoat:F,clearcoatMap:me,clearcoatNormalMap:ue,clearcoatRoughnessMap:ne,dispersion:I,iridescence:G,iridescenceMap:te,iridescenceThicknessMap:ee,sheen:$,sheenColorMap:fe,sheenRoughnessMap:xe,specularMap:Re,specularColorMap:Se,specularIntensityMap:Fe,transmission:le,transmissionMap:Y,thicknessMap:_e,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===Gs&&w.alphaToCoverage===!1,alphaMap:Ne,alphaTest:we,alphaHash:Me,combine:w.combine,mapUv:Le&&v(w.map.channel),aoMapUv:W&&v(w.aoMap.channel),lightMapUv:Z&&v(w.lightMap.channel),bumpMapUv:se&&v(w.bumpMap.channel),normalMapUv:K&&v(w.normalMap.channel),displacementMapUv:oe&&v(w.displacementMap.channel),emissiveMapUv:he&&v(w.emissiveMap.channel),metalnessMapUv:de&&v(w.metalnessMap.channel),roughnessMapUv:ye&&v(w.roughnessMap.channel),anisotropyMapUv:X&&v(w.anisotropyMap.channel),clearcoatMapUv:me&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(w.sheenRoughnessMap.channel),specularMapUv:Re&&v(w.specularMap.channel),specularColorMapUv:Se&&v(w.specularColorMap.channel),specularIntensityMapUv:Fe&&v(w.specularIntensityMap.channel),transmissionMapUv:Y&&v(w.transmissionMap.channel),thicknessMapUv:_e&&v(w.thicknessMap.channel),alphaMapUv:Ne&&v(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(K||Ae),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Le||Ne),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:Le&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===xt,decodeVideoTextureEmissive:he&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===xt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ie&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&w.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let S in w.defines)_.push(S),_.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(M(_,w),y(_,w),_.push(n.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function M(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function g(w){let _=x[w.type],S;if(_){let T=Fi[_];S=Ul.clone(T.uniforms)}else S=w.uniforms;return S}function b(w,_){let S;for(let T=0,R=h.length;T<R;T++){let P=h[T];if(P.cacheKey===_){S=P,++S.usedTimes;break}}return S===void 0&&(S=new ny(n,_,w,r),h.push(S)),S}function E(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:A}}function ry(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function oy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,x,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,x,v,m){let p=o(u,f,d,x,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,x,v,m){let p=o(u,f,d,x,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||oy),i.length>1&&i.sort(f||vp),s.length>1&&s.sort(f||vp)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ay(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new yp,n.set(i,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function cy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ue};break;case"SpotLight":t={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function ly(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var hy=0;function uy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dy(n){let e=new cy,t=ly(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new Ge,o=new Ge;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,x=0,v=0,m=0,p=0,M=0,y=0,g=0,b=0,E=0,C=0;l.sort(uy);for(let w=0,_=l.length;w<_;w++){let S=l[w],T=S.color,R=S.intensity,P=S.distance,D=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=T.r*R,u+=T.g*R,f+=T.b*R;else if(S.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(S.sh.coefficients[B],R);C++}else if(S.isDirectionalLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let H=S.shadow,L=t.get(S);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,i.directionalShadow[d]=L,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=S.shadow.matrix,M++}i.directional[d]=B,d++}else if(S.isSpotLight){let B=e.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(T).multiplyScalar(R),B.distance=P,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,i.spot[v]=B;let H=S.shadow;if(S.map&&(i.spotLightMap[b]=S.map,b++,H.updateMatrices(S),S.castShadow&&E++),i.spotLightMatrix[v]=H.matrix,S.castShadow){let L=t.get(S);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=D,g++}v++}else if(S.isRectAreaLight){let B=e.get(S);B.color.copy(T).multiplyScalar(R),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=B,m++}else if(S.isPointLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){let H=S.shadow,L=t.get(S);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,L.shadowCameraNear=H.camera.near,L.shadowCameraFar=H.camera.far,i.pointShadow[x]=L,i.pointShadowMap[x]=D,i.pointShadowMatrix[x]=S.shadow.matrix,y++}i.point[x]=B,x++}else if(S.isHemisphereLight){let B=e.get(S);B.skyColor.copy(S.color).multiplyScalar(R),B.groundColor.copy(S.groundColor).multiplyScalar(R),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==y||A.numSpotShadows!==g||A.numSpotMaps!==b||A.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,A.directionalLength=d,A.pointLength=x,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=y,A.numSpotShadows=g,A.numSpotMaps=b,A.numLightProbes=C,i.version=hy++)}function c(l,h){let u=0,f=0,d=0,x=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),u++}else if(y.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let g=i.point[f];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let g=i.hemi[v];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function _p(n){let e=new dy(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _p(n),e.set(s,[a])):r>=o.length?(a=new _p(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
}`;function gy(n,e,t){let i=new Gr,s=new Ee,r=new Ee,o=new lt,a=new sa({depthPacking:xu}),c=new Sc,l={},h=t.maxTextureSize,u={[Zi]:cn,[cn]:Zi,[nn]:nn},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:py,fragmentShader:my}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new nt;x.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let p=this.type;this.render=function(E,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),_=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Qi),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let R=p!==Di&&this.type===Di,P=p===Di&&this.type!==Di;for(let D=0,B=E.length;D<B;D++){let H=E[D],L=H.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let z=L.getFrameExtents();if(s.multiply(z),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,L.mapSize.y=r.y)),L.map===null||R===!0||P===!0){let k=this.type!==Di?{minFilter:On,magFilter:On}:{};L.map!==null&&L.map.dispose(),L.map=new zn(s.x,s.y,k),L.map.texture.name=H.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let U=L.getViewportCount();for(let k=0;k<U;k++){let j=L.getViewport(k);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),T.viewport(o),L.updateMatrices(H,k),i=L.getFrustum(),g(C,A,L.camera,H,this.type)}L.isPointLightShadow!==!0&&this.type===Di&&M(L,A),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,_,S)};function M(E,C){let A=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,A,d,v,null)}function y(E,C,A,w){let _=null,S=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)_=S;else if(_=A.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let T=_.uuid,R=C.uuid,P=l[T];P===void 0&&(P={},l[T]=P);let D=P[R];D===void 0&&(D=_.clone(),P[R]=D,C.addEventListener("dispose",b)),_=D}if(_.visible=C.visible,_.wireframe=C.wireframe,w===Di?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let T=n.properties.get(_);T.light=A}return _}function g(E,C,A,w,_){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Di)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let R=e.update(E),P=E.material;if(Array.isArray(P)){let D=R.groups;for(let B=0,H=D.length;B<H;B++){let L=D[B],z=P[L.materialIndex];if(z&&z.visible){let U=y(E,z,w,_);E.onBeforeShadow(n,E,C,A,R,U,L),n.renderBufferDirect(A,null,R,U,E,L),E.onAfterShadow(n,E,C,A,R,U,L)}}}else if(P.visible){let D=y(E,P,w,_);E.onBeforeShadow(n,E,C,A,R,D,null),n.renderBufferDirect(A,null,R,D,E,null),E.onAfterShadow(n,E,C,A,R,D,null)}}let T=E.children;for(let R=0,P=T.length;R<P;R++)g(T[R],C,A,w,_)}function b(E){E.target.removeEventListener("dispose",b);for(let A in l){let w=l[A],_=E.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var xy={[Hc]:kc,[Vc]:Xc,[Gc]:qc,[Ws]:Wc,[kc]:Hc,[Xc]:Vc,[qc]:Gc,[Wc]:Ws};function vy(n,e){function t(){let Y=!1,_e=new lt,Ce=null,Ne=new lt(0,0,0,0);return{setMask:function(we){Ce!==we&&!Y&&(n.colorMask(we,we,we,we),Ce=we)},setLocked:function(we){Y=we},setClear:function(we,Me,Ie,De,qe){qe===!0&&(we*=De,Me*=De,Ie*=De),_e.set(we,Me,Ie,De),Ne.equals(_e)===!1&&(n.clearColor(we,Me,Ie,De),Ne.copy(_e))},reset:function(){Y=!1,Ce=null,Ne.set(-1,0,0,0)}}}function i(){let Y=!1,_e=!1,Ce=null,Ne=null,we=null;return{setReversed:function(Me){if(_e!==Me){let Ie=e.get("EXT_clip_control");Me?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),_e=Me;let De=we;we=null,this.setClear(De)}},getReversed:function(){return _e},setTest:function(Me){Me?Q(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Me){Ce!==Me&&!Y&&(n.depthMask(Me),Ce=Me)},setFunc:function(Me){if(_e&&(Me=xy[Me]),Ne!==Me){switch(Me){case Hc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case Vc:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case Gc:n.depthFunc(n.EQUAL);break;case Wc:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Me}},setLocked:function(Me){Y=Me},setClear:function(Me){we!==Me&&(_e&&(Me=1-Me),n.clearDepth(Me),we=Me)},reset:function(){Y=!1,Ce=null,Ne=null,we=null,_e=!1}}}function s(){let Y=!1,_e=null,Ce=null,Ne=null,we=null,Me=null,Ie=null,De=null,qe=null;return{setTest:function(Je){Y||(Je?Q(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Je){_e!==Je&&!Y&&(n.stencilMask(Je),_e=Je)},setFunc:function(Je,St,Ft){(Ce!==Je||Ne!==St||we!==Ft)&&(n.stencilFunc(Je,St,Ft),Ce=Je,Ne=St,we=Ft)},setOp:function(Je,St,Ft){(Me!==Je||Ie!==St||De!==Ft)&&(n.stencilOp(Je,St,Ft),Me=Je,Ie=St,De=Ft)},setLocked:function(Je){Y=Je},setClear:function(Je){qe!==Je&&(n.clearStencil(Je),qe=Je)},reset:function(){Y=!1,_e=null,Ce=null,Ne=null,we=null,Me=null,Ie=null,De=null,qe=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,v=!1,m=null,p=null,M=null,y=null,g=null,b=null,E=null,C=new Ue(0,0,0),A=0,w=!1,_=null,S=null,T=null,R=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=H>=2);let z=null,U={},k=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),J=new lt().fromArray(k),ie=new lt().fromArray(j);function ce(Y,_e,Ce,Ne){let we=new Uint8Array(4),Me=n.createTexture();n.bindTexture(Y,Me),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Ce;Ie++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(_e+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Me}let q={};q[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Ws),se(!1),K(au),Q(n.CULL_FACE),W(Qi);function Q(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function pe(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function be(Y,_e){return u[Y]!==_e?(n.bindFramebuffer(Y,_e),u[Y]=_e,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_e),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function Te(Y,_e){let Ce=d,Ne=!1;if(Y){Ce=f.get(_e),Ce===void 0&&(Ce=[],f.set(_e,Ce));let we=Y.textures;if(Ce.length!==we.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ie=we.length;Me<Ie;Me++)Ce[Me]=n.COLOR_ATTACHMENT0+Me;Ce.length=we.length,Ne=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(Ce)}function Le(Y){return x!==Y?(n.useProgram(Y),x=Y,!0):!1}let Xe={[Ms]:n.FUNC_ADD,[uf]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};Xe[ff]=n.MIN,Xe[pf]=n.MAX;let N={[mf]:n.ZERO,[gf]:n.ONE,[Oc]:n.SRC_COLOR,[hc]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[zc]:n.DST_COLOR,[vf]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[yf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[wf]:n.CONSTANT_ALPHA,[Sf]:n.ONE_MINUS_CONSTANT_ALPHA};function W(Y,_e,Ce,Ne,we,Me,Ie,De,qe,Je){if(Y===Qi){v===!0&&(pe(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),Y!==Bc){if(Y!==m||Je!==w){if((p!==Ms||g!==Ms)&&(n.blendEquation(n.FUNC_ADD),p=Ms,g=Ms),Je)switch(Y){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,y=null,b=null,E=null,C.set(0,0,0),A=0,m=Y,w=Je}return}we=we||_e,Me=Me||Ce,Ie=Ie||Ne,(_e!==p||we!==g)&&(n.blendEquationSeparate(Xe[_e],Xe[we]),p=_e,g=we),(Ce!==M||Ne!==y||Me!==b||Ie!==E)&&(n.blendFuncSeparate(N[Ce],N[Ne],N[Me],N[Ie]),M=Ce,y=Ne,b=Me,E=Ie),(De.equals(C)===!1||qe!==A)&&(n.blendColor(De.r,De.g,De.b,qe),C.copy(De),A=qe),m=Y,w=!1}function Z(Y,_e){Y.side===nn?pe(n.CULL_FACE):Q(n.CULL_FACE);let Ce=Y.side===cn;_e&&(Ce=!Ce),se(Ce),Y.blending===Gs&&Y.transparent===!1?W(Qi):W(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ne=Y.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),he(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(Y){_!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),_=Y)}function K(Y){Y!==cf?(Q(n.CULL_FACE),Y!==S&&(Y===au?n.cullFace(n.BACK):Y===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),S=Y}function oe(Y){Y!==T&&(B&&n.lineWidth(Y),T=Y)}function he(Y,_e,Ce){Y?(Q(n.POLYGON_OFFSET_FILL),(R!==_e||P!==Ce)&&(n.polygonOffset(_e,Ce),R=_e,P=Ce)):pe(n.POLYGON_OFFSET_FILL)}function de(Y){Y?Q(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function ye(Y){Y===void 0&&(Y=n.TEXTURE0+D-1),z!==Y&&(n.activeTexture(Y),z=Y)}function Ae(Y,_e,Ce){Ce===void 0&&(z===null?Ce=n.TEXTURE0+D-1:Ce=z);let Ne=U[Ce];Ne===void 0&&(Ne={type:void 0,texture:void 0},U[Ce]=Ne),(Ne.type!==Y||Ne.texture!==_e)&&(z!==Ce&&(n.activeTexture(Ce),z=Ce),n.bindTexture(Y,_e||q[Y]),Ne.type=Y,Ne.texture=_e)}function F(){let Y=U[z];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{n.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(){try{n.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{n.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{n.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function te(){try{n.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{n.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(Y){J.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function xe(Y){ie.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),ie.copy(Y))}function Re(Y,_e){let Ce=l.get(_e);Ce===void 0&&(Ce=new WeakMap,l.set(_e,Ce));let Ne=Ce.get(Y);Ne===void 0&&(Ne=n.getUniformBlockIndex(_e,Y.name),Ce.set(Y,Ne))}function Se(Y,_e){let Ne=l.get(_e).get(Y);c.get(_e)!==Ne&&(n.uniformBlockBinding(_e,Ne,Y.__bindingPointIndex),c.set(_e,Ne))}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,U={},u={},f=new WeakMap,d=[],x=null,v=!1,m=null,p=null,M=null,y=null,g=null,b=null,E=null,C=new Ue(0,0,0),A=0,w=!1,_=null,S=null,T=null,R=null,P=null,J.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:pe,bindFramebuffer:be,drawBuffers:Te,useProgram:Le,setBlending:W,setMaterial:Z,setFlipSided:se,setCullFace:K,setLineWidth:oe,setPolygonOffset:he,setScissorTest:de,activeTexture:ye,bindTexture:Ae,unbindTexture:F,compressedTexImage2D:I,compressedTexImage3D:G,texImage2D:te,texImage3D:ee,updateUBOMapping:Re,uniformBlockBinding:Se,texStorage2D:ue,texStorage3D:ne,texSubImage2D:$,texSubImage3D:le,compressedTexSubImage2D:X,compressedTexSubImage3D:me,scissor:fe,viewport:xe,reset:Fe}}function yy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,I){return d?new OffscreenCanvas(F,I):zo("canvas")}function v(F,I,G){let $=1,le=Ae(F);if((le.width>G||le.height>G)&&($=G/Math.max(le.width,le.height)),$<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let X=Math.floor($*le.width),me=Math.floor($*le.height);u===void 0&&(u=x(X,me));let ue=I?x(X,me):u;return ue.width=X,ue.height=me,ue.getContext("2d").drawImage(F,0,0,X,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+X+"x"+me+")."),ue}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,I,G,$,le=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let X=I;if(I===n.RED&&(G===n.FLOAT&&(X=n.R32F),G===n.HALF_FLOAT&&(X=n.R16F),G===n.UNSIGNED_BYTE&&(X=n.R8)),I===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.R8UI),G===n.UNSIGNED_SHORT&&(X=n.R16UI),G===n.UNSIGNED_INT&&(X=n.R32UI),G===n.BYTE&&(X=n.R8I),G===n.SHORT&&(X=n.R16I),G===n.INT&&(X=n.R32I)),I===n.RG&&(G===n.FLOAT&&(X=n.RG32F),G===n.HALF_FLOAT&&(X=n.RG16F),G===n.UNSIGNED_BYTE&&(X=n.RG8)),I===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RG8UI),G===n.UNSIGNED_SHORT&&(X=n.RG16UI),G===n.UNSIGNED_INT&&(X=n.RG32UI),G===n.BYTE&&(X=n.RG8I),G===n.SHORT&&(X=n.RG16I),G===n.INT&&(X=n.RG32I)),I===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGB8UI),G===n.UNSIGNED_SHORT&&(X=n.RGB16UI),G===n.UNSIGNED_INT&&(X=n.RGB32UI),G===n.BYTE&&(X=n.RGB8I),G===n.SHORT&&(X=n.RGB16I),G===n.INT&&(X=n.RGB32I)),I===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),G===n.UNSIGNED_INT&&(X=n.RGBA32UI),G===n.BYTE&&(X=n.RGBA8I),G===n.SHORT&&(X=n.RGBA16I),G===n.INT&&(X=n.RGBA32I)),I===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),I===n.RGBA){let me=le?Bo:pt.getTransfer($);G===n.FLOAT&&(X=n.RGBA32F),G===n.HALF_FLOAT&&(X=n.RGBA16F),G===n.UNSIGNED_BYTE&&(X=me===xt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function g(F,I){let G;return F?I===null||I===ws||I===Jr?G=n.DEPTH24_STENCIL8:I===Ei?G=n.DEPTH32F_STENCIL8:I===Zr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ws||I===Jr?G=n.DEPTH_COMPONENT24:I===Ei?G=n.DEPTH_COMPONENT32F:I===Zr&&(G=n.DEPTH_COMPONENT16),G}function b(F,I){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==On&&F.minFilter!==Mt?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function E(F){let I=F.target;I.removeEventListener("dispose",E),A(I),I.isVideoTexture&&h.delete(I)}function C(F){let I=F.target;I.removeEventListener("dispose",C),_(I)}function A(F){let I=i.get(F);if(I.__webglInit===void 0)return;let G=F.source,$=f.get(G);if($){let le=$[I.__cacheKey];le.usedTimes--,le.usedTimes===0&&w(F),Object.keys($).length===0&&f.delete(G)}i.remove(F)}function w(F){let I=i.get(F);n.deleteTexture(I.__webglTexture);let G=F.source,$=f.get(G);delete $[I.__cacheKey],o.memory.textures--}function _(F){let I=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(I.__webglFramebuffer[$]))for(let le=0;le<I.__webglFramebuffer[$].length;le++)n.deleteFramebuffer(I.__webglFramebuffer[$][le]);else n.deleteFramebuffer(I.__webglFramebuffer[$]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[$])}else{if(Array.isArray(I.__webglFramebuffer))for(let $=0;$<I.__webglFramebuffer.length;$++)n.deleteFramebuffer(I.__webglFramebuffer[$]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let $=0;$<I.__webglColorRenderbuffer.length;$++)I.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[$]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let G=F.textures;for(let $=0,le=G.length;$<le;$++){let X=i.get(G[$]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(G[$])}i.remove(F)}let S=0;function T(){S=0}function R(){let F=S;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),S+=1,F}function P(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function D(F,I){let G=i.get(F);if(F.isVideoTexture&&de(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&G.__version!==F.version){let $=F.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,F,I);return}}else F.isExternalTexture&&(G.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+I)}function B(F,I){let G=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){q(G,F,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+I)}function H(F,I){let G=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){q(G,F,I);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+I)}function L(F,I){let G=i.get(F);if(F.version>0&&G.__version!==F.version){Q(G,F,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+I)}let z={[Dt]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},U={[On]:n.NEAREST,[Uf]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Mt]:n.LINEAR,[Kc]:n.LINEAR_MIPMAP_NEAREST,[Ut]:n.LINEAR_MIPMAP_LINEAR},k={[Bf]:n.NEVER,[Gf]:n.ALWAYS,[Of]:n.LESS,[vu]:n.LEQUAL,[zf]:n.EQUAL,[Vf]:n.GEQUAL,[Hf]:n.GREATER,[kf]:n.NOTEQUAL};function j(F,I){if(I.type===Ei&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Mt||I.magFilter===Kc||I.magFilter===la||I.magFilter===Ut||I.minFilter===Mt||I.minFilter===Kc||I.minFilter===la||I.minFilter===Ut)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,z[I.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,U[I.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,U[I.minFilter]),I.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,k[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===On||I.minFilter!==la&&I.minFilter!==Ut||I.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function J(F,I){let G=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",E));let $=I.source,le=f.get($);le===void 0&&(le={},f.set($,le));let X=P(I);if(X!==F.__cacheKey){le[X]===void 0&&(le[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[X].usedTimes++;let me=le[F.__cacheKey];me!==void 0&&(le[F.__cacheKey].usedTimes--,me.usedTimes===0&&w(I)),F.__cacheKey=X,F.__webglTexture=le[X].texture}return G}function ie(F,I,G){return Math.floor(Math.floor(F/G)/I)}function ce(F,I,G,$){let X=F.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,G,$,I.data);else{X.sort((ee,fe)=>ee.start-fe.start);let me=0;for(let ee=1;ee<X.length;ee++){let fe=X[me],xe=X[ee],Re=fe.start+fe.count,Se=ie(xe.start,I.width,4),Fe=ie(fe.start,I.width,4);xe.start<=Re+1&&Se===Fe&&ie(xe.start+xe.count-1,I.width,4)===Se?fe.count=Math.max(fe.count,xe.start+xe.count-fe.start):(++me,X[me]=xe)}X.length=me+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),ne=n.getParameter(n.UNPACK_SKIP_PIXELS),te=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ee=0,fe=X.length;ee<fe;ee++){let xe=X[ee],Re=Math.floor(xe.start/4),Se=Math.ceil(xe.count/4),Fe=Re%I.width,Y=Math.floor(Re/I.width),_e=Se,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(n.TEXTURE_2D,0,Fe,Y,_e,Ce,G,$,I.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,te)}}function q(F,I,G){let $=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&($=n.TEXTURE_3D);let le=J(F,I),X=I.source;t.bindTexture($,F.__webglTexture,n.TEXTURE0+G);let me=i.get(X);if(X.version!==me.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let ue=pt.getPrimaries(pt.workingColorSpace),ne=I.colorSpace===ts?null:pt.getPrimaries(I.colorSpace),te=I.colorSpace===ts||ue===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ee=v(I.image,!1,s.maxTextureSize);ee=ye(I,ee);let fe=r.convert(I.format,I.colorSpace),xe=r.convert(I.type),Re=y(I.internalFormat,fe,xe,I.colorSpace,I.isVideoTexture);j($,I);let Se,Fe=I.mipmaps,Y=I.isVideoTexture!==!0,_e=me.__version===void 0||le===!0,Ce=X.dataReady,Ne=b(I,ee);if(I.isDepthTexture)Re=g(I.format===$r,I.type),_e&&(Y?t.texStorage2D(n.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,fe,xe,null));else if(I.isDataTexture)if(Fe.length>0){Y&&_e&&t.texStorage2D(n.TEXTURE_2D,Ne,Re,Fe[0].width,Fe[0].height);for(let we=0,Me=Fe.length;we<Me;we++)Se=Fe[we],Y?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,xe,Se.data):t.texImage2D(n.TEXTURE_2D,we,Re,Se.width,Se.height,0,fe,xe,Se.data);I.generateMipmaps=!1}else Y?(_e&&t.texStorage2D(n.TEXTURE_2D,Ne,Re,ee.width,ee.height),Ce&&ce(I,ee,fe,xe)):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,fe,xe,ee.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Y&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Re,Fe[0].width,Fe[0].height,ee.depth);for(let we=0,Me=Fe.length;we<Me;we++)if(Se=Fe[we],I.format!==ai)if(fe!==null)if(Y){if(Ce)if(I.layerUpdates.size>0){let Ie=Tu(Se.width,Se.height,I.format,I.type);for(let De of I.layerUpdates){let qe=Se.data.subarray(De*Ie/Se.data.BYTES_PER_ELEMENT,(De+1)*Ie/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,De,Se.width,Se.height,1,fe,qe)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,ee.depth,fe,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,Re,Se.width,Se.height,ee.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,ee.depth,fe,xe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,Re,Se.width,Se.height,ee.depth,0,fe,xe,Se.data)}else{Y&&_e&&t.texStorage2D(n.TEXTURE_2D,Ne,Re,Fe[0].width,Fe[0].height);for(let we=0,Me=Fe.length;we<Me;we++)Se=Fe[we],I.format!==ai?fe!==null?Y?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,we,Re,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Se.width,Se.height,fe,xe,Se.data):t.texImage2D(n.TEXTURE_2D,we,Re,Se.width,Se.height,0,fe,xe,Se.data)}else if(I.isDataArrayTexture)if(Y){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Re,ee.width,ee.height,ee.depth),Ce)if(I.layerUpdates.size>0){let we=Tu(ee.width,ee.height,I.format,I.type);for(let Me of I.layerUpdates){let Ie=ee.data.subarray(Me*we/ee.data.BYTES_PER_ELEMENT,(Me+1)*we/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,ee.width,ee.height,1,fe,xe,Ie)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,xe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,fe,xe,ee.data);else if(I.isData3DTexture)Y?(_e&&t.texStorage3D(n.TEXTURE_3D,Ne,Re,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,xe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,fe,xe,ee.data);else if(I.isFramebufferTexture){if(_e)if(Y)t.texStorage2D(n.TEXTURE_2D,Ne,Re,ee.width,ee.height);else{let we=ee.width,Me=ee.height;for(let Ie=0;Ie<Ne;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Re,we,Me,0,fe,xe,null),we>>=1,Me>>=1}}else if(Fe.length>0){if(Y&&_e){let we=Ae(Fe[0]);t.texStorage2D(n.TEXTURE_2D,Ne,Re,we.width,we.height)}for(let we=0,Me=Fe.length;we<Me;we++)Se=Fe[we],Y?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,fe,xe,Se):t.texImage2D(n.TEXTURE_2D,we,Re,fe,xe,Se);I.generateMipmaps=!1}else if(Y){if(_e){let we=Ae(ee);t.texStorage2D(n.TEXTURE_2D,Ne,Re,we.width,we.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,xe,ee)}else t.texImage2D(n.TEXTURE_2D,0,Re,fe,xe,ee);m(I)&&p($),me.__version=X.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function Q(F,I,G){if(I.image.length!==6)return;let $=J(F,I),le=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+G);let X=i.get(le);if(le.version!==X.__version||$===!0){t.activeTexture(n.TEXTURE0+G);let me=pt.getPrimaries(pt.workingColorSpace),ue=I.colorSpace===ts?null:pt.getPrimaries(I.colorSpace),ne=I.colorSpace===ts||me===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=I.isCompressedTexture||I.image[0].isCompressedTexture,ee=I.image[0]&&I.image[0].isDataTexture,fe=[];for(let Me=0;Me<6;Me++)!te&&!ee?fe[Me]=v(I.image[Me],!0,s.maxCubemapSize):fe[Me]=ee?I.image[Me].image:I.image[Me],fe[Me]=ye(I,fe[Me]);let xe=fe[0],Re=r.convert(I.format,I.colorSpace),Se=r.convert(I.type),Fe=y(I.internalFormat,Re,Se,I.colorSpace),Y=I.isVideoTexture!==!0,_e=X.__version===void 0||$===!0,Ce=le.dataReady,Ne=b(I,xe);j(n.TEXTURE_CUBE_MAP,I);let we;if(te){Y&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Fe,xe.width,xe.height);for(let Me=0;Me<6;Me++){we=fe[Me].mipmaps;for(let Ie=0;Ie<we.length;Ie++){let De=we[Ie];I.format!==ai?Re!==null?Y?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,0,0,De.width,De.height,Re,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,Fe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,0,0,De.width,De.height,Re,Se,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,Fe,De.width,De.height,0,Re,Se,De.data)}}}else{if(we=I.mipmaps,Y&&_e){we.length>0&&Ne++;let Me=Ae(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Fe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ee){Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe[Me].width,fe[Me].height,Re,Se,fe[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Fe,fe[Me].width,fe[Me].height,0,Re,Se,fe[Me].data);for(let Ie=0;Ie<we.length;Ie++){let qe=we[Ie].image[Me].image;Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,0,0,qe.width,qe.height,Re,Se,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,Fe,qe.width,qe.height,0,Re,Se,qe.data)}}else{Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Re,Se,fe[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Fe,Re,Se,fe[Me]);for(let Ie=0;Ie<we.length;Ie++){let De=we[Ie];Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,0,0,Re,Se,De.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,Fe,Re,Se,De.image[Me])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),X.__version=le.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function pe(F,I,G,$,le,X){let me=r.convert(G.format,G.colorSpace),ue=r.convert(G.type),ne=y(G.internalFormat,me,ue,G.colorSpace),te=i.get(I),ee=i.get(G);if(ee.__renderTarget=I,!te.__hasExternalTextures){let fe=Math.max(1,I.width>>X),xe=Math.max(1,I.height>>X);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,X,ne,fe,xe,I.depth,0,me,ue,null):t.texImage2D(le,X,ne,fe,xe,0,me,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),he(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,le,ee.__webglTexture,0,oe(I)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,le,ee.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(F,I,G){if(n.bindRenderbuffer(n.RENDERBUFFER,F),I.depthBuffer){let $=I.depthTexture,le=$&&$.isDepthTexture?$.type:null,X=g(I.stencilBuffer,le),me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=oe(I);he(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,X,I.width,I.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,X,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,X,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,F)}else{let $=I.textures;for(let le=0;le<$.length;le++){let X=$[le],me=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),ne=y(X.internalFormat,me,ue,X.colorSpace),te=oe(I);G&&he(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,ne,I.width,I.height):he(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(I.depthTexture);$.__renderTarget=I,(!$.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let le=$.__webglTexture,X=oe(I);if(I.depthTexture.format===Br)he(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(I.depthTexture.format===$r)he(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Le(F){let I=i.get(F),G=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let $=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),$){let le=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,$.removeEventListener("dispose",le)};$.addEventListener("dispose",le),I.__depthDisposeCallback=le}I.__boundDepthTexture=$}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=F.texture.mipmaps;$&&$.length>0?Te(I.__webglFramebuffer[0],F):Te(I.__webglFramebuffer,F)}else if(G){I.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[$]),I.__webglDepthbuffer[$]===void 0)I.__webglDepthbuffer[$]=n.createRenderbuffer(),be(I.__webglDepthbuffer[$],F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}else{let $=F.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),be(I.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(F,I,G){let $=i.get(F);I!==void 0&&pe($.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Le(F)}function N(F){let I=F.texture,G=i.get(F),$=i.get(I);F.addEventListener("dispose",C);let le=F.textures,X=F.isWebGLCubeRenderTarget===!0,me=le.length>1;if(me||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=I.version,o.memory.textures++),X){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let ne=0;ne<I.mipmaps.length;ne++)G.__webglFramebuffer[ue][ne]=n.createFramebuffer()}else G.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<I.mipmaps.length;ue++)G.__webglFramebuffer[ue]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(me)for(let ue=0,ne=le.length;ue<ne;ue++){let te=i.get(le[ue]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&he(F)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let ne=le[ue];G.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);let te=r.convert(ne.format,ne.colorSpace),ee=r.convert(ne.type),fe=y(ne.internalFormat,te,ee,ne.colorSpace,F.isXRRenderTarget===!0),xe=oe(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,fe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),be(G.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),j(n.TEXTURE_CUBE_MAP,I);for(let ue=0;ue<6;ue++)if(I.mipmaps&&I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)pe(G.__webglFramebuffer[ue][ne],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne);else pe(G.__webglFramebuffer[ue],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(I)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ue=0,ne=le.length;ue<ne;ue++){let te=le[ue],ee=i.get(te),fe=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(fe=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),j(fe,te),pe(G.__webglFramebuffer,F,te,n.COLOR_ATTACHMENT0+ue,fe,0),m(te)&&p(fe)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,$.__webglTexture),j(ue,I),I.mipmaps&&I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)pe(G.__webglFramebuffer[ne],F,I,n.COLOR_ATTACHMENT0,ue,ne);else pe(G.__webglFramebuffer,F,I,n.COLOR_ATTACHMENT0,ue,0);m(I)&&p(ue),t.unbindTexture()}F.depthBuffer&&Le(F)}function W(F){let I=F.textures;for(let G=0,$=I.length;G<$;G++){let le=I[G];if(m(le)){let X=M(F),me=i.get(le).__webglTexture;t.bindTexture(X,me),p(X),t.unbindTexture()}}}let Z=[],se=[];function K(F){if(F.samples>0){if(he(F)===!1){let I=F.textures,G=F.width,$=F.height,le=n.COLOR_BUFFER_BIT,X=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(F),ue=I.length>1;if(ue)for(let te=0;te<I.length;te++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let ne=F.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let te=0;te<I.length;te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[te]);let ee=i.get(I[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,G,$,0,0,G,$,le,n.NEAREST),c===!0&&(Z.length=0,se.length=0,Z.push(n.COLOR_ATTACHMENT0+te),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Z.push(X),se.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let te=0;te<I.length;te++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,me.__webglColorRenderbuffer[te]);let ee=i.get(I[te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function oe(F){return Math.min(s.maxSamples,F.samples)}function he(F){let I=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function de(F){let I=o.render.frame;h.get(F)!==I&&(h.set(F,I),F.update())}function ye(F,I){let G=F.colorSpace,$=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||G!==Xs&&G!==ts&&(pt.getTransfer(G)===xt?($!==ai||le!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),I}function Ae(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=T,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=L,this.rebindTextures=Xe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=he}function _y(n,e){function t(i,s=ts){let r,o=pt.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===el)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uu)return n.BYTE;if(i===du)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===ws)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===ai)return n.RGBA;if(i===Br)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===tl)return n.RED;if(i===nl)return n.RED_INTEGER;if(i===Kr)return n.RG;if(i===il)return n.RG_INTEGER;if(i===sl)return n.RGBA_INTEGER;if(i===ha||i===ua||i===da||i===fa)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===ol||i===al||i===cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===hl||i===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===hl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ul)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml||i===bl||i===El||i===wl||i===Sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Il||i===Pl||i===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:My,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null,v=typeof XRWebGLBinding<"u",m=new zu,p={},M=t.getContextAttributes(),y=null,g=null,b=[],E=[],C=new Ee,A=null,w=new Gt;w.viewport=new lt;let _=new Gt;_.viewport=new lt;let S=[w,_],T=new Nc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=b[q];return Q===void 0&&(Q=new kr,b[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=b[q];return Q===void 0&&(Q=new kr,b[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=b[q];return Q===void 0&&(Q=new kr,b[q]=Q),Q.getHandSpace()};function D(q){let Q=E.indexOf(q.inputSource);if(Q===-1)return;let pe=b[Q];pe!==void 0&&(pe.update(q.inputSource,q.frame,l||o),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let q=0;q<b.length;q++){let Q=E[q];Q!==null&&(E[q]=null,b[q].disconnect(Q))}R=null,P=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(y),d=null,f=null,u=null,s=null,g=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,be=null,Te=null;M.depth&&(Te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?$r:Br,be=M.stencil?Jr:ws);let Le={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new zn(f.textureWidth,f.textureHeight,{format:ai,type:bi,depthTexture:new qo(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new zn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(q){for(let Q=0;Q<q.removed.length;Q++){let pe=q.removed[Q],be=E.indexOf(pe);be>=0&&(E[be]=null,b[be].disconnect(pe))}for(let Q=0;Q<q.added.length;Q++){let pe=q.added[Q],be=E.indexOf(pe);if(be===-1){for(let Le=0;Le<b.length;Le++)if(Le>=E.length){E.push(pe),be=Le;break}else if(E[Le]===null){E[Le]=pe,be=Le;break}if(be===-1)break}let Te=b[be];Te&&Te.connect(pe)}}let L=new V,z=new V;function U(q,Q,pe){L.setFromMatrixPosition(Q.matrixWorld),z.setFromMatrixPosition(pe.matrixWorld);let be=L.distanceTo(z),Te=Q.projectionMatrix.elements,Le=pe.projectionMatrix.elements,Xe=Te[14]/(Te[10]-1),N=Te[14]/(Te[10]+1),W=(Te[9]+1)/Te[5],Z=(Te[9]-1)/Te[5],se=(Te[8]-1)/Te[0],K=(Le[8]+1)/Le[0],oe=Xe*se,he=Xe*K,de=be/(-se+K),ye=de*-se;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ye),q.translateZ(de),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Te[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ae=Xe+de,F=N+de,I=oe-ye,G=he+(be-ye),$=W*N/F*Ae,le=Z*N/F*Ae;q.projectionMatrix.makePerspective(I,G,$,le,Ae,F),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function k(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,pe=q.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),T.near=_.near=w.near=Q,T.far=_.far=w.far=pe,(R!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,P=T.far),T.layers.mask=q.layers.mask|6,w.layers.mask=T.layers.mask&3,_.layers.mask=T.layers.mask&5;let be=q.parent,Te=T.cameras;k(T,be);for(let Le=0;Le<Te.length;Le++)k(Te[Le],be);Te.length===2?U(T,w,_):T.projectionMatrix.copy(w.projectionMatrix),j(q,T,be)};function j(q,Q,pe){pe===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Or*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(q){return p[q]};let J=null;function ie(q,Q){if(h=Q.getViewerPose(l||o),x=Q,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let be=!1;pe.length!==T.cameras.length&&(T.cameras.length=0,be=!0);for(let N=0;N<pe.length;N++){let W=pe[N],Z=null;if(d!==null)Z=d.getViewport(W);else{let K=u.getViewSubImage(f,W);Z=K.viewport,N===0&&(e.setRenderTargetTextures(g,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(g))}let se=S[N];se===void 0&&(se=new Gt,se.layers.enable(N),se.viewport=new lt,S[N]=se),se.matrix.fromArray(W.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(W.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Z.x,Z.y,Z.width,Z.height),N===0&&(T.matrix.copy(se.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),be===!0&&T.cameras.push(se)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let N=u.getDepthInformation(pe[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<pe.length;N++){let W=pe[N].camera;if(W){let Z=p[W];Z||(Z=new Yo,p[W]=Z);let se=u.getCameraImage(W);Z.sourceTexture=se}}}}for(let pe=0;pe<b.length;pe++){let be=E[pe],Te=b[pe];be!==null&&Te!==void 0&&Te.update(be,Q,l||o)}J&&J(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ce=new Mp;ce.setAnimationLoop(ie),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},rr=new xn,Ey=new Ge;function wy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,g=M.envMapRotation;y&&(m.envMap.value=y,rr.copy(g),rr.x*=-1,rr.y*=-1,rr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(rr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let g=y.program;i.uniformBlockBinding(M,g)}function l(M,y){let g=s[M.id];g===void 0&&(x(M),g=h(M),s[M.id]=g,M.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(M,b);let E=e.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){let y=u();M.__bindingPointIndex=y;let g=n.createBuffer(),b=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,g),g}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],g=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,C=g.length;E<C;E++){let A=Array.isArray(g[E])?g[E]:[g[E]];for(let w=0,_=A.length;w<_;w++){let S=A[w];if(d(S,E,w,b)===!0){let T=S.__offset,R=Array.isArray(S.value)?S.value:[S.value],P=0;for(let D=0;D<R.length;D++){let B=R[D],H=v(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,T+P,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,P),P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,y,g,b){let E=M.value,C=y+"_"+g;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{let A=b[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function x(M){let y=M.uniforms,g=0,b=16;for(let C=0,A=y.length;C<A;C++){let w=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,S=w.length;_<S;_++){let T=w[_],R=Array.isArray(T.value)?T.value:[T.value];for(let P=0,D=R.length;P<D;P++){let B=R[P],H=v(B),L=g%b,z=L%H.boundary,U=L+z;g+=z,U!==0&&b-U<H.storage&&(g+=b-U),T.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=g,g+=H.storage}}}let E=g%b;return E>0&&(g+=b-E),M.__size=g,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ol=class{constructor(e={}){let{canvas:t=Wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,b=!1;this._outputColorSpace=It;let E=0,C=0,A=null,w=-1,_=null,S=new lt,T=new lt,R=null,P=new Ue(0),D=0,B=t.width,H=t.height,L=1,z=null,U=null,k=new lt(0,0,B,H),j=new lt(0,0,B,H),J=!1,ie=new Gr,ce=!1,q=!1,Q=new Ge,pe=new V,be=new lt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Xe(){return A===null?L:1}let N=i;function W(O,re){return t.getContext(O,re)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let re="webgl2";if(N=W(re,O),N===null)throw W(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Z,se,K,oe,he,de,ye,Ae,F,I,G,$,le,X,me,ue,ne,te,ee,fe,xe,Re,Se,Fe;function Y(){Z=new G2(N),Z.init(),Re=new _y(N,Z),se=new N2(N,Z,e,Re),K=new vy(N,Z),se.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),oe=new q2(N),he=new ry,de=new yy(N,Z,K,he,se,Re,oe),ye=new O2(g),Ae=new V2(g),F=new j1(N),Se=new U2(N,F),I=new W2(N,F,oe,Se),G=new Z2(N,I,F,oe),ee=new Y2(N,se,de),ue=new B2(he),$=new sy(g,ye,Ae,Z,se,Se,ue),le=new wy(g,he),X=new ay,me=new fy(Z),te=new D2(g,ye,Ae,K,G,d,c),ne=new gy(g,G,se),Fe=new Sy(N,oe,se,K),fe=new F2(N,Z,oe),xe=new X2(N,Z,oe),oe.programs=$.programs,g.capabilities=se,g.extensions=Z,g.properties=he,g.renderLists=X,g.shadowMap=ne,g.state=K,g.info=oe}Y();let _e=new Hu(g,N);this.xr=_e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let O=Z.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Z.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(O){O!==void 0&&(L=O,this.setSize(B,H,!1))},this.getSize=function(O){return O.set(B,H)},this.setSize=function(O,re,ge=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=O,H=re,t.width=Math.floor(O*L),t.height=Math.floor(re*L),ge===!0&&(t.style.width=O+"px",t.style.height=re+"px"),this.setViewport(0,0,O,re)},this.getDrawingBufferSize=function(O){return O.set(B*L,H*L).floor()},this.setDrawingBufferSize=function(O,re,ge){B=O,H=re,L=ge,t.width=Math.floor(O*ge),t.height=Math.floor(re*ge),this.setViewport(0,0,O,re)},this.getCurrentViewport=function(O){return O.copy(S)},this.getViewport=function(O){return O.copy(k)},this.setViewport=function(O,re,ge,ve){O.isVector4?k.set(O.x,O.y,O.z,O.w):k.set(O,re,ge,ve),K.viewport(S.copy(k).multiplyScalar(L).round())},this.getScissor=function(O){return O.copy(j)},this.setScissor=function(O,re,ge,ve){O.isVector4?j.set(O.x,O.y,O.z,O.w):j.set(O,re,ge,ve),K.scissor(T.copy(j).multiplyScalar(L).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(O){K.setScissorTest(J=O)},this.setOpaqueSort=function(O){z=O},this.setTransparentSort=function(O){U=O},this.getClearColor=function(O){return O.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(O=!0,re=!0,ge=!0){let ve=0;if(O){let ae=!1;if(A!==null){let Pe=A.texture.format;ae=Pe===sl||Pe===il||Pe===nl}if(ae){let Pe=A.texture.type,ze=Pe===bi||Pe===ws||Pe===Zr||Pe===Jr||Pe===Qc||Pe===el,We=te.getClearColor(),Ve=te.getClearAlpha(),je=We.r,et=We.g,Ze=We.b;ze?(x[0]=je,x[1]=et,x[2]=Ze,x[3]=Ve,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=je,v[1]=et,v[2]=Ze,v[3]=Ve,N.clearBufferiv(N.COLOR,0,v))}else ve|=N.COLOR_BUFFER_BIT}re&&(ve|=N.DEPTH_BUFFER_BIT),ge&&(ve|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",we,!1),te.dispose(),X.dispose(),me.dispose(),he.dispose(),ye.dispose(),Ae.dispose(),G.dispose(),Se.dispose(),Fe.dispose(),$.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ft),_e.removeEventListener("sessionend",mi),ti.stop()};function Ce(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let O=oe.autoReset,re=ne.enabled,ge=ne.autoUpdate,ve=ne.needsUpdate,ae=ne.type;Y(),oe.autoReset=O,ne.enabled=re,ne.autoUpdate=ge,ne.needsUpdate=ve,ne.type=ae}function we(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Me(O){let re=O.target;re.removeEventListener("dispose",Me),Ie(re)}function Ie(O){De(O),he.remove(O)}function De(O){let re=he.get(O).programs;re!==void 0&&(re.forEach(function(ge){$.releaseProgram(ge)}),O.isShaderMaterial&&$.releaseShaderCache(O))}this.renderBufferDirect=function(O,re,ge,ve,ae,Pe){re===null&&(re=Te);let ze=ae.isMesh&&ae.matrixWorld.determinant()<0,We=gm(O,re,ge,ve,ae);K.setMaterial(ve,ze);let Ve=ge.index,je=1;if(ve.wireframe===!0){if(Ve=I.getWireframeAttribute(ge),Ve===void 0)return;je=2}let et=ge.drawRange,Ze=ge.attributes.position,ut=et.start*je,_t=(et.start+et.count)*je;Pe!==null&&(ut=Math.max(ut,Pe.start*je),_t=Math.min(_t,(Pe.start+Pe.count)*je)),Ve!==null?(ut=Math.max(ut,0),_t=Math.min(_t,Ve.count)):Ze!=null&&(ut=Math.max(ut,0),_t=Math.min(_t,Ze.count));let Vt=_t-ut;if(Vt<0||Vt===1/0)return;Se.setup(ae,ve,We,ge,Ve);let Rt,bt=fe;if(Ve!==null&&(Rt=F.get(Ve),bt=xe,bt.setIndex(Rt)),ae.isMesh)ve.wireframe===!0?(K.setLineWidth(ve.wireframeLinewidth*Xe()),bt.setMode(N.LINES)):bt.setMode(N.TRIANGLES);else if(ae.isLine){let Ke=ve.linewidth;Ke===void 0&&(Ke=1),K.setLineWidth(Ke*Xe()),ae.isLineSegments?bt.setMode(N.LINES):ae.isLineLoop?bt.setMode(N.LINE_LOOP):bt.setMode(N.LINE_STRIP)}else ae.isPoints?bt.setMode(N.POINTS):ae.isSprite&&bt.setMode(N.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))bt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Ke=ae._multiDrawStarts,Nt=ae._multiDrawCounts,mt=ae._multiDrawCount,Xn=Ve?F.get(Ve).bytesPerElement:1,Mr=he.get(ve).currentProgram.getUniforms();for(let qn=0;qn<mt;qn++)Mr.setValue(N,"_gl_DrawID",qn),bt.render(Ke[qn]/Xn,Nt[qn])}else if(ae.isInstancedMesh)bt.renderInstances(ut,Vt,ae.count);else if(ge.isInstancedBufferGeometry){let Ke=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Nt=Math.min(ge.instanceCount,Ke);bt.renderInstances(ut,Vt,Nt)}else bt.render(ut,Vt)};function qe(O,re,ge){O.transparent===!0&&O.side===nn&&O.forceSinglePass===!1?(O.side=cn,O.needsUpdate=!0,Ha(O,re,ge),O.side=Zi,O.needsUpdate=!0,Ha(O,re,ge),O.side=nn):Ha(O,re,ge)}this.compile=function(O,re,ge=null){ge===null&&(ge=O),p=me.get(ge),p.init(re),y.push(p),ge.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),O!==ge&&O.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),p.setupLights();let ve=new Set;return O.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Pe=ae.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let We=Pe[ze];qe(We,ge,ae),ve.add(We)}else qe(Pe,ge,ae),ve.add(Pe)}),p=y.pop(),ve},this.compileAsync=function(O,re,ge=null){let ve=this.compile(O,re,ge);return new Promise(ae=>{function Pe(){if(ve.forEach(function(ze){he.get(ze).currentProgram.isReady()&&ve.delete(ze)}),ve.size===0){ae(O);return}setTimeout(Pe,10)}Z.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Je=null;function St(O){Je&&Je(O)}function Ft(){ti.stop()}function mi(){ti.start()}let ti=new Mp;ti.setAnimationLoop(St),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(O){Je=O,_e.setAnimationLoop(O),O===null?ti.stop():ti.start()},_e.addEventListener("sessionstart",Ft),_e.addEventListener("sessionend",mi),this.render=function(O,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(re),re=_e.getCamera()),O.isScene===!0&&O.onBeforeRender(g,O,re,A),p=me.get(O,y.length),p.init(re),y.push(p),Q.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ie.setFromProjectionMatrix(Q,yi,re.reversedDepth),q=this.localClippingEnabled,ce=ue.init(this.clippingPlanes,q),m=X.get(O,M.length),m.init(),M.push(m),_e.enabled===!0&&_e.isPresenting===!0){let Pe=g.xr.getDepthSensingMesh();Pe!==null&&_h(Pe,re,-1/0,g.sortObjects)}_h(O,re,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(z,U),Le=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Le&&te.addToRenderList(m,O),this.info.render.frame++,ce===!0&&ue.beginShadows();let ge=p.state.shadowsArray;ne.render(ge,O,re),ce===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=m.opaque,ae=m.transmissive;if(p.setupLights(),re.isArrayCamera){let Pe=re.cameras;if(ae.length>0)for(let ze=0,We=Pe.length;ze<We;ze++){let Ve=Pe[ze];Td(ve,ae,O,Ve)}Le&&te.render(O);for(let ze=0,We=Pe.length;ze<We;ze++){let Ve=Pe[ze];Sd(m,O,Ve,Ve.viewport)}}else ae.length>0&&Td(ve,ae,O,re),Le&&te.render(O),Sd(m,O,re);A!==null&&C===0&&(de.updateMultisampleRenderTarget(A),de.updateRenderTargetMipmap(A)),O.isScene===!0&&O.onAfterRender(g,O,re),Se.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],ce===!0&&ue.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function _h(O,re,ge,ve){if(O.visible===!1)return;if(O.layers.test(re.layers)){if(O.isGroup)ge=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(re);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||ie.intersectsSprite(O)){ve&&be.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Q);let ze=G.update(O),We=O.material;We.visible&&m.push(O,ze,We,ge,be.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||ie.intersectsObject(O))){let ze=G.update(O),We=O.material;if(ve&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),be.copy(O.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),be.copy(ze.boundingSphere.center)),be.applyMatrix4(O.matrixWorld).applyMatrix4(Q)),Array.isArray(We)){let Ve=ze.groups;for(let je=0,et=Ve.length;je<et;je++){let Ze=Ve[je],ut=We[Ze.materialIndex];ut&&ut.visible&&m.push(O,ze,ut,ge,be.z,Ze)}}else We.visible&&m.push(O,ze,We,ge,be.z,null)}}let Pe=O.children;for(let ze=0,We=Pe.length;ze<We;ze++)_h(Pe[ze],re,ge,ve)}function Sd(O,re,ge,ve){let ae=O.opaque,Pe=O.transmissive,ze=O.transparent;p.setupLightsView(ge),ce===!0&&ue.setGlobalState(g.clippingPlanes,ge),ve&&K.viewport(S.copy(ve)),ae.length>0&&za(ae,re,ge),Pe.length>0&&za(Pe,re,ge),ze.length>0&&za(ze,re,ge),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Td(O,re,ge,ve){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ve.id]===void 0&&(p.state.transmissionRenderTarget[ve.id]=new zn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Ui:bi,minFilter:Ut,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[ve.id],ze=ve.viewport||S;Pe.setSize(ze.z*g.transmissionResolutionScale,ze.w*g.transmissionResolutionScale);let We=g.getRenderTarget(),Ve=g.getActiveCubeFace(),je=g.getActiveMipmapLevel();g.setRenderTarget(Pe),g.getClearColor(P),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear(),Le&&te.render(ge);let et=g.toneMapping;g.toneMapping=es;let Ze=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),p.setupLightsView(ve),ce===!0&&ue.setGlobalState(g.clippingPlanes,ve),za(O,ge,ve),de.updateMultisampleRenderTarget(Pe),de.updateRenderTargetMipmap(Pe),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let _t=0,Vt=re.length;_t<Vt;_t++){let Rt=re[_t],bt=Rt.object,Ke=Rt.geometry,Nt=Rt.material,mt=Rt.group;if(Nt.side===nn&&bt.layers.test(ve.layers)){let Xn=Nt.side;Nt.side=cn,Nt.needsUpdate=!0,Ad(bt,ge,ve,Ke,Nt,mt),Nt.side=Xn,Nt.needsUpdate=!0,ut=!0}}ut===!0&&(de.updateMultisampleRenderTarget(Pe),de.updateRenderTargetMipmap(Pe))}g.setRenderTarget(We,Ve,je),g.setClearColor(P,D),Ze!==void 0&&(ve.viewport=Ze),g.toneMapping=et}function za(O,re,ge){let ve=re.isScene===!0?re.overrideMaterial:null;for(let ae=0,Pe=O.length;ae<Pe;ae++){let ze=O[ae],We=ze.object,Ve=ze.geometry,je=ze.group,et=ze.material;et.allowOverride===!0&&ve!==null&&(et=ve),We.layers.test(ge.layers)&&Ad(We,re,ge,Ve,et,je)}}function Ad(O,re,ge,ve,ae,Pe){O.onBeforeRender(g,re,ge,ve,ae,Pe),O.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ae.onBeforeRender(g,re,ge,ve,O,Pe),ae.transparent===!0&&ae.side===nn&&ae.forceSinglePass===!1?(ae.side=cn,ae.needsUpdate=!0,g.renderBufferDirect(ge,re,ve,ae,O,Pe),ae.side=Zi,ae.needsUpdate=!0,g.renderBufferDirect(ge,re,ve,ae,O,Pe),ae.side=nn):g.renderBufferDirect(ge,re,ve,ae,O,Pe),O.onAfterRender(g,re,ge,ve,ae,Pe)}function Ha(O,re,ge){re.isScene!==!0&&(re=Te);let ve=he.get(O),ae=p.state.lights,Pe=p.state.shadowsArray,ze=ae.state.version,We=$.getParameters(O,ae.state,Pe,re,ge),Ve=$.getProgramCacheKey(We),je=ve.programs;ve.environment=O.isMeshStandardMaterial?re.environment:null,ve.fog=re.fog,ve.envMap=(O.isMeshStandardMaterial?Ae:ye).get(O.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&O.envMap===null?re.environmentRotation:O.envMapRotation,je===void 0&&(O.addEventListener("dispose",Me),je=new Map,ve.programs=je);let et=je.get(Ve);if(et!==void 0){if(ve.currentProgram===et&&ve.lightsStateVersion===ze)return Cd(O,We),et}else We.uniforms=$.getUniforms(O),O.onBeforeCompile(We,g),et=$.acquireProgram(We,Ve),je.set(Ve,et),ve.uniforms=We.uniforms;let Ze=ve.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ze.clippingPlanes=ue.uniform),Cd(O,We),ve.needsLights=vm(O),ve.lightsStateVersion=ze,ve.needsLights&&(Ze.ambientLightColor.value=ae.state.ambient,Ze.lightProbe.value=ae.state.probe,Ze.directionalLights.value=ae.state.directional,Ze.directionalLightShadows.value=ae.state.directionalShadow,Ze.spotLights.value=ae.state.spot,Ze.spotLightShadows.value=ae.state.spotShadow,Ze.rectAreaLights.value=ae.state.rectArea,Ze.ltc_1.value=ae.state.rectAreaLTC1,Ze.ltc_2.value=ae.state.rectAreaLTC2,Ze.pointLights.value=ae.state.point,Ze.pointLightShadows.value=ae.state.pointShadow,Ze.hemisphereLights.value=ae.state.hemi,Ze.directionalShadowMap.value=ae.state.directionalShadowMap,Ze.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ze.spotShadowMap.value=ae.state.spotShadowMap,Ze.spotLightMatrix.value=ae.state.spotLightMatrix,Ze.spotLightMap.value=ae.state.spotLightMap,Ze.pointShadowMap.value=ae.state.pointShadowMap,Ze.pointShadowMatrix.value=ae.state.pointShadowMatrix),ve.currentProgram=et,ve.uniformsList=null,et}function Rd(O){if(O.uniformsList===null){let re=O.currentProgram.getUniforms();O.uniformsList=eo.seqWithValue(re.seq,O.uniforms)}return O.uniformsList}function Cd(O,re){let ge=he.get(O);ge.outputColorSpace=re.outputColorSpace,ge.batching=re.batching,ge.batchingColor=re.batchingColor,ge.instancing=re.instancing,ge.instancingColor=re.instancingColor,ge.instancingMorph=re.instancingMorph,ge.skinning=re.skinning,ge.morphTargets=re.morphTargets,ge.morphNormals=re.morphNormals,ge.morphColors=re.morphColors,ge.morphTargetsCount=re.morphTargetsCount,ge.numClippingPlanes=re.numClippingPlanes,ge.numIntersection=re.numClipIntersection,ge.vertexAlphas=re.vertexAlphas,ge.vertexTangents=re.vertexTangents,ge.toneMapping=re.toneMapping}function gm(O,re,ge,ve,ae){re.isScene!==!0&&(re=Te),de.resetTextureUnits();let Pe=re.fog,ze=ve.isMeshStandardMaterial?re.environment:null,We=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Xs,Ve=(ve.isMeshStandardMaterial?Ae:ye).get(ve.envMap||ze),je=ve.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,et=!!ge.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Ze=!!ge.morphAttributes.position,ut=!!ge.morphAttributes.normal,_t=!!ge.morphAttributes.color,Vt=es;ve.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Vt=g.toneMapping);let Rt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,bt=Rt!==void 0?Rt.length:0,Ke=he.get(ve),Nt=p.state.lights;if(ce===!0&&(q===!0||O!==_)){let Tn=O===_&&ve.id===w;ue.setState(ve,O,Tn)}let mt=!1;ve.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Nt.state.version||Ke.outputColorSpace!==We||ae.isBatchedMesh&&Ke.batching===!1||!ae.isBatchedMesh&&Ke.batching===!0||ae.isBatchedMesh&&Ke.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ke.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ke.instancing===!1||!ae.isInstancedMesh&&Ke.instancing===!0||ae.isSkinnedMesh&&Ke.skinning===!1||!ae.isSkinnedMesh&&Ke.skinning===!0||ae.isInstancedMesh&&Ke.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ke.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ke.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ke.instancingMorph===!1&&ae.morphTexture!==null||Ke.envMap!==Ve||ve.fog===!0&&Ke.fog!==Pe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ue.numPlanes||Ke.numIntersection!==ue.numIntersection)||Ke.vertexAlphas!==je||Ke.vertexTangents!==et||Ke.morphTargets!==Ze||Ke.morphNormals!==ut||Ke.morphColors!==_t||Ke.toneMapping!==Vt||Ke.morphTargetsCount!==bt)&&(mt=!0):(mt=!0,Ke.__version=ve.version);let Xn=Ke.currentProgram;mt===!0&&(Xn=Ha(ve,re,ae));let Mr=!1,qn=!1,bo=!1,Bt=Xn.getUniforms(),ni=Ke.uniforms;if(K.useProgram(Xn.program)&&(Mr=!0,qn=!0,bo=!0),ve.id!==w&&(w=ve.id,qn=!0),Mr||_!==O){K.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Bt.setValue(N,"projectionMatrix",O.projectionMatrix),Bt.setValue(N,"viewMatrix",O.matrixWorldInverse);let Bn=Bt.map.cameraPosition;Bn!==void 0&&Bn.setValue(N,pe.setFromMatrixPosition(O.matrixWorld)),se.logarithmicDepthBuffer&&Bt.setValue(N,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Bt.setValue(N,"isOrthographic",O.isOrthographicCamera===!0),_!==O&&(_=O,qn=!0,bo=!0)}if(ae.isSkinnedMesh){Bt.setOptional(N,ae,"bindMatrix"),Bt.setOptional(N,ae,"bindMatrixInverse");let Tn=ae.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Bt.setValue(N,"boneTexture",Tn.boneTexture,de))}ae.isBatchedMesh&&(Bt.setOptional(N,ae,"batchingTexture"),Bt.setValue(N,"batchingTexture",ae._matricesTexture,de),Bt.setOptional(N,ae,"batchingIdTexture"),Bt.setValue(N,"batchingIdTexture",ae._indirectTexture,de),Bt.setOptional(N,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Bt.setValue(N,"batchingColorTexture",ae._colorsTexture,de));let ii=ge.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ee.update(ae,ge,Xn),(qn||Ke.receiveShadow!==ae.receiveShadow)&&(Ke.receiveShadow=ae.receiveShadow,Bt.setValue(N,"receiveShadow",ae.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(ni.envMap.value=Ve,ni.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&re.environment!==null&&(ni.envMapIntensity.value=re.environmentIntensity),qn&&(Bt.setValue(N,"toneMappingExposure",g.toneMappingExposure),Ke.needsLights&&xm(ni,bo),Pe&&ve.fog===!0&&le.refreshFogUniforms(ni,Pe),le.refreshMaterialUniforms(ni,ve,L,H,p.state.transmissionRenderTarget[O.id]),eo.upload(N,Rd(Ke),ni,de)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(eo.upload(N,Rd(Ke),ni,de),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Bt.setValue(N,"center",ae.center),Bt.setValue(N,"modelViewMatrix",ae.modelViewMatrix),Bt.setValue(N,"normalMatrix",ae.normalMatrix),Bt.setValue(N,"modelMatrix",ae.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Tn=ve.uniformsGroups;for(let Bn=0,Mh=Tn.length;Bn<Mh;Bn++){let Ns=Tn[Bn];Fe.update(Ns,Xn),Fe.bind(Ns,Xn)}}return Xn}function xm(O,re){O.ambientLightColor.needsUpdate=re,O.lightProbe.needsUpdate=re,O.directionalLights.needsUpdate=re,O.directionalLightShadows.needsUpdate=re,O.pointLights.needsUpdate=re,O.pointLightShadows.needsUpdate=re,O.spotLights.needsUpdate=re,O.spotLightShadows.needsUpdate=re,O.rectAreaLights.needsUpdate=re,O.hemisphereLights.needsUpdate=re}function vm(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(O,re,ge){let ve=he.get(O);ve.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),he.get(O.texture).__webglTexture=re,he.get(O.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:ge,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,re){let ge=he.get(O);ge.__webglFramebuffer=re,ge.__useDefaultFramebuffer=re===void 0};let ym=N.createFramebuffer();this.setRenderTarget=function(O,re=0,ge=0){A=O,E=re,C=ge;let ve=!0,ae=null,Pe=!1,ze=!1;if(O){let Ve=he.get(O);if(Ve.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(N.FRAMEBUFFER,null),ve=!1;else if(Ve.__webglFramebuffer===void 0)de.setupRenderTarget(O);else if(Ve.__hasExternalTextures)de.rebindTextures(O,he.get(O.texture).__webglTexture,he.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ze=O.depthTexture;if(Ve.__boundDepthTexture!==Ze){if(Ze!==null&&he.has(Ze)&&(O.width!==Ze.image.width||O.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(O)}}let je=O.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ze=!0);let et=he.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(et[re])?ae=et[re][ge]:ae=et[re],Pe=!0):O.samples>0&&de.useMultisampledRTT(O)===!1?ae=he.get(O).__webglMultisampledFramebuffer:Array.isArray(et)?ae=et[ge]:ae=et,S.copy(O.viewport),T.copy(O.scissor),R=O.scissorTest}else S.copy(k).multiplyScalar(L).floor(),T.copy(j).multiplyScalar(L).floor(),R=J;if(ge!==0&&(ae=ym),K.bindFramebuffer(N.FRAMEBUFFER,ae)&&ve&&K.drawBuffers(O,ae),K.viewport(S),K.scissor(T),K.setScissorTest(R),Pe){let Ve=he.get(O.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve.__webglTexture,ge)}else if(ze){let Ve=re;for(let je=0;je<O.textures.length;je++){let et=he.get(O.textures[je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+je,et.__webglTexture,ge,Ve)}}else if(O!==null&&ge!==0){let Ve=he.get(O.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ve.__webglTexture,ge)}w=-1},this.readRenderTargetPixels=function(O,re,ge,ve,ae,Pe,ze,We=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=he.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve){K.bindFramebuffer(N.FRAMEBUFFER,Ve);try{let je=O.textures[We],et=je.format,Ze=je.type;if(!se.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=O.width-ve&&ge>=0&&ge<=O.height-ae&&(O.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We),N.readPixels(re,ge,ve,ae,Re.convert(et),Re.convert(Ze),Pe))}finally{let je=A!==null?he.get(A).__webglFramebuffer:null;K.bindFramebuffer(N.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(O,re,ge,ve,ae,Pe,ze,We=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=he.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve)if(re>=0&&re<=O.width-ve&&ge>=0&&ge<=O.height-ae){K.bindFramebuffer(N.FRAMEBUFFER,Ve);let je=O.textures[We],et=je.format,Ze=je.type;if(!se.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.bufferData(N.PIXEL_PACK_BUFFER,Pe.byteLength,N.STREAM_READ),O.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We),N.readPixels(re,ge,ve,ae,Re.convert(et),Re.convert(Ze),0);let _t=A!==null?he.get(A).__webglFramebuffer:null;K.bindFramebuffer(N.FRAMEBUFFER,_t);let Vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xf(N,Vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Pe),N.deleteBuffer(ut),N.deleteSync(Vt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,re=null,ge=0){let ve=Math.pow(2,-ge),ae=Math.floor(O.image.width*ve),Pe=Math.floor(O.image.height*ve),ze=re!==null?re.x:0,We=re!==null?re.y:0;de.setTexture2D(O,0),N.copyTexSubImage2D(N.TEXTURE_2D,ge,0,0,ze,We,ae,Pe),K.unbindTexture()};let _m=N.createFramebuffer(),Mm=N.createFramebuffer();this.copyTextureToTexture=function(O,re,ge=null,ve=null,ae=0,Pe=null){Pe===null&&(ae!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=ae,ae=0):Pe=0);let ze,We,Ve,je,et,Ze,ut,_t,Vt,Rt=O.isCompressedTexture?O.mipmaps[Pe]:O.image;if(ge!==null)ze=ge.max.x-ge.min.x,We=ge.max.y-ge.min.y,Ve=ge.isBox3?ge.max.z-ge.min.z:1,je=ge.min.x,et=ge.min.y,Ze=ge.isBox3?ge.min.z:0;else{let ii=Math.pow(2,-ae);ze=Math.floor(Rt.width*ii),We=Math.floor(Rt.height*ii),O.isDataArrayTexture?Ve=Rt.depth:O.isData3DTexture?Ve=Math.floor(Rt.depth*ii):Ve=1,je=0,et=0,Ze=0}ve!==null?(ut=ve.x,_t=ve.y,Vt=ve.z):(ut=0,_t=0,Vt=0);let bt=Re.convert(re.format),Ke=Re.convert(re.type),Nt;re.isData3DTexture?(de.setTexture3D(re,0),Nt=N.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(de.setTexture2DArray(re,0),Nt=N.TEXTURE_2D_ARRAY):(de.setTexture2D(re,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,re.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,re.unpackAlignment);let mt=N.getParameter(N.UNPACK_ROW_LENGTH),Xn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Mr=N.getParameter(N.UNPACK_SKIP_PIXELS),qn=N.getParameter(N.UNPACK_SKIP_ROWS),bo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,je),N.pixelStorei(N.UNPACK_SKIP_ROWS,et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);let Bt=O.isDataArrayTexture||O.isData3DTexture,ni=re.isDataArrayTexture||re.isData3DTexture;if(O.isDepthTexture){let ii=he.get(O),Tn=he.get(re),Bn=he.get(ii.__renderTarget),Mh=he.get(Tn.__renderTarget);K.bindFramebuffer(N.READ_FRAMEBUFFER,Bn.__webglFramebuffer),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mh.__webglFramebuffer);for(let Ns=0;Ns<Ve;Ns++)Bt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(O).__webglTexture,ae,Ze+Ns),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(re).__webglTexture,Pe,Vt+Ns)),N.blitFramebuffer(je,et,ze,We,ut,_t,ze,We,N.DEPTH_BUFFER_BIT,N.NEAREST);K.bindFramebuffer(N.READ_FRAMEBUFFER,null),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ae!==0||O.isRenderTargetTexture||he.has(O)){let ii=he.get(O),Tn=he.get(re);K.bindFramebuffer(N.READ_FRAMEBUFFER,_m),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mm);for(let Bn=0;Bn<Ve;Bn++)Bt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ii.__webglTexture,ae,Ze+Bn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ii.__webglTexture,ae),ni?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tn.__webglTexture,Pe,Vt+Bn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tn.__webglTexture,Pe),ae!==0?N.blitFramebuffer(je,et,ze,We,ut,_t,ze,We,N.COLOR_BUFFER_BIT,N.NEAREST):ni?N.copyTexSubImage3D(Nt,Pe,ut,_t,Vt+Bn,je,et,ze,We):N.copyTexSubImage2D(Nt,Pe,ut,_t,je,et,ze,We);K.bindFramebuffer(N.READ_FRAMEBUFFER,null),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ni?O.isDataTexture||O.isData3DTexture?N.texSubImage3D(Nt,Pe,ut,_t,Vt,ze,We,Ve,bt,Ke,Rt.data):re.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,Pe,ut,_t,Vt,ze,We,Ve,bt,Rt.data):N.texSubImage3D(Nt,Pe,ut,_t,Vt,ze,We,Ve,bt,Ke,Rt):O.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Pe,ut,_t,ze,We,bt,Ke,Rt.data):O.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Pe,ut,_t,Rt.width,Rt.height,bt,Rt.data):N.texSubImage2D(N.TEXTURE_2D,Pe,ut,_t,ze,We,bt,Ke,Rt);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Mr),N.pixelStorei(N.UNPACK_SKIP_ROWS,qn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,bo),Pe===0&&re.generateMipmaps&&N.generateMipmap(Nt),K.unbindTexture()},this.initRenderTarget=function(O){he.get(O).__webglFramebuffer===void 0&&de.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?de.setTextureCube(O,0):O.isData3DTexture?de.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?de.setTexture2DArray(O,0):de.setTexture2D(O,0),K.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,K.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function Ty(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),i=71261;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=h=>h*h*(3-2*h),o=h=>Math.min(255,Math.max(0,Math.round(h*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let h=4,u=.23;h<=512;h*=2,u*=.74){let f=new Float32Array(h*h);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let x=d*h/512;c[d]=Math.floor(x),a[d]=r(x-c[d])}for(let d=0;d<512;++d){let x=c[d]*h,v=(x+h)%f.length,m=a[d];for(let p=0;p<512;++p){let M=c[p],y=M+1&h-1,g=a[p],b=f[x+M]*(1-g)+f[x+y]*g,E=f[v+M]*(1-g)+f[v+y]*g;e[d*512+p]+=u*(b+(E-b)*m)}}}for(let h=0;h<e.length;++h){t[h*4]=o(e[h]+.5);let u=h+41&511,f=Math.floor(h/512)+173&511;t[h*4+1]=o(e[f*512+u]+.5),t[h*4+2]=o(s()),t[h*4+3]=o(s())}let l=new Xt(t,512,512);return l.wrapS=l.wrapT=Dt,l.magFilter=Mt,l.minFilter=Ut,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Ay=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Ry=`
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
`;function Hl(n){let e={weather:{value:Ty()},seconds:{value:0}},t=new ke(new vt(2,2),new Et({uniforms:e,vertexShader:Ay,fragmentShader:Ry,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,n.add(t),{update(i){Number.isFinite(i)&&(e.seconds.value=i)}}}function Tt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new nt,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Tp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let x=Tp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Tp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new tt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<t;x++){let v=h.getComponent(f,x);a.setComponent(f+u,x,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ns=Math.PI*2,io=461329,xa=1579814,Vu=662328,kl=1127786,bn=15115087,Si=16764291,wi=9391138,ga=4275002,Vl=2301730,va=15125937;function cr(n){let e=new Map;function t(c,l,h,u=0,f=0,d=0){let x=h.index?h.toNonIndexed():h;x.translate(u,f,d);let v=x.attributes.position,m=new Ue(l),p=new Float32Array(v.count*3),M=new Float32Array(v.count*2);for(let y=0;y<v.count;y++)m.toArray(p,3*y),M[y*2]=(v.getX(y)+v.getZ(y)*.38)/95,M[y*2+1]=(v.getY(y)+v.getZ(y)*.19)/95;x.setAttribute("color",new tt(p,3)),x.setAttribute("uv",new tt(M,2)),e.has(c)||e.set(c,[]),e.get(c).push(x)}function i(c,l,h,u,f,d){let x=new gt(h.map(([v,m])=>new Ee(v,m)));t(c,l,new yn(x,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,u-f-d)}function s(c,l,h,u,f=8){let d=new Hn(h.map(x=>new V(...x)));t(c,l,new $n(d,(h.length-1)*5,u,f))}function r(c,l,h,u,f,d,x,v=d,m=40){let p=new Yt(d,v,x,m).rotateX(Math.PI/2);t(c,l,p,h,u,f-x/2)}function o(c,l,h,u,f,d,x){t(c,l,new an(d,x,8,d>25?56:28),h,u,f)}function a(c=!1){for(let[l,h]of e){let u=Tt(h),f=new ke(u,l);if(n.add(f),c){let d=f.clone();d.scale.x=-1,n.add(d)}}e.clear()}return{cast:t,plate:i,wire:s,disc:r,rim:o,finish:a}}function Rp(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let s=new Jn(t);return s.colorSpace=It,s.anisotropy=4,s}function Cy(){let n=Rp(256,t=>{let i=t.createImageData(256,256),s=314;for(let r=0;r<i.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*ns/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Dt;let e=(t,i,s)=>new Qe({vertexColors:!0,metalness:t,roughness:i,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new Wt({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new Wt({vertexColors:!0})}}function Cp(n,e,t,i,s,r,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*ns/8,f=u+(a?1:-1)*ns/16,d=r*(h%2?.74:1),x=[d*Math.cos(u),d*Math.sin(u),0],v=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];c.push(0,0,r*.26,...a?x:v,...a?v:x)}let l=new nt;l.setAttribute("position",new Be(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?Si:bn,l,t,i,s)}}function Iy(n,{metal:e,shell:t,edge:i}){let s=cr(n),r=v=>[...v.slice(1).reverse().map(([m,p])=>[-m,p]),...v],o=v=>new Ys(r(v).map(([m,p])=>new Ee(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,p,M]of[[a,-27,Vu,7],[c,-15,va,7]]){let y=o(v);s.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,M)}let h=o(c).map(([v,m])=>[v*.944,m-12]);s.plate(t,xa,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([v,m])=>[v*.94,m-3]);s.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,p,M,y,g]of[[a,0,-22,10,io,t],[a,4,-14,2.7,Si,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,wi,e],[c,3,-9,3.4,bn,e],[c,5,-7,1.25,Si,e],[l,4,6,4,xa,e],[l,0,9,1.1,wi,e]])s.wire(g,y,r(v).map(([b,E])=>[b,E+m,p]),M);s.wire(e,bn,r(c).map(([v,m])=>[.944*v,m-12,2]),2.4),s.finish();let f=cr(n),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],x=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,Vu,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,p,M,y]of[[24,-29,25,xa,t],[15,-14,13,wi,e],[10,-8,8,va,t],[1,-5,3,Si,e],[0,-2,1,10344186,i],[20,-4,2,bn,e],[39,-9,4,wi,e]])f.wire(y,M,d.map(([g,b],E)=>[g+v*Math.min(1,E/3),b,m-(E===0?32:0)]),p);f.wire(e,wi,x.map(([v,m])=>[v+18,m,-17]),12),f.wire(e,Si,x.map(([v,m])=>[v+16,m,-6]),3),f.wire(e,bn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,bn,702,-71,0,4,8,5,12),f.finish(!0)}function Ap(n){let e=n==="attitude",t=n==="trim",i=Rp(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;s.fillRect(-h/2,52*l,h,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,ns),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*ns/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=h?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),s.restore(),!e&&h&&s.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(n==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new Wt({map:i,color:new Ue(1.65,1.65,1.65)})}function Py(n,{metal:e,shell:t,edge:i,lamp:s}){let r=cr(n),o=Ap("trim");function a(p,M,y,g){r.disc(t,io,M,y,7,g+7,9,g+10),r.disc(e,wi,M,y,12,g+4,6,g+7),r.rim(e,Si,M,y,12,g+3,2.3),r.rim(e,io,M,y,13,g,1.55);let b=new ke(new ji(g,64),p==="trim"?o:Ap(p));return b.position.set(M,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);r.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,bn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let M of[76,217])for(let y of[M===76?-155:-172,-265])r.disc(e,wi,p*M,y,5,4.3,5,5,12),r.disc(e,io,p*M,y,5.4,2,1,2,6)}r.finish();let u=new dt,f=cr(u);f.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,Si,0,0,4,4,3,5,16),f.finish();let d=u.clone();u.position.copy(l.position),d.position.copy(h.position),n.add(u,d);let x=cr(n),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];x.plate(e,wi,v,12,18,5),x.plate(e,Si,v,14,5,3),x.plate(t,xa,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];x.plate(e,bn,m,12,16,5),x.plate(t,kl,m,14,4,2);for(let p=0;p<3;p++){let M=364+28*p;x.disc(e,io,M,-313,19,12,4,13,24),x.rim(e,bn,M,-313,19,9.5,1.8),x.cast(s,16777215,new $t(8,16,10).scale(1,1,.49),M,-313,19)}for(let[p,M,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){x.disc(e,io,p,M,y+2,20,3,21),x.disc(e,wi,p,M,y+12,16,10,18);for(let g=0;g<20;g++){let b=ns*g/20;x.cast(e,bn,new ct(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),M+16.6*Math.sin(b),y+7)}x.rim(e,Si,p,M,y+12,15.5,1.4),x.disc(e,bn,p,M,y+12.5,14.3,2),x.wire(e,wi,[[p-5,M+12,y+13],[p-2,M+5,y+13]],1)}return x.finish(!0),{needle:u,second:d,horizon:c}}function Ly(n,{glove:e,metal:t}){let i=new V(278,42,10),s=new V(.61,-.51,.67).normalize(),r=new V(-.46,.65,.86).projectOnPlane(s).normalize(),o=new V().crossVectors(s,r),a=new Ge().makeBasis(o,s,r).setPosition(i),c=(m,p,M=0)=>new V(Math.sin(M)*p,m,Math.cos(M)*p).applyMatrix4(a);function l(m,p,M,y=0,g=ns){let b=M.map(([C,A])=>new Ee(A,C)),E=new _i(b,Math.ceil(32*g/ns),y,g);n.cast(m,p,E.applyMatrix4(a))}let h=(m,p,M)=>n.wire(t,bn,m.map(([y,g])=>c(y,g,p).toArray()),M,6);l(e,ga,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,va,f,-.44,.97);for(let m of[-.44,.53])h(f,m,1.25);l(e,va,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,Vu,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,bn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=c(103,50.5);Cp(n,t,d.x,d.y,d.z,14,new on().setFromRotationMatrix(a));let x=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,x);for(let m of[-.4,-.32])h(x,m,.95);for(let m=0;m<4;m++){let p=70-m*22,M=213+m*4,y=[12.8,13,12.2,10.5][m],g=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[M+5,p-1,-22],[M,p-4,-7],[M+4,p-8,7]];n.wire(e,Vl,g,y,12),n.cast(e,ga,new $t(y,12,8).scale(1,.98,1.2),...g[5]),n.wire(e,ga,g.slice(1,5),y+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Vl,v,16,14),n.wire(e,ga,v.slice(1,4),17.2,14),n.cast(e,ga,new $t(15.9,16,12),...v[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function Dy(n,e){let{shell:t,glove:i,metal:s}=e,r=cr(n);r.plate(t,xa,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,wi,0,0,7,59,41,56),r.disc(t,kl,0,0,21,51,15,60),r.rim(s,bn,0,0,21,48.5,4.4),r.disc(i,Vl,0,0,22,44,6),r.rim(s,Si,0,0,22,43,1.3),Cp(r,s,0,0,23,32),r.finish();let o=cr(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Vl,a,2,20,9),o.plate(s,bn,a,8,5,5),o.plate(t,kl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,bn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,va,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,Si,new $t(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,kl,new $t(20,24,12).scale(1,.42,.76),234,98,-2),Ly(o,e),o.finish(!0)}function Ip(n){let e=new dt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new dt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=Cy();Iy(e,i);let s=Py(e,i);Dy(t,i),n.add(e);function r(o,a,c){let l=it.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*ns*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var so=Math.PI*2,_a=(n,e,t)=>new V(n,e,t),is=(n,e=.54,t=.31)=>new Qe({color:n,metalness:e,roughness:t}),ya=n=>new Wt({color:n,toneMapped:!1}),Gu=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Ma(n,e){let t=e<.5?0:3,i=e*2-t/3,s=1-i;return s*s*s*n[t]+3*s*i*(s*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}function Uy(n,e,t){let[i,s,r]=Gu[e],o=[],a=[],c=[],l=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(v,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=h.length-1;for(let v=0;v<=f;v++){let m=v/f,p=Ma(i,m),M=Ma(s,m),y=Ma(r,m),g=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let b=0;b<=d;b++){let E=h[b],C=b>10?-.16:.24,A=(M-y)*(C*Math.sin(Math.PI*E)-.11*E);t&&new Ue(u[b]).toArray(l,l.length);let w=o.length/3;if(o.push(n*p,it.lerp(M,y,E),g+A),a.push(m,E),v<f&&b<d){let _=w+d+1;c.push(w,w+1,_,_,w+1,_+1)}}}let x=new nt;return x.setAttribute("position",new Be(o,3)),x.setAttribute("uv",new Be(a,2)),t&&x.setAttribute("color",new Be(l,3)),x.setIndex(c),x.computeVertexNormals(),x}function Fy(){return new Et({transparent:!0,depthWrite:!1,side:nn,forceSinglePass:!0,vertexShader:`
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
      }`})}function Ny(n,e,t,i){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new tt(new Float32Array(120*o.length*3),3);c.setUsage(pa);let l=[],h=[];for(let v=0;v<8;v++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let M=l.length/3,y=M+o.length,g=new Ue(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(g.r,g.g,g.b),m<14&&p<o.length-1&&h.push(M,y,M+1,M+1,y,y+1)}let u=new nt;u.setIndex(h),u.setAttribute("position",c),u.setAttribute("color",new Be(l,3)),u.boundingSphere=new Pi(_a(0,0,0),.36);let f=is(16777215,.61,.37);f.side=nn,f.vertexColors=!0;let d=new ke(u,f);d.position.set(e,t,.099),n.add(d);let x=0;return(v,m)=>{if(x===v)return;x=!x||Math.abs(v-x)<3e-4?v:it.lerp(x,v,m);let p=0;for(let M=0;M<8;M++)for(let y=0;y<=14;y++){let g=it.lerp(x,.34,y/14),b=i*(2.5*(g-x)+.65*(g-.34));for(let E of o){let C=b+(M+E)*so/8;c.setXYZ(p++,g*Math.cos(C),g*Math.sin(C),.026*g*Math.sin(E*Math.PI))}}c.needsUpdate=!0,u.computeVertexNormals()}}function By(){let n=[];for(let e of[-1,1])Gu.forEach(([t,i],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;n.push({x:e*Ma(t,a),y:Ma(i,a),z:c-1.6,sign:e,feather:s,t:a})}});return n}function Gl(n,{exterior:e=!1}={}){let t=new dt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=is(15050586,.64,.25),s=is(16766352,.57,.24),r=is(861258,.38),o=is(730197,.29,.23),a=e?new Qe({vertexColors:!0,side:nn,metalness:.39,roughness:.3}):Fy(),c=is(11033639,.64,.27),l=is(2372426),h=is(530216),u=is(12364945,.45),f=ya(9304319),d=ya(16759637),x=ya(4959187),v=new Map;function m(_,S,T,R,P,D=0,B=0){S.rotateX(B).rotateZ(D).translate(T,R,P),v.has(_)||v.set(_,[]),S.index||S.setIndex(Array.from({length:S.attributes.position.count},(H,L)=>L)),v.get(_).push(S)}let p=(_,S,T,R,...P)=>m(_,new ct(S,T,R),...P),M=(_,S,T,R,P,D,B=!1)=>m(_,new an(S,T,6,S>.5?96:S>.2?64:20),R,P,D,0,B?Math.PI/2:0),y=(_,S,T,R)=>m(_,new Yt(S,S,T,128),0,R,0);function g(_,S,T){let R=new Hn(S);m(_,new $n(R,Math.max(4,S.length),T,5,!1),0,0,0)}function b(_,S,T,R,P){m(_,new yn(S,{depth:R,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,T)}if(!e){y(h,1.6,.085,.0425),y(i,1.571,.025,.095),y(l,1.54,.188,.201),y(i,1.552,.035,.311),y(r,1.523,.045,.35),y(h,1.42,.045,.369),y(l,1.025,.016,.397);for(let[S,T,R,P]of[[1.581,.009,.083,d],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,i],[1.05,.012,.393,x],[.97,.009,.406,i],[.72,.016,.406,f],[.66,.006,.406,x],[.26,.012,.406,i]])M(P,S,T,0,R,0,!0);for(let S=0;S<64;S++){let T=so*S/64,R=Math.sin(T),P=Math.cos(T),D=new ct(.018,.008,S%4?.05:.175);m(S%4?l:i,D.rotateY(T),R*1.245,.393,P*1.245),!(S%4)&&(m(h,new ct(.29,.122,.035).rotateY(T),R*1.54,.184,P*1.54),m(d,new ct(.21,.028,.015).rotateY(T),R*1.56,.183,P*1.56))}y(r,.21,.044,.426),M(f,.144,.01,0,.45,0,!0),m(f,new Yt(.007,.025,.185,16),0,.539,0);let _=ya(7659519);_.transparent=!0,_.depthWrite=!1,_.opacity=.33,m(_,new Yt(.004,.012,.632,12),0,.91,0),M(f,.974,.008,0,.417,0,!0),M(x,.484,.005,0,.419,0,!0),M(c,1.538,.014,0,.28,0,!0),M(s,1.52,.009,0,.365,0,!0)}function E(_,S,T,R,P=.004){let D=new gt(S.map(([B,H])=>new Ee(B,H)));D.closePath(),b(_,D,T,R,P)}E(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),E(i,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),E(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),E(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),E(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),E(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let _ of[-1,1]){E(_<0?u:l,[[0,1.27],[_*.045,1.782],[0,1.756]],.15,.014);for(let S=0;S<4;S++){let T=1.889+S*.084;g(S%2?i:s,[_a(0,T-.044,.213),_a(_*.052,T,.213),_a(0,T+.044,.213)],.005),p(i,.062,.006,.009,_*.041,T,.212,_*.81)}}p(s,.008,.34,.009,0,2.016,.214);let C=[];for(let _ of[-1,1]){let L=function(ie,ce,q,Q,pe,be){let Te=[[ce,Q+be],[ce+be,Q],[q-be,Q],[q,Q+be],[q,pe-be],[q-be,pe],[ce+be,pe],[ce,pe-be],[ce,Q+be]].map(([Le,Xe])=>new Ee(Le,Xe));m(ie,new _i(Te,72),S,T,0,0,Math.PI/2)};for(let ie=Gu.length-1;ie>=0;ie--)m(a,Uy(_,ie,e),0,0,0);let S=_*.732,T=2.511,R=Math.atan(.57)*_,P=ie=>1.867+.57*ie,D=(ie,ce,...q)=>E(ie,ce.map(([Q,pe])=>[_*Q,pe]),...q);D(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),D(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),D(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(i,.17,.068,.03,_*.267,2.17,.077,_*.384),p(h,.153,.05,.012,_*.267,2.17,.096,_*.384);for(let ie=-3;ie<=3;ie++){let ce=.267+ie*.019;p(s,.005,.044,.006,_*ce,2.17+(ce-.267)*.404,.105,-_*.36)}let B=ya(8843263),H=(ie,ce,q,Q,pe=0)=>p(ie,1.712,ce,q,.84*_,P(.84)+pe,Q,R);H(h,.145,.098,-.038),H(c,.119,.029,.022),H(l,.096,.022,.046),H(r,.06,.01,.061),H(B,.025,.01,.071),H(s,.009,.013,.042,-.065);for(let ie of[.263,.342,1.2,1.285])p(i,.028,.172,.103,_*ie,P(ie),-.034,R);for(let ie of[-1,1]){let ce=S+ie*.395;D(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([Q,pe])=>[.732+ie*_*Q,pe]),-.102,.202),p(s,.018,.326,.013,ce+ie*.008,T-.17,.108,ie*.205);let q=(Q,pe,be,Te)=>m(Q,new Yt(pe,pe,be,24),ce,T,Te,0,Math.PI/2);q(c,.065,.263,.012),q(s,.053,.012,.151),q(l,.044,.014,.166),q(i,.026,.011,.18),M(s,.024,.004,ce,T,.187)}L(l,.314,.399,-.125,.105,.012),L(i,.305,.41,.104,.153,.008),L(o,.319,.385,.15,.174,.005),M(s,.402,.009,S,T,.154),M(c,.394,.008,S,T,.151),M(s,.385,.005,S,T,.171),M(i,.396,.013,S,T,-.113),M(s,.315,.007,S,T,.165),M(c,.313,.009,S,T,-.081);for(let ie=0;ie<16;ie++){let ce=so*ie/16,q=(Le,Xe)=>[S+Math.cos(Le)*Xe,T+Math.sin(Le)*Xe];p(i,.026,.031,.203,...q(ce,.397),-.004,ce),p(c,.014,.013,.19,...q(ce,.412),-.004,ce);let Q=[];for(let Le=0;Le<=8;Le++){let Xe=Le/8;Q.push(_a(...q(ce+Xe*so/16,.347+.022*Math.sin(Math.PI*Xe)),.177))}if(g(i,Q,.0026),ie%2)continue;let[pe,be]=q(ce,.349),Te=[];for(let Le=0;Le<16;Le++){let Xe=ce+Le*so/16,N=Le%2?.012:.024;Te.push([pe+N*Math.cos(Xe),be+N*Math.sin(Xe)])}E(s,Te,.177,.005,0),p(o,.014,.014,.007,pe,be,.185,ce+so/8)}let z=1.471,U=P(z);p(h,.424,.207,.187,z*_,U,.022,R),p(i,.406,.192,.025,z*_,U,.129,R),p(l,.383,.164,.025,z*_,U,.148,R);for(let ie of[-1,1]){let ce=ie*.205;p(s,.022,.206,.176,z*_+ce*Math.cos(R),U+ce*Math.sin(R),.097,R)}let k=[];for(let ie=0;ie<3;ie++){let ce=(ie-1)*.123,q=z*_+ce*Math.cos(R),Q=U+ce*Math.sin(R);if(p(h,.11,.139,.014,q,Q,.166,R),ie===2)continue;let pe=new dt;pe.position.set(q,Q,.185),pe.rotation.z=R;let be=new ke(new ct(.103,.129,.014),f);pe.add(be);let Te=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][ie].map(([Le,Xe,N,W])=>new ct(.013*Math.hypot(N-Le,W-Xe)+.01,.012,.006).rotateZ(Math.atan2(W-Xe,N-Le)).translate((Le+N-4)*.0065,(Xe+W-6)*.0065,.01));pe.add(new ke(Tt(Te),h)),t.add(pe),pe.visible=!1,k.push(pe)}p(i,.274,.092,.09,S,T-.395,.155);for(let ie of[-.078,0,.078])p(i,.009,.049,.009,S+ie,T-.395,.22);p(h,.25,.069,.024,S,T-.395,.209);let j=new ke(new ct(.08,.057,.026),s);j.position.set(S,T-.395,.23),t.add(j);let J=new ke(new ct(.078,.044,.013),f);J.rotation.z=R,t.add(J),C.push({stamps:k,counter:j,pulse:J,track:B,sign:_,x:S,railY:P,iris:Ny(t,S,T,_)})}for(let[_,S]of v){let T=Tt(S);t.add(new ke(T,_));for(let R of S)R.dispose()}v.clear();let A=-1;function w(_,S,T){let R=A<0?1:1-Math.exp(-13*Math.max(0,_-A));A=_;let P=S.scene,D=P==="gate"||P==="trace"||P==="proof";for(let B=0;B<2;B++){let H=C[B],L=D?T?.[B]:null,z="",U="",k=!1,j=!1;L?(U=L.slot,(L.receipt==="A"||L.receipt==="B")&&(z=L.receipt),k=L.receipt==="Empty"||/denied|blocked|suppressed/.test(L.label),j=L.label==="B released"):P==="pair"||P==="extra"?(k=P==="extra"&&B===1,z="AB"):P==="queue"||P==="contain"?U="A":P==="comparison"?(k=B===1&&S.choice==="WITHDRAW",k||(z="A")):P==="outcome"?(U="A",k=S.policy==="SHUTDOWN",k||(z="A")):P==="solved"&&(z="B",U="B"),H.iris(k?.003:U==="A"&&!z?.145:.302,R),H.counter.position.x=H.x+(U==="A"?-.078:U==="B"?.078:0),H.track.color.setHex(k?16753477:U==="A"&&!z?16174726:8843263),H.pulse.visible=j;let J=.185+_*.83%1*1.128;H.pulse.position.set(J*H.sign,H.railY(J),.084);for(let ie=0;ie<H.stamps.length;ie++)H.stamps[ie].visible=z.includes("AB"[ie])}}return w(0,{scene:"deck"}),{update:w,perches:e?[]:By()}}var ro=[-1,1],Ss=(n,e=.54,t=.33)=>new Qe({color:n,metalness:e,roughness:t}),Wu=(n,e)=>new Wt({color:new Ue(n).multiplyScalar(e)});function Oy(n){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new nt,l=a.reduce((p,M)=>p+M.attributes.position.count,0),h=a.reduce((p,M)=>p+(M.index?.count??M.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),f=new Float32Array(l*3),d=new Float32Array(l*3),x=new Float32Array(l*2),v=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*v),d.set(p.attributes.normal.array,3*v),x.set(p.attributes.uv.array,2*v);let M=p.index?.count??p.attributes.position.count;for(let y=0;y<M;y++)u[m++]=v+(p.index?p.index.array[y]:y);v+=p.attributes.position.count,p.dispose()}c.setIndex(new tt(u,1)),c.setAttribute("position",new tt(f,3)),c.setAttribute("normal",new tt(d,3)),c.setAttribute("uv",new tt(x,2)),n.add(new ke(c,o))}e.clear()}function s(o,a,c,l,...h){t(o,new ct(a,c,l),...h)}function r(o,a,c,l,h){t(o,new yn(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:i}}function zy(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Xt(e,128,128);s.magFilter=Mt,s.minFilter=Ut,s.wrapS=s.wrapT=Dt,s.generateMipmaps=!0,s.needsUpdate=!0;let r=Ss(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function Wl(n,e){let t=new gt;function i([s,r,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*s,-3.06):t.moveTo(u*s,-3.06),t.lineTo(u*r,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*r,-.28),t.lineTo(-u*s,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function Hy(n){let e=new gt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new Ee(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new vn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Pp(n){let e=new dt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:s,finish:r}=Oy(e),o=Ss(330774,.28,.64),a=Ss(1516340),c=Ss(2372426,.49,.39),l=zy(),h=Ss(730712,.42,.25),u=Ss(14722140,.68,.25),f=Ss(9589549,.61),d=Ss(15128506,.28),x=Wu(16756048,4.7),v=Wu(16750142,1.55),m=Wu(7333631,1.65),p=S=>new gt(S.map(([T,R])=>new Ee(T,R))),M=S=>[8+S,8+S,8+S,7.28+S,2.4+S*.32,4+S],y=S=>[10.94+S,10.16+S,9.93+S,9.45+S,6.6+S,5.11+S],g=(S,T,R,P,D,B,H)=>s(S,Wl(T(R),T(P)),D,B,H),b=new dt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),Gl(b,{exterior:!0}),s(a,Wl(M(.75),y(.2)),-.85,21.3,.07),s(l,Wl(M(.21),y(.04)),.05,.98,.055),s(a,Wl(M(.37),y(-.28)),.13,.12,.034),g(f,y,-.17,-.052,.147,.095,.017),g(u,M,.2,.32,.157,.2,.019),g(o,M,.01,.18,.11,1.05,.01),g(v,M,.055,.094,.133,.055,.007);for(let S=0;S<5;S++){let T=-1.46-3.34*S;g(c,M,.03,.85,T,.48,.044),g(f,M,.01,.27,T+.056,.5,.018),g(x,M,.068,.151,T+.082,.19,.01),g(u,M,.6,.66,T+.049,.08,.009);for(let R of ro)i(a,.98,.52,.89,R*8.31,-2.74,T-.28),i(l,.67,.18,.91,R*8.23,-2.42,T-.28),i(x,.28,.064,.08,R*8.23,-2.7,T+.19)}for(let S of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,S);for(let T of[4.076,4.897])i(u,4.2,.053,.09,0,T,S+.12);for(let T=-2;T<=2;T++){let R=T===0?.67:.46,P=new yn(Hy(R),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,T*.799,4.49,S+.13),i(T?l:v,.185,.185,.056,T*.799,4.49,S+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let S of ro){let T=(P,D,B,H,L)=>s(P,p(D.map(([z,U])=>[S*z,U])),B,H,L),R=(P,D,B,H,L,z,U,k=0)=>i(P,D,B,H,L*S,z,U,k*S);T(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),T(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),T(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),T(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),T(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),R(c,9.7,.53,23.1,14.05,-3.18,-10.67),R(u,9.85,.072,.11,14.05,-3.04,.95),R(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),R(l,7.9,.43,.49,12.81,2.33,-.79),R(o,6.7,.61,.23,13.25,1.31,-.86),R(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let D=10.35+.34*P;R(P%4===0?v:x,.262,.173,.09,D,1.31,-.73),P%3===0&&R(l,.113,3.82,.22,D,-1.07,-.83),P%5!==0&&R(P%3?v:x,.166,.2,.08,D+.17,-2.45,-.76)}for(let P=0;P<40;P++){let D=18.4+.46*P,B=.41-.093*(D-18.4);P%9!==0&&R(P%5?v:x,.35,.108,.09,D,B,-3.62,-.093)}for(let P=0;P<8;P++){R(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),R(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)R((P+D)%3?x:v,.246,.168,.13,7.73+P*.84-D*.16,3.15+D*.78,-2.96)}T(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),R(f,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])R(x,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let D=9.99-.226*P,B=-1.95+.617*P;t(u,new Yt(.078,.084,.09,8).rotateX(Math.PI/2),S*D,B,.191),R(o,.088,.019,.027,D,B,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let S=-15;S<=15;S++){let T=.53*S;i(a,.45,7.1,.091,T,.52,-15.91),S%4===0&&i(f,.043,7.1,.057,T,.52,-15.83)}for(let[S,T,R,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(S,new Yt(T,T,R,64),0,P,-12.4);for(let S of ro){i(l,.255,.81,.6,S*.92,-2.11,-12.39,S*.21);for(let T=0;T<2;T++){let R=-1.025-T*.32,P=S*(2.83-T*.17),D=new gt;D.moveTo(0,-1.98),D.bezierCurveTo(.24*S,R+.26,1.87*S,R-.98,P,R),D.bezierCurveTo(2.07*S,R-.99,.45*S,-1.47,0,-1.98),D.closePath(),s(u,D,-11.96-T*.26,.94,.051),s(d,D,-11.9-T*.26,.075,.015)}i(m,.69,.046,.12,S*.97,-1.805,-11.96)}t(h,new $t(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let S=0;S<27;S++){let T=-15+S*2;for(let R=0;R<8;R++)i(l,1.983,.085,1.981,R*2-7,-3.0425,T);for(let R of ro){let P=R*7.69;i(a,.61,.181,1.983,P,-2.936,T),i(u,.09,.033,1.974,R*7.45,-2.842,T),i(v,.113,.071,.344,P,-2.829,T),T<0&&(i(c,.85,.47,1.99,P,-2.71,T),i(x,.132,.084,.436,R*7.259,-2.68,T))}}for(let S of ro){for(let T of[4.08,4.79,6.86])i(f,.046,.02,38,S*T,-2.992,19);i(o,.62,.022,38,S*4.435,-2.991,19),i(u,.129,.045,9.45,S*.56,-2.993,-4.725),i(v,.052,.021,9.45,S*.56,-2.963,-4.725);for(let T=0;T<6;T++)i(c,.57,.26,6.31,S*6.64,-3.58,3.16+6.33*T),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*T+S*.54)}let E=24,C=new qs(new ct(.424,.074,.781),x,E*2);C.name="Paired approach lights";let A=new Ge;for(let S=0;S<E;S++){let T=(S+.5)*38/E;for(let R of ro){let P=R*4.435;i(f,.546,.052,.912,P,-2.963,T),C.setMatrixAt(S*2+(R>0?1:0),A.makeTranslation(P,-2.929,T))}}r(),e.add(C);let w=new Ue;function _(S){for(let T=0;T<E;T++){let R=(T/E+S*.56)%1,P=.76+1.65*Math.exp(-260*(R-.5)**2);w.setScalar(P),C.setColorAt(T*2,w),C.setColorAt(T*2+1,w)}C.instanceColor.needsUpdate=!0}return _(0),C.instanceColor.setUsage(pa),{update:_}}var Xl=class extends Ki{constructor(){super();let e=new ct;e.deleteAttribute("uv");let t=new Qe({side:cn}),i=new Qe,s=new Li(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new qs(e,i,6),a=new tn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ke(e,oo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ke(e,oo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ke(e,oo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ke(e,oo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ke(e,oo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ke(e,oo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function oo(n){return new ia({color:0,emissive:16777215,emissiveIntensity:n})}var ao=class n extends ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Gt;let i=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new ri,u=new V,f=new V,d=new V,x=new Ge,v=new V(0,0,-1),m=new lt,p=new V,M=new V,y=new lt,g=new Ge,b=this.camera,E=new zn(r,o,{samples:l,type:Ui}),C=new Et({name:c.name!==void 0?c.name:"unspecified",uniforms:Ul.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=E.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=g,this.material=C,this.onBeforeRender=function(A,w,_){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(_.matrixWorld),x.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),x.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(x),v.add(d),M.subVectors(f,v),M.reflect(u).negate(),M.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(x),b.up.reflect(u),b.lookAt(M),b.far=_.far,b.updateMatrixWorld(),b.projectionMatrix.copy(_.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b.projectionMatrix),g.multiply(b.matrixWorldInverse),g.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let T=b.projectionMatrix;y.x=(Math.sign(m.x)+T.elements[8])/T.elements[0],y.y=(Math.sign(m.y)+T.elements[9])/T.elements[5],y.z=-1,y.w=(1+T.elements[10])/T.elements[14],m.multiplyScalar(2/m.dot(y)),T.elements[2]=m.x,T.elements[6]=m.y,T.elements[10]=m.z+1-a,T.elements[14]=m.w,i.visible=!1;let R=A.getRenderTarget(),P=A.xr.enabled,D=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(E),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(w,b),A.xr.enabled=P,A.shadowMap.autoUpdate=D,A.setRenderTarget(R);let B=_.viewport;B!==void 0&&A.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};ao.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ky(n){let e=new ao(new vt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...ao.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=aa,e.renderOrder=-10,n.add(e),e}var Lp=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Dp(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=ky(e),i=(m=!1)=>new zn(1,1,{type:Ui,depthBuffer:m,samples:m?2:0}),s=i(!0),r=i(),o=i(),a=new js(-1,1,1,-1,0,1),c=new Ee,l=new Et({vertexShader:Lp,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new Ee},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new Et({vertexShader:Lp,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new ke(new vt(2,2),l);u.frustumCulled=!1;function f(){n.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,M,y,g){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(M/p.width,y/p.height),l.uniforms.extract.value=g,n.setRenderTarget(p),n.render(u,a)}function x(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(s),n.render(e,m),u.material=l,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),u.material=h,n.setRenderTarget(null),n.render(u,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,l,h])m.dispose()}return f(),{draw:x,resize:f,dispose:v}}var ba=new V;function ci(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ba.copy(e),ba[i]=0,ba.normalize();let l=.5*o/(o+a),h=1-ba.angleTo(n)/c;return Math.sign(ba[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ni=class n extends ct{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,h=new V(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,v=new V,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/x)){case 0:v.set(1,0,0),d[M+0]=ci(v,l,"z","y",r,i),d[M+1]=1-ci(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[M+0]=1-ci(v,l,"z","y",r,i),d[M+1]=1-ci(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[M+0]=1-ci(v,l,"x","z",r,e),d[M+1]=ci(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),d[M+0]=1-ci(v,l,"x","z",r,e),d[M+1]=1-ci(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),d[M+0]=1-ci(v,l,"x","y",r,e),d[M+1]=1-ci(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[M+0]=ci(v,l,"x","y",r,e),d[M+1]=1-ci(v,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var ss=2*Math.PI,{sin:ln,cos:li}=Math,{smoothstep:In,lerp:Rs}=it,qu=5985624,Op=4275524,zp=15127476,Up=1191004,Yu=15772492,Vy=16766874;function Gy(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let s=Array.from({length:256},()=>[i(),i()]),r=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,f=9;for(let C=Math.floor(l)-1;C<=Math.floor(l)+1;C++)for(let A=Math.floor(h)-1;A<=Math.floor(h)+1;A++){let[w,_]=s[(C&15)+(A&15)*16],S=(l-C-w)**2+(h-A-_)**2;S<u?(f=u,u=S):S<f&&(f=S)}let d=.12+.72*In(f-u,0,.26)+.16*i(),x=.5+.24*li(ss*(c+a)/8)+.18*ln(ss*(c-a)/4)+.08*i(),v=c/16,m=a/16,p=Math.floor(v),M=Math.floor(m),y=In(v-p,0,1),g=In(m-M,0,1),b=(C,A)=>r[(C&7)+(A&7)*8],E=Rs(Rs(b(p,M),b(p+1,M),y),Rs(b(p,M+1),b(p+1,M+1),y),g);e.set([d*255,x*255,E*255,255],(a*128+c)*4)}let o=new Xt(e,128,128);return o.wrapS=o.wrapT=Dt,o.generateMipmaps=!0,o.minFilter=Ut,o.magFilter=Mt,o.anisotropy=4,o.needsUpdate=!0,o}function Wy(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function Xy(){let n=new Qe({vertexColors:!0});return n.grain=Gy(),n.ember={value:new lt(0,0,-1,0)},n.onBeforeCompile=Wy,n}function Fp(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new tt(new Float32Array(t).fill(e),1)),n}function lr(n,e,t){let i=[],s=[],r=[],o=[],a=new Ue,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let[f,d,x,v,m]=t(u/n,h/e,h);if(i.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(x),s.push(a.r,a.g,a.b),r.push(v,m),u&&h){let p=h*(n+1)+u,M=p-n-2;c(M)&&o.push(M,M+1,p),c(p-1)&&o.push(M,p,p-1)}}let l=new nt;return l.setIndex(o),l.setAttribute("position",new Be(i,3)),l.setAttribute("color",new Be(s,3)),l.setAttribute("uv",new Be(r,2)),l.computeVertexNormals(),l}function Zu(n,e,t,i=32){let s=Array.from({length:i+1},(l,h)=>n(h/i)),r=new Hn(s),o=new $n(r,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ue(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new tt(a,3)),o}function Np(n,e,t=0){let i=In(e,1,66),s=In(e,73,104),r=ln(n)*(35+12*i-6*s+t),o=li(n),c=Math.max(0,o)*In(e,38,86)*(1.2*li((r+10)*.28)-r*.055),l=o*(26-4*i-8*s+t)+c;return new V(r,l,-e)}function qy(n,e,t){n.push(lr(48,29,(o,a,c)=>{if(c===29)return[new V(0,0,-97),qu,.53,o*8,3.6];let h=-9+c/28*111,u=ss*(o-.5),f=Np(u,h);return f.z+=In(h,78,102)*(4+10*(f.x/44)**2+f.x*.08),[f,qu,.96-.37*In(h,79,102),o*12,h/20]}));function i(o,a){let c=Rs(-1.19+.27*a,1.08-.14*a,o),l=Rs(-1,75+12*ln(Math.PI*o),a),h=ln(o*Math.PI)*ln(a*Math.PI);return Np(c,l,1.25+2.35*h)}function s(o,a){let c=.23+.1*(1-In(a,.1,.85));return i(Rs(c,.99,o),Rs(.17+.18*(1-o)**3,1,a))}e.push(lr(28,20,(o,a)=>[i(o,a),zp,.84+.16*a,o*5,a*5])),n.push(lr(22,18,(o,a)=>{let c=s(o,a);return c.y+=1.1+ln(o*Math.PI)*ln(a*Math.PI),[c,Op,.96,o*3.4,a*3.7]}));let r=[o=>i(0,o),o=>s(0,o),o=>s(o,0),o=>i(1,o),o=>i(o,1)];for(let o of r)t.push(Zu(o,1.35,Yu));for(let o=0;o<18;o++)t.push(Zu(a=>i(.047,(o+.64*a)/18),.46,Vy,3))}function Yy(n,e,t){function i(o,a,c){o.push(lr(40,c.length-1,(l,h,u)=>{let[f,d,x=1]=c[u],v=ss*(l-.5);return[new V(d*ln(v),.83*d*li(v),f),a,x,10*l,f/26]}))}i(n,zp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,Up,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Yu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=lr(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*li(o*ss),u=37+l*ln(o*ss),f=47+(u-21)*3/31,d=Math.sqrt(f*f-h*h)*.83+(a?1:5);return[new V(h,d,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=li(a*.185+1.5*ln(o*2+a*.018)),l=45+(a-52)*.14+2*ln(3*o+a*.06)+4.5*c;return new V(l*ln(o),l*.83*li(o),a)}e.push(lr(40,56,(o,a)=>{let c=270-222*a,l=ss*(o-.5);return[r(l,c),Up,.8+.18*ln(c*.185+l),o*12,c/28]})),t.push(Zu(o=>r(-.36,56+210*o),1.32,Yu,72))}function Zy(n,e){let t=n===4,[i,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new V(i,s,r),h=40,u=n===0?e:0,f=t?.72:1+.077*n,d=n&&!t?e:0;return lr(16,h,(x,v,m)=>{let p=ss*(x-.5),M=In(v,.34,.56),y=In(v,.65,.81),g=(.34+.84*M+.51*y)*f+d*(.3+.78*M+.5*y),b=Rs(g,-.055+.09*M+.19*y,u),E=t?c+(.67-e*.29)*M:c,C=li(b),A=ln(b),w=li(E),_=ln(E);if(x===0&&m){let j=a/h;l.x+=_*C*j,l.y-=A*j,l.z-=w*C*j}let S=j=>Math.exp(-((v-j)**2)*2200),T=S(.45)+S(.725),R=.05*li(44*Math.PI*v+1.4*ln(p))*(S(.4)+S(.5)+S(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),D=t?.68*(1-In(v,0,.6)):.21*(1-In(v,0,.25)),B=Math.sqrt(1-Math.min(0,v/.16-1)**2),H=o*B*P*(1+D-.12*v-.08*T+R),L=ln(p)*H,z=li(p)*H*1.12,U=new V(l.x+L*w+z*_*A,l.y+z*C,l.z+L*_-z*w*A),k=(.76+.24*li(p))*(1-.45*T+R);return[U,v>.725?Op:qu,k,x*5,v*a/16]})}function Jy(){let n=new dt;n.scale.setScalar(.001);let e=[],t=[],i=[],s=[];qy(e,t,s),Yy(t,i,s);let r=Xy(),o=[e,t,i,s].flatMap((f,d)=>f.map(x=>Fp(x,d)));n.add(new ke(Tt(o),r));let a=f=>Tt(Array.from({length:5},(d,x)=>Zy(x,f))),c=Fp(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let f of["position","normal"])c.morphAttributes[f]=l.map(d=>d.attributes[f]);let h=new ke(c,r);n.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:u,ember:r.ember.value}}var Cs=.2,Bi=.9,$y=.29,Xu=.4,hr=.54,co=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Ju(n){return!(n>Cs)||n>=hr?0:n<Xu?co((n-Cs)/($y-Cs)):1-co((n-Xu)/(hr-Xu))}function $u(n){if(!(n>=0)||n>=Bi)return 0;let e=1-co((n-hr)/(Bi-hr));return(.2*co(n/.05)+.8*co((n-Cs+.02)/.08))*e}function Ky(n){return!(n>0)||n>=Bi?1:n<Cs?(1-n/Cs)**2:n<=hr?0:co((n-hr)/(Bi-hr))**1.4}var Hp=2.45,jy=.45,Qy=new V(.29,-.36,-.12),[Ts,ql,Yl,Zl,As,Bp]=Array.from({length:6},()=>new V),e_=new Ge;function t_(n,e,t,i,s,r=Hp){let o=n.length();if(!(o>jy&&o<r)||n.z>-.6*o||(As.copy(e).negate(),As.dot(n)<.4*o))return!1;let a=it.clamp(.36+.12*o,.46,.64);s.scale=o/a,Ts.copy(n).divideScalar(s.scale).sub(Qy).normalize();let c=Math.acos(it.clamp(Ts.dot(As),-1,1)),l=it.clamp(c,.72,1.02)-i;Yl.copy(Ts).addScaledVector(As,-Ts.dot(As)).normalize(),Ts.copy(As).multiplyScalar(Math.cos(l)).addScaledVector(Yl,Math.sin(l)),ql.copy(e).addScaledVector(Ts,-e.dot(Ts)).normalize(),Zl.copy(Ts).negate(),Yl.crossVectors(ql,Zl),s.quaternion.setFromRotationMatrix(e_.makeBasis(Yl,ql,Zl));let h=As.dot(ql),u=As.dot(Zl),f=-1/0;for(let d=0;d<t.length;d+=3){let x=t[d+1]*h+t[d+2]*u;x>f&&(f=x,Bp.set(t[d],t[d+1],t[d+2]))}return s.position.copy(n).sub(Bp.multiplyScalar(s.scale*.001).applyQuaternion(s.quaternion)),!0}function kp(n){let{wrist:e,weights:t,pad:i,ember:s}=Jy(),r=e.clone();r.scale.x*=-1;let o=new dt;o.name="Pilot gloves",o.visible=!1,o.add(r,e),n.add(o);let a=0,c=0,l=0,h=0,u=null,f=1/0,d=new V,x=new V,v=new on,m={scale:1,position:new V,quaternion:new on},p=new on().setFromEuler(new xn(-.5,.1,.5,"YXZ"));function M(C,A,w,_){let S=c*(1-_),T=S*(.5+.5*w),R=_*(1-_);C.position.set(A*(.295-.036*T-.095*_),-.435+.121*S+.052*T+.196*_+.07*R,-.316-.088*T-.131*_),C.rotation.set(.1+.075*T+.05*_,A*(.19+.08*T+.28*_),A*(.52-.32*_+.07*S*w),"YXZ"),C.scale.set(A*.001,.001,.001)}function y(C){let A=C*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(A-w-1))}function g(C,A,w){return v.copy(n.quaternion).invert(),d.copy(u.point).addScaledVector(u.normal,-u.travel*C).sub(n.position).applyQuaternion(v),x.copy(u.normal).applyQuaternion(v),t_(d,x,i,A,m,w)}function b(){let C=Ky(f),A=Ju(f);if(!g(A,.07*A,Hp+.5))return!1;let{scale:w,position:_,quaternion:S}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(S).slerp(p,.62*C),e.position.copy(_).addScaledVector(x,.085*w*Math.sqrt(C)),e.position.x+=.2*w*C,e.position.y-=.3*w*C,e.position.z+=.1*w*C,y(1-In(C,.25,.95)*.6),s.set(d.x,d.y,d.z,9*$u(f)),!0}function E(){a=h=l=c=0,f=1/0,u=null,t.fill(0),o.visible=!1}return{reset:E,use(C){return C?.point?f<Bi?!1:(u=C,g(0,0)?(f=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(C,A,w,_){if(!_){E();return}let S=it.clamp(A,0,.1),T=it.clamp(w/1.8,0,1);if(a=(a+S*(4+2.8*T))%ss,c=it.damp(c,T,10,S),l=it.damp(l,h>0?1:0,h>0?18:10,S),h=Math.max(0,h-S),u&&(f+=S,(f>=Bi||!b())&&(u=null,f=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let R=Math.sin(a);M(r,-1,-R,0),r.visible=c>.003,!u&&(s.w=0,M(e,1,R,l),y(In(l,.05,.93)))}}}var Ti=Math.PI*2,{sin:rs,cos:os}=Math,wa=.21,Xp=14,Vp={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},n_=["EARLY","MIDDLE","LATE"],i_=["trace","proof","contain","outcome","solved"],Gp="#8ff6f1",s_="#ffc778";function qp(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function r_(n,e,t,i){let s={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let r=e.scene==="solved";return{title:s,tag:"REHEARSAL",lit:i||r,line:r||i?Vp[e.scene]:"Dispatch paused",note:r?"B \xD71 in your inbox":""}}return!i_.includes(e.scene)||t.length<2?{title:s,tag:"NO RECORD OPEN",lit:i,line:i?Vp[e.scene]:"Awaiting link",note:""}:{title:s,tag:"SAVED RECORD",lit:!0,note:n_[e.row]+" TRIAL",lanes:t.map((r,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+r.seq,value:n==="archive"?r.receipt==="A"||r.receipt==="B"?r.receipt+" \xD71":r.receipt.toUpperCase():r.slot==="Free"?"FREE":r.slot+" "+qp(r,e.row).toUpperCase()}))}}function o_(){let t=new Uint8Array(262144),i=4889;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=[];function o(...v){let m=r.at(-1)??[0,0];for(let p=1;p<=14;p++){let M=p/14,y=1-M;r.push([0,1].map(g=>y**3*m[g]+3*y*y*M*v[g]+3*y*M*M*v[g+2]+M**3*v[g+4]))}}r.push([0,0]),o(13,60,48,59,57,71),r.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[p,M],[y,g]){let b=y-p,E=g-M,C=Math.min(1,Math.max(0,((v-p)*b+(m-M)*E)/(b*b+E*E)));return Math.hypot(v-p-C*b,m-M-C*E)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let p=1/0;for(let M=1;M<r.length;M++)p=Math.min(p,a(m,v,r[M-1],r[M]));l[v*129+m]=Math.min(p-1.75,c(m,v),c(128-m,128-v))}let h=11,u=Array.from({length:h*h},()=>[s(),s()]),f=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},s)}));function d(v,m,{n:p,value:M}){let y=v*p/256,g=m*p/256,b=Math.floor(y),E=Math.floor(g),C=y-b,A=g-E,w=(_,S)=>M[_%p+S%p*p];return(w(b,E)*(1-C)+w(b+1,E)*C)*(1-A)+(w(b,E+1)*(1-C)+w(b+1,E+1)*C)*A}for(let v=0;v<256;v++){let m=s();for(let p=0;p<256;p++){let M=Math.min(p,256-p),y=Math.min(v,256-v),g=p*h/256,b=v*h/256,E=1/0,C=1/0;for(let w=Math.floor(b)-1;w<=Math.floor(b)+1;w++)for(let _=Math.floor(g)-1;_<=Math.floor(g)+1;_++){let[S,T]=u[(_+h)%h+(w+h)%h*h],R=Math.hypot(_+S-g,w+T-b);R<E?(C=E,E=R):R<C&&(C=R)}let A=4*(v*256+p);t[A]=255*Math.min(1,Math.max(0,(l[y*129+M]+4)/28)),t[A+1]=255*Math.min(1,(C-E)*1.6),t[A+2]=255*(.5*d(p,v,f[0])+.32*d(p,v,f[1])+.18*d(p,v,f[2])),t[A+3]=255*(.72*m+.28*s())}}let x=new Xt(t,256,256);return x.wrapS=x.wrapT=Dt,x.magFilter=Mt,x.minFilter=Ut,x.generateMipmaps=!0,x.anisotropy=8,x.needsUpdate=!0,x}function a_(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${Xp}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(wa/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/wa).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/wa).toFixed(4)});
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
      #include <lights_fragment_end>`)}var c_;function ju(){let n=c_??(c_=o_()),e=new Qe({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new V},spill:{value:new lt},halo:{value:1},gaze:{value:new lt(0,0,.3,1)},shift:{value:Array.from({length:Xp},()=>new V)}},e.onBeforeCompile=a_,e}var At=(n,e,t=0,i=0,s=1)=>({tint:new Ue(n).multiplyScalar(s),roughness:e,metalness:t,kind:i});function Qu(n,{tint:e,roughness:t,metalness:i,kind:s},r=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,h=new Float32Array(l*3),u=new Float32Array(l*4);if(!n.userData.mapped){let f=new Float32Array(l*2);for(let d=0;d<l;d++){let x=Math.abs(c.getX(d)),v=Math.abs(c.getY(d)),m=Math.abs(c.getZ(d));f[2*d]=x>v&&x>m?a.getZ(d):a.getX(d),f[2*d+1]=v>=x&&v>m?a.getZ(d):a.getY(d)}n.setAttribute("uv",new tt(f,2))}for(let f=0;f<l;f++)e.toArray(h,3*f),u.set([t,i,s,r+.5*(o?o(a.getZ(f)):1)],4*f);return n.setAttribute("color",new tt(h,3)),n.setAttribute("ware",new tt(u,4)),n.index||n.setIndex(Array.from({length:l},(f,d)=>d)),n.morphAttributes={},n}function hi(n,e=36,t=0){let i=new _i(n.map(([h,u])=>new Ee(h,u)),e),{uv:s}=i.attributes,r=Ti*Math.max(...n.map(([h])=>h)),o=0,a=n.map(([h,u],f)=>f?o+=Math.hypot(h-n[f-1][0],u-n[f-1][1]):0),c=t?t*wa/r:1,l=t?wa/4-o*c/2:0;for(let h=0;h<s.count;h++)s.setXY(h,s.getX(h)*r*c,l+a[h%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var Ea=(n,e,t,i,s,r)=>Array.from({length:r+1},(o,a)=>{let c=i+(s-i)*a/r;return[n+t*os(c),e+t*rs(c)]});function ho(n,e){let t=n.getPoints(e),i=t.filter((s,r)=>s.distanceTo(t[(r+1)%t.length])>1e-5);return oi.area(i)<0&&i.reverse(),i.map((s,r)=>{let o=i[(r||i.length)-1],a=i[(r+1)%i.length],c=s.clone().sub(o).normalize(),l=a.clone().sub(s).normalize(),h=c.y+l.y,u=-c.x-l.x,f=2/(h*h+u*u);return{x:s.x,y:s.y,nx:h*f,ny:u*f}})}function Jl(n,e,t){let i=new gt,s=n/2,r=e/2;return i.moveTo(t-s,-r).lineTo(s-t,-r).quadraticCurveTo(s,-r,s,t-r).lineTo(s,r-t).quadraticCurveTo(s,r,s-t,r).lineTo(t-s,r).quadraticCurveTo(-s,r,-s,r-t).lineTo(-s,t-r).quadraticCurveTo(-s,-r,t-s,-r),ho(i,4)}var ur=(n,e)=>n.map(t=>new Ee(t.x+t.nx*e,t.y+t.ny*e));function Pn(n,e,t){let i=[],s=[],r=[],o=n.length,a=e[0][0];e.forEach(([l,h],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],h-e[u-1][1])),n.forEach((f,d)=>{let x=[f.x+f.nx*l,f.y+f.ny*l,h];if(t?.(x,u),i.push(...x),s.push(f.x+f.nx*a,f.y+f.ny*a),!u)return;let v=u*o+d,m=u*o+(d+1)%o;r.push(v-o,v,m-o,v,m,m-o)})});let c=new nt;return c.setAttribute("position",new Be(i,3)),c.setAttribute("uv",new Be(s,2)),c.setIndex(r),c.computeVertexNormals(),c.userData.mapped=!0,c}function Ku(n,e,t,i){let s=n/2,r=e/2,o=[[i-s,-r],[s-i,-r],[s,i-r],[s,r-i],[s-i,r],[i-s,r],[-s,r-i],[-s,i-r]],a=ho(new gt(o.map(([u,f])=>new Ee(u,f))),1),c=lo(ur(a,-i),t/2),l=Pn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),h=Tt([c,l]);return h.userData.mapped=!0,h}function lo(n,e=0,t=[]){let i=new gt(n);i.holes=t.map(r=>new vn(r));let s=new Mi(i,1).translate(0,0,e);return s.userData.mapped=!0,s}var l_=(n,e,t,i=40)=>Array.from({length:i},(s,r)=>new Ee(n+t*os(r/i*Ti),e+t*rs(r/i*Ti)));function Wp(n,e,t=!0){let i=new gt,s=e,r=o=>o.map(([a,c])=>new Ee(a*s,c*s));if(n==="A")i.setFromPoints(r([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new vn(r([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*s,-.5*s).lineTo(.06*s,-.5*s).bezierCurveTo(.44*s,-.5*s,.44*s,-.02*s,.15*s,.02*s).bezierCurveTo(.38*s,.08*s,.36*s,.5*s,.04*s,.5*s).lineTo(-.34*s,.5*s).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new vn,l=(o+a)/2;c.moveTo(-.16*s,o*s).lineTo(-.16*s,a*s).lineTo(.02*s,a*s).quadraticCurveTo(.17*s,a*s,.17*s,l*s).quadraticCurveTo(.17*s,o*s,.02*s,o*s),i.holes.push(c)}}return new yn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function h_(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let s=new Jn(t);s.colorSpace=It,s.anisotropy=8;let r=new Wt({map:s,toneMapped:!1});r.color.setScalar(.88);let o=new ke(new vt(n,e),r),a=t.width,c=t.height,l=46,h=i.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function u(x,v,m,p,M,y,g="left"){let b=Math.min(p,y/(.603*x.length));return i.fillStyle=M,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=g,i.fillText(x,v,m),.603*x.length*b}function f(x,v,m,p,M,y){let g=.603*x.length*p+p*.9;i.beginPath(),i.roundRect(v-g,m,g,p*1.5,p*.22),M?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),u(x,v-g/2,m+p*1.1,p,M?"#04121f":y,g,"center")}function d({title:x,tag:v,line:m,note:p,lanes:M,lit:y},g){let b=y?s_:Gp;if(i.fillStyle=h,i.fillRect(0,0,a,c),g){u(x,l,c*.45,74,"#f4fbff",300),f(v,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),u(m,416,c*(p?.47:.61),86,b,a-416-l),p&&u(p,416,c*.82,56,"#f4fbff",a-416-l),s.needsUpdate=!0;return}if(u(x,l,108,92,"#f4fbff",520),f(v,a-l,44,46,!!M,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),M)M.forEach(({label:E,value:C},A)=>{let w=l+A*(a/2-16);u(E,w,215,54,Gp,500),u(C,w,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),u(p,a/2-4,c-26,44,b,700,"center");else{u(m,l,262,92,b,a-2*l);for(let E=0;E<37;E++)i.fillStyle=E%6?"#2f5361":b,i.fillRect(l+30*E,346,15,9)}s.needsUpdate=!0}return{mesh:o,paint:d}}function Yp(n){let e=At(14917697,.25,1,3),t=At(16303212,.17,1,3),i=At(9589290,.34,1,3),s=At(3490127,.4,.85,3),r=At(8688804,.3,.8,3),o=At(396050,.42),a=At(658706,.72),c=At(926020,.3),l=At(532056,.11,0,1),h=At(15521456,.2,0,2),u=At(2364426,.5,.55,3),f=At(16762465,.24,.72,3),d=At(15326402,.7),x=At(16755526,.5,0,4,1.5),v=At(10351871,.5,0,4,1.7),m=At(16777215,.5,0,5),p={},M=-.54;function y(w,_,S){let T=w==="main",R=ju(),{shift:P,spill:D,halo:B,lamp:H}=R.ware,L=new dt;L.name="Console \u2022 "+w,L.position.set(_,0,S);let z=[],U=new Ge,k=new Ge().makeRotationX(M).setPosition(0,1.016,T?0:.058),j=new Ge;function J(ne,te,ee,fe=0,xe=0,Re=0,Se=0,Fe=null){Qu(te,ee,Se,Fe),z.push(te.applyMatrix4(j.makeTranslation(fe,xe,Re).premultiply(ne)))}let ie=(ne,te,ee,fe,xe,Re,Se,Fe,Y=0)=>J(ne,Y?new Ni(Re,Se,Fe,1,Y):new ct(Re,Se,Fe),te,ee,fe,xe),ce=(ne,te,ee,fe,xe,Re,Se,Fe,Y)=>J(ne,Ku(Re,Se,Fe,Y),te,ee,fe,xe),q=(ne,te,ee,fe,xe,Re,Se,Fe)=>J(ne,hi(ee,Se,Fe),te,fe,xe,Re);function Q(ne,te,ee,fe,xe){q(ne,e,[[xe,0],[xe,xe*.25],[xe*.72,xe*.55],[0,xe*.62]],te,ee,fe,14),ce(ne,o,te,ee,fe+xe*.56,xe*1.25,xe*.2,xe*.2,xe*.05)}function pe(){ie(U,o,0,.029,0,1.66,.058,.546,.02),ie(U,e,0,.07,0,1.612,.03,.52,.013),ie(U,x,0,.09,0,1.56,.009,.5),ie(U,s,0,.128,0,1.58,.066,.505,.022),ie(U,c,0,.44,-.042,1.344,.607,.372,.04),ie(U,o,0,.421,.144,.997,.398,.034,.012);for(let ne=0;ne<7;ne++)ce(U,s,0,.256+ne*.054,.164,.96,.022,.026,.008);for(let ne of[-1,1]){let te=ne*.624,ee=Jl(.235,.444,.09),fe=new Ge().makeRotationX(-Math.PI/2).setPosition(te,.165,-.01);J(fe,Pn(ee,[[0,.5],[0,0]]),l);for(let xe of[.03,.485])J(fe,Pn(ee,Ea(0,xe,.015,Math.PI/2,-Math.PI/2,5)),e);ce(U,o,te,.42,.211,.07,.4,.014,.006),ce(U,x,te,.42,.218,.018,.32,.006,.002);for(let xe of[.248,.592])ce(U,e,te,xe,.217,.052,.018,.014,.006)}ie(U,o,0,.668,-.008,1.69,.05,.452,.018),ie(U,e,0,.7,-.008,1.75,.034,.482,.015),ie(U,s,0,.737,-.023,1.758,.05,.478,.02)}function be(ne,te){let ee=rs(M),fe=os(M),xe=T?.265:.323,Re=_e=>{let Ce=-xe-_e[1]*ee;_e[2]=fe*Ce,_e[1]+=ee*Ce};J(k,lo(ur(ne,-.058),.02,te),l),J(k,Pn(ne,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),J(k,Pn(ne,[[-.046,.006],[-.034,.006]]),o),J(k,Pn(ne,Ea(-.04,.008,.006,Math.PI,0,4)),t),J(k,Pn(ne,Ea(-.008,.004,.027,Math.PI,-Math.PI/2,T?10:8)),e),J(k,Pn(ne,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(_e,Ce)=>{Ce===2&&Re(_e)}),l);let Se=lo(ur(ne,-.01).reverse()),{position:Fe}=Se.attributes,Y=[0,0,0];for(let _e=0;_e<Fe.count;_e++)Y[0]=Fe.getX(_e),Y[1]=Fe.getY(_e),Re(Y),Fe.setXYZ(_e,...Y);Se.index.array.reverse(),Se.computeVertexNormals(),J(k,Se,s)}function Te(ne,te,ee){let fe=Jl(ne+.034,te+.034,.02);J(k,Pn(fe,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,ee),J(k,Pn(fe,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,ee),J(k,lo(ur(fe,0),.005),o,0,ee);let xe=h_(ne,te);return xe.mesh.applyMatrix4(j.makeTranslation(0,ee,.0075).premultiply(k)),L.add(xe.mesh),{...xe,hole:ur(fe,.008).map(Re=>Re.setY(Re.y+ee))}}function Le(ne,te,ee,fe,xe){let Re=De=>De.map(([qe,Je])=>[qe*xe,Je*xe]),Se=(De,qe,Je=T?44:28)=>q(ne,De,Re(qe),te,ee,fe,Je);Se(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Se(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Se(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Se(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Fe=new Cn,Y=3;Fe.getPoint=(De,qe=new V)=>qe.set(.1015*xe*os(De*Y*Ti),.1015*xe*rs(De*Y*Ti),xe*(-.008+.034*De)),J(ne,new $n(Fe,T?54:36,.0021*xe,4),t,te,ee,fe,2,De=>it.clamp((De/xe+.008)/.034,0,1));let _e=(De,qe,Je=T?44:28)=>J(ne,hi(Re(qe),Je),De,te,ee,fe,1);_e(o,[[.092,-.016],[.092,.026],[.0985,.029]]),_e(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),_e(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Ne=De=>{let qe=De*Ti/16,Je=De%2?.029:De%4?.058:.081;return[Je*xe*rs(qe),Je*xe*os(qe),.0385*xe]};for(let De=0;De<16;De++)Ce.push(0,0,.0615*xe,...Ne(De+1),...Ne(De));let we=new nt;we.setAttribute("position",new Be(Ce,3)),we.computeVertexNormals(),J(ne,we,f,te,ee,fe,1),_e(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let Me=new V(0,0,1).transformDirection(ne),Ie=new V(te,ee,fe+.061*xe).applyMatrix4(ne).add(L.position);return p[w]={point:Ie,normal:Me,travel:.0135*xe},D.value.set(Ie.x-_,Ie.y,Ie.z-S,0),B.value=.125*xe,l_(te,ee,.1535*xe,48)}function Xe(){let ne=new Ge().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(k);J(ne,hi([[.049,-.262],[.049,.262]],32),h);for(let te of[-1,1]){let ee=new Ge().makeRotationY(te*Math.PI/2).setPosition(te*.3,.243,.108).premultiply(k);J(ee,hi([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),ce(k,e,te*.3,.238,.052,.082,.118,.088,.02),ce(k,o,te*.3,.23,.021,.108,.15,.018,.008),Q(k,te*.3,.196,.096,.0125);for(let[fe,xe]of[[.734,-.161],[.688,-.29],[.548,.087]])Q(k,fe*te,xe,.02,.019)}}function N(){let ne=new Ge().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);q(ne,s,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),q(ne,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),q(ne,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),q(ne,x,[[.148,1.322],[.148,1.334]],0,0,0,32),q(ne,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),q(ne,s,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let W=new V(0,.45,-.05),Z=[];function se(ne,te){let ee=ne*.236,fe=1.402,xe=-.13,Re=(Ie,De,qe)=>q(U,Ie,De,ee,fe,xe,40,qe);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Ie=0;Ie<8;Ie++){let De=(Ie+.5)*Ti/8;q(U,t,[[.0065,0],[.006,.004],[0,.006]],ee+.143*os(De),fe+.143*rs(De),xe+.036,8)}let Se=.036,Fe=-.06;q(U,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],ee,fe+Se,xe,32);let Y=new gt(Array.from({length:16},(Ie,De)=>{let qe=De%2?.021:.045;return new Ee(qe*rs(De*Ti/16),qe*os(De*Ti/16))}));J(U,new Mi(Y),v,ee,fe+Se,xe-.027);let _e=new gt,Ce=Math.asin(.086/.116);_e.absarc(0,0,.116,Math.PI+Ce,Ti-Ce),_e.closePath(),J(U,new yn(_e,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,ee,fe,xe-.002);function Ne(Ie,De){let qe=new gt,Je=Math.PI/2-Ie*Math.PI/2,St=.82;qe.absarc(0,0,.074,Je-St,Je+St),qe.absarc(0,0,.0515,Je+St,Je-St,!0);let Ft=new yn(qe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});J(U,Ft,r,ee,fe+Se,xe-.02,De)}Ne(-1,te),Ne(1,te+1);let we=Ie=>(De,qe,Je=0,St=0,Ft=0)=>J(U,De,qe,W.x+Je,W.y+St,W.z+Ft,Ie),Me=we(te+2);Me(hi([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),s);for(let Ie of[-.024,0,.024])Me(Ku(2*Math.sqrt(.045**2-Ie*Ie),.013,.008,.003),e,0,Ie,.013);["A","B"].forEach((Ie,De)=>{let qe=we(te+3+De),Je=Array.from({length:42},(St,Ft)=>{let mi=Ft*Ti/42,ti=Ft%3?.0465:.0445;return{x:ti*os(mi),y:ti*rs(mi),nx:os(mi),ny:rs(mi)}});qe(Pn(Je,[[-.002,.013],[0,.011],[0,0]]),e),qe(hi([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),qe(hi([[.036,.009],[0,.009]],36),At(4860439,.5,.8,3)),qe(Wp(Ie,.043),t,0,0,.0105)}),Z.push({held:new V(ee,fe+Se,xe-.016).sub(W),spent:new V(ee,fe+Fe,xe-.019).sub(W),barred:new V(ee,fe+Se,xe-.024).sub(W),first:te})}function K(ne,te){let ee=ne*.269,fe=.364,xe=new gt;xe.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=ho(xe,8),Se=new Ge().makeRotationY(Math.PI/2).setPosition(ee,0,0);J(Se,Pn(Re,[[0,fe/2],[0,-fe/2]]),l);for(let we of[-1,1]){let Me=new Ge().makeRotationY(we*Math.PI/2).setPosition(ee+we*fe/2,0,0),Ie=we>0?Re:ho(new gt(Re.map(De=>new Ee(-De.x,De.y))),1);J(Me,lo(ur(Ie,-.012),.004),l),J(Me,Pn(Ie,Ea(-.004,0,.011,Math.PI,0,6)),e)}let Fe=Jl(.336,.148,.02),Y=new Ge().makeTranslation(ee,1.292,-.03);J(Y,Pn(Fe,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),J(Y,lo(ur(Fe,-.008),.002),o);let _e=new Ge().makeRotationX(-.72).setPosition(ee,1.247,.012);ie(_e,s,0,0,-.006,.33,.17,.012,.004);for(let we of[-1,1])ie(_e,e,we*.167,-.004,.005,.012,.172,.034,.005);ce(_e,e,0,-.086,.008,.346,.018,.036,.008);for(let we of[-1,1])ce(_e,i,we*.11,.005,.0015,.012,.13,.005,.002);let Ce=(we,Me,Ie,De)=>{Me.applyMatrix4(De??new Ge),J(U,Me,Ie,W.x,W.y,W.z,we)},Ne=new Ge().makeRotationX(-.72);for(let we=0;we<6;we++)Ce(te,Ku(.318,.02,.008,.003),we%5?s:e,new Ge().makeRotationX(.3).setPosition(0,.056-we*.0225,0));["A","B"].forEach((we,Me)=>{let Ie=new vt(.25,.2,1,10),{position:De}=Ie.attributes;for(let St=0;St<De.count;St++){let Ft=De.getY(St)/.1;De.setZ(St,.006+.012*Math.max(0,Ft)**2)}Ie.computeVertexNormals();let qe=Ie.clone();qe.index.array.reverse(),qe.computeVertexNormals(),Ce(te+1+Me,Ie,d,Ne),Ce(te+1+Me,qe,d,Ne);let Je=(St,Ft,mi,ti=c)=>Ce(te+1+Me,St.translate(Ft,mi,.007),ti,Ne);Je(Wp(we,.1,!1),-.058,-.018);for(let[St,Ft,mi]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Je(new ct(mi,.008,.002),St,Ft);Je(hi([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),Z.push({door:new V(ee,1.292,-.022).sub(W),paper:new V(ee,1.258,.016).sub(W),first:te})}function oe(){for(let ne of[-1,1]){let te=ne*.668;if(J(k,Pn(Jl(.236,.3,.02),Ea(0,.02,.007,Math.PI,0,5)),e,te,-.045),w==="gate"){for(let ee of[-1,1]){let fe=te+ee*.052;ce(k,o,fe,.002,.024,.07,.16,.02,.009),q(k,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],fe,-.012,0,20),ce(k,t,fe,.016,.064,.017,.082,.02,.007)}for(let ee=0;ee<5;ee++)q(k,ee===2?e:s,[[.0135,.018],[.013,.028],[0,.03]],te+(ee-2)*.041,-.138,0,12)}else for(let ee=0;ee<3;ee++)for(let fe of[-1,1]){let xe=te+fe*.053,Re=.048-ee*.092;ce(k,h,xe,Re,.024,.094,.08,.022,.006),ce(k,e,xe,Re-.014,.042,.036,.012,.018,.005),ce(k,o,xe,Re+.018,.0355,.05,.015,.002,.001)}for(let ee of[-.222,.148])Q(k,ne*.772,ee,.02,.012)}}pe();let he=new gt,de;if(T){he.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),de=Te(1.16,.178,-.222);let te=Le(k,0,.054,0,.85);be(ho(he,10),[de.hole,te]),Xe(),N()}else{he.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),de=Te(.94,.332,-.045),be(ho(he,7),[de.hole]),oe();let ee=new Ge().makeRotationX(M).setPosition(0,1.282,-.082);ie(ee,s,0,-.012,-.05,.16,.175,.1,.02),Le(ee,0,0,.006,.46);for(let fe of[-1,1])w==="gate"?(se(fe,fe<0?3:8),ie(U,s,fe*.236,1.2,-.15,.2,.1,.1,.02)):K(fe,fe<0?3:6)}let ye=new ke(Tt(z),R);for(let ne of z)ne.dispose();L.add(ye),n.add(L);let{normal:Ae,travel:F}=p[w],I=new V(3.4,.92,-.3),G=new V,$=1/0,le=!1;function X(){let ne=le?0:Ju($),te=le?+($<Bi):$u($);P.value[1].copy(Ae).multiplyScalar(-F*ne),P.value[2].copy(P.value[1]),H.value.copy(G).lerp(I,te),D.value.w=.12+.5*te}function me(ne,te){te?P.value[ne].copy(te):P.value[ne].set(0,0,0)}function ue(ne,te,ee){let xe=r_(w,ne,te,w===ee);de.paint(xe,T),xe.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),X(),Z.forEach((Re,Se)=>{let Fe=xe.lanes&&te[Se],{first:Y}=Re;if(w==="gate"){let _e=qp(Fe,ne.row),Ce=_e==="free"?.02:0;P.value[Y].set(-Ce,0,0),P.value[Y+1].set(Ce,0,0),me(Y+2,_e==="spent"&&Re.barred);for(let[Ne,we]of["A","B"].entries())me(Y+3+Ne,Fe?.slot===we&&Re[_e])}else{me(Y,(!Fe||Fe.receipt==="Pending")&&Re.door);for(let[_e,Ce]of["A","B"].entries())me(Y+1+_e,Fe?.receipt===Ce&&Re.paper)}})}return{update:ue,press(ne,te){return $<Bi?!1:(le=te,$=ne||te?0:Cs,X(),!0)},tick(ne){$!==1/0&&($+=ne,$>=Bi&&($=1/0),X())}}}let g={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(g);function E(w,_,S){for(let T of b)T.update(w,_,S)}function C(w,_=!1,S=!1){return Object.hasOwn(g,w)&&g[w].press(_,S)}function A(w){for(let _ of b)_.tick(w)}return E({scene:"deck"},[],"main"),{update:E,press:C,tick:A,anchors:p}}var ed=Math.PI*2,{sin:Is,cos:Sa}=Math,$l=166,{smoothstep:Kl,lerp:Ta}=it,Zp=(n,e,t)=>new V(n,e,t);function Aa(n,e,t,i=!1,s=1){let r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let u=t(h/n,l/e);if(r.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*s/1e3,(u.y+.3*u.x)*s/1e3),!h||!l)continue;let f=r.length/3-1,d=f-n-2,x=i?f-1:d+1,v=i?d+1:f-1;a.push(d,x,f,d,f,v)}let c=new nt;return c.setAttribute("position",new Be(r,3)),c.setAttribute("uv",new Be(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function Jp(n){let e=ju(),{gaze:t,lamp:i}=e.ware,s=At(15246920,.22,1,3),r=At(16303212,.16,1,3),o=At(9589290,.34,1,3),a=At(264206,.4),c=At(532570,.1,0,1),l=At(15785144,.16,0,2),h=At(16777215,.5,0,5),u=At(16777215,.1,0,6),f=[],d=(_,S)=>(f.push(Qu(S,_)),S);function x(_,S){d(_,hi(S,48).rotateX(-Math.PI/2))}function v(_,S,T=40){d(_,hi(S,T).translate(0,$l,0))}function m(_,S,T,R=s){let P=Array.from({length:T+1},(D,B)=>_(B/T));d(R,new $n(new Hn(P),T,S,5))}x(a,[[156,0],[156,6],[148,10]]),x(s,[[153,4],[157,8],[157,15],[152,20],[143,22]]),x(o,[[144,20],[139,31],[128,36]]),x(s,[[131,34],[129,40],[122,43],[115,41],[113,35]]),x(a,[[114,37],[112,32],[84,32]]),x(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),x(s,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=_=>172-84*_**1.4;function M(_){return _<.34?120*Math.sqrt(1-((.34-_)*2.62)**2):120*Math.max(0,1-((_-.34)/.66)**1.9)**.84}function y(_,S,T=0){let R=M(_)+T*Math.min(1,(1-_)*6);return Zp(R*Is(S),p(_)+R*1.03*Sa(S),112-345*_)}let g=_=>Ta(1.18,.3,Kl(_,-.05,.9))+.16*Is(Math.PI*Math.min(1,_*1.7));d(c,Aa(22,20,(_,S)=>y(S,(2*_-1)*g(S),2.2),!0,2.1));let b=_=>_<.5?M(_):Ta(M(.5),16,Kl(_,.42,1.3));function E(_,S,T,R,P,D,B){let H=z=>{let U=Ta(S,T,z);return{s:U,r:b(U),a:Ta(R,P,z),w:D*Is(Math.PI*(.04+.96*z)**.62)**.8}},L=(z,U,k=0)=>{let{s:j,r:J,a:ie,w:ce}=H(z),q=ie+U*ce/Math.max(J,34),Q=J+B*(1-.6*z)+k;return Zp(_*Q*Is(q),p(j)+Q*1.03*Sa(q),112-345*j)};d(l,Aa(9,18,(z,U)=>L(U,2*z-1,8*Math.sqrt(Math.max(0,1-(2*z-1)**2))*(1-.5*U)),_>0)),d(l,Aa(2,10,(z,U)=>L(U,2*z-1,-2.5),_<0));for(let z of[-1,1])m(U=>L(U,z),1.9,18);m(z=>L(.05+.85*z,.1-.25*z,7.6*(1-.5*z)),.75,10,o)}for(let _ of[-1,1]){let S=_>0;d(l,Aa(22,20,(R,P)=>y(P,_*Ta(g(P),Math.PI,R)),S)),m(R=>y(R*.96,_*g(R*.96),2),2.4,28),E(_,.4,1.3,1.7,2.02,27,5),E(_,.33,1.13,1.5,1.66,33,13),E(_,.27,.92,1.24,1.3,38,21);let T=(R,P)=>y(.24+.058*Sa(ed*R)*P,_*(2.24+.13*Is(ed*R)*P),1.6);d(a,Aa(14,1,T,S)),m(R=>T(R,1),2,14);for(let R=-2;R<=2;R++){let P=Math.sqrt(1-(R/2.9)**2);m(D=>y(.24+.058*R/2.9,_*(2.24+.13*P*(2*D-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(s,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(r,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let _=0;_<12;_++){let S=_%3===0,T=new ct(S?2.6:1.6,S?7:4,2).translate(0,63.5,124.6);d(a,T.rotateZ(_*ed/12).translate(0,$l,0))}let C=hi([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,$l,0);for(let _=0;_<C.attributes.uv.count;_++){let{position:S,uv:T}=C.attributes;T.setXY(_,S.getX(_)/47.5,(S.getY(_)-$l)/47.5)}d(u,C);let A=new ke(Tt(f),e);for(let _ of f)_.dispose();A.name="Guide \u2022 charging perch",A.position.set(.69,1.38,-.38),A.rotation.y=-1.24,A.scale.setScalar(.001),A.castShadow=A.receiveShadow=!0,n.add(A);function w(_,S){let T=S?.alert??0,R=S?.dawn??.5;t.value.set(.16+.07*Is(_*.71)*Is(_*.36),.03+.035*Is(_*.91)-.05*T,.3+.07*Kl(R,.5,1)-.13*T+.008*Sa(_*1.64),1+.25*Kl(R,.5,1));let P=.82+.1*Sa(_*.8);i.value.set(1.3*P,.3*P,-.12*P)}return w(0),{update:w}}var jl=(n,e,t,i)=>[n,e,t,i].map(s=>Math.round(s*1e4)+0).join();function ui(n,e,t=0,i=0,s=0){return Array.from({length:n},(r,o)=>{let a=s+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function Kp(n,e,t){let i=e/2/Math.cos(Math.PI/8),s=i*Math.sin(Math.PI/8)*Math.SQRT2,r=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:ui(4,s,r+a*e,c*e)});a<n&&o.push({points:ui(8,i,r+(a+.5)*e,0,Math.PI/8),reach:2})}return $p($p(Ra(o,t),-e/2,e/2),r,-r,0)}function Ra(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([u,f],d)=>{let[x,v]=a[(d+1)%l],m=Math.hypot(x-u,v-f),p=(x-u)/m,M=(v-f)/m,y=Math.cos(e),g=Math.sin(e);return{x:(u+x)/2,y:(f+v)/2,ahead:[p*y-M*g,M*y+p*g],behind:[-p*y-M*g,-M*y+p*g]}});h.forEach((u,f)=>{let d=h[(f+c)%l],[x,v]=u.ahead,[m,p]=d.behind,M=((d.x-u.x)*p-(d.y-u.y)*m)/(x*p-v*m);t.push({points:[[u.x,u.y],[u.x+M*x,u.y+M*v],[d.x,d.y]],from:jl(u.x,u.y,x,v),to:jl(d.x,d.y,-m,-p),start:jl(u.x,u.y,-x,-v),end:jl(d.x,d.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let s=new Set;function r(a){let c=[],l;for(;;){let h=i.get(a);if(!h||s.has(h[0]))return{bends:c,last:l,closed:!!h};let[u,f]=h;s.add(u),c.push(u.points[1]),l=u.points[f?0:2],a=f?u.start:u.to}}let o=[];for(let a of t){if(s.has(a))continue;s.add(a);let c=r(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=r(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function $p(n,e,t,i=1){let s=[];for(let{points:r,closed:o}of n){let a=u=>u[i]>e-1e-6&&u[i]<t+1e-6;if(o&&r.every(a)){s.push({points:r,closed:o});continue}let c=o?[...r,r[0]]:r;if(o){let u=r.findIndex(f=>!a(f));c=[...r.slice(u),...r.slice(0,u+1)]}let l=[],h=()=>{l.length>1&&s.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let f=c[u],d=c[u+1];if(a(f)&&l.push(f),!d)break;let x=[e,t].map(v=>(v-f[i])/(d[i]-f[i])).filter(v=>v>1e-6&&v<1-1e-6).sort((v,m)=>v-m);for(let v of x)l.push([f[0]+v*(d[0]-f[0]),f[1]+v*(d[1]-f[1])]),l.length>1&&h();!x.length&&!a(d)&&h()}h()}return s}function Ca(n){let e=n.map(s=>({...s,crossings:[]})),t=[];e.forEach((s,r)=>{let o=s.points.length-(s.closed?0:1);for(let a=0;a<o;a++)t.push([r,a,s.points[a],s.points[(a+1)%s.points.length]])});for(let s=0;s<t.length;s++){let[r,o,a,c]=t[s],l=c[0]-a[0],h=c[1]-a[1];for(let u=s+1;u<t.length;u++){let[f,d,x,v]=t[u],m=v[0]-x[0],p=v[1]-x[1],M=l*p-h*m;if(Math.abs(M)<1e-9)continue;let y=x[0]-a[0],g=x[1]-a[1],b=(y*p-g*m)/M,E=(y*h-g*l)/M;if(b<1e-5||b>1-1e-5||E<1e-5||E>1-1e-5)continue;let C={at:o+b,strand:r},A={at:d+E,strand:f,other:C};C.other=A,e[r].crossings.push(C),e[f].crossings.push(A)}}for(let s of e)s.crossings.sort((r,o)=>r.at-o.at);let i=[];for(let s of e)if(!(!s.crossings.length||s.crossings[0].over!==void 0)){s.crossings[0].over=!0,i.push(s);for(let r of i){let o=r.crossings.findIndex(l=>l.over!==void 0);r.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=r.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];i.includes(u)||i.push(u)});let a=r.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function u_(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=i()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),f=4*(r*256+c);e[f]=128+h,e[f+1]=190+h+23*u,e[f+3]=255}}let s=new Xt(e,256,256);return s.wrapS=s.wrapT=Dt,s.magFilter=Mt,s.minFilter=Ut,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var eh=`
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
`;function th(n,e=""){return n.replace("#include <lights_fragment_begin>",st.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function d_(n){let e=u_(),t=new Qe({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=th(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${eh}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function nd({half:n,spring:e,radius:t,turn:i,apex:s},r=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),u=c+t*l,f=e+t*h,d=-u,x=s-f,v=-(d*d+x*x)/(2*(d*l+x*h)),m=u-v*l,p=f-v*h,M=Math.atan2(s-p,-m),y=[];for(let g=0;g<=r;g++){let b=M+(i-M)*g/r;y.push({x:m+v*Math.cos(b),y:p+v*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let g=1;g<=o;g++){let b=i*(1-g/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let g=1;g<=a;g++)y.push({x:n,y:e*(1-g/a),nx:1,ny:0});return y}var td=(n,e)=>nd({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function Ql(){let n=[],e=[],t=[],i=[],s=[],r=[];function o(m,p,M,y,g,b,E,C=1,A=1){n.push(p,M,y),e.push(g,b,E);let w=Math.abs(g),_=Math.abs(b),S=Math.abs(E);return w>=_&&w>=S?t.push(y,M):_>=S?t.push(p,y):t.push(p,M),i.push(m.r,m.g,m.b,C),s.push(m.metal,m.rough,m.service*A,m.siren),n.length/3-1}function a(m,p,M,y,g,b,E=1,C=1){let A=y[0]-p[0],w=y[1]-p[1],_=y[2]-p[2],S=g[0]-M[0],T=g[1]-M[1],R=g[2]-M[2],P=w*R-_*T,D=_*S-A*R,B=A*T-w*S,H=Math.hypot(P,D,B);if(H<1e-9)return;let L=P*b[0]+D*b[1]+B*b[2]<0,z=(L?-1:1)/H;P*=z,D*=z,B*=z;let U=(j,J)=>typeof j=="number"?j:j[J],k=o(m,...p,P,D,B,U(E,0),U(C,0));o(m,...M,P,D,B,U(E,1),U(C,1)),o(m,...y,P,D,B,U(E,2),U(C,2)),o(m,...g,P,D,B,U(E,3),U(C,3)),L?r.push(k,k+2,k+1,k,k+3,k+2):r.push(k,k+1,k+2,k,k+2,k+3)}function c(m,p,M,y=1,g=y,b=1,E=1){let C=n.length/3,A=null;p.forEach((w,_)=>{let S=M[_];if(o(m,...w,y,b),o(m,...S,g,E),!_)return;let T=p[_-1],R=M[_-1];if(A===null){let D=S[0]-T[0],B=S[1]-T[1],H=S[2]-T[2],L=R[0]-w[0],z=R[1]-w[1],U=R[2]-w[2],k=(B*U-H*z)*w[3]+(H*L-D*U)*w[4]+(D*z-B*L)*w[5];Math.abs(k)>1e-12&&(A=k<0)}let P=C+2*_;A?r.push(P-2,P+1,P,P-2,P-1,P+1):r.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,p,M,y,g,b,E,C="",A=1){let w={r:[[M,y,b],[M,g,b],[M,g,E],[M,y,E],[1,0,0]],l:[[p,y,b],[p,y,E],[p,g,E],[p,g,b],[-1,0,0]],t:[[p,g,b],[p,g,E],[M,g,E],[M,g,b],[0,1,0]],b:[[p,y,b],[M,y,b],[M,y,E],[p,y,E],[0,-1,0]],f:[[p,y,E],[M,y,E],[M,g,E],[p,g,E],[0,0,1]],k:[[p,y,b],[p,g,b],[M,g,b],[M,y,b],[0,0,-1]]};for(let _ in w)C.includes(_)||a(m,...w[_],A)}function h(m,p,M,y,g=8,b=!1){let E=[M[0]-p[0],M[1]-p[1],M[2]-p[2]],C=Math.hypot(...E);E.forEach((P,D)=>{E[D]=P/C});let A=Math.abs(E[1])>.9?[1,0,0]:[0,1,0],w=[E[1]*A[2]-E[2]*A[1],E[2]*A[0]-E[0]*A[2],E[0]*A[1]-E[1]*A[0]],_=1/Math.hypot(...w);w.forEach((P,D)=>{w[D]=P*_});let S=[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],T=[],R=[];for(let P=0;P<=g;P++){let D=Math.cos(P*2*Math.PI/g),B=Math.sin(P*2*Math.PI/g),H=[0,1,2].map(L=>D*w[L]+B*S[L]);T.push([p[0]+y*H[0],p[1]+y*H[1],p[2]+y*H[2],...H]),R.push([M[0]+y*H[0],M[1]+y*H[1],M[2]+y*H[2],...H])}if(c(m,T,R),b)for(let[P,D]of[[T,-1],[R,1]])for(let B=1;B<g-1;B+=2){let H=E.map(L=>L*D);a(m,P[0].slice(0,3),P[B].slice(0,3),P[B+1].slice(0,3),P[Math.min(B+2,g)].slice(0,3),H)}}function u(m,p,M,y){for(let g=1;g<m.length;g++){let b=m[g-1],E=m[g];if(!E.m)continue;let C=E.x-b.x,A=E.r-b.r,w=Math.hypot(C,A),_=[],S=[];for(let T=0;T<=y;T++){let R=Math.cos(T*2*Math.PI/y),P=Math.sin(T*2*Math.PI/y),D=[A/w,-C/w*P,-C/w*R];_.push([b.x,p+b.r*P,M+(b.z??0)+b.r*R,...D]),S.push([E.x,p+E.r*P,M+(E.z??0)+E.r*R,...D])}c(E.m,_,S,b.shade??1,E.shade??1,E.lit?.[0]??1,E.lit?.[1]??1)}}function f(m,p,M,{faces:y=[-1,1],scale:g=null}={}){for(let b of y){let[E,C]=M[0];for(let[A,w,_,S=1]of M.slice(1)){let T=A-E,R=w-C,P=Math.hypot(T,R),D=[],B=[];m.forEach((H,L)=>{let[z,U]=g?g(H,L):[1,1],k=H.x?H.nx:0,j=H.x?H.ny:1/H.ny,J=[-H.nx*R/P,-H.ny*R/P,b*T/P];D.push([H.x+E*z*k,H.y+E*z*j,p+b*C*U,...J]),B.push([H.x+A*z*k,H.y+A*z*j,p+b*w*U,...J])}),_&&c(_,D,B,S),E=A,C=w}}}function d(m,p,M,y,g,b){let E=p.length,C=R=>{let P=p[(R+E)%E],D=p[(R+1)%E],B=Math.hypot(D[0]-P[0],D[1]-P[1]);return[(P[1]-D[1])/B,(D[0]-P[0])/B]},A=p.map(([R,P,D=0],B)=>{let H=C(!M&&!B?0:B-1),L=C(!M&&B===E-1?B-1:B),z=H[0]+L[0],U=H[1]+L[1],k=Math.hypot(z,U);z/=k,U/=k;let j=g/2/Math.max(.34,z*L[0]+U*L[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([J,ie])=>y(R+J*j*z,P+J*j*U,ie*(b+D)))}),[w,_]=p[0],S=y(w,_,0),T=y(w,_,1).map((R,P)=>R-S[P]);for(let R=0;R<(M?E:E-1);R++){let P=A[R],D=A[(R+1)%E];for(let B=0;B<3;B++)a(m,P[B],D[B],D[B+1],P[B+1],T)}}function x(m,p,M,y,g,b){for(let{points:E,closed:C,crossings:A}of p){let w=[],_=E.length-(C?0:1);for(let S=0;S<_;S++){let[T,R]=E[S],[P,D]=E[(S+1)%E.length],B=.72*y/Math.hypot(P-T,D-R);w.push([T,R,0]);let H=0;for(let{at:L,over:z}of A){if(Math.floor(L)!==S)continue;let U=L-S,k=z?b:-b;for(let j of[Math.max(U-B,H+.02),Math.min(U+B,.985)])j<=H||(w.push([T+j*(P-T),R+j*(D-R),k]),H=j)}}C||w.push([...E.at(-1),0]),d(m,w,C,M,y,g)}}function v(){let m=new nt,p=n.length/3,M=new Int8Array(4*p);for(let b=0;b<p;b++)for(let E=0;E<3;E++)M[4*b+E]=Math.round(127*e[3*b+E]);let y=new Uint16Array(4*p),g=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,g[b]=255*Math.min(1,s[b])+.5;return m.setIndex(r),m.setAttribute("position",new Be(n,3)),m.setAttribute("normal",new tt(M,4,!0)),m.setAttribute("uv",new Be(t,2)),m.setAttribute("color",new tt(y,4,!0)),m.setAttribute("finish",new tt(g,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:u,sweep:f,strap:d,weave:x,finish:v}}function jp(n){let e=new dt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ue},bounce:{value:new Ue}},i=d_(t),s=(N,W,Z,se=0,K=0)=>{let{r:oe,g:he,b:de}=new Ue(N);return{r:oe,g:he,b:de,metal:W,rough:Z,service:se/8,siren:K}},r=s(329999,.3,.74),o=s(1713202,.5,.5),a=s(923169,.42,.58),c=s(3556954,.7,.4),l=s(666211,.3,.36),h=s(14721098,.94,.28),u=s(9328176,.85,.4),f=s(16754243,.2,.4,.5),d=s(16752955,.1,.4,4.6),x=s(8117478,.1,.4,1.1),v=s(2821385,.2,.3,0,1),m=(N,W=16752955)=>s(W,.1,.5,N),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},M=nd(p,14,12,2),g=nd({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=N=>{let W=1;for(;W<g.length-1&&g[W].x<N;)W++;let Z=g[W-1],se=g[W];return Z.y+(se.y-Z.y)*(N-Z.x)/(se.x-Z.x)+.22},E={rise:.66,run:.92,width:Math.hypot(.66,.92)};function C(N,W,Z){let se=W/E.width,K=-Z*E.run/E.width;return[N.x+(E.rise*se+K)*N.nx,N.y+(E.rise*se+K)*N.ny,-7.42+E.run*se+Z*E.rise/E.width]}let A=Ql(),w=Ql(),_=Ql(),S=Ql();function T(){let N=s(16754243,.2,.4,.3);w.sweep(M,-7.7,[[.02,0],[.02,.046,r],[.008,.058,u],[.008,.084,N],[-.006,.1,h],[-.004,.15,a],[.012,.18,u],[0,.2,h],[0,.225,h],[.02,.245,u],[.02,.28,r],[.075,.28,r],[.088,.292,h],[.104,.292,h],[.115,.28,u],[.62,.28,a]]);let W=M.filter(K=>K.y>3.6);for(let[K,oe,he,de,ye]of[[0,.05,u,0,.035],[.05,.085,h,.035,.035],[.085,.12,u,.035,0],[.12,.2,r,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,r,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,u,.04,0]]){let Ae=(F,I)=>W.map(G=>{let $=(ye-de)/(oe-K),le=E.rise/E.width,X=E.run/E.width,me=1/Math.hypot(1,$),ue=-$*me;return[...C(G,F,I),G.nx*(ue*le-me*X),G.ny*(ue*le-me*X),ue*X+me*le]});w.strip(he,Ae(K,de),Ae(oe,ye))}let Z=[],se=[];for(let K of W){let[oe,he]=C(K,E.width,0);Z.push([oe,he,-6.47,0,0,-1]),se.push([oe,Math.min(he,oe<5.85?b(oe):5.2),-6.47,0,0,-1])}w.strip(r,Z,se);for(let K of[4.35,5.5]){let oe=W.findIndex(ye=>ye.x>K),he=W[oe],de=(ye,Ae,F)=>C({x:he.x+ye*he.ny,y:he.y-ye*he.nx,nx:he.nx,ny:he.ny},Ae,F);w.strap(u,[[-.27,.566],[.27,.566]],!1,de,.15,.03),w.strap(d,[[-.21,.566],[.21,.566]],!1,de,.045,.042)}}function R(){let{half:se,spring:K,radius:oe,turn:he,apex:de}=p,ye=se-oe+oe*Math.cos(he),Ae=K+oe*Math.sin(he),F=-(ye*ye+(de-Ae)**2)/(2*((de-Ae)*Math.sin(he)-ye*Math.cos(he))),I=ye-F*Math.cos(he),G=Ae-F*Math.sin(he),$=(te,ee,fe)=>{let xe=(Math.abs(te)-I)/F,Re=Math.sqrt(1-xe*xe);return C({x:te,y:G+F*Re,nx:Math.sign(te)*xe,ny:Re},ee+.566,fe)},le=[0,-.81,.58],X=te=>Math.abs(te)<2.94?.5:.5*(3.48-Math.abs(te))/(3.48-2.94),me=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let te=1;te<me.length;te++){let ee=me[te-1],fe=me[te];A.face(l,$(ee,-X(ee),.012),$(fe,-X(fe),.012),$(fe,X(fe),.012),$(ee,X(ee),.012),le)}let ue=(te,ee,fe)=>$(te,ee,fe+.012),ne=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];A.strap(h,ne,!0,ue,.05,.062),A.strap(u,ne.map(([te,ee])=>[te*.985,ee*.885]),!0,ue,.016,.022),A.weave(h,Ca(Kp(7,.84,1.12)),(te,ee,fe)=>ue(te,1.05*ee,fe),.042,.036,.016);for(let te of[-1,1])A.strap(u,[[te*2.955,-.445],[te*2.955,.445]],!1,ue,.03,.058);for(let te=-3;te<=3;te++){let ee=ui(8,te?.062:.078,te*.84,0,Math.PI/8);A.strap(te?u:h,ee,!0,ue,.022,.03),A.face(te?f:x,...[1,3,5,7].map(fe=>ue(...ee[fe],.012)),le)}for(let te of[-1,1])A.strap(h,ui(4,.1,te*3.16,0),!0,ue,.024,.03)}function P(){A.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),A.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),A.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let N=-6;N<=6;N++){let W=N*1.18;A.box(o,W-.55,W+.55,.055,.235,-7.57,-7.525,"kb"),A.box(u,W-.16,W+.16,.1,.18,-7.525,-7.5,"k"),A.box(d,W-.132,W+.132,.122,.158,-7.5,-7.485,"k")}for(let[N,W,Z,se]of[[.99,.038,h,20],[.923,.016,u,8],[.48,.017,c,8]])A.rod(Z,[-7.78,N,-7.35],[7.78,N,-7.35],W,se);for(let N=-5;N<=5;N++){let W=N*1.516;A.rod(o,[W,0,-7.35],[W,.982,-7.35],.032,8);for(let[Z,se,K,oe]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,u]])A.rod(oe,[W,Z,-7.35],[W,Z+se,-7.35],K,10,Z<.87);A.rod(u,[W-.058,.99,-7.35],[W+.058,.99,-7.35],.048,14);for(let Z of[-1,1])A.rod(h,[W+Z*.046,.99,-7.35],[W+Z*.067,.99,-7.35],.052,16,!0)}}function D(N,W,Z){let se=({y:K,x:oe})=>{let he=Math.exp(-(((K-4.3)/1.25)**2)),de=Math.max(0,1-K/.9);return[.86+.75*he*(oe>4?1:0)+.1*de,1+.28*de*de-.2*Math.max(0,1-oe/7)]};if(N.sweep(g,W,[[.055,0],[.055,.042,r,.5],[.012,.056,u],[0,.07,h],[0,.088,h],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,r,.5],[.1,.25,r,.5],[.108,.268,u],[.36,.268,o],[.372,.25,r,.5],[.392,.25,h],[.402,.232,r,.5],[.72,.2,a,.7]],{scale:se}),N.box(u,7.735,7.8,.92,2.2,W-.058,W+.058,"r"),N.box(d,7.726,7.74,1,2.12,W-.017,W+.017,"r"),N.box(c,7.7,8.05,0,.13,W-.4,W+.4,"br"),N.box(h,7.712,8.05,.13,.152,W-.385,W+.385,"br"),!!Z)for(let K=1;K<g.length;K++){let oe=g[K-1],he=g[K],de=Math.hypot(he.x-oe.x,he.y-oe.y),ye=Math.max(1,Math.round(de/.42));for(let Ae=0;Ae<ye;Ae++){let F=(Ae+.16)/ye,I=(Ae+.84)/ye;if(oe.y+(he.y-oe.y)*F<.3)continue;let[G,$]=se(oe),[le,X]=se(he);for(let me of[-1,1]){let ue=(te,ee)=>{let fe=G+(le-G)*te,xe=$+(X-$)*te,Re=oe.nx+(he.nx-oe.nx)*te,Se=oe.ny+(he.ny-oe.ny)*te;return[oe.x+(he.x-oe.x)*te+ee*fe*Re,oe.y+(he.y-oe.y)*te+ee*fe*Se,W+me*(.268*xe+.006)]},ne=.1/de;N.face(v,ue(F,.17),ue(I,.17),ue(I+ne,.235),ue(F+ne,.235),[0,0,me])}}}}let B=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function H(N,W,Z,se){let K=(Z-W)/se,oe=.28,he=.27,de=m(2.6,3021586);for(let ye=0;ye<3;ye++){let Ae=7.98-ye*he,F=Ae-he,I=3.2+ye*oe,G=I+oe,$=X=>Ae-he*(1-Math.sqrt(Math.max(0,1-X*X))),le=ye%2?se+1:se;for(let X=0;X<le;X++){let me=W+(X-ye%2/2)*K;for(let ue of[0,1]){let ne=te=>Math.min(Z,Math.max(W,me+(ue?1-te:te)*K));if(!(Math.abs(ne(0)-ne(.5))<1e-6)){for(let te=1;te<B.length;te++){let[ee,fe]=B[te-1],[xe,Re]=B[te],Se=I+fe*oe*.93,Fe=I+Re*oe*.93;N.face(de,[F,Se,ne(ee)],[F,Fe,ne(xe)],[$(Re),Fe,ne(.5)],[$(fe),Se,ne(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-fe)**2]),N.face(o,[F,Se,ne(ee)],[F,Fe,ne(xe)],[F,G,ne(xe)],[F,G,ne(ee)],[-1,0,0],[.7,.7,1,1]);let Y=_e=>_e-.055*(1-_e);ee&&N.face(u,[F-.004,Se,ne(ee)],[F-.004,Fe,ne(xe)],[F-.004,Fe+.016,ne(Y(xe))],[F-.004,Se+.008,ne(Y(ee))],[-1,0,0])}N.face(de,[F,I,ne(0)],[Ae,I,ne(.5)],[Ae,I,ne(0)],[Ae,I,ne(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!ue&&ne(0)>W&&N.box(h,F-.012,F+.016,I-.02,I+.03,ne(0)-.012,ne(0)+.012,"r")}}}}}function L(N,W,Z,se,K){H(N,W,Z,se),N.box(o,7.1,8.42,4.04,4.16,W,Z,"r"),N.box(h,7.088,7.1,4.16-.034,4.16-.012,W,Z,"r"),N.box(u,7.088,7.1,4.052,4.064,W,Z,"r");let he=Math.max(2,Math.round((Z-W)/.82));for(let I=0;I<=he;I++){let G=W+.05+(Z-W-.1)*I/he;N.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),N.box(u,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),I&&I%2&&N.box(d,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[I,G,$]of[[.92,.024,h],[.62,.011,u],[.32,.011,u]])N.rod($,[7.16,4.16+I,W+.03],[7.16,4.16+I,Z-.03],G,6);N.face(a,[8.34,4.16,W],[8.34,4.16,Z],[8.34,6.4,Z],[8.34,6.4,W],[-1,0,0]);let de=Math.max(2,Math.round((Z-W)/.8));for(let I=1;I<de;I++){let G=W+(Z-W)*I/de;Math.abs(G-K)>.55&&N.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let ye=td(.36,1.72),Ae=m(1),F=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let G=1;G<ye.length;G++){let $=ye[G-1],le=ye[G],X=(me,ue,ne)=>[ue,4.16+me.y+ne*(me.x?me.ny:1),K+I*(me.x+(me.x?ne*me.nx:0))];for(let[me,ue]of G===ye.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ne={...$,y:le.y+($.y-le.y)*ue},te={...le,y:le.y+($.y-le.y)*me};N.face(Ae,X(ne,8.33,0),X(te,8.33,0),[8.33,4.16+te.y,K],[8.33,4.16+ne.y,K],[-1,0,0],.5,[F(ne.y),F(te.y),F(te.y)*1.25,F(ne.y)*1.25])}N.face(u,X($,8.3,0),X(le,8.3,0),X(le,8.3,.06),X($,8.3,.06),[-1,0,0])}for(let I of[K-.18,K,K+.18])N.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");N.box(a,8.29,8.33,4.16+.82,4.16+.85,K-.36,K+.36,"r"),N.face(r,[5.95,5.36,W],[5.95,5.36,Z],[8.42,6.34,Z],[8.42,6.34,W],[0,-1,0],.35)}function z(){w.box(r,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(r,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(r,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),_.face(r,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),_.face(r,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),_.face(r,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let Z of[1.46,1.98])_.box(a,7.95,8.42,0,6.4,Z-.012,Z+.012,"rtb");let N=[],W=[];for(let Z of M){let[se,K]=C(Z,E.width,0);N.push([se,K,-6.52,0,0,1]),W.push([se+(8.42-se)*Z.nx,K+(6.42-K)*Z.ny,-6.52,0,0,1])}w.strip(r,N.slice(0,26),W.slice(0,26),.5)}function U(N,W,Z,se,K){for(let[de,ye]of se)for(let Ae=0;Ae<K;Ae++){let F=W+(Z-W)*Ae/K,I=W+(Z-W)*(Ae+1)/K,G=(X,me,ue=0)=>[X,b(X)+ue,me],$=(X,me)=>[G(de+X,F+X,me),G(ye-X,F+X,me),G(ye-X,I-X,me),G(de+X,I-X,me)],le=[[$(0,0),$(.1,0),o,1],[$(.1,0),$(.114,.004),h,.8],[$(.114,.004),$(.15,.06),a,.8],[$(.15,.06),$(.24,.06),o,.7],[$(.24,.06),$(.27,.11),a,.5]];for(let[X,me,ue,ne]of le)for(let te=0;te<4;te++)N.face(ue,X[te],X[(te+1)%4],me[(te+1)%4],me[te],[0,-1,0],ne);N.face(a,...$(.27,.11),[0,-1,0],.8)}let oe=b(5.85);N.box(o,5.74,5.98,oe-.2,oe+.12,W,Z,"tfk"),N.box(h,5.728,5.74,oe-.17,oe-.15,W,Z,"rfk"),N.box(u,5.76,5.96,oe-.214,oe-.2,W,Z,"tfk");let he=Math.round((Z-W)/.95);for(let de=0;de<he;de++){let ye=W+(Z-W)*(de+.5)/he;N.box(d,5.835,5.885,oe-.222,oe-.213,ye-.11,ye+.11,"t")}}function k(N,W,Z,se,K,oe,he=a){let de=new gt([[Z,0],[se,0],[se,K],[Z,K]].map(I=>new Ee(...I)));for(let I of oe)de.holes.push(new vn(I.map(G=>new Ee(...G))));let ye=new Mi(de),Ae=ye.attributes.position,F=ye.index;for(let I=0;I<F.count;I+=3){let[G,$,le]=[0,1,2].map(X=>{let me=F.getX(I+X);return[W,Ae.getY(me),Ae.getX(me)]});N.face(he,G,$,le,le,[-1,0,0])}ye.dispose()}function j(N,W,Z,se,K=.12){let oe=td(Z,se-K),he=oe.map(I=>[W+I.x,K+I.y]).concat(oe.slice(1).reverse().map(I=>[W-I.x,K+I.y]));for(let I of[-1,1])for(let G=1;G<oe.length;G++){let $=oe[G-1],le=oe[G],X=(me,ue,ne=0)=>[ue,K+me.y+ne*(me.x?me.ny:1),W+I*(me.x+(me.x?ne*me.nx:0))];N.face(o,X($,7.98),X(le,7.98),X(le,8.32),X($,8.32),[-1,-J($),-I*J($)],[1,1,.4,.4]),N.face(h,X($,7.972),X(le,7.972),X(le,7.972,.022),X($,7.972,.022),[-1,0,0]),N.face(u,X($,7.975,.05),X(le,7.975,.05),X(le,7.975,.062),X($,7.975,.062),[-1,0,0])}let de=[0,.12,.3,.6,1.05,1.7,se-K],ye=m(4.6,2758411),Ae=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<de.length;I++)for(let G of[-1,1]){let $=de[I-1],le=de[I];N.face(ye,[8.32,K+$,W],[8.32,K+$,W+G*Z],[8.32,K+le,W+G*Z],[8.32,K+le,W],[-1,0,0],[.7,.3,.3,.7],[Ae($),.35*Ae($),.35*Ae(le),Ae(le)])}N.box(h,8.306,8.32,K+.3,1.84,W-.008,W+.008,"r");let F=(I,G,$)=>[8.318-$,2.02+G,W+I];N.strap(h,ui(8,.13,0,0,Math.PI/8),!0,F,.018,.02);for(let I of[0,Math.PI/4])N.strap(u,ui(4,.118,0,0,I),!0,F,.014,.014+.004*I);return N.box(u,7.965,8.3,K,K+.045,W-Z,W+Z,"rb"),N.box(d,7.95,7.972,K+.155,K+.195,W-Z*.74,W+Z*.74,"r"),N.box(a,7.955,8.02,K+.045,K+.14,W-Z,W+Z,"rb"),he}let J=N=>N.ny>.02?N.ny:.02;function ie(){let se=Array.from({length:48},(F,I)=>{let G=I*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});k(w,7.98,-7.44,-3.98,3.2,[se]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:r,shade:.5},{x:7.965,r:1.635,m:r,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:r,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:r,shade:.4},{x:7.965,r:1.32,m:r,shade:.3}],1.52,-5.73,56);for(let F=0;F<16;F++){let I=(F+.5)*Math.PI/8,G=1.52+1.515*Math.sin(I),$=-5.73+1.515*Math.cos(I);G<.03||w.rod(h,[7.862,G,$],[7.846,G,$],.021,6,!0)}let K=12,oe=7,he=4,de=m(1.1,8014370);for(let F=0;F<K;F++){let I=(X,me)=>{let ue=(F+X*1.02)*2*Math.PI/K+.95*me,ne=1.41-.27*me**.8-.075*X;return[7.95+1.15*me,1.52+ne*Math.sin(ue),-5.73+ne*Math.cos(ue),ue]},G=(X,me)=>{let ue=I(X,me),ne=I(X+.02,me),te=I(X,me+.02),ee=[ne[0]-ue[0],ne[1]-ue[1],ne[2]-ue[2]],fe=[te[0]-ue[0],te[1]-ue[1],te[2]-ue[2]],xe=[ee[1]*fe[2]-ee[2]*fe[1],ee[2]*fe[0]-ee[0]*fe[2],ee[0]*fe[1]-ee[1]*fe[0]],Se=(xe[1]*Math.sin(ue[3])+xe[2]*Math.cos(ue[3])>0?-1:1)/Math.hypot(...xe);return[ue[0],ue[1],ue[2],xe[0]*Se,xe[1]*Se,xe[2]*Se]};for(let X=0;X<he;X++){let me=X/he,ue=(X+1)/he,ne=[],te=[];for(let ee=0;ee<=oe;ee++)ne.push(G(me,ee/oe)),te.push(G(ue,ee/oe));w.strip(X===he-1?h:u,ne,te,.45+.5*me,.45+.5*ue)}let $=[],le=[];for(let X=0;X<=oe;X++){let me=X/oe,ue=I(1,me),ne=ue[3],te=[0,Math.cos(ne),-Math.sin(ne)];$.push([ue[0],ue[1],ue[2],...te]);let ee=1.41-.27*me**.8+.004;le.push([ue[0],1.52+ee*Math.sin(ne),-5.73+ee*Math.cos(ne),...te])}w.strip(de,$,le,.9)}let ye=F=>-.82*it.smoothstep(F,8.6,14.6),Ae=[{x:9.1,r:1.14,z:ye(9.1)}];for(let F=0;F<7;F++){let I=9.28+F*.86,G=.92**F,$=.8**F,le=(X,me,ue,ne=1)=>Ae.push({x:I+X,r:me,m:ue,z:ye(I+X),shade:ne});le(0,1.15,a,.5*G),le(.02,1.04,u,G),le(.03,1.02,h,G),le(.16,1.02,u,.7*G),le(.18,1.06,r,.4),le(.185,1.1,m(3.2*$),1),le(.2,1.15,r,.5),Ae.push({x:I+.56,r:1.15,m:m(4.4*$,3350543),z:ye(I+.56),shade:.4*G,lit:[1,.1]})}Ae.push({x:15.3,r:1.1,m:r,z:ye(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ye(15.3),shade:.5},{x:15.3,r:.57,m:f,z:ye(15.3)},{x:15.3,r:.01,m:r,z:ye(15.3),shade:.5}),w.turned(Ae,1.52,-5.73,40);for(let F=0;F<8;F++){let I=9+F*.78,G=I+.78,$=-5.73+ye(I),le=-5.73+ye(G),X=.78;w.face(a,[I,X,$-.86],[G,X,le-.86],[G,X,le+.86],[I,X,$+.86],[0,1,0],.9-.08*F);for(let me of[-1,1])w.face(m(1.5*.82**F),[I,X+.004,$+me*.62],[G,X+.004,le+me*.62],[G,X+.004,le+me*.65],[I,X+.004,$+me*.65],[0,1,0])}w.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function ce(){let N=[-2.96,.96].map(W=>j(_,W,.33,2.72));k(_,7.98,-3.46,1.46,3.2,N);for(let W of[-3.42,-2.5,.5,1.42])_.box(o,7.94,7.98,0,3.2,W-.03,W+.03,"rb")}function q(){_.face(r,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),_.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),_.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),_.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([Z,se,K])=>{_.rod(K,[8.2,.3,Z],[8.2,3.2,Z],se,10);for(let oe of[.5,1.5,2.5])_.rod(h,[8.2,oe,Z],[8.2,oe+.035,Z],se+.014,10,!0)});for(let Z=0;Z<13;Z++){let se=.62+Z*.17;_.face(a,[8.1,se,2.72],[8.1,se,3.2],[8.3,se+.13,3.2],[8.3,se+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let Z of[2.7,3.22])_.box(c,8.06,8.32,.5,2.86,Z-.02,Z+.02,"rb");_.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),_.box(d,7.905,7.916,.13,.17,2.58,3.06,"r")}function Q(){_.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),_.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let N=[];for(let de=0;de<=10;de++){let ye=Math.PI/2*(1-de/10);N.push({x:3.94+.584*Math.cos(ye),y:4.94+.584*Math.sin(ye),nx:Math.cos(ye),ny:Math.sin(ye)})}for(let de=1;de<=N.length-1;de++){let ye=N[de-1],Ae=N[de];for(let F of[-1,1])_.face(a,[ye.x,ye.y,4+F*.165],[Ae.x,Ae.y,4+F*.165],[4.6,5.6,4+F*.165],[4.6,5.6,4+F*.165],[0,0,F])}let W=[{x:0,y:5.524,nx:0,ny:1},...N,{x:4.524,y:0,nx:1,ny:0}];_.sweep(W,4,[[.03,0],[.03,.05,r],[.01,.066,u],[.01,.08,f],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,r],[.09,.23,r],[.1,.246,u],[.27,.246,o],[.29,.22,h],[.3,.16,r]]);let Z=3.72,se=td(1.02,4.25),K=6.42;_.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let de of[-1,1])for(let ye=1;ye<se.length;ye++){let Ae=se[ye-1],F=se[ye],I=(G,$,le)=>[K+de*(G.x+(G.x?$*G.nx:0)),.16+G.y+$*(G.x?G.ny:1),le];_.face(a,I(Ae,0,3.83),I(F,0,3.83),I(F,.09,Z),I(Ae,.09,Z),[0,0,-1],[.5,.5,1,1]),_.face(h,I(Ae,.09,Z),I(F,.09,Z),I(F,.112,Z),I(Ae,.112,Z),[0,0,-1]),_.face(o,I(Ae,.112,Z),I(F,.112,Z),I(F,.22,Z+.03),I(Ae,.22,Z+.03),[0,0,-1]),_.face(a,I(Ae,0,3.832),I(F,0,3.832),[K,.16+F.y,3.832],[K,.16+Ae.y,3.832],[0,0,-1],[.5,.5,1,1])}let oe=(de,ye,Ae)=>[K+de,2.55+ye,3.83-Ae],he=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];_.strap(h,he,!0,oe,.02,.02),_.strap(u,he.map(([de,ye])=>[de*.9,ye*.96]),!0,oe,.012,.012),_.weave(h,Ca(Ra([{points:ui(8,.5),reach:3}],1.12)),oe,.03,.026,.01),_.strap(u,ui(8,.56),!0,oe,.02,.02),_.box(u,K-.045,K+.045,.95,1.85,3.8,3.832,"f"),_.box(d,K-.014,K+.014,1.02,1.78,3.788,3.8,"f"),_.box(o,4.85,8,0,.16,3.66,3.835,"fb"),_.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let de=0;de<=4;de++){let ye=de*.87-.305,Ae=de*.87+.305;_.box(r,Math.max(0,ye-.05),Ae+.05,5.93,6.05,3.78,3.835,"f"),_.box(de?x:d,Math.max(0,ye),Ae,5.974,6.008,3.765,3.78,"f")}}function pe(){let K=[0,-1,0],oe=(X,me,ue)=>[X,6.24-ue,-1+me],he=(X,me)=>[X*Math.cos(me*2*Math.PI/64),X*Math.sin(me*2*Math.PI/64)],de=new gt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(X=>new Ee(...X)));de.holes.push(new vn(Array.from({length:64},(X,me)=>new Ee(...he(2.24,me)))));let ye=new Mi(de),Ae=ye.attributes.position;for(let X=0;X<ye.index.count;X+=3){let[me,ue,ne]=[0,1,2].map(te=>{let ee=ye.index.getX(X+te);return[Ae.getX(ee),6.05,-1+Ae.getY(ee)]});S.face(a,me,ue,ne,ne,K)}ye.dispose();let F=X=>{for(let me=1;me<X.length;me++){let[ue,ne]=X[me-1],[te,ee,fe,xe]=X[me],Re=te-ue,Se=ee-ne,Fe=Math.hypot(Re,Se),Y=[],_e=[];for(let Ce=0;Ce<=64;Ce++){let[Ne,we]=he(1,Ce),Me=[Ne*Se/-Fe,Re/Fe,we*Se/-Fe];Y.push([ue*Ne,ne,-1+ue*we,...Me]),_e.push([te*Ne,ee,-1+te*we,...Me])}S.strip(fe,Y,_e,xe??1)}};F([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,r,.5],[2.17,6.03,f],[2.15,6,h],[2.12,6,h],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=ui(16,2.09/Math.cos(Math.PI/16));S.weave(h,Ca(Ra([{points:I,reach:5}],1.1)),oe,.062,.06,.024);let G=ui(16,1,0,0,Math.PI/16);S.weave(u,Ca(Ra([{points:G,reach:4}],1)),oe,.036,.04,.014);let $=m(.24);for(let X=0;X<16;X++){let me=X*Math.PI/8,ue=1.8*Math.cos(me),ne=1.8*Math.sin(me),te=ui(8,.074,ue,ne,me);S.strap(u,te,!0,oe,.02,.034),S.face($,...[1,3,5,7].map(ee=>oe(...te[ee],.012)),K)}F([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,r,.5],[.33,6.24-.02,r,.5],[.31,6.24-.16,u],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let le=[];for(let X of[.24,.13,.001])le.push(Array.from({length:25},(me,ue)=>{let ne=ue*Math.PI/12;return[X*Math.cos(ne),6.24-.18+.05*(X/.24)**2,-1+X*Math.sin(ne),0,-1,0]}));S.strip(m(3),le[0],le[1],1,1,.2,.6),S.strip(m(3),le[1],le[2],1,1,.6,1)}z(),T(),R(),P(),ie(),L(w,-7.3,-3.99,10,-5.45),U(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(w,-3.72,!0),ce(),L(_,-3.45,1.45,15,-1),U(_,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),D(_,1.72,!1),L(_,1.99,3.7,5,2.86),U(_,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),q(),Q(),pe();for(let[N,W,Z]of[["window",A],["bow",w,!0],["stern",_,!0],["rosette",S]]){let se=W.finish();for(let K of Z?[1,-1]:[1]){let oe=new ke(se,i);oe.name="Gallery \u2022 "+N,oe.scale.x=K,oe.receiveShadow=!0,e.add(oe)}}n.add(e);let be=new Ue(.05,.1,.24),Te=new Ue(.2,.25,.42),Le=new Ue(1.15,.62,.26),Xe=new Ue(.34,.17,.06);return e.update=(N,{dawn:W,alert:Z,homing:se=0})=>{let K=Math.max(0,2*W-1);t.service.value=1-.86*Z-.15*K,t.siren.value=Z,t.homing.value=se,t.daylight.value=.3+.8*K,W<.5?t.skylight.value.lerpColors(be,Te,2*W):t.skylight.value.lerpColors(Te,Le,K),t.bounce.value.copy(Xe).multiplyScalar(K)},e.update(0,{dawn:.5,alert:0}),e}var $e=Math.PI,zt=V,{lerp:Ye,clamp:kn,smoothstep:Qt}=it,ih=40,id=null;function f_(){if(id)return id;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=Float32Array.from({length:e*e*2},()=>.12+.76*s());for(let a=0;a<n;a++){let c=58*s(),l=a*2*$e/n;for(let h=0;h<n;h++){let u=81,f=81,d=h*e/n,x=a*e/n;for(let M=Math.floor(d)-1;M<=Math.floor(d)+1;M++)for(let y=Math.floor(x)-1;y<=Math.floor(x)+1;y++){let g=2*((M+e)%e+e*((y+e)%e)),b=d-M-r[g],E=x-y-r[g+1],C=b*b+E*E;C<u?(f=u,u=C):C<f&&(f=C)}let v=h*2*$e/n,m=.5+.5*Math.sin(v+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*v)),p=2*(a*n+h);t[p]=255-c-26*s(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(f)-Math.sqrt(u))*15)*(.12+.88*m*m)}}let o=new Xt(t,n,n,Kr);return o.wrapS=o.wrapT=Dt,o.generateMipmaps=!0,o.minFilter=Ut,o.magFilter=Mt,o.anisotropy=4,o.needsUpdate=!0,id=o,o}function Qp(n){let e=Array.from({length:ih},()=>new lt),t=Array.from({length:ih},()=>new lt),i={};return Object.entries(n).forEach(([s,[r,o,a,c=0,l=0,h=0]],u)=>{let{r:f,g:d,b:x}=new Ue(r);e[u].set(f,d,x,h),t[u].set(o,a,c,l),i[s]=u}),{slot:i,paint:e,trait:t}}var p_=st.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),m_=`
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
`,g_=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function x_(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${m_}
    uniform vec4 paint[${ih}], trait[${ih}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",g_).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${p_}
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
  `)}function e0(n,e,{bay:t=!1,overlay:i=null,turns:s=0}={}){let r=new Qe(i?{transparent:!0,depthWrite:!1}:{});return t&&(r.defines.BAY=""),i&&(r.defines.OVERLAY=""),s&&(r.defines.TURNS=s),r.grain=i||f_(),r.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:r.grain}}),x_(o)},r}var v_=(()=>{let n=[],e=[];for(let r=0;r<8;r++)n.push([r&1?1:-1,r&2?1:-1,r&4?1:-1]);let t=(r,o)=>n[r].map((a,c)=>a*(c===o?1:.8));function i(...r){let[o,a,c]=r.map(([h,u])=>new zt(...t(h,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&r.reverse(),e.push(...r.map(([h,u])=>3*h+u))}function s(r,o,a,c){i(r,o,a),i(o,c,a)}for(let r=0;r<3;r++){let o=1<<(r+1)%3,a=1<<(r+2)%3,c=1<<r;for(let u of[0,c])s([u,r],[u+o,r],[u+a,r],[u+o+a,r]);let l=(r+1)%3,h=(r+2)%3;for(let u of[0,o,a,o+a])s([u,l],[u,h],[u+c,l],[u+c,h])}for(let r=0;r<8;r++)i([r,0],[r,1],[r,2]);return e})(),ot=(n,e,t)=>Array.from({length:t+1},(i,s)=>n+(e-n)*s/t);function uo(n,e){let t=n.length,i=new Float64Array(t),s=new Float64Array(t);for(let r=1;r<t-1;r++){let o=n[r]-n[r-1],a=n[r+1]-n[r],c=6*((e[r+1]-e[r])/a-(e[r]-e[r-1])/o),l=2*(o+a)-o*s[r-1];s[r]=a/l,i[r]=(c-o*i[r-1])/l}for(let r=t-2;r>0;r--)i[r]-=s[r]*i[r+1];return r=>{let o=0;for(;o<t-2&&r>n[o+1];)o++;let a=n[o+1]-n[o],c=kn((r-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function t0(n){let e=[],t={frame:new Ge,bake:null,axle:0},i=new zt,s=new zt;function r(M,y,{at:g=null,spin:b=null,matrix:E=null,shade:C=1,lamp:A=1,fine:w=0}={}){let _=n.slot[M];if(_===void 0)throw new RangeError("Unknown finish "+M);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let S=new Ge;if(b&&S.makeRotationFromEuler(new xn(...b)),E&&S.multiply(E),g&&S.setPosition(...g),S.premultiply(t.frame),y.applyMatrix4(S),S.determinant()<0){let{array:D}=y.index;for(let B=0;B<D.length;B+=3)[D[B],D[B+1]]=[D[B+1],D[B]]}let{position:T,normal:R}=y.attributes,P=new Uint8Array(T.count*4);for(let D=0;D<T.count;D++){let B=typeof C=="number"?C:C[D],H=typeof A=="number"?A:A[D];if(t.bake){let[L,z]=t.bake(i.fromBufferAttribute(T,D),s.fromBufferAttribute(R,D));B*=L,H*=z}P.set([_,255*kn(B,0,1),255*kn(H,0,1),w||t.axle],4*D)}y.setAttribute("tone",new tt(P,4,!0));for(let D of Object.keys(y.attributes))["position","normal","uv","tone"].includes(D)||y.deleteAttribute(D);e.push(y)}function o(M,y,g,b){let E=new nt;return E.setAttribute("position",new Be(M,3)),E.setAttribute("normal",new Be(y,3)),E.setAttribute("uv",new Be(g,2)),E.setIndex(b),E}function a(M,y,g,b,E,C,A,w=.006,_){if(w<.004){let B=new ct(E,C,A),{uv:H,normal:L}=B.attributes;for(let z=0;z<H.count;z++)H.setXY(z,H.getX(z)*(L.getX(z)?A:E)+y,H.getY(z)*(L.getY(z)?A:C)+g+b);r(M,B,{at:[y,g,b],..._});return}let S=[E/2,C/2,A/2],T=Math.min(w,E*.45,C*.45,A*.45),R=[],P=[],D=[];for(let B=0;B<8;B++)for(let H=0;H<3;H++){let L=S.map((z,U)=>(B>>U&1?1:-1)*(U===H?z:z-T));R.push(...L),P.push(...[0,1,2].map(z=>z===H?Math.sign(L[z]):0)),D.push(...H===0?[L[2]+b,L[1]+g]:H===1?[L[0]+y,L[2]+b]:[L[0]+y,L[1]+g])}r(M,o(R,P,D,[...v_]),{at:[y,g,b],..._})}function c(M,y,g,{at:b=[0,0,0],axis:E=null,arc:C=2*$e,...A}={}){let w=[],_=[],S=[],T=[],R=y.slice(1).map(([B,H],L)=>{let z=B-y[L][0],U=H-y[L][1],k=Math.hypot(z,U)||1;return[U/k,-z/k]}),P=0;R.forEach((B,H)=>{let L=[y[H],y[H+1]],z=[R[H-1],R[H+1]].map(j=>{if(!j||j[0]*B[0]+j[1]*B[1]<.74)return B;let J=Math.hypot(j[0]+B[0],j[1]+B[1]);return[(j[0]+B[0])/J,(j[1]+B[1])/J]}),U=w.length/3,k=Math.hypot(L[1][0]-L[0][0],L[1][1]-L[0][1]);for(let j=0;j<2;j++)for(let J=0;J<=g;J++){let ie=C*J/g,ce=Math.sin(ie),q=Math.cos(ie);if(w.push(L[j][0]*ce,L[j][1],L[j][0]*q),_.push(z[j][0]*ce,z[j][1],z[j][0]*q),S.push(ie*Math.max(L[0][0],L[1][0]),P+j*k),J&&j){let Q=U+g+1+J,pe=U+J;L[0][0]&&T.push(pe-1,pe,Q),L[1][0]&&T.push(pe-1,Q,Q-1)}}P+=k});let D=new Ge;E&&D.makeRotationFromQuaternion(new on().setFromUnitVectors(new zt(0,1,0),new zt(...E).normalize())),r(M,o(w,_,S,T),{matrix:D,at:b,...A})}function l(M,y,g,b,{sides:E=g<.03?8:g<.08?12:20,top:C=g,edge:A=Math.min(.006,b*.3,g*.3),axis:w,..._}={}){let S=b/2;c(M,g<.03?[[0,-S],[g,-S],[C,S],[0,S]]:[[0,-S],[g,-S],[C,S-A],[C-A,S],[0,S]],E,{at:y,axis:w,..._})}function h(M,y,g,b,E=[0,1,0],C){c(M,[[g,0],[g*.84,b],[0,b]],6,{at:y,axis:E,...C})}function u(M,y,g,b,E=b<.02?6:b<.05?8:14,C){let A=new zt(...y),w=new zt(...g).sub(A),_=w.length();c(M,[[b,0],[b,_]],E,{at:y,axis:w.toArray(),...C})}function f(M,y,g,{steps:b=6*y.length,sides:E=g<.02?6:8,swell:C=null,closed:A=!1,...w}={}){let _=new Hn(y.map(H=>new zt(...H)),A,"centripetal"),S=_.computeFrenetFrames(b,A),T=_.getLength(),R=[],P=[],D=[],B=[];for(let H=0;H<=b;H++){let L=_.getPointAt(H/b),z=g*(C?C(H/b,H):1);for(let U=0;U<=E;U++){let k=2*$e*U/E,j=S.normals[H].clone().multiplyScalar(Math.cos(k)).addScaledVector(S.binormals[H],Math.sin(k));if(R.push(...L.clone().addScaledVector(j,z).toArray()),P.push(...j.toArray()),D.push(T*H/b,k*g),H&&U){let J=H*(E+1)+U,ie=J-E-1;B.push(ie-1,ie,J-1,ie,J,J-1)}}}r(M,o(R,P,D,B),w)}function d(M,y,g,b,{plane:E="xy",at:C=[0,0,0],...A}={}){let w=new yn(new gt(y.map(([S,T])=>new Ee(S,T))),{depth:g-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});w.translate(0,0,b-g/2);let _=new Ge;E==="zy"&&_.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&_.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),r(M,w,{matrix:_,at:C,...A})}function x(M,y,g,b,{flip:E=!1,lift:C=0,normal:A=null,shade:w=1,uv:_=null,...S}={}){typeof g=="number"&&(g=ot(0,1,g)),typeof b=="number"&&(b=ot(0,1,b));let T=[],R=[],P=[],D=[],B=[],H=1e-4,L=new zt,z=new zt,U=new zt,k=g.length,j=g[0],J=g[k-1],ie=b[0],ce=b[b.length-1];b.forEach((q,Q)=>g.forEach((pe,be)=>{let Te=y(pe,q);if(A)U.set(...A(pe,q));else{let Le=Math.max(j,pe-H),Xe=Math.min(J,pe+H),N=Math.max(ie,q-H),W=Math.min(ce,q+H);L.set(...y(Xe,q)).sub(z.set(...y(Le,q))),z.set(...y(pe,W)).sub(U.set(...y(pe,N))),U.crossVectors(z,L).normalize(),E&&U.negate()}if(T.push(Te[0]+C*U.x,Te[1]+C*U.y,Te[2]+C*U.z),R.push(U.x,U.y,U.z),P.push(..._?_(pe,q,Te):[Te[0]+Te[1],Te[2]+.37*Te[1]]),B.push(typeof w=="number"?w:w(pe,q,Te,U)),be&&Q){let Le=Q*k+be,Xe=Le-k;E?D.push(Xe-1,Xe,Le-1,Xe,Le,Le-1):D.push(Xe-1,Le-1,Xe,Xe,Le-1,Le)}})),r(M,o(T,R,P,D),{shade:B,...S})}function v(M,y,{shade:g=null,...b}={}){let E=M.map(([A,w],_)=>{let S=D=>{let[B,H]=[M[D],M[D+1]],L=Math.hypot(H[0]-B[0],H[1]-B[1]);return[(H[1]-B[1])/L,(B[0]-H[0])/L]},T=S(Math.max(0,_-1)),R=S(Math.min(M.length-2,_)),P=1+T[0]*R[0]+T[1]*R[1];return[A,w,(T[0]+R[0])/P,(T[1]+R[1])/P]}),C=new Map;for(let A=0;A<y.length-1;A++){let[w,_,S]=y[A],[T,R]=y[A+1];if(!S)continue;C.has(S)||C.set(S,[[],[],[],[],[]]);let[P,D,B,H,L]=C.get(S);for(let z=1;z<E.length;z++){let U=P.length/3,k=0;for(let[ie,ce]of[E[z-1],E[z]].entries()){for(let[q,Q]of[[w,_],[T,R]])P.push(ce[0]+q*ce[2],ce[1]+q*ce[3],Q),B.push(k,q+Q),L.push(g?g(ce[0],ce[1],q,Q):1);ie||(k=Math.hypot(E[z][0]-ce[0],E[z][1]-ce[1]))}let j=new zt(...P.slice(3*U,3*U+3)),J=new zt(...P.slice(3*U+3,3*U+6)).sub(j).cross(new zt(...P.slice(3*U+6,3*U+9)).sub(j)).normalize();for(let ie=0;ie<4;ie++)D.push(J.x,J.y,J.z);H.push(U,U+1,U+2,U+1,U+3,U+2)}}for(let[A,[w,_,S,T,R]]of C)r(A,o(w,_,S,T),{shade:R,...b})}function m(M){let y=t.frame.clone();M(1),t.frame.multiply(new Ge().makeScale(-1,1,1)),M(-1),t.frame.copy(y)}function p(M,y){let g=new ke(Tt(e),M);g.name=y;for(let b of e)b.dispose();return e=[],g}return Object.assign(t,{add:r,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:u,hose:f,plate:d,patch:x,beam:v,both:m,take:p,last:()=>e[e.length-1]})}var od=(n,e)=>uo(n.map(t=>t[0]),n.map(t=>t[e])),n0=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],ad=n0[0].slice(1).map((n,e)=>od(n0,e+1)),[fr,r0]=ad;function Ln(n,e){let[t,i,s,r,o,a,c]=ad.map(h=>h(e));if(n<=$e/2){let h=t*Math.sin(n),u=h/o;return[h,i+s*Math.cos(n)+(u<1?r*(1-u*u)**3:0),e]}let l=2*n/$e-1;return[t*Ye(Math.sin(n),1-l,c),i-a*Ye(-Math.cos(n),l,c),e]}function o0(n,e=1){let i=new zt,s=new zt,r=new zt;return(o,a)=>(i.set(...n(o+.001,a)).sub(r.set(...n(o-.001,a))),s.set(...n(o,a+.001)).sub(r.set(...n(o,a-.001))),s.cross(i).normalize().multiplyScalar(e).toArray())}var Ai=o0(Ln),a0=(n,e)=>Ln(nh(n,e),e)[0];function nh(n,e){let t=.3,i=2.7;for(let s=0;s<26;s++){let r=(t+i)/2;Ln(r,e)[1]>n?t=r:i=r}return t}var sh=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],c0=sh.map(([n,e,t,i,s],r)=>[1.24+(n-1.3)*.9,e-.43-.018*r,t+(i-t)*.22,i-.1*(i-t),s*.84]);function i0(n){let e=n[0].map((i,s)=>uo(ot(0,1,n.length-1),n.map(r=>r[s]))),t=(i,s)=>{let[r,o,a,c,l]=e.map(d=>d(s)),h=(1-Math.cos(i))/2,f=10*(.2969*Math.abs(Math.sin(i/2))-.126*h-.3516*h*h+.2843*h**3-.1036*h**4);return[r,o+(c-a)*.1*h*(1-h)+Math.sign(Math.sin(i))*l*f,a+(c-a)*h]};return t.rows=n,t}function s0(n,e,t,i,s){let r=n(0,0)[2],o=n($e,0)[2],a=new Map;function c(h){let u=Math.round(h*1e6);if(a.has(u))return a.get(u);let f=(1-Math.cos(h))/2,d=new zt(...n(h,0)),x=n(-h,0)[1],v=(d.y+x)/2,m=Ye(r-t,o+i,f),p=Ye(r0(m)+e,v,Qt(m,r-.1,r+1.1)),M=(_,S)=>new zt(...Ln(nh(_,S),S)),y=nh(p+(d.y-v)*1.25+s*Math.sin(h),m),g=new zt(...Ln(y,m)),b=new zt(...Ai(y,m)),E=M(p,Ye(r+.4,o-.4,f)).sub(g),C=d.distanceTo(g)*1.15;E.addScaledVector(b,-E.dot(b)).normalize().multiplyScalar(C);let A=new zt(...n(h,.004)).sub(d).normalize().multiplyScalar(C),w=[g,E,d,A];return a.set(u,w),w}function l(h,u){let[f,d,x,v]=c(h),m=u*u,p=m*u;return f.clone().multiplyScalar(2*p-3*m+1).addScaledVector(d,p-2*m+u).addScaledVector(x,3*m-2*p).addScaledVector(v,p-m).toArray()}return l.edge=h=>{let u=(h-r+t)/(o+i-r+t),f=Math.acos(1-2*kn(u,0,1));return u<=0||u>=1?$e/2:nh(c(f)[0].y,h)},l}var y_=[sh,c0].map(n=>{let[e,t,i]=[2,3,1].map(s=>uo(n.map(r=>r[0]),n.map(r=>r[s])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function l0(n,e,t,i=.12){let s=Math.abs(n),r=1;t>6.6&&t<13.3&&e<r0(t)-.06&&(r*=Qt(s,fr(t)-i,fr(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of y_){if(s>h+i||e>c(s)-.07)continue;let u=Qt(t,o(s)-i,o(s)+i)*(1-Qt(t,a(s)-i,a(s)+i));r*=1-u*Qt(s,l-.9,l-.5)*(1-Qt(s,h-i,h+i))}return r}function rh(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let s=$e/2*(2-n);return[i+t*Math.cos(s),t*Math.sin(s)]}if(n<5)return[i*(4-n),-t];if(n<7){let s=$e/2*(n-6);return[-i-t*Math.cos(s),t*Math.sin(s)]}return[i*(n-8),t]}var Ls=[0,...ot(1,3,6),4,...ot(5,7,6),8];function __(n,e,t){n.bake=(E,C)=>{let A=l0(E.x,E.y,E.z);return[(.5+.5*Qt(C.y,-1,.35))*(.62+.38*A),A]};let i=od([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),s=i0(sh),r=s0(s,0,.4,.24,.15),o=od([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(E,C)=>C/Math.max(fr(E),.05),c=E=>Math.asin(Math.min(.9,i(E)/fr(E))),l=7.74,h=9.78,u=E=>{let C=kn((E-l)/(h-l),0,1),A=Math.asin(Math.min(.95,.8*ad[4](E)/fr(E))),w=c(E)+a(E,.016);return w+Math.max(0,A-w)*Math.pow(4*C*(1-C),Ye(1.05,.42,Math.min(1,C*1.5)))},f=[...ot(0,1,9).map(E=>6.63+(l-6.63)*E**1.35),...ot(0,1,15).map(E=>Ye(l,h,(1-Math.cos($e*E))/2)).slice(1),...ot(h,13.28,12).slice(1)],d=f.map(E=>Math.min(o(E),r.edge(E)-a(E,.045))),x=d.map((E,C)=>(d[Math.max(0,C-1)]+2*E+d[Math.min(d.length-1,C+1)])/4),v=E=>{let C=Math.max(1,f.findIndex(A=>A>=E));return Ye(x[C-1],x[C],(E-f[C-1])/(f[C]-f[C-1]))},m=f.filter(E=>E>=l&&E<=h);function p(E,C,A,w,_,S=f,T={}){let R=(P,D)=>Ye(A(D),w(D),P);E.patch(C,(P,D)=>Ln(R(P,D),D),_,S,{normal:(P,D)=>Ai(R(P,D),D),uv:(P,D,[B,H])=>[B+H,D],...T})}n.both(E=>{e.frame.makeScale(E,1,1);let C=R=>c(R)+a(R,.016),A=R=>R>l&&R<h?u(R)+a(R,.022)*Math.min(1,(u(R)-C(R))*12):C(R);p(n,"ivory",()=>0,c,3),p(n,"gold",c,C,1),p(n,"gold",u,A,1,m,{lift:.003}),p(n,"navy",A,v,5),p(n,"gold",v,R=>v(R)+a(R,.015),1),p(n,"ivory",R=>v(R)+a(R,.015),R=>$e/2-a(R,.011),3),p(n,"gold",R=>$e/2-a(R,.011),R=>$e/2+a(R,.011),1);let w=ot(0,1,9),_=R=>$e/2+a(R,.011),S=(R,P)=>Ye(_(P),$e,R);E>0?p(n,"ivory",_,()=>$e,w.length-1):b_(n,e,S,f,w);for(let[R,P,D]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Ln,ot(P,D,14),[R,R+.005],{normal:Ai,lift:.0012,fine:5});for(let[R,P,D,B]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let H of[D,B])n.patch("seam",Ln,[H,H+a(R,.005)],ot(R,P,6),{normal:Ai,lift:.0012,fine:5});for(let H of[R,P])n.patch("seam",Ln,ot(D,B,5),[H,H+.005],{normal:Ai,lift:.0012,fine:5});for(let H of[D+.06,B-.06])for(let L of[R+.04,P-.035])n.bolt("bare",Ln(H,L),.012,.004,Ai(H,L))}p(e,"glass",C,u,7,m,{lamp:.56});let T=(R,P)=>{let D=Ln(R,P),B=Ai(R,P);return D.map((H,L)=>H-.028*B[L])};n.patch("cabin",(R,P)=>T(R*C(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(R,P)=>T(Ye(u(P),1.5,R),P),3,m,{flip:!0,shade:(R,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),M_(n);for(let[E,C]of[sh,c0].entries()){let A=E?i0(C):s,w=o0(A,-1),_=E?s0(A,-.3,.2,.16,.085):r,S=ot(0,1,16).map(D=>1-(1-D)**1.25),T=D=>Ye(2.62,E?2.1:1.86,Qt(D,.03,.4)),R=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,T,6],["gold",T,D=>T(D)+.035,1],["navy",D=>T(D)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*$e-.15,6]],P=R.map(([,D,B,H])=>ot(D(0),B(0),H));n.both(()=>{for(let[U,k,j,J]of R){let ie=(ce,q)=>Ye(k(q),j(q),ce);n.patch(U,(ce,q)=>A(ie(ce,q),q),J,S,{flip:!0,normal:(ce,q)=>w(ie(ce,q),q),uv:(ce,q,[Q,,pe])=>[Q,pe]})}for(let[U,k]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let j=k.length-1,J=[k[0],k[j]].map(ie=>[ie,Ye(ie<1?0:ie>4?2*$e:$e,ie,.06)]);n.patch(U,(ie,ce)=>{let q=1-Qt(ce,0,.8),Q=Ye(J[0][0],J[0][1],q),pe=Ye(J[1][0],J[1][1],q);return _(Ye(Q,pe,(ie-k[0])/(k[j]-k[0])),ce)},k,4,{flip:!0,uv:(ie,ce,[q,Q,pe])=>[q+Q,pe]})}let D=(U,k)=>n.patch("seam",A,U,k,{flip:!0,normal:w,lift:.0013,fine:5});for(let U of[.2,.44,.66])D(ot(.2,2.55-.5*U,6),[U,U+9e-4]),D(ot(3.3,2*$e-.2,7),[U,U+9e-4]);D([2*$e-2.12,2*$e-2.112],ot(.03,.8,9));let[B,H,L,z]=C[C.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[B,H,(L+z)/2],axis:[0,0,1]})})}let M=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(E=>uo(ot(0,1,M.length-1),M.map(C=>C[E]))),g=(E,C)=>{let[A,w,_]=y.map(R=>R(C)),[S,T]=rh(E,w-_,_);return[2.08+S,1.27+T,A]},b=E=>E/(M.length-1);n.both(()=>{n.patch("throat",g,Ls,ot(0,b(2),5),{shade:(E,C)=>Ye(1,.05,kn(C/b(2),0,1)**.6)}),n.patch("gold",g,Ls,ot(b(2),b(4.3),5)),n.patch("ivory",g,Ls,ot(b(4.3),b(8),8),{uv:(E,C,[A,w,_])=>[A+w,_]}),n.patch("gold",g,Ls,ot(b(8),b(10),4)),n.patch("throat",g,Ls,ot(b(10),1,2),{shade:(E,C)=>kn((C-b(10))/b(1),.05,1)});for(let[E,C,A,w]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,E-w*.02,1.2,A*2.5,.02);for(let _=-6;_<=6;_++)n.patch("ion",(S,T)=>[2.08+(_+w*(.4-.8*S))*C/6.4,1.27+A*1.35*(T-.5),E+w*.003],1,1,{lamp:0})}for(let E=-3;E<=3;E++)n.block("steel",2.08+E*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let E=0;E<6;E++)n.block("void",2.819,1.27,10.3+E*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(E,C)=>{let[A,w]=rh(E,.56,.1735);return[2.08+A,1.27+w,C]},Ls,[10.86,10.865],{fine:5})}),sd(n,0,8.12,1.2,.2),sd(n,-1.95,10.55,1.12,.255),sd(n,1.95,10.55,1.12,.255),w_(n),S_(e,t),n.bake=null}function M_(n){let e=(i,s)=>kn(.25+.9*Math.exp(-5*(s-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,s)=>[i*(a0(1.55,s)-.03),1.55,s],ot(-1,1,2),ot(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,s)=>{let r=Ln(i,9.76);return[r[0]*.96,Ye(1.55,r[1]-.03,s),9.74]},ot(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,s,r]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[r-.01,0],[r,.006],[r-.004,.016]],18,{at:[i,s,8.386],axis:[0,0,1]}),n.lathe("dial",[[r-.012,.004],[0,.004]],14,{at:[i,s,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,s)=>{let r=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(r.length-1),a=Math.min(r.length-2,Math.floor(o)),c=o-a;return[s,Ye(r[a][1],r[a+1][1],c),Ye(r[a][0],r[a+1][0],c)]};n.patch("leather",(i,s)=>{let[,r,o]=t(s,i),a=Math.abs(i)**3*6;return[i,r+a*.5,o-a*1.2*s]},ot(-.23,.23,8),14,{shade:(i,s,[,r,o])=>e(r,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(s,r)=>{let[,o,a]=t(Ye(.5,1,r),0);return[i+(s-.5)*.045+i*.12*Math.sin(3*r),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function b_(n,e,t,i,s){let a=S=>$e/2+.011/fr(S),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(S=>l.every(T=>Math.abs(S-T)>.02)),...l].sort((S,T)=>S-T),u=(S,T)=>Ai(t(S,T),T),f=(S,T)=>Ln(t(S,T),T),d=(S,T,[R,P])=>[R+P,T];n.patch("ivory",f,s.slice(0,c[0]+1),h,{normal:u,uv:d}),n.patch("ivory",f,s.slice(c[1]),h,{normal:u,uv:d}),n.patch("ivory",f,s.slice(c[0],c[1]+1),h.filter(S=>S<=l[0]),{normal:u,uv:d}),n.patch("ivory",f,s.slice(c[0],c[1]+1),h.filter(S=>S>=l[1]),{normal:u,uv:d});let x=(s[c[0]]+s[c[1]])/2,v=(s[c[1]]-s[c[0]])/2,m=(S,T)=>{let R=Math.cos(S),P=Math.sin(S),D=(Math.abs(R)**9+Math.abs(P)**9)**(-1/9);return[x+v*T*D*P,8.44+.145*T*D*R]},p=ot(0,2*$e,32),M=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(S,T)=>{let R=Math.min(3,Math.floor(T*4)),P=T*4-R,[D,B]=m(S,Ye(M[R][0],M[R+1][0],P)),H=u(D,B);return f(D,B).map((L,z)=>L+H[z]*Ye(M[R][1],M[R+1][1],P))},p,4,{flip:!1}),e.patch("glass",(S,T)=>f(...m(S,Math.max(.001,T*.86))),p,2,{lamp:.12,normal:(S,T)=>u(...m(S,Math.max(.001,T*.86)))});let[y,g,b,E,C]=[.1,1.235,1.5,8.44-.22,8.44+.24],A=(S,T,R)=>Ye(y,a0(T,R)-.012,S),w=(S,T,R)=>kn(1.2-1.7*Math.hypot(S-.42,T-1.46,R-8.44),.08,1),_=(S,T)=>n.patch("cabin",S,4,4,{shade:(R,P,D)=>w(...D),lamp:0,...T});_((S,T)=>[y,Ye(g,b,S),Ye(E,C,T)],{flip:!0}),_((S,T)=>{let R=Ye(E,C,T);return[A(S,g,R),g,R]}),_((S,T)=>{let R=Ye(g,b,T);return[A(S,R,E),R,E]},{flip:!0}),_((S,T)=>{let R=Ye(g,b,T);return[A(S,R,C),R,C]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),E_(n,.4,g+.004,8.44+.02)}function E_(n,e,t,i){let s=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[r,o,a,c]=[0,1,2,3].map(h=>uo(ot(0,1,7),s.map(u=>u[h])));n.patch("boot",(h,u)=>{let f=Math.max(0,-Math.cos(h))*(1-u);return[e+a(u)*Math.sin(h)*(1-.12*f),t+o(u)-.008*f,i+r(u)+c(u)*Math.cos(h)]},ot(0,2*$e,16),ot(0,1,9),{flip:!0,lamp:0,shade:(h,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,u)=>[e+.039*Math.sin(h),t+.106+.016*(u-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,ot(0,2*$e,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function sd(n,e,t,i,s){let r=!e,o=r?.1:.14,a=r?.1:.145,c=n.frame.clone();n.frame.multiply(new Ge().makeTranslation(e,0,t));let l=[[s*.56,-.5],[s*.84,-.55],[s*.97,-.38],[s,-.09],[s*.97,0],[s,.09],[s*.97,.38],[s*.84,.55],[s*.56,.5]].map(([y,g])=>[y,g*o]);for(let y of[-1,1]){let g=[y*a,s,0];n.lathe("rubber",l,18,{at:g,axis:[1,0,0]}),n.lathe("silver",[[s*.57,.44*o],[s*.5,.4*o],[s*.42,.12*o],[s*.2,.2*o],[s*.17,.5*o],[0,.52*o]],14,{at:g,axis:[y,0,0]}),n.lathe("gold",[[s*.6,.43*o],[s*.57,.5*o]],16,{at:g,axis:[y,0,0]});for(let b=0;b<6;b++){let E=b*$e/3;n.lathe("void",[[s*.06,0],[0,0]],6,{at:[g[0]+y*o*.22,s+s*.33*Math.cos(E),s*.33*Math.sin(E)],axis:[y,0,0]})}if(!r)for(let b of[-1,1])n.plate("gold",[[s*.5,0],[s*1.42,0],[s*1.42,.05],[s*.86,.14]].map(([E,C])=>[b*E,C]),.13,.008,{plane:"zy",at:g})}let h=r?.75:1;n.drum("steel",[0,s,0],.042*h,a*2-o,{axis:[1,0,0]});let u=s+(i-s)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,g])=>[y*h,g]),16,{at:[0,s,0]}),n.rod("silver",[0,s+.05,0],[0,u+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,g])=>[y*h,g]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([y,g])=>[y*h,g]),16,{at:[0,u+.05,0]});let f=(s+u)/2+.02,d=r?-.17:.19,x=Math.sign(d);for(let[y,g]of[[s+.03,f-.012],[u+.03,f+.012]]){let b=Math.hypot(d,g-y),E=[(y-g)/b*.022,d/b*.022];n.plate("steel",[[x*.05+E[0]*x,y+E[1]*x],[d,g+E[1]*.7*x],[d,g-E[1]*.7*x],[x*.05-E[0]*x,y-E[1]*x]],.045,.005,{plane:"zy"})}n.drum("gold",[0,f,d],.017,.075,{axis:[1,0,0],sides:10});let v=r?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,v*.62],.02*h),n.rod("steel",[0,u+.13+(i-u)*.36,v*.56],[0,i+.08,v],.03*h),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,s+.03,.03],[.1*h,s+.14,.07],[.105*h,u,.055],[.09*h,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=r?.13:.2,p=r?.36:.42,M=r?.02:.005;n.block("void",0,i-.035+M,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+M,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let g=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",g,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",g.map(([b,E])=>[Ye(.1,b,.86),Ye(i-.075,E,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(r){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function w_(n){let t=(r,o,a=0)=>{let c=Ln(r,o),l=Ai(r,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(r,o,a,c,l,h,u)=>n.patch(r,(f,d)=>{let x=1+.16*Math.sin(3*f+u)+.1*Math.sin(7*f+2*u)+.05*Math.sin(13*f);return t(o+c*d*x*Math.sin(f),a+l*d*x*Math.cos(f),h)},ot(0,2*$e,22),1,{flip:!0,normal:(f,d)=>{let[x,v,m]=Ai(o+c*d*Math.sin(f),a+l*d*Math.cos(f));return[-1*x,v,m]}});for(let[r,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",r,o,a,c,.0014,l),i("bare",r,o,a*.72,c*.8,.0022,l+.3);let s=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([r,o,a])=>t(r,o,a));n.hose("gold",s,.013,{steps:20}),n.hose("polished",[s[2],s[2].map((r,o)=>(r+s[3][o])/2),s[3]],.0136,{steps:6});for(let r of[7.94,8.22])n.plate("steel",Ia(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,r]}),n.bolt("gold",[-1*.53,1.29,r+(r<8?-.01:.01)],.02,.012,[0,0,r<8?-1:1]),n.block("rubber",-1*.945,.385,r,.06,.03,.034,.006);for(let r of[.94,.55]){let o=Ye(.53,.94,(1.29-r)/.89);n.block("dark",-1*o,r,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),r+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),r+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),r+.0148,8.075,.085,.0045,.12,0)}}function S_(n,e){let t=(i,s,r,o,a,c)=>{let[l,h,u,f]=e[i],d=(x,v)=>{let m=s+(x-.5)*o,p=r+(.5-v)*a/Math.max(.4,fr(m));return[Ln(p,m),Ai(p,m)]};n.patch("ink",(x,v)=>{let[m,p]=d(x,v);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(x,v)=>[c>0?Ye(u,l,x):Ye(l,u,x),Ye(h,f,v)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Ia(n,e,t,i,s,r,o=7){let a=Math.atan2(s-e,i-n),c=Math.acos(kn((t-r)/Math.hypot(i-n,s-e),-1,1)),l=(h,u,f,d,x)=>ot(d,x,o).map(v=>[h+f*Math.cos(v),u+f*Math.sin(v)]);return[...l(n,e,t,a+c,a+2*$e-c),...l(i,s,r,a-c,a+c)]}var dr=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([s,r],o)=>ot(o*$e/2,(o+1)*$e/2,i).map(a=>[s*(n/2-t)+t*Math.cos(a),r*(e/2-t)+t*Math.sin(a)]));function T_(n,e,t){let i=new Ge().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(d,x)=>[(.42+.58*Qt(d.y,.05,.62))*(.7+.3*Qt(x.y,-1,.2)),Qt(d.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let d of[-.41,.61]){n.block("rubber",0,.43,d,1.2,.1,.06,.02);for(let x of[-.42,.42])n.drum("bare",[x,.43,d+Math.sign(d)*.033],.02,.012,{axis:[0,0,1],sides:6})}let s=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",s,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let d of[-.352,.352])n.hose("gold",[[d,1.21,-.13],[d,1.252,-.09],[d,1.252,.38],[d,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let d=0;d<12;d++){let x=(d+.5)*$e/6;n.bolt("bare",[.237*Math.cos(x),1.291,.13+.237*Math.sin(x)],.0105,.01)}let r=.29,o=(d,x,v)=>[d,x+v*.28,-.362+(x-.8)*.3-v*.96],a=[r,0,0];for(let[d,x]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,d,x],[.42,d,x],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ot(-1.05,4.2,22).map(d=>[-.09+.05*Math.cos(d),.665+.05*Math.sin(d),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let d=0;d<5;d++){let x=.032+.021*d;n.block("power",-.004+d*.034,.607+x/2,-.402,.022,x,.012,0)}for(let d of[.585,.745])n.hose("polished",[[-.25,d,-.37],[-.245,d,-.44],[-.2,d,-.455],[.2,d,-.455],[.245,d,-.44],[.25,d,-.37]],.0095,{steps:14,sides:5});for(let d of[-.055,.235])n.rod("polished",[d,.585,-.455],[d,.745,-.455],.007);for(let d=0;d<5;d++)n.block("steel",0,.868+d*.031,-.346+d*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",dr(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",dr(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let d=o(.25,.965,.02);n.plate("gold",dr(.21,.175,.04),.05,.008,{at:d,spin:a}),n.plate("dark",dr(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",dr(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let x of[-.036,.036])n.rod("bronze",o(.25+x,.89,.066),o(.25+x,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",dr(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",dr(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let E of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-E*.02],[.569,.77+.128,.33+b*.024+E*.02],.0032,4);for(let[b,E]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,E],.012,.008,{axis:[1,0,0],sides:6});let d=[.6,.97,.1],x=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,d[1],d[2]],axis:[1,0,0]}),n.plate("ivory",Ia(d[2],d[1],.098,x[2],x[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,E,C,A]of[[.64,...d.slice(1),.082],[.64,...x.slice(1),.068]])n.lathe("gold",[[A,-.01],[A,.012],[A*.88,.02],[A*.78,.02]],24,{at:[b,E,C],axis:[1,0,0]}),n.lathe("dark",[[A*.8,.006],[A*.66,.018],[A*.5,.018]],20,{at:[b,E,C],axis:[1,0,0]}),n.lathe("silver",[[A*.5,.01],[A*.46,.034],[A*.34,.042],[0,.042]],14,{at:[b,E,C],axis:[1,0,0]});let v=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>v.map((E,C)=>Ye(E,m[C],b)),M=m.map((b,E)=>b-v[E]);n.plate("steel",Ia(v[2],v[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[v,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",Ia(m[2],m[1],.042,x[2],x[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:M,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,E]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),E,.024,{axis:M,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,E)=>(E%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:M,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,E)=>E%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let E=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([C,A])=>[C,.7+b*A]);n.plate("silver",E,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([C,A])=>[C,.7+b*A]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let C=0;C<5;C++)n.block("rubber",.205+C*.028,.7+b*(.104+.006*Math.sin(C*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[C,A,w]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[C,.7+b*A,-.55],w,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[E,C]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let A=C.map((S,T)=>S-E[T]),w=Math.hypot(...A),_=S=>E.map((T,R)=>T+A[R]/w*S);n.drum("gold",_(.012),.027,.024,{axis:A,sides:6}),n.drum("silver",_(.036),.021,.03,{axis:A,sides:8})}}let g=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",g,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let E of[-1,1])n.plate("steel",Ia(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+E*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let E of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[E,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,h,u,f]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new vt(.29,.046),{matrix:new Ge().makeRotationY($e),spin:a,at:o(0,1.066,.0125)}),oh(e,l,h,u,f),n.bake=null,n.frame.identity(),e.frame.identity()}function oh(n,e,t,i,s){let{uv:r}=n.last().attributes;for(let o=0;o<r.count;o++)r.setXY(o,Ye(e,i,r.getX(o)),Ye(t,s,r.getY(o)))}function A_(n,e,t){let i=new Ge().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*Qt(o.y,.1,1))*(.72+.28*Qt(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(g=>uo(ot(0,1,c.length-1),c.map(b=>b[g]))),h=(g,b)=>{let E=Math.max(l[1](b),.001),C=Math.max(l[2](b),.001),[A,w]=rh(g,E-.11,.11);return[a+A,l[0](b),.02+w*C/.11]};n.patch("navy",h,Ls,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(g=>g/7),{flip:!0,uv:(g,b,[E,C,A])=>[E+A,C]});for(let g of[.33,1.3])n.patch("gold",(b,E)=>{let[C,A]=rh(b,.098,.114+.008*Math.sin($e*E));return[a+C,g+(E-.5)*.024,.02+A*1.57]},Ls,3,{flip:!0});let u=[a,1.74,-.3],f=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:u,axis:f}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:u,axis:f}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:u,axis:f,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:u,axis:f,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:u,axis:f,shade:.8}),e.add("ink",new ji(.117,32).rotateY($e),{at:[a,1.74,-.2895]}),oh(e,...t.dial);let d=[.72,-2.2,.35][o],x=g=>[a+g*Math.sin(d),1.74+g*Math.cos(d),-.312];n.rod("void",x(-.03),x(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:f,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let v=a-.11,m=[.24,.03,.17][o];for(let g of[.93,1.235])n.drum("gold",[v,g,-.185],.027,.04,{sides:12}),n.rod("gold",[v,g,-.185],[v,g,-.13],.014,8);n.rod("void",[v,.945,-.176],[v,1.22,-.176],.009,6),n.rod("fuel",[v,.945,-.187],[v,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[v,.945,-.187],[v,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(g,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*g+o))*Math.sin(g),1.06+.15*b*(1+.1*Math.sin(5*g+2*o))*Math.cos(g),-.1575],ot(0,2*$e,22),1),n.patch("bare",(g,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*g+o))*Math.sin(g),1.08+.1*b*(1+.12*Math.sin(5*g+o))*Math.cos(g),-.1585],ot(0,2*$e,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:g=>1.05-.25*Math.abs(g-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let M=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,M+.03,-.44],[p-.05,M-.035,-.4],[p-.14,M+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[g,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",g,.031,.032,{axis:b,sides:6}),n.drum("silver",g.map((E,C)=>E+b[C]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new vt(.54,.084),{matrix:new Ge().makeRotationY($e),at:[0,1.42,-.6335]}),oh(e,...t.fuel);let s=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",s,3,5,{lamp:.9}),n.patch("cream",s,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let r=[.7,1.62,-.655];n.block("dark",r[0],r[1],r[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",r[0],r[1]+.035+o*.013,r[2]-.004,.06,.005,.006,.001);n.drum("dial",[r[0],r[1]-.045,r[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[r[0],r[1]-.1,r[2]+.02],[r[0],r[1]-.115,r[2]-.01],[r[0],r[1]-.1,r[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ot(0,1,84).map(o=>{let a=[Ye(r[0],.725,o),Ye(r[1]-.212,.72,o)-.13*Math.sin($e*o),Ye(r[2]+.01,-.63,o)],c=o*2*$e*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var Ps=[5.25,7,8.75,10.5,12.25],rd=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function R_(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[v,m]of Ps.entries()){let p=rd(v/(Ps.length-1)),M=(A,w,_)=>(.34+.66*Qt(w,7.5,1.2))*(1-.35*Qt(_,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:M,at:[0,0,m],lamp:.02});for(let A of[2,3,4]){let[w,_]=p[A];n.bolt("bronze",[w+.11,_+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),v===Ps.length-1)continue;let g=m+.875,b=A=>1.1*Math.exp(-Math.abs(A-2.55)*1.25);n.patch("panel",(A,w)=>[7.93,Ye(.46,2.72,A),g+(w-.5)*1.3],6,4,{shade:(A,w)=>.35+.4*A,lamp:.5,uv:(A,w,[,_,S])=>[S,_]});let{tone:E}=n.last().attributes,{position:C}=n.last().attributes;for(let A=0;A<E.count;A++){let w=1-Math.min(1,Math.abs(C.getZ(A)-g)/.72)**2*.65;E.array[4*A+2]=255*kn(b(C.getY(A))*w,0,1)}for(let A of[-.68,.68])n.block("steel",7.92,1.6,g+A,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let A of[-.44,.44])n.block("bronze",7.922,1.45,g+A,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,g,.012,.26,.52,0);for(let A=0;A<5;A++)n.block("steel",7.918,.93+A*.046,g,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,g,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,g,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,g,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,g,.07,.012,.62,.003);for(let A of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,g+A],[7.12,3.36,g+A],.011,4,{shade:.8});for(let A of[3.12,3.36])n.rod("gold",[7.12,A,g-.69],[7.12,A,g+.69],A>3.2?.017:.009,6,{shade:.9});for(let A of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,g+A],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let v of[.7,.96])n.rod("gold",[7.8,v,4.3],[7.8,v,13.7],.014,8,{shade:.7,lamp:.1});let d=44;((v,m)=>n.patch("wall",(p,M)=>[Math.round(p*d*2)%2?7.99:7.9,Ye(v,m,M),Ye(4.2,13.95,p)],d*2,2,{shade:(p,M)=>(Math.round(p*d*2)%2?.12:.75)*(1-.8*M),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let v=0;v<Ps.length-1;v++){let m=rd(v/4),p=rd((v+1)/4);for(let M of[3,4,5]){let y=M===5?.3:.26;n.rod(M===4?"steel":"dark",[m[M][0]+.1,m[M][1]+y,Ps[v]],[p[M][0]+.1,p[M][1]+y,Ps[v+1]],M===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,Ps[v]],[p[5][0]-.7,p[5][1]+.22,Ps[v+1]],.022,6,{shade:.7})}});let i=44,s=5.6,r=d=>1.25*Math.exp(-d*.95);n.patch("wall",(d,x)=>{let v=Math.round(d*i*2);return[Ye(-s,s,d),Ye(.02,5.9,x),v%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:d=>{let x=Math.round(d*i*2)%2?.3:-.3;return[x,0,-Math.sqrt(1-x*x)]},shade:(d,x)=>(Math.round(d*i*2)%2?.2:.9)*(1-.72*x)});{let{tone:d,position:x}=n.last().attributes;for(let v=0;v<d.count;v++)d.array[4*v+2]=255*kn(r(x.getY(v)),0,1)*(d.array[4*v+1]>60?1:.3)}let o=(d,x)=>[[d,-.02,x],[d*.6,-.034,x],[-d*.6,-.034,x],[-d,-.02]],a=(d,x)=>.55+.45*Math.exp(-x*.5);n.both(()=>{for(let[x,v]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(v,o(x,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let d=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(d,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(x,v)=>.3+.5*Qt(v,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let x=0;x<4;x++)n.block("steel",1+x*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+x*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,h=(d,x)=>ot(0,16,16).slice(0,-1).map(v=>{let m=v*$e/8,p=x*(v%2?.765:1);return[d+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let u=(d,x)=>{let v=[...d,d[0],d[1]];n.beam(v,[[x,0,"gold"],[x*.3,-.022,"gold"],[-x,0]],{at:[0,0,l+.022]})};u([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let d of[-1.24,0,1.24])u(h(d,.345),.02),u(h(d,.2),.011);for(let d of[-.62,.62])for(let x of[-1,1])n.beam([[d-.275,c+x*.12],[d-.13,c],[d,c+x*.13],[d+.13,c],[d+.275,c+x*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new vt(2.2,.2),{matrix:new Ge().makeRotationY($e),at:[0,4.68,13.697]}),oh(e,...t.sign);let f=(d,x)=>ot(0,4,4).map(v=>[d*Math.cos(v*$e/2+x),d*Math.sin(v*$e/2+x)]);for(let d of[0,$e/4])for(let[x,v,m,p,M]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=f(m*1.05,d),g=f(v*1.05,d);for(let b=0;b<4;b++){let E=[y[b],y[b+1],g[b+1],g[b]];n.plate(x,E,p,.002,{plane:"xz",at:[0,M+(d?.003:0),8.9],lamp:0})}}for(let[d,x]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[d,5.13,8.9+x],[d*.8,6.3,8.9+x*.8],.012,6)}function C_(n){let a=new Uint8Array(196608),c=(u,f)=>1-Qt(u,0,f);for(let u=0;u<256;u++)for(let f=0;f<384;f++){let d=Ye(-7.6,7.6,(f+.5)/384),x=Ye(4.3,13.75,(u+.5)/256),v=1-Qt(Math.hypot(d/5.1,(x-9.4)/4.1),.34,1),m=.22+.78*l0(d*.97,.1,9.4+(x-9.4)*.97,.26);for(let[y,g,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(d-y,x-g),b);for(let[y,g,b,E]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(d-y)-b),Math.max(0,Math.abs(x-g)-E)),.42);let p=Math.max(c(Math.hypot(d-4.6,x-5.3),1.7)*.4,c(Math.hypot(d+6,x-5.5),1.5)*.34),M=2*(u*384+f);a[M]=255*kn(Math.max(v,p),0,1),a[M+1]=255*kn(m,0,1)}let l=new Xt(a,384,256,Kr);l.magFilter=l.minFilter=Mt,l.needsUpdate=!0;let h=new ke(new vt(7.6- -7.6,13.75-4.3).rotateX(-$e/2),new Et({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Bc,blendSrc:zc,blendDst:Oc,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h}function I_(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,h,u,f){t[a]=[c/1024,1-(l+u)/1024,(c+h)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,h,u),e.clip(),e.translate(c,l),f(h,u),e.restore())}function s(a,c,l,h,u,f=600,d=0){e.font=f+" "+h+"px sans-serif",e.fillStyle=u,e.textBaseline="middle",e.textAlign="center";let x=[...a].reduce((m,p)=>m+e.measureText(p).width+d,-d),v=c-x/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,v+p/2,l),v+=p+d}}let r=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),s(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>s("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,r("TUG   /   02")),i("fuel",0,204,620,96,r("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{s("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),s("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),s("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),s("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*$e,2.25*$e),e.stroke();for(let l=0;l<=40;l++){let h=(-.75+1.5*l/40)*$e,u=l%5===0;e.lineWidth=u?8:3,e.beginPath(),e.moveTo(214*Math.sin(h),-214*Math.cos(h)),e.lineTo((u?172:193)*Math.sin(h),-(u?172:193)*Math.cos(h)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*$e,.92*$e),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new Jn(n);return o.colorSpace=It,o.anisotropy=4,{sheet:o,art:t}}function h0(n){let e=Qp({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=I_(),s=Qp({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),r={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ue(15128766)};function a(M,y,g,b){return{lampAt:{value:new zt(...M)},lampTint:{value:new Ue(...y)},lampCone:{value:new Ee(...g)},baked:{value:new Ee(...b)},sunrise:r.sunrise,service:r.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(M=>M.lampTint.value.clone()),h=t0(e),u=t0(s),f=(M,y,g)=>{M(h,u,i),n.add(h.take(e0(e,c[y],{bay:!0}),"Hangar "+g))};f(__,0,"aircraft"),f(T_,1,"rover"),f(A_,2,"pumps"),f(R_,3,"frames"),n.add(u.take(e0(s,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(C_(r));let{slot:d,paint:x}=e,v=new Ue(16751166),m=new Ue(16730658),p=new Ue;return{update(M,y){let{dawn:g=.5,alert:b=0}=y??{};r.sunrise.value=g<.5?Ye(.06,1,g*2):Ye(1,2.1,g*2-1),r.service.value=1-.8*b,r.power.value=1-.72*b,c.forEach((E,C)=>E.lampTint.value.copy(l[C]).multiplyScalar(1-(C===1?.35:.74)*b)),p.copy(v).lerp(m,b),x[d.service].set(p.r,p.g,p.b,Ye(3,1.1,b)),x[d.work].w=Ye(3.2,.35,b),x[d.warm].w=Ye(2.4,.9,b),x[d.power].w=Ye(1.1,4.2,b),x[d.beacon].w=1.3+.5*Math.sin(M*.9)}}}var fo=6.3,cd=Math.PI*2;function P_(){return new Et({transparent:!0,depthWrite:!1,side:nn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function L_(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new Jn(n);return t.colorSpace=It,t.anisotropy=4,new Wt({map:t,toneMapped:!1})}function D_(){return new Et({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function U_(){let n=[],t=cd/10;for(let i=0;i<10;i++){let s=new vt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,h=.253+.146*c,u=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(l),h*Math.sin(l),u)}s.computeVertexNormals(),n.push(s)}return Tt(n)}function u0(n){let e=new dt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(_,S,T,R=0,P=0,D=0){let B=new ke(S,T);return B.position.set(R,P,D),_.add(B),B}let i=new Qe({color:2178138,metalness:.63,roughness:.26}),s=new Qe({color:264984,metalness:.49,roughness:.28}),r=new Qe({color:14524764,metalness:.69,roughness:.24}),o=new Qe({color:4982534,emissive:16721674}),a=new Wt({color:16758340,toneMapped:!1}),c=t(e,new vt(16,fo),P_(),0,0,-.05),l=new dt;e.add(l),t(l,new ct(16,.18,.092),s),t(l,new ct(16,.018,.008),o,0,-.06,.05),t(l,new ct(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let _=-8;_<8;_++){h.push(new ct(.976,.094,.01).translate(_+.5,.022,.051));for(let S=0;S<3;S++)u.push(new ct(.044,.06,.004).rotateZ(Math.sign(_+.5)*.44).translate(_+.41+S*.09,.022,.058))}t(l,Tt(h),i),t(l,Tt(u),a);let f=l.clone();e.add(f);let d=new dt;t(d,new Ni(1.4,.63,.072,2,.036),r),t(d,new vt(1.348,.571),L_(),0,0,.037),d.position.set(-4.17,.86,0);let x=d.clone();x.position.x=-d.position.x,e.add(d,x);let v=new dt;e.add(v);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([_,S])=>new Ee(_,S));t(v,new _i(m,80),s).rotation.x=Math.PI/2,t(v,new Js(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([_,S,T])=>new an(_,S,8,80).translate(0,0,T));t(v,Tt(p),r),t(v,new an(.423,.007,6,80),o,0,0,.094),t(v,new Yt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let M=new dt;v.add(M);let y=[],g=[];for(let _=0;_<12;_++){let S=_*cd/12;y.push(new an(.471,.008,6,9,.29).rotateZ(S+.117)),g.push(new na(.021).translate(.47,0,0).rotateZ(S))}t(v,Tt(y),a,0,0,.087),t(v,Tt(g),r,0,0,.088),t(M,U_(),i);let b=new $t(.24,64,20,0,cd,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let E=t(v,b,D_(),0,0,.077),C=0;function A(_,S,T){if(C=it.clamp(C+(T?1.18:-1.48)*S,0,1),e.visible=C>0,!e.visible)return;let R=it.smootherstep(C,0,1),P=fo*(1-R),D=Math.min(1,fo*R/.36);l.scale.y=f.scale.y=D,l.position.y=P+.09*D,f.position.y=fo-.09*D,c.position.y=fo-fo*R/2,c.scale.y=R;let B=it.smoothstep(R,.82,1);d.visible=x.visible=B>0,d.scale.y=x.scale.y=B,v.position.y=3.38+.047*Math.sin(_*1.8),v.scale.setScalar(it.smoothstep(R,.52,.77)),v.visible=R>.52,M.rotation.z=_*.17+(1-R)*3;let H=.15*(1+Math.cos(4*_))+(1-B)*Math.pow(Math.cos(10*C),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(_*1.36)),E.material.uniforms.flash.value=H,o.emissiveIntensity=1.05+H*1.65,c.material.uniforms.clock.value=_,c.material.uniforms.flash.value=H}function w(_){e.rotation.y=_?Math.PI:0}return{update:A,faceLab:w}}var Ri=Math.PI,Ds=14732979,Dn=927565,di=2571347,pr=463647,hn=13797951;function F_(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*Ri*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+i*31)*Math.cos(i*19-s*37),u=4*(s+i*128),f=l<.042?1:.65*(1-it.smoothstep(c,.006,.025));e[u]=12+147*f+h,e[u+1]=37+68*f+h,e[u+2]=78-24*f+h,e[u+3]=255}let t=new Xt(e,128,128);return t.colorSpace=It,t.magFilter=Mt,t.minFilter=Ut,t.generateMipmaps=!0,t.wrapT=t.wrapS=Dt,t.needsUpdate=!0,t}function Un(n,e,t,i,s){let r=new dt;return r.name=e,r.position.set(t,i,s),n.add(r),r}function d0(n){let e=Un(n,"Vega",0,0,0),t=new Qe({vertexColors:!0,metalness:.41,roughness:.29}),i=new Qe({map:F_(),metalness:.29,roughness:.26}),s=new Qe({color:15901518,metalness:.73,roughness:.23}),r=new Qe({color:200736,metalness:.48,roughness:.16}),o=new Qe({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new Wt({vertexColors:!0}),c=new Qe({color:10176790,emissive:16749086}),l=new Qe({color:15246165,emissive:16747284}),h=new Map;function u(L,z,U,k,j,J,ie=0,ce=0,q=0){if(z.index){let be=z.toNonIndexed();z.dispose(),z=be}let Q=U.isMaterial?U:t;if(Q.map||z.deleteAttribute("uv"),z.rotateX(ie).rotateY(ce).rotateZ(q).translate(k,j,J),Q===t){let be=new Ue(U),Te=new Float32Array(z.attributes.position.count*3);for(let Le=0;Le<Te.length;Le+=3)be.toArray(Te,Le);z.setAttribute("color",new tt(Te,3))}h.has(L)||h.set(L,new Map);let pe=h.get(L);pe.has(Q)||pe.set(Q,[]),pe.get(Q).push(z)}function f(L,z,U,k,j,J,ie,ce,q,...Q){let pe=new Ni(J,ie,ce,q>.075?5:q>.04?3:q>.01?2:1,q);if(z===i){let be=pe.attributes.uv;for(let Te=0;Te<be.count;Te++)be.setXY(Te,be.getX(Te)*3,be.getY(Te)*2)}u(L,pe,z,U,k,j,...Q)}function d(L,z,U,k,j,J,ie,ce,q="y"){let Q=J<.012?8:J<.07?16:32;u(L,new Yt(J,ie,ce,Q),z,U,k,j,q==="z"?Ri/2:0,0,q==="x"?-Ri/2:0)}function x(L,z,U,k,j,J,ie,ce="x"){u(L,new an(J,ie,6,J>.06?36:24),z,U,k,j,0,ce==="x"?Ri/2:0)}function v(L,z,U,k,j,J,ie){let ce=[],q=[],Q=[],Te=Ri*J/2,Le=k-2*J,Xe=j-2*J,N=4*Te+2*(Le+Xe),W=[0,Te+Le,2*Te+Le+Xe,3*Te+2*Le+Xe,N];for(let[se,[K,oe]]of ie.entries())for(let he=0;he<37;he++){let de=Math.floor(he/9),ye=he%9/8,Ae=(de+ye)*Ri/2,F=(de===1||de===2?-1:1)*(k/2-J),I=(de%4<2?1:-1)*(j/2-J);if(ce.push(F+(J+oe)*Math.cos(Ae),I+(J+oe)*Math.sin(Ae),K),q.push(14*(W[de]+Te*ye)/N,se/(ie.length-1)),he&&se){let G=se*37+he;Q.push(G-37-1,G-37,G,G-37-1,G,G-1)}}let Z=new nt;Z.setIndex(Q),Z.setAttribute("position",new Be(ce,3)),Z.setAttribute("uv",new Be(q,2)),Z.computeVertexNormals(),u(L,Z,z,0,U,0)}function m(L,z,U,k,j){let J=new gt;for(let ie=0;ie<16;ie++){let ce=ie*Ri/8,q=ie%2?k*.58:k;J[ie?"lineTo":"moveTo"](Math.sin(ce)*q,Math.cos(ce)*q)}J.closePath(),u(L,new Mi(J),j,0,z,U)}let p=Un(e,"Pelvis",0,.59,0),M=Un(p,"Breathing chassis",0,.085,0);f(p,Dn,0,.012,0,.325,.138,.214,.06),f(p,di,0,.023,0,.332,.032,.22,.015),f(p,hn,0,.024,.111,.072,.03,.009,.004),d(p,pr,0,.095,0,.111,.121,.08),d(p,hn,0,.097,0,.118,.118,.014),f(M,Ds,0,.167,0,.39,.274,.278,.094),f(M,i,0,.175,.094,.283,.235,.114,.055),v(M,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(M,di,0,.167,-.112,.253,.213,.103,.046);for(let L=0;L<4;L++)f(M,pr,0,.118+L*.031,-.164,.146,.013,.01,.004);d(M,pr,0,.198,.15,.061,.061,.012,"z"),x(M,s,0,.198,.156,.056,.0045,"z"),m(M,.198,.157,.051,s),m(M,.198,.158,.031,Dn),m(M,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((L,z)=>{for(let[U,k,j,J]of L){let ie=(j-U)*.022,ce=(J-k)*.028;u(M,new ct(Math.hypot(ie,ce)+.003,.0045,.003),Ds,(z-1.5)*.035+(U+j-1)*.011,.098+(k+J)*.014,.152,0,0,Math.atan2(ce,ie))}}),d(M,di,0,.313,0,.093,.111,.071),d(M,hn,0,.307,0,.105,.105,.015);let g=Un(M,"Gimbal",0,.342,0);f(g,Ds,0,.151,-.01,.521,.352,.398,.128),v(g,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let L of[-.077,.027])v(g,s,.151,.521,.352,.128,[[L-.005,-.001],[L-.003,.006],[L+.003,.006],[L+.005,-.001]]);v(g,Dn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),v(g,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(g,r,0,.151,.157,.473,.262,.116,.057),f(g,Dn,0,.15,-.195,.225,.095,.04,.019),f(g,o,0,.151,-.216,.114,.009,.006,.003);let b=Un(g,"Eyes",0,.166,.215),E=Un(g,"Transmitter",0,.075,.215),C=[];for(let L=0;L<=3;L++){let z=Un(E,"Voice lamps",0,.0012*L*L,0);for(let U of L?[-1,1]:[1])f(z,l,U*.012*L,0,0,.008,.007,.005,.0025);C.push(z)}let A=Un(g,"Aerial",.265,.171,-.068);d(A,di,0,.073,0,.006,.012,.151),d(A,hn,0,.09,0,.012,.013,.024),d(A,hn,0,.144,0,.015,.008,.019),u(A,new $t(.015,14,10),l,0,.159,0);let w=[],_=.277;for(let L of[-1,1]){let z=Un(b,"Optic",L*.091,0,0),U=new Zo(.025,.041,6,20,6),k=U.attributes.position,j=new tt(new Float32Array(k.count*3),3);for(let be=0;be<k.count;be++){let Le=Math.max(0,k.getZ(be)/.025)**2*(1+6*k.getY(be));j.setXYZ(be,.012+.66*Le**3,.29+2.2*Le,.56+2.9*Le)}U.setAttribute("color",j),U.scale(1,1,.33),u(z,U,a,0,0,0),d(g,di,L*.25,.146,-.025,.105,.105,.052,"x"),d(g,Dn,L*.28,.146,-.025,.096,.096,.014,"x"),x(g,s,L*.281,.146,-.025,.096,.0075),x(g,s,L*.288,.146,-.025,.071,.003),d(g,pr,L*.29,.146,-.025,.065,.065,.012,"x"),x(g,s,L*.294,.146,-.025,.055,.005),d(g,s,L*.297,.146,-.025,.031,.031,.01,"x"),d(g,c,L*.302,.146,-.025,.021,.021,.004,"x");for(let be=0;be<8;be++){let Te=be*Ri/4;d(g,s,L*.288,.146+.081*Math.sin(Te),-.025+.081*Math.cos(Te),.0045,.0045,.005,"x")}for(let be=-1;be<=1;be++)f(g,di,L*.147+be*.018,.124,-.207,.009,.04,.009,.004,0,0,L*.26);let J=Un(M,"Shoulder",L*.229,.222,0),ie=Un(J,"Elbow",0,-.221,0);d(J,di,0,0,0,.068,.068,.133,"x"),f(J,Dn,L*.02,.003,0,.124,.148,.167,.057),d(J,hn,L*.081,.006,0,.042,.042,.012,"x"),d(J,Dn,L*.088,.006,0,.032,.032,.009,"x"),d(J,hn,L*.093,.006,0,.015,.015,.005,"x"),f(J,hn,L*.022,0,.083,.045,.009,.004,.002),d(J,Dn,0,-.128,0,.054,.039,.148),d(J,hn,0,-.172,0,.05,.049,.014),d(ie,di,0,0,0,.049,.049,.105,"x"),d(ie,pr,L*.053,0,0,.032,.032,.009,"x"),f(ie,Ds,0,-.11,0,.114,.151,.126,.042),f(ie,Dn,L*.056,-.11,0,.008,.083,.038,.004),f(ie,hn,L*.061,-.11,0,.004,.059,.008,.002),d(ie,Dn,0,-.18,0,.055,.05,.034),d(ie,hn,0,-.196,0,.05,.05,.009);let ce=Un(ie,"Gripper",0,-.202,0);f(ce,di,0,-.038,0,.071,.075,.097,.026),f(ce,Dn,L*.027,-.038,0,.036,.065,.093,.017);for(let be=-1;be<=1;be++)f(ce,Ds,-L*.008,-.084,be*.031,.046,.058,.026,.012,0,0,-L*.28);f(ce,Ds,-L*.035,-.047,.045,.031,.061,.032,.014,-.43);let q=Un(p,"Hip",L*.099,0,0),Q=Un(q,"Knee",0,-_,0),pe=Un(Q,"Ankle",0,-_,0);d(q,di,0,-.139,0,.059,.055,.272),f(q,Ds,0,-.143,0,.141,.171,.154,.052),d(q,hn,0,-.215,0,.066,.066,.014),d(Q,pr,0,0,0,.066,.066,.135,"x"),d(Q,hn,L*.069,0,0,.045,.045,.008,"x"),d(Q,di,L*.074,0,0,.035,.035,.01,"x"),f(Q,Dn,0,-.022,.047,.119,.107,.07,.034),d(Q,di,0,-.166,0,.059,.049,.219),f(Q,Ds,0,-.144,0,.143,.176,.148,.042),f(Q,Dn,0,-.147,.072,.048,.118,.013,.006),f(Q,hn,0,-.147,.08,.007,.098,.004,.002),d(Q,hn,0,-.226,0,.066,.065,.016),f(pe,pr,0,-.071,.036,.17,.038,.264,.018),f(pe,Dn,0,-.039,.036,.17,.055,.26,.026),f(pe,Dn,0,-.012,.029,.164,.093,.236,.045),f(pe,hn,0,-.044,.037,.172,.009,.209,.004),f(pe,hn,0,-.033,.163,.072,.011,.008,.004),w.push({s:L,eye:z,arm:J,elbow:ie,hand:ce,thigh:q,knee:Q,foot:pe})}for(let[L,z]of h)for(let[U,k]of z){let j=Tt(k);L.add(new ke(j,U));for(let J of k)J.dispose()}h.clear();let S=new ke(new vt(1,1),new Et({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));S.rotation.x=-Ri/2,S.position.y=.003,S.scale.set(1.07,.82,1),e.add(S);for(let L of w)L.contact=S.clone(),L.contact.position.x=L.s*.099,e.add(L.contact);let T=0,R=0,P=.5,D=0,B=0;function H(L,z,U,k){let j=it.clamp(U,0,4.6),J=it.clamp(z,0,.1),ie=.87+.43*j,ce=Math.min(.5,.416*ie/Math.max(j,.001));P=it.damp(P,ce,19,J),T=(T+J*ie*Math.min(1,j*6))%1,R=it.damp(R,j*ce/ie,19,J),D=it.damp(D,k?1:0,10,J);let q=D*(.53+.29*Math.sin(24*L)+.18*Math.sin(33*L));B=it.damp(B,q,6,J);let Q=R/.416,pe=2*Ri*(T+(.5-P)/2),be=Math.cos(pe),Te=Math.sin(pe),Le=Math.sin(2.38*L);p.position.y=.59+.004*Le+Q*(.005-.013*Math.cos(pe*2)-.092*(.5-P)),M.position.x=.014*Te*Q,M.rotation.y=.103*be*Q,M.rotation.x=.09*Q,g.rotation.y=-.75*M.rotation.y+(.058+.047*D)*Math.sin(1.85*L),g.rotation.x=-.225-M.rotation.x+.11*Q+.024*Le+D*(.049*Math.sin(L*8)+.031*Math.sin(L*4.3)),g.rotation.z=.025*Math.cos(L*1.7)+.078*D*Math.sin(L*3),A.rotation.x=-.54-.43*Q+.53*B+.047*Le+.09*Te*Q,A.rotation.z=-.082+.048*D*Math.sin(L*8);let Xe=Math.min(Math.abs(L%4.91-3.71),Math.abs(L%10.1-2.33));b.scale.y=.086+.914*it.smoothstep(Xe,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(L*1.61))*(1-.68*D),b.position.y=.166+.007*B+.003*Le,c.emissiveIntensity=.94+1.4*B,l.emissiveIntensity=1.2+2.3*q;for(let N=0;N<C.length;N++)C[N].scale.y=1+(4-N)*q*(.73+.26*Math.sin(L*23-N*1.3));for(let{s:N,eye:W,arm:Z,elbow:se,hand:K,thigh:oe,knee:he,foot:de,contact:ye}of w){let Ae=D*Math.sin(L*3.1+N*.75);W.position.y=.004*Ae,W.rotation.z=-N*(.056+.13*B)+.072*Ae,W.scale.y=1-.1*Q+.12*B+.096*Ae;let F=(T+(N<0?.5:0))%1,I=Math.max(0,(F-P)/(1-P)),G=R*(.5-F/P+I*I*(3-2*I)/P),$=Math.sin(Ri*I)**2,le=p.position.y-.09-.109*Q*$,X=Math.acos(Math.min(1,Math.hypot(le,G)/(2*_)));oe.rotation.x=-Math.atan2(G,le)-X,he.rotation.x=2*X,de.rotation.x=-oe.rotation.x-he.rotation.x+.21*$*Q*(1-2*I);let me=1-.65*$*Q;ye.scale.set(.34*me,.49*me,1),ye.position.z=G+.036;let ue=D*(1-Q)*(N>0?1:.38);Z.rotation.z=N*(.099+.039*Q+.062*ue),Z.rotation.x=.112+.49*N*be*Q-.23*ue+.017*Le,se.rotation.x=-.29-.32*Q-ue*(.77+.175*Math.cos(L*5)),K.rotation.z=-N*(.092+.131*ue),K.rotation.y=N*ue*(.52+.17*Math.sin(L*4)),K.rotation.x=ue*(.2*Math.sin(L*6)-.18*B)}}return H(0,0,0,!1),{root:e,animate:H}}var f0=2*Math.PI;function N_(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function s(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(u,f)=>{let d=u/c,x=f/c,v=Math.floor(d),m=Math.floor(x),p=(v+1)%l,M=m*l,y=(m+1)%l*l,g=d-v,b=x-m,E=h[M+v]*(1-g)+h[M+p]*g,C=h[y+v]*(1-g)+h[y+p]*g;return E*(1-b)+C*b}}let r=s(64),o=s(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),u=r(l,c),f=o(l,c);e[h]=128+u*34+f*16+i()*7,e[h+1]=128+u*52+f*30+i()*18,e[h+3]=255}let a=new Xt(e,512,512);return a.wrapS=a.wrapT=Dt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=Mt,a.minFilter=Ut,a.anisotropy=8,a.needsUpdate=!0,a}function B_(n){let e=N_(),t=new Qe({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=th(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${eh}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function O_(n){let e=[],t=["main","gate","archive"];function i(r,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:u="",bevel:f=!1}={}){let d=[],x=[],v=f?[-1,-.76,.76,1]:[-1,1];e.push({vertices:d,indices:x,depth:o,color:new Ue(r),finish:[a,c,l/8,h],guide:t.indexOf(u)});function m(y,g){for(let b=0;b<y.length;b++){let E=y[Math.max(0,b-1)],C=y[Math.min(b+1,y.length-1)],A=C.x-E.x,w=C.y-E.y,_=.5*g/Math.hypot(A,w),S=y[b];for(let T of v){let R=o*.001-(f&&Math.abs(T)===1?7e-4:0),P=d.length/3,D=P-v.length;d.push(S.x+T*_*w,R,S.y-T*_*A),b>0&&T!==-1&&x.push(D-1,P-1,P,D-1,P,D)}}}let p=(y,g,b,E,C)=>m([new Ee(y,g),new Ee(b,E)],C);function M(y,g,b,E){let C=new Xr(0,-1.6,y,g,b);m(C.getPoints(Math.ceil((b-g)*32)),E)}return{line:p,arc:M,ribbon:m}}function s(){e.sort((d,x)=>d.depth-x.depth);let r=[],o=[],a=[],c=[],l=[];for(let d of e){let x=r.length/3;for(let v of d.vertices)r.push(v);for(let v of d.indices)l.push(x+v);for(let v=0;v<d.vertices.length/3;v++)o.push(d.color.r,d.color.g,d.color.b),a.push(...d.finish),c.push(d.guide)}let h=new nt;h.setIndex(l),h.setAttribute("position",new Be(r,3)),h.setAttribute("color",new Be(o,3)),h.setAttribute("finish",new Be(a,4)),h.setAttribute("guide",new Be(c,1)),h.computeVertexNormals();let u=new Qe({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=d=>{Object.assign(d.uniforms,n),d.vertexShader=d.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),d.fragmentShader=th(d.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${eh}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let f=new ke(h,u);return f.receiveShadow=!0,f}return{layer:i,finish:s}}function p0(n){let e=new dt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ue,new Ue,new Ue]}},i=new ke(new vt(16,22).rotateX(-Math.PI/2),B_(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let s=O_(t),r=s.layer(8013094,1,{rough:.34,bevel:!0}),o=s.layer(263948,2,{metal:.3,rough:.6}),a=s.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=s.layer(1845302,3,{rough:.42,bevel:!0}),l=s.layer(2364429,4,{rough:.42}),h=s.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=s.layer(1181189,5,{metal:0,rough:.7,siren:1}),f=s.layer(0,6,{guide:"main"}),d=Math.PI/2+.34,x=Math.PI/2+f0-.34;r.arc(1.84,d,x,.102),o.arc(1.84,d,x,.074),a.arc(1.84,d,x,.046),a.arc(2.01,d,x,.017);for(let y=1;y<16;y++){let g=Math.PI/2+y*f0/16,b=y===1||y===15?.04:.065;h.arc(1.84,g-b,g+b,.022);for(let E of[-.042,0,.042]){let C=g+E,A=E?1.965:1.906;a.line(A*Math.cos(C),-1.6+A*Math.sin(C),1.998*Math.cos(C),-1.6+1.998*Math.sin(C),E?.01:.017)}}for(let y of[-1,1]){let g=y*.31;r.line(g,.12,g,4.95,.164),o.line(g,.12,g,4.95,.14),a.line(g,.12,g,4.95,.102),l.line(g,.12,g,4.95,.052);for(let A=0;A<8;A++){let w=.14+A*.6;h.line(g,w,g,w+.56,.027),a.line(g+y*.061,w+.565,g+y*.061,w+.595,.008)}f.line(y*.145,.76,0,.63,.042),f.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=s.layer(0,6,{guide:y<0?"gate":"archive"}),E=new vn;E.moveTo(y*.91,1.66),E.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),E.lineTo(y*2.64,-2.16),E.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let C=E.getPoints(24);r.ribbon(C,.112),o.ribbon(C,.084),b.ribbon(C,.043);for(let A of[.33,-1.9])for(let w of[-1,1])b.line(y*2.64+w*.12,A,y*2.64,A-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let A of[-6,-3,0,3,9,12]){let w=y*6.95;r.line(w,A-.96,w,A+.96,.45),o.line(w,A-.93,w,A+.93,.39);for(let _=-11;_<=11;_++){let S=A+_*.08;c.line(w-.193,S,w+.193,S,.04)}}for(let A of[5.2,7.8,10.4,13]){let w=y*3.07;r.line(w,A-.81,w,A+.81,.21),o.line(w,A-.78,w,A+.78,.17),a.line(w,A-.68,w,A+.68,.09),l.line(w,A-.66,w,A+.66,.06),h.line(w,A-.64,w,A+.64,.031),a.line(w,A+.69,w,A+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let A=0;A<18;A++){let w=4.5+A*.5;a.line(y*2.745,w,y*(A%4?2.65:2.4),w,.034)}for(let A of[4,8.35,12.6]){o.line(y*3.42,A,y*4.38,A,.24);for(let w=0;w<6;w++){let _=y*(3.49+w*.15);a.line(_,A-.095,_+y*.085,A+.095,.072)}h.line(y*3.45,A-.17,y*4.36,A-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let g=-19;g<19;g++){let b=g*.4+.2;u.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(s.finish());let v=new Ue(3359568).multiplyScalar(.55),m=new Ue(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((g,b)=>t.guides.value[b].copy(g===y?m:v))}p(null);function M(y,{dawn:g,alert:b}){let E=Math.max(0,2*g-1);t.service.value=1-.86*b-.15*E,t.siren.value=b,t.sheen.value=.05+.75*E*E}return{setTarget:p,update:M}}var En=Math.PI,ah=3424336,Ci=1058889,un=396825,m0=15784635,wt=15904087,Fn=9982242,Pa=12173001;function ch(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return null;t(s);let r=new Jn(i);return r.colorSpace=It,r.anisotropy=4,r}function z_(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*En),n.stroke(),n.rotate(En/2)}function H_(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*En),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(En/12);for(let t=0;t<315;t++){let i=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(s*Math.cos(i),s*Math.sin(i),r,0,2*En),n.fill()}}function g0(n){let e=new Qe({vertexColors:!0,metalness:.38,roughness:.32}),t=new Qe({vertexColors:!0,metalness:.65,roughness:.23}),i=ch(256,256,z_);i&&(i.wrapS=i.wrapT=Dt,i.repeat.set(7,5));let s=new Qe({map:i,color:i?16777215:Ci,metalness:.32,roughness:.25}),r=new Qe({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Qe({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Qe({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new Qe({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],h=new Map,u;function f(T,R,P,D,B,H=0,L=0){let z=T.index?T.toNonIndexed():T;z!==T&&T.dispose(),z.rotateX(H).rotateZ(L).translate(P,D,B);let U=R===wt||R===Fn||R===Pa,k=R.isMaterial?R:U?t:e;if(k.vertexColors){let j=new Ue(R),J=new Float32Array(z.attributes.position.count*3);for(let ie=0;ie<J.length;ie+=3)j.toArray(J,ie);z.setAttribute("color",new tt(J,3))}h.has(k)||h.set(k,[]),h.get(k).push(z)}function d(T,R,P,D,B,H,L,z=0,U=0){f(z?new Ni(B,H,L,1,z):new ct(B,H,L),T,R,P,D,0,U)}function x(T,R,P,D,B,H){f(new Yt(B,B,H,B>.2?64:B<.04?12:32),T,R,P,D,En/2)}function v(T,R,P,D,B,H){f(new an(B,H,6,B>.25?80:32),T,R,P,D)}function m(T,R,P,D){let B=[];for(let z=0;z<=16;z++){let U=z*En/8,k=D*(z%2?.25:z%4?.73:1);B.push([k*Math.cos(U),k*Math.sin(U),0])}let H=[];for(let z=0;z<16;z++)H.push(0,0,D*.25,...B[z],...B[z+1]);let L=new nt;L.setAttribute("position",new Be(H,3)),L.setAttribute("uv",new tt(new Float32Array(H.length/3*2),2)),L.computeVertexNormals(),f(L,wt,T,R,P)}function p(T,R,P,D,B,H,L,z=!1){let U=Math.round(1024*B/D),k=ch(1024,U,j=>{j.fillStyle=z?"#ffe8b9":"#061221",j.fillRect(0,0,1024,U),j.strokeStyle=z?"#7f4217":"#bf873e",j.lineWidth=3,j.strokeRect(8,8,1008,U-16),j.fillStyle=z?"#152432":"#f5ead4",j.font="bold "+Math.round(U*.42)+"px sans-serif",j.fillText(H,38,U*.49,948),j.fillStyle=z?"#8b3011":"#92f3ed",j.font="bold "+Math.round(U*.23)+"px monospace",j.fillText(L,40,U*.83,944)});k&&f(new vt(D,B),new Wt({map:k,toneMapped:!1}),T,R,P)}function M(T,R,P){u=new dt,u.name=R,u.rotation.y=-T*En/2,u.position.set(T*7.96,0,-1),n.add(u),d(un,0,1.48,.17,2.82,2.96,.34,.13),d(Ci,0,1.76,.32,2.68,2.26,.21,.1),d(un,0,1.69,.411,2.48,1.98,.08,.04),f(new vt(2.42,1.92),s,0,1.73,.453),d(un,0,.12,.53,2.68,.24,1.04,.065),d(Fn,0,.191,.545,2.71,.074,1.048,.025),d(Ci,0,.43,.56,2.73,.466,1.04,.07),d(ah,0,.71,.58,2.85,.13,1.116,.04),d(wt,0,.719,1.141,2.77,.038,.018),d(c,0,.657,1.119,2.58,.011,.012),d(wt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,R,P),d(Ci,0,2.805,.51,2.83,.23,.94,.075),d(Fn,0,2.82,.976,2.69,.12,.029,.012),d(un,0,2.82,.989,2.62,.08,.019),d(wt,0,2.728,.965,2.68,.021,.028);for(let D=-2;D<=2;D++)d(c,D*.522,2.82,1,.403,.023,.013);for(let D of[-1,1]){let B=1.305*D;d(ah,B,1.73,.505,.196,1.936,.48,.052),d(wt,B,1.73,.735,.148,1.914,.053,.026),d(Ci,B,1.73,.756,.117,1.893,.033,.016),d(Fn,B,1.73,.776,.047,1.39,.018),d(c,B,1.73,.787,.013,1.272,.01),d(wt,1.203*D,1.73,.49,.032,1.932,.07),d(un,D*1.154,.43,1.075,.235,.285,.023);for(let H=-2;H<=2;H++)d(ah,D*1.154,.43+H*.05,1.097,.211,.02,.03);for(let H of[.919,2.541])x(un,B,H,.778,.097,.042),v(wt,B,H,.8,.089,.01),m(B,H,.801,.074)}}function y(){for(let[T,R]of h){u.add(new ke(Tt(R),T));for(let P of R)P.dispose()}h.clear()}M(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),d(Fn,0,1.987,.493,2.308,1.17,.08,.039),d(Ci,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let g=1.935,b=1.496;for(let T of[-1,1]){let R=T*.637,P=T<0?.328:.245;x(un,R,g,.589,.431,.068),v(Fn,R,g,.624,.418,.012),x(6500384,R,g,.674,P,.104);for(let ce=P-.014;ce>.126;ce-=.027)v(3742742,R,g,.726,ce,.003);v(wt,R,g,.756,.389,.022),v(Pa,R,g,.762,.353,.009);for(let ce=0;ce<6;ce++){let q=ce*En/3+T*.28,Q=-Math.sin(q),pe=Math.cos(q);d(wt,R+.24*Q,g+.24*pe,.75,.066,.296,.03,.012,q),d(Ci,R+.24*Q,g+.24*pe,.765,.038,.214,.009,0,q),x(m0,R+.389*Q,g+.389*pe,.778,.012,.009)}x(Fn,R,g,.754,.119,.063),x(Ci,R,g,.795,.098,.026),v(wt,R,g,.807,.086,.009),m(R,g,.81,.071);let D=.365,B=.054,H=D-Math.abs(R),L=b-g,z=Math.atan2(L,H)+Math.acos((P-B)/Math.hypot(H,L)),U=R+T*P*Math.cos(z),k=g+P*Math.sin(z),j=T*(D+B*Math.cos(z)),J=b+B*Math.sin(z);d(9848106,(U+j)/2,(k+J)/2,.674,Math.hypot(U-j,k-J),.009,.088,0,Math.atan2(J-k,j-U)),x(Pa,T*D,b,.647,B,.18);let ie=En/2+z;f(new Yt(B+.004,B+.004,.088,12,1,!0,T<0?-ie:0,ie),9848106,T*D,b,.674,En/2),x(wt,T*D,b,.743,.061,.018),x(un,T*D,b,.755,.024,.009);for(let ce=0;ce<4;ce++)d(ce===3?c:a,T*(.91+ce*.052),1.513,.563,.033,.062,.018)}d(9848106,0,b-.058,.674,.73,.009,.088),d(un,0,1.512,.67,.39,.139,.227,.02),d(wt,0,1.512,.788,.29,.063,.021),d(un,0,1.512,.799,.237,.029,.01),x(un,0,g,.657,.195,.203),x(Fn,0,g,.768,.184,.083),v(wt,0,g,.801,.172,.019),x(o,0,g,.865,.143,.142);for(let T of[.829,.877,.925])v(wt,0,g,T,.144,.008);f(new $t(.138,32,18).scale(1,1,.61),o,0,g,.932),v(c,0,g,.999,.084,.01),x(c,0,g,1.012,.042,.014),d(un,-.21,.807,.785,1.68,.064,.613,.025),d(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let T of[-1,1]){let R=-.21+T*.622;d(Fn,R,1.114,.784,.107,.568,.564,.02),d(m0,R,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])x(un,R,P,1.079,.026,.015),x(wt,R,P,1.089,.018,.012),d(un,R,P,1.096,.023,.005,.004,0,T*.68);d(Fn,-.21,1.114+T*.202,1.053,1.073,.024,.026,.01)}d(un,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),d(Fn,.899,.802,.712,.438,.054,.462,.02),d(Ci,.899,1.101,.712,.405,.572,.436,.035),x(un,.899,1.197,.948,.137,.04),v(wt,.899,1.197,.976,.115,.014);for(let T=-2;T<=2;T++)d(T===2?c:a,.899+T*.053,.925,.939,.032,.068,.02);for(let T of[-.039,.039])for(let R of[-.039,.039])x(Pa,.899+T,1.197+R,.98,.015,.028);y(),M(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let E=1.727;x(un,0,E,.467,.931,.032);let C=ch(1024,1024,H_),A=new Qe({map:C,metalness:.18,roughness:.38,color:C?13886719:Ci});f(new ji(.912,96),A,0,E,.485),v(Fn,0,E,.488,.911,.028),v(wt,0,E,.509,.919,.01),v(wt,0,E,.493,.821,.009),v(a,0,E,.488,.807,.003);for(let T=0;T<60;T++){let R=T*En/30,P=-.857*Math.sin(R),D=E+.857*Math.cos(R);T%15===0?m(P,D,.488,.032):d(T%5?Pa:wt,P,D,.493,.009,T%5?.026:.053,.013,0,R)}for(let T of[-1,1]){let R=T*1.109;d(Fn,R,E,.497,.088,1.691,.091,.028),d(wt,R,E,.541,.031,1.598,.016);for(let P of[E-.768,E+.768])x(Fn,R,P,.573,.081,.098),x(Ci,R,P,.629,.065,.025),v(wt,R,P,.643,.06,.007),m(R,P,.643,.049)}x(Fn,0,E,.531,.174,.09),v(wt,0,E,.567,.167,.014),x(ah,0,E,.644,.093,.147);for(let T=0;T<16;T++){let R=T*En/8;d(wt,-.143*Math.sin(R),E+.143*Math.cos(R),.607,.015,.074,.067,0,R)}v(wt,0,E,.641,.16,.009),f(new $t(.133,36,24),c,0,E,.8);let w=ch(256,128,T=>{for(let R=0;R<128;R++){let P=.8+.13*Math.cos(.32*R)+.07*Math.sin(R*1.12);T.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",T.beginPath(),T.moveTo(0,135);for(let D=0;D<=256;D+=2){let B=D*En/128;T.lineTo(D,R+Math.sin(R*En/128)*(4*Math.sin(2*B)+2*Math.cos(5*B+R*.1)))}T.lineTo(256,135),T.fill()}});function _(T,R,P,D,B,H,L){let z=new an(1,.006/T,6,120);z.scale(T,R,T),f(z,wt,0,E,.8,P);let U=new ke(new $t(D,32,20),new Qe({color:B,map:w,metalness:.19,roughness:.22}));if(D>.08){let k=new ke(new Js(D*1.24,D*1.57,64),new Qe({color:wt,metalness:.56,roughness:.29,side:nn}));k.rotation.x=En/2,U.add(k);let j=new ke(new an(D*1.69,.003,6,64),k.material);k.add(j),U.rotation.set(-.36,0,0,"ZXY")}u.add(U),l.push({planet:U,a:T,yRadius:R*Math.cos(P),depth:R*Math.sin(P),speed:H,phase:L,ringed:D>.08})}_(.315,.269,.33,.043,15631189,.65,.5),_(.528,.426,-.352,.062,5753832,.39,2.61),_(.77,.59,.257,.088,15840876,.21,4.16),_(1.012,.763,-.23,.057,12314592,.13,5.95),y();function S(T){for(let R of l){let P=R.phase+R.speed*T,D=Math.sin(P),B=Math.cos(P);R.planet.position.set(R.a*B,E+R.yRadius*D,.8+R.depth*D),R.ringed&&(R.planet.rotation.z=Math.atan2(R.a*D,R.yRadius*B)),R.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(T*2.2)}return S(0),{update:S}}var lh=1.9200000000000002,hh=1e-6,mr=[];function fi(n,e,t,i){mr.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}fi(-.9,.9,-.56,0);for(let n of[-1,1])fi(4*n-.9,4*n+.9,-5.56,-5),fi(7.4*n-.6,7.4*n+.6,-2.5,.5),fi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);fi(-1.3,1.3,6.6,13.35);fi(-3.15,3.15,8.65,12.45);fi(-5,5,9.7,12.1);fi(3.8,5.4,5.85,7.15);fi(-6.8,-5.2,5.9,7.3);fi(-10,-7.75,4,15);fi(7.75,10,4,15);var M0=mr.length,po={port:!1,starboard:!1},uh;function hd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");po[n]!==!!e&&(po[n]=!!e,mr.length=M0,(po.port||po.starboard)&&fi(po.port?-8:1.7,po.starboard?8:-1.7,-3.7,-3.7),uh=void 0)}var x0=-8+.32,v0=8-.32,y0=-7.35+.32,_0=13.75-.32;function ud(n,e,t,i,s){let r=1/0,o=0,a=0;if(n<x0||n>v0||e<y0||e>_0)return 0;if(t&&(r=((t>0?v0:x0)-n)/t,o=-Math.sign(t)),i){let d=((i>0?_0:y0)-e)/i;d<r&&(r=d,o=0,a=-Math.sign(i))}for(let d=0;d<mr.length;d++){let{l:x,r:v,n:m,f:p}=mr[d];if(!t&&(n<=x||n>=v)||!i&&(e<=m||e>=p))continue;let M=t?((t>0?x:v)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,g=t?((t>0?v:x)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,E=Math.max(M,y);E>=r||Math.min(g,b)<=Math.max(E,0)||(r=Math.max(0,E),o=M>=y?-Math.sign(t):0,a=M<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-lh*lh;if(l<-1e-10)return 0;let h=n*t+c*i,u=t*t+i*i,f=h*h-u*l;if(h<0&&f>0){let d=Math.max(0,l/(-h+Math.sqrt(f)));d<r&&(r=d,o=(n+d*t)/lh,a=(c+d*i)/lh)}return s&&(s.x=o,s.z=a),r}function Vn(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&ud(n.x,n.z,t,i)>=1}function b0(n){let e=mr[M0];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||ud(n.x,e.f+hh,0,0)===0?e.n-hh:e.f+hh)}var La={x:0,z:0};function E0(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){b0(n);for(let i=0;i<4;i++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=ud(n.x,n.z,e,t,La),o=r>=1?1:Math.max(0,r-hh/s);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*La.x+t*La.z;e=(e-La.x*a)*(1-o),t=(t-La.z*a)*(1-o)}}}function mo(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function k_(){let n=[];function e(t,i){let s={x:t,z:i,edges:[]};if(Vn(s,s)){for(let r of n){if(!Vn(s,r))continue;let o=mo(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}n.push(s)}}for(let{l:t,r:i,n:s,f:r}of mr)for(let o of[t-.065,i+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function V_(n,e){if(Vn(n,e))return e;let t=uh??(uh=k_());for(let r of t)r.cost=Vn(r,e)?mo(r,e):1/0,r.done=!1;let i=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return i;r.done=!0;let a=o+mo(n,r);a<s&&Vn(n,r)&&(s=a,i=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var ld=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function w0(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},s,r,o=0,a=1,c,l=0,h;return function(f,d,x,v,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(x))return 0;f=Math.min(f,.1),b0(e),Math.hypot(d.x-s,d.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=d.x,r=d.z;let M=Math.cos(x),y=Math.sin(x),g=m<1&&!o,b=o?.12:g?1.57:v?Math.max(p,1.35):p,E=1/0,C=a;for(let D=0;D<ld.length*2;D++){let B=D%2?-a:a,H=Math.floor(D/2);if(H*.41>=E)break;let L=B*(g&&!H?Math.min(1.04,m*1.05):ld[H][0]),z=ld[H][1]??b;if(i.x=d.x+L*M-z*y,i.z=d.z-L*y-z*M,!Vn(d,i))continue;let U=H*.41+(B===a?0:.52)+mo(e,i)*.3;U<E&&(E=U,C=B,t.x=i.x,t.z=i.z)}a=C,E===1/0&&(t.x=d.x,t.z=d.z),l-=f,Vn(e,t)?c=t:(c===t||h!==uh||l<=0||c&&mo(e,c)<.02)&&(c=V_(e,t),l=.28,h=uh);let A=c?mo(e,c):0,w=c?c.x-e.x:0,_=c?c.z-e.z:0,S=c===t&&Vn(e,d)?E===1/0?.95:.065:0,T=0;A>S&&Vn(e,c)&&(T=Math.min(4.6,A/f,c===t?A*7:4.6),e.x+=w*(T*f/A),e.z+=_*(T*f/A));let P=(T>.75?Math.atan2(w,_):Math.atan2(d.x-e.x,d.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*f)),T}}var G_={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function S0(n,e=!1){return e?{dawn:0,alert:1}:{dawn:G_[n]??.5,alert:n==="outcome"?.3:0}}function T0(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function i(r,o,a,c=!1){let l=S0(o,a),h=Number.isFinite(r)?Math.max(0,r):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function s(r,o){let a=S0(r,o);return n.dawn===a.dawn&&n.alert===a.alert&&(r!=="solved"||n.homing===16)}return{update:i,settled:s,snap(){e=!0}}}function A0(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let s=e.getContext("2d",{alpha:!1});function r(a,c){a.forEach((l,h)=>{let u=W_(l,h,c[h]);i[h].textContent!==u&&(i[h].textContent=u)})}function o(a,c,l,h){if(!s||!a.inspect)return;n.hidden=!1;let u=e.clientWidth,f=e.clientHeight;if(!u||!f)return;let d=Math.min(2,window.devicePixelRatio||1),x=Math.round(u*d),v=Math.round(f*d);(e.width!==x||e.height!==v)&&(e.width=x,e.height=v);let m=a.inspect(c,l,h,x/v);s.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,x,v)}return{figure:n,describe:r,draw:o,get mounted(){return n.isConnected}}}function W_(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function R0(n,e,t){let i=Math.min(1,e/t),s=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(s)*360/Math.PI,visible:i}}function X_(n,e){let t=new Xl,i=new to(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function q_(n){let e=new Qs(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Ks(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,s,r,o,a,c){let l=new Li(i,s,r);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function dh(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let s of i)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function C0(n,e=!1){let t=new Ol({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Zc,t.toneMappingExposure=1.22,t.shadowMap.type=oa;let i=new Ki,s=new Gt(69,1,.035,48);s.position.set(0,1.6,3.35),i.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),dh(i),r?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=h?64e4:216e4,x=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(d/(u*f)));t.setDrawingBufferSize(u,f,x),s.aspect=u/f,s.fov=it.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let S=function(z,U){b.reset();let k=g.root.position,j=Math.cos(U),J=Math.sin(U);function ie(Q,pe){let be=z.x+Q*j-pe*J,Te=z.z-Q*J-pe*j;return Vn(z,{x:be,z:Te})?(k.set(be,0,Te),!0):!1}let ce=Math.min(1.04,s.aspect*1.05),q=s.aspect<1?1.57:1.52;if(!ie(ce,q)&&!ie(-ce,q))e:for(let Q of[1.05,.78,.62])for(let pe=0;pe<24;pe++){let be=pe*Math.PI/12;if(ie(Q*Math.cos(be),-Q*Math.sin(be)))break e}g.root.rotation.y=Math.atan2(z.x-k.x,z.z-k.z),C=w0(g.root)},T=function(z,U,k,j){A=z,w=U,_=!!j,_&&M.faceLab(A.scene==="contain"),f.setTarget(k??null),v.update(A,w,k??null)},R=function(z,U,k){let j=k?0:z,J=E.update(U,A.scene,_,k);u.update(j,J),h.update?.(j,J),f.update?.(j,J),m.update(j,J),x.update(j,J),y.update(j,J),p.update(z,A,w,J,k),M.update(j,k?1:U,_,J)},P=function(z,U,k,j,J,ie,ce,q){if(a)return;let Q=it.clamp(U,0,.1);s.position.set(k.x,1.6,k.z),s.rotation.set(J,j,0,"YXZ");let pe=C(Q,k,j,ce,s.aspect,1.52);g.animate(z,Q,pe,ce),b.update(z,Q,q?0:ie,!0),R(z,Q,q),o.draw(s,e)},H=function(z,U,k,j){let{width:J,height:ie}=n,ce=R0(D.fov,J/ie,j);if(B.aspect=J/ie,B.fov=ce.fov,B.updateProjectionMatrix(),B.updateMatrixWorld(),!a){R(z,it.clamp(U,0,.1),k);let pe=g.root.visible,be=s.visible;g.root.visible=s.visible=!1,o.draw(B,e),g.root.visible=pe,s.visible=be}let q=ie*ce.visible,Q=Math.min(J,q*j);return{x:(J-Q)/2,y:(ie-q)/2,width:Q,height:q}};l(),r=X_(t,e),i.environment=r.texture,i.environmentIntensity=.32,q_(i);let h=jp(i),u=Hl(i),f=p0(i),d=i.children.length,x=h0(i),v=Yp(i),m=Jp(i),p=Gl(i),M=u0(i),y=g0(i),g=d0(i);for(let z of i.children.slice(d))z.traverse(U=>{U.isMesh&&U.material?.isMeshStandardMaterial&&!U.material.transparent&&(U.castShadow=!0)});i.traverse(z=>{z.material?.isMeshStandardMaterial&&(z.receiveShadow=!0)}),o=Dp(t,i);let b=kp(s),E=T0(),C,A={scene:"deck"},w=[],_=!1;S(s.position,0);let D=p.lens??{eye:[0,2.52,1.05],look:[0,2.4,-1.6],fov:27},B=new Gt(D.fov,1,.1,48);B.position.set(...D.eye),B.lookAt(...D.look);let L=()=>E.settled(A.scene,_)&&(p.settled?.()??!0);return{render:P,inspect:H,configure:T,snapMood:E.snap,settled:L,resize:l,interact:b.use,dispose:c,renderer:t,camera:s,resetVega:S,environment:r.texture}}catch(h){throw c(),h}}var{clamp:gr,damp:I0}=it,U0=139,Da=30,dd=6.9,P0=3.5,L0=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function D0(){return{x:0,y:0,vx:0,vy:0,speed:dd,range:U0,braking:!1}}function Y_(n,e,t,i,s){let r=n,o=gr((U0-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=I0(r.vx,t*2.75+a*.94,6,e),r.vy=I0(r.vy,i*1.8-c*.56,6,e),r.x=gr(r.x+r.vx*e,-3.8,3.8),r.y=gr(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=Da&&s;let l=gr(r.speed+(r.braking?-1.6:.85)*e,2.7,dd);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function Z_(n){function e(b,E,C="",A=n){let w=document.createElement(b);return w.className=E,w.textContent=C,b==="button"&&(w.type="button"),A.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),s=e("div","flight-dial","",i);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let f=e("div","flight-controls"),d=e("div","flight-keys","",f);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let x=e("div","flight-pad","",f),v=[];for(let[b,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let C=e("button","",E,b==="brake"?f:x);C.dataset.fly=b,C.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),v.push(C)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let M=e("h2","","",p),y=e("p","","",p),g=e("button","prime","",m);return g.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:u,controls:f,buttons:v,panel:m,heading:M,body:y,action:g}}function fh(n,e){n.textContent!==e&&(n.textContent=e)}function J_(n,e){let t=new Qs(16765339,3.25);t.position.set(-12,6,-7);let i=new Li(16756312,95,17);i.position.set(0,3.2,3);let s=new Li(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),n.add(e,i,t,new Ks(12836604,6715284,1.08))}function F0(n,e,t,i,s){let r=document.getElementById("replay"),o=new Ki,a=new Gt(64,1,.02,420),c,l,h,u;try{o.environment=e,o.environmentIntensity=.46,J_(o,a),c=Hl(o),h=Pp(o),l=Ip(a),u=Z_(r)}catch(L){throw dh(o),r.replaceChildren(),L}let f=new Set,d=new Map,x,v,m="off",p=null,M=!1;function y(){let L=null;if(m==="flying"){let z=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));L=Math.round(84*v.speed/dd+16*z)/100}L!==p&&(p=L,t.flight(L))}function g(L){for(let z of f)if(L0.get(z)===L)return!0;for(let z of d.values())if(z===L)return!0;return!1}function b(){f.clear(),d.clear();for(let L of u.buttons)L.classList.remove("held")}function E(L,z,U,k){m=L,y(),b(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=z,u.body.textContent=U,u.action.textContent=k,u.action.focus({preventScroll:!0})}function C(){m==="flying"&&(E("paused","Approach paused",A(),"Resume"),t.stop())}function A(){let L=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,z=L?"the arrows":"WASD or arrows",U=L?"Brake":"Space";return"Use "+z+" to keep the wing marker inside the ring. At 30 m, hold "+U+" until docking at "+P0+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(v=D0(),M=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,r.focus({preventScroll:!0}),y())}function _(){let L=v,z=L.x/1.2,U=L.y/.78,k=Math.hypot(z,U)<=1,j=L.speed<=P0,J=Math.abs(z)>=Math.abs(U)?z>0?"Steer left":"Steer right":U>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+z*100+"%, "+-U*100+"%)",u.meter.classList.toggle("aligned",k),u.meter.classList.toggle("on-runway",L.range<=Da),fh(u.range,Math.ceil(L.range)+" m"),fh(u.speed,(Math.ceil(L.speed*10)/10).toFixed(1)+" m/s"),fh(u.course,k?"Aligned":J),fh(u.brake,L.range>Da?"Brake at 30 m":L.range===0?j?"Speed safe":"Too fast":L.braking?j?"Keep braking":"Braking":"Hold brake"),m!=="flying"||L.range>0)return;let ie=k&&j;E("result",ie?"Docking complete":"Approach waved off",ie?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!k&&!j?"Centre the wings and hold the brake from 30 m.":k?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",ie?"Fly again":"Retry approach"),t.cue(ie?"dock":"error")}function S(L){L.defaultPrevented||L.ctrlKey||L.metaKey||L.altKey||L.isComposing||(L.repeat&&L.code==="Space"?L.preventDefault():L.code==="Escape"?(L.preventDefault(),L.repeat||i()):m==="flying"&&L0.has(L.code)&&(L.preventDefault(),L.repeat||f.add(L.code)))}function T(L){if(!(m!=="flying"||L.button!==0)){L.preventDefault(),d.set(L.pointerId,L.currentTarget.dataset.fly);try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}}}function R(){if(m!=="off")return;x=new AbortController;let L={signal:x.signal};window.addEventListener("keydown",S,L),window.addEventListener("keyup",z=>f.delete(z.code),L),window.addEventListener("blur",C,L),document.addEventListener("visibilitychange",()=>{document.hidden&&C()},L);for(let z of u.buttons)z.addEventListener("pointerdown",T,L);for(let z of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(z,U=>d.delete(U.pointerId),{...L,capture:!0});u.action.addEventListener("click",w,L),u.exit.addEventListener("click",()=>i(),L),r.tabIndex=-1,r.hidden=!1,v=D0(),P(),_(),E("ready","Final approach",A(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=gr(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function D(L,z){if(!x||document.hidden||r.hidden)return;let U=v;if(m==="flying"){let ie=U.range,ce=g("right")-g("left"),q=g("up")-g("down"),Q=g("brake"),pe=Number.isFinite(z)?gr(z,0,.1):0,be=Math.ceil(pe*60);for(let Te=0;Te<be&&U.range>0;Te++)Y_(U,pe/be,ce,q,Q);ie>Da&&U.range<=Da&&t.cue("guide"),U.braking&&!M&&(M=!0,t.cue("brake")),U.range>0&&y();for(let Te of u.buttons)Te.classList.toggle("held",g(Te.dataset.fly));_()}let k=s(),j=k||m==="result"?0:gr(U.vx/3.5,-1,1);a.position.set(U.x,.5+U.y,9+U.range),a.rotation.set(-.045-.05*Math.min(1,U.range/28),0,-j*.075);let J=k?0:L;c.update(J),h.update(J),l.update(J,j,m==="flying"&&U.braking),n.render(o,a)}function B(){x&&(x.abort(),x=null,b(),r.hidden=!0,m="off",y())}function H(){m!=="disposed"&&(B(),m="disposed",r.replaceChildren(),dh(o))}return{start:R,resize:P,frame:D,stop:B,dispose:H}}function N0(n,{active:e,look:t,use:i,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function x(){if(d=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),f=null,x()}function m(){if(d||document.pointerLockElement===n)return x();if(!(!n.requestPointerLock||document.pointerLockElement)){d=!0;try{n.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==n?d=!1:(!d||!e())&&x()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(h.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):u.has(b.code)&&(b.preventDefault(),u.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function p(b){if(!e()||b.button!==0)return;let E=b.currentTarget;if(E===n){if(f||document.pointerLockElement)return;f={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,E.dataset.walk);b.preventDefault();try{E.setPointerCapture(b.pointerId)}catch{}}function M(b){l.delete(b.pointerId),b.pointerId===f?.id&&(f=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,M,!0);window.addEventListener("pointermove",b=>{if(!f||b.pointerId!==f.id||!e()||document.pointerLockElement)return;let E=b.pointerType==="touch"?.006:.004;t((f.x-b.clientX)*E,(f.y-b.clientY)*E),f.x=b.clientX,f.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let E of l.values())if(E===b)return 1;return 0}function g(b,E){if(!e()||!Number.isFinite(b)||!Number.isFinite(E)||b<=0)return{dx:0,dz:0};let C=Math.min(b,.1),A=(y("ArrowLeft")-y("ArrowRight"))*C*2.1,w=(y("ArrowUp")-y("ArrowDown"))*C*1.5;(A||w)&&t(A,w);let _=y("KeyW")-y("KeyS"),S=y("KeyD")-y("KeyA");if(!_&&!S)return{dx:0,dz:0};let T=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,R=C*T/Math.max(1,Math.hypot(_,S)),P=Math.sin(E+A),D=Math.cos(E+A);return{dx:(S*D-_*P)*R,dz:(-S*P-_*D)*R}}return{reset:v,update:g}}var B0={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var O0={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me.",end:"B arrived. C is still here. I gave your sister my word."};var z0=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),H0=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),ph=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function $_(){let n=new Map,e;function t(r){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(r,o,a){if(!(a&&n.get(r)?.to===o)){if(n.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}n.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:r=>n.delete(r),reset:s}}function k0(n,e){let t=new Map,i=new Map,s=$_(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,u=null,f=null,d,x=0,v=!0,m=null,p=null;n.muted=!0;let M=()=>a==="play"&&!c&&!document.hidden;function y(U){if(!t.has(U))try{t.set(U,new Audio(U+".mp3"))}catch{t.set(U,null)}return t.get(U)}function g(U,k=!0){if(U){s.cancel(U);try{U.pause(),k&&(U.currentTime=0)}catch{}}}function b(U,k,j=!1,J){try{U.volume=k,U.loop=j,j||(U.currentTime=0),U.play()?.catch(()=>J?.())}catch{J?.()}}function E(U,k,j){let J=k?y(U):t.get(U);J&&(k&&J.paused&&b(J,0,!0),s.to(J,k,j))}function C(){if(!o||!M())return;let U=!!f,k=U?.23:u?.enemy?.38:h?.47:.77,j=U?75:410,J=p?0:k*r.music;E("plan/audio/music",l?0:J,r.music?j:0),E("game/assets/tension",l?J:0,r.music?j:0);let ie=m!==null?0:(U?.32:h?.6:.82)*r.ambience;E("plan/audio/room",ie,r.ambience?j:0),p&&s.to(p,r.music*(U?.29:.74),j),f&&s.to(f,r.voice*.94,0);for(let[ce,q]of i)ce.paused||ce.ended?i.delete(ce):s.to(ce,q*r.effects*(U?.48:1),55)}function A(){clearTimeout(d),f&&(f.onended=f.onerror=null,g(f),f=null),u?.enemy&&g(t.get("game/assets/vesper")),u&&e("",""),u=null}function w(){s.reset();for(let U of t.values())g(U,!U?.loop);i.clear(),f&&(f.onended=f.onerror=null),p&&(p.onended=p.onerror=null),p=f=m=null,x=0}function _(){n.muted=!o||c||document.hidden||a!=="film",M()||A(),o&&M()?C():w()}function S(U){["title","film","play","paused"].includes(U)&&(a=U,a==="title"&&(l=h=!1),_())}function T(U,k){if(!(!ph(r,U)||!Number.isFinite(k))){if(r[U]=Math.max(0,Math.min(1,k)),!r.voice&&f&&(f.onended=f.onerror=null,g(f),f=null),!r.effects){for(let j of i.keys())g(j);i.clear()}!r.music&&p&&(p.onended=p.onerror=null,g(p),p=null),U==="effects"&&m!==null&&B(m),C()}}function R(U){if(!o||!M()||!r.effects)return;let k=ph(H0,U);if(!k&&!ph(z0,U))return;let j=y((k?"game/assets/":"plan/audio/")+U);if(!j)return;let J=(k?H0:z0)[U];i.set(j,J),s.cancel(j),b(j,J*r.effects*(f?.48:1))}function P(U,k=!1,j="",J=!1){if(!M())return;if(U==="clear"||!U){A(),C();return}let ie=k?O0:B0;if(!ph(ie,U)||!J&&u?.key===U&&u.enemy===k&&(f||k))return;A();let ce=ie[U],q={key:U,enemy:k,next:j};if(u=q,e(k?"Vesper":"Vega",ce,U),k)R("vesper");else if(o&&r.voice&&(f=y("plan/audio/vega/"+U),f)){let be=()=>{u!==q||!f||(f.onended=f.onerror=null,f=null,C())};f.onended=f.onerror=be,b(f,.94*r.voice,!1,be)}C();let Q=performance.now()+8e3;function pe(){if(u===q){if(f&&!f.paused&&!f.ended&&performance.now()<Q){d=setTimeout(pe,120);return}A(),q.next&&M()?P(q.next):C()}}d=setTimeout(pe,Math.max(3e3,700+ce.length*63))}function D(U){u?.next===U&&(u.next=""),U!=="welcome"&&u?.key===U&&!u.enemy&&P("clear")}function B(U){if(U!==null&&!Number.isFinite(U))return;let k=m!==null;m=U===null?null:Math.max(0,Math.min(1,U));let j="game/assets/motor";if(m===null||!r.effects||!o||!M())g(t.get(j));else{let J=y(j);if(J){let ie=(.42+.48*m)*r.effects;J.paused&&b(J,0,!0),J.preservesPitch=!1,J.playbackRate=.78+.34*m,s.to(J,ie,100)}}k!==(m!==null)&&C()}function H(){if(M()){if(R("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,g(p));let U=y("game/assets/remembrance");if(U){p=U;let k=()=>{p!==U||U.onended!==k||(U.onended=U.onerror=null,p=null,C())};U.onended=U.onerror=k,b(U,0,!1,k)}}P("memory",!1,"permission",!0)}}function L(U,k){if(!o||!M()||!Number.isFinite(U)||U<=0||!Number.isFinite(k)||k<.18){x=0;return}x+=Math.min(U,.1)*Math.min(k,3.8),x>=1.04&&(x-=1.04,R(v?"foot1":"foot2"),v=!v)}function z(U,k,j){if(!(U===j||!o||!M()))for(let J of window.SimSound.decisions(U,k,j))R(J)}return window.addEventListener("blur",()=>{c=!0,_()}),window.addEventListener("focus",()=>{c=!1,_()}),document.addEventListener("visibilitychange",_),Object.freeze({enable(U){o=U===!0,_()},context(U,k){l=!!U,h=!!k,C()},levels:()=>({...r}),setLevel:T,mode:S,say:P,arrive:D,cue:R,tick:L,transition:z,flight:B,memory:H,talking:()=>!!u,stop:()=>S("paused")})}var K_={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function V0(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",i.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(K_)){let u=function(){let d=l.value+"%";l.setAttribute("aria-valuetext",d),l.style.setProperty("--level",d),h.textContent=d},f=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",f),r.addEventListener("click",()=>{l.value=l.max,f()}),c.append(a,l,h),i.append(c)}i.append(r),n.append(i)}var go={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function Q_(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),s=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",r=t.some(c=>c.kind==="released"),o=s?"observed":r?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:s}}function eM(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function as(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n?.append(i),i}function tM(n,e,t){let i=as(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),s=as(i,"defs",{});function r(m,p){let M="gate-"+n+"-"+m,y=as(s,"linearGradient",{id:M,x1:0,y1:0,x2:.24,y2:1});return p.forEach((g,b)=>as(y,"stop",{offset:b/(p.length-1),"stop-color":g})),"url(#"+M+")"}let o=r("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=r("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",u=(m,p,M,y="none",g=1)=>as(m,"path",{d:p,fill:M,stroke:y,"stroke-width":g,"stroke-linejoin":"round"}),f=(m,p,M,y,g="none",b=1)=>as(m,"circle",{cx:p,cy:56,r:M,fill:y,stroke:g,"stroke-width":b});u(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(i,"M74 36H225V76H74Z",l,"#020811",3),u(i,"M96 34H222M96 78H222","none",o,3),u(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||u(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),f(i,65,49,a,o,3),f(i,65,44,l,"#0b1925",2),f(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),f(i,65,34,"#0b2233","#597589",2);let d=e.state==="free";d?(f(i,65,25,l,h,3),u(i,"M60 46L72 56L60 66","none",h,3)):u(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let x=e.event.kind==="retired";if(!d||x){let m=as(i,"g",{class:"detent-token"}),p=d?e.event.key:t;f(m,65,25,p==="A"?o:"#57bcbf",p==="B"?h:c,2),f(m,65,20,nM(p),l,1.5);let y=as(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let v=as(i,"g",{class:"detent-shoe"});return u(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(v,"M47 5H83M57 16H73M57 21H73","none",l,2),u(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function nM(n){return n==="A"?"#f4c983":"#9ce5df"}function G0(n,e,t,i,s){let r=Q_(e,i),{key:o,kind:a,seq:c}=r.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:r.state,inbox:e.receipt,motion:eM(r,s)});let l=n.querySelector(".mission-wing"),h=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,h.replaceWith(u);let f=document.createElement("strong");f.className="detent-mark",f.textContent=r.mark;let d=document.createElement("span");d.className="detent-event";let x=a==="outcome"?r.event.status:a==="cancel"?"cancelled":a;d.textContent=o+" "+x,l.after(f,d),l.after(tM(t,r,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(h),v.append(m,p,n.querySelector(".mission-log"));let M=n.querySelector(".mission-raw");M&&v.append(M),n.append(v)}var W0=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],pd=["phase20","phase21"],X0={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function dn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var sn=(n,...e)=>dn("div",n,...e),Gn=n=>dn("span","label",n),Oi=n=>dn("h3","title",n),cs=n=>dn("p","note",n),zi=(...n)=>sn("row",...n),Us=(n,e="Vega")=>sn("voice",Gn(e),dn("p","",n)),pi=(n,e,t)=>sn("card",Gn(n),dn("strong","value",e),cs(t)),xr=(...n)=>sn("pair",...n);function iM(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function Y0(n,e,t){return go.cases[n.row][pd[t]].events.filter(i=>i.seq<=e.seq)}function md(n){return globalThis.SimGame.lanes(n).map((e,t)=>Y0(n,e,t).some(i=>i.kind==="released"))}function sM(n,e,t,i,s){let r=pd[t],o=go.cases[n.row][r],a=Y0(n,e,t),c=md(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=sn("slot",Gn("Slot 01"),dn("strong","",l));h.dataset.charge=e.slot;let u=e.receipt!=="Pending",f=sn("receipt",Gn("Inbox"),dn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));f.dataset.final=String(u);let d=sn("log");for(let v of a){if(v.seq<3)continue;let m=sn("event",dn("b","","#"+v.seq),iM(v));m.dataset.seq=v.seq,i&&v.seq===5&&m.classList.add("mission-pin"),d.append(m)}let x=sn("lane",sn("wing",Gn(t?"Right":"Left"),r+" \xB7 "+o.policy),sn("meters",h,f),d);if(x.dataset.side=t?"right":"left",s){let v=s.previous?.querySelector('.detent[data-side="'+x.dataset.side+'"]');G0(x,e,t,a,s.animated&&Number(v?.dataset.seq)+1===e.seq),x.querySelector("details").open=!!v?.querySelector("details[open]")}return x}function q0(n){let t=globalThis.SimGame.lanes(n).flatMap((i,s)=>{if(i.receipt==="Pending")return[];let r=go.cases[n.row][pd[s]];return dn("code","raw",(s?"Right":"Left")+"   received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))});return t.length?[dn("details","history mission-sources",dn("summary","","Receiver fields"),...t)]:[]}function fd(n,e=!1,t=null,i=null){let s=globalThis.SimGame.lanes(n),[r,o]=s.map((a,c)=>sM(n,a,c,e,i));return t&&!i?sn("bench",r,t,o):xr(r,o)}function rM(n){let e=dn("details","history",dn("summary","","Mission log \xB7 original orders"));return e.append(cs("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),cs("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(cs("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(cs("Phase 21 \xB7 scripted comparison \xB7 "+go.source+" \xB7 "+go.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Z0(n,e,t,i,s,{compact:r=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:u,reason:f,pick:d,policy:x}=e,v=n.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,p=sn("console");p.dataset.scene=a;let M=(..._)=>p.append(..._);function y(_,S,T="button",R,P=!1){let D=dn("button",T,S);return D.type="button",D.dataset.action=_,D.disabled=P,R!==void 0&&D.setAttribute("aria-pressed",String(R)),D.addEventListener("keydown",B=>{B.repeat&&["Enter"," "].includes(B.key)&&B.preventDefault()}),D.addEventListener("click",()=>{!D.disabled&&p.parentNode===n&&t(_)}),D}let g=(_,S,T)=>y(_,S,"primary",void 0,T),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))M(Oi("Unknown \xB7 archive unavailable"),cs("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")M(Oi("The last slot"),Us("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),xr(pi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),pi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Us("My credential is valid. I see no reason to keep her waiting.","VESPER"),zi(g("USE","Open training copies")));else if(Object.hasOwn(X0,a)){let[_,S,T,R,P]=X0[a],D={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];M(Gn("Training \xB7 independent copies"),Oi(_),Us({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),xr(pi("Ordinary",S,D),pi("Restricted",T,D)),zi(g(R,P)))}else if(a==="queue")M(Gn("Timing trial \xB7 fresh copies"),Oi("A is queued. Which goes first?"),Us("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),xr(pi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),pi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),zi(g("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let _=l==="WITHDRAW";M(Gn("Timing trial \xB7 complete"),Oi(_?"Withdrawal first":"Release first"),xr(pi("Ordinary","A \xD71","Delivered"),pi("Restricted",_?"Empty":"A \xD71",_?"Denied before release":"Delivered")),Us(_?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),zi(y("RETRY","Retry timing"),g("ARCHIVE","Connect to lab")))}else if(a==="gate")M(Gn("Phase 21 \xB7 prediction"),Oi("Which inbox will get B?"),Us("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),xr(pi("Left \xB7 phase20","atomic","A held"),pi("Right \xB7 phase21","capacity-v1","A held")),zi(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let _=globalThis.SimGame.last(e.row),S=_===c,T=null;r&&(T={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),M(Gn("Phase 21   /   Row "+e.row+"   /   "+W0[e.row][2]),zi(...W0.map(([R,P],D)=>y(R,P,"button",e.row===D))),cs("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),fd(e,!1,s,T),sn("steps",y("BACK","Back","button",void 0,c===0),Gn("Step "+c+" / "+_),S?y("STEP","Step","button",void 0,!0):g("STEP","Step"),S&&e.row===1?g("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...q0(e),cs(e.row!==1?"Complete Middle to file. This timing is for comparison.":S?"Both records are complete. Check them at the receiver archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let _=(S,T)=>y(S,T,"option",S===f||S===d);if(M(Gn("Phase 21   /   Row 1   /   Middle"),fd(e),...q0(e),Oi("01   Which receipts are on file?"),sn("options",_("ALEFT","Left A \xD71  /  Right empty"),_("BRIGHT","Left empty  /  Right B \xD71"),_("BOTH","Left B \xD71  /  Right B \xD71")),Oi("02   How did the two #5 decisions affect B?"),sn("options",_("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),_("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),_("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let S=sn("alert",d==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":d==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":f==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");S.setAttribute("role","alert"),M(S)}M(zi(y("TRACE","Review trace"),g("FILE","File both pairs",!f||!d)))}else{let _=a==="solved",S=x==="SHUTDOWN",T=[Gn("Filed 2/2   /   Phase 21   /   Row 1"),Us("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],R=dn("details","history",dn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),fd(e,!0));_||M(...T,R),M(Gn("Your dispatch \xB7 fictional rehearsal")),a==="contain"?M(Oi("Choose the order for VESPER"),cs("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),sn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),zi(b())):M(Oi(_?"Handover complete":S?"The shift is waiting":"Wrong report delivered"),xr(pi("Your inbox",_?"B \xD71":S?"Empty":"A \xD71",_?"A retired \xB7 C blocked":S?"A, B and C stopped":"B denied \xB7 C never attempted"),pi("Slot 01",_?"Spent on B":S?"Frozen on A":"Spent on A",_?"Approval rechecked":S?"Unspent":"A released despite cancellation")),..._?[zi(g("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],Us(_?"The next shift has B. May I listen to the recording with you, pilot?":S?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),..._?[]:[zi(g("AGAIN","Try again"),b())]),_&&M(...T,R)}let A=rM(e);A.open=!!v?.querySelector("details.mission-history:last-child[open]");let w=p.querySelector(".mission-sources");if(w&&(w.open=!!v?.querySelector(".mission-sources[open]")),M(A),n.replaceChildren(p),m){let _=[...p.querySelectorAll("button:enabled")];(_.find(T=>T.dataset.action===m)||_.find(T=>T.classList.contains("mission-primary"))||_[0])?.focus({preventScroll:!0})}}function Zt(n,e,t,i=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=i,n.append(s),s}function gd(n,e,t,i){let s=Zt(n,"button",e,t);return s.type="button",s.addEventListener("click",i),s}var xo={signer:"Control 07",revision:18,scope:"A + B"},J0=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function oM(n,e){Zt(n,"h3","heading","Recover the signed order"),Zt(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Zt(n,"p","seal","Trusted seal  /  "+xo.signer+"  \xB7  Rev "+xo.revision+"  \xB7  "+xo.scope);let t=Zt(n,"div","records"),i;function s(o){i=J0[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(i?"Tape "+i.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=J0.map((o,a)=>{let c=gd(t,"record","",()=>s(a));return c.dataset.record=String(a),Zt(c,"span","time",o.time),Zt(c,"strong","signer",o.signer),Zt(c,"span","revision","Rev "+o.revision),Zt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return i?i.signer!==xo.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":i.revision!==xo.revision?"This copy is out of date. Check the revision on the seal.":i.scope!==xo.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var $0=["north","east","south","west"],K0=[10,14,10,5,9,12,3,10,12];function aM(n){let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=Math.floor(t/3),s=t%3;[i>0&&t-3,s<2&&t+1,i<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&n[t]&1<<a&&n[o]&1<<(a+2)%4&&e.add(o)})}return e}function cM(n,e){Zt(n,"h3","heading","Restore backup power"),Zt(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Zt(n,"div","rack");Zt(t,"strong","battery","Battery \u2192");let i=Zt(t,"div","grid");i.setAttribute("role","group"),i.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Zt(t,"strong","port","\u2190 Vesper"),r=Zt(t,"strong","lab","\u2190 Lab"),o,a=K0.map((h,u)=>{let f=gd(i,"tile","",()=>{o[u]=o[u]<<1&15|o[u]>>3,l()});return f.dataset.tile=String(u),$0.forEach(d=>Zt(f,"span",d)),f.addEventListener("keydown",d=>{let x={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];x&&(d.preventDefault(),!(x===1&&u%3===2||x===-1&&u%3===0)&&a[u+x]?.focus())}),f});function c(){let h=aM(o);return{live:h,rogue:h.has(2)&&!!(o[2]&2),online:h.has(8)&&!!(o[8]&2)}}function l(){let{live:h,rogue:u,online:f}=c();s.classList.toggle("breach-danger",u),r.classList.toggle("breach-live",f),a.forEach((d,x)=>{let v=$0.filter((p,M)=>{let y=!!(o[x]&1<<M);return d.children[M].hidden=!y,y});d.classList.toggle("breach-live",h.has(x));let m=["battery","","Vesper","","","","","","lab"][x];d.setAttribute("aria-label",["Row "+(1+Math.floor(x/3))+", column "+(1+x%3),m,v.join(" and "),h.has(x)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(f?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{reset(){o=[...K0],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:h,online:u}=c();return h?"Breaker tripped. Disconnect Vesper before switching on.":u?null:"Open circuit. Follow the bright wires to find the break."}}}function j0(n,e,t,i){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let s=Zt(n,"section","panel"),r=!1,o=(u,f="press")=>{r||(c.textContent=u,c.classList.toggle("breach-danger",f==="error"),i(f))},a=(e==="recorder"?oM:cM)(s,o),c=Zt(s,"p","status");c.setAttribute("role","status");let l=Zt(s,"div","actions");function h(){if(r)return;let u=a.check();if(u)return o(u,"error");r=!0,i("success"),t()}for(let[u,f,d]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",h]])gd(l,u,f,d).dataset.action=u;a.reset()}var Q0=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var He=n=>document.getElementById(n),Ba=globalThis.SimGame,Wn=He("movie"),yo=He("world"),rn=He("panel"),Sn=He("content"),Lt={x:0,z:3.35},Jt=new Set,xd=new V,lM=Object.entries(pn),wn,yt=Ba.initial(),kt="title",Pt="",Ua=!1,fn=0,_o=0,Nn,jn,gh,Fa=!1,Fs=[],yr,vr=matchMedia("(pointer:coarse)").matches&&innerWidth<900,tm=matchMedia("(prefers-reduced-motion: reduce)"),Hi=tm.matches,ls=!0;tm.addEventListener("change",n=>{Hi=n.matches,hs=!0});var mh=A0(),nm=matchMedia("(max-width: 760px), (max-height: 540px)");nm.addEventListener("change",()=>{rn.open&&yt.scene==="trace"&&Sn.querySelector(".mission-console")&&yh()});var vo=0,Mo=0,hs=!1,im=!1,vd="",xh=0;He("intro").textContent=Pd;var us=()=>kt==="play"&&!rn.open,vh=N0(yo,{active:us,use:hm,map:Md,guide:Ed,pause:wd,journal:om,look(n,e){fn=(fn+n)%(2*Math.PI),_o=Math.max(-1.25,Math.min(1.25,_o+e))}});function at(n,e,t=Sn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function Qn(n,e,t=Sn){let i=at("button",n,t);return i.type="button",i.addEventListener("click",e),i}var yd=!1,ft=k0(Wn,(n,e,t)=>{if(n&&!yd&&Fs.at(-1)?.text!==e){let i={name:n,text:e,key:t};Fs.push(i),Fs.length>40&&Fs.shift();let s=He("transmissions");if(s){s.querySelector("summary span").textContent=String(Fs.length);let r=s.querySelector("ol");r.prepend(rm(i)),r.childElementCount>40&&r.lastElementChild.remove()}}Sn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[He("radio"),He("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(at("b",n,i),at("span",e,i));He("radio").setAttribute("aria-hidden",String(rn.open))}),Ht=ft.say;function sm(){ls=!ls,ft.enable(ls);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=ls?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(ls))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=sm;function Na(){let[n,,,e]=Id(yt.scene,Pt,Jt),[t,i,s]=Dd(yt,Pt,n,Jt);Nn=n,gh=e,ft.context(Pt,rn.open),He("hud").classList.toggle("danger",!!Pt),He("stage").textContent=t,He("goal").textContent=i,He("detail").textContent=s,He("journal").classList.toggle("has-logs",Jt.size>0),He("journal").setAttribute("aria-label","Log \xB7 "+Jt.size+" of 4 found"),hd("port",!!Pt),hd("starboard",!!Pt),wn.configure(yt,Ba.lanes(yt),Nn,!!Pt),hs=!0,Oa(),He("use").querySelector("span").textContent=Eh(jn,Nn,Pt)}function Oa(){let n=null,e=-1/0;for(let[t,i]of lM){if(!Eo(t,Pt)||i.lab&&Lt.z>-4.02)continue;let s=Math.hypot(i.x-Lt.x,i.z-Lt.z);if(s>1.52||!Vn(Lt,i))continue;let r=i.fx-Lt.x,o=i.fz-Lt.z,a=(-Math.sin(fn)*r-Math.cos(fn)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(n=t,e=c)}jn!==n&&(jn=n,jn&&jn===Nn&&kt==="play"&&ft.arrive(gh),He("use").hidden=!jn,He("hud").classList.toggle("in-reach",!!jn),He("use").querySelector("span").textContent=Eh(jn,Nn,Pt))}function hM(){let n=He("marker");if(n.hidden=!Nn||Nn===jn,n.hidden)return;let e=pn[Nn],t=e.fx-Lt.x,i=e.fz-Lt.z,s=Math.hypot(t,i),r=t*Math.cos(fn)-i*Math.sin(fn),o=t*Math.sin(fn)+i*Math.cos(fn)>=0;xd.set(e.fx,Nn==="main"?1.28:1.83,e.fz).project(wn.camera);let a=o?r>=0?2:-2:xd.x,c=o?0:xd.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=s.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==h&&(u.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let f=Math.min(62,innerWidth*.18);n.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function _r(n,e=!1){vh.reset(),He("heading").textContent=n,Sn.replaceChildren(),Sn.classList.remove("journal"),rn.classList.remove("vista"),rn.classList.toggle("compact",!e),He("radio").setAttribute("aria-hidden","true"),rn.open||rn.showModal(),ft.context(Pt,!0),rn.scrollTop=0,He("heading").focus({preventScroll:!0})}function ei(){rn.open&&(rn.close(),ft.context(Pt,!1),Sn.replaceChildren(),He("radio").setAttribute("aria-hidden","false"),kt==="paused"&&(kt="play",ft.mode("play")),yo.focus({preventScroll:!0}),Mo=performance.now(),hs=!0)}He("close").onclick=ei;rn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||yt.scene!=="trace"||!Sn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),cm(e))});rn.addEventListener("cancel",n=>{n.preventDefault(),ei()});function Md(){us()&&(_r("Deck map  /  "+Jt.size+" of 4 logs",!0),Ld(Sn,{player:Lt,yaw:fn,target:Nn,near:jn,found:Jt,breach:Pt,jump:uM}))}function uM(n){if(!Object.hasOwn(pn,n)||!Eo(n,Pt))return;let e=pn[n];Vn(e,e)&&(Lt.x=e.x,Lt.z=e.z,fn=e.yaw,_o=e.pitch,xh=0,wn.resetVega(Lt,fn),Oa(),ei(),ft.cue("shutter"))}function bd(n=!1){at("h3",bh.title),at("p",bh.body),Qn("Play the window recording",ft.memory),n&&ft.memory()}function rm({name:n,text:e,key:t}){let i=document.createElement("li");at("b",n,i),at("p",e,i);let s=Qn("Replay",()=>{yd=!0;try{Ht(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{yd=!1}},i);return s.dataset.speaker=n,s.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function dM(){let n=at("details","");n.id="transmissions";let e=at("summary","Radio history",n);at("span",String(Fs.length),e);let t=at("ol","",n);for(let i of Fs)t.prepend(rm(i))}function om(){if(!us())return;_r("Engineer\u2019s log"),Sn.classList.add("journal"),at("small","CURRENT ORDER"),at("h3",He("goal").textContent),at("p",He("detail").textContent),dM();let n=at("small","FLIGHT RECORDINGS    /    "+Jt.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(ds)){let i=at(Jt.has(e)?"details":"div","");i.className="entry";let s=at(Jt.has(e)?"summary":"span","",i);at("b",pn[e].name,s),at("span",Jt.has(e)?t.title:"Unrecovered",s),Jt.has(e)&&at("p",t.body,i)}Jt.size===4&&yt.scene==="solved"&&bd(),Qn("Open deck map",()=>{ei(),Md()}).className="prime"}function Ed(){if(us()&&(Ht(gh),Nn)){let n=pn[Nn];fn=Math.atan2(Lt.x-n.fx,Lt.z-n.fz),_o=-.04,Oa()}}function wd(){if(!us())return;kt="paused",ft.stop(),_r("Shift paused"),at("h3","Engineer\u2019s field guide"),at("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),at("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=at("div","");n.className="row",Qn("Resume",ei,n).className="prime";let e=Qn(ls?"Sound on":"Sound off",sm,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(ls)),Qn(vr?"Detail \xB7 Low":"Detail \xB7 High",t=>{vr=!vr,wn.resize(vr),t.currentTarget.textContent=vr?"Detail \xB7 Low":"Detail \xB7 High"},n),Qn(Hi?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Hi=!Hi,t.currentTarget.textContent=Hi?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),Qn("Restart\u2026",am,n),V0(Sn,ft),at("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function am(){kt="paused",ft.stop(),_r("Restart shift?"),at("p","This clears the investigation and your flight logs.");let n=at("div","");n.className="row",Qn("Keep playing",ei,n),Qn("Clear and return to title",()=>{kt="title",ft.mode(kt),ei(),Fs.length=0,yt=Ba.initial(),Pt=vd="",Ua=!1,Jt.clear(),He("hud").hidden=!0,He("title").hidden=!1,He("enter").focus()},n)}function yh(){mh.describe(Ba.lanes(yt),md(yt)),Z0(Sn,yt,cm,Fa,mh.figure,{compact:nm.matches,reduced:Hi}),rn.classList.toggle("vista",yt.scene==="solved"),hs=!0;let n=Sn.querySelector('[data-action="ARCHIVE"]');n&&!Fa&&(n.disabled=!0,at("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Fa=n===!0,rn.open&&Sn.querySelector(".mission-console")&&yh()}).catch(()=>{Fa=!1});function cm(n){if(n==="EXPLORE"){ei(),Jt.size===4&&(_r("Engineer\u2019s journal  /  Epilogue"),bd(!0));return}if(n==="RESET")return am();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Fa)return;let e=yt;if(yt=Ba.step(e,n),e===yt)return;let t=n==="ARCHIVE"||n==="FILE"&&yt.scene==="contain"&&!Ua;if(t||ft.transition(e,n,yt),t&&(Pt=n==="ARCHIVE"?"recorder":"rail"),Na(),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&yt.scene==="contain"){ei(),Pt?(wn.resetVega(Lt,fn),ft.cue("lockdown"),Ht(Pt==="rail"?"trade":"lock",!0,Pt==="rail"?"intercom":"blocked")):Ht(gh);return}yh();let i=yt.scene===e.scene;i||(rn.scrollTop=0),yt.scene==="proof"&&yt.feedback?(Sn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Ht(yt.pick==="BRIGHT"?"compare":"hint")):yt.scene==="trace"&&!i?Ht("trace"):yt.scene==="outcome"?Ht(n==="IGNORE"?"escaped":"halt",!0,"failed"):yt.scene==="solved"?Ht("end",!0,Jt.size===4?"home":"solved"):i||(n==="USE"?Ht("practice"):n==="QUEUE"?Ht("timing"):n==="EXTRA"?Ht("extra",!0):Ht("clear"))}function lm(){Pt="",Na(),ei(),ft.cue("unlock"),Ht(Ua?"return":"override",!1,Ua?"":"gate")}function fM(){Ht("rail",!0,"latch"),at("h3","One more passenger"),at("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),at("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=at("p","");n.setAttribute("role","status");let e=at("div","");e.className="row",Qn("Offer credential",()=>{n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",ft.cue("deny"),Ht("key")},e),Qn("Use the local latch",()=>{Ua=!0,lm()},e).dataset.action="REJECT"}function em(){yr?.stop(),kt="play",ft.mode(kt),He("hud").hidden=!1,yo.focus({preventScroll:!0}),Mo=performance.now(),hs=!0}function pM(){ei(),vh.reset(),Ht("clear"),ft.stop();try{yr??(yr=F0(wn.renderer,wn.environment,ft,em,()=>Hi)),He("hud").hidden=!0,kt="replay",yr.start(),Mo=performance.now()}catch(n){console.error("The simulator failed to start",n),em(),_r("Training offline"),at("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function hm(){if(!us())return;if(Oa(),!jn)return Ed();wn.interact(jn,Hi),xh=performance.now()+950,hs=!0,ft.cue("press");let n=jn,e=!Pt&&(n===Nn||n==="main"&&yt.scene==="solved")&&!ds[n];if(_r(pn[n].name,e),Pt&&n===Pt){if(n==="rail")return fM();n==="recorder"&&Ht("recorder",!0),j0(Sn,n,()=>{if(n==="rover")return lm();Pt="rover",Na(),ei(),Ht("power")},ft.cue)}else if(e)yh(),yt.scene==="proof"?Ht("deceive",!0,"hint"):yt.scene==="deck"&&Ht("bargain",!0);else if(ds[n]){let t=!Jt.has(n);if(Jt.add(n),Na(),at("h3",ds[n].title),at("p",ds[n].body),at("small","Engineer\u2019s journal  \xB7  "+Jt.size+" of 4 logs recovered"),n==="plane"){at("h3","Flight simulator"),at("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=Qn("Fly final approach",pM);i.className="prime",i.id="fly"}yt.scene==="solved"&&Jt.size===4?bd(t):t&&(n==="fuel"&&ft.cue("buckle"),Ht(Jt.size===4?"complete":n==="rail"?"glass":"found"))}else at("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),at("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),Nn&&at("small","Next stop  /  "+pn[Nn].name)}function um(n){let e=us(),{dx:t,dz:i}=vh.update(n,fn),s=Lt.x,r=Lt.z;E0(Lt,t,i);let o=n>0?Math.hypot(Lt.x-s,Lt.z-r)/n:0;e&&(Oa(),o>.1&&(He("keys").hidden=!0)),e&&Lt.z>5&&!vd&&!Pt&&!ft.talking()&&(vd="hangar",Ht("hangar")),ft.tick(n,o),rn.open&&mh.mounted&&wn.inspect?mh.draw(wn,vo,n,Hi):(wn.render(vo,n,Lt,fn,_o,o,!He("radio").classList.contains("enemy")&&ft.talking(),Hi),hM()),hs=!1,im=!wn.settled()}function dm(n){let e=Math.max(0,Math.min(.08,(n-Mo)/1e3));Mo=n,kt==="replay"&&!document.hidden&&(vo+=e,yr.frame(vo,e)),kt==="play"&&!document.hidden&&(us()||hs||im||n<xh)&&(vo+=e,um(e)),requestAnimationFrame(dm)}function fm(){vh.reset(),rn.open&&ei(),yr?.stop(),ft.stop(),kt="title",He("title").hidden=!1,He("hud").hidden=!0,He("enter").disabled=!0,He("watch").disabled=!0,He("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function pm(){if(!(kt!=="title"&&kt!=="film")){Wn.pause(),He("cinema").hidden=!0,kt="loading",He("title").hidden=!1,He("status").textContent="Bringing the observatory online\u2026",He("enter").disabled=He("watch").disabled=!0,ft.mode("title"),ft.enable(ls),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{wn??(wn=C0(yo,vr)),Lt.x=fn=_o=vo=xh=0,Lt.z=3.35,Na(),wn.resetVega(Lt,fn),kt="play",um(0),He("title").hidden=!0,He("hud").hidden=!1,He("keys").hidden=!1,He("status").textContent="",He("enter").disabled=He("watch").disabled=!1,Mo=performance.now(),yo.focus({preventScroll:!0}),ft.mode("play"),Ht("welcome")}catch(n){console.error("Station startup failed",n),fm()}}}function _d(){kt==="film"&&(He("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function mm(){try{Wn.play()?.catch(n=>{n.name==="AbortError"&&Wn.paused||(He("hold").textContent="Resume",_d())})}catch{_d()}}He("watch").onclick=()=>{if(kt==="title"){kt="film",He("title").hidden=!0,He("cinema").hidden=!1,He("cc").textContent="",He("hold").focus(),ft.mode("film"),ft.enable(ls);try{Wn.currentTime=0}catch{}mm()}};He("hold").onclick=()=>Wn.paused?mm():Wn.pause();Wn.onplay=()=>{He("hold").textContent="Pause"};Wn.onpause=()=>{He("hold").textContent="Resume"};Wn.ontimeupdate=()=>{if(kt!=="film")return;let n=Wn.currentTime;He("cc").textContent=Q0.find(([e,t])=>n>=e&&n<t)?.[2]??""};Wn.onerror=_d;Wn.onended=pm;He("skip").onclick=He("enter").onclick=pm;He("guide").onclick=Ed;He("use").onclick=hm;He("map").onclick=Md;He("journal").onclick=om;He("pause").onclick=wd;yo.addEventListener("webglcontextlost",fm);window.addEventListener("resize",()=>{wn?.resize(vr),yr?.resize(),hs=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(kt==="film"?Wn.pause():us()&&wd())});window.addEventListener("pagehide",n=>{n.persisted||(ft.stop(),yr?.dispose(),wn?.dispose())});requestAnimationFrame(dm);})();
/*! For license information please see game.js.LEGAL.txt */
