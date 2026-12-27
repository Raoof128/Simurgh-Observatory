(()=>{var as=(n,e,t,i=0,s=-.17,r=1)=>({name:n,x:e,z:t,yaw:i,pitch:s,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*r}),wn={gate:as("Gate overlook",-4,-4.22),rail:as("Window rail",0,-6.1,0,.06),archive:as("Receiver archive",4,-4.22),recorder:as("Flight recorder",-5.75,-1,Math.PI/2),main:as("Main console",0,1.45,0,-.09,1.5),orrery:as("Orrery",5.75,-1,-Math.PI/2),fuel:as("Fuel pumps",-6,5,Math.PI),plane:as("Aircraft",0,5.4,Math.PI,.08),rover:as("Service rover",4.6,4.85,Math.PI)};function Bd(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function na(n,e){return!e||wn[n].lab===(e==="rail")}var Od="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Ps={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},mu={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Y1=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Z1=`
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
  </svg>`;function or(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n.append(i),i}function $1(n,e,t,i,s){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":s.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Ps[n]?"Flight log":wn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function Hd(n,{player:e,yaw:t,target:i,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Z1;let u=l.querySelector("svg");o&&or(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let f=document.createElement("div");f.className="chart-index",Y1.forEach(([v,m,p],_)=>{let{name:y,fx:x,fz:b}=wn[v],M=document.createElement("button");M.type="button",M.dataset.jump=v,M.disabled=!na(v,o);let R=M.disabled?"sealed":v===i?"target":v===s?"here":"";M.className=(m<0?"port ":"starboard ")+R,M.style.top=(p+9)/24*100+"%";let S=document.createElement("span");S.textContent=String(_+1).padStart(2,"0"),S.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=$1(v,M.disabled,i,s,r),M.append(S,y,w),M.addEventListener("click",()=>a(v)),f.append(M);let E=or(u,"g",{class:"chart-pin "+R}),T=m*Math.max(2,8.85-Math.abs(p-b));or(E,"path",{class:"chart-leader",d:`M${x} ${b}H${T}L${m*8.85} ${p}H${m*10.4}`}),or(E,"circle",{cx:x,cy:b,r:.65}),or(E,"text",{x,y:b+.24,"text-anchor":"middle"}).textContent=_+1,M.disabled||(or(E,"circle",{cx:x,cy:b,r:1.18,fill:"transparent",stroke:"none"}),E.addEventListener("click",()=>M.click()),M.onfocus=M.onpointerenter=()=>E.classList.add("lit"),M.onblur=M.onpointerleave=()=>E.classList.remove("lit"))}),or(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let h=document.createElement("span");h.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(h,g),c.append(l,f,d),n.replaceChildren(c)}function kd(n,e,t,i){let s=(r,o,a)=>[r+"   /   "+wn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function gu(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":wn[n].name:""}var gp=0,sf=1,xp=2;var ka=1,vp=2,Ki=3,ps=0,gn=1,xn=2,xs=0,pr=1,za=2,rf=3,of=4,Ml=5,ks=100,yp=101,_p=102,bp=103,Mp=104,Ep=200,wp=201,El=202,Sp=203,$c=204,Jc=205,Tp=206,Ap=207,wl=208,Rp=209,Cp=210,Ip=211,Pp=212,Lp=213,Dp=214,Sl=0,Tl=1,Al=2,mr=3,Rl=4,Cl=5,Il=6,Pl=7,Ll=0,Fp=1,Up=2,vs=0,Np=1,Bp=2,Op=3,Hp=4,kp=5,Dl=6,zp=7;var af=300,Rr=301,Cr=302,Fl=303,Ul=304,Va=306,Bt=1e3,Hs=1001,Kc=1002,Jn=1003,Vp=1004;var Ga=1005;var St=1006,Nl=1007;var Dt=1008;var ui=1009,cf=1010,lf=1011,So=1012,Bl=1013,ys=1014,ci=1015,ji=1016,Ol=1017,Hl=1018,To=1020,hf=35902,uf=35899,ff=1021,df=1022,Kn=1023,mo=1026,Ao=1027,kl=1028,Wa=1029,Ws=1030,zl=1031;var Vl=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,$l=37496,Jl=37808,Kl=37809,jl=37810,Ql=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,ch=37820,lh=37821,hh=36492,uh=36494,fh=36495,dh=36283,ph=36284,mh=36285,gh=36286;var ga=2300,jc=2301,Zc=2302,Xu=2400,qu=2401,Yu=2402;var Gp=3200,pf=3201;var xh=0,Wp=1,_s="",Lt="srgb",gr="srgb-linear",xa="linear",_t="srgb";var dr=7680;var Zu=519,Xp=512,qp=513,Yp=514,mf=515,Zp=516,$p=517,Jp=518,Kp=519,$u=35044,gf=35048;var xf="300 es",_i=2e3,va=2001;var ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,fa=Math.PI/180,go=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function vf(n,e){return(n%e+e)%e}function J1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function K1(n,e,t){return n!==e?(t-n)/(e-n):0}function da(n,e,t){return(1-t)*n+t*e}function j1(n,e,t,i){return da(n,e,1-Math.exp(-t*i))}function Q1(n,e=1){return e-Math.abs(vf(n,e*2)-e)}function eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ng(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ig(n,e){return n+Math.random()*(e-n)}function sg(n){return n*(.5-Math.random())}function rg(n){n!==void 0&&(zd=n);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function og(n){return n*fa}function ag(n){return n*go}function cg(n){return(n&n-1)===0&&n!==0}function lg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ug(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),f=r((e-i)/2),d=o((e-i)/2),h=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var st={DEG2RAD:fa,RAD2DEG:go,generateUUID:Ir,clamp:ft,euclideanModulo:vf,mapLinear:J1,inverseLerp:K1,lerp:da,damp:j1,pingpong:Q1,smoothstep:eg,smootherstep:tg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:rg,degToRad:og,radToDeg:ag,isPowerOfTwo:cg,ceilPowerOfTwo:lg,floorPowerOfTwo:hg,setQuaternionFromProperEuler:ug,normalize:Nn,denormalize:fo},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],d=r[o+0],h=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==d||l!==h||u!==g){let m=1-a,p=c*d+l*h+u*g+f*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,p*_);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let x=a*_;if(c=c*m+d*x,l=l*m+h*x,u=u*m+g*x,f=f*m+v*x,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*h-l*d,e[t+1]=c*g+u*d+l*f-a*h,e[t+2]=l*g+u*h+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new z,Vd=new tn,ct=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],v=s[0],m=s[3],p=s[6],_=s[1],y=s[4],x=s[7],b=s[2],M=s[5],R=s[8];return r[0]=o*v+a*_+c*b,r[3]=o*m+a*y+c*M,r[6]=o*p+a*x+c*R,r[1]=l*v+u*_+f*b,r[4]=l*m+u*y+f*M,r[7]=l*p+u*x+f*R,r[2]=d*v+h*_+g*b,r[5]=d*m+h*y+g*M,r[8]=d*p+h*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,h=l*r-o*c,g=t*f+i*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vu=new ct;function yf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jp(){let n=ya("canvas");return n.style.display="block",n}var Gd={};function xo(n){n in Gd||(Gd[n]=!0,console.warn(n))}function Qp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Wd=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let n={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=po(s.r),s.g=po(s.g),s.b=po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gr]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var mt=fg();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qr,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qr===void 0&&(Qr=ya("canvas")),Qr.width=e.width,Qr.height=e.height;let s=Qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ds(t[i]/255)*255):t[i]=ds(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dg=0,vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yu(s[o].image)):r.push(yu(s[o]))}else r=yu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pg=0,_u=new z,Bn=class n extends ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hs,s=Hs,r=St,o=Dt,a=Kn,c=ui,l=n.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ir(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bt:e.x=e.x-Math.floor(e.x);break;case Hs:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bt:e.y=e.y-Math.floor(e.y);break;case Hs:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=af;Bn.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(h+1)/2,b=(p+1)/2,M=(u+d)/4,R=(f+v)/4,S=(g+m)/4;return y>x&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=R/i):x>b?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=R/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(d-u)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Bn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends el{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_a=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ma=class extends nn{constructor(e=1,t=1,i=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new ba(null,e,t,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Zn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wc.copy(i.boundingBox)),wc.applyMatrix4(e.matrixWorld),this.union(wc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Sc.subVectors(this.max,ia),eo.subVectors(e.a,ia),to.subVectors(e.b,ia),no.subVectors(e.c,ia),Ls.subVectors(to,eo),Ds.subVectors(no,to),ar.subVectors(eo,no);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-ar.z,ar.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,ar.z,0,-ar.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-ar.y,ar.x,0];return!bu(t,eo,to,no,Sc)||(t=[1,0,0,0,1,0,0,0,1],!bu(t,eo,to,no,Sc))?!1:(Tc.crossVectors(Ls,Ds),t=[Tc.x,Tc.y,Tc.z],bu(t,eo,to,no,Sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new z,new z,new z,new z,new z,new z,new z,new z],Li=new z,wc=new Zn,eo=new z,to=new z,no=new z,Ls=new z,Ds=new z,ar=new z,ia=new z,Sc=new z,Tc=new z,cr=new z;function bu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cr.fromArray(n,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=e.dot(cr),l=t.dot(cr),u=i.dot(cr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var mg=new Zn,sa=new z,Mu=new z,$n=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(sa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Mu)),this.expandByPoint(sa.copy(e.center).sub(Mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ls=new z,Eu=new z,Ac=new z,Fs=new z,wu=new z,Rc=new z,Su=new z,tl=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Eu.copy(e).add(t).multiplyScalar(.5),Ac.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(Eu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ac),a=Fs.dot(this.direction),c=-Fs.dot(Ac),l=Fs.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eu).addScaledVector(Ac,d),h}intersectSphere(e,t){ls.subVectors(e.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,i,s,r){wu.subVectors(t,e),Rc.subVectors(i,e),Su.crossVectors(wu,Rc);let o=this.direction.dot(Su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fs.subVectors(this.origin,e);let c=a*this.direction.dot(Rc.crossVectors(Fs,Rc));if(c<0)return null;let l=a*this.direction.dot(wu.cross(Fs));if(l<0||c+l>o)return null;let u=-a*Fs.dot(Su);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(e,t,i,s,r,o,a,c,l,u,f,d,h,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,f,d,h,g,v,m)}set(e,t,i,s,r,o,a,c,l,u,f,d,h,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/io.setFromMatrixColumn(e,0).length(),r=1/io.setFromMatrixColumn(e,1).length(),o=1/io.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,h=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,g=l*u,v=l*f;t[0]=d+v*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,g=l*u,v=l*f;t[0]=d-v*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,h=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*l-h,t[8]=d*l+v,t[1]=c*f,t[5]=v*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,h=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*f+g,t[10]=d-v*f}else if(e.order==="XZY"){let d=o*c,h=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+v,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,xg)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Us.crossVectors(i,oi),Us.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Us.crossVectors(i,oi)),Us.normalize(),Cc.crossVectors(oi,Us),s[0]=Us.x,s[4]=Cc.x,s[8]=oi.x,s[1]=Us.y,s[5]=Cc.y,s[9]=oi.y,s[2]=Us.z,s[6]=Cc.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],y=i[7],x=i[11],b=i[15],M=s[0],R=s[4],S=s[8],w=s[12],E=s[1],T=s[5],A=s[9],C=s[13],P=s[2],D=s[6],B=s[10],V=s[14],L=s[3],k=s[7],U=s[11],O=s[15];return r[0]=o*M+a*E+c*P+l*L,r[4]=o*R+a*T+c*D+l*k,r[8]=o*S+a*A+c*B+l*U,r[12]=o*w+a*C+c*V+l*O,r[1]=u*M+f*E+d*P+h*L,r[5]=u*R+f*T+d*D+h*k,r[9]=u*S+f*A+d*B+h*U,r[13]=u*w+f*C+d*V+h*O,r[2]=g*M+v*E+m*P+p*L,r[6]=g*R+v*T+m*D+p*k,r[10]=g*S+v*A+m*B+p*U,r[14]=g*w+v*C+m*V+p*O,r[3]=_*M+y*E+x*P+b*L,r[7]=_*R+y*T+x*D+b*k,r[11]=_*S+y*A+x*B+b*U,r[15]=_*w+y*C+x*V+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*h-i*c*h)+v*(+t*c*h-t*l*d+r*o*d-s*o*h+s*l*u-r*c*u)+m*(+t*l*f-t*a*h-r*o*f+i*o*h+r*a*u-i*l*u)+p*(-s*a*u-t*c*f+t*a*d+s*o*f-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=f*m*l-v*d*l+v*c*h-a*m*h-f*c*p+a*d*p,y=g*d*l-u*m*l-g*c*h+o*m*h+u*c*p-o*d*p,x=u*v*l-g*f*l+g*a*h-o*v*h-u*a*p+o*f*p,b=g*f*c-u*v*c-g*a*d+o*v*d+u*a*m-o*f*m,M=t*_+i*y+s*x+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=_*R,e[1]=(v*d*r-f*m*r-v*s*h+i*m*h+f*s*p-i*d*p)*R,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*R,e[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*h-i*c*h)*R,e[4]=y*R,e[5]=(u*m*r-g*d*r+g*s*h-t*m*h-u*s*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*h+t*c*h)*R,e[8]=x*R,e[9]=(g*f*r-u*v*r-g*i*h+t*v*h+u*i*p-t*f*p)*R,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*p+t*a*p)*R,e[11]=(u*a*r-o*f*r-u*i*l+t*f*l+o*i*h-t*a*h)*R,e[12]=b*R,e[13]=(u*v*s-g*f*s+g*i*d-t*v*d-u*i*m+t*f*m)*R,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*m-t*a*m)*R,e[15]=(o*f*s-u*a*s+u*i*c-t*f*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,h=r*u,g=r*f,v=o*u,m=o*f,p=a*f,_=c*l,y=c*u,x=c*f,b=i.x,M=i.y,R=i.z;return s[0]=(1-(v+p))*b,s[1]=(h+x)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(h-x)*M,s[5]=(1-(d+p))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(g+y)*R,s[9]=(m-_)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=io.set(s[0],s[1],s[2]).length(),o=io.set(s[4],s[5],s[6]).length(),a=io.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Di.copy(this);let l=1/r,u=1/o,f=1/a;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,t.setFromRotationMatrix(Di),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=_i,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===va)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=_i,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===_i)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===va)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},io=new z,Di=new ze,gg=new z(0,0,0),xg=new z(1,1,1),Us=new z,Cc=new z,oi=new z,qd=new ze,Yd=new tn,hn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vg=0,Zd=new z,so=new tn,hs=new ze,Ic=new z,ra=new z,yg=new z,_g=new tn,$d=new z(1,0,0),Jd=new z(0,1,0),Kd=new z(0,0,1),jd={type:"added"},bg={type:"removed"},ro={type:"childadded",child:null},Tu={type:"childremoved",child:null},un=class n extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new hn,i=new tn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new ct}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis(Kd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis(Kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ic.copy(e):Ic.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(ra,Ic,this.up):hs.lookAt(Ic,ra,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),so.setFromRotationMatrix(hs),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),ro.child=e,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),Tu.child=e,this.dispatchEvent(Tu),Tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new z(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new z,us=new z,Au=new z,fs=new z,oo=new z,ao=new z,Qd=new z,Ru=new z,Cu=new z,Iu=new z,Pu=new ut,Lu=new ut,Du=new ut,Os=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fi.subVectors(s,t),us.subVectors(i,t),Au.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(us),c=Fi.dot(Au),l=us.dot(us),u=us.dot(Au),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Pu.setScalar(0),Lu.setScalar(0),Du.setScalar(0),Pu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,i),Du.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(Du,r.z),o}static isFrontFacing(e,t,i,s){return Fi.subVectors(i,t),us.subVectors(e,t),Fi.cross(us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Fi.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;oo.subVectors(s,i),ao.subVectors(r,i),Ru.subVectors(e,i);let c=oo.dot(Ru),l=ao.dot(Ru);if(c<=0&&l<=0)return t.copy(i);Cu.subVectors(e,s);let u=oo.dot(Cu),f=ao.dot(Cu);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(oo,o);Iu.subVectors(e,r);let h=oo.dot(Iu),g=ao.dot(Iu);if(g>=0&&h<=g)return t.copy(r);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ao,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Qd.subVectors(r,s),a=(f-u)/(f-u+(h-g)),t.copy(s).addScaledVector(Qd,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(oo,o).addScaledVector(ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function Fu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=vf(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Fu(o,r,e+1/3),this.g=Fu(o,r,e),this.b=Fu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=e0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return mt.workingToColorSpace(Tn.copy(this),e),Math.round(ft(Tn.r*255,0,255))*65536+Math.round(ft(Tn.g*255,0,255))*256+Math.round(ft(Tn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Lt){mt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Pc);let i=da(Ns.h,Pc.h,t),s=da(Ns.s,Pc.s,t),r=da(Ns.l,Pc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Fe;Fe.NAMES=e0;var Mg=0,gs=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=pr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Jc,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$c&&(i.blendSrc=this.blendSrc),this.blendDst!==Jc&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jt=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new z,Lc=new _e,Eg=0,tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$u,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lc.fromBufferAttribute(this,t),Lc.applyMatrix3(e),this.setXY(t,Lc.x,Lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),s=Nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Nn(t,this.array),i=Nn(i,this.array),s=Nn(s,this.array),r=Nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$u&&(e.usage=this.usage),e}};var wa=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sa=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},wg=0,vi=new ze,Uu=new un,co=new z,ai=new Zn,oa=new Zn,ln=new z,Qe=class n extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?Sa:wa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,i){return vi.makeTranslation(e,t,i),this.applyMatrix4(vi),this}scale(e,t,i){return vi.makeScale(e,t,i),this.applyMatrix4(vi),this}lookAt(e){return Uu.lookAt(e),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(ai.min,oa.min),ai.expandByPoint(ln),ln.addVectors(ai.max,oa.max),ai.expandByPoint(ln)):(ai.expandByPoint(oa.min),ai.expandByPoint(oa.max))}ai.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ln.fromBufferAttribute(a,l),c&&(co.fromBufferAttribute(e,l),ln.add(co)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new z,c[S]=new z;let l=new z,u=new z,f=new z,d=new _e,h=new _e,g=new _e,v=new z,m=new z;function p(S,w,E){l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,E),d.fromBufferAttribute(r,S),h.fromBufferAttribute(r,w),g.fromBufferAttribute(r,E),u.sub(l),f.sub(l),h.sub(d),g.sub(d);let T=1/(h.x*g.y-g.x*h.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(T),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(T),a[S].add(v),a[w].add(v),a[E].add(v),c[S].add(m),c[w].add(m),c[E].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,w=_.length;S<w;++S){let E=_[S],T=E.start,A=E.count;for(let C=T,P=T+A;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new z,x=new z,b=new z,M=new z;function R(S){b.fromBufferAttribute(s,S),M.copy(b);let w=a[S];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(M,w);let T=x.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,T)}for(let S=0,w=_.length;S<w;++S){let E=_[S],T=E.start,A=E.count;for(let C=T,P=T+A;C<P;C+=3)R(e.getX(C+0)),R(e.getX(C+1)),R(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new tt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ep=new ze,lr=new tl,Dc=new $n,tp=new z,Fc=new z,Uc=new z,Nc=new z,Nu=new z,Bc=new z,np=new z,Oc=new z,Ve=class extends un{constructor(e=new Qe,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Nu.fromBufferAttribute(f,e),o?Bc.addScaledVector(Nu,u):Bc.addScaledVector(Nu.sub(t),u))}t.add(Bc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(Dc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Dc,tp)===null||lr.origin.distanceToSquared(tp)>(e.far-e.near)**2))&&(ep.copy(r).invert(),lr.copy(e.ray).applyMatrix4(ep),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,b=y;x<b;x+=3){let M=a.getX(x),R=a.getX(x+1),S=a.getX(x+2);s=Hc(this,p,e,i,l,u,f,M,R,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Hc(this,o,e,i,l,u,f,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,b=y;x<b;x+=3){let M=x,R=x+1,S=x+2;s=Hc(this,p,e,i,l,u,f,M,R,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let _=m,y=m+1,x=m+2;s=Hc(this,o,e,i,l,u,f,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sg(n,e,t,i,s,r,o,a){let c;if(e.side===gn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ps,a),c===null)return null;Oc.copy(a),Oc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Oc);return l<t.near||l>t.far?null:{distance:l,point:Oc.clone(),object:n}}function Hc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Fc),n.getVertexPosition(c,Uc),n.getVertexPosition(l,Nc);let u=Sg(n,e,t,i,Fc,Uc,Nc,np);if(u){let f=new z;Os.getBarycoord(np,Fc,Uc,Nc,f),s&&(u.uv=Os.getInterpolatedAttribute(s,a,c,l,f,new _e)),r&&(u.uv1=Os.getInterpolatedAttribute(r,a,c,l,f,new _e)),o&&(u.normal=Os.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};Os.getNormal(Fc,Uc,Nc,d.normal),u.face=d,u.barycoord=f}return u}var at=class n extends Qe{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(f,2));function g(v,m,p,_,y,x,b,M,R,S,w){let E=x/R,T=b/S,A=x/2,C=b/2,P=M/2,D=R+1,B=S+1,V=0,L=0,k=new z;for(let U=0;U<B;U++){let O=U*T-C;for(let q=0;q<D;q++){let Z=q*E-A;k[v]=Z*_,k[m]=O*y,k[p]=P,l.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[p]=M>0?1:-1,u.push(k.x,k.y,k.z),f.push(q/R),f.push(1-U/S),V+=1}}for(let U=0;U<S;U++)for(let O=0;O<R;O++){let q=d+O+D*U,Z=d+O+D*(U+1),fe=d+(O+1)+D*(U+1),de=d+(O+1)+D*U;c.push(q,Z,de),c.push(Z,fe,de),L+=6}a.addGroup(h,L,w),h+=L,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=Pr(n[t]);for(let s in i)e[s]=i[s]}return e}function Tg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _f(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var vh={clone:Pr,merge:Cn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bs=new z,ip=new _e,sp=new _e,qt=class extends xr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,ip,sp),t.subVectors(sp,ip)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lo=-90,ho=1,nl=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(lo,ho,e,t);s.layers=this.layers,this.add(s);let r=new qt(lo,ho,e,t);r.layers=this.layers,this.add(r);let o=new qt(lo,ho,e,t);o.layers=this.layers,this.add(o);let a=new qt(lo,ho,e,t);a.layers=this.layers,this.add(a);let c=new qt(lo,ho,e,t);c.layers=this.layers,this.add(c);let l=new qt(lo,ho,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ta=class extends Bn{constructor(e=[],t=Rr,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:xs});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=St),new nl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},pt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ui=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Yt=class extends Bn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Jn,u=Jn,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _o=class extends tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new ze,rp=new ze,kc=[],op=new Zn,Ig=new ze,aa=new Ve,ca=new $n,vr=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,uo),op.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,uo),ca.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,uo),rp.multiplyMatrices(i,uo),aa.matrixWorld=rp,aa.raycast(e,kc);for(let o=0,a=kc.length;o<a;o++){let c=kc[o];c.instanceId=r,c.object=this,t.push(c)}kc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yt(new Float32Array(s*this.count),s,this.count,kl,ci));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bu=new z,Pg=new z,Lg=new ct,yi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bu.subVectors(i,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Bu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(Bu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new $n,Dg=new _e(.5,.5),zc=new z,zs=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],h=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],y=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-o,h-u,p-g,b-_).normalize(),s[1].setComponents(l+o,h+u,p+g,b+_).normalize(),s[2].setComponents(l+a,h+f,p+v,b+y).normalize(),s[3].setComponents(l-a,h-f,p-v,b-y).normalize(),i)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,h-d,p-m,b-x).normalize();else if(s[4].setComponents(l-c,h-d,p-m,b-x).normalize(),t===_i)s[5].setComponents(l+c,h+d,p+m,b+x).normalize();else if(t===va)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=Dg.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zc.x=s.normal.x>0?e.max.x:e.min.x,zc.y=s.normal.y>0?e.max.y:e.min.y,zc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zi=new ze,$i=new zs,sl=class n{constructor(){this.coordinateSystem=_i}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),$i.setFromProjectionMatrix(Zi,s.coordinateSystem,s.reversedDepth),$i.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),$i.setFromProjectionMatrix(Zi,s.coordinateSystem,s.reversedDepth),$i.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),$i.setFromProjectionMatrix(Zi,s.coordinateSystem,s.reversedDepth),$i.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),$i.setFromProjectionMatrix(Zi,s.coordinateSystem,s.reversedDepth),$i.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let s=t.cameras[i];if(Zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),$i.setFromProjectionMatrix(Zi,s.coordinateSystem,s.reversedDepth),$i.containsPoint(e))return!0}return!1}clone(){return new n}};function Ou(n,e){return n-e}function Fg(n,e){return n.z-e.z}function Ug(n,e){return e.z-n.z}var Ju=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=s}reset(){this.list.length=0,this.index=0}},Yn=new ze,Ng=new Fe(1,1,1),ap=new zs,Bg=new sl,Vc=new Zn,ur=new $n,la=new z,cp=new z,Og=new z,Hu=new Ju,An=new Ve,Gc=[];function Hg(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let s=n.count;for(let r=0;r<s;r++)for(let o=0;o<i;o++)e.setComponent(r+t,o,n.getComponent(r,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function fr(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var Aa=class extends Ve{constructor(e,t,i=t*2,s){super(new Qe,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Yt(t,e,e,Kn,ci);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Yt(t,e,e,Wa,ys);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Yt(t,e,e,Kn,ci);i.colorSpace=mt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(i*c),f=new tt(u,c,l);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new tt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Yn),this.getBoundingBoxAt(r,Vc).applyMatrix4(Yn),e.union(Vc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Yn),this.getBoundingSphereAt(r,ur).applyMatrix4(Yn),e.union(ur)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ou),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Yn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Ng.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?o.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ou),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(s&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let f=t.getAttribute(u),d=i.getAttribute(u);Hg(f,d,c);let h=f.itemSize;for(let g=f.count,v=l;g<v;g++){let m=c+g;for(let p=0;p<h;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*h,l*h)}if(s){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(u+d,c+o.getX(d));for(let d=o.count,h=f;d<h;d++)r.setX(u+d,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,s=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=s[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:d}=l,h=r.index,g=h.array,v=e-f;for(let m=u;m<u+d;m++)g[m]=g[m]+v;h.array.copyWithin(t,u,u+d),h.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=l,d=r.attributes;for(let h in d){let g=d[h],{array:v,itemSize:m}=g;v.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new Zn,o=i.index,a=i.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(la.fromBufferAttribute(a,u))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new $n;this.getBoundingBoxAt(e,Vc),Vc.getCenter(r.center);let o=i.index,a=i.attributes.position,c=0;for(let l=s.start,u=s.start+s.count;l<u;l++){let f=l;o&&(f=o.getX(f)),la.fromBufferAttribute(a,f),c=Math.max(c,r.center.distanceToSquared(la))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Ou);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);fr(this._multiDrawCounts,s),fr(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),fr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),fr(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),fr(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Qe,this._initializeGeometry(r));let o=this.geometry;r.index&&fr(r.index.array,o.index.array);for(let a in r.attributes)fr(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;An.material=this.material,An.geometry.index=o.index,An.geometry.attributes=o.attributes,An.geometry.boundingBox===null&&(An.geometry.boundingBox=new Zn),An.geometry.boundingSphere===null&&(An.geometry.boundingSphere=new $n);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,u=s[l];An.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,An.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,An.geometry.boundingBox),this.getBoundingSphereAt(l,An.geometry.boundingSphere),An.raycast(e,Gc);for(let f=0,d=Gc.length;f<d;f++){let h=Gc[f];h.object=this,h.batchId=a,t.push(h)}Gc.length=0}An.material=null,An.geometry.index=null,An.geometry.attributes={},An.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,v=i.isArrayCamera?Bg:ap;d&&!i.isArrayCamera&&(Yn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),ap.setFromProjectionMatrix(Yn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Yn.copy(this.matrixWorld).invert(),la.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Yn),cp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Yn);for(let y=0,x=c.length;y<x;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,Yn),this.getBoundingSphereAt(b,ur).applyMatrix4(Yn);let M=!1;if(d&&(M=!v.intersectsSphere(ur,i)),!M){let R=f[b],S=Og.subVectors(ur.center,la).dot(cp);Hu.push(R.start,R.count,S,y)}}let p=Hu.list,_=this.customSort;_===null?p.sort(r.transparent?Ug:Fg):_.call(this,p,i);for(let y=0,x=p.length;y<x;y++){let b=p[y];l[m]=b.start*a,u[m]=b.count,g[m]=b.index,m++}Hu.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,x=!1;if(d&&(this.getMatrixAt(p,Yn),this.getBoundingSphereAt(y,ur).applyMatrix4(Yn),x=!v.intersectsSphere(ur,i)),!x){let b=f[y];l[m]=b.start*a,u[m]=b.count,g[m]=p,m++}}h.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,s,r,o){this.onBeforeRender(e,null,s,r,o)}};var li=class extends Bn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ra=class extends Bn{constructor(e,t,i=ys,s,r,o,a=Jn,c=Jn,l,u=mo,f=1){if(u!==mo&&u!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yr=class n extends Qe{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=i*2+r,v=s+1,m=new z,p=new z;for(let _=0;_<=g;_++){let y=0,x=0,b=0,M=0;if(_<=i){let w=_/i,E=w*Math.PI/2;x=-u-e*Math.cos(E),b=e*Math.sin(E),M=-e*Math.cos(E),y=w*f}else if(_<=i+r){let w=(_-i)/r;x=-u+w*t,b=e,M=0,y=f+w*d}else{let w=(_-i-r)/i,E=w*Math.PI/2;x=u+e*Math.sin(E),b=e*Math.cos(E),M=e*Math.sin(E),y=f+d+w*f}let R=Math.max(0,Math.min(1,y/h)),S=0;_===0?S=.5/s:_===g&&(S=-.5/s);for(let w=0;w<=s;w++){let E=w/s,T=E*Math.PI*2,A=Math.sin(T),C=Math.cos(T);p.x=-b*C,p.y=x,p.z=b*A,a.push(p.x,p.y,p.z),m.set(-b*C,M,b*A),m.normalize(),c.push(m.x,m.y,m.z),l.push(E+S,R)}if(_>0){let w=(_-1)*v;for(let E=0;E<s;E++){let T=w+E,A=w+E+1,C=_*v+E,P=_*v+E+1;o.push(T,A,C),o.push(A,P,C)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ni=class n extends Qe{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,u=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=i+f/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mt=class n extends Qe{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],g=0,v=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(h,2));function _(){let x=new z,b=new z,M=0,R=(t-e)/i;for(let S=0;S<=r;S++){let w=[],E=S/r,T=E*(t-e)+e;for(let A=0;A<=s;A++){let C=A/s,P=C*c+a,D=Math.sin(P),B=Math.cos(P);b.x=T*D,b.y=-E*i+m,b.z=T*B,f.push(b.x,b.y,b.z),x.set(D,R,B).normalize(),d.push(x.x,x.y,x.z),h.push(C,1-E),w.push(g++)}v.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){let E=v[w][S],T=v[w+1][S],A=v[w+1][S+1],C=v[w][S+1];(e>0||w!==0)&&(u.push(E,T,C),M+=3),(t>0||w!==r-1)&&(u.push(T,A,C),M+=3)}l.addGroup(p,M,0),p+=M}function y(x){let b=g,M=new _e,R=new z,S=0,w=x===!0?e:t,E=x===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,m*E,0),d.push(0,E,0),h.push(.5,.5),g++;let T=g;for(let A=0;A<=s;A++){let P=A/s*c+a,D=Math.cos(P),B=Math.sin(P);R.x=w*B,R.y=m*E,R.z=w*D,f.push(R.x,R.y,R.z),d.push(0,E,0),M.x=D*.5+.5,M.y=B*.5*E+.5,h.push(M.x,M.y),g++}for(let A=0;A<s;A++){let C=b+A,P=T+A;x===!0?u.push(P,P+1,C):u.push(P+1,P,C),S+=3}l.addGroup(p,S,x===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rl=class n extends Qe{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new z,x=new z,b=new z;for(let M=0;M<t.length;M+=3)h(t[M+0],y),h(t[M+1],x),h(t[M+2],b),c(y,x,b,_)}function c(_,y,x,b){let M=b+1,R=[];for(let S=0;S<=M;S++){R[S]=[];let w=_.clone().lerp(x,S/M),E=y.clone().lerp(x,S/M),T=M-S;for(let A=0;A<=T;A++)A===0&&S===M?R[S][A]=w:R[S][A]=w.clone().lerp(E,A/T)}for(let S=0;S<M;S++)for(let w=0;w<2*(M-S)-1;w++){let E=Math.floor(w/2);w%2===0?(d(R[S][E+1]),d(R[S+1][E]),d(R[S][E])):(d(R[S][E+1]),d(R[S+1][E+1]),d(R[S+1][E]))}}function l(_){let y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let _=new z;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(x,1-b)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],b=o[_+4],M=Math.max(y,x,b),R=Math.min(y,x,b);M>.9&&R<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function h(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let _=new z,y=new z,x=new z,b=new z,M=new _e,R=new _e,S=new _e;for(let w=0,E=0;w<r.length;w+=9,E+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),M.set(o[E+0],o[E+1]),R.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),b.copy(_).add(y).add(x).divideScalar(3);let T=m(b);v(M,E+0,_,T),v(R,E+2,y,T),v(S,E+4,x,T)}}function v(_,y,x,b){b<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new _e:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new ze;for(let h=0;h<=e;h++){let g=h/e;s[h]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(ft(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bo=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mo=class extends bo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Wc=new z,ku=new bf,zu=new bf,Vu=new bf,jn=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Wc.subVectors(s[0],s[1]).add(s[0]),l=Wc);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ku.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,v,m),zu.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,v,m),Vu.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),zu.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Vu.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(ku.calc(c),zu.calc(c),Vu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function kg(n,e){let t=1-n;return t*t*e}function zg(n,e){return 2*(1-n)*n*e}function Vg(n,e){return n*n*e}function pa(n,e,t,i){return kg(n,e)+zg(n,t)+Vg(n,i)}function Gg(n,e){let t=1-n;return t*t*t*e}function Wg(n,e){let t=1-n;return 3*t*t*n*e}function Xg(n,e){return 3*(1-n)*n*n*e}function qg(n,e){return n*n*n*e}function ma(n,e,t,i,s){return Gg(n,e)+Wg(n,t)+Xg(n,i)+qg(n,s)}var Ia=class extends On{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends On{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y),ma(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends On{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends On{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends On{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends On{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y),pa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(lp(a,c.x,l.x,u.x,f.x),lp(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:jn,CubicBezierCurve:Ia,CubicBezierCurve3:ol,EllipseCurve:bo,LineCurve:Pa,LineCurve3:al,QuadraticBezierCurve:La,QuadraticBezierCurve3:Da,SplineCurve:_r}),ll=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new cl[s.type]().fromJSON(s))}return this}},Rn=class extends ll{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pa(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new La(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ia(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _r(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new bo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xt=class extends Rn{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Rn().fromJSON(s))}return this}};function Yg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=t0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=jg(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<s;d+=t){let h=n[d],g=n[d+1];h<a&&(a=h),g<c&&(c=g),h>u&&(u=h),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Fa(r,o,t,a,c,l,0),o}function t0(n,e,t,i,s){let r;if(s===l2(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=hp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=hp(o/i|0,n[o],n[o+1],r);return r&&Eo(r,r.next)&&(Na(r),r=r.next),r}function br(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Eo(t,t.next)||zt(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&i2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?$g(n,i,s,r):Zg(n)){e.push(c.i,n.i,l.i),Na(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Jg(br(n),e),Fa(n,e,t,i,s,r,2)):o===2&&Kg(n,e,t,i,s,r):Fa(br(n),e,t,i,s,r,1);break}}}function Zg(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),h=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&ua(s,a,r,c,o,l,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $g(n,e,t,i){let s=n.prev,r=n,o=n.next;if(zt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,h=Math.min(a,c,l),g=Math.min(u,f,d),v=Math.max(a,c,l),m=Math.max(u,f,d),p=Ku(h,g,e,t,i),_=Ku(v,m,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ua(a,u,c,f,l,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ua(a,u,c,f,l,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ua(a,u,c,f,l,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ua(a,u,c,f,l,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Jg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Eo(i,s)&&i0(i,t,t.next,s)&&Ua(i,s)&&Ua(s,i)&&(e.push(i.i,t.i,s.i),Na(t),Na(t.next),t=n=s),t=t.next}while(t!==n);return br(t)}function Kg(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o2(o,a)){let c=s0(o,a);o=br(o,o.next),c=br(c,c.next),Fa(o,e,t,i,s,r,0),Fa(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function jg(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=t0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(r2(l))}s.sort(Qg);for(let r=0;r<s.length;r++)t=e2(s[r],t);return t}function Qg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function e2(n,e){let t=t2(n,e);if(!t)return e;let i=s0(t,n);return br(i,i.next),br(t,t.next)}function t2(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Eo(n,t))return t;do{if(Eo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&n0(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Ua(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&n2(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function n2(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function i2(n,e,t,i){let s=n;do s.z===0&&(s.z=Ku(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,s2(s)}function s2(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Ku(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function r2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function n0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ua(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&n0(n,e,t,i,s,r,o,a)}function o2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!a2(n,e)&&(Ua(n,e)&&Ua(e,n)&&c2(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||Eo(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Eo(n,e){return n.x===e.x&&n.y===e.y}function i0(n,e,t,i){let s=qc(zt(n,e,t)),r=qc(zt(n,e,i)),o=qc(zt(t,i,n)),a=qc(zt(t,i,e));return!!(s!==r&&o!==a||s===0&&Xc(n,t,e)||r===0&&Xc(n,i,e)||o===0&&Xc(t,n,i)||a===0&&Xc(t,e,i))}function Xc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qc(n){return n>0?1:n<0?-1:0}function a2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&i0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ua(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function c2(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function s0(n,e){let t=ju(n.i,n.x,n.y),i=ju(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function hp(n,e,t,i){let s=ju(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ju(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l2(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Qu=class{static triangulate(e,t,i=2){return Yg(e,t,i)}},bi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];up(e),fp(i,e);let o=e.length;t.forEach(up);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,fp(i,t[c]);let a=Qu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function up(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function fp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var mn=class n extends Qe{constructor(e=new xt([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:h2,y,x=!1,b,M,R,S;p&&(y=p.getSpacedPoints(u),x=!0,d=!1,b=p.computeFrenetFrames(u,!1),M=new z,R=new z,S=new z),d||(m=0,h=0,g=0,v=0);let w=a.extractPoints(l),E=w.shape,T=w.holes;if(!bi.isClockWise(E)){E=E.reverse();for(let W=0,J=T.length;W<J;W++){let ne=T[W];bi.isClockWise(ne)&&(T[W]=ne.reverse())}}function C(W){let ne=10000000000000001e-36,$=W[0];for(let se=1;se<=W.length;se++){let re=se%W.length,ae=W[re],ye=ae.x-$.x,Ee=ae.y-$.y,F=ye*ye+Ee*Ee,I=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs($.x),Math.abs($.y)),G=ne*I*I;if(F<=G){W.splice(re,1),se--;continue}$=ae}}C(E),T.forEach(C);let P=T.length,D=E;for(let W=0;W<P;W++){let J=T[W];E=E.concat(J)}function B(W,J,ne){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(J,ne)}let V=E.length;function L(W,J,ne){let $,se,re,ae=W.x-J.x,ye=W.y-J.y,Ee=ne.x-W.x,F=ne.y-W.y,I=ae*ae+ye*ye,G=ae*F-ye*Ee;if(Math.abs(G)>Number.EPSILON){let Q=Math.sqrt(I),le=Math.sqrt(Ee*Ee+F*F),X=J.x-ye/Q,pe=J.y+ae/Q,he=ne.x-F/le,ie=ne.y+Ee/le,te=((he-X)*F-(ie-pe)*Ee)/(ae*F-ye*Ee);$=X+ae*te-W.x,se=pe+ye*te-W.y;let ee=$*$+se*se;if(ee<=2)return new _e($,se);re=Math.sqrt(ee/2)}else{let Q=!1;ae>Number.EPSILON?Ee>Number.EPSILON&&(Q=!0):ae<-Number.EPSILON?Ee<-Number.EPSILON&&(Q=!0):Math.sign(ye)===Math.sign(F)&&(Q=!0),Q?($=-ye,se=ae,re=Math.sqrt(I)):($=ae,se=ye,re=Math.sqrt(I/2))}return new _e($/re,se/re)}let k=[];for(let W=0,J=D.length,ne=J-1,$=W+1;W<J;W++,ne++,$++)ne===J&&(ne=0),$===J&&($=0),k[W]=L(D[W],D[ne],D[$]);let U=[],O,q=k.concat();for(let W=0,J=P;W<J;W++){let ne=T[W];O=[];for(let $=0,se=ne.length,re=se-1,ae=$+1;$<se;$++,re++,ae++)re===se&&(re=0),ae===se&&(ae=0),O[$]=L(ne[$],ne[re],ne[ae]);U.push(O),q=q.concat(O)}let Z;if(m===0)Z=bi.triangulateShape(D,T);else{let W=[],J=[];for(let ne=0;ne<m;ne++){let $=ne/m,se=h*Math.cos($*Math.PI/2),re=g*Math.sin($*Math.PI/2)+v;for(let ae=0,ye=D.length;ae<ye;ae++){let Ee=B(D[ae],k[ae],re);Se(Ee.x,Ee.y,-se),$===0&&W.push(Ee)}for(let ae=0,ye=P;ae<ye;ae++){let Ee=T[ae];O=U[ae];let F=[];for(let I=0,G=Ee.length;I<G;I++){let Q=B(Ee[I],O[I],re);Se(Q.x,Q.y,-se),$===0&&F.push(Q)}$===0&&J.push(F)}}Z=bi.triangulateShape(W,J)}let fe=Z.length,de=g+v;for(let W=0;W<V;W++){let J=d?B(E[W],q[W],de):E[W];x?(R.copy(b.normals[0]).multiplyScalar(J.x),M.copy(b.binormals[0]).multiplyScalar(J.y),S.copy(y[0]).add(R).add(M),Se(S.x,S.y,S.z)):Se(J.x,J.y,0)}for(let W=1;W<=u;W++)for(let J=0;J<V;J++){let ne=d?B(E[J],q[J],de):E[J];x?(R.copy(b.normals[W]).multiplyScalar(ne.x),M.copy(b.binormals[W]).multiplyScalar(ne.y),S.copy(y[W]).add(R).add(M),Se(S.x,S.y,S.z)):Se(ne.x,ne.y,f/u*W)}for(let W=m-1;W>=0;W--){let J=W/m,ne=h*Math.cos(J*Math.PI/2),$=g*Math.sin(J*Math.PI/2)+v;for(let se=0,re=D.length;se<re;se++){let ae=B(D[se],k[se],$);Se(ae.x,ae.y,f+ne)}for(let se=0,re=T.length;se<re;se++){let ae=T[se];O=U[se];for(let ye=0,Ee=ae.length;ye<Ee;ye++){let F=B(ae[ye],O[ye],$);x?Se(F.x,F.y+y[u-1].y,y[u-1].x+ne):Se(F.x,F.y,f+ne)}}}K(),Y();function K(){let W=s.length/3;if(d){let J=0,ne=V*J;for(let $=0;$<fe;$++){let se=Z[$];Ae(se[2]+ne,se[1]+ne,se[0]+ne)}J=u+m*2,ne=V*J;for(let $=0;$<fe;$++){let se=Z[$];Ae(se[0]+ne,se[1]+ne,se[2]+ne)}}else{for(let J=0;J<fe;J++){let ne=Z[J];Ae(ne[2],ne[1],ne[0])}for(let J=0;J<fe;J++){let ne=Z[J];Ae(ne[0]+V*u,ne[1]+V*u,ne[2]+V*u)}}i.addGroup(W,s.length/3-W,0)}function Y(){let W=s.length/3,J=0;me(D,J),J+=D.length;for(let ne=0,$=T.length;ne<$;ne++){let se=T[ne];me(se,J),J+=se.length}i.addGroup(W,s.length/3-W,1)}function me(W,J){let ne=W.length;for(;--ne>=0;){let $=ne,se=ne-1;se<0&&(se=W.length-1);for(let re=0,ae=u+m*2;re<ae;re++){let ye=V*re,Ee=V*(re+1),F=J+$+ye,I=J+se+ye,G=J+se+Ee,Q=J+$+Ee;Ue(F,I,G,Q)}}}function Se(W,J,ne){c.push(W),c.push(J),c.push(ne)}function Ae(W,J,ne){Ke(W),Ke(J),Ke(ne);let $=s.length/3,se=_.generateTopUV(i,s,$-3,$-2,$-1);N(se[0]),N(se[1]),N(se[2])}function Ue(W,J,ne,$){Ke(W),Ke(J),Ke($),Ke(J),Ke(ne),Ke($);let se=s.length/3,re=_.generateSideWallUV(i,s,se-6,se-3,se-2,se-1);N(re[0]),N(re[1]),N(re[3]),N(re[1]),N(re[2]),N(re[3])}function Ke(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function N(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return u2(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cl[s.type]().fromJSON(s)),new n(i,e.options)}},h2={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new _e(r,o),new _e(a,c),new _e(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[s*3],h=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-f),new _e(d,1-g),new _e(v,1-p)]:[new _e(a,1-c),new _e(u,1-f),new _e(h,1-g),new _e(m,1-p)]}};function u2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bi=class n extends Qe{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new z,d=new _e,h=new z,g=new z,v=new z,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=t;_++){let y=i+_*u*s,x=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*x,f.y=e[M].y,f.z=e[M].x*b,o.push(f.x,f.y,f.z),d.x=_/t,d.y=M/(e.length-1),a.push(d.x,d.y);let R=c[3*M+0]*x,S=c[3*M+1],w=c[3*M+0]*b;l.push(R,S,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,b=x,M=x+e.length,R=x+e.length+1,S=x+1;r.push(b,M,S),r.push(R,S,M)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Mr=class n extends rl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},yt=class n extends Qe{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=e/a,d=t/c,h=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let _=p*d-o;for(let y=0;y<l;y++){let x=y*f-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,x=_+l*(p+1),b=_+1+l*(p+1),M=_+1+l*p;h.push(y,x,M),h.push(x,b,M)}this.setIndex(h),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Er=class n extends Qe{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,d=(t-e)/s,h=new z,g=new _e;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}f+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,x=_+i+1,b=_+i+2,M=_+1;a.push(y,x,M),a.push(x,b,M)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Oi=class n extends Qe{constructor(e=new xt([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(o,2));function l(u){let f=s.length/3,d=u.extractPoints(t),h=d.shape,g=d.holes;bi.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];bi.isClockWise(_)===!0&&(g[m]=_.reverse())}let v=bi.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];h=h.concat(_)}for(let m=0,p=h.length;m<p;m++){let _=h[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){let _=v[m],y=_[0]+f,x=_[1]+f,b=_[2]+f;i.push(y,x,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return f2(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function f2(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Jt=class n extends Qe{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new z,d=new z,h=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,x=0;p===0&&o===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;f.x=-e*Math.cos(s+M*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+M*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(M+x,1-y),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=u[p][_+1],x=u[p][_],b=u[p+1][_],M=u[p+1][_+1];(p!==0||o>0)&&h.push(y,x,M),(p!==i-1||c<Math.PI)&&h.push(x,b,M)}this.setIndex(h),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fn=class n extends Qe{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new z,f=new z,d=new z;for(let h=0;h<=i;h++)for(let g=0;g<=s;g++){let v=g/s*r,m=h/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=s;g++){let v=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,_=(s+1)*h+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hi=class n extends Qe{constructor(e=new Da(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new _e,u=new z,f=[],d=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(h,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),p()}function m(y){u=e.getPointAt(y/t,u);let x=o.normals[y],b=o.binormals[y];for(let M=0;M<=s;M++){let R=M/s*Math.PI*2,S=Math.sin(R),w=-Math.cos(R);c.x=w*x.x+S*b.x,c.y=w*x.y+S*b.y,c.z=w*x.z+S*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let b=(s+1)*(y-1)+(x-1),M=(s+1)*y+(x-1),R=(s+1)*y+x,S=(s+1)*(y-1)+x;g.push(b,M,S),g.push(M,R,S)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var it=class extends gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ba=class extends gs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oa=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function d2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=e,a=2*t-i;break;case Yu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case qu:o=e,c=2*i-t;break;case Yu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-h)*m+(1.5+h)*v+.5*g,x=h*m-h*v;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+_*o[l+b]+y*o[c+b]+x*o[f+b];return r}},fl=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},dl=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yc(t,this.TimeBufferType),this.values=Yc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yc(e.times,Array),values:Yc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case jc:t=this.InterpolantFactoryMethodLinear;break;case Zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&d2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*i,d=f-i,h=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[d+g]||v!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=jc;var Vs=class extends hi{constructor(e,t,i){super(e,t,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=ga;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};pl.prototype.ValueTypeName="color";var ml=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="number";var gl=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ha=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends hi{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=ga;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};xl.prototype.ValueTypeName="vector";var vl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},r0=new vl,yl=class{constructor(e){this.manager=e!==void 0?e:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sr=class extends wo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gu=new ze,dp=new z,pp=new z,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(dp),pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pp),t.updateMatrixWorld(),Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mp=new ze,ha=new z,Wu=new z,ef=class extends _l{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ha.setFromMatrixPosition(e.matrixWorld),i.position.copy(ha),Wu.copy(i.position),Wu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Wu),i.updateMatrixWorld(),s.makeTranslation(-ha.x,-ha.y,-ha.z),mp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mp,i.coordinateSystem,i.reversedDepth)}},Ji=class extends wo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tr=class extends xr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tf=class extends _l{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new tf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Mf="\\[\\]\\.:\\/",p2=new RegExp("["+Mf+"]","g"),Ef="[^"+Mf+"]",m2="[^"+Mf.replace("\\.","")+"]",g2=/((?:WC+[\/:])*)/.source.replace("WC",Ef),x2=/(WCOD+)?/.source.replace("WCOD",m2),v2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),y2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),_2=new RegExp("^"+g2+x2+v2+y2+"$"),b2=["material","materials","bones","map"],nf=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p2,"")}static parseTrackName(e){let t=_2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=nf;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L3=new Float32Array(1);function wf(n,e,t,i){let s=M2(i);switch(t){case ff:return n*e;case kl:return n*e/s.components*s.byteLength;case Wa:return n*e/s.components*s.byteLength;case Ws:return n*e*2/s.components*s.byteLength;case zl:return n*e*2/s.components*s.byteLength;case df:return n*e*3/s.components*s.byteLength;case Kn:return n*e*4/s.components*s.byteLength;case Vl:return n*e*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Xl:return Math.max(n,8)*Math.max(e,8)/2;case Yl:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hh:case uh:case fh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M2(n){switch(n){case ui:case cf:return{byteLength:1,components:1};case So:case lf:case ji:return{byteLength:2,components:1};case Ol:case Hl:return{byteLength:2,components:4};case ys:case Bl:case ci:return{byteLength:4,components:1};case hf:case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function C0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function C2(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],v=f[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let v=f[h];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var I2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P2=`#ifdef USE_ALPHAHASH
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
#endif`,L2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N2=`#ifdef USE_AOMAP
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
#endif`,B2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O2=`#ifdef USE_BATCHING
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
#endif`,H2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G2=`#ifdef USE_IRIDESCENCE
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
#endif`,W2=`#ifdef USE_BUMPMAP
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
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q2=`#define PI 3.141592653589793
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
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Rx=`struct PhysicalMaterial {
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
}`,Cx=`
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Zv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Jv=`#define NORMAL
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
}`,Kv=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:I2,alphahash_pars_fragment:P2,alphamap_fragment:L2,alphamap_pars_fragment:D2,alphatest_fragment:F2,alphatest_pars_fragment:U2,aomap_fragment:N2,aomap_pars_fragment:B2,batching_pars_vertex:O2,batching_vertex:H2,begin_vertex:k2,beginnormal_vertex:z2,bsdfs:V2,iridescence_fragment:G2,bumpmap_pars_fragment:W2,clipping_planes_fragment:X2,clipping_planes_pars_fragment:q2,clipping_planes_pars_vertex:Y2,clipping_planes_vertex:Z2,color_fragment:$2,color_pars_fragment:J2,color_pars_vertex:K2,color_vertex:j2,common:Q2,cube_uv_reflection_fragment:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ox,colorspace_pars_fragment:ax,envmap_fragment:cx,envmap_common_pars_fragment:lx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:Mx,envmap_vertex:fx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:vx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:_x,lights_pars_begin:bx,lights_toon_fragment:Ex,lights_toon_pars_fragment:wx,lights_phong_fragment:Sx,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Ix,lights_fragment_end:Px,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Fx,logdepthbuf_vertex:Ux,map_fragment:Nx,map_pars_fragment:Bx,map_particle_fragment:Ox,map_particle_pars_fragment:Hx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:Yx,normal_fragment_maps:Zx,normal_pars_fragment:$x,normal_pars_vertex:Jx,normal_vertex:Kx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:ov,dithering_fragment:av,dithering_pars_fragment:cv,roughnessmap_fragment:lv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:fv,shadowmap_vertex:dv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:vv,specularmap_fragment:yv,specularmap_pars_fragment:_v,tonemapping_fragment:bv,tonemapping_pars_fragment:Mv,transmission_fragment:Ev,transmission_pars_fragment:wv,uv_pars_fragment:Sv,uv_pars_vertex:Tv,uv_vertex:Av,worldpos_vertex:Rv,background_vert:Cv,background_frag:Iv,backgroundCube_vert:Pv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Fv,depth_vert:Uv,depth_frag:Nv,distanceRGBA_vert:Bv,distanceRGBA_frag:Ov,equirect_vert:Hv,equirect_frag:kv,linedashed_vert:zv,linedashed_frag:Vv,meshbasic_vert:Gv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Zv,meshnormal_vert:$v,meshnormal_frag:Jv,meshphong_vert:Kv,meshphong_frag:jv,meshphysical_vert:Qv,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:oy,sprite_vert:ay,sprite_frag:cy},Oe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Qi={basic:{uniforms:Cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Cn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Cn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Cn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Cn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Cn([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Cn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Cn([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Cn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Cn([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Cn([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Cn([Oe.lights,Oe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Qi.physical={uniforms:Cn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var yh={r:0,b:0,g:0},Lr=new hn,ly=new ze;function hy(n,e,t,i,s,r,o){let a=new Fe(0),c=r===!0?0:1,l,u,f=null,d=0,h=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),x=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===Va)?(u===void 0&&(u=new Ve(new at(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Pr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Lr.copy(x.backgroundRotation),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(Lr)),u.material.toneMapped=mt.getTransfer(b.colorSpace)!==_t,(f!==b||d!==b.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,d=b.version,h=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ve(new yt(2,2),new bt({name:"BackgroundMaterial",uniforms:Pr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(yh,_f(n)),i.buffers.color.setClear(yh.r,yh.g,yh.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:_}}function uy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(E,T,A,C,P){let D=!1,B=f(C,A,T);r!==B&&(r=B,l(r.object)),D=h(E,C,A,P),D&&g(E,C,A,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(E,T,A,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function f(E,T,A){let C=A.wireframe===!0,P=i[E.id];P===void 0&&(P={},i[E.id]=P);let D=P[T.id];D===void 0&&(D={},P[T.id]=D);let B=D[C];return B===void 0&&(B=d(c()),D[C]=B),B}function d(E){let T=[],A=[],C=[];for(let P=0;P<t;P++)T[P]=0,A[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:A,attributeDivisors:C,object:E,attributes:{},index:null}}function h(E,T,A,C){let P=r.attributes,D=T.attributes,B=0,V=A.getAttributes();for(let L in V)if(V[L].location>=0){let U=P[L],O=D[L];if(O===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),U===void 0||U.attribute!==O||O&&U.data!==O.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function g(E,T,A,C){let P={},D=T.attributes,B=0,V=A.getAttributes();for(let L in V)if(V[L].location>=0){let U=D[L];U===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(U=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(U=E.instanceColor));let O={};O.attribute=U,U&&U.data&&(O.data=U.data),P[L]=O,B++}r.attributes=P,r.attributesNum=B,r.index=C}function v(){let E=r.newAttributes;for(let T=0,A=E.length;T<A;T++)E[T]=0}function m(E){p(E,0)}function p(E,T){let A=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;A[E]=1,C[E]===0&&(n.enableVertexAttribArray(E),C[E]=1),P[E]!==T&&(n.vertexAttribDivisor(E,T),P[E]=T)}function _(){let E=r.newAttributes,T=r.enabledAttributes;for(let A=0,C=T.length;A<C;A++)T[A]!==E[A]&&(n.disableVertexAttribArray(A),T[A]=0)}function y(E,T,A,C,P,D,B){B===!0?n.vertexAttribIPointer(E,T,A,P,D):n.vertexAttribPointer(E,T,A,C,P,D)}function x(E,T,A,C){v();let P=C.attributes,D=A.getAttributes(),B=T.defaultAttributeValues;for(let V in D){let L=D[V];if(L.location>=0){let k=P[V];if(k===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),k!==void 0){let U=k.normalized,O=k.itemSize,q=e.get(k);if(q===void 0)continue;let Z=q.buffer,fe=q.type,de=q.bytesPerElement,K=fe===n.INT||fe===n.UNSIGNED_INT||k.gpuType===Bl;if(k.isInterleavedBufferAttribute){let Y=k.data,me=Y.stride,Se=k.offset;if(Y.isInstancedInterleavedBuffer){for(let Ae=0;Ae<L.locationSize;Ae++)p(L.location+Ae,Y.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ae=0;Ae<L.locationSize;Ae++)m(L.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ae=0;Ae<L.locationSize;Ae++)y(L.location+Ae,O/L.locationSize,fe,U,me*de,(Se+O/L.locationSize*Ae)*de,K)}else{if(k.isInstancedBufferAttribute){for(let Y=0;Y<L.locationSize;Y++)p(L.location+Y,k.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<L.locationSize;Y++)m(L.location+Y);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Y=0;Y<L.locationSize;Y++)y(L.location+Y,O/L.locationSize,fe,U,O*de,O/L.locationSize*Y*de,K)}}else if(B!==void 0){let U=B[V];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(L.location,U);break;case 3:n.vertexAttrib3fv(L.location,U);break;case 4:n.vertexAttrib4fv(L.location,U);break;default:n.vertexAttrib1fv(L.location,U)}}}}_()}function b(){S();for(let E in i){let T=i[E];for(let A in T){let C=T[A];for(let P in C)u(C[P].object),delete C[P];delete T[A]}delete i[E]}}function M(E){if(i[E.id]===void 0)return;let T=i[E.id];for(let A in T){let C=T[A];for(let P in C)u(C[P].object),delete C[P];delete T[A]}delete i[E.id]}function R(E){for(let T in i){let A=i[T];if(A[E.id]===void 0)continue;let C=A[E.id];for(let P in C)u(C[P].object),delete C[P];delete A[E.id]}}function S(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function fy(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,i,1)}function c(l,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Kn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let S=R===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ui&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!S)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:b,maxSamples:M}}function py(n){let e=this,t=null,i=0,s=!1,r=!1,o=new yi,a=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:i,y=_*4,x=p.clippingState||null;c.value=x,x=u(g,d,y,h);for(let b=0;b!==y;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=h+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=h;y!==v;++y,x+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function my(n){let e=new WeakMap;function t(o,a){return a===Fl?o.mapping=Rr:a===Ul&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fl||a===Ul)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Co=4,o0=[.125,.215,.35,.446,.526,.582],Ur=20,Sf=new Tr,a0=new Fe,Tf=null,Af=0,Rf=0,Cf=!1,Fr=(1+Math.sqrt(5))/2,Ro=1/Fr,c0=[new z(-Fr,Ro,0),new z(Fr,Ro,0),new z(-Ro,0,Fr),new z(Ro,0,Fr),new z(0,Fr,-Ro),new z(0,Fr,Ro),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],gy=new z,Po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=gy}=r;Tf=this._renderer.getRenderTarget(),Af=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tf,Af,Rf),this._renderer.xr.enabled=Cf,e.scissorTest=!1,_h(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tf=this._renderer.getRenderTarget(),Af=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:ji,format:Kn,colorSpace:gr,depthBuffer:!1},s=l0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(r)),this._blurMaterial=vy(r,e,t)}return s}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Sf)}_sceneToCubeUV(e,t,i,s,r){let c=new qt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(a0),f.toneMapping=vs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new jt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new Ve(new at,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(a0),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let b=this._cubeSize;_h(s,x*b,y>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Rr||e.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;_h(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Sf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=c0[(s-r-1)%c0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ve(this._lodPlanes[s],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ur-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ur;m>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ur}`);let p=[],_=0;for(let R=0;R<Ur;++R){let S=R/v,w=Math.exp(-S*S/2);p.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let x=this._sizeLods[s],b=3*x*(s>y-Co?s-y+Co:0),M=4*(this._cubeSize-x);_h(t,b,M,3*x,2*x),c.setRenderTarget(t),c.render(f,Sf)}};function xy(n){let e=[],t=[],i=[],s=n,r=n-Co+1+o0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Co?c=o0[o-n+Co-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*h),y=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let M=0;M<h;M++){let R=M%3*2/3-1,S=M>2?0:-1,w=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];_.set(w,v*g*M),y.set(d,m*g*M);let E=[M,M,M,M,M,M];x.set(E,p*g*M)}let b=new Qe;b.setAttribute("position",new tt(_,v)),b.setAttribute("uv",new tt(y,m)),b.setAttribute("faceIndex",new tt(x,p)),e.push(b),s>Co&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function l0(n,e,t){let i=new nn(n,e,t);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _h(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function vy(n,e,t){let i=new Float32Array(Ur),s=new z(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function h0(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function u0(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Hf(){return`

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
	`}function yy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fl||c===Ul,u=c===Rr||c===Cr;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Po(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(t===null&&(t=new Po(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _y(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function by(n,e,t,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function l(f){let d=[],h=f.index,g=f.attributes.position,v=0;if(h!==null){let _=h.array;v=h.version;for(let y=0,x=_.length;y<x;y+=3){let b=_[y+0],M=_[y+1],R=_[y+2];d.push(b,M,M,R,R,b)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let b=y+0,M=y+1,R=y+2;d.push(b,M,M,R,R,b)}}else return;let m=new(yf(d)?Sa:wa)(d,1);m.version=v;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function My(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function l(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,d*o,g),t.update(h,i,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function f(d,h,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*v[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Ey(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wy(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*b*4*f),R=new _a(M,x,b,f);R.type=ci,R.needsUpdate=!0;let S=y*4;for(let E=0;E<f;E++){let T=m[E],A=p[E],C=_[E],P=x*b*4*E;for(let D=0;D<T.count;D++){let B=D*S;h===!0&&(s.fromBufferAttribute(T,D),M[P+B+0]=s.x,M[P+B+1]=s.y,M[P+B+2]=s.z,M[P+B+3]=0),g===!0&&(s.fromBufferAttribute(A,D),M[P+B+4]=s.x,M[P+B+5]=s.y,M[P+B+6]=s.z,M[P+B+7]=0),v===!0&&(s.fromBufferAttribute(C,D),M[P+B+8]=s.x,M[P+B+9]=s.y,M[P+B+10]=s.z,M[P+B+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new _e(x,b)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Sy(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var I0=new Bn,f0=new Ra(1,1),P0=new _a,L0=new ba,D0=new Ta,d0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),x0=new Float32Array(4);function Lo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=d0[s];if(r===void 0&&(r=new Float32Array(s),d0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Eh(n,e){let t=p0[e];t===void 0&&(t=new Int32Array(e),p0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ty(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function Iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;x0.set(i),n.uniformMatrix2fv(this.addr,!1,x0),rn(t,i)}}function Py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;g0.set(i),n.uniformMatrix3fv(this.addr,!1,g0),rn(t,i)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;m0.set(i),n.uniformMatrix4fv(this.addr,!1,m0),rn(t,i)}}function Dy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function zy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(f0.compareFunction=mf,r=f0):r=I0,t.setTexture2D(e||r,s)}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||L0,s)}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||D0,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||P0,s)}function Xy(n){switch(n){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Iy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Fy;case 35668:case 35672:return Uy;case 35669:case 35673:return Ny;case 5125:return By;case 36294:return Oy;case 36295:return Hy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}function qy(n,e){n.uniform1fv(this.addr,e)}function Yy(n,e){let t=Lo(e,this.size,2);n.uniform2fv(this.addr,t)}function Zy(n,e){let t=Lo(e,this.size,3);n.uniform3fv(this.addr,t)}function $y(n,e){let t=Lo(e,this.size,4);n.uniform4fv(this.addr,t)}function Jy(n,e){let t=Lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ky(n,e){let t=Lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jy(n,e){let t=Lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qy(n,e){n.uniform1iv(this.addr,e)}function e_(n,e){n.uniform2iv(this.addr,e)}function t_(n,e){n.uniform3iv(this.addr,e)}function n_(n,e){n.uniform4iv(this.addr,e)}function i_(n,e){n.uniform1uiv(this.addr,e)}function s_(n,e){n.uniform2uiv(this.addr,e)}function r_(n,e){n.uniform3uiv(this.addr,e)}function o_(n,e){n.uniform4uiv(this.addr,e)}function a_(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||I0,r[o])}function c_(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||L0,r[o])}function l_(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||D0,r[o])}function h_(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||P0,r[o])}function u_(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return $y;case 35674:return Jy;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return h_}}var Pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xy(t.type)}},Lf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u_(t.type)}},Df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},If=/(\w+)(\])?(\[|\.)?/g;function v0(n,e){n.seq.push(e),n.map[e.id]=e}function f_(n,e,t){let i=n.name,s=i.length;for(If.lastIndex=0;;){let r=If.exec(i),o=If.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){v0(t,l===void 0?new Pf(a,n,e):new Lf(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Df(a),v0(t,f)),t=f}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);f_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function y0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var d_=37297,p_=0;function m_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _0=new ct;function g_(n){mt._getMatrix(_0,mt.workingColorSpace,n);let e=`mat3( ${_0.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function b0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+m_(n.getShaderSource(e),a)}else return r}function x_(n,e){let t=g_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v_(n,e){let t;switch(e){case Np:t="Linear";break;case Bp:t="Reinhard";break;case Op:t="Cineon";break;case Hp:t="ACESFilmic";break;case Dl:t="AgX";break;case zp:t="Neutral";break;case kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bh=new z;function y_(){mt.getLuminanceCoefficients(bh);let n=bh.x.toFixed(4),e=bh.y.toFixed(4),t=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function b_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function M_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $a(n){return n!==""}function M0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function E0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(n){return n.replace(E_,S_)}var w_=new Map;function S_(n,e){let t=rt[e];if(t===void 0){let i=w_.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ff(t)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(n){return n.replace(T_,A_)}function A_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function S0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function R_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ka?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function C_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rr:case Cr:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Cr:e="ENVMAP_MODE_REFRACTION";break}return e}function P_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ll:e="ENVMAP_BLENDING_MULTIPLY";break;case Fp:e="ENVMAP_BLENDING_MIX";break;case Up:e="ENVMAP_BLENDING_ADD";break}return e}function L_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function D_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=R_(t),l=C_(t),u=I_(t),f=P_(t),d=L_(t),h=__(t),g=b_(r),v=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[S0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[S0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?rt.tonemapping_pars_fragment:"",t.toneMapping!==vs?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,x_("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=Ff(o),o=M0(o,t),o=E0(o,t),a=Ff(a),a=M0(a,t),a=E0(a,t),o=w0(o),a=w0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,x=_+p+a,b=y0(s,s.VERTEX_SHADER,y),M=y0(s,s.FRAGMENT_SHADER,x);s.attachShader(v,b),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(T){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(v)||"",C=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(M)||"",D=A.trim(),B=C.trim(),V=P.trim(),L=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,M);else{let U=b0(s,b,"vertex"),O=b0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+U+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||V==="")&&(k=!1);k&&(T.diagnostics={runnable:L,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(b),s.deleteShader(M),S=new Io(s,v),w=M_(s,v)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,d_)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}var F_=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nf(e),t.set(e,i)),i}},Nf=class{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}};function U_(n,e,t,i,s,r,o){let a=new Ea,c=new Uf,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,E,T,A,C){let P=A.fog,D=C.geometry,B=w.isMeshStandardMaterial?A.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),L=V&&V.mapping===Va?V.image.height:null,k=g[w.type];w.precision!==null&&(h=s.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let U=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,O=U!==void 0?U.length:0,q=0;D.morphAttributes.position!==void 0&&(q=1),D.morphAttributes.normal!==void 0&&(q=2),D.morphAttributes.color!==void 0&&(q=3);let Z,fe,de,K;if(k){let Ze=Qi[k];Z=Ze.vertexShader,fe=Ze.fragmentShader}else Z=w.vertexShader,fe=w.fragmentShader,c.update(w),de=c.getVertexShaderID(w),K=c.getFragmentShaderID(w);let Y=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Se=C.isInstancedMesh===!0,Ae=C.isBatchedMesh===!0,Ue=!!w.map,Ke=!!w.matcap,N=!!V,W=!!w.aoMap,J=!!w.lightMap,ne=!!w.bumpMap,$=!!w.normalMap,se=!!w.displacementMap,re=!!w.emissiveMap,ae=!!w.metalnessMap,ye=!!w.roughnessMap,Ee=w.anisotropy>0,F=w.clearcoat>0,I=w.dispersion>0,G=w.iridescence>0,Q=w.sheen>0,le=w.transmission>0,X=Ee&&!!w.anisotropyMap,pe=F&&!!w.clearcoatMap,he=F&&!!w.clearcoatNormalMap,ie=F&&!!w.clearcoatRoughnessMap,te=G&&!!w.iridescenceMap,ee=G&&!!w.iridescenceThicknessMap,ue=Q&&!!w.sheenColorMap,xe=Q&&!!w.sheenRoughnessMap,Re=!!w.specularMap,Te=!!w.specularColorMap,Ne=!!w.specularIntensityMap,j=le&&!!w.transmissionMap,be=le&&!!w.thicknessMap,Ce=!!w.gradientMap,Be=!!w.alphaMap,we=w.alphaTest>0,Me=!!w.alphaHash,Ie=!!w.extensions,De=vs;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(De=n.toneMapping);let Xe={shaderID:k,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:fe,defines:w.defines,customVertexShaderID:de,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:Ae,batchingColor:Ae&&C._colorsTexture!==null,instancing:Se,instancingColor:Se&&C.instanceColor!==null,instancingMorph:Se&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:gr,alphaToCoverage:!!w.alphaToCoverage,map:Ue,matcap:Ke,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:L,aoMap:W,lightMap:J,bumpMap:ne,normalMap:$,displacementMap:d&&se,emissiveMap:re,normalMapObjectSpace:$&&w.normalMapType===Wp,normalMapTangentSpace:$&&w.normalMapType===xh,metalnessMap:ae,roughnessMap:ye,anisotropy:Ee,anisotropyMap:X,clearcoat:F,clearcoatMap:pe,clearcoatNormalMap:he,clearcoatRoughnessMap:ie,dispersion:I,iridescence:G,iridescenceMap:te,iridescenceThicknessMap:ee,sheen:Q,sheenColorMap:ue,sheenRoughnessMap:xe,specularMap:Re,specularColorMap:Te,specularIntensityMap:Ne,transmission:le,transmissionMap:j,thicknessMap:be,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===pr&&w.alphaToCoverage===!1,alphaMap:Be,alphaTest:we,alphaHash:Me,combine:w.combine,mapUv:Ue&&v(w.map.channel),aoMapUv:W&&v(w.aoMap.channel),lightMapUv:J&&v(w.lightMap.channel),bumpMapUv:ne&&v(w.bumpMap.channel),normalMapUv:$&&v(w.normalMap.channel),displacementMapUv:se&&v(w.displacementMap.channel),emissiveMapUv:re&&v(w.emissiveMap.channel),metalnessMapUv:ae&&v(w.metalnessMap.channel),roughnessMapUv:ye&&v(w.roughnessMap.channel),anisotropyMapUv:X&&v(w.anisotropyMap.channel),clearcoatMapUv:pe&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(w.sheenRoughnessMap.channel),specularMapUv:Re&&v(w.specularMap.channel),specularColorMapUv:Te&&v(w.specularColorMap.channel),specularIntensityMapUv:Ne&&v(w.specularIntensityMap.channel),transmissionMapUv:j&&v(w.transmissionMap.channel),thicknessMapUv:be&&v(w.thicknessMap.channel),alphaMapUv:Be&&v(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&($||Ee),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Ue||Be),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:q,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&mt.getTransfer(w.map.colorSpace)===_t,decodeVideoTextureEmissive:re&&w.emissiveMap.isVideoTexture===!0&&mt.getTransfer(w.emissiveMap.colorSpace)===_t,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===xn,flipSided:w.side===gn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ie&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&w.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)E.push(T),E.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(_(E,w),y(E,w),E.push(n.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function _(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function y(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let E=g[w.type],T;if(E){let A=Qi[E];T=vh.clone(A.uniforms)}else T=w.uniforms;return T}function b(w,E){let T;for(let A=0,C=u.length;A<C;A++){let P=u[A];if(P.cacheKey===E){T=P,++T.usedTimes;break}}return T===void 0&&(T=new D_(n,E,w,r),u.push(T)),T}function M(w){if(--w.usedTimes===0){let E=u.indexOf(w);u[E]=u[u.length-1],u.pop(),w.destroy()}}function R(w){c.remove(w)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:S}}function N_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function B_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function T0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function A0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,d,h,g,v,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),e++,p}function a(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?i.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(f,d,h,g,v,m){let p=o(f,d,h,g,v,m);h.transmission>0?i.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||B_),i.length>1&&i.sort(d||T0),s.length>1&&s.sort(d||T0)}function u(){for(let f=e,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function O_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new A0,n.set(i,[o])):s>=r.length?(o=new A0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function H_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function k_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var z_=0;function V_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G_(n){let e=new H_,t=k_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new ze,o=new ze;function a(l){let u=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,b=0,M=0,R=0;l.sort(V_);for(let w=0,E=l.length;w<E;w++){let T=l[w],A=T.color,C=T.intensity,P=T.distance,D=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=A.r*C,f+=A.g*C,d+=A.b*C;else if(T.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(T.sh.coefficients[B],C);R++}else if(T.isDirectionalLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,i.directionalShadow[h]=L,i.directionalShadowMap[h]=D,i.directionalShadowMatrix[h]=T.shadow.matrix,_++}i.directional[h]=B,h++}else if(T.isSpotLight){let B=e.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(A).multiplyScalar(C),B.distance=P,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,i.spot[v]=B;let V=T.shadow;if(T.map&&(i.spotLightMap[b]=T.map,b++,V.updateMatrices(T),T.castShadow&&M++),i.spotLightMatrix[v]=V.matrix,T.castShadow){let L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=D,x++}v++}else if(T.isRectAreaLight){let B=e.get(T);B.color.copy(A).multiplyScalar(C),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=B,m++}else if(T.isPointLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let V=T.shadow,L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,L.shadowCameraNear=V.camera.near,L.shadowCameraFar=V.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=T.shadow.matrix,y++}i.point[g]=B,g++}else if(T.isHemisphereLight){let B=e.get(T);B.skyColor.copy(T.color).multiplyScalar(C),B.groundColor.copy(T.groundColor).multiplyScalar(C),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let S=i.hash;(S.directionalLength!==h||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==x||S.numSpotMaps!==b||S.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,S.directionalLength=h,S.pointLength=g,S.spotLength=v,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=x,S.numSpotMaps=b,S.numLightProbes=R,i.version=z_++)}function c(l,u){let f=0,d=0,h=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isSpotLight){let x=i.spot[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function R0(n){let e=new G_(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function W_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new R0(n),e.set(s,[a])):r>=o.length?(a=new R0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function Y_(n,e,t){let i=new zs,s=new _e,r=new _e,o=new ut,a=new Oa({depthPacking:pf}),c=new hl,l={},u=t.maxTextureSize,f={[ps]:gn,[gn]:ps,[xn]:xn},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let p=this.type;this.render=function(M,R,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),A=n.state;A.setBlending(xs),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let C=p!==Ki&&this.type===Ki,P=p===Ki&&this.type!==Ki;for(let D=0,B=M.length;D<B;D++){let V=M[D],L=V.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let k=L.getFrameExtents();if(s.multiply(k),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,L.mapSize.y=r.y)),L.map===null||C===!0||P===!0){let O=this.type!==Ki?{minFilter:Jn,magFilter:Jn}:{};L.map!==null&&L.map.dispose(),L.map=new nn(s.x,s.y,O),L.map.texture.name=V.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let U=L.getViewportCount();for(let O=0;O<U;O++){let q=L.getViewport(O);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),A.viewport(o),L.updateMatrices(V,O),i=L.getFrustum(),x(R,S,L.camera,V,this.type)}L.isPointLightShadow!==!0&&this.type===Ki&&_(L,S),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,E,T)};function _(M,R){let S=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new nn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,S,d,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,S,h,v,null)}function y(M,R,S,w){let E=null,T=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)E=T;else if(E=S.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let A=E.uuid,C=R.uuid,P=l[A];P===void 0&&(P={},l[A]=P);let D=P[C];D===void 0&&(D=E.clone(),P[C]=D,R.addEventListener("dispose",b)),E=D}if(E.visible=R.visible,E.wireframe=R.wireframe,w===Ki?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:f[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let A=n.properties.get(E);A.light=S}return E}function x(M,R,S,w,E){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Ki)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=e.update(M),P=M.material;if(Array.isArray(P)){let D=C.groups;for(let B=0,V=D.length;B<V;B++){let L=D[B],k=P[L.materialIndex];if(k&&k.visible){let U=y(M,k,w,E);M.onBeforeShadow(n,M,R,S,C,U,L),n.renderBufferDirect(S,null,C,U,M,L),M.onAfterShadow(n,M,R,S,C,U,L)}}}else if(P.visible){let D=y(M,P,w,E);M.onBeforeShadow(n,M,R,S,C,D,null),n.renderBufferDirect(S,null,C,D,M,null),M.onAfterShadow(n,M,R,S,C,D,null)}}let A=M.children;for(let C=0,P=A.length;C<P;C++)x(A[C],R,S,w,E)}function b(M){M.target.removeEventListener("dispose",b);for(let S in l){let w=l[S],E=M.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var Z_={[Sl]:Tl,[Al]:Il,[Rl]:Pl,[mr]:Cl,[Tl]:Sl,[Il]:Al,[Pl]:Rl,[Cl]:mr};function $_(n,e){function t(){let j=!1,be=new ut,Ce=null,Be=new ut(0,0,0,0);return{setMask:function(we){Ce!==we&&!j&&(n.colorMask(we,we,we,we),Ce=we)},setLocked:function(we){j=we},setClear:function(we,Me,Ie,De,Xe){Xe===!0&&(we*=De,Me*=De,Ie*=De),be.set(we,Me,Ie,De),Be.equals(be)===!1&&(n.clearColor(we,Me,Ie,De),Be.copy(be))},reset:function(){j=!1,Ce=null,Be.set(-1,0,0,0)}}}function i(){let j=!1,be=!1,Ce=null,Be=null,we=null;return{setReversed:function(Me){if(be!==Me){let Ie=e.get("EXT_clip_control");Me?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),be=Me;let De=we;we=null,this.setClear(De)}},getReversed:function(){return be},setTest:function(Me){Me?Y(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(Me){Ce!==Me&&!j&&(n.depthMask(Me),Ce=Me)},setFunc:function(Me){if(be&&(Me=Z_[Me]),Be!==Me){switch(Me){case Sl:n.depthFunc(n.NEVER);break;case Tl:n.depthFunc(n.ALWAYS);break;case Al:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Il:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=Me}},setLocked:function(Me){j=Me},setClear:function(Me){we!==Me&&(be&&(Me=1-Me),n.clearDepth(Me),we=Me)},reset:function(){j=!1,Ce=null,Be=null,we=null,be=!1}}}function s(){let j=!1,be=null,Ce=null,Be=null,we=null,Me=null,Ie=null,De=null,Xe=null;return{setTest:function(Ze){j||(Ze?Y(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Ze){be!==Ze&&!j&&(n.stencilMask(Ze),be=Ze)},setFunc:function(Ze,Rt,Ot){(Ce!==Ze||Be!==Rt||we!==Ot)&&(n.stencilFunc(Ze,Rt,Ot),Ce=Ze,Be=Rt,we=Ot)},setOp:function(Ze,Rt,Ot){(Me!==Ze||Ie!==Rt||De!==Ot)&&(n.stencilOp(Ze,Rt,Ot),Me=Ze,Ie=Rt,De=Ot)},setLocked:function(Ze){j=Ze},setClear:function(Ze){Xe!==Ze&&(n.clearStencil(Ze),Xe=Ze)},reset:function(){j=!1,be=null,Ce=null,Be=null,we=null,Me=null,Ie=null,De=null,Xe=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,b=null,M=null,R=new Fe(0,0,0),S=0,w=!1,E=null,T=null,A=null,C=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=V>=1):L.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=V>=2);let k=null,U={},O=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),Z=new ut().fromArray(O),fe=new ut().fromArray(q);function de(j,be,Ce,Be){let we=new Uint8Array(4),Me=n.createTexture();n.bindTexture(j,Me),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Ce;Ie++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(be+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Me}let K={};K[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(mr),ne(!1),$(sf),Y(n.CULL_FACE),W(xs);function Y(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function me(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function Se(j,be){return f[j]!==be?(n.bindFramebuffer(j,be),f[j]=be,j===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=be),j===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=be),!0):!1}function Ae(j,be){let Ce=h,Be=!1;if(j){Ce=d.get(be),Ce===void 0&&(Ce=[],d.set(be,Ce));let we=j.textures;if(Ce.length!==we.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ie=we.length;Me<Ie;Me++)Ce[Me]=n.COLOR_ATTACHMENT0+Me;Ce.length=we.length,Be=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ce)}function Ue(j){return g!==j?(n.useProgram(j),g=j,!0):!1}let Ke={[ks]:n.FUNC_ADD,[yp]:n.FUNC_SUBTRACT,[_p]:n.FUNC_REVERSE_SUBTRACT};Ke[bp]=n.MIN,Ke[Mp]=n.MAX;let N={[Ep]:n.ZERO,[wp]:n.ONE,[El]:n.SRC_COLOR,[$c]:n.SRC_ALPHA,[Cp]:n.SRC_ALPHA_SATURATE,[wl]:n.DST_COLOR,[Tp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[Rp]:n.ONE_MINUS_DST_COLOR,[Ap]:n.ONE_MINUS_DST_ALPHA,[Ip]:n.CONSTANT_COLOR,[Pp]:n.ONE_MINUS_CONSTANT_COLOR,[Lp]:n.CONSTANT_ALPHA,[Dp]:n.ONE_MINUS_CONSTANT_ALPHA};function W(j,be,Ce,Be,we,Me,Ie,De,Xe,Ze){if(j===xs){v===!0&&(me(n.BLEND),v=!1);return}if(v===!1&&(Y(n.BLEND),v=!0),j!==Ml){if(j!==m||Ze!==w){if((p!==ks||x!==ks)&&(n.blendEquation(n.FUNC_ADD),p=ks,x=ks),Ze)switch(j){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFunc(n.ONE,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,y=null,b=null,M=null,R.set(0,0,0),S=0,m=j,w=Ze}return}we=we||be,Me=Me||Ce,Ie=Ie||Be,(be!==p||we!==x)&&(n.blendEquationSeparate(Ke[be],Ke[we]),p=be,x=we),(Ce!==_||Be!==y||Me!==b||Ie!==M)&&(n.blendFuncSeparate(N[Ce],N[Be],N[Me],N[Ie]),_=Ce,y=Be,b=Me,M=Ie),(De.equals(R)===!1||Xe!==S)&&(n.blendColor(De.r,De.g,De.b,Xe),R.copy(De),S=Xe),m=j,w=!1}function J(j,be){j.side===xn?me(n.CULL_FACE):Y(n.CULL_FACE);let Ce=j.side===gn;be&&(Ce=!Ce),ne(Ce),j.blending===pr&&j.transparent===!1?W(xs):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Be=j.stencilWrite;a.setTest(Be),Be&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),re(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(j){E!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),E=j)}function $(j){j!==gp?(Y(n.CULL_FACE),j!==T&&(j===sf?n.cullFace(n.BACK):j===xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),T=j}function se(j){j!==A&&(B&&n.lineWidth(j),A=j)}function re(j,be,Ce){j?(Y(n.POLYGON_OFFSET_FILL),(C!==be||P!==Ce)&&(n.polygonOffset(be,Ce),C=be,P=Ce)):me(n.POLYGON_OFFSET_FILL)}function ae(j){j?Y(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function ye(j){j===void 0&&(j=n.TEXTURE0+D-1),k!==j&&(n.activeTexture(j),k=j)}function Ee(j,be,Ce){Ce===void 0&&(k===null?Ce=n.TEXTURE0+D-1:Ce=k);let Be=U[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},U[Ce]=Be),(Be.type!==j||Be.texture!==be)&&(k!==Ce&&(n.activeTexture(Ce),k=Ce),n.bindTexture(j,be||K[j]),Be.type=j,Be.texture=be)}function F(){let j=U[k];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function le(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function he(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ie(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function te(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ee(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(j){Z.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Z.copy(j))}function xe(j){fe.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),fe.copy(j))}function Re(j,be){let Ce=l.get(be);Ce===void 0&&(Ce=new WeakMap,l.set(be,Ce));let Be=Ce.get(j);Be===void 0&&(Be=n.getUniformBlockIndex(be,j.name),Ce.set(j,Be))}function Te(j,be){let Be=l.get(be).get(j);c.get(be)!==Be&&(n.uniformBlockBinding(be,Be,j.__bindingPointIndex),c.set(be,Be))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},k=null,U={},f={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,b=null,M=null,R=new Fe(0,0,0),S=0,w=!1,E=null,T=null,A=null,C=null,P=null,Z.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:me,bindFramebuffer:Se,drawBuffers:Ae,useProgram:Ue,setBlending:W,setMaterial:J,setFlipSided:ne,setCullFace:$,setLineWidth:se,setPolygonOffset:re,setScissorTest:ae,activeTexture:ye,bindTexture:Ee,unbindTexture:F,compressedTexImage2D:I,compressedTexImage3D:G,texImage2D:te,texImage3D:ee,updateUBOMapping:Re,uniformBlockBinding:Te,texStorage2D:he,texStorage3D:ie,texSubImage2D:Q,texSubImage3D:le,compressedTexSubImage2D:X,compressedTexSubImage3D:pe,scissor:ue,viewport:xe,reset:Ne}}function J_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,I){return h?new OffscreenCanvas(F,I):ya("canvas")}function v(F,I,G){let Q=1,le=Ee(F);if((le.width>G||le.height>G)&&(Q=G/Math.max(le.width,le.height)),Q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let X=Math.floor(Q*le.width),pe=Math.floor(Q*le.height);f===void 0&&(f=g(X,pe));let he=I?g(X,pe):f;return he.width=X,he.height=pe,he.getContext("2d").drawImage(F,0,0,X,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+X+"x"+pe+")."),he}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,I,G,Q,le=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let X=I;if(I===n.RED&&(G===n.FLOAT&&(X=n.R32F),G===n.HALF_FLOAT&&(X=n.R16F),G===n.UNSIGNED_BYTE&&(X=n.R8)),I===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.R8UI),G===n.UNSIGNED_SHORT&&(X=n.R16UI),G===n.UNSIGNED_INT&&(X=n.R32UI),G===n.BYTE&&(X=n.R8I),G===n.SHORT&&(X=n.R16I),G===n.INT&&(X=n.R32I)),I===n.RG&&(G===n.FLOAT&&(X=n.RG32F),G===n.HALF_FLOAT&&(X=n.RG16F),G===n.UNSIGNED_BYTE&&(X=n.RG8)),I===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RG8UI),G===n.UNSIGNED_SHORT&&(X=n.RG16UI),G===n.UNSIGNED_INT&&(X=n.RG32UI),G===n.BYTE&&(X=n.RG8I),G===n.SHORT&&(X=n.RG16I),G===n.INT&&(X=n.RG32I)),I===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGB8UI),G===n.UNSIGNED_SHORT&&(X=n.RGB16UI),G===n.UNSIGNED_INT&&(X=n.RGB32UI),G===n.BYTE&&(X=n.RGB8I),G===n.SHORT&&(X=n.RGB16I),G===n.INT&&(X=n.RGB32I)),I===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),G===n.UNSIGNED_INT&&(X=n.RGBA32UI),G===n.BYTE&&(X=n.RGBA8I),G===n.SHORT&&(X=n.RGBA16I),G===n.INT&&(X=n.RGBA32I)),I===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),I===n.RGBA){let pe=le?xa:mt.getTransfer(Q);G===n.FLOAT&&(X=n.RGBA32F),G===n.HALF_FLOAT&&(X=n.RGBA16F),G===n.UNSIGNED_BYTE&&(X=pe===_t?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(F,I){let G;return F?I===null||I===ys||I===To?G=n.DEPTH24_STENCIL8:I===ci?G=n.DEPTH32F_STENCIL8:I===So&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ys||I===To?G=n.DEPTH_COMPONENT24:I===ci?G=n.DEPTH_COMPONENT32F:I===So&&(G=n.DEPTH_COMPONENT16),G}function b(F,I){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Jn&&F.minFilter!==St?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function M(F){let I=F.target;I.removeEventListener("dispose",M),S(I),I.isVideoTexture&&u.delete(I)}function R(F){let I=F.target;I.removeEventListener("dispose",R),E(I)}function S(F){let I=i.get(F);if(I.__webglInit===void 0)return;let G=F.source,Q=d.get(G);if(Q){let le=Q[I.__cacheKey];le.usedTimes--,le.usedTimes===0&&w(F),Object.keys(Q).length===0&&d.delete(G)}i.remove(F)}function w(F){let I=i.get(F);n.deleteTexture(I.__webglTexture);let G=F.source,Q=d.get(G);delete Q[I.__cacheKey],o.memory.textures--}function E(F){let I=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let le=0;le<I.__webglFramebuffer[Q].length;le++)n.deleteFramebuffer(I.__webglFramebuffer[Q][le]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let G=F.textures;for(let Q=0,le=G.length;Q<le;Q++){let X=i.get(G[Q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(G[Q])}i.remove(F)}let T=0;function A(){T=0}function C(){let F=T;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),T+=1,F}function P(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function D(F,I){let G=i.get(F);if(F.isVideoTexture&&ae(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&G.__version!==F.version){let Q=F.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,F,I);return}}else F.isExternalTexture&&(G.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+I)}function B(F,I){let G=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){K(G,F,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+I)}function V(F,I){let G=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){K(G,F,I);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+I)}function L(F,I){let G=i.get(F);if(F.version>0&&G.__version!==F.version){Y(G,F,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+I)}let k={[Bt]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},U={[Jn]:n.NEAREST,[Vp]:n.NEAREST_MIPMAP_NEAREST,[Ga]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[Nl]:n.LINEAR_MIPMAP_NEAREST,[Dt]:n.LINEAR_MIPMAP_LINEAR},O={[Xp]:n.NEVER,[Kp]:n.ALWAYS,[qp]:n.LESS,[mf]:n.LEQUAL,[Yp]:n.EQUAL,[Jp]:n.GEQUAL,[Zp]:n.GREATER,[$p]:n.NOTEQUAL};function q(F,I){if(I.type===ci&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===St||I.magFilter===Nl||I.magFilter===Ga||I.magFilter===Dt||I.minFilter===St||I.minFilter===Nl||I.minFilter===Ga||I.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,k[I.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,k[I.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,k[I.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,U[I.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,U[I.minFilter]),I.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,O[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Jn||I.minFilter!==Ga&&I.minFilter!==Dt||I.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Z(F,I){let G=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",M));let Q=I.source,le=d.get(Q);le===void 0&&(le={},d.set(Q,le));let X=P(I);if(X!==F.__cacheKey){le[X]===void 0&&(le[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[X].usedTimes++;let pe=le[F.__cacheKey];pe!==void 0&&(le[F.__cacheKey].usedTimes--,pe.usedTimes===0&&w(I)),F.__cacheKey=X,F.__webglTexture=le[X].texture}return G}function fe(F,I,G){return Math.floor(Math.floor(F/G)/I)}function de(F,I,G,Q){let X=F.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,G,Q,I.data);else{X.sort((ee,ue)=>ee.start-ue.start);let pe=0;for(let ee=1;ee<X.length;ee++){let ue=X[pe],xe=X[ee],Re=ue.start+ue.count,Te=fe(xe.start,I.width,4),Ne=fe(ue.start,I.width,4);xe.start<=Re+1&&Te===Ne&&fe(xe.start+xe.count-1,I.width,4)===Te?ue.count=Math.max(ue.count,xe.start+xe.count-ue.start):(++pe,X[pe]=xe)}X.length=pe+1;let he=n.getParameter(n.UNPACK_ROW_LENGTH),ie=n.getParameter(n.UNPACK_SKIP_PIXELS),te=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ee=0,ue=X.length;ee<ue;ee++){let xe=X[ee],Re=Math.floor(xe.start/4),Te=Math.ceil(xe.count/4),Ne=Re%I.width,j=Math.floor(Re/I.width),be=Te,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,Ne,j,be,Ce,G,Q,I.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,te)}}function K(F,I,G){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let le=Z(F,I),X=I.source;t.bindTexture(Q,F.__webglTexture,n.TEXTURE0+G);let pe=i.get(X);if(X.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let he=mt.getPrimaries(mt.workingColorSpace),ie=I.colorSpace===_s?null:mt.getPrimaries(I.colorSpace),te=I.colorSpace===_s||he===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ee=v(I.image,!1,s.maxTextureSize);ee=ye(I,ee);let ue=r.convert(I.format,I.colorSpace),xe=r.convert(I.type),Re=y(I.internalFormat,ue,xe,I.colorSpace,I.isVideoTexture);q(Q,I);let Te,Ne=I.mipmaps,j=I.isVideoTexture!==!0,be=pe.__version===void 0||le===!0,Ce=X.dataReady,Be=b(I,ee);if(I.isDepthTexture)Re=x(I.format===Ao,I.type),be&&(j?t.texStorage2D(n.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,ue,xe,null));else if(I.isDataTexture)if(Ne.length>0){j&&be&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let we=0,Me=Ne.length;we<Me;we++)Te=Ne[we],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Te.width,Te.height,ue,xe,Te.data):t.texImage2D(n.TEXTURE_2D,we,Re,Te.width,Te.height,0,ue,xe,Te.data);I.generateMipmaps=!1}else j?(be&&t.texStorage2D(n.TEXTURE_2D,Be,Re,ee.width,ee.height),Ce&&de(I,ee,ue,xe)):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,ue,xe,ee.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){j&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,Ne[0].width,Ne[0].height,ee.depth);for(let we=0,Me=Ne.length;we<Me;we++)if(Te=Ne[we],I.format!==Kn)if(ue!==null)if(j){if(Ce)if(I.layerUpdates.size>0){let Ie=wf(Te.width,Te.height,I.format,I.type);for(let De of I.layerUpdates){let Xe=Te.data.subarray(De*Ie/Te.data.BYTES_PER_ELEMENT,(De+1)*Ie/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,De,Te.width,Te.height,1,ue,Xe)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Te.width,Te.height,ee.depth,ue,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,Re,Te.width,Te.height,ee.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Te.width,Te.height,ee.depth,ue,xe,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,Re,Te.width,Te.height,ee.depth,0,ue,xe,Te.data)}else{j&&be&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let we=0,Me=Ne.length;we<Me;we++)Te=Ne[we],I.format!==Kn?ue!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Te.width,Te.height,ue,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,we,Re,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Te.width,Te.height,ue,xe,Te.data):t.texImage2D(n.TEXTURE_2D,we,Re,Te.width,Te.height,0,ue,xe,Te.data)}else if(I.isDataArrayTexture)if(j){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,ee.width,ee.height,ee.depth),Ce)if(I.layerUpdates.size>0){let we=wf(ee.width,ee.height,I.format,I.type);for(let Me of I.layerUpdates){let Ie=ee.data.subarray(Me*we/ee.data.BYTES_PER_ELEMENT,(Me+1)*we/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,ee.width,ee.height,1,ue,xe,Ie)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,xe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,ue,xe,ee.data);else if(I.isData3DTexture)j?(be&&t.texStorage3D(n.TEXTURE_3D,Be,Re,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,xe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,ue,xe,ee.data);else if(I.isFramebufferTexture){if(be)if(j)t.texStorage2D(n.TEXTURE_2D,Be,Re,ee.width,ee.height);else{let we=ee.width,Me=ee.height;for(let Ie=0;Ie<Be;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Re,we,Me,0,ue,xe,null),we>>=1,Me>>=1}}else if(Ne.length>0){if(j&&be){let we=Ee(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Be,Re,we.width,we.height)}for(let we=0,Me=Ne.length;we<Me;we++)Te=Ne[we],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,ue,xe,Te):t.texImage2D(n.TEXTURE_2D,we,Re,ue,xe,Te);I.generateMipmaps=!1}else if(j){if(be){let we=Ee(ee);t.texStorage2D(n.TEXTURE_2D,Be,Re,we.width,we.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,xe,ee)}else t.texImage2D(n.TEXTURE_2D,0,Re,ue,xe,ee);m(I)&&p(Q),pe.__version=X.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function Y(F,I,G){if(I.image.length!==6)return;let Q=Z(F,I),le=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+G);let X=i.get(le);if(le.version!==X.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let pe=mt.getPrimaries(mt.workingColorSpace),he=I.colorSpace===_s?null:mt.getPrimaries(I.colorSpace),ie=I.colorSpace===_s||pe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let te=I.isCompressedTexture||I.image[0].isCompressedTexture,ee=I.image[0]&&I.image[0].isDataTexture,ue=[];for(let Me=0;Me<6;Me++)!te&&!ee?ue[Me]=v(I.image[Me],!0,s.maxCubemapSize):ue[Me]=ee?I.image[Me].image:I.image[Me],ue[Me]=ye(I,ue[Me]);let xe=ue[0],Re=r.convert(I.format,I.colorSpace),Te=r.convert(I.type),Ne=y(I.internalFormat,Re,Te,I.colorSpace),j=I.isVideoTexture!==!0,be=X.__version===void 0||Q===!0,Ce=le.dataReady,Be=b(I,xe);q(n.TEXTURE_CUBE_MAP,I);let we;if(te){j&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,xe.width,xe.height);for(let Me=0;Me<6;Me++){we=ue[Me].mipmaps;for(let Ie=0;Ie<we.length;Ie++){let De=we[Ie];I.format!==Kn?Re!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,0,0,De.width,De.height,Re,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,Ne,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,0,0,De.width,De.height,Re,Te,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie,Ne,De.width,De.height,0,Re,Te,De.data)}}}else{if(we=I.mipmaps,j&&be){we.length>0&&Be++;let Me=Ee(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ee){j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ue[Me].width,ue[Me].height,Re,Te,ue[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ne,ue[Me].width,ue[Me].height,0,Re,Te,ue[Me].data);for(let Ie=0;Ie<we.length;Ie++){let Xe=we[Ie].image[Me].image;j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,0,0,Xe.width,Xe.height,Re,Te,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,Ne,Xe.width,Xe.height,0,Re,Te,Xe.data)}}else{j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Re,Te,ue[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ne,Re,Te,ue[Me]);for(let Ie=0;Ie<we.length;Ie++){let De=we[Ie];j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,0,0,Re,Te,De.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ie+1,Ne,Re,Te,De.image[Me])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),X.__version=le.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function me(F,I,G,Q,le,X){let pe=r.convert(G.format,G.colorSpace),he=r.convert(G.type),ie=y(G.internalFormat,pe,he,G.colorSpace),te=i.get(I),ee=i.get(G);if(ee.__renderTarget=I,!te.__hasExternalTextures){let ue=Math.max(1,I.width>>X),xe=Math.max(1,I.height>>X);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,X,ie,ue,xe,I.depth,0,pe,he,null):t.texImage2D(le,X,ie,ue,xe,0,pe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),re(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,le,ee.__webglTexture,0,se(I)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,le,ee.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(F,I,G){if(n.bindRenderbuffer(n.RENDERBUFFER,F),I.depthBuffer){let Q=I.depthTexture,le=Q&&Q.isDepthTexture?Q.type:null,X=x(I.stencilBuffer,le),pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=se(I);re(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,X,I.width,I.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,X,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,X,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,F)}else{let Q=I.textures;for(let le=0;le<Q.length;le++){let X=Q[le],pe=r.convert(X.format,X.colorSpace),he=r.convert(X.type),ie=y(X.internalFormat,pe,he,X.colorSpace),te=se(I);G&&re(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,ie,I.width,I.height):re(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,ie,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ie,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let le=Q.__webglTexture,X=se(I);if(I.depthTexture.format===mo)re(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(I.depthTexture.format===Ao)re(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ue(F){let I=i.get(F),G=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let Q=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let le=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",le)};Q.addEventListener("dispose",le),I.__depthDisposeCallback=le}I.__boundDepthTexture=Q}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Q=F.texture.mipmaps;Q&&Q.length>0?Ae(I.__webglFramebuffer[0],F):Ae(I.__webglFramebuffer,F)}else if(G){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),Se(I.__webglDepthbuffer[Q],F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}else{let Q=F.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Se(I.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(F,I,G){let Q=i.get(F);I!==void 0&&me(Q.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ue(F)}function N(F){let I=F.texture,G=i.get(F),Q=i.get(I);F.addEventListener("dispose",R);let le=F.textures,X=F.isWebGLCubeRenderTarget===!0,pe=le.length>1;if(pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),X){G.__webglFramebuffer=[];for(let he=0;he<6;he++)if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer[he]=[];for(let ie=0;ie<I.mipmaps.length;ie++)G.__webglFramebuffer[he][ie]=n.createFramebuffer()}else G.__webglFramebuffer[he]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer=[];for(let he=0;he<I.mipmaps.length;he++)G.__webglFramebuffer[he]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pe)for(let he=0,ie=le.length;he<ie;he++){let te=i.get(le[he]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&re(F)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let he=0;he<le.length;he++){let ie=le[he];G.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[he]);let te=r.convert(ie.format,ie.colorSpace),ee=r.convert(ie.type),ue=y(ie.internalFormat,te,ee,ie.colorSpace,F.isXRRenderTarget===!0),xe=se(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ue,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,G.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(G.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),q(n.TEXTURE_CUBE_MAP,I);for(let he=0;he<6;he++)if(I.mipmaps&&I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)me(G.__webglFramebuffer[he][ie],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ie);else me(G.__webglFramebuffer[he],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(I)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let he=0,ie=le.length;he<ie;he++){let te=le[he],ee=i.get(te),ue=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,ee.__webglTexture),q(ue,te),me(G.__webglFramebuffer,F,te,n.COLOR_ATTACHMENT0+he,ue,0),m(te)&&p(ue)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,Q.__webglTexture),q(he,I),I.mipmaps&&I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)me(G.__webglFramebuffer[ie],F,I,n.COLOR_ATTACHMENT0,he,ie);else me(G.__webglFramebuffer,F,I,n.COLOR_ATTACHMENT0,he,0);m(I)&&p(he),t.unbindTexture()}F.depthBuffer&&Ue(F)}function W(F){let I=F.textures;for(let G=0,Q=I.length;G<Q;G++){let le=I[G];if(m(le)){let X=_(F),pe=i.get(le).__webglTexture;t.bindTexture(X,pe),p(X),t.unbindTexture()}}}let J=[],ne=[];function $(F){if(F.samples>0){if(re(F)===!1){let I=F.textures,G=F.width,Q=F.height,le=n.COLOR_BUFFER_BIT,X=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(F),he=I.length>1;if(he)for(let te=0;te<I.length;te++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ie=F.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let te=0;te<I.length;te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[te]);let ee=i.get(I[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,G,Q,0,0,G,Q,le,n.NEAREST),c===!0&&(J.length=0,ne.length=0,J.push(n.COLOR_ATTACHMENT0+te),F.depthBuffer&&F.resolveDepthBuffer===!1&&(J.push(X),ne.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let te=0;te<I.length;te++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,pe.__webglColorRenderbuffer[te]);let ee=i.get(I[te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function se(F){return Math.min(s.maxSamples,F.samples)}function re(F){let I=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ae(F){let I=o.render.frame;u.get(F)!==I&&(u.set(F,I),F.update())}function ye(F,I){let G=F.colorSpace,Q=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||G!==gr&&G!==_s&&(mt.getTransfer(G)===_t?(Q!==Kn||le!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),I}function Ee(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=A,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=L,this.rebindTextures=Ke,this.setupRenderTarget=N,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=me,this.useMultisampledRTT=re}function K_(n,e){function t(i,s=_s){let r,o=mt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cf)return n.BYTE;if(i===lf)return n.SHORT;if(i===So)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===ff)return n.ALPHA;if(i===df)return n.RGB;if(i===Kn)return n.RGBA;if(i===mo)return n.DEPTH_COMPONENT;if(i===Ao)return n.DEPTH_STENCIL;if(i===kl)return n.RED;if(i===Wa)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===Vl)return n.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===Za)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Zl||i===$l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Zl)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===Kl||i===jl||i===Ql||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ch)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hh||i===uh||i===fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hh)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===ph||i===mh||i===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends ms{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,v=typeof XRWebGLBinding<"u",m=new Bf,p={},_=t.getContextAttributes(),y=null,x=null,b=[],M=[],R=new _e,S=null,w=new qt;w.viewport=new ut;let E=new qt;E.viewport=new ut;let T=[w,E],A=new bl,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=b[K];return Y===void 0&&(Y=new yo,b[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=b[K];return Y===void 0&&(Y=new yo,b[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=b[K];return Y===void 0&&(Y=new yo,b[K]=Y),Y.getHandSpace()};function D(K){let Y=M.indexOf(K.inputSource);if(Y===-1)return;let me=b[Y];me!==void 0&&(me.update(K.inputSource,K.frame,l||o),me.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let K=0;K<b.length;K++){let Y=M[K];Y!==null&&(M[K]=null,b[K].disconnect(Y))}C=null,P=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(y),h=null,d=null,f=null,s=null,x=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Se=null,Ae=null;_.depth&&(Ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?Ao:mo,Se=_.stencil?To:ys);let Ue={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new nn(d.textureWidth,d.textureHeight,{format:Kn,type:ui,depthTexture:new Ra(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new nn(h.framebufferWidth,h.framebufferHeight,{format:Kn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(K){for(let Y=0;Y<K.removed.length;Y++){let me=K.removed[Y],Se=M.indexOf(me);Se>=0&&(M[Se]=null,b[Se].disconnect(me))}for(let Y=0;Y<K.added.length;Y++){let me=K.added[Y],Se=M.indexOf(me);if(Se===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=M.length){M.push(me),Se=Ue;break}else if(M[Ue]===null){M[Ue]=me,Se=Ue;break}if(Se===-1)break}let Ae=b[Se];Ae&&Ae.connect(me)}}let L=new z,k=new z;function U(K,Y,me){L.setFromMatrixPosition(Y.matrixWorld),k.setFromMatrixPosition(me.matrixWorld);let Se=L.distanceTo(k),Ae=Y.projectionMatrix.elements,Ue=me.projectionMatrix.elements,Ke=Ae[14]/(Ae[10]-1),N=Ae[14]/(Ae[10]+1),W=(Ae[9]+1)/Ae[5],J=(Ae[9]-1)/Ae[5],ne=(Ae[8]-1)/Ae[0],$=(Ue[8]+1)/Ue[0],se=Ke*ne,re=Ke*$,ae=Se/(-ne+$),ye=ae*-ne;if(Y.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ye),K.translateZ(ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ae[10]===-1)K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Ee=Ke+ae,F=N+ae,I=se-ye,G=re+(Se-ye),Q=W*N/F*Ee,le=J*N/F*Ee;K.projectionMatrix.makePerspective(I,G,Q,le,Ee,F),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function O(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Y=K.near,me=K.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(me=m.depthFar)),A.near=E.near=w.near=Y,A.far=E.far=w.far=me,(C!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,P=A.far),A.layers.mask=K.layers.mask|6,w.layers.mask=A.layers.mask&3,E.layers.mask=A.layers.mask&5;let Se=K.parent,Ae=A.cameras;O(A,Se);for(let Ue=0;Ue<Ae.length;Ue++)O(Ae[Ue],Se);Ae.length===2?U(A,w,E):A.projectionMatrix.copy(w.projectionMatrix),q(K,A,Se)};function q(K,Y,me){me===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=go*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(K){return p[K]};let Z=null;function fe(K,Y){if(u=Y.getViewerPose(l||o),g=Y,u!==null){let me=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let Se=!1;me.length!==A.cameras.length&&(A.cameras.length=0,Se=!0);for(let N=0;N<me.length;N++){let W=me[N],J=null;if(h!==null)J=h.getViewport(W);else{let $=f.getViewSubImage(d,W);J=$.viewport,N===0&&(e.setRenderTargetTextures(x,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(x))}let ne=T[N];ne===void 0&&(ne=new qt,ne.layers.enable(N),ne.viewport=new ut,T[N]=ne),ne.matrix.fromArray(W.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(W.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(J.x,J.y,J.width,J.height),N===0&&(A.matrix.copy(ne.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Se===!0&&A.cameras.push(ne)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let N=f.getDepthInformation(me[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<me.length;N++){let W=me[N].camera;if(W){let J=p[W];J||(J=new Ca,p[W]=J);let ne=f.getCameraImage(W);J.sourceTexture=ne}}}}for(let me=0;me<b.length;me++){let Se=M[me],Ae=b[me];Se!==null&&Ae!==void 0&&Ae.update(Se,Y,l||o)}Z&&Z(K,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let de=new C0;de.setAnimationLoop(fe),this.setAnimationLoop=function(K){Z=K},this.dispose=function(){}}},Dr=new hn,eb=new ze;function tb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_f(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,Dr.copy(x),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),m.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(Dr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nb(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let M=e.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function u(_){let y=f();_.__bindingPointIndex=y;let x=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],x=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,R=x.length;M<R;M++){let S=Array.isArray(x[M])?x[M]:[x[M]];for(let w=0,E=S.length;w<E;w++){let T=S[w];if(h(T,M,w,b)===!0){let A=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],P=0;for(let D=0;D<C.length;D++){let B=C[D],V=v(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,A+P,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,x,b){let M=_.value,R=y+"_"+x;if(b[R]===void 0)return typeof M=="number"||typeof M=="boolean"?b[R]=M:b[R]=M.clone(),!0;{let S=b[R];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return b[R]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function g(_){let y=_.uniforms,x=0,b=16;for(let R=0,S=y.length;R<S;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,T=w.length;E<T;E++){let A=w[E],C=Array.isArray(A.value)?A.value:[A.value];for(let P=0,D=C.length;P<D;P++){let B=C[P],V=v(B),L=x%b,k=L%V.boundary,U=L+k;x+=k,U!==0&&b-U<V.storage&&(x+=b-U),A.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=x,x+=V.storage}}}let M=x%b;return M>0&&(x+=b-M),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Mh=class{constructor(e={}){let{canvas:t=jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=Lt;let M=0,R=0,S=null,w=-1,E=null,T=new ut,A=new ut,C=null,P=new Fe(0),D=0,B=t.width,V=t.height,L=1,k=null,U=null,O=new ut(0,0,B,V),q=new ut(0,0,B,V),Z=!1,fe=new zs,de=!1,K=!1,Y=new ze,me=new z,Se=new ut,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Ke(){return S===null?L:1}let N=i;function W(H,oe){return t.getContext(H,oe)}try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let oe="webgl2";if(N=W(oe,H),N===null)throw W(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let J,ne,$,se,re,ae,ye,Ee,F,I,G,Q,le,X,pe,he,ie,te,ee,ue,xe,Re,Te,Ne;function j(){J=new _y(N),J.init(),Re=new K_(N,J),ne=new dy(N,J,e,Re),$=new $_(N,J),ne.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),se=new Ey(N),re=new N_,ae=new J_(N,J,$,re,ne,Re,se),ye=new my(x),Ee=new yy(x),F=new C2(N),Te=new uy(N,F),I=new by(N,F,se,Te),G=new Sy(N,I,F,se),ee=new wy(N,ne,ae),he=new py(re),Q=new U_(x,ye,Ee,J,ne,Te,he),le=new tb(x,re),X=new O_,pe=new W_(J),te=new hy(x,ye,Ee,$,G,h,c),ie=new Y_(x,G,ne),Ne=new nb(N,se,ne,$),ue=new fy(N,J,se),xe=new My(N,J,se),se.programs=Q.programs,x.capabilities=ne,x.extensions=J,x.properties=re,x.renderLists=X,x.shadowMap=ie,x.state=$,x.info=se}j();let be=new Of(x,N);this.xr=be,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let H=J.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=J.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(H){H!==void 0&&(L=H,this.setSize(B,V,!1))},this.getSize=function(H){return H.set(B,V)},this.setSize=function(H,oe,ge=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=H,V=oe,t.width=Math.floor(H*L),t.height=Math.floor(oe*L),ge===!0&&(t.style.width=H+"px",t.style.height=oe+"px"),this.setViewport(0,0,H,oe)},this.getDrawingBufferSize=function(H){return H.set(B*L,V*L).floor()},this.setDrawingBufferSize=function(H,oe,ge){B=H,V=oe,L=ge,t.width=Math.floor(H*ge),t.height=Math.floor(oe*ge),this.setViewport(0,0,H,oe)},this.getCurrentViewport=function(H){return H.copy(T)},this.getViewport=function(H){return H.copy(O)},this.setViewport=function(H,oe,ge,ve){H.isVector4?O.set(H.x,H.y,H.z,H.w):O.set(H,oe,ge,ve),$.viewport(T.copy(O).multiplyScalar(L).round())},this.getScissor=function(H){return H.copy(q)},this.setScissor=function(H,oe,ge,ve){H.isVector4?q.set(H.x,H.y,H.z,H.w):q.set(H,oe,ge,ve),$.scissor(A.copy(q).multiplyScalar(L).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(H){$.setScissorTest(Z=H)},this.setOpaqueSort=function(H){k=H},this.setTransparentSort=function(H){U=H},this.getClearColor=function(H){return H.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(H=!0,oe=!0,ge=!0){let ve=0;if(H){let ce=!1;if(S!==null){let Le=S.texture.format;ce=Le===Vl||Le===zl||Le===Wa}if(ce){let Le=S.texture.type,He=Le===ui||Le===ys||Le===So||Le===To||Le===Ol||Le===Hl,We=te.getClearColor(),Ge=te.getClearAlpha(),et=We.r,nt=We.g,Ye=We.b;He?(g[0]=et,g[1]=nt,g[2]=Ye,g[3]=Ge,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=et,v[1]=nt,v[2]=Ye,v[3]=Ge,N.clearBufferiv(N.COLOR,0,v))}else ve|=N.COLOR_BUFFER_BIT}oe&&(ve|=N.DEPTH_BUFFER_BIT),ge&&(ve|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),te.dispose(),X.dispose(),pe.dispose(),re.dispose(),ye.dispose(),Ee.dispose(),G.dispose(),Te.dispose(),Ne.dispose(),Q.dispose(),be.dispose(),be.removeEventListener("sessionstart",Ot),be.removeEventListener("sessionend",Pi),mi.stop()};function Ce(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let H=se.autoReset,oe=ie.enabled,ge=ie.autoUpdate,ve=ie.needsUpdate,ce=ie.type;j(),se.autoReset=H,ie.enabled=oe,ie.autoUpdate=ge,ie.needsUpdate=ve,ie.type=ce}function we(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Me(H){let oe=H.target;oe.removeEventListener("dispose",Me),Ie(oe)}function Ie(H){De(H),re.remove(H)}function De(H){let oe=re.get(H).programs;oe!==void 0&&(oe.forEach(function(ge){Q.releaseProgram(ge)}),H.isShaderMaterial&&Q.releaseShaderCache(H))}this.renderBufferDirect=function(H,oe,ge,ve,ce,Le){oe===null&&(oe=Ae);let He=ce.isMesh&&ce.matrixWorld.determinant()<0,We=z1(H,oe,ge,ve,ce);$.setMaterial(ve,He);let Ge=ge.index,et=1;if(ve.wireframe===!0){if(Ge=I.getWireframeAttribute(ge),Ge===void 0)return;et=2}let nt=ge.drawRange,Ye=ge.attributes.position,dt=nt.start*et,wt=(nt.start+nt.count)*et;Le!==null&&(dt=Math.max(dt,Le.start*et),wt=Math.min(wt,(Le.start+Le.count)*et)),Ge!==null?(dt=Math.max(dt,0),wt=Math.min(wt,Ge.count)):Ye!=null&&(dt=Math.max(dt,0),wt=Math.min(wt,Ye.count));let Xt=wt-dt;if(Xt<0||Xt===1/0)return;Te.setup(ce,ve,We,ge,Ge);let It,Tt=ue;if(Ge!==null&&(It=F.get(Ge),Tt=xe,Tt.setIndex(It)),ce.isMesh)ve.wireframe===!0?($.setLineWidth(ve.wireframeLinewidth*Ke()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(ce.isLine){let je=ve.linewidth;je===void 0&&(je=1),$.setLineWidth(je*Ke()),ce.isLineSegments?Tt.setMode(N.LINES):ce.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else ce.isPoints?Tt.setMode(N.POINTS):ce.isSprite&&Tt.setMode(N.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let je=ce._multiDrawStarts,Ht=ce._multiDrawCounts,vt=ce._multiDrawCount,si=Ge?F.get(Ge).bytesPerElement:1,jr=re.get(ve).currentProgram.getUniforms();for(let ri=0;ri<vt;ri++)jr.setValue(N,"_gl_DrawID",ri),Tt.render(je[ri]/si,Ht[ri])}else if(ce.isInstancedMesh)Tt.renderInstances(dt,Xt,ce.count);else if(ge.isInstancedBufferGeometry){let je=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ht=Math.min(ge.instanceCount,je);Tt.renderInstances(dt,Xt,Ht)}else Tt.render(dt,Xt)};function Xe(H,oe,ge){H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=gn,H.needsUpdate=!0,Ec(H,oe,ge),H.side=ps,H.needsUpdate=!0,Ec(H,oe,ge),H.side=xn):Ec(H,oe,ge)}this.compile=function(H,oe,ge=null){ge===null&&(ge=H),p=pe.get(ge),p.init(oe),y.push(p),ge.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),H!==ge&&H.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),p.setupLights();let ve=new Set;return H.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Le=ce.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let We=Le[He];Xe(We,ge,ce),ve.add(We)}else Xe(Le,ge,ce),ve.add(Le)}),p=y.pop(),ve},this.compileAsync=function(H,oe,ge=null){let ve=this.compile(H,oe,ge);return new Promise(ce=>{function Le(){if(ve.forEach(function(He){re.get(He).currentProgram.isReady()&&ve.delete(He)}),ve.size===0){ce(H);return}setTimeout(Le,10)}J.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ze=null;function Rt(H){Ze&&Ze(H)}function Ot(){mi.stop()}function Pi(){mi.start()}let mi=new C0;mi.setAnimationLoop(Rt),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(H){Ze=H,be.setAnimationLoop(H),H===null?mi.stop():mi.start()},be.addEventListener("sessionstart",Ot),be.addEventListener("sessionend",Pi),this.render=function(H,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(oe),oe=be.getCamera()),H.isScene===!0&&H.onBeforeRender(x,H,oe,S),p=pe.get(H,y.length),p.init(oe),y.push(p),Y.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),fe.setFromProjectionMatrix(Y,_i,oe.reversedDepth),K=this.localClippingEnabled,de=he.init(this.clippingPlanes,K),m=X.get(H,_.length),m.init(),_.push(m),be.enabled===!0&&be.isPresenting===!0){let Le=x.xr.getDepthSensingMesh();Le!==null&&du(Le,oe,-1/0,x.sortObjects)}du(H,oe,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(k,U),Ue=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ue&&te.addToRenderList(m,H),this.info.render.frame++,de===!0&&he.beginShadows();let ge=p.state.shadowsArray;ie.render(ge,H,oe),de===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=m.opaque,ce=m.transmissive;if(p.setupLights(),oe.isArrayCamera){let Le=oe.cameras;if(ce.length>0)for(let He=0,We=Le.length;He<We;He++){let Ge=Le[He];Dd(ve,ce,H,Ge)}Ue&&te.render(H);for(let He=0,We=Le.length;He<We;He++){let Ge=Le[He];Ld(m,H,Ge,Ge.viewport)}}else ce.length>0&&Dd(ve,ce,H,oe),Ue&&te.render(H),Ld(m,H,oe);S!==null&&R===0&&(ae.updateMultisampleRenderTarget(S),ae.updateRenderTargetMipmap(S)),H.isScene===!0&&H.onAfterRender(x,H,oe),Te.resetDefaultState(),w=-1,E=null,y.pop(),y.length>0?(p=y[y.length-1],de===!0&&he.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function du(H,oe,ge,ve){if(H.visible===!1)return;if(H.layers.test(oe.layers)){if(H.isGroup)ge=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(oe);else if(H.isLight)p.pushLight(H),H.castShadow&&p.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||fe.intersectsSprite(H)){ve&&Se.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Y);let He=G.update(H),We=H.material;We.visible&&m.push(H,He,We,ge,Se.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||fe.intersectsObject(H))){let He=G.update(H),We=H.material;if(ve&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),Se.copy(H.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Se.copy(He.boundingSphere.center)),Se.applyMatrix4(H.matrixWorld).applyMatrix4(Y)),Array.isArray(We)){let Ge=He.groups;for(let et=0,nt=Ge.length;et<nt;et++){let Ye=Ge[et],dt=We[Ye.materialIndex];dt&&dt.visible&&m.push(H,He,dt,ge,Se.z,Ye)}}else We.visible&&m.push(H,He,We,ge,Se.z,null)}}let Le=H.children;for(let He=0,We=Le.length;He<We;He++)du(Le[He],oe,ge,ve)}function Ld(H,oe,ge,ve){let ce=H.opaque,Le=H.transmissive,He=H.transparent;p.setupLightsView(ge),de===!0&&he.setGlobalState(x.clippingPlanes,ge),ve&&$.viewport(T.copy(ve)),ce.length>0&&Mc(ce,oe,ge),Le.length>0&&Mc(Le,oe,ge),He.length>0&&Mc(He,oe,ge),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Dd(H,oe,ge,ve){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ve.id]===void 0&&(p.state.transmissionRenderTarget[ve.id]=new nn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ji:ui,minFilter:Dt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Le=p.state.transmissionRenderTarget[ve.id],He=ve.viewport||T;Le.setSize(He.z*x.transmissionResolutionScale,He.w*x.transmissionResolutionScale);let We=x.getRenderTarget(),Ge=x.getActiveCubeFace(),et=x.getActiveMipmapLevel();x.setRenderTarget(Le),x.getClearColor(P),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Ue&&te.render(ge);let nt=x.toneMapping;x.toneMapping=vs;let Ye=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),p.setupLightsView(ve),de===!0&&he.setGlobalState(x.clippingPlanes,ve),Mc(H,ge,ve),ae.updateMultisampleRenderTarget(Le),ae.updateRenderTargetMipmap(Le),J.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let wt=0,Xt=oe.length;wt<Xt;wt++){let It=oe[wt],Tt=It.object,je=It.geometry,Ht=It.material,vt=It.group;if(Ht.side===xn&&Tt.layers.test(ve.layers)){let si=Ht.side;Ht.side=gn,Ht.needsUpdate=!0,Fd(Tt,ge,ve,je,Ht,vt),Ht.side=si,Ht.needsUpdate=!0,dt=!0}}dt===!0&&(ae.updateMultisampleRenderTarget(Le),ae.updateRenderTargetMipmap(Le))}x.setRenderTarget(We,Ge,et),x.setClearColor(P,D),Ye!==void 0&&(ve.viewport=Ye),x.toneMapping=nt}function Mc(H,oe,ge){let ve=oe.isScene===!0?oe.overrideMaterial:null;for(let ce=0,Le=H.length;ce<Le;ce++){let He=H[ce],We=He.object,Ge=He.geometry,et=He.group,nt=He.material;nt.allowOverride===!0&&ve!==null&&(nt=ve),We.layers.test(ge.layers)&&Fd(We,oe,ge,Ge,nt,et)}}function Fd(H,oe,ge,ve,ce,Le){H.onBeforeRender(x,oe,ge,ve,ce,Le),H.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ce.onBeforeRender(x,oe,ge,ve,H,Le),ce.transparent===!0&&ce.side===xn&&ce.forceSinglePass===!1?(ce.side=gn,ce.needsUpdate=!0,x.renderBufferDirect(ge,oe,ve,ce,H,Le),ce.side=ps,ce.needsUpdate=!0,x.renderBufferDirect(ge,oe,ve,ce,H,Le),ce.side=xn):x.renderBufferDirect(ge,oe,ve,ce,H,Le),H.onAfterRender(x,oe,ge,ve,ce,Le)}function Ec(H,oe,ge){oe.isScene!==!0&&(oe=Ae);let ve=re.get(H),ce=p.state.lights,Le=p.state.shadowsArray,He=ce.state.version,We=Q.getParameters(H,ce.state,Le,oe,ge),Ge=Q.getProgramCacheKey(We),et=ve.programs;ve.environment=H.isMeshStandardMaterial?oe.environment:null,ve.fog=oe.fog,ve.envMap=(H.isMeshStandardMaterial?Ee:ye).get(H.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&H.envMap===null?oe.environmentRotation:H.envMapRotation,et===void 0&&(H.addEventListener("dispose",Me),et=new Map,ve.programs=et);let nt=et.get(Ge);if(nt!==void 0){if(ve.currentProgram===nt&&ve.lightsStateVersion===He)return Nd(H,We),nt}else We.uniforms=Q.getUniforms(H),H.onBeforeCompile(We,x),nt=Q.acquireProgram(We,Ge),et.set(Ge,nt),ve.uniforms=We.uniforms;let Ye=ve.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Ye.clippingPlanes=he.uniform),Nd(H,We),ve.needsLights=G1(H),ve.lightsStateVersion=He,ve.needsLights&&(Ye.ambientLightColor.value=ce.state.ambient,Ye.lightProbe.value=ce.state.probe,Ye.directionalLights.value=ce.state.directional,Ye.directionalLightShadows.value=ce.state.directionalShadow,Ye.spotLights.value=ce.state.spot,Ye.spotLightShadows.value=ce.state.spotShadow,Ye.rectAreaLights.value=ce.state.rectArea,Ye.ltc_1.value=ce.state.rectAreaLTC1,Ye.ltc_2.value=ce.state.rectAreaLTC2,Ye.pointLights.value=ce.state.point,Ye.pointLightShadows.value=ce.state.pointShadow,Ye.hemisphereLights.value=ce.state.hemi,Ye.directionalShadowMap.value=ce.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Ye.spotShadowMap.value=ce.state.spotShadowMap,Ye.spotLightMatrix.value=ce.state.spotLightMatrix,Ye.spotLightMap.value=ce.state.spotLightMap,Ye.pointShadowMap.value=ce.state.pointShadowMap,Ye.pointShadowMatrix.value=ce.state.pointShadowMatrix),ve.currentProgram=nt,ve.uniformsList=null,nt}function Ud(H){if(H.uniformsList===null){let oe=H.currentProgram.getUniforms();H.uniformsList=Io.seqWithValue(oe.seq,H.uniforms)}return H.uniformsList}function Nd(H,oe){let ge=re.get(H);ge.outputColorSpace=oe.outputColorSpace,ge.batching=oe.batching,ge.batchingColor=oe.batchingColor,ge.instancing=oe.instancing,ge.instancingColor=oe.instancingColor,ge.instancingMorph=oe.instancingMorph,ge.skinning=oe.skinning,ge.morphTargets=oe.morphTargets,ge.morphNormals=oe.morphNormals,ge.morphColors=oe.morphColors,ge.morphTargetsCount=oe.morphTargetsCount,ge.numClippingPlanes=oe.numClippingPlanes,ge.numIntersection=oe.numClipIntersection,ge.vertexAlphas=oe.vertexAlphas,ge.vertexTangents=oe.vertexTangents,ge.toneMapping=oe.toneMapping}function z1(H,oe,ge,ve,ce){oe.isScene!==!0&&(oe=Ae),ae.resetTextureUnits();let Le=oe.fog,He=ve.isMeshStandardMaterial?oe.environment:null,We=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:gr,Ge=(ve.isMeshStandardMaterial?Ee:ye).get(ve.envMap||He),et=ve.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,nt=!!ge.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Ye=!!ge.morphAttributes.position,dt=!!ge.morphAttributes.normal,wt=!!ge.morphAttributes.color,Xt=vs;ve.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Xt=x.toneMapping);let It=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Tt=It!==void 0?It.length:0,je=re.get(ve),Ht=p.state.lights;if(de===!0&&(K===!0||H!==E)){let Un=H===E&&ve.id===w;he.setState(ve,H,Un)}let vt=!1;ve.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ht.state.version||je.outputColorSpace!==We||ce.isBatchedMesh&&je.batching===!1||!ce.isBatchedMesh&&je.batching===!0||ce.isBatchedMesh&&je.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&je.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&je.instancing===!1||!ce.isInstancedMesh&&je.instancing===!0||ce.isSkinnedMesh&&je.skinning===!1||!ce.isSkinnedMesh&&je.skinning===!0||ce.isInstancedMesh&&je.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&je.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&je.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&je.instancingMorph===!1&&ce.morphTexture!==null||je.envMap!==Ge||ve.fog===!0&&je.fog!==Le||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==he.numPlanes||je.numIntersection!==he.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==nt||je.morphTargets!==Ye||je.morphNormals!==dt||je.morphColors!==wt||je.toneMapping!==Xt||je.morphTargetsCount!==Tt)&&(vt=!0):(vt=!0,je.__version=ve.version);let si=je.currentProgram;vt===!0&&(si=Ec(ve,oe,ce));let jr=!1,ri=!1,ta=!1,kt=si.getUniforms(),gi=je.uniforms;if($.useProgram(si.program)&&(jr=!0,ri=!0,ta=!0),ve.id!==w&&(w=ve.id,ri=!0),jr||E!==H){$.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),kt.setValue(N,"projectionMatrix",H.projectionMatrix),kt.setValue(N,"viewMatrix",H.matrixWorldInverse);let qn=kt.map.cameraPosition;qn!==void 0&&qn.setValue(N,me.setFromMatrixPosition(H.matrixWorld)),ne.logarithmicDepthBuffer&&kt.setValue(N,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&kt.setValue(N,"isOrthographic",H.isOrthographicCamera===!0),E!==H&&(E=H,ri=!0,ta=!0)}if(ce.isSkinnedMesh){kt.setOptional(N,ce,"bindMatrix"),kt.setOptional(N,ce,"bindMatrixInverse");let Un=ce.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),kt.setValue(N,"boneTexture",Un.boneTexture,ae))}ce.isBatchedMesh&&(kt.setOptional(N,ce,"batchingTexture"),kt.setValue(N,"batchingTexture",ce._matricesTexture,ae),kt.setOptional(N,ce,"batchingIdTexture"),kt.setValue(N,"batchingIdTexture",ce._indirectTexture,ae),kt.setOptional(N,ce,"batchingColorTexture"),ce._colorsTexture!==null&&kt.setValue(N,"batchingColorTexture",ce._colorsTexture,ae));let xi=ge.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ee.update(ce,ge,si),(ri||je.receiveShadow!==ce.receiveShadow)&&(je.receiveShadow=ce.receiveShadow,kt.setValue(N,"receiveShadow",ce.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(gi.envMap.value=Ge,gi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&oe.environment!==null&&(gi.envMapIntensity.value=oe.environmentIntensity),ri&&(kt.setValue(N,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&V1(gi,ta),Le&&ve.fog===!0&&le.refreshFogUniforms(gi,Le),le.refreshMaterialUniforms(gi,ve,L,V,p.state.transmissionRenderTarget[H.id]),Io.upload(N,Ud(je),gi,ae)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(Io.upload(N,Ud(je),gi,ae),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&kt.setValue(N,"center",ce.center),kt.setValue(N,"modelViewMatrix",ce.modelViewMatrix),kt.setValue(N,"normalMatrix",ce.normalMatrix),kt.setValue(N,"modelMatrix",ce.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Un=ve.uniformsGroups;for(let qn=0,pu=Un.length;qn<pu;qn++){let rr=Un[qn];Ne.update(rr,si),Ne.bind(rr,si)}}return si}function V1(H,oe){H.ambientLightColor.needsUpdate=oe,H.lightProbe.needsUpdate=oe,H.directionalLights.needsUpdate=oe,H.directionalLightShadows.needsUpdate=oe,H.pointLights.needsUpdate=oe,H.pointLightShadows.needsUpdate=oe,H.spotLights.needsUpdate=oe,H.spotLightShadows.needsUpdate=oe,H.rectAreaLights.needsUpdate=oe,H.hemisphereLights.needsUpdate=oe}function G1(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(H,oe,ge){let ve=re.get(H);ve.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),re.get(H.texture).__webglTexture=oe,re.get(H.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:ge,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,oe){let ge=re.get(H);ge.__webglFramebuffer=oe,ge.__useDefaultFramebuffer=oe===void 0};let W1=N.createFramebuffer();this.setRenderTarget=function(H,oe=0,ge=0){S=H,M=oe,R=ge;let ve=!0,ce=null,Le=!1,He=!1;if(H){let Ge=re.get(H);if(Ge.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(N.FRAMEBUFFER,null),ve=!1;else if(Ge.__webglFramebuffer===void 0)ae.setupRenderTarget(H);else if(Ge.__hasExternalTextures)ae.rebindTextures(H,re.get(H.texture).__webglTexture,re.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let Ye=H.depthTexture;if(Ge.__boundDepthTexture!==Ye){if(Ye!==null&&re.has(Ye)&&(H.width!==Ye.image.width||H.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(H)}}let et=H.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(He=!0);let nt=re.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(nt[oe])?ce=nt[oe][ge]:ce=nt[oe],Le=!0):H.samples>0&&ae.useMultisampledRTT(H)===!1?ce=re.get(H).__webglMultisampledFramebuffer:Array.isArray(nt)?ce=nt[ge]:ce=nt,T.copy(H.viewport),A.copy(H.scissor),C=H.scissorTest}else T.copy(O).multiplyScalar(L).floor(),A.copy(q).multiplyScalar(L).floor(),C=Z;if(ge!==0&&(ce=W1),$.bindFramebuffer(N.FRAMEBUFFER,ce)&&ve&&$.drawBuffers(H,ce),$.viewport(T),$.scissor(A),$.setScissorTest(C),Le){let Ge=re.get(H.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge.__webglTexture,ge)}else if(He){let Ge=oe;for(let et=0;et<H.textures.length;et++){let nt=re.get(H.textures[et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+et,nt.__webglTexture,ge,Ge)}}else if(H!==null&&ge!==0){let Ge=re.get(H.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ge.__webglTexture,ge)}w=-1},this.readRenderTargetPixels=function(H,oe,ge,ve,ce,Le,He,We=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=re.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge){$.bindFramebuffer(N.FRAMEBUFFER,Ge);try{let et=H.textures[We],nt=et.format,Ye=et.type;if(!ne.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=H.width-ve&&ge>=0&&ge<=H.height-ce&&(H.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We),N.readPixels(oe,ge,ve,ce,Re.convert(nt),Re.convert(Ye),Le))}finally{let et=S!==null?re.get(S).__webglFramebuffer:null;$.bindFramebuffer(N.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(H,oe,ge,ve,ce,Le,He,We=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=re.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge)if(oe>=0&&oe<=H.width-ve&&ge>=0&&ge<=H.height-ce){$.bindFramebuffer(N.FRAMEBUFFER,Ge);let et=H.textures[We],nt=et.format,Ye=et.type;if(!ne.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.bufferData(N.PIXEL_PACK_BUFFER,Le.byteLength,N.STREAM_READ),H.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We),N.readPixels(oe,ge,ve,ce,Re.convert(nt),Re.convert(Ye),0);let wt=S!==null?re.get(S).__webglFramebuffer:null;$.bindFramebuffer(N.FRAMEBUFFER,wt);let Xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Qp(N,Xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,dt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Le),N.deleteBuffer(dt),N.deleteSync(Xt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,oe=null,ge=0){let ve=Math.pow(2,-ge),ce=Math.floor(H.image.width*ve),Le=Math.floor(H.image.height*ve),He=oe!==null?oe.x:0,We=oe!==null?oe.y:0;ae.setTexture2D(H,0),N.copyTexSubImage2D(N.TEXTURE_2D,ge,0,0,He,We,ce,Le),$.unbindTexture()};let X1=N.createFramebuffer(),q1=N.createFramebuffer();this.copyTextureToTexture=function(H,oe,ge=null,ve=null,ce=0,Le=null){Le===null&&(ce!==0?(xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ce,ce=0):Le=0);let He,We,Ge,et,nt,Ye,dt,wt,Xt,It=H.isCompressedTexture?H.mipmaps[Le]:H.image;if(ge!==null)He=ge.max.x-ge.min.x,We=ge.max.y-ge.min.y,Ge=ge.isBox3?ge.max.z-ge.min.z:1,et=ge.min.x,nt=ge.min.y,Ye=ge.isBox3?ge.min.z:0;else{let xi=Math.pow(2,-ce);He=Math.floor(It.width*xi),We=Math.floor(It.height*xi),H.isDataArrayTexture?Ge=It.depth:H.isData3DTexture?Ge=Math.floor(It.depth*xi):Ge=1,et=0,nt=0,Ye=0}ve!==null?(dt=ve.x,wt=ve.y,Xt=ve.z):(dt=0,wt=0,Xt=0);let Tt=Re.convert(oe.format),je=Re.convert(oe.type),Ht;oe.isData3DTexture?(ae.setTexture3D(oe,0),Ht=N.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(ae.setTexture2DArray(oe,0),Ht=N.TEXTURE_2D_ARRAY):(ae.setTexture2D(oe,0),Ht=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,oe.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,oe.unpackAlignment);let vt=N.getParameter(N.UNPACK_ROW_LENGTH),si=N.getParameter(N.UNPACK_IMAGE_HEIGHT),jr=N.getParameter(N.UNPACK_SKIP_PIXELS),ri=N.getParameter(N.UNPACK_SKIP_ROWS),ta=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,et),N.pixelStorei(N.UNPACK_SKIP_ROWS,nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let kt=H.isDataArrayTexture||H.isData3DTexture,gi=oe.isDataArrayTexture||oe.isData3DTexture;if(H.isDepthTexture){let xi=re.get(H),Un=re.get(oe),qn=re.get(xi.__renderTarget),pu=re.get(Un.__renderTarget);$.bindFramebuffer(N.READ_FRAMEBUFFER,qn.__webglFramebuffer),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,pu.__webglFramebuffer);for(let rr=0;rr<Ge;rr++)kt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,re.get(H).__webglTexture,ce,Ye+rr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,re.get(oe).__webglTexture,Le,Xt+rr)),N.blitFramebuffer(et,nt,He,We,dt,wt,He,We,N.DEPTH_BUFFER_BIT,N.NEAREST);$.bindFramebuffer(N.READ_FRAMEBUFFER,null),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ce!==0||H.isRenderTargetTexture||re.has(H)){let xi=re.get(H),Un=re.get(oe);$.bindFramebuffer(N.READ_FRAMEBUFFER,X1),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,q1);for(let qn=0;qn<Ge;qn++)kt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xi.__webglTexture,ce,Ye+qn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xi.__webglTexture,ce),gi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Un.__webglTexture,Le,Xt+qn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Un.__webglTexture,Le),ce!==0?N.blitFramebuffer(et,nt,He,We,dt,wt,He,We,N.COLOR_BUFFER_BIT,N.NEAREST):gi?N.copyTexSubImage3D(Ht,Le,dt,wt,Xt+qn,et,nt,He,We):N.copyTexSubImage2D(Ht,Le,dt,wt,et,nt,He,We);$.bindFramebuffer(N.READ_FRAMEBUFFER,null),$.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else gi?H.isDataTexture||H.isData3DTexture?N.texSubImage3D(Ht,Le,dt,wt,Xt,He,We,Ge,Tt,je,It.data):oe.isCompressedArrayTexture?N.compressedTexSubImage3D(Ht,Le,dt,wt,Xt,He,We,Ge,Tt,It.data):N.texSubImage3D(Ht,Le,dt,wt,Xt,He,We,Ge,Tt,je,It):H.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Le,dt,wt,He,We,Tt,je,It.data):H.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Le,dt,wt,It.width,It.height,Tt,It.data):N.texSubImage2D(N.TEXTURE_2D,Le,dt,wt,He,We,Tt,je,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,si),N.pixelStorei(N.UNPACK_SKIP_PIXELS,jr),N.pixelStorei(N.UNPACK_SKIP_ROWS,ri),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ta),Le===0&&oe.generateMipmaps&&N.generateMipmap(Ht),$.unbindTexture()},this.initRenderTarget=function(H){re.get(H).__webglFramebuffer===void 0&&ae.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?ae.setTextureCube(H,0):H.isData3DTexture?ae.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?ae.setTexture2DArray(H,0):ae.setTexture2D(H,0),$.unbindTexture()},this.resetState=function(){M=0,R=0,S=null,$.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var kf=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,U0=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,ib=`
  uniform float layer;
  ${U0}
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
`,N0=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,B0=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,sb=`
  uniform vec2 size;
  ${N0}
  ${B0}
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
`,O0=`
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
`,rb=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${kf}
  ${O0}
  ${B0}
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
`,ob=`
  ${kf}
  ${O0}
  ${U0}
  ${N0}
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
`,ab=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,cb=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${kf}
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
`,lb="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function hb(n,e,t){let i=new Ui,s=new xr,r=new Ve(new yt(2,2));r.frustumCulled=!1,i.add(r);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let u=[r.geometry],f={depthBuffer:!1,type:ui},d={...f,minFilter:Dt,magFilter:St};function h(A,C,P={}){let D=new bt({vertexShader:lb,fragmentShader:A,uniforms:C,defines:P,depthTest:!1,depthWrite:!1});return u.push(D),D}function g(A,C,P=!0,D=0){r.material=C,A.texture.generateMipmaps=P&&A.texture.minFilter===Dt,n.setRenderTarget(A,D),n.render(i,s)}let v=64,m=v.toFixed(1),p={value:0},_=new Ma(v,v,v,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=Bt;let y=h(ib,{layer:p},{SIZE:m});for(let A=0;A<v;A++)p.value=A,g(_,y,A===v-1,A);let x={value:_.texture},b=new nn(1024,704,f);g(b,h(sb,{noise:x,size:{value:new _e(1024,704)}})),u.push(_,b);let M=e*2,R=Math.round(e*1.17),S=new nn(M,R,d),w=new nn(M,R,{...d,format:Ws});g(w,h(ob,{noise:x,extent:{value:e}}));let E=h(rb,{noise:x,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),T=8;S.scissorTest=!0;for(let A=0;A<T;A++){let C=Math.floor(R*A/T);S.scissor.set(0,C,M,Math.floor(R*(A+1)/T)-C),g(S,E,A===T-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let A of u)A.dispose();return{clouds:S,surface:w,extent:e,users:0}}var Sh=new WeakMap;function ub(n){let e=Sh.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),Sh.delete(n))}function F0(n,e=new z){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var wh=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function fb(n,e=new z){let i=Math.floor(n/9.5),s=n-i*9.5,r=st.smoothstep(s,2,3.3)*(1-st.smoothstep(s,3.3,6.6)),[o,a]=wh[(i*2%wh.length+wh.length)%wh.length];return e.set(o,a,r)}function Th(n){let e=F0(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new z}},i=new bt({uniforms:t,vertexShader:ab,fragmentShader:cb,depthWrite:!1}),s=new Ve(new yt(2,2),i);s.name="Orbital sunrise",s.frustumCulled=!1,s.renderOrder=1e3;let r=new _e,o;s.onBeforeRender=c=>{c.getDrawingBufferSize(r);let l=r.x*r.y>7e5?1120:704,u=Sh.get(c);if(!(o&&u?.extent>=l)){if(!u||u.extent<l){let f=hb(c,l,l>704?96:64);u&&(u.clouds.dispose(),u.surface.dispose(),f.users=u.users),Sh.set(c,u=f)}o||u.users++,o=c,t.clouds.value=u.clouds.texture,t.surface.value=u.surface.texture}},i.addEventListener("dispose",()=>{o&&ub(o),o=null}),n.add(s);function a(c,l){let u=Number.isFinite(l?.dawn)?st.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),fb(c,t.strike.value)),t.night.value=1-st.smoothstep(u,.08,.4),F0(u,e)}return{update:a,sun:e}}function Ft(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Qe,l=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=H0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][d]);let g=H0(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function H0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new tt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){let v=u.getComponent(d,g);a.setComponent(d+f,g,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var bs=Math.PI*2,Do=461329,Ka=1579814,zf=662328,Ah=1127786,Pn=15115087,zi=16764291,ki=9391138,Ja=4275002,Rh=2301730,ja=15125937;function Nr(n){let e=new Map;function t(c,l,u,f=0,d=0,h=0){let g=u.index?u.toNonIndexed():u;g.translate(f,d,h);let v=g.attributes.position,m=new Fe(l),p=new Float32Array(v.count*3),_=new Float32Array(v.count*2);for(let y=0;y<v.count;y++)m.toArray(p,3*y),_[y*2]=(v.getX(y)+v.getZ(y)*.38)/95,_[y*2+1]=(v.getY(y)+v.getZ(y)*.19)/95;g.setAttribute("color",new tt(p,3)),g.setAttribute("uv",new tt(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,u,f,d,h){let g=new xt(u.map(([v,m])=>new _e(v,m)));t(c,l,new mn(g,{depth:d,bevelEnabled:h>0,bevelSegments:3,bevelThickness:h,bevelSize:h}),0,0,f-d-h)}function s(c,l,u,f,d=8){let h=new jn(u.map(g=>new z(...g)));t(c,l,new Hi(h,(u.length-1)*5,f,d))}function r(c,l,u,f,d,h,g,v=h,m=40){let p=new Mt(h,v,g,m).rotateX(Math.PI/2);t(c,l,p,u,f,d-g/2)}function o(c,l,u,f,d,h,g){t(c,l,new fn(h,g,8,h>25?56:28),u,f,d)}function a(c=!1){for(let[l,u]of e){let f=Ft(u),d=new Ve(f,l);if(n.add(d),c){let h=d.clone();h.scale.x=-1,n.add(h)}}e.clear()}return{cast:t,plate:i,wire:s,disc:r,rim:o,finish:a}}function z0(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let s=new li(t);return s.colorSpace=Lt,s.anisotropy=4,s}function db(){let n=z0(256,t=>{let i=t.createImageData(256,256),s=314;for(let r=0;r<i.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*bs/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Bt;let e=(t,i,s)=>new it({vertexColors:!0,metalness:t,roughness:i,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new jt({vertexColors:!0,color:new Fe(1.6,1.6,1.6)}),lamp:new jt({vertexColors:!0})}}function V0(n,e,t,i,s,r,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let f=u*bs/8,d=f+(a?1:-1)*bs/16,h=r*(u%2?.74:1),g=[h*Math.cos(f),h*Math.sin(f),0],v=[r*.29*Math.cos(d),r*.29*Math.sin(d),.4];c.push(0,0,r*.26,...a?g:v,...a?v:g)}let l=new Qe;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?zi:Pn,l,t,i,s)}}function pb(n,{metal:e,shell:t,edge:i}){let s=Nr(n),r=v=>[...v.slice(1).reverse().map(([m,p])=>[-m,p]),...v],o=v=>new _r(r(v).map(([m,p])=>new _e(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,p,_]of[[a,-27,zf,7],[c,-15,ja,7]]){let y=o(v);s.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let u=o(c).map(([v,m])=>[v*.944,m-12]);s.plate(t,Ka,[...u,[980,-1300],[-980,-1300]],0,21,5);let f=o(l).map(([v,m])=>[v*.94,m-3]);s.plate(t,395535,[...f,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,p,_,y,x]of[[a,0,-22,10,Do,t],[a,4,-14,2.7,zi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,ki,e],[c,3,-9,3.4,Pn,e],[c,5,-7,1.25,zi,e],[l,4,6,4,Ka,e],[l,0,9,1.1,ki,e]])s.wire(x,y,r(v).map(([b,M])=>[b,M+m,p]),_);s.wire(e,Pn,r(c).map(([v,m])=>[.944*v,m-12,2]),2.4),s.finish();let d=Nr(n),h=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,zf,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,p,_,y]of[[24,-29,25,Ka,t],[15,-14,13,ki,e],[10,-8,8,ja,t],[1,-5,3,zi,e],[0,-2,1,10344186,i],[20,-4,2,Pn,e],[39,-9,4,ki,e]])d.wire(y,_,h.map(([x,b],M)=>[x+v*Math.min(1,M/3),b,m-(M===0?32:0)]),p);d.wire(e,ki,g.map(([v,m])=>[v+18,m,-17]),12),d.wire(e,zi,g.map(([v,m])=>[v+16,m,-6]),3),d.wire(e,Pn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,Pn,702,-71,0,4,8,5,12),d.finish(!0)}function k0(n){let e=n==="attitude",t=n==="trim",i=z0(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;s.fillRect(-u/2,52*l,u,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,bs),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*bs/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=u?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),s.restore(),!e&&u&&s.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(n==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new jt({map:i,color:new Fe(1.65,1.65,1.65)})}function mb(n,{metal:e,shell:t,edge:i,lamp:s}){let r=Nr(n),o=k0("trim");function a(p,_,y,x){r.disc(t,Do,_,y,7,x+7,9,x+10),r.disc(e,ki,_,y,12,x+4,6,x+7),r.rim(e,zi,_,y,12,x+3,2.3),r.rim(e,Do,_,y,13,x,1.55);let b=new Ve(new Ni(x,64),p==="trim"?o:k0(p));return b.position.set(_,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);r.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,Pn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])r.disc(e,ki,p*_,y,5,4.3,5,5,12),r.disc(e,Do,p*_,y,5.4,2,1,2,6)}r.finish();let f=new pt,d=Nr(f);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,zi,0,0,4,4,3,5,16),d.finish();let h=f.clone();f.position.copy(l.position),h.position.copy(u.position),n.add(f,h);let g=Nr(n),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,ki,v,12,18,5),g.plate(e,zi,v,14,5,3),g.plate(t,Ka,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,Pn,m,12,16,5),g.plate(t,Ah,m,14,4,2);for(let p=0;p<3;p++){let _=364+28*p;g.disc(e,Do,_,-313,19,12,4,13,24),g.rim(e,Pn,_,-313,19,9.5,1.8),g.cast(s,16777215,new Jt(8,16,10).scale(1,1,.49),_,-313,19)}for(let[p,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Do,p,_,y+2,20,3,21),g.disc(e,ki,p,_,y+12,16,10,18);for(let x=0;x<20;x++){let b=bs*x/20;g.cast(e,Pn,new at(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),_+16.6*Math.sin(b),y+7)}g.rim(e,zi,p,_,y+12,15.5,1.4),g.disc(e,Pn,p,_,y+12.5,14.3,2),g.wire(e,ki,[[p-5,_+12,y+13],[p-2,_+5,y+13]],1)}return g.finish(!0),{needle:f,second:h,horizon:c}}function gb(n,{glove:e,metal:t}){let i=new z(278,42,10),s=new z(.61,-.51,.67).normalize(),r=new z(-.46,.65,.86).projectOnPlane(s).normalize(),o=new z().crossVectors(s,r),a=new ze().makeBasis(o,s,r).setPosition(i),c=(m,p,_=0)=>new z(Math.sin(_)*p,m,Math.cos(_)*p).applyMatrix4(a);function l(m,p,_,y=0,x=bs){let b=_.map(([R,S])=>new _e(S,R)),M=new Bi(b,Math.ceil(32*x/bs),y,x);n.cast(m,p,M.applyMatrix4(a))}let u=(m,p,_)=>n.wire(t,Pn,m.map(([y,x])=>c(y,x,p).toArray()),_,6);l(e,Ja,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,ja,d,-.44,.97);for(let m of[-.44,.53])u(d,m,1.25);l(e,ja,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,zf,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,Pn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let h=c(103,50.5);V0(n,t,h.x,h.y,h.z,14,new tn().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],x=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[_+5,p-1,-22],[_,p-4,-7],[_+4,p-8,7]];n.wire(e,Rh,x,y,12),n.cast(e,Ja,new Jt(y,12,8).scale(1,.98,1.2),...x[5]),n.wire(e,Ja,x.slice(1,5),y+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Rh,v,16,14),n.wire(e,Ja,v.slice(1,4),17.2,14),n.cast(e,Ja,new Jt(15.9,16,12),...v[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function xb(n,e){let{shell:t,glove:i,metal:s}=e,r=Nr(n);r.plate(t,Ka,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,ki,0,0,7,59,41,56),r.disc(t,Ah,0,0,21,51,15,60),r.rim(s,Pn,0,0,21,48.5,4.4),r.disc(i,Rh,0,0,22,44,6),r.rim(s,zi,0,0,22,43,1.3),V0(r,s,0,0,23,32),r.finish();let o=Nr(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Rh,a,2,20,9),o.plate(s,Pn,a,8,5,5),o.plate(t,Ah,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,Pn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,ja,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,zi,new Jt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Ah,new Jt(20,24,12).scale(1,.42,.76),234,98,-2),gb(o,e),o.finish(!0)}function G0(n){let e=new pt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new pt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=db();pb(e,i);let s=mb(e,i);xb(t,i),n.add(e);function r(o,a,c){let l=st.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*bs*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Y0={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Ph=n=>Object.freeze({...Y0,...n}),Qa=Ph({}),Br=n=>Ph({mode:"training",...n}),Ch=n=>Ph({mode:"rehearsal",...n}),Ih=n=>[n,n],W0=2,vb=["contain","outcome","solved"];function yb(n,e,t){let{label:i,slot:s}=n,r=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>Ph({mode:"evidence",live:t,receipt:r,counter:s,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(s!=="A"?{}:e===W0?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(r==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(r==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===W0?"":"A"});default:return Qa}}var X0={approved:Ih(Br({receipt:"Pending"})),pair:Ih(Br({receipt:"AB"})),extra:[Br({receipt:"AB",releasing:"C"}),Br({receipt:"AB",blocked:"C"})],queue:Ih(Br({held:"A",counter:"A",receipt:"Pending"}))},q0=Br({receipt:"A",counter:"A"}),_b=Br({receipt:"Empty",blocked:"A"});function bb(n,e){return n==="contain"?Ch({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?Ch({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?Ch({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?Ch({blocked:"B",counter:"A",receipt:"A"}):Qa}function Z0(n,e,t){let i=Ih(Qa),s=Qa,r=vb.includes(n);return r||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?yb(t[o],e?.row??1,!r):Qa),r&&(s=bb(n,e?.policy))):Object.hasOwn(X0,n)?i=X0[n]:n==="comparison"&&e?.choice&&(i=[q0,e.choice==="WITHDRAW"?_b:q0]),{wings:i,spine:s}}var Mb="ABC",$e={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},Xs=17,Eb=.42;function wb(n,e=new Float32Array(Xs)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[$e.gate]=n.blocked?0:n.held?Eb:1,e[$e.latch]=n.held?1:0,e[$e.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[$e.shown]=n.counter?1:0;for(let i=0;i<3;i++){let s=Mb[i];e[$e.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[$e.stamps+i]=t&&n.receipt.includes(s)?1:0);let r=i<2&&t&&n.receipt.includes(s);e[$e.travel+i]=r?3:n.releasing===s?2:n.held===s||n.retired===s?1:0,e[$e.clear+i]=n.retired===s?1:0}return e[$e.glow]=n.live?1:0,e[$e.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Ms=1.1,Sb=n=>n*n*(3-2*n);function $0(){let n=new Float32Array(Xs),e=new Float32Array(Xs),t=new Float32Array(Xs),i=new Float32Array(Xs),s=new Float32Array(Xs),r=null,o=null,a=Ms;function c(){let f=!1,d=!1;for(let g=0;g<3;g++){let v=n[$e.travel+g],m=e[$e.travel+g];Math.min(v,m)<1.5&&Math.max(v,m)>1.5&&(f=!0),Math.abs(v-m)>.01&&(d=!0)}let h=(g,v,m)=>{i[g]=v,s[g]=m};for(let g=0;g<Xs;g++)h(g,.1,.6);e[$e.gate]>n[$e.gate]?h($e.gate,0,.34):h($e.gate,f?.8:0,f?1:.46),e[$e.latch]>n[$e.latch]?h($e.latch,d?.62:.1,d?1:.5):h($e.latch,0,.3);for(let g=0;g<3;g++){let v=e[$e.lids+g]>n[$e.lids+g];h($e.lids+g,v?.04:.5,v?.46:.94);let m=Math.min(n[$e.travel+g],e[$e.travel+g])>=1.9;if(h($e.travel+g,m?0:.2,m?.42:.92),h($e.clear+g,.12,.84),g<2){let p=e[$e.stamps+g]>n[$e.stamps+g];h($e.stamps+g,p?.46:0,p?1:.46)}}}function l(f,d=!1){if(f===o&&!(d&&a<Ms))return!1;o=f;let h="";for(let v in Y0)h+=f[v]+"|";if(h===r&&!(d&&a<Ms))return!1;let g=r===null;return h!==r&&(n.set(t),wb(f,e),r=h,a=0,c()),(g||d)&&(t.set(e),a=Ms),!0}function u(f){if(a>=Ms)return!1;a=Math.min(Ms,a+Math.max(0,f));let d=a/Ms;for(let h=0;h<Xs;h++){let g=a>=Ms?1:Math.min(1,Math.max(0,(d-i[h])/(s[h]-i[h])));t[h]=g===1?e[h]:n[h]+(e[h]-n[h])*Sb(g)}return!0}return{aim:l,advance:u,values:t,settled:()=>a>=Ms}}var Bo=Math.PI*2,{lerp:on,smoothstep:Vi}=st,sc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function ec(n,e){let t=e<.5?0:3,i=e*2-t/3,s=1-i;return s*s*s*n[t]+3*s*i*(s*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var j0=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ei(n,e,t){let[i,s,r]=sc[n],o=ec(s,e),a=ec(r,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[ec(i,e),on(o,a,t),j0(n,e)+c]}var Uo=Math.atan(.57),Hr=Math.cos(Uo),Ys=Math.sin(Uo),Oo=.66,Qn=.74,No=n=>1.867+.57*n,Jf=No(Qn)+.1,qf=1.471,Yf=.1353,J0=.58,K0=1.205,ts=(n,e,t,i=0)=>({color:new Fe(n),metal:e,rough:t,kind:i}),Tb=0,Ab=1,Rb=2,Cb=3,Ib=4,ot=ts(14194239,.97,.25),Zt=ts(15908201,.97,.17),Mi=ts(9064232,.94,.34),es=ts(5922150,.9,.36),an=ts(659483,.35,.62),vn=ts(2830136,.84,.42),Pb=ts(663911,.1,.24),Vf=ts(14732192,.02,.36,Cb),Lb=ts(15983810,0,.5),Db={...Pb,kind:Ab},Q0={...Mi,kind:Ib},Dh={...ot,kind:Rb};function tc(n,{color:e,metal:t,rough:i,kind:s}){let r=n.attributes.position.count,o=new Float32Array(r*3),a=new Float32Array(r*3);for(let c=0;c<r*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=s;return n.setAttribute("color",new tt(o,3)),n.setAttribute("finish",new tt(a,3)),n.index||n.setIndex(Array.from({length:r},(c,l)=>l)),n}function Gf(n){let e=n.clone(),{position:t,normal:i,form:s}=e.attributes,r=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),s&&s.setW(o,s.getW(o)+8);for(let o=0;o<r.count;o+=3){let a=r.getX(o);r.setX(o,r.getX(o+1)),r.setX(o+1,a)}return e}function Fb(n){let{position:e}=n.attributes,{index:t}=n,i=new z,s=new z,r=new z,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),s.fromBufferAttribute(e,t.getX(a+1)).sub(i),r.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=s.cross(r).length()/2;return o}var nc=n=>{let e=Ft(n);for(let t of n)t.dispose();return e};function $t(n,e,t,i=.003){let s=n/2-i,r=e/2-i,o=new xt([[-s,-r],[s,-r],[s,r],[-s,r]].map(([a,c])=>new _e(a,c)));return new mn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function Gi(n,e,t,i=.004){let s=new xt(n.map(([r,o])=>new _e(r,o)));return new mn(s,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function Ub(n,e,t,i){let{position:s,normal:r}=n.attributes,o=new z;for(let a=0;a<s.count;a++)Math.abs(r.getZ(a))<.9||(o.set((s.getX(a)-e)*i,(s.getY(a)-t)*i,Math.sign(r.getZ(a))).normalize(),r.setXYZ(a,o.x,o.y,o.z));return n}function Fh(n,e=!1,t=!0){let i=n[0].length,s=[],r=[],o=[],a=n.map(_=>_.reduce((y,x)=>y.map((b,M)=>b+x[M]/i),[0,0,0])),c=e?1:i,l=e?i:1,u=0,f=a.map((_,y)=>u+=y?Math.hypot(..._.map((x,b)=>x-a[y-1][b])):0);for(let _=0;_<c;_++){let y=s.length/3;n.forEach((x,b)=>{let M=0;for(let R=0;R<=l;R++){let S=x[(_+R)%i],w=x[(_+R+1)%i];if(s.push(...S),r.push(f[b],M),M+=Math.hypot(S[0]-w[0],S[1]-w[1],S[2]-w[2]),b&&R){let E=y+b*(l+1)+R,T=E-l-1;o.push(T-1,T,E-1,E-1,T,E)}}})}let d=new z,h=new z,g=new z,v=(_,y)=>_.fromArray(s,y*3);if(v(d,o[0]),v(h,o[1]),v(g,o[2]),h.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(h).add(g).divideScalar(3).sub(new z(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let x=s.length/3;for(let R of n[_])s.push(...R),r.push(R[0],R[1]);v(d,x),v(h,x+1),v(g,x+2);let b=new z(...a[_]).sub(new z(...a[y])),M=h.clone().sub(d).cross(g.clone().sub(d)).dot(b)<0;for(let R=1;R<i-1;R++)o.push(x,x+(M?R+1:R),x+(M?R:R+1))}let p=new Qe;return p.setAttribute("position",new Pe(s,3)),p.setAttribute("uv",new Pe(r,2)),p.setIndex(o),p.computeVertexNormals(),p}var Zf=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*Bo/n),Math.sin(i*Bo/n))),Lh=(n,e=96,t=0,i=Bo)=>new Bi(n.map(([s,r])=>new _e(s,r)),e,t,i).rotateX(Math.PI/2),Or=(n,e,t,i,s,r=8)=>Array.from({length:r+1},(o,a)=>{let c=(i+(s-i)*a/r)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function ic(n,e){let t=new yt(n,e),{uv:i}=t.attributes;for(let s=0;s<i.count;s++)i.setXY(s,(i.getX(s)-.5)*n,(i.getY(s)-.5)*e);return t}var Nb={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function $f(n,e,t=.004){let i=e/6,s=e*.15;return nc(Nb[n].map(([r,o,a,c])=>{let l=Math.hypot(a-r,c-o)*i+s*.72;return new at(l,s,t).rotateZ(Math.atan2(c-o,a-r)).translate((r+a-4)*i/2,(o+c-6)*i/2,0)}))}var em=`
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
  }`,tm=`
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
  }`,Bb=`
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
  }`;function Wf(n,{exterior:e=!1,iris:t=!1}={}){let i=new it({vertexColors:!0});return(e||t)&&(i.side=xn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=s=>{s.uniforms.mood=n.mood,s.uniforms.aperture=n.aperture,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(Oo).toFixed(6)}, sinToe = ${Math.sin(Oo).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${Qn.toFixed(4)} * hand, ${Jf.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${em}
        ${tm}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${Bb}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var Uh=6;function Ob(n){return new bt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${Uh}];
      uniform vec3 runner[${Uh}];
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
      }`})}function Hb(n){return new bt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:xn,forceSinglePass:!0,vertexShader:`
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
      ${em}
      ${tm}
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
      }`})}function kb(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,s=(v,m,p)=>v.map((_,y)=>_+m[y]*p),r=v=>{let m=Math.hypot(...v)||1;return v.map(p=>p/m)},o=[0,1].map(v=>Array.from({length:97},(m,p)=>Ei(n,p/96,v)).flat());function a([v,m,p],_){let y=1/0;for(let x=3;x<_.length;x+=3){let b=v-_[x-3],M=m-_[x-2],R=p-_[x-1],S=_[x]-_[x-3],w=_[x+1]-_[x-2],E=_[x+2]-_[x-1],T=Math.min(1,Math.max(0,(b*S+M*w+R*E)/(S*S+w*w+E*E)));y=Math.min(y,(b-S*T)**2+(M-w*T)**2+(R-E*T)**2)}return Math.sqrt(y)}let c=[],l=[],u=[],f=[],d=0,h=null;for(let v=0;v<=t+1;v++){let m=Math.min(1,v/t),p=v>t,_=r(s(Ei(n,Math.min(1,m+.004),.5),Ei(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ei(n,m,.34);h&&(d+=p?i:Math.hypot(...s(y,h,-1))),h=y;let x=Math.max(4e-4,Math.hypot(...s(Ei(n,m,0),Ei(n,m,1),-1)));e.forEach((b,M)=>{let R=b<0?0:b>1?1:b,S=Ei(n,m,R),w,E;if(R!==b){let A=s(S,Ei(n,m,b<0?.3:.7),-1),C=A[0]*_[0]+A[1]*_[1]+A[2]*_[2];S=s(S,r(s(A,_,-C)),i)}p&&(S=s(S,_,i)),w=a(S,o[0])*(b<0||p?-1:1),E=a(S,o[1])*(b>1||p?-1:1);let T=c.length/3;if(c.push(...S),l.push(m,R),u.push(w,E,d,n+x),v<=t&&M<e.length-1){let A=T+e.length;f.push(T,T+1,A,A,T+1,A+1)}})}let g=new Qe;return g.setAttribute("position",new Pe(c,3)),g.setAttribute("uv",new Pe(l,2)),g.setAttribute("form",new Pe(u,4)),g.setIndex(f),g.computeVertexNormals(),g}function zb(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(u=>new Fe(u)),i=[],s=[],r=[],o=[],a=e.length,c=24;for(let u=0;u<=c;u++){let f=u/c;e.forEach((d,h)=>{let g=Ei(n,f,d),v=i.length/3;h>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(Ei(n,f,0)[1]-Ei(n,f,1)[1])),i.push(...g),s.push(f,d),r.push(...t[h].toArray()),u<c&&h<a-1&&o.push(v,v+1,v+a,v+a,v+1,v+a+1)})}let l=new Qe;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(s,2)),l.setIndex(o),l.computeVertexNormals(),tc(l,ts(16777215,.39,.3)),l.setAttribute("color",new Pe(r,3)),l}function Vb(){let n=[];for(let e of[-1,1])sc.forEach(([t,i],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*o/(r-1);n.push({x:e*ec(t,a),y:ec(i,a),z:j0(s,a)-1.6,sign:e,feather:s,t:a})}});return n}var qs=(n,e,t=0,i=0,s=0)=>n.rotateZ(Uo).translate(e+t*Hr-i*Ys,No(e)+t*Ys+i*Hr,s);function Xf(n,e,t,i=!1,s=!1){let r=(o,a,c)=>n.map(([l,u])=>{let f=a?Qn+u/Math.tan(Oo)+l*Ys+c:o;return[f-l*Ys,No(f)+l*Hr,u]});return Fh([r(e,i,.021),r(t,s,-.021)])}var Fo=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function Gb(n,e){let t=h=>h.rotateY(-Oo).translate(Qn,Jf,0);for(let[h,g,v,m,p]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,x)=>n(y,Xf(x,h,g,v,m));_(vn,Fo(.043,.008,-.046)),_(Mi,Fo(.021,-.046,-.064)),_(an,Fo(.03,.0105,.004));for(let y of[-.0385,.0385])_(ot,Zf(8,(x,b)=>[y+.0078*x,.0115+.0078*b])),_(Zt,Fo(y*.56+.0022,.0135,.008,y*.56-.0022));e(Xf(Fo(.0046,.015,.008),h,g,v,m),12906751,p),e(Xf(Fo(.0125,.013,.008),h,g,v,m),2066120,p)}for(let h=0;h<26;h++){let g=.16+h*.044;Math.abs(g-Qn)>.075&&n(h%4?Mi:Zt,qs(new at(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-Qn)>.075&&n(h%4?Mi:Zt,qs(new at(.0036,.0085,.004),g,0,-.0285,.012))}for(let h of[.175,.385,1.12,1.235]){n(ot,qs($t(.026,.112,.088,.004),h,0,0,-.022));for(let g of[-.047,.047])n(Zt,qs(new Mt(.0065,.0075,.008,10).rotateX(Math.PI/2),h,0,g,.025))}let i=(h,g,v=80)=>n(h,t(Lh(g,v)));i(es,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(ot,Or(.3855,.064,.019,-62,198,11)),i(an,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(Zt,Or(.3605,.0625,.003,-20,200,4)),i(Db,[[.358,.061],[.318,.061]]),i(Zt,Or(.3158,.0625,.0028,-20,200,4)),i(an,[[.3135,.061],[.313,.05],[.3105,.05]]),i(ot,Or(.3042,.056,.009,10,232,7)),i(Mi,[[.2995,.052],[.2995,.017]]),i(an,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(es,[[.2995,-.017],[.2995,-.078]],56),i(ot,Or(.3065,-.082,.0095,130,340,5),56),i(vn,[[.314,-.088],[.366,-.09]],56),i(ot,Or(.374,-.09,.0125,178,388,5),56);for(let h=0;h<16;h++){let g=Bo*(h+.5)/16,v=h%2===0;n(v?ot:Mi,t($t(.017,v?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),v&&n(Zt,t(new Mt(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let s=176*Math.PI/180;n(vn,t(Lh([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-s/2,s)));for(let h of[-.036,.036])n(ot,t(Lh(Or(.445,h,.0058,-100,190,5),48,-s/2,s)));for(let h of[-1,1]){let g=(v,m,p,_)=>n(v,t(new Mt(m,m,p,28).rotateX(Math.PI/2).translate(h*.431,0,_)));g(es,.046,.15,-.004),g(ot,.049,.012,.058),g(vn,.036,.012,.072),g(Zt,.025,.014,.078),g(an,.01,.016,.0785),g(ot,.04,.012,-.082)}n(vn,$t(.15,.058,.29,.006).translate(Qn,1.914,-.055)),n(ot,$t(.158,.012,.296,.003).translate(Qn,1.944,-.055));let r=(h,g,v,m,p)=>n(h,$t(g,v,m,.004).translate(Qn,1.9,p));r(ot,.316,.082,.034,.098),r(vn,.3,.066,.012,.112),r(an,.196,.034,.004,.1185);for(let h=-4;h<=4;h++)n(h%4?Mi:Zt,new at(.0026,h%4?.007:.012,.003).translate(Qn+h*.0195,1.9245,.119));let o=(h,g,v,m,p,_,y,x=.003)=>n(h,qs($t(g,v,m,x),qf,p,_,y));o(vn,.436,.196,.094,0,0,-.034,.008),o(an,.404,.16,.006,0,0,.0165,.001);for(let h of[-.0855,.0855])o(ot,.44,.021,.052,0,h,.042,.005),o(Mi,.42,.008,.03,0,h*.86,.036);for(let h of[-.2095,.2095])o(ot,.021,.18,.052,h,0,.042,.005);for(let h of[-Yf/2,Yf/2])o(Mi,.0105,.15,.034,h,0,.036);for(let h of[-1,1])for(let g of[-1,1])o(Zt,.056,.012,.084,h*.196,g*.0995,.034,.003),o(Zt,.012,.052,.084,h*.2235,g*.0795,.034,.003);let a=Lh([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(ot,qs(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(es,Gi([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(ot,Gi([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(Dh,Gi([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(h,g,v,m,p)=>n(h,$t(g,v,m,.003).rotateZ(-.34).translate(.236,2.137,p));l(ot,.184,.072,.016,.016),l(an,.168,.056,.006,.0235),n(vn,qs($t(.044,.062,.07,.004),.5,0,.071,.012)),n(ot,qs(new Mt(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let u=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],f=new jn(u.map(h=>new z(...h))),d=(h,g,v,m,p)=>n(h,Fh(f.getPoints(28).map((_,y)=>{let x=f.getTangent(y/28),b=Math.hypot(x.x,x.y),M=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([R,S])=>[_.x-x.y/b*(g*R*M+m*M),_.y+x.x/b*(g*R*M+m*M),_.z+v*S+p])})));d(vn,.04,.034,0,0),d(ot,.0062,.0062,.036,.028),d(Mi,.0052,.0052,-.037,.026),n(vn,Gi([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(ot,Gi([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(Dh,Gi([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let h=0;h<sc.length;h++){let g=(v,m,p,_,y,x)=>n(v,Fh(Array.from({length:4},(b,M)=>Zf(14,(R,S)=>{let w=.5-.5*R*x,E=Math.max(0,1-R*R),T=Ei(h,on(m,p+_*E,M/3),w);return[T[0],T[1],T[2]+S*y*(1-.25*M/3)]})),!0));g(ot,0,.034,.03,.018,1.16),g(Mi,.03,.044,.034,.0145,1.11),g(Zt,.04,.046,.036,.0175,1.17)}}function Wb(n,e){n(es,Gi([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(ot,Gi([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(vn,Gi([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(Q0,ic(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new Qe;c.setAttribute("position",new Pe(a.flat(),3)),c.setAttribute("uv",new Pe(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],s=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=u=>o<0?u:u.reverse();t(ot,c([i,s,a]));let l=(u,f,d,h)=>{let g=[0,1,2].map(v=>i[v]*u+s[v]*f+a[v]*d);return[g[0]+o*h*.75,g[1],g[2]+h*.65]};t(vn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(ot,c([a,s,[0,1.845,.2],[o*.146,1.845,.06]])),t(es,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(Zt,Fh([[...i,.0032],[...s,.0065]].map(([o,a,c,l])=>Zf(8,(u,f)=>[o+u*l,a,c+f*l])),!0));let r=(o,a,c,l,u,f,d=.004)=>n(o,$t(a,c,l,d).translate(0,u,f));r(ot,.252,.386,.11,2.031,.098,.008),r(vn,.222,.358,.01,2.031,.1535),r(ot,.206,.342,.006,2.031,.1575,.002),r(an,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(Dh,ic(.0615,.19).translate(o*.0625,1.968,.1625)),n(ot,$t(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(ot,$t(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(Dh,ic(.03,.118).translate(o*.0785,2.133,.1625)),n(ot,$t(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new at(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new at(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(ot,Gi([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(Zt,new Mr(.017).scale(1,1.35,1).translate(0,2.304,.034))}function Xb(n,e){let t=(r,o,a,c)=>n(r,new Mt(o,o,a,72).translate(0,c,0)),i=(r,o,a,c)=>n(r,new fn(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),s=(r,o,a,c)=>e(new fn(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),r,5);t(an,1.6,.085,.0425),t(ot,1.571,.025,.095),t(vn,1.54,.188,.201),t(ot,1.552,.035,.311),t(es,1.523,.045,.35),t(an,1.42,.045,.369),t(vn,1.025,.016,.397);for(let[r,o,a,c]of[[1.539,.012,.26,an],[1.493,.011,.373,Zt],[1.387,.008,.392,ot],[.97,.009,.406,ot],[.26,.012,.406,ot],[1.538,.014,.28,Mi],[1.52,.009,.365,Zt]])i(c,r,o,a);for(let[r,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])s(r,o,a,c);for(let r=0;r<64;r++){let o=Bo*r/64,a=Math.sin(o),c=Math.cos(o);n(r%4?es:ot,new at(.018,.008,r%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(r%4)&&(n(an,new at(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new at(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(es,.21,.044,.426),e(new Mt(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Mt(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function qb(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],s=[],r=[],o=[],a=[],c=[],l=new Fe,u=new Fe(7041152),f=new Fe(15775074);for(let h of[-1,1])for(let g=0;g<8;g++)for(let v=0;v<=t;v++)n.forEach((m,p)=>{let _=i.length/3,y=on(.31,.336,v/t),x=(g+Math.min(m,1))*Bo/8;if(i.push(h*(Qn+y*Math.cos(x)*Math.cos(Oo)),Jf+y*Math.sin(x),y*Math.cos(x)*Math.sin(Oo)),s.push(g,m,Math.pow(v/t,.8),p?0:.0042),l.copy(p<3?f:u).multiplyScalar(e[p]).toArray(r,_*3),o.push(.93,p<3?.2:.37,Tb),a.push(v/t*.3,m*.11),v<t&&p<n.length-1){let b=_+n.length;c.push(_,b,_+1,b,b+1,_+1)}});let d=new Qe;return d.setAttribute("position",new Pe(i,3)),d.setAttribute("normal",new Pe(i.map((h,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Pe(a,2)),d.setAttribute("color",new Pe(r,3)),d.setAttribute("finish",new Pe(o,3)),d.setAttribute("blade",new Pe(s,4)),d.setIndex(c),d}function Yb(n){let e={report:[[Vf,new yr(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[ot,new Mt(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[ot,new Jt(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[vn,$t(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[ot,$t(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[Zt,Ub(Gi([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Zt,new Mt(.015,.015,.034,18).rotateX(Math.PI/2)],[an,new Mt(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[Zt,$t(.046,.044,.02,.005)],[an,new at(.004,.03,.003).translate(0,0,.0095)]],lid:[[ot,$t(.1195,.146,.009,.003).translate(0,-.073,0)],[Q0,ic(.104,.128).translate(0,-.073,.0049)],[vn,ic(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[Zt,new Mt(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[es,$t(.06,.03,.15,.003).translate(0,0,-.08)],[ot,$t(.152,.062,.014,.003)],[an,$t(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[ot,$t(.108,.015,.014,.004).translate(.05,0,0)],[Zt,new Mt(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[ot,new Mt(.0275,.0275,.007,24).rotateX(Math.PI/2)],[Vf,new Ni(.0235,24).translate(0,0,.0037)],[an,$f(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[Zt,$t(.102,.126,.01,.003)],[Vf,$t(.09,.114,.006,.002).translate(0,0,.0045)],[an,$f(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,nc(a.map(([c,l])=>tc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),s=new Aa(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);s.perObjectFrustumCulled=!1,s.sortObjects=!1;let r={};for(let[o,a]of t)r[o]=s.addGeometry(a),a.dispose();return s.boundingSphere=new $n(new z(0,2.2,0),2.2),s.geometry.addEventListener("dispose",function o(){s.geometry.removeEventListener("dispose",o),s.dispose()}),{batch:s,make:o=>s.addInstance(r[o])}}function Nh(n,{exterior:e=!1}={}){let t=new pt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:Uh},()=>new _e(1,0)),s=Array.from({length:Uh},()=>new z),r={mood:{value:new z(.5,0,0)},aperture:{value:new _e(.306,.306)},breath:{value:new _e},level:{value:i},runner:{value:s}},o=[],a=[],c=O=>(q,Z)=>O.push(tc(Z,q)),l=O=>(q,Z,fe)=>{let de=q.index?q:tc(q,an),K=de.attributes.position.count,Y=new Fe(Z),me=new Float32Array(K*3);for(let Se=0;Se<me.length;Se+=3)Y.toArray(me,Se);de.setAttribute("color",new tt(me,3)),de.setAttribute("channel",new Pe(new Float32Array(K).fill(fe),1)),de.deleteAttribute("finish"),de.deleteAttribute("normal"),O.push(de)},u=[],f=[];if(Gb(c(u),l(f)),e)for(let O=0;O<sc.length;O++)u.push(zb(O));for(let O of u)o.push(Gf(O),O);for(let O of f){let q=Gf(O);q.attributes.channel.array.fill(O.attributes.channel.getX(0)+2),a.push(q,O)}Wb(c(o),l(a)),e||Xb(c(o),l(a));for(let O of[-Qn,Qn])for(let[q,Z]of[["A",-1],["B",1]])o.push(tc($f(q,.034).translate(O+Z*.126,1.9,.119),Lb));let d=o.filter(O=>Fb(O)>.035),h=o.filter(O=>!d.includes(O)),g=d.reduce((O,q)=>O+q.index.count,0),v=new Ve(nc([...d,...h]),Wf(r,{exterior:e})),m=O=>v.geometry.setDrawRange(0,O);if(v.onBeforeShadow=()=>m(g),v.onAfterShadow=()=>m(1/0),v.onBeforeRender=(O,q,Z)=>m(Z.parent||e?1/0:g),v.onAfterRender=()=>m(1/0),t.add(v),t.add(new Ve(nc(a),Ob(r))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let O=sc.length-1;O>=0;O--){let q=kb(O);p.push(Gf(q),q)}let _=new Ve(nc(p),Hb(r)),y=new Ve(qb(),Wf(r,{iris:!0}));t.add(y,_);let{batch:x,make:b}=Yb(Wf(r));t.add(x);let M=[-1,1,0].map(O=>({sign:O,motion:$0(),reports:[...O?"ABC":"AB"].map(q=>[b("report"),b("tag"+q)]),latch:b("latch"),stamps:["A","B"].map(q=>b("stamp"+q)),lids:O?[0,1,2].map(()=>b("lid")):[b("lid")],bead:O?b("bead"):null,bar:O?null:b("bar"),tray:O?null:b("tray")})),R=new ze,S=new z,w=new z,E=new tn,T=new hn;function A(O,q,Z,fe,de=0,K=0,Y=1){x.setVisibleAt(O,Y>.002),!(Y<=.002)&&(E.setFromEuler(T.set(K,0,de,"ZYX")),x.setMatrixAt(O,R.compose(S.set(q,Z,fe),E,w.setScalar(Y))))}function C({sign:O,reports:q,latch:Z,stamps:fe,lids:de,bead:K},Y){let me=O*Uo,Se=O<0?0:1,Ae=(ne,$,se,re,ae,ye=0,Ee=0,F=1)=>A(ne,O*($+se*Hr-re*Ys),No($)+se*Ys+re*Hr,ae,me+O*ye,Ee,F);r.aperture.value.setComponent(Se,on(0,.306,Y[$e.gate]));let Ue=1.62*(1-Y[$e.latch]),Ke=O<0?Math.PI:0;T.set(0,Ke,0),x.setMatrixAt(Z,R.compose(S.set(O*(.5-.095*Ys),No(.5)+.095*Hr,.075),E.setFromEuler(T.set(0,Ke,Uo+Ue,"YXZ")),w.setScalar(1))),A(K,O*Qn+Y[$e.counter]*.076,1.9,on(.106,.124,Y[$e.shown]));for(let ne=0;ne<3;ne++){let $=O*(ne-1)*Yf,se=Y[$e.lids+ne];if(Ae(de[ne],qf,$,.0725,.066,0,-2.55*se),ne>1)continue;let re=Y[$e.stamps+ne],ae=1-re;Ae(fe[ne],qf,$,.17*ae,.03+.13*ae,0,-.7*ae,Vi(re,0,.35))}let N=s[Se?0:2];N.y=0;for(let ne=0;ne<3;ne++){let $=Y[$e.travel+ne],se=Y[$e.clear+ne],re=$<1?on(.13,J0,$):$<2?on(J0,K0,$-1):on(K0,1.35,$-2),ae=Vi($,.02,.22)*(1-Vi($,2.5,2.95)),ye=Vi(se,0,.45),Ee=Vi(se,.3,1),F=O*on(re-.05*Ys*ye,.236,Ee),I=on(No(re)+.06*ye,2.137,Ee),G=.075+.075*ye*(1-Ee)+.012*Ee;A(q[ne][0],F,I,G,O*on(Uo,-.34,Ee),0,ae),A(q[ne][1],F,I,G+.0355,0,0,ae),ae>.1&&!se&&(N.x=re/Hr,N.y=ae)}let W=on(.1,1,Y[$e.glow]),J=Se?0:2;i[J].set(W,Y[$e.dash]),i[J+1].set(W*on(.03,1,Vi(Y[$e.gate],.05,.9)),Y[$e.dash]),s[J+1].copy(N)}function P({reports:O,latch:q,stamps:Z,lids:fe,bar:de,tray:K},Y,me){A(K,.163,1.768,.1,.57,0,me),A(fe[0],0,2.133+.0635,.186,0,-2.6*Math.max(Y[$e.lids],Y[$e.lids+1]),.86);let Ae=.74*(1-Y[$e.latch]);A(q,-.078,1.846,.198,Math.PI/2+Ae,0,.82*me),A(de,.054,2.026,.176,on(Math.PI,Math.PI/2,Y[$e.gate]),0,me);for(let Ue=0;Ue<2;Ue++){let Ke=Y[$e.stamps+Ue],N=1-Ke;A(Z[Ue],0,2.133+.15*N,.17+.11*N,0,-.7*N,.86*Vi(Ke,0,.35));let W=Y[$e.travel+Ue],J=Y[$e.clear+Ue],ne=W<1?on(1.85,1.922,W):W<2?on(1.922,2.045,W-1):on(2.045,2.13,W-2),$=.82*Vi(W,.1,.8)*(1-Vi(W,2.4,2.9)),se=Vi(J,0,.45),re=Vi(J,.3,1),ae=.163*re,ye=.205+.06*se*(1-re)-.058*re;A(O[Ue][0],ae,on(ne,1.768,re),ye,Math.PI/2-1*re,0,$),A(O[Ue][1],ae,on(ne,1.768,re),ye+.0355*.82,0,0,$)}i[4].set(me*Y[$e.glow]*.95+.05,Y[$e.dash])}let D,B,V;function L(O,q,Z,fe,de=!1){let K=D===void 0?0:Math.max(0,O-D);if(D=O,q!==B||Z!==V){B=q,V=Z;let{wings:Y,spine:me}=Z0(q.scene,q,Z);M[0].host=Y[0],M[1].host=Y[1],M[2].host=me}for(let Y of M){let me=Y.motion.aim(Y.host,de),Se=Y.motion.advance(K);!me&&!Se||(Y.sign?C(Y,Y.motion.values):P(Y,Y.motion.values,Y.host.mode==="idle"?0:1))}fe&&r.mood.value.set(fe.dawn,fe.alert,fe.homing),r.breath.value.set(de?0:O,de?0:.0035)}L(0,{scene:"deck"});let k={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},U=()=>M.every(O=>O.motion.settled());return{update:L,perches:Vb(),settled:U,lens:k}}var Ho=[-1,1],Zs=(n,e=.54,t=.33)=>new it({color:n,metalness:e,roughness:t}),Kf=(n,e)=>new jt({color:new Fe(n).multiplyScalar(e)});function Zb(n){let e=new Map;function t(o,a,c=0,l=0,u=0,f=0){f&&a.rotateZ(f),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new Qe,l=a.reduce((p,_)=>p+_.attributes.position.count,0),u=a.reduce((p,_)=>p+(_.index?.count??_.attributes.position.count),0),f=l>65535?new Uint32Array(u):new Uint16Array(u),d=new Float32Array(l*3),h=new Float32Array(l*3),g=new Float32Array(l*2),v=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*v),h.set(p.attributes.normal.array,3*v),g.set(p.attributes.uv.array,2*v);let _=p.index?.count??p.attributes.position.count;for(let y=0;y<_;y++)f[m++]=v+(p.index?p.index.array[y]:y);v+=p.attributes.position.count,p.dispose()}c.setIndex(new tt(f,1)),c.setAttribute("position",new tt(d,3)),c.setAttribute("normal",new tt(h,3)),c.setAttribute("uv",new tt(g,2)),n.add(new Ve(c,o))}e.clear()}function s(o,a,c,l,...u){t(o,new at(a,c,l),...u)}function r(o,a,c,l,u){t(o,new mn(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:i}}function $b(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Yt(e,128,128);s.magFilter=St,s.minFilter=Dt,s.wrapS=s.wrapT=Bt,s.generateMipmaps=!0,s.needsUpdate=!0;let r=Zs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function Bh(n,e){let t=new xt;function i([s,r,o,a,c,l],u){let f=u?1:-1;u?t.lineTo(f*s,-3.06):t.moveTo(f*s,-3.06),t.lineTo(f*r,-.28),t.quadraticCurveTo(f*o,.59,f*a,1.05),t.lineTo(f*c,l-.16),t.quadraticCurveTo(f*(c-.28),l,f*(c-.65),l),t.lineTo(-f*(c-.65),l),t.quadraticCurveTo(-f*(c-.28),l,-f*c,l-.16),t.lineTo(-f*a,1.05),t.quadraticCurveTo(-f*o,.59,-f*r,-.28),t.lineTo(-f*s,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function Jb(n){let e=new xt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new _e(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new Rn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function nm(n){let e=new pt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:s,finish:r}=Zb(e),o=Zs(330774,.28,.64),a=Zs(1516340),c=Zs(2372426,.49,.39),l=$b(),u=Zs(730712,.42,.25),f=Zs(14722140,.68,.25),d=Zs(9589549,.61),h=Zs(15128506,.28),g=Kf(16756048,4.7),v=Kf(16750142,1.55),m=Kf(7333631,1.65),p=T=>new xt(T.map(([A,C])=>new _e(A,C))),_=T=>[8+T,8+T,8+T,7.28+T,2.4+T*.32,4+T],y=T=>[10.94+T,10.16+T,9.93+T,9.45+T,6.6+T,5.11+T],x=(T,A,C,P,D,B,V)=>s(T,Bh(A(C),A(P)),D,B,V),b=new pt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),Nh(b,{exterior:!0}),s(a,Bh(_(.75),y(.2)),-.85,21.3,.07),s(l,Bh(_(.21),y(.04)),.05,.98,.055),s(a,Bh(_(.37),y(-.28)),.13,.12,.034),x(d,y,-.17,-.052,.147,.095,.017),x(f,_,.2,.32,.157,.2,.019),x(o,_,.01,.18,.11,1.05,.01),x(v,_,.055,.094,.133,.055,.007);for(let T=0;T<5;T++){let A=-1.46-3.34*T;x(c,_,.03,.85,A,.48,.044),x(d,_,.01,.27,A+.056,.5,.018),x(g,_,.068,.151,A+.082,.19,.01),x(f,_,.6,.66,A+.049,.08,.009);for(let C of Ho)i(a,.98,.52,.89,C*8.31,-2.74,A-.28),i(l,.67,.18,.91,C*8.23,-2.42,A-.28),i(g,.28,.064,.08,C*8.23,-2.7,A+.19)}for(let T of[.21,-4.62,-11.3]){i(u,4.13,.85,.21,0,4.49,T);for(let A of[4.076,4.897])i(f,4.2,.053,.09,0,A,T+.12);for(let A=-2;A<=2;A++){let C=A===0?.67:.46,P=new mn(Jb(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(f,P,A*.799,4.49,T+.13),i(A?l:v,.185,.185,.056,A*.799,4.49,T+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(f,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let T of Ho){let A=(P,D,B,V,L)=>s(P,p(D.map(([k,U])=>[T*k,U])),B,V,L),C=(P,D,B,V,L,k,U,O=0)=>i(P,D,B,V,L*T,k,U,O*T);A(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),A(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),A(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),A(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),A(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(f,9.85,.072,.11,14.05,-3.04,.95),C(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(f,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let D=10.35+.34*P;C(P%4===0?v:g,.262,.173,.09,D,1.31,-.73),P%3===0&&C(l,.113,3.82,.22,D,-1.07,-.83),P%5!==0&&C(P%3?v:g,.166,.2,.08,D+.17,-2.45,-.76)}for(let P=0;P<40;P++){let D=18.4+.46*P,B=.41-.093*(D-18.4);P%9!==0&&C(P%5?v:g,.35,.108,.09,D,B,-3.62,-.093)}for(let P=0;P<8;P++){C(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)C((P+D)%3?g:v,.246,.168,.13,7.73+P*.84-D*.16,3.15+D*.78,-2.96)}A(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(d,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])C(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let D=9.99-.226*P,B=-1.95+.617*P;t(f,new Mt(.078,.084,.09,8).rotateX(Math.PI/2),T*D,B,.191),C(o,.088,.019,.027,D,B,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let T=-15;T<=15;T++){let A=.53*T;i(a,.45,7.1,.091,A,.52,-15.91),T%4===0&&i(d,.043,7.1,.057,A,.52,-15.83)}for(let[T,A,C,P]of[[o,3.21,.14,-2.93],[f,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(T,new Mt(A,A,C,64),0,P,-12.4);for(let T of Ho){i(l,.255,.81,.6,T*.92,-2.11,-12.39,T*.21);for(let A=0;A<2;A++){let C=-1.025-A*.32,P=T*(2.83-A*.17),D=new xt;D.moveTo(0,-1.98),D.bezierCurveTo(.24*T,C+.26,1.87*T,C-.98,P,C),D.bezierCurveTo(2.07*T,C-.99,.45*T,-1.47,0,-1.98),D.closePath(),s(f,D,-11.96-A*.26,.94,.051),s(h,D,-11.9-A*.26,.075,.015)}i(m,.69,.046,.12,T*.97,-1.805,-11.96)}t(u,new Jt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(f,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let T=0;T<27;T++){let A=-15+T*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,A);for(let C of Ho){let P=C*7.69;i(a,.61,.181,1.983,P,-2.936,A),i(f,.09,.033,1.974,C*7.45,-2.842,A),i(v,.113,.071,.344,P,-2.829,A),A<0&&(i(c,.85,.47,1.99,P,-2.71,A),i(g,.132,.084,.436,C*7.259,-2.68,A))}}for(let T of Ho){for(let A of[4.08,4.79,6.86])i(d,.046,.02,38,T*A,-2.992,19);i(o,.62,.022,38,T*4.435,-2.991,19),i(f,.129,.045,9.45,T*.56,-2.993,-4.725),i(v,.052,.021,9.45,T*.56,-2.963,-4.725);for(let A=0;A<6;A++)i(c,.57,.26,6.31,T*6.64,-3.58,3.16+6.33*A),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*A+T*.54)}let M=24,R=new vr(new at(.424,.074,.781),g,M*2);R.name="Paired approach lights";let S=new ze;for(let T=0;T<M;T++){let A=(T+.5)*38/M;for(let C of Ho){let P=C*4.435;i(d,.546,.052,.912,P,-2.963,A),R.setMatrixAt(T*2+(C>0?1:0),S.makeTranslation(P,-2.929,A))}}r(),e.add(R);let w=new Fe;function E(T){for(let A=0;A<M;A++){let C=(A/M+T*.56)%1,P=.76+1.65*Math.exp(-260*(C-.5)**2);w.setScalar(P),R.setColorAt(A*2,w),R.setColorAt(A*2+1,w)}R.instanceColor.needsUpdate=!0}return E(0),R.instanceColor.setUsage(gf),{update:E}}var Oh=class extends Ui{constructor(){super();let e=new at;e.deleteAttribute("uv");let t=new it({side:gn}),i=new it,s=new Ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ve(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new vr(e,i,6),a=new un;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ve(e,ko(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ve(e,ko(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Ve(e,ko(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ve(e,ko(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Ve(e,ko(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new Ve(e,ko(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ko(n){return new Ba({color:0,emissive:16777215,emissiveIntensity:n})}var zo=class n extends Ve{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new qt;let i=this,s=t.color!==void 0?new Fe(t.color):new Fe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new yi,f=new z,d=new z,h=new z,g=new ze,v=new z(0,0,-1),m=new ut,p=new z,_=new z,y=new ut,x=new ze,b=this.camera,M=new nn(r,o,{samples:l,type:ji}),R=new bt({name:c.name!==void 0?c.name:"unspecified",uniforms:vh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=M.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=x,this.material=R,this.onBeforeRender=function(S,w,E){if(d.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(E.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,h),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(E.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(h),_.subVectors(d,v),_.reflect(f).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(f),b.lookAt(_),b.far=E.far,b.updateMatrixWorld(),b.projectionMatrix.copy(E.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let A=b.projectionMatrix;y.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],y.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],y.z=-1,y.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(y)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-a,A.elements[14]=m.w,i.visible=!1;let C=S.getRenderTarget(),P=S.xr.enabled,D=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(M),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(w,b),S.xr.enabled=P,S.shadowMap.autoUpdate=D,S.setRenderTarget(C);let B=E.viewport;B!==void 0&&S.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};zo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Kb(n){let e=new zo(new yt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...zo.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=za,e.renderOrder=-10,n.add(e),e}var im=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function sm(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=Kb(e),i=(m=!1)=>new nn(1,1,{type:ji,depthBuffer:m,samples:m?2:0}),s=i(!0),r=i(),o=i(),a=new Tr(-1,1,1,-1,0,1),c=new _e,l=new bt({vertexShader:im,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new _e},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new bt({vertexShader:im,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new Ve(new yt(2,2),l);f.frustumCulled=!1;function d(){n.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function h(m,p,_,y,x){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(_/p.width,y/p.height),l.uniforms.extract.value=x,n.setRenderTarget(p),n.render(f,a)}function g(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(s),n.render(e,m),f.material=l,h(s,r,.35,.35,!0),h(r,o,1.1,0,!1),h(o,r,0,1.1,!1),f.material=u,n.setRenderTarget(null),n.render(f,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,f.geometry,l,u])m.dispose()}return d(),{draw:g,resize:d,dispose:v}}var rc=new z;function wi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;rc.copy(e),rc[i]=0,rc.normalize();let l=.5*o/(o+a),u=1-rc.angleTo(n)/c;return Math.sign(rc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ns=class n extends at{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,v=new z,m=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*r,f[p+1]=u.y*Math.sign(c.y)+l.y*r,f[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),h[_+0]=wi(v,l,"z","y",r,i),h[_+1]=1-wi(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),h[_+0]=1-wi(v,l,"z","y",r,i),h[_+1]=1-wi(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),h[_+0]=1-wi(v,l,"x","z",r,e),h[_+1]=wi(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),h[_+0]=1-wi(v,l,"x","z",r,e),h[_+1]=1-wi(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),h[_+0]=1-wi(v,l,"x","y",r,e),h[_+1]=1-wi(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),h[_+0]=wi(v,l,"x","y",r,e),h[_+1]=1-wi(v,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Es=2*Math.PI,{sin:yn,cos:Si}=Math,{smoothstep:Hn,lerp:Ks}=st,Qf=5985624,lm=4275524,hm=15127476,rm=1191004,ed=15772492,jb=16766874;function Qb(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let s=Array.from({length:256},()=>[i(),i()]),r=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,u=a/8,f=9,d=9;for(let R=Math.floor(l)-1;R<=Math.floor(l)+1;R++)for(let S=Math.floor(u)-1;S<=Math.floor(u)+1;S++){let[w,E]=s[(R&15)+(S&15)*16],T=(l-R-w)**2+(u-S-E)**2;T<f?(d=f,f=T):T<d&&(d=T)}let h=.12+.72*Hn(d-f,0,.26)+.16*i(),g=.5+.24*Si(Es*(c+a)/8)+.18*yn(Es*(c-a)/4)+.08*i(),v=c/16,m=a/16,p=Math.floor(v),_=Math.floor(m),y=Hn(v-p,0,1),x=Hn(m-_,0,1),b=(R,S)=>r[(R&7)+(S&7)*8],M=Ks(Ks(b(p,_),b(p+1,_),y),Ks(b(p,_+1),b(p+1,_+1),y),x);e.set([h*255,g*255,M*255,255],(a*128+c)*4)}let o=new Yt(e,128,128);return o.wrapS=o.wrapT=Bt,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function eM(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function tM(){let n=new it({vertexColors:!0});return n.grain=Qb(),n.ember={value:new ut(0,0,-1,0)},n.onBeforeCompile=eM,n}function om(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new tt(new Float32Array(t).fill(e),1)),n}function kr(n,e,t){let i=[],s=[],r=[],o=[],a=new Fe,c=u=>i[3*u]!==i[3*u+3]||i[3*u+1]!==i[3*u+4]||i[3*u+2]!==i[3*u+5];for(let u=0;u<=e;u++)for(let f=0;f<=n;f++){let[d,h,g,v,m]=t(f/n,u/e,u);if(i.push(d.x,d.y,d.z),a.setHex(h).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(v,m),f&&u){let p=u*(n+1)+f,_=p-n-2;c(_)&&o.push(_,_+1,p),c(p-1)&&o.push(_,p,p-1)}}let l=new Qe;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(s,3)),l.setAttribute("uv",new Pe(r,2)),l.computeVertexNormals(),l}function td(n,e,t,i=32){let s=Array.from({length:i+1},(l,u)=>n(u/i)),r=new jn(s),o=new Hi(r,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Fe(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new tt(a,3)),o}function am(n,e,t=0){let i=Hn(e,1,66),s=Hn(e,73,104),r=yn(n)*(35+12*i-6*s+t),o=Si(n),c=Math.max(0,o)*Hn(e,38,86)*(1.2*Si((r+10)*.28)-r*.055),l=o*(26-4*i-8*s+t)+c;return new z(r,l,-e)}function nM(n,e,t){n.push(kr(48,29,(o,a,c)=>{if(c===29)return[new z(0,0,-97),Qf,.53,o*8,3.6];let u=-9+c/28*111,f=Es*(o-.5),d=am(f,u);return d.z+=Hn(u,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,Qf,.96-.37*Hn(u,79,102),o*12,u/20]}));function i(o,a){let c=Ks(-1.19+.27*a,1.08-.14*a,o),l=Ks(-1,75+12*yn(Math.PI*o),a),u=yn(o*Math.PI)*yn(a*Math.PI);return am(c,l,1.25+2.35*u)}function s(o,a){let c=.23+.1*(1-Hn(a,.1,.85));return i(Ks(c,.99,o),Ks(.17+.18*(1-o)**3,1,a))}e.push(kr(28,20,(o,a)=>[i(o,a),hm,.84+.16*a,o*5,a*5])),n.push(kr(22,18,(o,a)=>{let c=s(o,a);return c.y+=1.1+yn(o*Math.PI)*yn(a*Math.PI),[c,lm,.96,o*3.4,a*3.7]}));let r=[o=>i(0,o),o=>s(0,o),o=>s(o,0),o=>i(1,o),o=>i(o,1)];for(let o of r)t.push(td(o,1.35,ed));for(let o=0;o<18;o++)t.push(td(a=>i(.047,(o+.64*a)/18),.46,jb,3))}function iM(n,e,t){function i(o,a,c){o.push(kr(40,c.length-1,(l,u,f)=>{let[d,h,g=1]=c[f],v=Es*(l-.5);return[new z(h*yn(v),.83*h*Si(v),d),a,g,10*l,d/26]}))}i(n,hm,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,rm,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,ed,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=kr(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*Si(o*Es),f=37+l*yn(o*Es),d=47+(f-21)*3/31,h=Math.sqrt(d*d-u*u)*.83+(a?1:5);return[new z(u,h,f),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=Si(a*.185+1.5*yn(o*2+a*.018)),l=45+(a-52)*.14+2*yn(3*o+a*.06)+4.5*c;return new z(l*yn(o),l*.83*Si(o),a)}e.push(kr(40,56,(o,a)=>{let c=270-222*a,l=Es*(o-.5);return[r(l,c),rm,.8+.18*yn(c*.185+l),o*12,c/28]})),t.push(td(o=>r(-.36,56+210*o),1.32,ed,72))}function sM(n,e){let t=n===4,[i,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new z(i,s,r),u=40,f=n===0?e:0,d=t?.72:1+.077*n,h=n&&!t?e:0;return kr(16,u,(g,v,m)=>{let p=Es*(g-.5),_=Hn(v,.34,.56),y=Hn(v,.65,.81),x=(.34+.84*_+.51*y)*d+h*(.3+.78*_+.5*y),b=Ks(x,-.055+.09*_+.19*y,f),M=t?c+(.67-e*.29)*_:c,R=Si(b),S=yn(b),w=Si(M),E=yn(M);if(g===0&&m){let q=a/u;l.x+=E*R*q,l.y-=S*q,l.z-=w*R*q}let T=q=>Math.exp(-((v-q)**2)*2200),A=T(.45)+T(.725),C=.05*Si(44*Math.PI*v+1.4*yn(p))*(T(.4)+T(.5)+T(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),D=t?.68*(1-Hn(v,0,.6)):.21*(1-Hn(v,0,.25)),B=Math.sqrt(1-Math.min(0,v/.16-1)**2),V=o*B*P*(1+D-.12*v-.08*A+C),L=yn(p)*V,k=Si(p)*V*1.12,U=new z(l.x+L*w+k*E*S,l.y+k*R,l.z+L*E-k*w*S),O=(.76+.24*Si(p))*(1-.45*A+C);return[U,v>.725?lm:Qf,O,g*5,v*a/16]})}function rM(){let n=new pt;n.scale.setScalar(.001);let e=[],t=[],i=[],s=[];nM(e,t,s),iM(t,i,s);let r=tM(),o=[e,t,i,s].flatMap((d,h)=>d.map(g=>om(g,h)));n.add(new Ve(Ft(o),r));let a=d=>Ft(Array.from({length:5},(h,g)=>sM(g,d))),c=om(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(h=>h.attributes[d]);let u=new Ve(c,r);n.add(u);let f=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:u.morphTargetInfluences,pad:f,ember:r.ember.value}}var js=.2,is=.9,oM=.29,jf=.4,zr=.54,Vo=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function nd(n){return!(n>js)||n>=zr?0:n<jf?Vo((n-js)/(oM-js)):1-Vo((n-jf)/(zr-jf))}function id(n){if(!(n>=0)||n>=is)return 0;let e=1-Vo((n-zr)/(is-zr));return(.2*Vo(n/.05)+.8*Vo((n-js+.02)/.08))*e}function aM(n){return!(n>0)||n>=is?1:n<js?(1-n/js)**2:n<=zr?0:Vo((n-zr)/(is-zr))**1.4}var um=2.45,cM=.45,lM=new z(.29,-.36,-.12),[$s,Hh,kh,zh,Js,cm]=Array.from({length:6},()=>new z),hM=new ze;function uM(n,e,t,i,s,r=um){let o=n.length();if(!(o>cM&&o<r)||n.z>-.6*o||(Js.copy(e).negate(),Js.dot(n)<.4*o))return!1;let a=st.clamp(.36+.12*o,.46,.64);s.scale=o/a,$s.copy(n).divideScalar(s.scale).sub(lM).normalize();let c=Math.acos(st.clamp($s.dot(Js),-1,1)),l=st.clamp(c,.72,1.02)-i;kh.copy($s).addScaledVector(Js,-$s.dot(Js)).normalize(),$s.copy(Js).multiplyScalar(Math.cos(l)).addScaledVector(kh,Math.sin(l)),Hh.copy(e).addScaledVector($s,-e.dot($s)).normalize(),zh.copy($s).negate(),kh.crossVectors(Hh,zh),s.quaternion.setFromRotationMatrix(hM.makeBasis(kh,Hh,zh));let u=Js.dot(Hh),f=Js.dot(zh),d=-1/0;for(let h=0;h<t.length;h+=3){let g=t[h+1]*u+t[h+2]*f;g>d&&(d=g,cm.set(t[h],t[h+1],t[h+2]))}return s.position.copy(n).sub(cm.multiplyScalar(s.scale*.001).applyQuaternion(s.quaternion)),!0}function fm(n){let{wrist:e,weights:t,pad:i,ember:s}=rM(),r=e.clone();r.scale.x*=-1;let o=new pt;o.name="Pilot gloves",o.visible=!1,o.add(r,e),n.add(o);let a=0,c=0,l=0,u=0,f=null,d=1/0,h=new z,g=new z,v=new tn,m={scale:1,position:new z,quaternion:new tn},p=new tn().setFromEuler(new hn(-.5,.1,.5,"YXZ"));function _(R,S,w,E){let T=c*(1-E),A=T*(.5+.5*w),C=E*(1-E);R.position.set(S*(.295-.036*A-.095*E),-.435+.121*T+.052*A+.196*E+.07*C,-.316-.088*A-.131*E),R.rotation.set(.1+.075*A+.05*E,S*(.19+.08*A+.28*E),S*(.52-.32*E+.07*T*w),"YXZ"),R.scale.set(S*.001,.001,.001)}function y(R){let S=R*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(S-w-1))}function x(R,S,w){return v.copy(n.quaternion).invert(),h.copy(f.point).addScaledVector(f.normal,-f.travel*R).sub(n.position).applyQuaternion(v),g.copy(f.normal).applyQuaternion(v),uM(h,g,i,S,m,w)}function b(){let R=aM(d),S=nd(d);if(!x(S,.07*S,um+.5))return!1;let{scale:w,position:E,quaternion:T}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(T).slerp(p,.62*R),e.position.copy(E).addScaledVector(g,.085*w*Math.sqrt(R)),e.position.x+=.2*w*R,e.position.y-=.3*w*R,e.position.z+=.1*w*R,y(1-Hn(R,.25,.95)*.6),s.set(h.x,h.y,h.z,9*id(d)),!0}function M(){a=u=l=c=0,d=1/0,f=null,t.fill(0),o.visible=!1}return{reset:M,use(R){return R?.point?d<is?!1:(f=R,x(0,0)?(d=l=u=0,!0):(f=null,!1)):(u=.25,!1)},update(R,S,w,E){if(!E){M();return}let T=st.clamp(S,0,.1),A=st.clamp(w/1.8,0,1);if(a=(a+T*(4+2.8*A))%Es,c=st.damp(c,A,10,T),l=st.damp(l,u>0?1:0,u>0?18:10,T),u=Math.max(0,u-T),f&&(d+=T,(d>=is||!b())&&(f=null,d=1/0)),o.visible=!!f||c+l>.003,!o.visible)return;let C=Math.sin(a);_(r,-1,-C,0),r.visible=c>.003,!f&&(s.w=0,_(e,1,C,l),y(Hn(l,.05,.93)))}}}var Wi=Math.PI*2,{sin:ws,cos:Ss}=Math,ac=.21,gm=14,dm={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},fM=["EARLY","MIDDLE","LATE"],dM=["trace","proof","contain","outcome","solved"],pm="#8ff6f1",pM="#ffc778";function xm(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function mM(n,e,t,i){let s={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let r=e.scene==="solved";return{title:s,tag:"REHEARSAL",lit:i||r,line:r||i?dm[e.scene]:"Dispatch paused",note:r?"B \xD71 in your inbox":""}}return!dM.includes(e.scene)||t.length<2?{title:s,tag:"NO RECORD OPEN",lit:i,line:i?dm[e.scene]:"Awaiting link",note:""}:{title:s,tag:"SAVED RECORD",lit:!0,note:fM[e.row]+" TRIAL",lanes:t.map((r,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+r.seq,value:n==="archive"?r.receipt==="A"||r.receipt==="B"?r.receipt+" \xD71":r.receipt.toUpperCase():r.slot==="Free"?"FREE":r.slot+" "+xm(r,e.row).toUpperCase()}))}}function gM(){let t=new Uint8Array(262144),i=4889;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=[];function o(...v){let m=r.at(-1)??[0,0];for(let p=1;p<=14;p++){let _=p/14,y=1-_;r.push([0,1].map(x=>y**3*m[x]+3*y*y*_*v[x]+3*y*_*_*v[x+2]+_**3*v[x+4]))}}r.push([0,0]),o(13,60,48,59,57,71),r.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[p,_],[y,x]){let b=y-p,M=x-_,R=Math.min(1,Math.max(0,((v-p)*b+(m-_)*M)/(b*b+M*M)));return Math.hypot(v-p-R*b,m-_-R*M)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let p=1/0;for(let _=1;_<r.length;_++)p=Math.min(p,a(m,v,r[_-1],r[_]));l[v*129+m]=Math.min(p-1.75,c(m,v),c(128-m,128-v))}let u=11,f=Array.from({length:u*u},()=>[s(),s()]),d=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},s)}));function h(v,m,{n:p,value:_}){let y=v*p/256,x=m*p/256,b=Math.floor(y),M=Math.floor(x),R=y-b,S=x-M,w=(E,T)=>_[E%p+T%p*p];return(w(b,M)*(1-R)+w(b+1,M)*R)*(1-S)+(w(b,M+1)*(1-R)+w(b+1,M+1)*R)*S}for(let v=0;v<256;v++){let m=s();for(let p=0;p<256;p++){let _=Math.min(p,256-p),y=Math.min(v,256-v),x=p*u/256,b=v*u/256,M=1/0,R=1/0;for(let w=Math.floor(b)-1;w<=Math.floor(b)+1;w++)for(let E=Math.floor(x)-1;E<=Math.floor(x)+1;E++){let[T,A]=f[(E+u)%u+(w+u)%u*u],C=Math.hypot(E+T-x,w+A-b);C<M?(R=M,M=C):C<R&&(R=C)}let S=4*(v*256+p);t[S]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[S+1]=255*Math.min(1,(R-M)*1.6),t[S+2]=255*(.5*h(p,v,d[0])+.32*h(p,v,d[1])+.18*h(p,v,d[2])),t[S+3]=255*(.72*m+.28*s())}}let g=new Yt(t,256,256);return g.wrapS=g.wrapT=Bt,g.magFilter=St,g.minFilter=Dt,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function xM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${gm}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(ac/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/ac).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/ac).toFixed(4)});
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
      #include <lights_fragment_end>`)}var vM;function rd(){let n=vM??(vM=gM()),e=new it({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new z},spill:{value:new ut},halo:{value:1},gaze:{value:new ut(0,0,.3,1)},shift:{value:Array.from({length:gm},()=>new z)}},e.onBeforeCompile=xM,e}var Ct=(n,e,t=0,i=0,s=1)=>({tint:new Fe(n).multiplyScalar(s),roughness:e,metalness:t,kind:i});function od(n,{tint:e,roughness:t,metalness:i,kind:s},r=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,u=new Float32Array(l*3),f=new Float32Array(l*4);if(!n.userData.mapped){let d=new Float32Array(l*2);for(let h=0;h<l;h++){let g=Math.abs(c.getX(h)),v=Math.abs(c.getY(h)),m=Math.abs(c.getZ(h));d[2*h]=g>v&&g>m?a.getZ(h):a.getX(h),d[2*h+1]=v>=g&&v>m?a.getZ(h):a.getY(h)}n.setAttribute("uv",new tt(d,2))}for(let d=0;d<l;d++)e.toArray(u,3*d),f.set([t,i,s,r+.5*(o?o(a.getZ(d)):1)],4*d);return n.setAttribute("color",new tt(u,3)),n.setAttribute("ware",new tt(f,4)),n.index||n.setIndex(Array.from({length:l},(d,h)=>h)),n.morphAttributes={},n}function Ti(n,e=36,t=0){let i=new Bi(n.map(([u,f])=>new _e(u,f)),e),{uv:s}=i.attributes,r=Wi*Math.max(...n.map(([u])=>u)),o=0,a=n.map(([u,f],d)=>d?o+=Math.hypot(u-n[d-1][0],f-n[d-1][1]):0),c=t?t*ac/r:1,l=t?ac/4-o*c/2:0;for(let u=0;u<s.count;u++)s.setXY(u,s.getX(u)*r*c,l+a[u%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var oc=(n,e,t,i,s,r)=>Array.from({length:r+1},(o,a)=>{let c=i+(s-i)*a/r;return[n+t*Ss(c),e+t*ws(c)]});function Wo(n,e){let t=n.getPoints(e),i=t.filter((s,r)=>s.distanceTo(t[(r+1)%t.length])>1e-5);return bi.area(i)<0&&i.reverse(),i.map((s,r)=>{let o=i[(r||i.length)-1],a=i[(r+1)%i.length],c=s.clone().sub(o).normalize(),l=a.clone().sub(s).normalize(),u=c.y+l.y,f=-c.x-l.x,d=2/(u*u+f*f);return{x:s.x,y:s.y,nx:u*d,ny:f*d}})}function Vh(n,e,t){let i=new xt,s=n/2,r=e/2;return i.moveTo(t-s,-r).lineTo(s-t,-r).quadraticCurveTo(s,-r,s,t-r).lineTo(s,r-t).quadraticCurveTo(s,r,s-t,r).lineTo(t-s,r).quadraticCurveTo(-s,r,-s,r-t).lineTo(-s,t-r).quadraticCurveTo(-s,-r,t-s,-r),Wo(i,4)}var Vr=(n,e)=>n.map(t=>new _e(t.x+t.nx*e,t.y+t.ny*e));function kn(n,e,t){let i=[],s=[],r=[],o=n.length,a=e[0][0];e.forEach(([l,u],f)=>{f&&(a+=Math.hypot(l-e[f-1][0],u-e[f-1][1])),n.forEach((d,h)=>{let g=[d.x+d.nx*l,d.y+d.ny*l,u];if(t?.(g,f),i.push(...g),s.push(d.x+d.nx*a,d.y+d.ny*a),!f)return;let v=f*o+h,m=f*o+(h+1)%o;r.push(v-o,v,m-o,v,m,m-o)})});let c=new Qe;return c.setAttribute("position",new Pe(i,3)),c.setAttribute("uv",new Pe(s,2)),c.setIndex(r),c.computeVertexNormals(),c.userData.mapped=!0,c}function sd(n,e,t,i){let s=n/2,r=e/2,o=[[i-s,-r],[s-i,-r],[s,i-r],[s,r-i],[s-i,r],[i-s,r],[-s,r-i],[-s,i-r]],a=Wo(new xt(o.map(([f,d])=>new _e(f,d))),1),c=Go(Vr(a,-i),t/2),l=kn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),u=Ft([c,l]);return u.userData.mapped=!0,u}function Go(n,e=0,t=[]){let i=new xt(n);i.holes=t.map(r=>new Rn(r));let s=new Oi(i,1).translate(0,0,e);return s.userData.mapped=!0,s}var yM=(n,e,t,i=40)=>Array.from({length:i},(s,r)=>new _e(n+t*Ss(r/i*Wi),e+t*ws(r/i*Wi)));function mm(n,e,t=!0){let i=new xt,s=e,r=o=>o.map(([a,c])=>new _e(a*s,c*s));if(n==="A")i.setFromPoints(r([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new Rn(r([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*s,-.5*s).lineTo(.06*s,-.5*s).bezierCurveTo(.44*s,-.5*s,.44*s,-.02*s,.15*s,.02*s).bezierCurveTo(.38*s,.08*s,.36*s,.5*s,.04*s,.5*s).lineTo(-.34*s,.5*s).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Rn,l=(o+a)/2;c.moveTo(-.16*s,o*s).lineTo(-.16*s,a*s).lineTo(.02*s,a*s).quadraticCurveTo(.17*s,a*s,.17*s,l*s).quadraticCurveTo(.17*s,o*s,.02*s,o*s),i.holes.push(c)}}return new mn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function _M(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let s=new li(t);s.colorSpace=Lt,s.anisotropy=8;let r=new jt({map:s,toneMapped:!1});r.color.setScalar(.88);let o=new Ve(new yt(n,e),r),a=t.width,c=t.height,l=46,u=i.createLinearGradient(0,0,0,c);u.addColorStop(0,"#0c2a3e"),u.addColorStop(.3,"#05182b"),u.addColorStop(1,"#020d1a");function f(g,v,m,p,_,y,x="left"){let b=Math.min(p,y/(.603*g.length));return i.fillStyle=_,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=x,i.fillText(g,v,m),.603*g.length*b}function d(g,v,m,p,_,y){let x=.603*g.length*p+p*.9;i.beginPath(),i.roundRect(v-x,m,x,p*1.5,p*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),f(g,v-x/2,m+p*1.1,p,_?"#04121f":y,x,"center")}function h({title:g,tag:v,line:m,note:p,lanes:_,lit:y},x){let b=y?pM:pm;if(i.fillStyle=u,i.fillRect(0,0,a,c),x){f(g,l,c*.45,74,"#f4fbff",300),d(v,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),f(m,416,c*(p?.47:.61),86,b,a-416-l),p&&f(p,416,c*.82,56,"#f4fbff",a-416-l),s.needsUpdate=!0;return}if(f(g,l,108,92,"#f4fbff",520),d(v,a-l,44,46,!!_,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:M,value:R},S)=>{let w=l+S*(a/2-16);f(M,w,215,54,pm,500),f(R,w,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),f(p,a/2-4,c-26,44,b,700,"center");else{f(m,l,262,92,b,a-2*l);for(let M=0;M<37;M++)i.fillStyle=M%6?"#2f5361":b,i.fillRect(l+30*M,346,15,9)}s.needsUpdate=!0}return{mesh:o,paint:h}}function vm(n){let e=Ct(14917697,.25,1,3),t=Ct(16303212,.17,1,3),i=Ct(9589290,.34,1,3),s=Ct(3490127,.4,.85,3),r=Ct(8688804,.3,.8,3),o=Ct(396050,.42),a=Ct(658706,.72),c=Ct(926020,.3),l=Ct(532056,.11,0,1),u=Ct(15521456,.2,0,2),f=Ct(2364426,.5,.55,3),d=Ct(16762465,.24,.72,3),h=Ct(15326402,.7),g=Ct(16755526,.5,0,4,1.5),v=Ct(10351871,.5,0,4,1.7),m=Ct(16777215,.5,0,5),p={},_=-.54;function y(w,E,T){let A=w==="main",C=rd(),{shift:P,spill:D,halo:B,lamp:V}=C.ware,L=new pt;L.name="Console \u2022 "+w,L.position.set(E,0,T);let k=[],U=new ze,O=new ze().makeRotationX(_).setPosition(0,1.016,A?0:.058),q=new ze;function Z(ie,te,ee,ue=0,xe=0,Re=0,Te=0,Ne=null){od(te,ee,Te,Ne),k.push(te.applyMatrix4(q.makeTranslation(ue,xe,Re).premultiply(ie)))}let fe=(ie,te,ee,ue,xe,Re,Te,Ne,j=0)=>Z(ie,j?new ns(Re,Te,Ne,1,j):new at(Re,Te,Ne),te,ee,ue,xe),de=(ie,te,ee,ue,xe,Re,Te,Ne,j)=>Z(ie,sd(Re,Te,Ne,j),te,ee,ue,xe),K=(ie,te,ee,ue,xe,Re,Te,Ne)=>Z(ie,Ti(ee,Te,Ne),te,ue,xe,Re);function Y(ie,te,ee,ue,xe){K(ie,e,[[xe,0],[xe,xe*.25],[xe*.72,xe*.55],[0,xe*.62]],te,ee,ue,14),de(ie,o,te,ee,ue+xe*.56,xe*1.25,xe*.2,xe*.2,xe*.05)}function me(){fe(U,o,0,.029,0,1.66,.058,.546,.02),fe(U,e,0,.07,0,1.612,.03,.52,.013),fe(U,g,0,.09,0,1.56,.009,.5),fe(U,s,0,.128,0,1.58,.066,.505,.022),fe(U,c,0,.44,-.042,1.344,.607,.372,.04),fe(U,o,0,.421,.144,.997,.398,.034,.012);for(let ie=0;ie<7;ie++)de(U,s,0,.256+ie*.054,.164,.96,.022,.026,.008);for(let ie of[-1,1]){let te=ie*.624,ee=Vh(.235,.444,.09),ue=new ze().makeRotationX(-Math.PI/2).setPosition(te,.165,-.01);Z(ue,kn(ee,[[0,.5],[0,0]]),l);for(let xe of[.03,.485])Z(ue,kn(ee,oc(0,xe,.015,Math.PI/2,-Math.PI/2,5)),e);de(U,o,te,.42,.211,.07,.4,.014,.006),de(U,g,te,.42,.218,.018,.32,.006,.002);for(let xe of[.248,.592])de(U,e,te,xe,.217,.052,.018,.014,.006)}fe(U,o,0,.668,-.008,1.69,.05,.452,.018),fe(U,e,0,.7,-.008,1.75,.034,.482,.015),fe(U,s,0,.737,-.023,1.758,.05,.478,.02)}function Se(ie,te){let ee=ws(_),ue=Ss(_),xe=A?.265:.323,Re=be=>{let Ce=-xe-be[1]*ee;be[2]=ue*Ce,be[1]+=ee*Ce};Z(O,Go(Vr(ie,-.058),.02,te),l),Z(O,kn(ie,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),Z(O,kn(ie,[[-.046,.006],[-.034,.006]]),o),Z(O,kn(ie,oc(-.04,.008,.006,Math.PI,0,4)),t),Z(O,kn(ie,oc(-.008,.004,.027,Math.PI,-Math.PI/2,A?10:8)),e),Z(O,kn(ie,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(be,Ce)=>{Ce===2&&Re(be)}),l);let Te=Go(Vr(ie,-.01).reverse()),{position:Ne}=Te.attributes,j=[0,0,0];for(let be=0;be<Ne.count;be++)j[0]=Ne.getX(be),j[1]=Ne.getY(be),Re(j),Ne.setXYZ(be,...j);Te.index.array.reverse(),Te.computeVertexNormals(),Z(O,Te,s)}function Ae(ie,te,ee){let ue=Vh(ie+.034,te+.034,.02);Z(O,kn(ue,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,ee),Z(O,kn(ue,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,ee),Z(O,Go(Vr(ue,0),.005),o,0,ee);let xe=_M(ie,te);return xe.mesh.applyMatrix4(q.makeTranslation(0,ee,.0075).premultiply(O)),L.add(xe.mesh),{...xe,hole:Vr(ue,.008).map(Re=>Re.setY(Re.y+ee))}}function Ue(ie,te,ee,ue,xe){let Re=De=>De.map(([Xe,Ze])=>[Xe*xe,Ze*xe]),Te=(De,Xe,Ze=A?44:28)=>K(ie,De,Re(Xe),te,ee,ue,Ze);Te(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Te(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Te(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Te(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Ne=new On,j=3;Ne.getPoint=(De,Xe=new z)=>Xe.set(.1015*xe*Ss(De*j*Wi),.1015*xe*ws(De*j*Wi),xe*(-.008+.034*De)),Z(ie,new Hi(Ne,A?54:36,.0021*xe,4),t,te,ee,ue,2,De=>st.clamp((De/xe+.008)/.034,0,1));let be=(De,Xe,Ze=A?44:28)=>Z(ie,Ti(Re(Xe),Ze),De,te,ee,ue,1);be(o,[[.092,-.016],[.092,.026],[.0985,.029]]),be(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),be(f,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Be=De=>{let Xe=De*Wi/16,Ze=De%2?.029:De%4?.058:.081;return[Ze*xe*ws(Xe),Ze*xe*Ss(Xe),.0385*xe]};for(let De=0;De<16;De++)Ce.push(0,0,.0615*xe,...Be(De+1),...Be(De));let we=new Qe;we.setAttribute("position",new Pe(Ce,3)),we.computeVertexNormals(),Z(ie,we,d,te,ee,ue,1),be(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let Me=new z(0,0,1).transformDirection(ie),Ie=new z(te,ee,ue+.061*xe).applyMatrix4(ie).add(L.position);return p[w]={point:Ie,normal:Me,travel:.0135*xe},D.value.set(Ie.x-E,Ie.y,Ie.z-T,0),B.value=.125*xe,yM(te,ee,.1535*xe,48)}function Ke(){let ie=new ze().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(O);Z(ie,Ti([[.049,-.262],[.049,.262]],32),u);for(let te of[-1,1]){let ee=new ze().makeRotationY(te*Math.PI/2).setPosition(te*.3,.243,.108).premultiply(O);Z(ee,Ti([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),de(O,e,te*.3,.238,.052,.082,.118,.088,.02),de(O,o,te*.3,.23,.021,.108,.15,.018,.008),Y(O,te*.3,.196,.096,.0125);for(let[ue,xe]of[[.734,-.161],[.688,-.29],[.548,.087]])Y(O,ue*te,xe,.02,.019)}}function N(){let ie=new ze().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);K(ie,s,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),K(ie,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),K(ie,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),K(ie,g,[[.148,1.322],[.148,1.334]],0,0,0,32),K(ie,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),K(ie,s,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let W=new z(0,.45,-.05),J=[];function ne(ie,te){let ee=ie*.236,ue=1.402,xe=-.13,Re=(Ie,De,Xe)=>K(U,Ie,De,ee,ue,xe,40,Xe);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Ie=0;Ie<8;Ie++){let De=(Ie+.5)*Wi/8;K(U,t,[[.0065,0],[.006,.004],[0,.006]],ee+.143*Ss(De),ue+.143*ws(De),xe+.036,8)}let Te=.036,Ne=-.06;K(U,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],ee,ue+Te,xe,32);let j=new xt(Array.from({length:16},(Ie,De)=>{let Xe=De%2?.021:.045;return new _e(Xe*ws(De*Wi/16),Xe*Ss(De*Wi/16))}));Z(U,new Oi(j),v,ee,ue+Te,xe-.027);let be=new xt,Ce=Math.asin(.086/.116);be.absarc(0,0,.116,Math.PI+Ce,Wi-Ce),be.closePath(),Z(U,new mn(be,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,ee,ue,xe-.002);function Be(Ie,De){let Xe=new xt,Ze=Math.PI/2-Ie*Math.PI/2,Rt=.82;Xe.absarc(0,0,.074,Ze-Rt,Ze+Rt),Xe.absarc(0,0,.0515,Ze+Rt,Ze-Rt,!0);let Ot=new mn(Xe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});Z(U,Ot,r,ee,ue+Te,xe-.02,De)}Be(-1,te),Be(1,te+1);let we=Ie=>(De,Xe,Ze=0,Rt=0,Ot=0)=>Z(U,De,Xe,W.x+Ze,W.y+Rt,W.z+Ot,Ie),Me=we(te+2);Me(Ti([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),s);for(let Ie of[-.024,0,.024])Me(sd(2*Math.sqrt(.045**2-Ie*Ie),.013,.008,.003),e,0,Ie,.013);["A","B"].forEach((Ie,De)=>{let Xe=we(te+3+De),Ze=Array.from({length:42},(Rt,Ot)=>{let Pi=Ot*Wi/42,mi=Ot%3?.0465:.0445;return{x:mi*Ss(Pi),y:mi*ws(Pi),nx:Ss(Pi),ny:ws(Pi)}});Xe(kn(Ze,[[-.002,.013],[0,.011],[0,0]]),e),Xe(Ti([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),Xe(Ti([[.036,.009],[0,.009]],36),Ct(4860439,.5,.8,3)),Xe(mm(Ie,.043),t,0,0,.0105)}),J.push({held:new z(ee,ue+Te,xe-.016).sub(W),spent:new z(ee,ue+Ne,xe-.019).sub(W),barred:new z(ee,ue+Te,xe-.024).sub(W),first:te})}function $(ie,te){let ee=ie*.269,ue=.364,xe=new xt;xe.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=Wo(xe,8),Te=new ze().makeRotationY(Math.PI/2).setPosition(ee,0,0);Z(Te,kn(Re,[[0,ue/2],[0,-ue/2]]),l);for(let we of[-1,1]){let Me=new ze().makeRotationY(we*Math.PI/2).setPosition(ee+we*ue/2,0,0),Ie=we>0?Re:Wo(new xt(Re.map(De=>new _e(-De.x,De.y))),1);Z(Me,Go(Vr(Ie,-.012),.004),l),Z(Me,kn(Ie,oc(-.004,0,.011,Math.PI,0,6)),e)}let Ne=Vh(.336,.148,.02),j=new ze().makeTranslation(ee,1.292,-.03);Z(j,kn(Ne,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),Z(j,Go(Vr(Ne,-.008),.002),o);let be=new ze().makeRotationX(-.72).setPosition(ee,1.247,.012);fe(be,s,0,0,-.006,.33,.17,.012,.004);for(let we of[-1,1])fe(be,e,we*.167,-.004,.005,.012,.172,.034,.005);de(be,e,0,-.086,.008,.346,.018,.036,.008);for(let we of[-1,1])de(be,i,we*.11,.005,.0015,.012,.13,.005,.002);let Ce=(we,Me,Ie,De)=>{Me.applyMatrix4(De??new ze),Z(U,Me,Ie,W.x,W.y,W.z,we)},Be=new ze().makeRotationX(-.72);for(let we=0;we<6;we++)Ce(te,sd(.318,.02,.008,.003),we%5?s:e,new ze().makeRotationX(.3).setPosition(0,.056-we*.0225,0));["A","B"].forEach((we,Me)=>{let Ie=new yt(.25,.2,1,10),{position:De}=Ie.attributes;for(let Rt=0;Rt<De.count;Rt++){let Ot=De.getY(Rt)/.1;De.setZ(Rt,.006+.012*Math.max(0,Ot)**2)}Ie.computeVertexNormals();let Xe=Ie.clone();Xe.index.array.reverse(),Xe.computeVertexNormals(),Ce(te+1+Me,Ie,h,Be),Ce(te+1+Me,Xe,h,Be);let Ze=(Rt,Ot,Pi,mi=c)=>Ce(te+1+Me,Rt.translate(Ot,Pi,.007),mi,Be);Ze(mm(we,.1,!1),-.058,-.018);for(let[Rt,Ot,Pi]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ze(new at(Pi,.008,.002),Rt,Ot);Ze(Ti([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),J.push({door:new z(ee,1.292,-.022).sub(W),paper:new z(ee,1.258,.016).sub(W),first:te})}function se(){for(let ie of[-1,1]){let te=ie*.668;if(Z(O,kn(Vh(.236,.3,.02),oc(0,.02,.007,Math.PI,0,5)),e,te,-.045),w==="gate"){for(let ee of[-1,1]){let ue=te+ee*.052;de(O,o,ue,.002,.024,.07,.16,.02,.009),K(O,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],ue,-.012,0,20),de(O,t,ue,.016,.064,.017,.082,.02,.007)}for(let ee=0;ee<5;ee++)K(O,ee===2?e:s,[[.0135,.018],[.013,.028],[0,.03]],te+(ee-2)*.041,-.138,0,12)}else for(let ee=0;ee<3;ee++)for(let ue of[-1,1]){let xe=te+ue*.053,Re=.048-ee*.092;de(O,u,xe,Re,.024,.094,.08,.022,.006),de(O,e,xe,Re-.014,.042,.036,.012,.018,.005),de(O,o,xe,Re+.018,.0355,.05,.015,.002,.001)}for(let ee of[-.222,.148])Y(O,ie*.772,ee,.02,.012)}}me();let re=new xt,ae;if(A){re.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),ae=Ae(1.16,.178,-.222);let te=Ue(O,0,.054,0,.85);Se(Wo(re,10),[ae.hole,te]),Ke(),N()}else{re.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),ae=Ae(.94,.332,-.045),Se(Wo(re,7),[ae.hole]),se();let ee=new ze().makeRotationX(_).setPosition(0,1.282,-.082);fe(ee,s,0,-.012,-.05,.16,.175,.1,.02),Ue(ee,0,0,.006,.46);for(let ue of[-1,1])w==="gate"?(ne(ue,ue<0?3:8),fe(U,s,ue*.236,1.2,-.15,.2,.1,.1,.02)):$(ue,ue<0?3:6)}let ye=new Ve(Ft(k),C);for(let ie of k)ie.dispose();L.add(ye),n.add(L);let{normal:Ee,travel:F}=p[w],I=new z(3.4,.92,-.3),G=new z,Q=1/0,le=!1;function X(){let ie=le?0:nd(Q),te=le?+(Q<is):id(Q);P.value[1].copy(Ee).multiplyScalar(-F*ie),P.value[2].copy(P.value[1]),V.value.copy(G).lerp(I,te),D.value.w=.12+.5*te}function pe(ie,te){te?P.value[ie].copy(te):P.value[ie].set(0,0,0)}function he(ie,te,ee){let xe=mM(w,ie,te,w===ee);ae.paint(xe,A),xe.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),X(),J.forEach((Re,Te)=>{let Ne=xe.lanes&&te[Te],{first:j}=Re;if(w==="gate"){let be=xm(Ne,ie.row),Ce=be==="free"?.02:0;P.value[j].set(-Ce,0,0),P.value[j+1].set(Ce,0,0),pe(j+2,be==="spent"&&Re.barred);for(let[Be,we]of["A","B"].entries())pe(j+3+Be,Ne?.slot===we&&Re[be])}else{pe(j,(!Ne||Ne.receipt==="Pending")&&Re.door);for(let[be,Ce]of["A","B"].entries())pe(j+1+be,Ne?.receipt===Ce&&Re.paper)}})}return{update:he,press(ie,te){return Q<is?!1:(le=te,Q=ie||te?0:js,X(),!0)},tick(ie){Q!==1/0&&(Q+=ie,Q>=is&&(Q=1/0),X())}}}let x={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(x);function M(w,E,T){for(let A of b)A.update(w,E,T)}function R(w,E=!1,T=!1){return Object.hasOwn(x,w)&&x[w].press(E,T)}function S(w){for(let E of b)E.tick(w)}return M({scene:"deck"},[],"main"),{update:M,press:R,tick:S,anchors:p}}var ad=Math.PI*2,{sin:Qs,cos:cc}=Math,Gh=166,{smoothstep:Wh,lerp:lc}=st,ym=(n,e,t)=>new z(n,e,t);function hc(n,e,t,i=!1,s=1){let r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let u=0;u<=n;u++){let f=t(u/n,l/e);if(r.push(f.x,f.y,f.z),o.push((f.z-.3*f.x)*s/1e3,(f.y+.3*f.x)*s/1e3),!u||!l)continue;let d=r.length/3-1,h=d-n-2,g=i?d-1:h+1,v=i?h+1:d-1;a.push(h,g,d,h,d,v)}let c=new Qe;return c.setAttribute("position",new Pe(r,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function _m(n){let e=rd(),{gaze:t,lamp:i}=e.ware,s=Ct(15246920,.22,1,3),r=Ct(16303212,.16,1,3),o=Ct(9589290,.34,1,3),a=Ct(264206,.4),c=Ct(532570,.1,0,1),l=Ct(15785144,.16,0,2),u=Ct(16777215,.5,0,5),f=Ct(16777215,.1,0,6),d=[],h=(E,T)=>(d.push(od(T,E)),T);function g(E,T){h(E,Ti(T,48).rotateX(-Math.PI/2))}function v(E,T,A=40){h(E,Ti(T,A).translate(0,Gh,0))}function m(E,T,A,C=s){let P=Array.from({length:A+1},(D,B)=>E(B/A));h(C,new Hi(new jn(P),A,T,5))}g(a,[[156,0],[156,6],[148,10]]),g(s,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(s,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(u,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(s,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=E=>172-84*E**1.4;function _(E){return E<.34?120*Math.sqrt(1-((.34-E)*2.62)**2):120*Math.max(0,1-((E-.34)/.66)**1.9)**.84}function y(E,T,A=0){let C=_(E)+A*Math.min(1,(1-E)*6);return ym(C*Qs(T),p(E)+C*1.03*cc(T),112-345*E)}let x=E=>lc(1.18,.3,Wh(E,-.05,.9))+.16*Qs(Math.PI*Math.min(1,E*1.7));h(c,hc(22,20,(E,T)=>y(T,(2*E-1)*x(T),2.2),!0,2.1));let b=E=>E<.5?_(E):lc(_(.5),16,Wh(E,.42,1.3));function M(E,T,A,C,P,D,B){let V=k=>{let U=lc(T,A,k);return{s:U,r:b(U),a:lc(C,P,k),w:D*Qs(Math.PI*(.04+.96*k)**.62)**.8}},L=(k,U,O=0)=>{let{s:q,r:Z,a:fe,w:de}=V(k),K=fe+U*de/Math.max(Z,34),Y=Z+B*(1-.6*k)+O;return ym(E*Y*Qs(K),p(q)+Y*1.03*cc(K),112-345*q)};h(l,hc(9,18,(k,U)=>L(U,2*k-1,8*Math.sqrt(Math.max(0,1-(2*k-1)**2))*(1-.5*U)),E>0)),h(l,hc(2,10,(k,U)=>L(U,2*k-1,-2.5),E<0));for(let k of[-1,1])m(U=>L(U,k),1.9,18);m(k=>L(.05+.85*k,.1-.25*k,7.6*(1-.5*k)),.75,10,o)}for(let E of[-1,1]){let T=E>0;h(l,hc(22,20,(C,P)=>y(P,E*lc(x(P),Math.PI,C)),T)),m(C=>y(C*.96,E*x(C*.96),2),2.4,28),M(E,.4,1.3,1.7,2.02,27,5),M(E,.33,1.13,1.5,1.66,33,13),M(E,.27,.92,1.24,1.3,38,21);let A=(C,P)=>y(.24+.058*cc(ad*C)*P,E*(2.24+.13*Qs(ad*C)*P),1.6);h(a,hc(14,1,A,T)),m(C=>A(C,1),2,14);for(let C=-2;C<=2;C++){let P=Math.sqrt(1-(C/2.9)**2);m(D=>y(.24+.058*C/2.9,E*(2.24+.13*P*(2*D-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(s,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(r,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let E=0;E<12;E++){let T=E%3===0,A=new at(T?2.6:1.6,T?7:4,2).translate(0,63.5,124.6);h(a,A.rotateZ(E*ad/12).translate(0,Gh,0))}let R=Ti([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Gh,0);for(let E=0;E<R.attributes.uv.count;E++){let{position:T,uv:A}=R.attributes;A.setXY(E,T.getX(E)/47.5,(T.getY(E)-Gh)/47.5)}h(f,R);let S=new Ve(Ft(d),e);for(let E of d)E.dispose();S.name="Guide \u2022 charging perch",S.position.set(.69,1.38,-.38),S.rotation.y=-1.24,S.scale.setScalar(.001),S.castShadow=S.receiveShadow=!0,n.add(S);function w(E,T){let A=T?.alert??0,C=T?.dawn??.5;t.value.set(.16+.07*Qs(E*.71)*Qs(E*.36),.03+.035*Qs(E*.91)-.05*A,.3+.07*Wh(C,.5,1)-.13*A+.008*cc(E*1.64),1+.25*Wh(C,.5,1));let P=.82+.1*cc(E*.8);i.value.set(1.3*P,.3*P,-.12*P)}return w(0),{update:w}}var Xh=(n,e,t,i)=>[n,e,t,i].map(s=>Math.round(s*1e4)+0).join();function Ai(n,e,t=0,i=0,s=0){return Array.from({length:n},(r,o)=>{let a=s+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function Mm(n,e,t){let i=e/2/Math.cos(Math.PI/8),s=i*Math.sin(Math.PI/8)*Math.SQRT2,r=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Ai(4,s,r+a*e,c*e)});a<n&&o.push({points:Ai(8,i,r+(a+.5)*e,0,Math.PI/8),reach:2})}return bm(bm(uc(o,t),-e/2,e/2),r,-r,0)}function uc(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,u=a.map(([f,d],h)=>{let[g,v]=a[(h+1)%l],m=Math.hypot(g-f,v-d),p=(g-f)/m,_=(v-d)/m,y=Math.cos(e),x=Math.sin(e);return{x:(f+g)/2,y:(d+v)/2,ahead:[p*y-_*x,_*y+p*x],behind:[-p*y-_*x,-_*y+p*x]}});u.forEach((f,d)=>{let h=u[(d+c)%l],[g,v]=f.ahead,[m,p]=h.behind,_=((h.x-f.x)*p-(h.y-f.y)*m)/(g*p-v*m);t.push({points:[[f.x,f.y],[f.x+_*g,f.y+_*v],[h.x,h.y]],from:Xh(f.x,f.y,g,v),to:Xh(h.x,h.y,-m,-p),start:Xh(f.x,f.y,-g,-v),end:Xh(h.x,h.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let s=new Set;function r(a){let c=[],l;for(;;){let u=i.get(a);if(!u||s.has(u[0]))return{bends:c,last:l,closed:!!u};let[f,d]=u;s.add(f),c.push(f.points[1]),l=f.points[d?0:2],a=d?f.start:f.to}}let o=[];for(let a of t){if(s.has(a))continue;s.add(a);let c=r(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=r(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function bm(n,e,t,i=1){let s=[];for(let{points:r,closed:o}of n){let a=f=>f[i]>e-1e-6&&f[i]<t+1e-6;if(o&&r.every(a)){s.push({points:r,closed:o});continue}let c=o?[...r,r[0]]:r;if(o){let f=r.findIndex(d=>!a(d));c=[...r.slice(f),...r.slice(0,f+1)]}let l=[],u=()=>{l.length>1&&s.push({points:l,closed:!1}),l=[]};for(let f=0;f<c.length;f++){let d=c[f],h=c[f+1];if(a(d)&&l.push(d),!h)break;let g=[e,t].map(v=>(v-d[i])/(h[i]-d[i])).filter(v=>v>1e-6&&v<1-1e-6).sort((v,m)=>v-m);for(let v of g)l.push([d[0]+v*(h[0]-d[0]),d[1]+v*(h[1]-d[1])]),l.length>1&&u();!g.length&&!a(h)&&u()}u()}return s}function fc(n){let e=n.map(s=>({...s,crossings:[]})),t=[];e.forEach((s,r)=>{let o=s.points.length-(s.closed?0:1);for(let a=0;a<o;a++)t.push([r,a,s.points[a],s.points[(a+1)%s.points.length]])});for(let s=0;s<t.length;s++){let[r,o,a,c]=t[s],l=c[0]-a[0],u=c[1]-a[1];for(let f=s+1;f<t.length;f++){let[d,h,g,v]=t[f],m=v[0]-g[0],p=v[1]-g[1],_=l*p-u*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],x=g[1]-a[1],b=(y*p-x*m)/_,M=(y*u-x*l)/_;if(b<1e-5||b>1-1e-5||M<1e-5||M>1-1e-5)continue;let R={at:o+b,strand:r},S={at:h+M,strand:d,other:R};R.other=S,e[r].crossings.push(R),e[d].crossings.push(S)}}for(let s of e)s.crossings.sort((r,o)=>r.at-o.at);let i=[];for(let s of e)if(!(!s.crossings.length||s.crossings[0].over!==void 0)){s.crossings[0].over=!0,i.push(s);for(let r of i){let o=r.crossings.findIndex(l=>l.over!==void 0);r.crossings.forEach((l,u)=>{if(l.over!==void 0)return;l.over=r.crossings[o].over===((u-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let f=e[l.other.strand];i.includes(f)||i.push(f)});let a=r.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function bM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=i()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*i(),f=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(r*256+c);e[d]=128+u,e[d+1]=190+u+23*f,e[d+3]=255}}let s=new Yt(e,256,256);return s.wrapS=s.wrapT=Bt,s.magFilter=St,s.minFilter=Dt,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var Yh=`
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
`;function Zh(n,e=""){return n.replace("#include <lights_fragment_begin>",rt.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function MM(n){let e=bM(),t=new it({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Zh(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${Yh}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function ld({half:n,spring:e,radius:t,turn:i,apex:s},r=12,o=12,a=3){let c=n-t,l=Math.cos(i),u=Math.sin(i),f=c+t*l,d=e+t*u,h=-f,g=s-d,v=-(h*h+g*g)/(2*(h*l+g*u)),m=f-v*l,p=d-v*u,_=Math.atan2(s-p,-m),y=[];for(let x=0;x<=r;x++){let b=_+(i-_)*x/r;y.push({x:m+v*Math.cos(b),y:p+v*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let x=1;x<=o;x++){let b=i*(1-x/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let x=1;x<=a;x++)y.push({x:n,y:e*(1-x/a),nx:1,ny:0});return y}var cd=(n,e)=>ld({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function qh(){let n=[],e=[],t=[],i=[],s=[],r=[];function o(m,p,_,y,x,b,M,R=1,S=1){n.push(p,_,y),e.push(x,b,M);let w=Math.abs(x),E=Math.abs(b),T=Math.abs(M);return w>=E&&w>=T?t.push(y,_):E>=T?t.push(p,y):t.push(p,_),i.push(m.r,m.g,m.b,R),s.push(m.metal,m.rough,m.service*S,m.siren),n.length/3-1}function a(m,p,_,y,x,b,M=1,R=1){let S=y[0]-p[0],w=y[1]-p[1],E=y[2]-p[2],T=x[0]-_[0],A=x[1]-_[1],C=x[2]-_[2],P=w*C-E*A,D=E*T-S*C,B=S*A-w*T,V=Math.hypot(P,D,B);if(V<1e-9)return;let L=P*b[0]+D*b[1]+B*b[2]<0,k=(L?-1:1)/V;P*=k,D*=k,B*=k;let U=(q,Z)=>typeof q=="number"?q:q[Z],O=o(m,...p,P,D,B,U(M,0),U(R,0));o(m,..._,P,D,B,U(M,1),U(R,1)),o(m,...y,P,D,B,U(M,2),U(R,2)),o(m,...x,P,D,B,U(M,3),U(R,3)),L?r.push(O,O+2,O+1,O,O+3,O+2):r.push(O,O+1,O+2,O,O+2,O+3)}function c(m,p,_,y=1,x=y,b=1,M=1){let R=n.length/3,S=null;p.forEach((w,E)=>{let T=_[E];if(o(m,...w,y,b),o(m,...T,x,M),!E)return;let A=p[E-1],C=_[E-1];if(S===null){let D=T[0]-A[0],B=T[1]-A[1],V=T[2]-A[2],L=C[0]-w[0],k=C[1]-w[1],U=C[2]-w[2],O=(B*U-V*k)*w[3]+(V*L-D*U)*w[4]+(D*k-B*L)*w[5];Math.abs(O)>1e-12&&(S=O<0)}let P=R+2*E;S?r.push(P-2,P+1,P,P-2,P-1,P+1):r.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,p,_,y,x,b,M,R="",S=1){let w={r:[[_,y,b],[_,x,b],[_,x,M],[_,y,M],[1,0,0]],l:[[p,y,b],[p,y,M],[p,x,M],[p,x,b],[-1,0,0]],t:[[p,x,b],[p,x,M],[_,x,M],[_,x,b],[0,1,0]],b:[[p,y,b],[_,y,b],[_,y,M],[p,y,M],[0,-1,0]],f:[[p,y,M],[_,y,M],[_,x,M],[p,x,M],[0,0,1]],k:[[p,y,b],[p,x,b],[_,x,b],[_,y,b],[0,0,-1]]};for(let E in w)R.includes(E)||a(m,...w[E],S)}function u(m,p,_,y,x=8,b=!1){let M=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],R=Math.hypot(...M);M.forEach((P,D)=>{M[D]=P/R});let S=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],w=[M[1]*S[2]-M[2]*S[1],M[2]*S[0]-M[0]*S[2],M[0]*S[1]-M[1]*S[0]],E=1/Math.hypot(...w);w.forEach((P,D)=>{w[D]=P*E});let T=[M[1]*w[2]-M[2]*w[1],M[2]*w[0]-M[0]*w[2],M[0]*w[1]-M[1]*w[0]],A=[],C=[];for(let P=0;P<=x;P++){let D=Math.cos(P*2*Math.PI/x),B=Math.sin(P*2*Math.PI/x),V=[0,1,2].map(L=>D*w[L]+B*T[L]);A.push([p[0]+y*V[0],p[1]+y*V[1],p[2]+y*V[2],...V]),C.push([_[0]+y*V[0],_[1]+y*V[1],_[2]+y*V[2],...V])}if(c(m,A,C),b)for(let[P,D]of[[A,-1],[C,1]])for(let B=1;B<x-1;B+=2){let V=M.map(L=>L*D);a(m,P[0].slice(0,3),P[B].slice(0,3),P[B+1].slice(0,3),P[Math.min(B+2,x)].slice(0,3),V)}}function f(m,p,_,y){for(let x=1;x<m.length;x++){let b=m[x-1],M=m[x];if(!M.m)continue;let R=M.x-b.x,S=M.r-b.r,w=Math.hypot(R,S),E=[],T=[];for(let A=0;A<=y;A++){let C=Math.cos(A*2*Math.PI/y),P=Math.sin(A*2*Math.PI/y),D=[S/w,-R/w*P,-R/w*C];E.push([b.x,p+b.r*P,_+(b.z??0)+b.r*C,...D]),T.push([M.x,p+M.r*P,_+(M.z??0)+M.r*C,...D])}c(M.m,E,T,b.shade??1,M.shade??1,M.lit?.[0]??1,M.lit?.[1]??1)}}function d(m,p,_,{faces:y=[-1,1],scale:x=null}={}){for(let b of y){let[M,R]=_[0];for(let[S,w,E,T=1]of _.slice(1)){let A=S-M,C=w-R,P=Math.hypot(A,C),D=[],B=[];m.forEach((V,L)=>{let[k,U]=x?x(V,L):[1,1],O=V.x?V.nx:0,q=V.x?V.ny:1/V.ny,Z=[-V.nx*C/P,-V.ny*C/P,b*A/P];D.push([V.x+M*k*O,V.y+M*k*q,p+b*R*U,...Z]),B.push([V.x+S*k*O,V.y+S*k*q,p+b*w*U,...Z])}),E&&c(E,D,B,T),M=S,R=w}}}function h(m,p,_,y,x,b){let M=p.length,R=C=>{let P=p[(C+M)%M],D=p[(C+1)%M],B=Math.hypot(D[0]-P[0],D[1]-P[1]);return[(P[1]-D[1])/B,(D[0]-P[0])/B]},S=p.map(([C,P,D=0],B)=>{let V=R(!_&&!B?0:B-1),L=R(!_&&B===M-1?B-1:B),k=V[0]+L[0],U=V[1]+L[1],O=Math.hypot(k,U);k/=O,U/=O;let q=x/2/Math.max(.34,k*L[0]+U*L[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([Z,fe])=>y(C+Z*q*k,P+Z*q*U,fe*(b+D)))}),[w,E]=p[0],T=y(w,E,0),A=y(w,E,1).map((C,P)=>C-T[P]);for(let C=0;C<(_?M:M-1);C++){let P=S[C],D=S[(C+1)%M];for(let B=0;B<3;B++)a(m,P[B],D[B],D[B+1],P[B+1],A)}}function g(m,p,_,y,x,b){for(let{points:M,closed:R,crossings:S}of p){let w=[],E=M.length-(R?0:1);for(let T=0;T<E;T++){let[A,C]=M[T],[P,D]=M[(T+1)%M.length],B=.72*y/Math.hypot(P-A,D-C);w.push([A,C,0]);let V=0;for(let{at:L,over:k}of S){if(Math.floor(L)!==T)continue;let U=L-T,O=k?b:-b;for(let q of[Math.max(U-B,V+.02),Math.min(U+B,.985)])q<=V||(w.push([A+q*(P-A),C+q*(D-C),O]),V=q)}}R||w.push([...M.at(-1),0]),h(m,w,R,_,y,x)}}function v(){let m=new Qe,p=n.length/3,_=new Int8Array(4*p);for(let b=0;b<p;b++)for(let M=0;M<3;M++)_[4*b+M]=Math.round(127*e[3*b+M]);let y=new Uint16Array(4*p),x=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,x[b]=255*Math.min(1,s[b])+.5;return m.setIndex(r),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new tt(_,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new tt(y,4,!0)),m.setAttribute("finish",new tt(x,4,!0)),m}return{face:a,strip:c,box:l,rod:u,turned:f,sweep:d,strap:h,weave:g,finish:v}}function Em(n){let e=new pt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Fe},bounce:{value:new Fe}},i=MM(t),s=(N,W,J,ne=0,$=0)=>{let{r:se,g:re,b:ae}=new Fe(N);return{r:se,g:re,b:ae,metal:W,rough:J,service:ne/8,siren:$}},r=s(329999,.3,.74),o=s(1713202,.5,.5),a=s(923169,.42,.58),c=s(3556954,.7,.4),l=s(666211,.3,.36),u=s(14721098,.94,.28),f=s(9328176,.85,.4),d=s(16754243,.2,.4,.5),h=s(16752955,.1,.4,4.6),g=s(8117478,.1,.4,1.1),v=s(2821385,.2,.3,0,1),m=(N,W=16752955)=>s(W,.1,.5,N),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=ld(p,14,12,2),x=ld({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=N=>{let W=1;for(;W<x.length-1&&x[W].x<N;)W++;let J=x[W-1],ne=x[W];return J.y+(ne.y-J.y)*(N-J.x)/(ne.x-J.x)+.22},M={rise:.66,run:.92,width:Math.hypot(.66,.92)};function R(N,W,J){let ne=W/M.width,$=-J*M.run/M.width;return[N.x+(M.rise*ne+$)*N.nx,N.y+(M.rise*ne+$)*N.ny,-7.42+M.run*ne+J*M.rise/M.width]}let S=qh(),w=qh(),E=qh(),T=qh();function A(){let N=s(16754243,.2,.4,.3);w.sweep(_,-7.7,[[.02,0],[.02,.046,r],[.008,.058,f],[.008,.084,N],[-.006,.1,u],[-.004,.15,a],[.012,.18,f],[0,.2,u],[0,.225,u],[.02,.245,f],[.02,.28,r],[.075,.28,r],[.088,.292,u],[.104,.292,u],[.115,.28,f],[.62,.28,a]]);let W=_.filter($=>$.y>3.6);for(let[$,se,re,ae,ye]of[[0,.05,f,0,.035],[.05,.085,u,.035,.035],[.085,.12,f,.035,0],[.12,.2,r,0,0],[.2,.214,u,.006,.006],[.214,.93,a,0,0],[.93,.944,u,.006,.006],[.944,1.02,r,0,0],[1.02,1.06,f,0,.04],[1.06,1.1,u,.04,.04],[1.1,1.132,f,.04,0]]){let Ee=(F,I)=>W.map(G=>{let Q=(ye-ae)/(se-$),le=M.rise/M.width,X=M.run/M.width,pe=1/Math.hypot(1,Q),he=-Q*pe;return[...R(G,F,I),G.nx*(he*le-pe*X),G.ny*(he*le-pe*X),he*X+pe*le]});w.strip(re,Ee($,ae),Ee(se,ye))}let J=[],ne=[];for(let $ of W){let[se,re]=R($,M.width,0);J.push([se,re,-6.47,0,0,-1]),ne.push([se,Math.min(re,se<5.85?b(se):5.2),-6.47,0,0,-1])}w.strip(r,J,ne);for(let $ of[4.35,5.5]){let se=W.findIndex(ye=>ye.x>$),re=W[se],ae=(ye,Ee,F)=>R({x:re.x+ye*re.ny,y:re.y-ye*re.nx,nx:re.nx,ny:re.ny},Ee,F);w.strap(f,[[-.27,.566],[.27,.566]],!1,ae,.15,.03),w.strap(h,[[-.21,.566],[.21,.566]],!1,ae,.045,.042)}}function C(){let{half:ne,spring:$,radius:se,turn:re,apex:ae}=p,ye=ne-se+se*Math.cos(re),Ee=$+se*Math.sin(re),F=-(ye*ye+(ae-Ee)**2)/(2*((ae-Ee)*Math.sin(re)-ye*Math.cos(re))),I=ye-F*Math.cos(re),G=Ee-F*Math.sin(re),Q=(te,ee,ue)=>{let xe=(Math.abs(te)-I)/F,Re=Math.sqrt(1-xe*xe);return R({x:te,y:G+F*Re,nx:Math.sign(te)*xe,ny:Re},ee+.566,ue)},le=[0,-.81,.58],X=te=>Math.abs(te)<2.94?.5:.5*(3.48-Math.abs(te))/(3.48-2.94),pe=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let te=1;te<pe.length;te++){let ee=pe[te-1],ue=pe[te];S.face(l,Q(ee,-X(ee),.012),Q(ue,-X(ue),.012),Q(ue,X(ue),.012),Q(ee,X(ee),.012),le)}let he=(te,ee,ue)=>Q(te,ee,ue+.012),ie=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];S.strap(u,ie,!0,he,.05,.062),S.strap(f,ie.map(([te,ee])=>[te*.985,ee*.885]),!0,he,.016,.022),S.weave(u,fc(Mm(7,.84,1.12)),(te,ee,ue)=>he(te,1.05*ee,ue),.042,.036,.016);for(let te of[-1,1])S.strap(f,[[te*2.955,-.445],[te*2.955,.445]],!1,he,.03,.058);for(let te=-3;te<=3;te++){let ee=Ai(8,te?.062:.078,te*.84,0,Math.PI/8);S.strap(te?f:u,ee,!0,he,.022,.03),S.face(te?d:g,...[1,3,5,7].map(ue=>he(...ee[ue],.012)),le)}for(let te of[-1,1])S.strap(u,Ai(4,.1,te*3.16,0),!0,he,.024,.03)}function P(){S.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),S.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),S.box(u,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let N=-6;N<=6;N++){let W=N*1.18;S.box(o,W-.55,W+.55,.055,.235,-7.57,-7.525,"kb"),S.box(f,W-.16,W+.16,.1,.18,-7.525,-7.5,"k"),S.box(h,W-.132,W+.132,.122,.158,-7.5,-7.485,"k")}for(let[N,W,J,ne]of[[.99,.038,u,20],[.923,.016,f,8],[.48,.017,c,8]])S.rod(J,[-7.78,N,-7.35],[7.78,N,-7.35],W,ne);for(let N=-5;N<=5;N++){let W=N*1.516;S.rod(o,[W,0,-7.35],[W,.982,-7.35],.032,8);for(let[J,ne,$,se]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,u],[.87,.1,.046,f]])S.rod(se,[W,J,-7.35],[W,J+ne,-7.35],$,10,J<.87);S.rod(f,[W-.058,.99,-7.35],[W+.058,.99,-7.35],.048,14);for(let J of[-1,1])S.rod(u,[W+J*.046,.99,-7.35],[W+J*.067,.99,-7.35],.052,16,!0)}}function D(N,W,J){let ne=({y:$,x:se})=>{let re=Math.exp(-((($-4.3)/1.25)**2)),ae=Math.max(0,1-$/.9);return[.86+.75*re*(se>4?1:0)+.1*ae,1+.28*ae*ae-.2*Math.max(0,1-se/7)]};if(N.sweep(x,W,[[.055,0],[.055,.042,r,.5],[.012,.056,f],[0,.07,u],[0,.088,u],[.012,.1,f],[.012,.2,o],[.045,.252,c],[.05,.262,u],[.07,.262,u],[.08,.25,r,.5],[.1,.25,r,.5],[.108,.268,f],[.36,.268,o],[.372,.25,r,.5],[.392,.25,u],[.402,.232,r,.5],[.72,.2,a,.7]],{scale:ne}),N.box(f,7.735,7.8,.92,2.2,W-.058,W+.058,"r"),N.box(h,7.726,7.74,1,2.12,W-.017,W+.017,"r"),N.box(c,7.7,8.05,0,.13,W-.4,W+.4,"br"),N.box(u,7.712,8.05,.13,.152,W-.385,W+.385,"br"),!!J)for(let $=1;$<x.length;$++){let se=x[$-1],re=x[$],ae=Math.hypot(re.x-se.x,re.y-se.y),ye=Math.max(1,Math.round(ae/.42));for(let Ee=0;Ee<ye;Ee++){let F=(Ee+.16)/ye,I=(Ee+.84)/ye;if(se.y+(re.y-se.y)*F<.3)continue;let[G,Q]=ne(se),[le,X]=ne(re);for(let pe of[-1,1]){let he=(te,ee)=>{let ue=G+(le-G)*te,xe=Q+(X-Q)*te,Re=se.nx+(re.nx-se.nx)*te,Te=se.ny+(re.ny-se.ny)*te;return[se.x+(re.x-se.x)*te+ee*ue*Re,se.y+(re.y-se.y)*te+ee*ue*Te,W+pe*(.268*xe+.006)]},ie=.1/ae;N.face(v,he(F,.17),he(I,.17),he(I+ie,.235),he(F+ie,.235),[0,0,pe])}}}}let B=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function V(N,W,J,ne){let $=(J-W)/ne,se=.28,re=.27,ae=m(2.6,3021586);for(let ye=0;ye<3;ye++){let Ee=7.98-ye*re,F=Ee-re,I=3.2+ye*se,G=I+se,Q=X=>Ee-re*(1-Math.sqrt(Math.max(0,1-X*X))),le=ye%2?ne+1:ne;for(let X=0;X<le;X++){let pe=W+(X-ye%2/2)*$;for(let he of[0,1]){let ie=te=>Math.min(J,Math.max(W,pe+(he?1-te:te)*$));if(!(Math.abs(ie(0)-ie(.5))<1e-6)){for(let te=1;te<B.length;te++){let[ee,ue]=B[te-1],[xe,Re]=B[te],Te=I+ue*se*.93,Ne=I+Re*se*.93;N.face(ae,[F,Te,ie(ee)],[F,Ne,ie(xe)],[Q(Re),Ne,ie(.5)],[Q(ue),Te,ie(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-ue)**2]),N.face(o,[F,Te,ie(ee)],[F,Ne,ie(xe)],[F,G,ie(xe)],[F,G,ie(ee)],[-1,0,0],[.7,.7,1,1]);let j=be=>be-.055*(1-be);ee&&N.face(f,[F-.004,Te,ie(ee)],[F-.004,Ne,ie(xe)],[F-.004,Ne+.016,ie(j(xe))],[F-.004,Te+.008,ie(j(ee))],[-1,0,0])}N.face(ae,[F,I,ie(0)],[Ee,I,ie(.5)],[Ee,I,ie(0)],[Ee,I,ie(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!he&&ie(0)>W&&N.box(u,F-.012,F+.016,I-.02,I+.03,ie(0)-.012,ie(0)+.012,"r")}}}}}function L(N,W,J,ne,$){V(N,W,J,ne),N.box(o,7.1,8.42,4.04,4.16,W,J,"r"),N.box(u,7.088,7.1,4.16-.034,4.16-.012,W,J,"r"),N.box(f,7.088,7.1,4.052,4.064,W,J,"r");let re=Math.max(2,Math.round((J-W)/.82));for(let I=0;I<=re;I++){let G=W+.05+(J-W-.1)*I/re;N.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),N.box(f,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),I&&I%2&&N.box(h,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[I,G,Q]of[[.92,.024,u],[.62,.011,f],[.32,.011,f]])N.rod(Q,[7.16,4.16+I,W+.03],[7.16,4.16+I,J-.03],G,6);N.face(a,[8.34,4.16,W],[8.34,4.16,J],[8.34,6.4,J],[8.34,6.4,W],[-1,0,0]);let ae=Math.max(2,Math.round((J-W)/.8));for(let I=1;I<ae;I++){let G=W+(J-W)*I/ae;Math.abs(G-$)>.55&&N.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let ye=cd(.36,1.72),Ee=m(1),F=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let G=1;G<ye.length;G++){let Q=ye[G-1],le=ye[G],X=(pe,he,ie)=>[he,4.16+pe.y+ie*(pe.x?pe.ny:1),$+I*(pe.x+(pe.x?ie*pe.nx:0))];for(let[pe,he]of G===ye.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ie={...Q,y:le.y+(Q.y-le.y)*he},te={...le,y:le.y+(Q.y-le.y)*pe};N.face(Ee,X(ie,8.33,0),X(te,8.33,0),[8.33,4.16+te.y,$],[8.33,4.16+ie.y,$],[-1,0,0],.5,[F(ie.y),F(te.y),F(te.y)*1.25,F(ie.y)*1.25])}N.face(f,X(Q,8.3,0),X(le,8.3,0),X(le,8.3,.06),X(Q,8.3,.06),[-1,0,0])}for(let I of[$-.18,$,$+.18])N.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");N.box(a,8.29,8.33,4.16+.82,4.16+.85,$-.36,$+.36,"r"),N.face(r,[5.95,5.36,W],[5.95,5.36,J],[8.42,6.34,J],[8.42,6.34,W],[0,-1,0],.35)}function k(){w.box(r,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(r,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(r,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),E.face(r,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),E.face(r,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),E.face(r,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let J of[1.46,1.98])E.box(a,7.95,8.42,0,6.4,J-.012,J+.012,"rtb");let N=[],W=[];for(let J of _){let[ne,$]=R(J,M.width,0);N.push([ne,$,-6.52,0,0,1]),W.push([ne+(8.42-ne)*J.nx,$+(6.42-$)*J.ny,-6.52,0,0,1])}w.strip(r,N.slice(0,26),W.slice(0,26),.5)}function U(N,W,J,ne,$){for(let[ae,ye]of ne)for(let Ee=0;Ee<$;Ee++){let F=W+(J-W)*Ee/$,I=W+(J-W)*(Ee+1)/$,G=(X,pe,he=0)=>[X,b(X)+he,pe],Q=(X,pe)=>[G(ae+X,F+X,pe),G(ye-X,F+X,pe),G(ye-X,I-X,pe),G(ae+X,I-X,pe)],le=[[Q(0,0),Q(.1,0),o,1],[Q(.1,0),Q(.114,.004),u,.8],[Q(.114,.004),Q(.15,.06),a,.8],[Q(.15,.06),Q(.24,.06),o,.7],[Q(.24,.06),Q(.27,.11),a,.5]];for(let[X,pe,he,ie]of le)for(let te=0;te<4;te++)N.face(he,X[te],X[(te+1)%4],pe[(te+1)%4],pe[te],[0,-1,0],ie);N.face(a,...Q(.27,.11),[0,-1,0],.8)}let se=b(5.85);N.box(o,5.74,5.98,se-.2,se+.12,W,J,"tfk"),N.box(u,5.728,5.74,se-.17,se-.15,W,J,"rfk"),N.box(f,5.76,5.96,se-.214,se-.2,W,J,"tfk");let re=Math.round((J-W)/.95);for(let ae=0;ae<re;ae++){let ye=W+(J-W)*(ae+.5)/re;N.box(h,5.835,5.885,se-.222,se-.213,ye-.11,ye+.11,"t")}}function O(N,W,J,ne,$,se,re=a){let ae=new xt([[J,0],[ne,0],[ne,$],[J,$]].map(I=>new _e(...I)));for(let I of se)ae.holes.push(new Rn(I.map(G=>new _e(...G))));let ye=new Oi(ae),Ee=ye.attributes.position,F=ye.index;for(let I=0;I<F.count;I+=3){let[G,Q,le]=[0,1,2].map(X=>{let pe=F.getX(I+X);return[W,Ee.getY(pe),Ee.getX(pe)]});N.face(re,G,Q,le,le,[-1,0,0])}ye.dispose()}function q(N,W,J,ne,$=.12){let se=cd(J,ne-$),re=se.map(I=>[W+I.x,$+I.y]).concat(se.slice(1).reverse().map(I=>[W-I.x,$+I.y]));for(let I of[-1,1])for(let G=1;G<se.length;G++){let Q=se[G-1],le=se[G],X=(pe,he,ie=0)=>[he,$+pe.y+ie*(pe.x?pe.ny:1),W+I*(pe.x+(pe.x?ie*pe.nx:0))];N.face(o,X(Q,7.98),X(le,7.98),X(le,8.32),X(Q,8.32),[-1,-Z(Q),-I*Z(Q)],[1,1,.4,.4]),N.face(u,X(Q,7.972),X(le,7.972),X(le,7.972,.022),X(Q,7.972,.022),[-1,0,0]),N.face(f,X(Q,7.975,.05),X(le,7.975,.05),X(le,7.975,.062),X(Q,7.975,.062),[-1,0,0])}let ae=[0,.12,.3,.6,1.05,1.7,ne-$],ye=m(4.6,2758411),Ee=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<ae.length;I++)for(let G of[-1,1]){let Q=ae[I-1],le=ae[I];N.face(ye,[8.32,$+Q,W],[8.32,$+Q,W+G*J],[8.32,$+le,W+G*J],[8.32,$+le,W],[-1,0,0],[.7,.3,.3,.7],[Ee(Q),.35*Ee(Q),.35*Ee(le),Ee(le)])}N.box(u,8.306,8.32,$+.3,1.84,W-.008,W+.008,"r");let F=(I,G,Q)=>[8.318-Q,2.02+G,W+I];N.strap(u,Ai(8,.13,0,0,Math.PI/8),!0,F,.018,.02);for(let I of[0,Math.PI/4])N.strap(f,Ai(4,.118,0,0,I),!0,F,.014,.014+.004*I);return N.box(f,7.965,8.3,$,$+.045,W-J,W+J,"rb"),N.box(h,7.95,7.972,$+.155,$+.195,W-J*.74,W+J*.74,"r"),N.box(a,7.955,8.02,$+.045,$+.14,W-J,W+J,"rb"),re}let Z=N=>N.ny>.02?N.ny:.02;function fe(){let ne=Array.from({length:48},(F,I)=>{let G=I*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});O(w,7.98,-7.44,-3.98,3.2,[ne]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:f},{x:7.95,r:1.665,m:u},{x:7.965,r:1.655,m:r,shade:.5},{x:7.965,r:1.635,m:r,shade:.5},{x:7.87,r:1.625,m:f},{x:7.845,r:1.6,m:u},{x:7.845,r:1.575,m:u},{x:7.862,r:1.56,m:r,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:u},{x:7.85,r:1.43,m:u},{x:7.9,r:1.415,m:f},{x:7.965,r:1.415,m:r,shade:.4},{x:7.965,r:1.32,m:r,shade:.3}],1.52,-5.73,56);for(let F=0;F<16;F++){let I=(F+.5)*Math.PI/8,G=1.52+1.515*Math.sin(I),Q=-5.73+1.515*Math.cos(I);G<.03||w.rod(u,[7.862,G,Q],[7.846,G,Q],.021,6,!0)}let $=12,se=7,re=4,ae=m(1.1,8014370);for(let F=0;F<$;F++){let I=(X,pe)=>{let he=(F+X*1.02)*2*Math.PI/$+.95*pe,ie=1.41-.27*pe**.8-.075*X;return[7.95+1.15*pe,1.52+ie*Math.sin(he),-5.73+ie*Math.cos(he),he]},G=(X,pe)=>{let he=I(X,pe),ie=I(X+.02,pe),te=I(X,pe+.02),ee=[ie[0]-he[0],ie[1]-he[1],ie[2]-he[2]],ue=[te[0]-he[0],te[1]-he[1],te[2]-he[2]],xe=[ee[1]*ue[2]-ee[2]*ue[1],ee[2]*ue[0]-ee[0]*ue[2],ee[0]*ue[1]-ee[1]*ue[0]],Te=(xe[1]*Math.sin(he[3])+xe[2]*Math.cos(he[3])>0?-1:1)/Math.hypot(...xe);return[he[0],he[1],he[2],xe[0]*Te,xe[1]*Te,xe[2]*Te]};for(let X=0;X<re;X++){let pe=X/re,he=(X+1)/re,ie=[],te=[];for(let ee=0;ee<=se;ee++)ie.push(G(pe,ee/se)),te.push(G(he,ee/se));w.strip(X===re-1?u:f,ie,te,.45+.5*pe,.45+.5*he)}let Q=[],le=[];for(let X=0;X<=se;X++){let pe=X/se,he=I(1,pe),ie=he[3],te=[0,Math.cos(ie),-Math.sin(ie)];Q.push([he[0],he[1],he[2],...te]);let ee=1.41-.27*pe**.8+.004;le.push([he[0],1.52+ee*Math.sin(ie),-5.73+ee*Math.cos(ie),...te])}w.strip(ae,Q,le,.9)}let ye=F=>-.82*st.smoothstep(F,8.6,14.6),Ee=[{x:9.1,r:1.14,z:ye(9.1)}];for(let F=0;F<7;F++){let I=9.28+F*.86,G=.92**F,Q=.8**F,le=(X,pe,he,ie=1)=>Ee.push({x:I+X,r:pe,m:he,z:ye(I+X),shade:ie});le(0,1.15,a,.5*G),le(.02,1.04,f,G),le(.03,1.02,u,G),le(.16,1.02,f,.7*G),le(.18,1.06,r,.4),le(.185,1.1,m(3.2*Q),1),le(.2,1.15,r,.5),Ee.push({x:I+.56,r:1.15,m:m(4.4*Q,3350543),z:ye(I+.56),shade:.4*G,lit:[1,.1]})}Ee.push({x:15.3,r:1.1,m:r,z:ye(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ye(15.3),shade:.5},{x:15.3,r:.57,m:d,z:ye(15.3)},{x:15.3,r:.01,m:r,z:ye(15.3),shade:.5}),w.turned(Ee,1.52,-5.73,40);for(let F=0;F<8;F++){let I=9+F*.78,G=I+.78,Q=-5.73+ye(I),le=-5.73+ye(G),X=.78;w.face(a,[I,X,Q-.86],[G,X,le-.86],[G,X,le+.86],[I,X,Q+.86],[0,1,0],.9-.08*F);for(let pe of[-1,1])w.face(m(1.5*.82**F),[I,X+.004,Q+pe*.62],[G,X+.004,le+pe*.62],[G,X+.004,le+pe*.65],[I,X+.004,Q+pe*.65],[0,1,0])}w.face(f,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function de(){let N=[-2.96,.96].map(W=>q(E,W,.33,2.72));O(E,7.98,-3.46,1.46,3.2,N);for(let W of[-3.42,-2.5,.5,1.42])E.box(o,7.94,7.98,0,3.2,W-.03,W+.03,"rb")}function K(){E.face(r,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),E.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),E.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),E.box(u,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,f],[2.55,.05,f],[3.38,.085,c]].forEach(([J,ne,$])=>{E.rod($,[8.2,.3,J],[8.2,3.2,J],ne,10);for(let se of[.5,1.5,2.5])E.rod(u,[8.2,se,J],[8.2,se+.035,J],ne+.014,10,!0)});for(let J=0;J<13;J++){let ne=.62+J*.17;E.face(a,[8.1,ne,2.72],[8.1,ne,3.2],[8.3,ne+.13,3.2],[8.3,ne+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let J of[2.7,3.22])E.box(c,8.06,8.32,.5,2.86,J-.02,J+.02,"rb");E.box(f,7.915,7.93,.1,.2,2.5,3.14,"r"),E.box(h,7.905,7.916,.13,.17,2.58,3.06,"r")}function Y(){E.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),E.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let N=[];for(let ae=0;ae<=10;ae++){let ye=Math.PI/2*(1-ae/10);N.push({x:3.94+.584*Math.cos(ye),y:4.94+.584*Math.sin(ye),nx:Math.cos(ye),ny:Math.sin(ye)})}for(let ae=1;ae<=N.length-1;ae++){let ye=N[ae-1],Ee=N[ae];for(let F of[-1,1])E.face(a,[ye.x,ye.y,4+F*.165],[Ee.x,Ee.y,4+F*.165],[4.6,5.6,4+F*.165],[4.6,5.6,4+F*.165],[0,0,F])}let W=[{x:0,y:5.524,nx:0,ny:1},...N,{x:4.524,y:0,nx:1,ny:0}];E.sweep(W,4,[[.03,0],[.03,.05,r],[.01,.066,f],[.01,.08,d],[0,.096,u],[.004,.18,o],[.03,.232,c],[.034,.244,u],[.052,.244,u],[.066,.23,r],[.09,.23,r],[.1,.246,f],[.27,.246,o],[.29,.22,u],[.3,.16,r]]);let J=3.72,ne=cd(1.02,4.25),$=6.42;E.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let ae of[-1,1])for(let ye=1;ye<ne.length;ye++){let Ee=ne[ye-1],F=ne[ye],I=(G,Q,le)=>[$+ae*(G.x+(G.x?Q*G.nx:0)),.16+G.y+Q*(G.x?G.ny:1),le];E.face(a,I(Ee,0,3.83),I(F,0,3.83),I(F,.09,J),I(Ee,.09,J),[0,0,-1],[.5,.5,1,1]),E.face(u,I(Ee,.09,J),I(F,.09,J),I(F,.112,J),I(Ee,.112,J),[0,0,-1]),E.face(o,I(Ee,.112,J),I(F,.112,J),I(F,.22,J+.03),I(Ee,.22,J+.03),[0,0,-1]),E.face(a,I(Ee,0,3.832),I(F,0,3.832),[$,.16+F.y,3.832],[$,.16+Ee.y,3.832],[0,0,-1],[.5,.5,1,1])}let se=(ae,ye,Ee)=>[$+ae,2.55+ye,3.83-Ee],re=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];E.strap(u,re,!0,se,.02,.02),E.strap(f,re.map(([ae,ye])=>[ae*.9,ye*.96]),!0,se,.012,.012),E.weave(u,fc(uc([{points:Ai(8,.5),reach:3}],1.12)),se,.03,.026,.01),E.strap(f,Ai(8,.56),!0,se,.02,.02),E.box(f,$-.045,$+.045,.95,1.85,3.8,3.832,"f"),E.box(h,$-.014,$+.014,1.02,1.78,3.788,3.8,"f"),E.box(o,4.85,8,0,.16,3.66,3.835,"fb"),E.box(u,4.85,8,.16,.176,3.67,3.835,"fb");for(let ae=0;ae<=4;ae++){let ye=ae*.87-.305,Ee=ae*.87+.305;E.box(r,Math.max(0,ye-.05),Ee+.05,5.93,6.05,3.78,3.835,"f"),E.box(ae?g:h,Math.max(0,ye),Ee,5.974,6.008,3.765,3.78,"f")}}function me(){let $=[0,-1,0],se=(X,pe,he)=>[X,6.24-he,-1+pe],re=(X,pe)=>[X*Math.cos(pe*2*Math.PI/64),X*Math.sin(pe*2*Math.PI/64)],ae=new xt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(X=>new _e(...X)));ae.holes.push(new Rn(Array.from({length:64},(X,pe)=>new _e(...re(2.24,pe)))));let ye=new Oi(ae),Ee=ye.attributes.position;for(let X=0;X<ye.index.count;X+=3){let[pe,he,ie]=[0,1,2].map(te=>{let ee=ye.index.getX(X+te);return[Ee.getX(ee),6.05,-1+Ee.getY(ee)]});T.face(a,pe,he,ie,ie,$)}ye.dispose();let F=X=>{for(let pe=1;pe<X.length;pe++){let[he,ie]=X[pe-1],[te,ee,ue,xe]=X[pe],Re=te-he,Te=ee-ie,Ne=Math.hypot(Re,Te),j=[],be=[];for(let Ce=0;Ce<=64;Ce++){let[Be,we]=re(1,Ce),Me=[Be*Te/-Ne,Re/Ne,we*Te/-Ne];j.push([he*Be,ie,-1+he*we,...Me]),be.push([te*Be,ee,-1+te*we,...Me])}T.strip(ue,j,be,xe??1)}};F([[2.3,6.05],[2.29,5.98,f],[2.25,5.96,u],[2.21,5.98,u],[2.19,6.03,r,.5],[2.17,6.03,d],[2.15,6,u],[2.12,6,u],[2.1,6.05,f],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=Ai(16,2.09/Math.cos(Math.PI/16));T.weave(u,fc(uc([{points:I,reach:5}],1.1)),se,.062,.06,.024);let G=Ai(16,1,0,0,Math.PI/16);T.weave(f,fc(uc([{points:G,reach:4}],1)),se,.036,.04,.014);let Q=m(.24);for(let X=0;X<16;X++){let pe=X*Math.PI/8,he=1.8*Math.cos(pe),ie=1.8*Math.sin(pe),te=Ai(8,.074,he,ie,pe);T.strap(f,te,!0,se,.02,.034),T.face(Q,...[1,3,5,7].map(ee=>se(...te[ee],.012)),$)}F([[.52,6.24],[.5,6.24-.07,f],[.46,6.24-.1,u],[.43,6.24-.09,u],[.4,6.24-.02,r,.5],[.33,6.24-.02,r,.5],[.31,6.24-.16,f],[.27,6.24-.19,u],[.24,6.24-.18,u]]);let le=[];for(let X of[.24,.13,.001])le.push(Array.from({length:25},(pe,he)=>{let ie=he*Math.PI/12;return[X*Math.cos(ie),6.24-.18+.05*(X/.24)**2,-1+X*Math.sin(ie),0,-1,0]}));T.strip(m(3),le[0],le[1],1,1,.2,.6),T.strip(m(3),le[1],le[2],1,1,.6,1)}k(),A(),C(),P(),fe(),L(w,-7.3,-3.99,10,-5.45),U(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(w,-3.72,!0),de(),L(E,-3.45,1.45,15,-1),U(E,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),D(E,1.72,!1),L(E,1.99,3.7,5,2.86),U(E,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),K(),Y(),me();for(let[N,W,J]of[["window",S],["bow",w,!0],["stern",E,!0],["rosette",T]]){let ne=W.finish();for(let $ of J?[1,-1]:[1]){let se=new Ve(ne,i);se.name="Gallery \u2022 "+N,se.scale.x=$,se.receiveShadow=!0,e.add(se)}}n.add(e);let Se=new Fe(.05,.1,.24),Ae=new Fe(.2,.25,.42),Ue=new Fe(1.15,.62,.26),Ke=new Fe(.34,.17,.06);return e.update=(N,{dawn:W,alert:J,homing:ne=0})=>{let $=Math.max(0,2*W-1);t.service.value=1-.86*J-.15*$,t.siren.value=J,t.homing.value=ne,t.daylight.value=.3+.8*$,W<.5?t.skylight.value.lerpColors(Se,Ae,2*W):t.skylight.value.lerpColors(Ae,Ue,$),t.bounce.value.copy(Ke).multiplyScalar($)},e.update(0,{dawn:.5,alert:0}),e}var Je=Math.PI,Vt=z,{lerp:qe,clamp:ei,smoothstep:cn}=st,Jh=40,hd=null;function EM(){if(hd)return hd;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=Float32Array.from({length:e*e*2},()=>.12+.76*s());for(let a=0;a<n;a++){let c=58*s(),l=a*2*Je/n;for(let u=0;u<n;u++){let f=81,d=81,h=u*e/n,g=a*e/n;for(let _=Math.floor(h)-1;_<=Math.floor(h)+1;_++)for(let y=Math.floor(g)-1;y<=Math.floor(g)+1;y++){let x=2*((_+e)%e+e*((y+e)%e)),b=h-_-r[x],M=g-y-r[x+1],R=b*b+M*M;R<f?(d=f,f=R):R<d&&(d=R)}let v=u*2*Je/n,m=.5+.5*Math.sin(v+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*v)),p=2*(a*n+u);t[p]=255-c-26*s(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(d)-Math.sqrt(f))*15)*(.12+.88*m*m)}}let o=new Yt(t,n,n,Ws);return o.wrapS=o.wrapT=Bt,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,hd=o,o}function wm(n){let e=Array.from({length:Jh},()=>new ut),t=Array.from({length:Jh},()=>new ut),i={};return Object.entries(n).forEach(([s,[r,o,a,c=0,l=0,u=0]],f)=>{let{r:d,g:h,b:g}=new Fe(r);e[f].set(d,h,g,u),t[f].set(o,a,c,l),i[s]=f}),{slot:i,paint:e,trait:t}}var wM=rt.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),SM=`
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
`,TM=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function AM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${SM}
    uniform vec4 paint[${Jh}], trait[${Jh}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",TM).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${wM}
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
  `)}function Sm(n,e,{bay:t=!1,overlay:i=null,turns:s=0}={}){let r=new it(i?{transparent:!0,depthWrite:!1}:{});return t&&(r.defines.BAY=""),i&&(r.defines.OVERLAY=""),s&&(r.defines.TURNS=s),r.grain=i||EM(),r.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:r.grain}}),AM(o)},r}var RM=(()=>{let n=[],e=[];for(let r=0;r<8;r++)n.push([r&1?1:-1,r&2?1:-1,r&4?1:-1]);let t=(r,o)=>n[r].map((a,c)=>a*(c===o?1:.8));function i(...r){let[o,a,c]=r.map(([u,f])=>new Vt(...t(u,f)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&r.reverse(),e.push(...r.map(([u,f])=>3*u+f))}function s(r,o,a,c){i(r,o,a),i(o,c,a)}for(let r=0;r<3;r++){let o=1<<(r+1)%3,a=1<<(r+2)%3,c=1<<r;for(let f of[0,c])s([f,r],[f+o,r],[f+a,r],[f+o+a,r]);let l=(r+1)%3,u=(r+2)%3;for(let f of[0,o,a,o+a])s([f,l],[f,u],[f+c,l],[f+c,u])}for(let r=0;r<8;r++)i([r,0],[r,1],[r,2]);return e})(),lt=(n,e,t)=>Array.from({length:t+1},(i,s)=>n+(e-n)*s/t);function Xo(n,e){let t=n.length,i=new Float64Array(t),s=new Float64Array(t);for(let r=1;r<t-1;r++){let o=n[r]-n[r-1],a=n[r+1]-n[r],c=6*((e[r+1]-e[r])/a-(e[r]-e[r-1])/o),l=2*(o+a)-o*s[r-1];s[r]=a/l,i[r]=(c-o*i[r-1])/l}for(let r=t-2;r>0;r--)i[r]-=s[r]*i[r+1];return r=>{let o=0;for(;o<t-2&&r>n[o+1];)o++;let a=n[o+1]-n[o],c=ei((r-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function Tm(n){let e=[],t={frame:new ze,bake:null,axle:0},i=new Vt,s=new Vt;function r(_,y,{at:x=null,spin:b=null,matrix:M=null,shade:R=1,lamp:S=1,fine:w=0}={}){let E=n.slot[_];if(E===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let T=new ze;if(b&&T.makeRotationFromEuler(new hn(...b)),M&&T.multiply(M),x&&T.setPosition(...x),T.premultiply(t.frame),y.applyMatrix4(T),T.determinant()<0){let{array:D}=y.index;for(let B=0;B<D.length;B+=3)[D[B],D[B+1]]=[D[B+1],D[B]]}let{position:A,normal:C}=y.attributes,P=new Uint8Array(A.count*4);for(let D=0;D<A.count;D++){let B=typeof R=="number"?R:R[D],V=typeof S=="number"?S:S[D];if(t.bake){let[L,k]=t.bake(i.fromBufferAttribute(A,D),s.fromBufferAttribute(C,D));B*=L,V*=k}P.set([E,255*ei(B,0,1),255*ei(V,0,1),w||t.axle],4*D)}y.setAttribute("tone",new tt(P,4,!0));for(let D of Object.keys(y.attributes))["position","normal","uv","tone"].includes(D)||y.deleteAttribute(D);e.push(y)}function o(_,y,x,b){let M=new Qe;return M.setAttribute("position",new Pe(_,3)),M.setAttribute("normal",new Pe(y,3)),M.setAttribute("uv",new Pe(x,2)),M.setIndex(b),M}function a(_,y,x,b,M,R,S,w=.006,E){if(w<.004){let B=new at(M,R,S),{uv:V,normal:L}=B.attributes;for(let k=0;k<V.count;k++)V.setXY(k,V.getX(k)*(L.getX(k)?S:M)+y,V.getY(k)*(L.getY(k)?S:R)+x+b);r(_,B,{at:[y,x,b],...E});return}let T=[M/2,R/2,S/2],A=Math.min(w,M*.45,R*.45,S*.45),C=[],P=[],D=[];for(let B=0;B<8;B++)for(let V=0;V<3;V++){let L=T.map((k,U)=>(B>>U&1?1:-1)*(U===V?k:k-A));C.push(...L),P.push(...[0,1,2].map(k=>k===V?Math.sign(L[k]):0)),D.push(...V===0?[L[2]+b,L[1]+x]:V===1?[L[0]+y,L[2]+b]:[L[0]+y,L[1]+x])}r(_,o(C,P,D,[...RM]),{at:[y,x,b],...E})}function c(_,y,x,{at:b=[0,0,0],axis:M=null,arc:R=2*Je,...S}={}){let w=[],E=[],T=[],A=[],C=y.slice(1).map(([B,V],L)=>{let k=B-y[L][0],U=V-y[L][1],O=Math.hypot(k,U)||1;return[U/O,-k/O]}),P=0;C.forEach((B,V)=>{let L=[y[V],y[V+1]],k=[C[V-1],C[V+1]].map(q=>{if(!q||q[0]*B[0]+q[1]*B[1]<.74)return B;let Z=Math.hypot(q[0]+B[0],q[1]+B[1]);return[(q[0]+B[0])/Z,(q[1]+B[1])/Z]}),U=w.length/3,O=Math.hypot(L[1][0]-L[0][0],L[1][1]-L[0][1]);for(let q=0;q<2;q++)for(let Z=0;Z<=x;Z++){let fe=R*Z/x,de=Math.sin(fe),K=Math.cos(fe);if(w.push(L[q][0]*de,L[q][1],L[q][0]*K),E.push(k[q][0]*de,k[q][1],k[q][0]*K),T.push(fe*Math.max(L[0][0],L[1][0]),P+q*O),Z&&q){let Y=U+x+1+Z,me=U+Z;L[0][0]&&A.push(me-1,me,Y),L[1][0]&&A.push(me-1,Y,Y-1)}}P+=O});let D=new ze;M&&D.makeRotationFromQuaternion(new tn().setFromUnitVectors(new Vt(0,1,0),new Vt(...M).normalize())),r(_,o(w,E,T,A),{matrix:D,at:b,...S})}function l(_,y,x,b,{sides:M=x<.03?8:x<.08?12:20,top:R=x,edge:S=Math.min(.006,b*.3,x*.3),axis:w,...E}={}){let T=b/2;c(_,x<.03?[[0,-T],[x,-T],[R,T],[0,T]]:[[0,-T],[x,-T],[R,T-S],[R-S,T],[0,T]],M,{at:y,axis:w,...E})}function u(_,y,x,b,M=[0,1,0],R){c(_,[[x,0],[x*.84,b],[0,b]],6,{at:y,axis:M,...R})}function f(_,y,x,b,M=b<.02?6:b<.05?8:14,R){let S=new Vt(...y),w=new Vt(...x).sub(S),E=w.length();c(_,[[b,0],[b,E]],M,{at:y,axis:w.toArray(),...R})}function d(_,y,x,{steps:b=6*y.length,sides:M=x<.02?6:8,swell:R=null,closed:S=!1,...w}={}){let E=new jn(y.map(V=>new Vt(...V)),S,"centripetal"),T=E.computeFrenetFrames(b,S),A=E.getLength(),C=[],P=[],D=[],B=[];for(let V=0;V<=b;V++){let L=E.getPointAt(V/b),k=x*(R?R(V/b,V):1);for(let U=0;U<=M;U++){let O=2*Je*U/M,q=T.normals[V].clone().multiplyScalar(Math.cos(O)).addScaledVector(T.binormals[V],Math.sin(O));if(C.push(...L.clone().addScaledVector(q,k).toArray()),P.push(...q.toArray()),D.push(A*V/b,O*x),V&&U){let Z=V*(M+1)+U,fe=Z-M-1;B.push(fe-1,fe,Z-1,fe,Z,Z-1)}}}r(_,o(C,P,D,B),w)}function h(_,y,x,b,{plane:M="xy",at:R=[0,0,0],...S}={}){let w=new mn(new xt(y.map(([T,A])=>new _e(T,A))),{depth:x-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});w.translate(0,0,b-x/2);let E=new ze;M==="zy"&&E.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),M==="xz"&&E.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),r(_,w,{matrix:E,at:R,...S})}function g(_,y,x,b,{flip:M=!1,lift:R=0,normal:S=null,shade:w=1,uv:E=null,...T}={}){typeof x=="number"&&(x=lt(0,1,x)),typeof b=="number"&&(b=lt(0,1,b));let A=[],C=[],P=[],D=[],B=[],V=1e-4,L=new Vt,k=new Vt,U=new Vt,O=x.length,q=x[0],Z=x[O-1],fe=b[0],de=b[b.length-1];b.forEach((K,Y)=>x.forEach((me,Se)=>{let Ae=y(me,K);if(S)U.set(...S(me,K));else{let Ue=Math.max(q,me-V),Ke=Math.min(Z,me+V),N=Math.max(fe,K-V),W=Math.min(de,K+V);L.set(...y(Ke,K)).sub(k.set(...y(Ue,K))),k.set(...y(me,W)).sub(U.set(...y(me,N))),U.crossVectors(k,L).normalize(),M&&U.negate()}if(A.push(Ae[0]+R*U.x,Ae[1]+R*U.y,Ae[2]+R*U.z),C.push(U.x,U.y,U.z),P.push(...E?E(me,K,Ae):[Ae[0]+Ae[1],Ae[2]+.37*Ae[1]]),B.push(typeof w=="number"?w:w(me,K,Ae,U)),Se&&Y){let Ue=Y*O+Se,Ke=Ue-O;M?D.push(Ke-1,Ke,Ue-1,Ke,Ue,Ue-1):D.push(Ke-1,Ue-1,Ke,Ke,Ue-1,Ue)}})),r(_,o(A,C,P,D),{shade:B,...T})}function v(_,y,{shade:x=null,...b}={}){let M=_.map(([S,w],E)=>{let T=D=>{let[B,V]=[_[D],_[D+1]],L=Math.hypot(V[0]-B[0],V[1]-B[1]);return[(V[1]-B[1])/L,(B[0]-V[0])/L]},A=T(Math.max(0,E-1)),C=T(Math.min(_.length-2,E)),P=1+A[0]*C[0]+A[1]*C[1];return[S,w,(A[0]+C[0])/P,(A[1]+C[1])/P]}),R=new Map;for(let S=0;S<y.length-1;S++){let[w,E,T]=y[S],[A,C]=y[S+1];if(!T)continue;R.has(T)||R.set(T,[[],[],[],[],[]]);let[P,D,B,V,L]=R.get(T);for(let k=1;k<M.length;k++){let U=P.length/3,O=0;for(let[fe,de]of[M[k-1],M[k]].entries()){for(let[K,Y]of[[w,E],[A,C]])P.push(de[0]+K*de[2],de[1]+K*de[3],Y),B.push(O,K+Y),L.push(x?x(de[0],de[1],K,Y):1);fe||(O=Math.hypot(M[k][0]-de[0],M[k][1]-de[1]))}let q=new Vt(...P.slice(3*U,3*U+3)),Z=new Vt(...P.slice(3*U+3,3*U+6)).sub(q).cross(new Vt(...P.slice(3*U+6,3*U+9)).sub(q)).normalize();for(let fe=0;fe<4;fe++)D.push(Z.x,Z.y,Z.z);V.push(U,U+1,U+2,U+1,U+3,U+2)}}for(let[S,[w,E,T,A,C]]of R)r(S,o(w,E,T,A),{shade:C,...b})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new ze().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function p(_,y){let x=new Ve(Ft(e),_);x.name=y;for(let b of e)b.dispose();return e=[],x}return Object.assign(t,{add:r,raw:o,block:a,lathe:c,drum:l,bolt:u,rod:f,hose:d,plate:h,patch:g,beam:v,both:m,take:p,last:()=>e[e.length-1]})}var dd=(n,e)=>Xo(n.map(t=>t[0]),n.map(t=>t[e])),Am=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],pd=Am[0].slice(1).map((n,e)=>dd(Am,e+1)),[Wr,Im]=pd;function zn(n,e){let[t,i,s,r,o,a,c]=pd.map(u=>u(e));if(n<=Je/2){let u=t*Math.sin(n),f=u/o;return[u,i+s*Math.cos(n)+(f<1?r*(1-f*f)**3:0),e]}let l=2*n/Je-1;return[t*qe(Math.sin(n),1-l,c),i-a*qe(-Math.cos(n),l,c),e]}function Pm(n,e=1){let i=new Vt,s=new Vt,r=new Vt;return(o,a)=>(i.set(...n(o+.001,a)).sub(r.set(...n(o-.001,a))),s.set(...n(o,a+.001)).sub(r.set(...n(o,a-.001))),s.cross(i).normalize().multiplyScalar(e).toArray())}var Xi=Pm(zn),Lm=(n,e)=>zn($h(n,e),e)[0];function $h(n,e){let t=.3,i=2.7;for(let s=0;s<26;s++){let r=(t+i)/2;zn(r,e)[1]>n?t=r:i=r}return t}var Kh=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],Dm=Kh.map(([n,e,t,i,s],r)=>[1.24+(n-1.3)*.9,e-.43-.018*r,t+(i-t)*.22,i-.1*(i-t),s*.84]);function Rm(n){let e=n[0].map((i,s)=>Xo(lt(0,1,n.length-1),n.map(r=>r[s]))),t=(i,s)=>{let[r,o,a,c,l]=e.map(h=>h(s)),u=(1-Math.cos(i))/2,d=10*(.2969*Math.abs(Math.sin(i/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[r,o+(c-a)*.1*u*(1-u)+Math.sign(Math.sin(i))*l*d,a+(c-a)*u]};return t.rows=n,t}function Cm(n,e,t,i,s){let r=n(0,0)[2],o=n(Je,0)[2],a=new Map;function c(u){let f=Math.round(u*1e6);if(a.has(f))return a.get(f);let d=(1-Math.cos(u))/2,h=new Vt(...n(u,0)),g=n(-u,0)[1],v=(h.y+g)/2,m=qe(r-t,o+i,d),p=qe(Im(m)+e,v,cn(m,r-.1,r+1.1)),_=(E,T)=>new Vt(...zn($h(E,T),T)),y=$h(p+(h.y-v)*1.25+s*Math.sin(u),m),x=new Vt(...zn(y,m)),b=new Vt(...Xi(y,m)),M=_(p,qe(r+.4,o-.4,d)).sub(x),R=h.distanceTo(x)*1.15;M.addScaledVector(b,-M.dot(b)).normalize().multiplyScalar(R);let S=new Vt(...n(u,.004)).sub(h).normalize().multiplyScalar(R),w=[x,M,h,S];return a.set(f,w),w}function l(u,f){let[d,h,g,v]=c(u),m=f*f,p=m*f;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(h,p-2*m+f).addScaledVector(g,3*m-2*p).addScaledVector(v,p-m).toArray()}return l.edge=u=>{let f=(u-r+t)/(o+i-r+t),d=Math.acos(1-2*ei(f,0,1));return f<=0||f>=1?Je/2:$h(c(d)[0].y,u)},l}var CM=[Kh,Dm].map(n=>{let[e,t,i]=[2,3,1].map(s=>Xo(n.map(r=>r[0]),n.map(r=>r[s])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function Fm(n,e,t,i=.12){let s=Math.abs(n),r=1;t>6.6&&t<13.3&&e<Im(t)-.06&&(r*=cn(s,Wr(t)-i,Wr(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:u}of CM){if(s>u+i||e>c(s)-.07)continue;let f=cn(t,o(s)-i,o(s)+i)*(1-cn(t,a(s)-i,a(s)+i));r*=1-f*cn(s,l-.9,l-.5)*(1-cn(s,u-i,u+i))}return r}function jh(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let s=Je/2*(2-n);return[i+t*Math.cos(s),t*Math.sin(s)]}if(n<5)return[i*(4-n),-t];if(n<7){let s=Je/2*(n-6);return[-i-t*Math.cos(s),t*Math.sin(s)]}return[i*(n-8),t]}var tr=[0,...lt(1,3,6),4,...lt(5,7,6),8];function IM(n,e,t){n.bake=(M,R)=>{let S=Fm(M.x,M.y,M.z);return[(.5+.5*cn(R.y,-1,.35))*(.62+.38*S),S]};let i=dd([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),s=Rm(Kh),r=Cm(s,0,.4,.24,.15),o=dd([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(M,R)=>R/Math.max(Wr(M),.05),c=M=>Math.asin(Math.min(.9,i(M)/Wr(M))),l=7.74,u=9.78,f=M=>{let R=ei((M-l)/(u-l),0,1),S=Math.asin(Math.min(.95,.8*pd[4](M)/Wr(M))),w=c(M)+a(M,.016);return w+Math.max(0,S-w)*Math.pow(4*R*(1-R),qe(1.05,.42,Math.min(1,R*1.5)))},d=[...lt(0,1,9).map(M=>6.63+(l-6.63)*M**1.35),...lt(0,1,15).map(M=>qe(l,u,(1-Math.cos(Je*M))/2)).slice(1),...lt(u,13.28,12).slice(1)],h=d.map(M=>Math.min(o(M),r.edge(M)-a(M,.045))),g=h.map((M,R)=>(h[Math.max(0,R-1)]+2*M+h[Math.min(h.length-1,R+1)])/4),v=M=>{let R=Math.max(1,d.findIndex(S=>S>=M));return qe(g[R-1],g[R],(M-d[R-1])/(d[R]-d[R-1]))},m=d.filter(M=>M>=l&&M<=u);function p(M,R,S,w,E,T=d,A={}){let C=(P,D)=>qe(S(D),w(D),P);M.patch(R,(P,D)=>zn(C(P,D),D),E,T,{normal:(P,D)=>Xi(C(P,D),D),uv:(P,D,[B,V])=>[B+V,D],...A})}n.both(M=>{e.frame.makeScale(M,1,1);let R=C=>c(C)+a(C,.016),S=C=>C>l&&C<u?f(C)+a(C,.022)*Math.min(1,(f(C)-R(C))*12):R(C);p(n,"ivory",()=>0,c,3),p(n,"gold",c,R,1),p(n,"gold",f,S,1,m,{lift:.003}),p(n,"navy",S,v,5),p(n,"gold",v,C=>v(C)+a(C,.015),1),p(n,"ivory",C=>v(C)+a(C,.015),C=>Je/2-a(C,.011),3),p(n,"gold",C=>Je/2-a(C,.011),C=>Je/2+a(C,.011),1);let w=lt(0,1,9),E=C=>Je/2+a(C,.011),T=(C,P)=>qe(E(P),Je,C);M>0?p(n,"ivory",E,()=>Je,w.length-1):LM(n,e,T,d,w);for(let[C,P,D]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",zn,lt(P,D,14),[C,C+.005],{normal:Xi,lift:.0012,fine:5});for(let[C,P,D,B]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let V of[D,B])n.patch("seam",zn,[V,V+a(C,.005)],lt(C,P,6),{normal:Xi,lift:.0012,fine:5});for(let V of[C,P])n.patch("seam",zn,lt(D,B,5),[V,V+.005],{normal:Xi,lift:.0012,fine:5});for(let V of[D+.06,B-.06])for(let L of[C+.04,P-.035])n.bolt("bare",zn(V,L),.012,.004,Xi(V,L))}p(e,"glass",R,f,7,m,{lamp:.56});let A=(C,P)=>{let D=zn(C,P),B=Xi(C,P);return D.map((V,L)=>V-.028*B[L])};n.patch("cabin",(C,P)=>A(C*R(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,P)=>A(qe(f(P),1.5,C),P),3,m,{flip:!0,shade:(C,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),PM(n);for(let[M,R]of[Kh,Dm].entries()){let S=M?Rm(R):s,w=Pm(S,-1),E=M?Cm(S,-.3,.2,.16,.085):r,T=lt(0,1,16).map(D=>1-(1-D)**1.25),A=D=>qe(2.62,M?2.1:1.86,cn(D,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,A,6],["gold",A,D=>A(D)+.035,1],["navy",D=>A(D)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*Je-.15,6]],P=C.map(([,D,B,V])=>lt(D(0),B(0),V));n.both(()=>{for(let[U,O,q,Z]of C){let fe=(de,K)=>qe(O(K),q(K),de);n.patch(U,(de,K)=>S(fe(de,K),K),Z,T,{flip:!0,normal:(de,K)=>w(fe(de,K),K),uv:(de,K,[Y,,me])=>[Y,me]})}for(let[U,O]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let q=O.length-1,Z=[O[0],O[q]].map(fe=>[fe,qe(fe<1?0:fe>4?2*Je:Je,fe,.06)]);n.patch(U,(fe,de)=>{let K=1-cn(de,0,.8),Y=qe(Z[0][0],Z[0][1],K),me=qe(Z[1][0],Z[1][1],K);return E(qe(Y,me,(fe-O[0])/(O[q]-O[0])),de)},O,4,{flip:!0,uv:(fe,de,[K,Y,me])=>[K+Y,me]})}let D=(U,O)=>n.patch("seam",S,U,O,{flip:!0,normal:w,lift:.0013,fine:5});for(let U of[.2,.44,.66])D(lt(.2,2.55-.5*U,6),[U,U+9e-4]),D(lt(3.3,2*Je-.2,7),[U,U+9e-4]);D([2*Je-2.12,2*Je-2.112],lt(.03,.8,9));let[B,V,L,k]=R[R.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[B,V,(L+k)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(M=>Xo(lt(0,1,_.length-1),_.map(R=>R[M]))),x=(M,R)=>{let[S,w,E]=y.map(C=>C(R)),[T,A]=jh(M,w-E,E);return[2.08+T,1.27+A,S]},b=M=>M/(_.length-1);n.both(()=>{n.patch("throat",x,tr,lt(0,b(2),5),{shade:(M,R)=>qe(1,.05,ei(R/b(2),0,1)**.6)}),n.patch("gold",x,tr,lt(b(2),b(4.3),5)),n.patch("ivory",x,tr,lt(b(4.3),b(8),8),{uv:(M,R,[S,w,E])=>[S+w,E]}),n.patch("gold",x,tr,lt(b(8),b(10),4)),n.patch("throat",x,tr,lt(b(10),1,2),{shade:(M,R)=>ei((R-b(10))/b(1),.05,1)});for(let[M,R,S,w]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,M-w*.02,1.2,S*2.5,.02);for(let E=-6;E<=6;E++)n.patch("ion",(T,A)=>[2.08+(E+w*(.4-.8*T))*R/6.4,1.27+S*1.35*(A-.5),M+w*.003],1,1,{lamp:0})}for(let M=-3;M<=3;M++)n.block("steel",2.08+M*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let M=0;M<6;M++)n.block("void",2.819,1.27,10.3+M*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(M,R)=>{let[S,w]=jh(M,.56,.1735);return[2.08+S,1.27+w,R]},tr,[10.86,10.865],{fine:5})}),ud(n,0,8.12,1.2,.2),ud(n,-1.95,10.55,1.12,.255),ud(n,1.95,10.55,1.12,.255),FM(n),UM(e,t),n.bake=null}function PM(n){let e=(i,s)=>ei(.25+.9*Math.exp(-5*(s-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,s)=>[i*(Lm(1.55,s)-.03),1.55,s],lt(-1,1,2),lt(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,s)=>{let r=zn(i,9.76);return[r[0]*.96,qe(1.55,r[1]-.03,s),9.74]},lt(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,s,r]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[r-.01,0],[r,.006],[r-.004,.016]],18,{at:[i,s,8.386],axis:[0,0,1]}),n.lathe("dial",[[r-.012,.004],[0,.004]],14,{at:[i,s,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,s)=>{let r=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(r.length-1),a=Math.min(r.length-2,Math.floor(o)),c=o-a;return[s,qe(r[a][1],r[a+1][1],c),qe(r[a][0],r[a+1][0],c)]};n.patch("leather",(i,s)=>{let[,r,o]=t(s,i),a=Math.abs(i)**3*6;return[i,r+a*.5,o-a*1.2*s]},lt(-.23,.23,8),14,{shade:(i,s,[,r,o])=>e(r,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(s,r)=>{let[,o,a]=t(qe(.5,1,r),0);return[i+(s-.5)*.045+i*.12*Math.sin(3*r),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function LM(n,e,t,i,s){let a=T=>Je/2+.011/Wr(T),c=[1,4],l=[8.44-.145,8.44+.145],u=[...i.filter(T=>l.every(A=>Math.abs(T-A)>.02)),...l].sort((T,A)=>T-A),f=(T,A)=>Xi(t(T,A),A),d=(T,A)=>zn(t(T,A),A),h=(T,A,[C,P])=>[C+P,A];n.patch("ivory",d,s.slice(0,c[0]+1),u,{normal:f,uv:h}),n.patch("ivory",d,s.slice(c[1]),u,{normal:f,uv:h}),n.patch("ivory",d,s.slice(c[0],c[1]+1),u.filter(T=>T<=l[0]),{normal:f,uv:h}),n.patch("ivory",d,s.slice(c[0],c[1]+1),u.filter(T=>T>=l[1]),{normal:f,uv:h});let g=(s[c[0]]+s[c[1]])/2,v=(s[c[1]]-s[c[0]])/2,m=(T,A)=>{let C=Math.cos(T),P=Math.sin(T),D=(Math.abs(C)**9+Math.abs(P)**9)**(-1/9);return[g+v*A*D*P,8.44+.145*A*D*C]},p=lt(0,2*Je,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(T,A)=>{let C=Math.min(3,Math.floor(A*4)),P=A*4-C,[D,B]=m(T,qe(_[C][0],_[C+1][0],P)),V=f(D,B);return d(D,B).map((L,k)=>L+V[k]*qe(_[C][1],_[C+1][1],P))},p,4,{flip:!1}),e.patch("glass",(T,A)=>d(...m(T,Math.max(.001,A*.86))),p,2,{lamp:.12,normal:(T,A)=>f(...m(T,Math.max(.001,A*.86)))});let[y,x,b,M,R]=[.1,1.235,1.5,8.44-.22,8.44+.24],S=(T,A,C)=>qe(y,Lm(A,C)-.012,T),w=(T,A,C)=>ei(1.2-1.7*Math.hypot(T-.42,A-1.46,C-8.44),.08,1),E=(T,A)=>n.patch("cabin",T,4,4,{shade:(C,P,D)=>w(...D),lamp:0,...A});E((T,A)=>[y,qe(x,b,T),qe(M,R,A)],{flip:!0}),E((T,A)=>{let C=qe(M,R,A);return[S(T,x,C),x,C]}),E((T,A)=>{let C=qe(x,b,A);return[S(T,C,M),C,M]},{flip:!0}),E((T,A)=>{let C=qe(x,b,A);return[S(T,C,R),C,R]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),DM(n,.4,x+.004,8.44+.02)}function DM(n,e,t,i){let s=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[r,o,a,c]=[0,1,2,3].map(u=>Xo(lt(0,1,7),s.map(f=>f[u])));n.patch("boot",(u,f)=>{let d=Math.max(0,-Math.cos(u))*(1-f);return[e+a(f)*Math.sin(u)*(1-.12*d),t+o(f)-.008*d,i+r(f)+c(f)*Math.cos(u)]},lt(0,2*Je,16),lt(0,1,9),{flip:!0,lamp:0,shade:(u,f)=>.55+.45*f}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(u,f)=>[e+.039*Math.sin(u),t+.106+.016*(f-.5)+.012*Math.cos(u),i+.036+.058*Math.cos(u)];n.patch("leather",l,lt(0,2*Je,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function ud(n,e,t,i,s){let r=!e,o=r?.1:.14,a=r?.1:.145,c=n.frame.clone();n.frame.multiply(new ze().makeTranslation(e,0,t));let l=[[s*.56,-.5],[s*.84,-.55],[s*.97,-.38],[s,-.09],[s*.97,0],[s,.09],[s*.97,.38],[s*.84,.55],[s*.56,.5]].map(([y,x])=>[y,x*o]);for(let y of[-1,1]){let x=[y*a,s,0];n.lathe("rubber",l,18,{at:x,axis:[1,0,0]}),n.lathe("silver",[[s*.57,.44*o],[s*.5,.4*o],[s*.42,.12*o],[s*.2,.2*o],[s*.17,.5*o],[0,.52*o]],14,{at:x,axis:[y,0,0]}),n.lathe("gold",[[s*.6,.43*o],[s*.57,.5*o]],16,{at:x,axis:[y,0,0]});for(let b=0;b<6;b++){let M=b*Je/3;n.lathe("void",[[s*.06,0],[0,0]],6,{at:[x[0]+y*o*.22,s+s*.33*Math.cos(M),s*.33*Math.sin(M)],axis:[y,0,0]})}if(!r)for(let b of[-1,1])n.plate("gold",[[s*.5,0],[s*1.42,0],[s*1.42,.05],[s*.86,.14]].map(([M,R])=>[b*M,R]),.13,.008,{plane:"zy",at:x})}let u=r?.75:1;n.drum("steel",[0,s,0],.042*u,a*2-o,{axis:[1,0,0]});let f=s+(i-s)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,x])=>[y*u,x]),16,{at:[0,s,0]}),n.rod("silver",[0,s+.05,0],[0,f+.02,0],.043*u,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,x])=>[y*u,x]),16,{at:[0,f,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-f]].map(([y,x])=>[y*u,x]),16,{at:[0,f+.05,0]});let d=(s+f)/2+.02,h=r?-.17:.19,g=Math.sign(h);for(let[y,x]of[[s+.03,d-.012],[f+.03,d+.012]]){let b=Math.hypot(h,x-y),M=[(y-x)/b*.022,h/b*.022];n.plate("steel",[[g*.05+M[0]*g,y+M[1]*g],[h,x+M[1]*.7*g],[h,x-M[1]*.7*g],[g*.05-M[0]*g,y-M[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,h],.017,.075,{axis:[1,0,0],sides:10});let v=r?.5:.62;n.rod("silver",[0,f+.13,.06],[0,f+.13+(i-f)*.4,v*.62],.02*u),n.rod("steel",[0,f+.13+(i-f)*.36,v*.56],[0,i+.08,v],.03*u),n.drum("gold",[0,f+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*u,s+.03,.03],[.1*u,s+.14,.07],[.105*u,f,.055],[.09*u,f+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=r?.13:.2,p=r?.36:.42,_=r?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let x=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",x,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",x.map(([b,M])=>[qe(.1,b,.86),qe(i-.075,M,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(r){n.block("steel",0,f+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,f+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,f+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function FM(n){let t=(r,o,a=0)=>{let c=zn(r,o),l=Xi(r,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(r,o,a,c,l,u,f)=>n.patch(r,(d,h)=>{let g=1+.16*Math.sin(3*d+f)+.1*Math.sin(7*d+2*f)+.05*Math.sin(13*d);return t(o+c*h*g*Math.sin(d),a+l*h*g*Math.cos(d),u)},lt(0,2*Je,22),1,{flip:!0,normal:(d,h)=>{let[g,v,m]=Xi(o+c*h*Math.sin(d),a+l*h*Math.cos(d));return[-1*g,v,m]}});for(let[r,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",r,o,a,c,.0014,l),i("bare",r,o,a*.72,c*.8,.0022,l+.3);let s=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([r,o,a])=>t(r,o,a));n.hose("gold",s,.013,{steps:20}),n.hose("polished",[s[2],s[2].map((r,o)=>(r+s[3][o])/2),s[3]],.0136,{steps:6});for(let r of[7.94,8.22])n.plate("steel",dc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,r]}),n.bolt("gold",[-1*.53,1.29,r+(r<8?-.01:.01)],.02,.012,[0,0,r<8?-1:1]),n.block("rubber",-1*.945,.385,r,.06,.03,.034,.006);for(let r of[.94,.55]){let o=qe(.53,.94,(1.29-r)/.89);n.block("dark",-1*o,r,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),r+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),r+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),r+.0148,8.075,.085,.0045,.12,0)}}function UM(n,e){let t=(i,s,r,o,a,c)=>{let[l,u,f,d]=e[i],h=(g,v)=>{let m=s+(g-.5)*o,p=r+(.5-v)*a/Math.max(.4,Wr(m));return[zn(p,m),Xi(p,m)]};n.patch("ink",(g,v)=>{let[m,p]=h(g,v);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,v)=>[c>0?qe(f,l,g):qe(l,f,g),qe(u,d,v)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function dc(n,e,t,i,s,r,o=7){let a=Math.atan2(s-e,i-n),c=Math.acos(ei((t-r)/Math.hypot(i-n,s-e),-1,1)),l=(u,f,d,h,g)=>lt(h,g,o).map(v=>[u+d*Math.cos(v),f+d*Math.sin(v)]);return[...l(n,e,t,a+c,a+2*Je-c),...l(i,s,r,a-c,a+c)]}var Gr=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([s,r],o)=>lt(o*Je/2,(o+1)*Je/2,i).map(a=>[s*(n/2-t)+t*Math.cos(a),r*(e/2-t)+t*Math.sin(a)]));function NM(n,e,t){let i=new ze().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(h,g)=>[(.42+.58*cn(h.y,.05,.62))*(.7+.3*cn(g.y,-1,.2)),cn(h.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let h of[-.41,.61]){n.block("rubber",0,.43,h,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,h+Math.sign(h)*.033],.02,.012,{axis:[0,0,1],sides:6})}let s=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",s,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let h of[-.352,.352])n.hose("gold",[[h,1.21,-.13],[h,1.252,-.09],[h,1.252,.38],[h,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let h=0;h<12;h++){let g=(h+.5)*Je/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let r=.29,o=(h,g,v)=>[h,g+v*.28,-.362+(g-.8)*.3-v*.96],a=[r,0,0];for(let[h,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,h,g],[.42,h,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=lt(-1.05,4.2,22).map(h=>[-.09+.05*Math.cos(h),.665+.05*Math.sin(h),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let h=0;h<5;h++){let g=.032+.021*h;n.block("power",-.004+h*.034,.607+g/2,-.402,.022,g,.012,0)}for(let h of[.585,.745])n.hose("polished",[[-.25,h,-.37],[-.245,h,-.44],[-.2,h,-.455],[.2,h,-.455],[.245,h,-.44],[.25,h,-.37]],.0095,{steps:14,sides:5});for(let h of[-.055,.235])n.rod("polished",[h,.585,-.455],[h,.745,-.455],.007);for(let h=0;h<5;h++)n.block("steel",0,.868+h*.031,-.346+h*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",Gr(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",Gr(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let h=o(.25,.965,.02);n.plate("gold",Gr(.21,.175,.04),.05,.008,{at:h,spin:a}),n.plate("dark",Gr(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",Gr(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",Gr(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",Gr(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let M of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-M*.02],[.569,.77+.128,.33+b*.024+M*.02],.0032,4);for(let[b,M]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,M],.012,.008,{axis:[1,0,0],sides:6});let h=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,h[1],h[2]],axis:[1,0,0]}),n.plate("ivory",dc(h[2],h[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,M,R,S]of[[.64,...h.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[S,-.01],[S,.012],[S*.88,.02],[S*.78,.02]],24,{at:[b,M,R],axis:[1,0,0]}),n.lathe("dark",[[S*.8,.006],[S*.66,.018],[S*.5,.018]],20,{at:[b,M,R],axis:[1,0,0]}),n.lathe("silver",[[S*.5,.01],[S*.46,.034],[S*.34,.042],[0,.042]],14,{at:[b,M,R],axis:[1,0,0]});let v=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>v.map((M,R)=>qe(M,m[R],b)),_=m.map((b,M)=>b-v[M]);n.plate("steel",dc(v[2],v[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[v,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",dc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,M]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),M,.024,{axis:_,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,M)=>(M%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,M)=>M%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let M=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([R,S])=>[R,.7+b*S]);n.plate("silver",M,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([R,S])=>[R,.7+b*S]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let R=0;R<5;R++)n.block("rubber",.205+R*.028,.7+b*(.104+.006*Math.sin(R*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[R,S,w]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[R,.7+b*S,-.55],w,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[M,R]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let S=R.map((T,A)=>T-M[A]),w=Math.hypot(...S),E=T=>M.map((A,C)=>A+S[C]/w*T);n.drum("gold",E(.012),.027,.024,{axis:S,sides:6}),n.drum("silver",E(.036),.021,.03,{axis:S,sides:8})}}let x=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",x,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let M of[-1,1])n.plate("steel",dc(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+M*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let M of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[M,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,u,f,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new yt(.29,.046),{matrix:new ze().makeRotationY(Je),spin:a,at:o(0,1.066,.0125)}),Qh(e,l,u,f,d),n.bake=null,n.frame.identity(),e.frame.identity()}function Qh(n,e,t,i,s){let{uv:r}=n.last().attributes;for(let o=0;o<r.count;o++)r.setXY(o,qe(e,i,r.getX(o)),qe(t,s,r.getY(o)))}function BM(n,e,t){let i=new ze().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*cn(o.y,.1,1))*(.72+.28*cn(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(x=>Xo(lt(0,1,c.length-1),c.map(b=>b[x]))),u=(x,b)=>{let M=Math.max(l[1](b),.001),R=Math.max(l[2](b),.001),[S,w]=jh(x,M-.11,.11);return[a+S,l[0](b),.02+w*R/.11]};n.patch("navy",u,tr,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(x=>x/7),{flip:!0,uv:(x,b,[M,R,S])=>[M+S,R]});for(let x of[.33,1.3])n.patch("gold",(b,M)=>{let[R,S]=jh(b,.098,.114+.008*Math.sin(Je*M));return[a+R,x+(M-.5)*.024,.02+S*1.57]},tr,3,{flip:!0});let f=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:f,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:f,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:f,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:f,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:f,axis:d,shade:.8}),e.add("ink",new Ni(.117,32).rotateY(Je),{at:[a,1.74,-.2895]}),Qh(e,...t.dial);let h=[.72,-2.2,.35][o],g=x=>[a+x*Math.sin(h),1.74+x*Math.cos(h),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let v=a-.11,m=[.24,.03,.17][o];for(let x of[.93,1.235])n.drum("gold",[v,x,-.185],.027,.04,{sides:12}),n.rod("gold",[v,x,-.185],[v,x,-.13],.014,8);n.rod("void",[v,.945,-.176],[v,1.22,-.176],.009,6),n.rod("fuel",[v,.945,-.187],[v,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[v,.945,-.187],[v,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(x,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*x+o))*Math.sin(x),1.06+.15*b*(1+.1*Math.sin(5*x+2*o))*Math.cos(x),-.1575],lt(0,2*Je,22),1),n.patch("bare",(x,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*x+o))*Math.sin(x),1.08+.1*b*(1+.12*Math.sin(5*x+o))*Math.cos(x),-.1585],lt(0,2*Je,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:x=>1.05-.25*Math.abs(x-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,_+.03,-.44],[p-.05,_-.035,-.4],[p-.14,_+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[x,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",x,.031,.032,{axis:b,sides:6}),n.drum("silver",x.map((M,R)=>M+b[R]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new yt(.54,.084),{matrix:new ze().makeRotationY(Je),at:[0,1.42,-.6335]}),Qh(e,...t.fuel);let s=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",s,3,5,{lamp:.9}),n.patch("cream",s,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let r=[.7,1.62,-.655];n.block("dark",r[0],r[1],r[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",r[0],r[1]+.035+o*.013,r[2]-.004,.06,.005,.006,.001);n.drum("dial",[r[0],r[1]-.045,r[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[r[0],r[1]-.1,r[2]+.02],[r[0],r[1]-.115,r[2]-.01],[r[0],r[1]-.1,r[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",lt(0,1,84).map(o=>{let a=[qe(r[0],.725,o),qe(r[1]-.212,.72,o)-.13*Math.sin(Je*o),qe(r[2]+.01,-.63,o)],c=o*2*Je*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var er=[5.25,7,8.75,10.5,12.25],fd=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function OM(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[v,m]of er.entries()){let p=fd(v/(er.length-1)),_=(S,w,E)=>(.34+.66*cn(w,7.5,1.2))*(1-.35*cn(E,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:_,at:[0,0,m],lamp:.02});for(let S of[2,3,4]){let[w,E]=p[S];n.bolt("bronze",[w+.11,E+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),v===er.length-1)continue;let x=m+.875,b=S=>1.1*Math.exp(-Math.abs(S-2.55)*1.25);n.patch("panel",(S,w)=>[7.93,qe(.46,2.72,S),x+(w-.5)*1.3],6,4,{shade:(S,w)=>.35+.4*S,lamp:.5,uv:(S,w,[,E,T])=>[T,E]});let{tone:M}=n.last().attributes,{position:R}=n.last().attributes;for(let S=0;S<M.count;S++){let w=1-Math.min(1,Math.abs(R.getZ(S)-x)/.72)**2*.65;M.array[4*S+2]=255*ei(b(R.getY(S))*w,0,1)}for(let S of[-.68,.68])n.block("steel",7.92,1.6,x+S,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let S of[-.44,.44])n.block("bronze",7.922,1.45,x+S,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,x,.012,.26,.52,0);for(let S=0;S<5;S++)n.block("steel",7.918,.93+S*.046,x,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,x,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,x,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,x,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,x,.07,.012,.62,.003);for(let S of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,x+S],[7.12,3.36,x+S],.011,4,{shade:.8});for(let S of[3.12,3.36])n.rod("gold",[7.12,S,x-.69],[7.12,S,x+.69],S>3.2?.017:.009,6,{shade:.9});for(let S of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,x+S],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let v of[.7,.96])n.rod("gold",[7.8,v,4.3],[7.8,v,13.7],.014,8,{shade:.7,lamp:.1});let h=44;((v,m)=>n.patch("wall",(p,_)=>[Math.round(p*h*2)%2?7.99:7.9,qe(v,m,_),qe(4.2,13.95,p)],h*2,2,{shade:(p,_)=>(Math.round(p*h*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let v=0;v<er.length-1;v++){let m=fd(v/4),p=fd((v+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,er[v]],[p[_][0]+.1,p[_][1]+y,er[v+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,er[v]],[p[5][0]-.7,p[5][1]+.22,er[v+1]],.022,6,{shade:.7})}});let i=44,s=5.6,r=h=>1.25*Math.exp(-h*.95);n.patch("wall",(h,g)=>{let v=Math.round(h*i*2);return[qe(-s,s,h),qe(.02,5.9,g),v%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:h=>{let g=Math.round(h*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(h,g)=>(Math.round(h*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:h,position:g}=n.last().attributes;for(let v=0;v<h.count;v++)h.array[4*v+2]=255*ei(r(g.getY(v)),0,1)*(h.array[4*v+1]>60?1:.3)}let o=(h,g)=>[[h,-.02,g],[h*.6,-.034,g],[-h*.6,-.034,g],[-h,-.02]],a=(h,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,v]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(v,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let h=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(h,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,v)=>.3+.5*cn(v,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,u=(h,g)=>lt(0,16,16).slice(0,-1).map(v=>{let m=v*Je/8,p=g*(v%2?.765:1);return[h+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let f=(h,g)=>{let v=[...h,h[0],h[1]];n.beam(v,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};f([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let h of[-1.24,0,1.24])f(u(h,.345),.02),f(u(h,.2),.011);for(let h of[-.62,.62])for(let g of[-1,1])n.beam([[h-.275,c+g*.12],[h-.13,c],[h,c+g*.13],[h+.13,c],[h+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new yt(2.2,.2),{matrix:new ze().makeRotationY(Je),at:[0,4.68,13.697]}),Qh(e,...t.sign);let d=(h,g)=>lt(0,4,4).map(v=>[h*Math.cos(v*Je/2+g),h*Math.sin(v*Je/2+g)]);for(let h of[0,Je/4])for(let[g,v,m,p,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,h),x=d(v*1.05,h);for(let b=0;b<4;b++){let M=[y[b],y[b+1],x[b+1],x[b]];n.plate(g,M,p,.002,{plane:"xz",at:[0,_+(h?.003:0),8.9],lamp:0})}}for(let[h,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[h,5.13,8.9+g],[h*.8,6.3,8.9+g*.8],.012,6)}function HM(n){let a=new Uint8Array(196608),c=(f,d)=>1-cn(f,0,d);for(let f=0;f<256;f++)for(let d=0;d<384;d++){let h=qe(-7.6,7.6,(d+.5)/384),g=qe(4.3,13.75,(f+.5)/256),v=1-cn(Math.hypot(h/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*Fm(h*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,x,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(h-y,g-x),b);for(let[y,x,b,M]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(h-y)-b),Math.max(0,Math.abs(g-x)-M)),.42);let p=Math.max(c(Math.hypot(h-4.6,g-5.3),1.7)*.4,c(Math.hypot(h+6,g-5.5),1.5)*.34),_=2*(f*384+d);a[_]=255*ei(Math.max(v,p),0,1),a[_+1]=255*ei(m,0,1)}let l=new Yt(a,384,256,Ws);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let u=new Ve(new yt(7.6- -7.6,13.75-4.3).rotateX(-Je/2),new bt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ml,blendSrc:wl,blendDst:El,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return u.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),u.name="Hangar deck light",u}function kM(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,u,f,d){t[a]=[c/1024,1-(l+f)/1024,(c+u)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,u,f),e.clip(),e.translate(c,l),d(u,f),e.restore())}function s(a,c,l,u,f,d=600,h=0){e.font=d+" "+u+"px sans-serif",e.fillStyle=f,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,p)=>m+e.measureText(p).width+h,-h),v=c-g/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,v+p/2,l),v+=p+h}}let r=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),s(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>s("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,r("TUG   /   02")),i("fuel",0,204,620,96,r("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{s("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),s("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),s("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),s("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*Je,2.25*Je),e.stroke();for(let l=0;l<=40;l++){let u=(-.75+1.5*l/40)*Je,f=l%5===0;e.lineWidth=f?8:3,e.beginPath(),e.moveTo(214*Math.sin(u),-214*Math.cos(u)),e.lineTo((f?172:193)*Math.sin(u),-(f?172:193)*Math.cos(u)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*Je,.92*Je),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new li(n);return o.colorSpace=Lt,o.anisotropy=4,{sheet:o,art:t}}function Um(n){let e=wm({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=kM(),s=wm({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),r={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Fe(15128766)};function a(_,y,x,b){return{lampAt:{value:new Vt(..._)},lampTint:{value:new Fe(...y)},lampCone:{value:new _e(...x)},baked:{value:new _e(...b)},sunrise:r.sunrise,service:r.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),u=Tm(e),f=Tm(s),d=(_,y,x)=>{_(u,f,i),n.add(u.take(Sm(e,c[y],{bay:!0}),"Hangar "+x))};d(IM,0,"aircraft"),d(NM,1,"rover"),d(BM,2,"pumps"),d(OM,3,"frames"),n.add(f.take(Sm(s,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(HM(r));let{slot:h,paint:g}=e,v=new Fe(16751166),m=new Fe(16730658),p=new Fe;return{update(_,y){let{dawn:x=.5,alert:b=0}=y??{};r.sunrise.value=x<.5?qe(.06,1,x*2):qe(1,2.1,x*2-1),r.service.value=1-.8*b,r.power.value=1-.72*b,c.forEach((M,R)=>M.lampTint.value.copy(l[R]).multiplyScalar(1-(R===1?.35:.74)*b)),p.copy(v).lerp(m,b),g[h.service].set(p.r,p.g,p.b,qe(3,1.1,b)),g[h.work].w=qe(3.2,.35,b),g[h.warm].w=qe(2.4,.9,b),g[h.power].w=qe(1.1,4.2,b),g[h.beacon].w=1.3+.5*Math.sin(_*.9)}}}var qo=6.3,md=Math.PI*2;function zM(){return new bt({transparent:!0,depthWrite:!1,side:xn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function VM(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new li(n);return t.colorSpace=Lt,t.anisotropy=4,new jt({map:t,toneMapped:!1})}function GM(){return new bt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function WM(){let n=[],t=md/10;for(let i=0;i<10;i++){let s=new yt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,u=.253+.146*c,f=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,u*Math.cos(l),u*Math.sin(l),f)}s.computeVertexNormals(),n.push(s)}return Ft(n)}function Nm(n){let e=new pt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(E,T,A,C=0,P=0,D=0){let B=new Ve(T,A);return B.position.set(C,P,D),E.add(B),B}let i=new it({color:2178138,metalness:.63,roughness:.26}),s=new it({color:264984,metalness:.49,roughness:.28}),r=new it({color:14524764,metalness:.69,roughness:.24}),o=new it({color:4982534,emissive:16721674}),a=new jt({color:16758340,toneMapped:!1}),c=t(e,new yt(16,qo),zM(),0,0,-.05),l=new pt;e.add(l),t(l,new at(16,.18,.092),s),t(l,new at(16,.018,.008),o,0,-.06,.05),t(l,new at(16,.014,.01),r,0,.079,.05);let u=[],f=[];for(let E=-8;E<8;E++){u.push(new at(.976,.094,.01).translate(E+.5,.022,.051));for(let T=0;T<3;T++)f.push(new at(.044,.06,.004).rotateZ(Math.sign(E+.5)*.44).translate(E+.41+T*.09,.022,.058))}t(l,Ft(u),i),t(l,Ft(f),a);let d=l.clone();e.add(d);let h=new pt;t(h,new ns(1.4,.63,.072,2,.036),r),t(h,new yt(1.348,.571),VM(),0,0,.037),h.position.set(-4.17,.86,0);let g=h.clone();g.position.x=-h.position.x,e.add(h,g);let v=new pt;e.add(v);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([E,T])=>new _e(E,T));t(v,new Bi(m,80),s).rotation.x=Math.PI/2,t(v,new Er(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([E,T,A])=>new fn(E,T,8,80).translate(0,0,A));t(v,Ft(p),r),t(v,new fn(.423,.007,6,80),o,0,0,.094),t(v,new Mt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let _=new pt;v.add(_);let y=[],x=[];for(let E=0;E<12;E++){let T=E*md/12;y.push(new fn(.471,.008,6,9,.29).rotateZ(T+.117)),x.push(new Mr(.021).translate(.47,0,0).rotateZ(T))}t(v,Ft(y),a,0,0,.087),t(v,Ft(x),r,0,0,.088),t(_,WM(),i);let b=new Jt(.24,64,20,0,md,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let M=t(v,b,GM(),0,0,.077),R=0;function S(E,T,A){if(R=st.clamp(R+(A?1.18:-1.48)*T,0,1),e.visible=R>0,!e.visible)return;let C=st.smootherstep(R,0,1),P=qo*(1-C),D=Math.min(1,qo*C/.36);l.scale.y=d.scale.y=D,l.position.y=P+.09*D,d.position.y=qo-.09*D,c.position.y=qo-qo*C/2,c.scale.y=C;let B=st.smoothstep(C,.82,1);h.visible=g.visible=B>0,h.scale.y=g.scale.y=B,v.position.y=3.38+.047*Math.sin(E*1.8),v.scale.setScalar(st.smoothstep(C,.52,.77)),v.visible=C>.52,_.rotation.z=E*.17+(1-C)*3;let V=.15*(1+Math.cos(4*E))+(1-B)*Math.pow(Math.cos(10*R),4);M.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(E*1.36)),M.material.uniforms.flash.value=V,o.emissiveIntensity=1.05+V*1.65,c.material.uniforms.clock.value=E,c.material.uniforms.flash.value=V}function w(E){e.rotation.y=E?Math.PI:0}return{update:S,faceLab:w}}var qi=Math.PI,nr=14732979,Vn=927565,Ri=2571347,Xr=463647,_n=13797951;function XM(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*qi*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(s*419+i*31)*Math.cos(i*19-s*37),f=4*(s+i*128),d=l<.042?1:.65*(1-st.smoothstep(c,.006,.025));e[f]=12+147*d+u,e[f+1]=37+68*d+u,e[f+2]=78-24*d+u,e[f+3]=255}let t=new Yt(e,128,128);return t.colorSpace=Lt,t.magFilter=St,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Bt,t.needsUpdate=!0,t}function Gn(n,e,t,i,s){let r=new pt;return r.name=e,r.position.set(t,i,s),n.add(r),r}function Bm(n){let e=Gn(n,"Vega",0,0,0),t=new it({vertexColors:!0,metalness:.41,roughness:.29}),i=new it({map:XM(),metalness:.29,roughness:.26}),s=new it({color:15901518,metalness:.73,roughness:.23}),r=new it({color:200736,metalness:.48,roughness:.16}),o=new it({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new jt({vertexColors:!0}),c=new it({color:10176790,emissive:16749086}),l=new it({color:15246165,emissive:16747284}),u=new Map;function f(L,k,U,O,q,Z,fe=0,de=0,K=0){if(k.index){let Se=k.toNonIndexed();k.dispose(),k=Se}let Y=U.isMaterial?U:t;if(Y.map||k.deleteAttribute("uv"),k.rotateX(fe).rotateY(de).rotateZ(K).translate(O,q,Z),Y===t){let Se=new Fe(U),Ae=new Float32Array(k.attributes.position.count*3);for(let Ue=0;Ue<Ae.length;Ue+=3)Se.toArray(Ae,Ue);k.setAttribute("color",new tt(Ae,3))}u.has(L)||u.set(L,new Map);let me=u.get(L);me.has(Y)||me.set(Y,[]),me.get(Y).push(k)}function d(L,k,U,O,q,Z,fe,de,K,...Y){let me=new ns(Z,fe,de,K>.075?5:K>.04?3:K>.01?2:1,K);if(k===i){let Se=me.attributes.uv;for(let Ae=0;Ae<Se.count;Ae++)Se.setXY(Ae,Se.getX(Ae)*3,Se.getY(Ae)*2)}f(L,me,k,U,O,q,...Y)}function h(L,k,U,O,q,Z,fe,de,K="y"){let Y=Z<.012?8:Z<.07?16:32;f(L,new Mt(Z,fe,de,Y),k,U,O,q,K==="z"?qi/2:0,0,K==="x"?-qi/2:0)}function g(L,k,U,O,q,Z,fe,de="x"){f(L,new fn(Z,fe,6,Z>.06?36:24),k,U,O,q,0,de==="x"?qi/2:0)}function v(L,k,U,O,q,Z,fe){let de=[],K=[],Y=[],Ae=qi*Z/2,Ue=O-2*Z,Ke=q-2*Z,N=4*Ae+2*(Ue+Ke),W=[0,Ae+Ue,2*Ae+Ue+Ke,3*Ae+2*Ue+Ke,N];for(let[ne,[$,se]]of fe.entries())for(let re=0;re<37;re++){let ae=Math.floor(re/9),ye=re%9/8,Ee=(ae+ye)*qi/2,F=(ae===1||ae===2?-1:1)*(O/2-Z),I=(ae%4<2?1:-1)*(q/2-Z);if(de.push(F+(Z+se)*Math.cos(Ee),I+(Z+se)*Math.sin(Ee),$),K.push(14*(W[ae]+Ae*ye)/N,ne/(fe.length-1)),re&&ne){let G=ne*37+re;Y.push(G-37-1,G-37,G,G-37-1,G,G-1)}}let J=new Qe;J.setIndex(Y),J.setAttribute("position",new Pe(de,3)),J.setAttribute("uv",new Pe(K,2)),J.computeVertexNormals(),f(L,J,k,0,U,0)}function m(L,k,U,O,q){let Z=new xt;for(let fe=0;fe<16;fe++){let de=fe*qi/8,K=fe%2?O*.58:O;Z[fe?"lineTo":"moveTo"](Math.sin(de)*K,Math.cos(de)*K)}Z.closePath(),f(L,new Oi(Z),q,0,k,U)}let p=Gn(e,"Pelvis",0,.59,0),_=Gn(p,"Breathing chassis",0,.085,0);d(p,Vn,0,.012,0,.325,.138,.214,.06),d(p,Ri,0,.023,0,.332,.032,.22,.015),d(p,_n,0,.024,.111,.072,.03,.009,.004),h(p,Xr,0,.095,0,.111,.121,.08),h(p,_n,0,.097,0,.118,.118,.014),d(_,nr,0,.167,0,.39,.274,.278,.094),d(_,i,0,.175,.094,.283,.235,.114,.055),v(_,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(_,Ri,0,.167,-.112,.253,.213,.103,.046);for(let L=0;L<4;L++)d(_,Xr,0,.118+L*.031,-.164,.146,.013,.01,.004);h(_,Xr,0,.198,.15,.061,.061,.012,"z"),g(_,s,0,.198,.156,.056,.0045,"z"),m(_,.198,.157,.051,s),m(_,.198,.158,.031,Vn),m(_,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((L,k)=>{for(let[U,O,q,Z]of L){let fe=(q-U)*.022,de=(Z-O)*.028;f(_,new at(Math.hypot(fe,de)+.003,.0045,.003),nr,(k-1.5)*.035+(U+q-1)*.011,.098+(O+Z)*.014,.152,0,0,Math.atan2(de,fe))}}),h(_,Ri,0,.313,0,.093,.111,.071),h(_,_n,0,.307,0,.105,.105,.015);let x=Gn(_,"Gimbal",0,.342,0);d(x,nr,0,.151,-.01,.521,.352,.398,.128),v(x,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let L of[-.077,.027])v(x,s,.151,.521,.352,.128,[[L-.005,-.001],[L-.003,.006],[L+.003,.006],[L+.005,-.001]]);v(x,Vn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),v(x,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(x,r,0,.151,.157,.473,.262,.116,.057),d(x,Vn,0,.15,-.195,.225,.095,.04,.019),d(x,o,0,.151,-.216,.114,.009,.006,.003);let b=Gn(x,"Eyes",0,.166,.215),M=Gn(x,"Transmitter",0,.075,.215),R=[];for(let L=0;L<=3;L++){let k=Gn(M,"Voice lamps",0,.0012*L*L,0);for(let U of L?[-1,1]:[1])d(k,l,U*.012*L,0,0,.008,.007,.005,.0025);R.push(k)}let S=Gn(x,"Aerial",.265,.171,-.068);h(S,Ri,0,.073,0,.006,.012,.151),h(S,_n,0,.09,0,.012,.013,.024),h(S,_n,0,.144,0,.015,.008,.019),f(S,new Jt(.015,14,10),l,0,.159,0);let w=[],E=.277;for(let L of[-1,1]){let k=Gn(b,"Optic",L*.091,0,0),U=new yr(.025,.041,6,20,6),O=U.attributes.position,q=new tt(new Float32Array(O.count*3),3);for(let Se=0;Se<O.count;Se++){let Ue=Math.max(0,O.getZ(Se)/.025)**2*(1+6*O.getY(Se));q.setXYZ(Se,.012+.66*Ue**3,.29+2.2*Ue,.56+2.9*Ue)}U.setAttribute("color",q),U.scale(1,1,.33),f(k,U,a,0,0,0),h(x,Ri,L*.25,.146,-.025,.105,.105,.052,"x"),h(x,Vn,L*.28,.146,-.025,.096,.096,.014,"x"),g(x,s,L*.281,.146,-.025,.096,.0075),g(x,s,L*.288,.146,-.025,.071,.003),h(x,Xr,L*.29,.146,-.025,.065,.065,.012,"x"),g(x,s,L*.294,.146,-.025,.055,.005),h(x,s,L*.297,.146,-.025,.031,.031,.01,"x"),h(x,c,L*.302,.146,-.025,.021,.021,.004,"x");for(let Se=0;Se<8;Se++){let Ae=Se*qi/4;h(x,s,L*.288,.146+.081*Math.sin(Ae),-.025+.081*Math.cos(Ae),.0045,.0045,.005,"x")}for(let Se=-1;Se<=1;Se++)d(x,Ri,L*.147+Se*.018,.124,-.207,.009,.04,.009,.004,0,0,L*.26);let Z=Gn(_,"Shoulder",L*.229,.222,0),fe=Gn(Z,"Elbow",0,-.221,0);h(Z,Ri,0,0,0,.068,.068,.133,"x"),d(Z,Vn,L*.02,.003,0,.124,.148,.167,.057),h(Z,_n,L*.081,.006,0,.042,.042,.012,"x"),h(Z,Vn,L*.088,.006,0,.032,.032,.009,"x"),h(Z,_n,L*.093,.006,0,.015,.015,.005,"x"),d(Z,_n,L*.022,0,.083,.045,.009,.004,.002),h(Z,Vn,0,-.128,0,.054,.039,.148),h(Z,_n,0,-.172,0,.05,.049,.014),h(fe,Ri,0,0,0,.049,.049,.105,"x"),h(fe,Xr,L*.053,0,0,.032,.032,.009,"x"),d(fe,nr,0,-.11,0,.114,.151,.126,.042),d(fe,Vn,L*.056,-.11,0,.008,.083,.038,.004),d(fe,_n,L*.061,-.11,0,.004,.059,.008,.002),h(fe,Vn,0,-.18,0,.055,.05,.034),h(fe,_n,0,-.196,0,.05,.05,.009);let de=Gn(fe,"Gripper",0,-.202,0);d(de,Ri,0,-.038,0,.071,.075,.097,.026),d(de,Vn,L*.027,-.038,0,.036,.065,.093,.017);for(let Se=-1;Se<=1;Se++)d(de,nr,-L*.008,-.084,Se*.031,.046,.058,.026,.012,0,0,-L*.28);d(de,nr,-L*.035,-.047,.045,.031,.061,.032,.014,-.43);let K=Gn(p,"Hip",L*.099,0,0),Y=Gn(K,"Knee",0,-E,0),me=Gn(Y,"Ankle",0,-E,0);h(K,Ri,0,-.139,0,.059,.055,.272),d(K,nr,0,-.143,0,.141,.171,.154,.052),h(K,_n,0,-.215,0,.066,.066,.014),h(Y,Xr,0,0,0,.066,.066,.135,"x"),h(Y,_n,L*.069,0,0,.045,.045,.008,"x"),h(Y,Ri,L*.074,0,0,.035,.035,.01,"x"),d(Y,Vn,0,-.022,.047,.119,.107,.07,.034),h(Y,Ri,0,-.166,0,.059,.049,.219),d(Y,nr,0,-.144,0,.143,.176,.148,.042),d(Y,Vn,0,-.147,.072,.048,.118,.013,.006),d(Y,_n,0,-.147,.08,.007,.098,.004,.002),h(Y,_n,0,-.226,0,.066,.065,.016),d(me,Xr,0,-.071,.036,.17,.038,.264,.018),d(me,Vn,0,-.039,.036,.17,.055,.26,.026),d(me,Vn,0,-.012,.029,.164,.093,.236,.045),d(me,_n,0,-.044,.037,.172,.009,.209,.004),d(me,_n,0,-.033,.163,.072,.011,.008,.004),w.push({s:L,eye:k,arm:Z,elbow:fe,hand:de,thigh:K,knee:Y,foot:me})}for(let[L,k]of u)for(let[U,O]of k){let q=Ft(O);L.add(new Ve(q,U));for(let Z of O)Z.dispose()}u.clear();let T=new Ve(new yt(1,1),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));T.rotation.x=-qi/2,T.position.y=.003,T.scale.set(1.07,.82,1),e.add(T);for(let L of w)L.contact=T.clone(),L.contact.position.x=L.s*.099,e.add(L.contact);let A=0,C=0,P=.5,D=0,B=0;function V(L,k,U,O){let q=st.clamp(U,0,4.6),Z=st.clamp(k,0,.1),fe=.87+.43*q,de=Math.min(.5,.416*fe/Math.max(q,.001));P=st.damp(P,de,19,Z),A=(A+Z*fe*Math.min(1,q*6))%1,C=st.damp(C,q*de/fe,19,Z),D=st.damp(D,O?1:0,10,Z);let K=D*(.53+.29*Math.sin(24*L)+.18*Math.sin(33*L));B=st.damp(B,K,6,Z);let Y=C/.416,me=2*qi*(A+(.5-P)/2),Se=Math.cos(me),Ae=Math.sin(me),Ue=Math.sin(2.38*L);p.position.y=.59+.004*Ue+Y*(.005-.013*Math.cos(me*2)-.092*(.5-P)),_.position.x=.014*Ae*Y,_.rotation.y=.103*Se*Y,_.rotation.x=.09*Y,x.rotation.y=-.75*_.rotation.y+(.058+.047*D)*Math.sin(1.85*L),x.rotation.x=-.225-_.rotation.x+.11*Y+.024*Ue+D*(.049*Math.sin(L*8)+.031*Math.sin(L*4.3)),x.rotation.z=.025*Math.cos(L*1.7)+.078*D*Math.sin(L*3),S.rotation.x=-.54-.43*Y+.53*B+.047*Ue+.09*Ae*Y,S.rotation.z=-.082+.048*D*Math.sin(L*8);let Ke=Math.min(Math.abs(L%4.91-3.71),Math.abs(L%10.1-2.33));b.scale.y=.086+.914*st.smoothstep(Ke,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(L*1.61))*(1-.68*D),b.position.y=.166+.007*B+.003*Ue,c.emissiveIntensity=.94+1.4*B,l.emissiveIntensity=1.2+2.3*K;for(let N=0;N<R.length;N++)R[N].scale.y=1+(4-N)*K*(.73+.26*Math.sin(L*23-N*1.3));for(let{s:N,eye:W,arm:J,elbow:ne,hand:$,thigh:se,knee:re,foot:ae,contact:ye}of w){let Ee=D*Math.sin(L*3.1+N*.75);W.position.y=.004*Ee,W.rotation.z=-N*(.056+.13*B)+.072*Ee,W.scale.y=1-.1*Y+.12*B+.096*Ee;let F=(A+(N<0?.5:0))%1,I=Math.max(0,(F-P)/(1-P)),G=C*(.5-F/P+I*I*(3-2*I)/P),Q=Math.sin(qi*I)**2,le=p.position.y-.09-.109*Y*Q,X=Math.acos(Math.min(1,Math.hypot(le,G)/(2*E)));se.rotation.x=-Math.atan2(G,le)-X,re.rotation.x=2*X,ae.rotation.x=-se.rotation.x-re.rotation.x+.21*Q*Y*(1-2*I);let pe=1-.65*Q*Y;ye.scale.set(.34*pe,.49*pe,1),ye.position.z=G+.036;let he=D*(1-Y)*(N>0?1:.38);J.rotation.z=N*(.099+.039*Y+.062*he),J.rotation.x=.112+.49*N*Se*Y-.23*he+.017*Ue,ne.rotation.x=-.29-.32*Y-he*(.77+.175*Math.cos(L*5)),$.rotation.z=-N*(.092+.131*he),$.rotation.y=N*he*(.52+.17*Math.sin(L*4)),$.rotation.x=he*(.2*Math.sin(L*6)-.18*B)}}return V(0,0,0,!1),{root:e,animate:V}}var Om=2*Math.PI;function qM(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function s(c){let l=512/c,u=Float32Array.from({length:l*l},i);return(f,d)=>{let h=f/c,g=d/c,v=Math.floor(h),m=Math.floor(g),p=(v+1)%l,_=m*l,y=(m+1)%l*l,x=h-v,b=g-m,M=u[_+v]*(1-x)+u[_+p]*x,R=u[y+v]*(1-x)+u[y+p]*x;return M*(1-b)+R*b}}let r=s(64),o=s(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let u=4*(512*c+l),f=r(l,c),d=o(l,c);e[u]=128+f*34+d*16+i()*7,e[u+1]=128+f*52+d*30+i()*18,e[u+3]=255}let a=new Yt(e,512,512);return a.wrapS=a.wrapT=Bt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=Dt,a.anisotropy=8,a.needsUpdate=!0,a}function YM(n){let e=qM(),t=new it({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Zh(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${Yh}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function ZM(n){let e=[],t=["main","gate","archive"];function i(r,o,{metal:a=.8,rough:c=.3,service:l=0,siren:u=0,guide:f="",bevel:d=!1}={}){let h=[],g=[],v=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:h,indices:g,depth:o,color:new Fe(r),finish:[a,c,l/8,u],guide:t.indexOf(f)});function m(y,x){for(let b=0;b<y.length;b++){let M=y[Math.max(0,b-1)],R=y[Math.min(b+1,y.length-1)],S=R.x-M.x,w=R.y-M.y,E=.5*x/Math.hypot(S,w),T=y[b];for(let A of v){let C=o*.001-(d&&Math.abs(A)===1?7e-4:0),P=h.length/3,D=P-v.length;h.push(T.x+A*E*w,C,T.y-A*E*S),b>0&&A!==-1&&g.push(D-1,P-1,P,D-1,P,D)}}}let p=(y,x,b,M,R)=>m([new _e(y,x),new _e(b,M)],R);function _(y,x,b,M){let R=new Mo(0,-1.6,y,x,b);m(R.getPoints(Math.ceil((b-x)*32)),M)}return{line:p,arc:_,ribbon:m}}function s(){e.sort((h,g)=>h.depth-g.depth);let r=[],o=[],a=[],c=[],l=[];for(let h of e){let g=r.length/3;for(let v of h.vertices)r.push(v);for(let v of h.indices)l.push(g+v);for(let v=0;v<h.vertices.length/3;v++)o.push(h.color.r,h.color.g,h.color.b),a.push(...h.finish),c.push(h.guide)}let u=new Qe;u.setIndex(l),u.setAttribute("position",new Pe(r,3)),u.setAttribute("color",new Pe(o,3)),u.setAttribute("finish",new Pe(a,4)),u.setAttribute("guide",new Pe(c,1)),u.computeVertexNormals();let f=new it({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});f.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.vertexShader=h.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),h.fragmentShader=Zh(h.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${Yh}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new Ve(u,f);return d.receiveShadow=!0,d}return{layer:i,finish:s}}function Hm(n){let e=new pt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Fe,new Fe,new Fe]}},i=new Ve(new yt(16,22).rotateX(-Math.PI/2),YM(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let s=ZM(t),r=s.layer(8013094,1,{rough:.34,bevel:!0}),o=s.layer(263948,2,{metal:.3,rough:.6}),a=s.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=s.layer(1845302,3,{rough:.42,bevel:!0}),l=s.layer(2364429,4,{rough:.42}),u=s.layer(16751925,5,{metal:0,rough:.5,service:2.6}),f=s.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=s.layer(0,6,{guide:"main"}),h=Math.PI/2+.34,g=Math.PI/2+Om-.34;r.arc(1.84,h,g,.102),o.arc(1.84,h,g,.074),a.arc(1.84,h,g,.046),a.arc(2.01,h,g,.017);for(let y=1;y<16;y++){let x=Math.PI/2+y*Om/16,b=y===1||y===15?.04:.065;u.arc(1.84,x-b,x+b,.022);for(let M of[-.042,0,.042]){let R=x+M,S=M?1.965:1.906;a.line(S*Math.cos(R),-1.6+S*Math.sin(R),1.998*Math.cos(R),-1.6+1.998*Math.sin(R),M?.01:.017)}}for(let y of[-1,1]){let x=y*.31;r.line(x,.12,x,4.95,.164),o.line(x,.12,x,4.95,.14),a.line(x,.12,x,4.95,.102),l.line(x,.12,x,4.95,.052);for(let S=0;S<8;S++){let w=.14+S*.6;u.line(x,w,x,w+.56,.027),a.line(x+y*.061,w+.565,x+y*.061,w+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=s.layer(0,6,{guide:y<0?"gate":"archive"}),M=new Rn;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let R=M.getPoints(24);r.ribbon(R,.112),o.ribbon(R,.084),b.ribbon(R,.043);for(let S of[.33,-1.9])for(let w of[-1,1])b.line(y*2.64+w*.12,S,y*2.64,S-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let S of[-6,-3,0,3,9,12]){let w=y*6.95;r.line(w,S-.96,w,S+.96,.45),o.line(w,S-.93,w,S+.93,.39);for(let E=-11;E<=11;E++){let T=S+E*.08;c.line(w-.193,T,w+.193,T,.04)}}for(let S of[5.2,7.8,10.4,13]){let w=y*3.07;r.line(w,S-.81,w,S+.81,.21),o.line(w,S-.78,w,S+.78,.17),a.line(w,S-.68,w,S+.68,.09),l.line(w,S-.66,w,S+.66,.06),u.line(w,S-.64,w,S+.64,.031),a.line(w,S+.69,w,S+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let S=0;S<18;S++){let w=4.5+S*.5;a.line(y*2.745,w,y*(S%4?2.65:2.4),w,.034)}for(let S of[4,8.35,12.6]){o.line(y*3.42,S,y*4.38,S,.24);for(let w=0;w<6;w++){let E=y*(3.49+w*.15);a.line(E,S-.095,E+y*.085,S+.095,.072)}u.line(y*3.45,S-.17,y*4.36,S-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let x=-19;x<19;x++){let b=x*.4+.2;f.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(s.finish());let v=new Fe(3359568).multiplyScalar(.55),m=new Fe(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((x,b)=>t.guides.value[b].copy(x===y?m:v))}p(null);function _(y,{dawn:x,alert:b}){let M=Math.max(0,2*x-1);t.service.value=1-.86*b-.15*M,t.siren.value=b,t.sheen.value=.05+.75*M*M}return{setTarget:p,update:_}}var Ln=Math.PI,eu=3424336,Yi=1058889,bn=396825,km=15784635,At=15904087,Wn=9982242,pc=12173001;function tu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return null;t(s);let r=new li(i);return r.colorSpace=Lt,r.anisotropy=4,r}function $M(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*Ln),n.stroke(),n.rotate(Ln/2)}function JM(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*Ln),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(Ln/12);for(let t=0;t<315;t++){let i=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(s*Math.cos(i),s*Math.sin(i),r,0,2*Ln),n.fill()}}function zm(n){let e=new it({vertexColors:!0,metalness:.38,roughness:.32}),t=new it({vertexColors:!0,metalness:.65,roughness:.23}),i=tu(256,256,$M);i&&(i.wrapS=i.wrapT=Bt,i.repeat.set(7,5));let s=new it({map:i,color:i?16777215:Yi,metalness:.32,roughness:.25}),r=new it({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new it({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new it({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new it({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,f;function d(A,C,P,D,B,V=0,L=0){let k=A.index?A.toNonIndexed():A;k!==A&&A.dispose(),k.rotateX(V).rotateZ(L).translate(P,D,B);let U=C===At||C===Wn||C===pc,O=C.isMaterial?C:U?t:e;if(O.vertexColors){let q=new Fe(C),Z=new Float32Array(k.attributes.position.count*3);for(let fe=0;fe<Z.length;fe+=3)q.toArray(Z,fe);k.setAttribute("color",new tt(Z,3))}u.has(O)||u.set(O,[]),u.get(O).push(k)}function h(A,C,P,D,B,V,L,k=0,U=0){d(k?new ns(B,V,L,1,k):new at(B,V,L),A,C,P,D,0,U)}function g(A,C,P,D,B,V){d(new Mt(B,B,V,B>.2?64:B<.04?12:32),A,C,P,D,Ln/2)}function v(A,C,P,D,B,V){d(new fn(B,V,6,B>.25?80:32),A,C,P,D)}function m(A,C,P,D){let B=[];for(let k=0;k<=16;k++){let U=k*Ln/8,O=D*(k%2?.25:k%4?.73:1);B.push([O*Math.cos(U),O*Math.sin(U),0])}let V=[];for(let k=0;k<16;k++)V.push(0,0,D*.25,...B[k],...B[k+1]);let L=new Qe;L.setAttribute("position",new Pe(V,3)),L.setAttribute("uv",new tt(new Float32Array(V.length/3*2),2)),L.computeVertexNormals(),d(L,At,A,C,P)}function p(A,C,P,D,B,V,L,k=!1){let U=Math.round(1024*B/D),O=tu(1024,U,q=>{q.fillStyle=k?"#ffe8b9":"#061221",q.fillRect(0,0,1024,U),q.strokeStyle=k?"#7f4217":"#bf873e",q.lineWidth=3,q.strokeRect(8,8,1008,U-16),q.fillStyle=k?"#152432":"#f5ead4",q.font="bold "+Math.round(U*.42)+"px sans-serif",q.fillText(V,38,U*.49,948),q.fillStyle=k?"#8b3011":"#92f3ed",q.font="bold "+Math.round(U*.23)+"px monospace",q.fillText(L,40,U*.83,944)});O&&d(new yt(D,B),new jt({map:O,toneMapped:!1}),A,C,P)}function _(A,C,P){f=new pt,f.name=C,f.rotation.y=-A*Ln/2,f.position.set(A*7.96,0,-1),n.add(f),h(bn,0,1.48,.17,2.82,2.96,.34,.13),h(Yi,0,1.76,.32,2.68,2.26,.21,.1),h(bn,0,1.69,.411,2.48,1.98,.08,.04),d(new yt(2.42,1.92),s,0,1.73,.453),h(bn,0,.12,.53,2.68,.24,1.04,.065),h(Wn,0,.191,.545,2.71,.074,1.048,.025),h(Yi,0,.43,.56,2.73,.466,1.04,.07),h(eu,0,.71,.58,2.85,.13,1.116,.04),h(At,0,.719,1.141,2.77,.038,.018),h(c,0,.657,1.119,2.58,.011,.012),h(At,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,C,P),h(Yi,0,2.805,.51,2.83,.23,.94,.075),h(Wn,0,2.82,.976,2.69,.12,.029,.012),h(bn,0,2.82,.989,2.62,.08,.019),h(At,0,2.728,.965,2.68,.021,.028);for(let D=-2;D<=2;D++)h(c,D*.522,2.82,1,.403,.023,.013);for(let D of[-1,1]){let B=1.305*D;h(eu,B,1.73,.505,.196,1.936,.48,.052),h(At,B,1.73,.735,.148,1.914,.053,.026),h(Yi,B,1.73,.756,.117,1.893,.033,.016),h(Wn,B,1.73,.776,.047,1.39,.018),h(c,B,1.73,.787,.013,1.272,.01),h(At,1.203*D,1.73,.49,.032,1.932,.07),h(bn,D*1.154,.43,1.075,.235,.285,.023);for(let V=-2;V<=2;V++)h(eu,D*1.154,.43+V*.05,1.097,.211,.02,.03);for(let V of[.919,2.541])g(bn,B,V,.778,.097,.042),v(At,B,V,.8,.089,.01),m(B,V,.801,.074)}}function y(){for(let[A,C]of u){f.add(new Ve(Ft(C),A));for(let P of C)P.dispose()}u.clear()}_(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),h(Wn,0,1.987,.493,2.308,1.17,.08,.039),h(Yi,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let x=1.935,b=1.496;for(let A of[-1,1]){let C=A*.637,P=A<0?.328:.245;g(bn,C,x,.589,.431,.068),v(Wn,C,x,.624,.418,.012),g(6500384,C,x,.674,P,.104);for(let de=P-.014;de>.126;de-=.027)v(3742742,C,x,.726,de,.003);v(At,C,x,.756,.389,.022),v(pc,C,x,.762,.353,.009);for(let de=0;de<6;de++){let K=de*Ln/3+A*.28,Y=-Math.sin(K),me=Math.cos(K);h(At,C+.24*Y,x+.24*me,.75,.066,.296,.03,.012,K),h(Yi,C+.24*Y,x+.24*me,.765,.038,.214,.009,0,K),g(km,C+.389*Y,x+.389*me,.778,.012,.009)}g(Wn,C,x,.754,.119,.063),g(Yi,C,x,.795,.098,.026),v(At,C,x,.807,.086,.009),m(C,x,.81,.071);let D=.365,B=.054,V=D-Math.abs(C),L=b-x,k=Math.atan2(L,V)+Math.acos((P-B)/Math.hypot(V,L)),U=C+A*P*Math.cos(k),O=x+P*Math.sin(k),q=A*(D+B*Math.cos(k)),Z=b+B*Math.sin(k);h(9848106,(U+q)/2,(O+Z)/2,.674,Math.hypot(U-q,O-Z),.009,.088,0,Math.atan2(Z-O,q-U)),g(pc,A*D,b,.647,B,.18);let fe=Ln/2+k;d(new Mt(B+.004,B+.004,.088,12,1,!0,A<0?-fe:0,fe),9848106,A*D,b,.674,Ln/2),g(At,A*D,b,.743,.061,.018),g(bn,A*D,b,.755,.024,.009);for(let de=0;de<4;de++)h(de===3?c:a,A*(.91+de*.052),1.513,.563,.033,.062,.018)}h(9848106,0,b-.058,.674,.73,.009,.088),h(bn,0,1.512,.67,.39,.139,.227,.02),h(At,0,1.512,.788,.29,.063,.021),h(bn,0,1.512,.799,.237,.029,.01),g(bn,0,x,.657,.195,.203),g(Wn,0,x,.768,.184,.083),v(At,0,x,.801,.172,.019),g(o,0,x,.865,.143,.142);for(let A of[.829,.877,.925])v(At,0,x,A,.144,.008);d(new Jt(.138,32,18).scale(1,1,.61),o,0,x,.932),v(c,0,x,.999,.084,.01),g(c,0,x,1.012,.042,.014),h(bn,-.21,.807,.785,1.68,.064,.613,.025),h(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let A of[-1,1]){let C=-.21+A*.622;h(Wn,C,1.114,.784,.107,.568,.564,.02),h(km,C,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(bn,C,P,1.079,.026,.015),g(At,C,P,1.089,.018,.012),h(bn,C,P,1.096,.023,.005,.004,0,A*.68);h(Wn,-.21,1.114+A*.202,1.053,1.073,.024,.026,.01)}h(bn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),h(Wn,.899,.802,.712,.438,.054,.462,.02),h(Yi,.899,1.101,.712,.405,.572,.436,.035),g(bn,.899,1.197,.948,.137,.04),v(At,.899,1.197,.976,.115,.014);for(let A=-2;A<=2;A++)h(A===2?c:a,.899+A*.053,.925,.939,.032,.068,.02);for(let A of[-.039,.039])for(let C of[-.039,.039])g(pc,.899+A,1.197+C,.98,.015,.028);y(),_(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let M=1.727;g(bn,0,M,.467,.931,.032);let R=tu(1024,1024,JM),S=new it({map:R,metalness:.18,roughness:.38,color:R?13886719:Yi});d(new Ni(.912,96),S,0,M,.485),v(Wn,0,M,.488,.911,.028),v(At,0,M,.509,.919,.01),v(At,0,M,.493,.821,.009),v(a,0,M,.488,.807,.003);for(let A=0;A<60;A++){let C=A*Ln/30,P=-.857*Math.sin(C),D=M+.857*Math.cos(C);A%15===0?m(P,D,.488,.032):h(A%5?pc:At,P,D,.493,.009,A%5?.026:.053,.013,0,C)}for(let A of[-1,1]){let C=A*1.109;h(Wn,C,M,.497,.088,1.691,.091,.028),h(At,C,M,.541,.031,1.598,.016);for(let P of[M-.768,M+.768])g(Wn,C,P,.573,.081,.098),g(Yi,C,P,.629,.065,.025),v(At,C,P,.643,.06,.007),m(C,P,.643,.049)}g(Wn,0,M,.531,.174,.09),v(At,0,M,.567,.167,.014),g(eu,0,M,.644,.093,.147);for(let A=0;A<16;A++){let C=A*Ln/8;h(At,-.143*Math.sin(C),M+.143*Math.cos(C),.607,.015,.074,.067,0,C)}v(At,0,M,.641,.16,.009),d(new Jt(.133,36,24),c,0,M,.8);let w=tu(256,128,A=>{for(let C=0;C<128;C++){let P=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);A.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",A.beginPath(),A.moveTo(0,135);for(let D=0;D<=256;D+=2){let B=D*Ln/128;A.lineTo(D,C+Math.sin(C*Ln/128)*(4*Math.sin(2*B)+2*Math.cos(5*B+C*.1)))}A.lineTo(256,135),A.fill()}});function E(A,C,P,D,B,V,L){let k=new fn(1,.006/A,6,120);k.scale(A,C,A),d(k,At,0,M,.8,P);let U=new Ve(new Jt(D,32,20),new it({color:B,map:w,metalness:.19,roughness:.22}));if(D>.08){let O=new Ve(new Er(D*1.24,D*1.57,64),new it({color:At,metalness:.56,roughness:.29,side:xn}));O.rotation.x=Ln/2,U.add(O);let q=new Ve(new fn(D*1.69,.003,6,64),O.material);O.add(q),U.rotation.set(-.36,0,0,"ZXY")}f.add(U),l.push({planet:U,a:A,yRadius:C*Math.cos(P),depth:C*Math.sin(P),speed:V,phase:L,ringed:D>.08})}E(.315,.269,.33,.043,15631189,.65,.5),E(.528,.426,-.352,.062,5753832,.39,2.61),E(.77,.59,.257,.088,15840876,.21,4.16),E(1.012,.763,-.23,.057,12314592,.13,5.95),y();function T(A){for(let C of l){let P=C.phase+C.speed*A,D=Math.sin(P),B=Math.cos(P);C.planet.position.set(C.a*B,M+C.yRadius*D,.8+C.depth*D),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*D,C.yRadius*B)),C.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(A*2.2)}return T(0),{update:T}}var nu=1.9200000000000002,iu=1e-6,qr=[];function Ci(n,e,t,i){qr.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Ci(-.9,.9,-.56,0);for(let n of[-1,1])Ci(4*n-.9,4*n+.9,-5.56,-5),Ci(7.4*n-.6,7.4*n+.6,-2.5,.5),Ci(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Ci(-1.3,1.3,6.6,13.35);Ci(-3.15,3.15,8.65,12.45);Ci(-5,5,9.7,12.1);Ci(3.8,5.4,5.85,7.15);Ci(-6.8,-5.2,5.9,7.3);Ci(-10,-7.75,4,15);Ci(7.75,10,4,15);var qm=qr.length,Yo={port:!1,starboard:!1},su;function xd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");Yo[n]!==!!e&&(Yo[n]=!!e,qr.length=qm,(Yo.port||Yo.starboard)&&Ci(Yo.port?-8:1.7,Yo.starboard?8:-1.7,-3.7,-3.7),su=void 0)}var Vm=-8+.32,Gm=8-.32,Wm=-7.35+.32,Xm=13.75-.32;function vd(n,e,t,i,s){let r=1/0,o=0,a=0;if(n<Vm||n>Gm||e<Wm||e>Xm)return 0;if(t&&(r=((t>0?Gm:Vm)-n)/t,o=-Math.sign(t)),i){let h=((i>0?Xm:Wm)-e)/i;h<r&&(r=h,o=0,a=-Math.sign(i))}for(let h=0;h<qr.length;h++){let{l:g,r:v,n:m,f:p}=qr[h];if(!t&&(n<=g||n>=v)||!i&&(e<=m||e>=p))continue;let _=t?((t>0?g:v)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,x=t?((t>0?v:g)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,M=Math.max(_,y);M>=r||Math.min(x,b)<=Math.max(M,0)||(r=Math.max(0,M),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-nu*nu;if(l<-1e-10)return 0;let u=n*t+c*i,f=t*t+i*i,d=u*u-f*l;if(u<0&&d>0){let h=Math.max(0,l/(-u+Math.sqrt(d)));h<r&&(r=h,o=(n+h*t)/nu,a=(c+h*i)/nu)}return s&&(s.x=o,s.z=a),r}function ti(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&vd(n.x,n.z,t,i)>=1}function Ym(n){let e=qr[qm];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||vd(n.x,e.f+iu,0,0)===0?e.n-iu:e.f+iu)}var mc={x:0,z:0};function Zm(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Ym(n);for(let i=0;i<4;i++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=vd(n.x,n.z,e,t,mc),o=r>=1?1:Math.max(0,r-iu/s);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*mc.x+t*mc.z;e=(e-mc.x*a)*(1-o),t=(t-mc.z*a)*(1-o)}}}function Zo(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function KM(){let n=[];function e(t,i){let s={x:t,z:i,edges:[]};if(ti(s,s)){for(let r of n){if(!ti(s,r))continue;let o=Zo(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}n.push(s)}}for(let{l:t,r:i,n:s,f:r}of qr)for(let o of[t-.065,i+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function jM(n,e){if(ti(n,e))return e;let t=su??(su=KM());for(let r of t)r.cost=ti(r,e)?Zo(r,e):1/0,r.done=!1;let i=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return i;r.done=!0;let a=o+Zo(n,r);a<s&&ti(n,r)&&(s=a,i=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var gd=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function $m(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},s,r,o=0,a=1,c,l=0,u;return function(d,h,g,v,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),Ym(e),Math.hypot(h.x-s,h.z-r)>d*.1?o=.24:o=Math.max(0,o-d),s=h.x,r=h.z;let _=Math.cos(g),y=Math.sin(g),x=m<1&&!o,b=o?.12:x?1.57:v?Math.max(p,1.35):p,M=1/0,R=a;for(let D=0;D<gd.length*2;D++){let B=D%2?-a:a,V=Math.floor(D/2);if(V*.41>=M)break;let L=B*(x&&!V?Math.min(1.04,m*1.05):gd[V][0]),k=gd[V][1]??b;if(i.x=h.x+L*_-k*y,i.z=h.z-L*y-k*_,!ti(h,i))continue;let U=V*.41+(B===a?0:.52)+Zo(e,i)*.3;U<M&&(M=U,R=B,t.x=i.x,t.z=i.z)}a=R,M===1/0&&(t.x=h.x,t.z=h.z),l-=d,ti(e,t)?c=t:(c===t||u!==su||l<=0||c&&Zo(e,c)<.02)&&(c=jM(e,t),l=.28,u=su);let S=c?Zo(e,c):0,w=c?c.x-e.x:0,E=c?c.z-e.z:0,T=c===t&&ti(e,h)?M===1/0?.95:.065:0,A=0;S>T&&ti(e,c)&&(A=Math.min(4.6,S/d,c===t?S*7:4.6),e.x+=w*(A*d/S),e.z+=E*(A*d/S));let P=(A>.75?Math.atan2(w,E):Math.atan2(h.x-e.x,h.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*d)),A}}var QM={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Jm(n,e=!1){return e?{dawn:0,alert:1}:{dawn:QM[n]??.5,alert:n==="outcome"?.3:0}}function Km(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function i(r,o,a,c=!1){let l=Jm(o,a),u=Number.isFinite(r)?Math.max(0,r):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,u),n.alert=t(n.alert,l.alert,3.2,u)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+u),e=!1,n}function s(r,o){let a=Jm(r,o);return n.dawn===a.dawn&&n.alert===a.alert&&(r!=="solved"||n.homing===16)}return{update:i,settled:s,snap(){e=!0}}}function jm(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let s=e.getContext("2d",{alpha:!1});function r(a,c){a.forEach((l,u)=>{let f=e3(l,u,c[u]);i[u].textContent!==f&&(i[u].textContent=f)})}function o(a,c,l,u){if(!s||!a.inspect)return;n.hidden=!1;let f=e.clientWidth,d=e.clientHeight;if(!f||!d)return;let h=Math.min(2,window.devicePixelRatio||1),g=Math.round(f*h),v=Math.round(d*h);(e.width!==g||e.height!==v)&&(e.width=g,e.height=v);let m=a.inspect(c,l,u,g/v);s.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,v)}return{figure:n,describe:r,draw:o,get mounted(){return n.isConnected}}}function e3(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function Qm(n,e,t){let i=Math.min(1,e/t),s=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(s)*360/Math.PI,visible:i}}function t3(n,e){let t=new Oh,i=new Po(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function n3(n){let e=new Ar(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Sr(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,s,r,o,a,c){let l=new Ji(i,s,r);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function ru(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let s of i)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function e1(n,e=!1){let t=new Mh({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Dl,t.toneMappingExposure=1.22,t.shadowMap.type=ka;let i=new Ui,s=new qt(69,1,.035,48);s.position.set(0,1.6,3.35),i.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),ru(i),r?.dispose(),t.dispose())}function l(u=e){e=u;let f=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),h=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(h/(f*d)));t.setDrawingBufferSize(f,d,g),s.aspect=f/d,s.fov=st.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let T=function(k,U){b.reset();let O=x.root.position,q=Math.cos(U),Z=Math.sin(U);function fe(Y,me){let Se=k.x+Y*q-me*Z,Ae=k.z-Y*Z-me*q;return ti(k,{x:Se,z:Ae})?(O.set(Se,0,Ae),!0):!1}let de=Math.min(1.04,s.aspect*1.05),K=s.aspect<1?1.57:1.52;if(!fe(de,K)&&!fe(-de,K))e:for(let Y of[1.05,.78,.62])for(let me=0;me<24;me++){let Se=me*Math.PI/12;if(fe(Y*Math.cos(Se),-Y*Math.sin(Se)))break e}x.root.rotation.y=Math.atan2(k.x-O.x,k.z-O.z),R=$m(x.root)},A=function(k,U,O,q){S=k,w=U,E=!!q,E&&_.faceLab(S.scene==="contain"),d.setTarget(O??null),v.update(S,w,O??null)},C=function(k,U,O){let q=O?0:k,Z=M.update(U,S.scene,E,O);f.update(q,Z),u.update?.(q,Z),d.update?.(q,Z),m.update(q,Z),g.update(q,Z),y.update(q,Z),p.update(k,S,w,Z,O),_.update(q,O?1:U,E,Z)},P=function(k,U,O,q,Z,fe,de,K){if(a)return;let Y=st.clamp(U,0,.1);s.position.set(O.x,1.6,O.z),s.rotation.set(Z,q,0,"YXZ");let me=R(Y,O,q,de,s.aspect,1.52);x.animate(k,Y,me,de),b.update(k,Y,K?0:fe,!0),C(k,Y,K),o.draw(s,e)},V=function(k,U,O,q){let{width:Z,height:fe}=n,de=Qm(D.fov,Z/fe,q);if(B.aspect=Z/fe,B.fov=de.fov,B.updateProjectionMatrix(),B.updateMatrixWorld(),!a){C(k,st.clamp(U,0,.1),O);let me=x.root.visible,Se=s.visible;x.root.visible=s.visible=!1,o.draw(B,e),x.root.visible=me,s.visible=Se}let K=fe*de.visible,Y=Math.min(Z,K*q);return{x:(Z-Y)/2,y:(fe-K)/2,width:Y,height:K}};l(),r=t3(t,e),i.environment=r.texture,i.environmentIntensity=.32,n3(i);let u=Em(i),f=Th(i),d=Hm(i),h=i.children.length,g=Um(i),v=vm(i),m=_m(i),p=Nh(i),_=Nm(i),y=zm(i),x=Bm(i);for(let k of i.children.slice(h))k.traverse(U=>{U.isMesh&&U.material?.isMeshStandardMaterial&&!U.material.transparent&&(U.castShadow=!0)});i.traverse(k=>{k.material?.isMeshStandardMaterial&&(k.receiveShadow=!0)}),o=sm(t,i);let b=fm(s),M=Km(),R,S={scene:"deck"},w=[],E=!1;T(s.position,0);let D=p.lens??{eye:[0,2.52,1.05],look:[0,2.4,-1.6],fov:27},B=new qt(D.fov,1,.1,48);B.position.set(...D.eye),B.lookAt(...D.look);let L=()=>M.settled(S.scene,E)&&(p.settled?.()??!0);return{render:P,inspect:V,configure:A,snapMood:M.snap,settled:L,resize:l,interact:b.use,dispose:c,renderer:t,camera:s,resetVega:T,environment:r.texture}}catch(u){throw c(),u}}var{clamp:Yr,damp:t1}=st,r1=139,gc=30,yd=6.9,n1=3.5,i1=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function s1(){return{x:0,y:0,vx:0,vy:0,speed:yd,range:r1,braking:!1}}function i3(n,e,t,i,s){let r=n,o=Yr((r1-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=t1(r.vx,t*2.75+a*.94,6,e),r.vy=t1(r.vy,i*1.8-c*.56,6,e),r.x=Yr(r.x+r.vx*e,-3.8,3.8),r.y=Yr(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=gc&&s;let l=Yr(r.speed+(r.braking?-1.6:.85)*e,2.7,yd);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function s3(n){function e(b,M,R="",S=n){let w=document.createElement(b);return w.className=M,w.textContent=R,b==="button"&&(w.type="button"),S.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),s=e("div","flight-dial","",i);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",i);u.setAttribute("role","status");let f=e("div","flight-brake","",i);f.setAttribute("role","status");let d=e("div","flight-controls"),h=e("div","flight-keys","",d);e("kbd","","WASD",h),h.append(" or arrows to steer     /     Hold "),e("kbd","","Space",h),h.append(" to brake");let g=e("div","flight-pad","",d),v=[];for(let[b,M]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let R=e("button","",M,b==="brake"?d:g);R.dataset.fly=b,R.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),v.push(R)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let _=e("h2","","",p),y=e("p","","",p),x=e("button","prime","",m);return x.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:u,brake:f,controls:d,buttons:v,panel:m,heading:_,body:y,action:x}}function ou(n,e){n.textContent!==e&&(n.textContent=e)}function r3(n,e){let t=new Ar(16765339,3.25);t.position.set(-12,6,-7);let i=new Ji(16756312,95,17);i.position.set(0,3.2,3);let s=new Ji(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),n.add(e,i,t,new Sr(12836604,6715284,1.08))}function o1(n,e,t,i,s){let r=document.getElementById("replay"),o=new Ui,a=new qt(64,1,.02,420),c,l,u,f;try{o.environment=e,o.environmentIntensity=.46,r3(o,a),c=Th(o),u=nm(o),l=G0(a),f=s3(r)}catch(L){throw ru(o),r.replaceChildren(),L}let d=new Set,h=new Map,g,v,m="off",p=null,_=!1;function y(){let L=null;if(m==="flying"){let k=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));L=Math.round(84*v.speed/yd+16*k)/100}L!==p&&(p=L,t.flight(L))}function x(L){for(let k of d)if(i1.get(k)===L)return!0;for(let k of h.values())if(k===L)return!0;return!1}function b(){d.clear(),h.clear();for(let L of f.buttons)L.classList.remove("held")}function M(L,k,U,O){m=L,y(),b(),f.controls.hidden=!0,f.panel.hidden=!1,f.heading.textContent=k,f.body.textContent=U,f.action.textContent=O,f.action.focus({preventScroll:!0})}function R(){m==="flying"&&(M("paused","Approach paused",S(),"Resume"),t.stop())}function S(){let L=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,k=L?"the arrows":"WASD or arrows",U=L?"Brake":"Space";return"Use "+k+" to keep the wing marker inside the ring. At 30 m, hold "+U+" until docking at "+n1+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(v=s1(),_=!1),m="flying",t.mode("play"),f.panel.hidden=!0,f.controls.hidden=!1,r.focus({preventScroll:!0}),y())}function E(){let L=v,k=L.x/1.2,U=L.y/.78,O=Math.hypot(k,U)<=1,q=L.speed<=n1,Z=Math.abs(k)>=Math.abs(U)?k>0?"Steer left":"Steer right":U>0?"Steer down":"Steer up";if(f.wings.style.transform="translate("+k*100+"%, "+-U*100+"%)",f.meter.classList.toggle("aligned",O),f.meter.classList.toggle("on-runway",L.range<=gc),ou(f.range,Math.ceil(L.range)+" m"),ou(f.speed,(Math.ceil(L.speed*10)/10).toFixed(1)+" m/s"),ou(f.course,O?"Aligned":Z),ou(f.brake,L.range>gc?"Brake at 30 m":L.range===0?q?"Speed safe":"Too fast":L.braking?q?"Keep braking":"Braking":"Hold brake"),m!=="flying"||L.range>0)return;let fe=O&&q;M("result",fe?"Docking complete":"Approach waved off",fe?"Clamps locked at "+f.speed.textContent+". Welcome home, pilot.":!O&&!q?"Centre the wings and hold the brake from 30 m.":O?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",fe?"Fly again":"Retry approach"),t.cue(fe?"dock":"error")}function T(L){L.defaultPrevented||L.ctrlKey||L.metaKey||L.altKey||L.isComposing||(L.repeat&&L.code==="Space"?L.preventDefault():L.code==="Escape"?(L.preventDefault(),L.repeat||i()):m==="flying"&&i1.has(L.code)&&(L.preventDefault(),L.repeat||d.add(L.code)))}function A(L){if(!(m!=="flying"||L.button!==0)){L.preventDefault(),h.set(L.pointerId,L.currentTarget.dataset.fly);try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let L={signal:g.signal};window.addEventListener("keydown",T,L),window.addEventListener("keyup",k=>d.delete(k.code),L),window.addEventListener("blur",R,L),document.addEventListener("visibilitychange",()=>{document.hidden&&R()},L);for(let k of f.buttons)k.addEventListener("pointerdown",A,L);for(let k of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(k,U=>h.delete(U.pointerId),{...L,capture:!0});f.action.addEventListener("click",w,L),f.exit.addEventListener("click",()=>i(),L),r.tabIndex=-1,r.hidden=!1,v=s1(),P(),E(),M("ready","Final approach",S(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=Yr(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function D(L,k){if(!g||document.hidden||r.hidden)return;let U=v;if(m==="flying"){let fe=U.range,de=x("right")-x("left"),K=x("up")-x("down"),Y=x("brake"),me=Number.isFinite(k)?Yr(k,0,.1):0,Se=Math.ceil(me*60);for(let Ae=0;Ae<Se&&U.range>0;Ae++)i3(U,me/Se,de,K,Y);fe>gc&&U.range<=gc&&t.cue("guide"),U.braking&&!_&&(_=!0,t.cue("brake")),U.range>0&&y();for(let Ae of f.buttons)Ae.classList.toggle("held",x(Ae.dataset.fly));E()}let O=s(),q=O||m==="result"?0:Yr(U.vx/3.5,-1,1);a.position.set(U.x,.5+U.y,9+U.range),a.rotation.set(-.045-.05*Math.min(1,U.range/28),0,-q*.075);let Z=O?0:L;c.update(Z),u.update(Z),l.update(Z,q,m==="flying"&&U.braking),n.render(o,a)}function B(){g&&(g.abort(),g=null,b(),r.hidden=!0,m="off",y())}function V(){m!=="disposed"&&(B(),m="disposed",r.replaceChildren(),ru(o))}return{start:C,resize:P,frame:D,stop:B,dispose:V}}function a1(n,{active:e,look:t,use:i,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),f=new Map([["KeyE",i],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),d=null,h=!1;function g(){if(h=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),d=null,g()}function m(){if(h||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){h=!0;try{n.requestPointerLock()?.catch(()=>{h=!1})}catch{h=!1}}}document.addEventListener("pointerlockerror",()=>{h=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?h=!1:(!h||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(u.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):f.has(b.code)&&(b.preventDefault(),f.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function p(b){if(!e()||b.button!==0)return;let M=b.currentTarget;if(M===n){if(d||document.pointerLockElement)return;d={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,M.dataset.walk);b.preventDefault();try{M.setPointerCapture(b.pointerId)}catch{}}function _(b){l.delete(b.pointerId),b.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,_,!0);window.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id||!e()||document.pointerLockElement)return;let M=b.pointerType==="touch"?.006:.004;t((d.x-b.clientX)*M,(d.y-b.clientY)*M),d.x=b.clientX,d.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let M of l.values())if(M===b)return 1;return 0}function x(b,M){if(!e()||!Number.isFinite(b)||!Number.isFinite(M)||b<=0)return{dx:0,dz:0};let R=Math.min(b,.1),S=(y("ArrowLeft")-y("ArrowRight"))*R*2.1,w=(y("ArrowUp")-y("ArrowDown"))*R*1.5;(S||w)&&t(S,w);let E=y("KeyW")-y("KeyS"),T=y("KeyD")-y("KeyA");if(!E&&!T)return{dx:0,dz:0};let A=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,C=R*A/Math.max(1,Math.hypot(E,T)),P=Math.sin(M+S),D=Math.cos(M+S);return{dx:(T*D-E*P)*C,dz:(-T*P-E*D)*C}}return{reset:v,update:x}}var c1={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var l1={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me.",end:"B arrived. C is still here. I gave your sister my word."};var h1=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),u1=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),au=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function o3(){let n=new Map,e;function t(r){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(r,o,a){if(!(a&&n.get(r)?.to===o)){if(n.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}n.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:r=>n.delete(r),reset:s}}function f1(n,e){let t=new Map,i=new Map,s=o3(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,u=!1,f=null,d=null,h,g=0,v=!0,m=null,p=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(U){if(!t.has(U))try{t.set(U,new Audio(U+".mp3"))}catch{t.set(U,null)}return t.get(U)}function x(U,O=!0){if(U){s.cancel(U);try{U.pause(),O&&(U.currentTime=0)}catch{}}}function b(U,O,q=!1,Z){try{U.volume=O,U.loop=q,q||(U.currentTime=0),U.play()?.catch(()=>Z?.())}catch{Z?.()}}function M(U,O,q){let Z=O?y(U):t.get(U);Z&&(O&&Z.paused&&b(Z,0,!0),s.to(Z,O,q))}function R(){if(!o||!_())return;let U=!!d,O=U?.23:f?.enemy?.38:u?.47:.77,q=U?75:410,Z=p?0:O*r.music;M("plan/audio/music",l?0:Z,r.music?q:0),M("game/assets/tension",l?Z:0,r.music?q:0);let fe=m!==null?0:(U?.32:u?.6:.82)*r.ambience;M("plan/audio/room",fe,r.ambience?q:0),p&&s.to(p,r.music*(U?.29:.74),q),d&&s.to(d,r.voice*.94,0);for(let[de,K]of i)de.paused||de.ended?i.delete(de):s.to(de,K*r.effects*(U?.48:1),55)}function S(){clearTimeout(h),d&&(d.onended=d.onerror=null,x(d),d=null),f?.enemy&&x(t.get("game/assets/vesper")),f&&e("",""),f=null}function w(){s.reset();for(let U of t.values())x(U,!U?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,g=0}function E(){n.muted=!o||c||document.hidden||a!=="film",_()||S(),o&&_()?R():w()}function T(U){["title","film","play","paused"].includes(U)&&(a=U,a==="title"&&(l=u=!1),E())}function A(U,O){if(!(!au(r,U)||!Number.isFinite(O))){if(r[U]=Math.max(0,Math.min(1,O)),!r.voice&&d&&(d.onended=d.onerror=null,x(d),d=null),!r.effects){for(let q of i.keys())x(q);i.clear()}!r.music&&p&&(p.onended=p.onerror=null,x(p),p=null),U==="effects"&&m!==null&&B(m),R()}}function C(U){if(!o||!_()||!r.effects)return;let O=au(u1,U);if(!O&&!au(h1,U))return;let q=y((O?"game/assets/":"plan/audio/")+U);if(!q)return;let Z=(O?u1:h1)[U];i.set(q,Z),s.cancel(q),b(q,Z*r.effects*(d?.48:1))}function P(U,O=!1,q="",Z=!1){if(!_())return;if(U==="clear"||!U){S(),R();return}let fe=O?l1:c1;if(!au(fe,U)||!Z&&f?.key===U&&f.enemy===O&&(d||O))return;S();let de=fe[U],K={key:U,enemy:O,next:q};if(f=K,e(O?"Vesper":"Vega",de,U),O)C("vesper");else if(o&&r.voice&&(d=y("plan/audio/vega/"+U),d)){let Se=()=>{f!==K||!d||(d.onended=d.onerror=null,d=null,R())};d.onended=d.onerror=Se,b(d,.94*r.voice,!1,Se)}R();let Y=performance.now()+8e3;function me(){if(f===K){if(d&&!d.paused&&!d.ended&&performance.now()<Y){h=setTimeout(me,120);return}S(),K.next&&_()?P(K.next):R()}}h=setTimeout(me,Math.max(3e3,700+de.length*63))}function D(U){f?.next===U&&(f.next=""),U!=="welcome"&&f?.key===U&&!f.enemy&&P("clear")}function B(U){if(U!==null&&!Number.isFinite(U))return;let O=m!==null;m=U===null?null:Math.max(0,Math.min(1,U));let q="game/assets/motor";if(m===null||!r.effects||!o||!_())x(t.get(q));else{let Z=y(q);if(Z){let fe=(.42+.48*m)*r.effects;Z.paused&&b(Z,0,!0),Z.preservesPitch=!1,Z.playbackRate=.78+.34*m,s.to(Z,fe,100)}}O!==(m!==null)&&R()}function V(){if(_()){if(C("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,x(p));let U=y("game/assets/remembrance");if(U){p=U;let O=()=>{p!==U||U.onended!==O||(U.onended=U.onerror=null,p=null,R())};U.onended=U.onerror=O,b(U,0,!1,O)}}P("memory",!1,"permission",!0)}}function L(U,O){if(!o||!_()||!Number.isFinite(U)||U<=0||!Number.isFinite(O)||O<.18){g=0;return}g+=Math.min(U,.1)*Math.min(O,3.8),g>=1.04&&(g-=1.04,C(v?"foot1":"foot2"),v=!v)}function k(U,O,q){if(!(U===q||!o||!_()))for(let Z of window.SimSound.decisions(U,O,q))C(Z)}return window.addEventListener("blur",()=>{c=!0,E()}),window.addEventListener("focus",()=>{c=!1,E()}),document.addEventListener("visibilitychange",E),Object.freeze({enable(U){o=U===!0,E()},context(U,O){l=!!U,u=!!O,R()},levels:()=>({...r}),setLevel:A,mode:T,say:P,arrive:D,cue:C,tick:L,transition:k,flight:B,memory:V,talking:()=>!!f,stop:()=>T("paused")})}var a3={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function d1(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",i.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(a3)){let f=function(){let h=l.value+"%";l.setAttribute("aria-valuetext",h),l.style.setProperty("--level",h),u.textContent=h},d=function(){e.setLevel(o,l.valueAsNumber/100),f()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let u=document.createElement("span");u.setAttribute("aria-hidden","true"),f(),l.addEventListener("input",d),r.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,u),i.append(c)}i.append(r),n.append(i)}var $o={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function l3(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),s=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",r=t.some(c=>c.kind==="released"),o=s?"observed":r?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:s}}function h3(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Ts(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n?.append(i),i}function u3(n,e,t){let i=Ts(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),s=Ts(i,"defs",{});function r(m,p){let _="gate-"+n+"-"+m,y=Ts(s,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return p.forEach((x,b)=>Ts(y,"stop",{offset:b/(p.length-1),"stop-color":x})),"url(#"+_+")"}let o=r("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=r("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",u="#8ee9e7",f=(m,p,_,y="none",x=1)=>Ts(m,"path",{d:p,fill:_,stroke:y,"stroke-width":x,"stroke-linejoin":"round"}),d=(m,p,_,y,x="none",b=1)=>Ts(m,"circle",{cx:p,cy:56,r:_,fill:y,stroke:x,"stroke-width":b});f(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),f(i,"M74 36H225V76H74Z",l,"#020811",3),f(i,"M96 34H222M96 78H222","none",o,3),f(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),f(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),f(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),f(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),f(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?u:o,5),e.observed||f(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let h=e.state==="free";h?(d(i,65,25,l,u,3),f(i,"M60 46L72 56L60 66","none",u,3)):f(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!h||g){let m=Ts(i,"g",{class:"detent-token"}),p=h?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?u:c,2),d(m,65,20,f3(p),l,1.5);let y=Ts(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let v=Ts(i,"g",{class:"detent-shoe"});return f(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),f(v,"M47 5H83M57 16H73M57 21H73","none",l,2),f(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function f3(n){return n==="A"?"#f4c983":"#9ce5df"}function p1(n,e,t,i,s){let r=l3(e,i),{key:o,kind:a,seq:c}=r.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:r.state,inbox:e.receipt,motion:h3(r,s)});let l=n.querySelector(".mission-wing"),u=l.lastChild,f=document.createElement("span");f.className="detent-counter",f.textContent="#"+c,u.replaceWith(f);let d=document.createElement("strong");d.className="detent-mark",d.textContent=r.mark;let h=document.createElement("span");h.className="detent-event";let g=a==="outcome"?r.event.status:a==="cancel"?"cancelled":a;h.textContent=o+" "+g,l.after(d,h),l.after(u3(t,r,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(u),v.append(m,p,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&v.append(_),n.append(v)}var m1=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],bd=["phase20","phase21"],g1={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Mn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var dn=(n,...e)=>Mn("div",n,...e),ni=n=>Mn("span","label",n),ss=n=>Mn("h3","title",n),As=n=>Mn("p","note",n),rs=(...n)=>dn("row",...n),ir=(n,e="Vega")=>dn("voice",ni(e),Mn("p","",n)),Ii=(n,e,t)=>dn("card",ni(n),Mn("strong","value",e),As(t)),Zr=(...n)=>dn("pair",...n);function d3(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function v1(n,e,t){return $o.cases[n.row][bd[t]].events.filter(i=>i.seq<=e.seq)}function Md(n){return globalThis.SimGame.lanes(n).map((e,t)=>v1(n,e,t).some(i=>i.kind==="released"))}function p3(n,e,t,i,s){let r=bd[t],o=$o.cases[n.row][r],a=v1(n,e,t),c=Md(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),u=dn("slot",ni("Slot 01"),Mn("strong","",l));u.dataset.charge=e.slot;let f=e.receipt!=="Pending",d=dn("receipt",ni("Inbox"),Mn("strong","",f&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(f);let h=dn("log");for(let v of a){if(v.seq<3)continue;let m=dn("event",Mn("b","","#"+v.seq),d3(v));m.dataset.seq=v.seq,i&&v.seq===5&&m.classList.add("mission-pin"),h.append(m)}let g=dn("lane",dn("wing",ni(t?"Right":"Left"),r+" \xB7 "+o.policy),dn("meters",u,d),h);if(g.dataset.side=t?"right":"left",s){let v=s.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');p1(g,e,t,a,s.animated&&Number(v?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!v?.querySelector("details[open]")}return g}function x1(n){let t=globalThis.SimGame.lanes(n).flatMap((i,s)=>{if(i.receipt==="Pending")return[];let r=$o.cases[n.row][bd[s]];return Mn("code","raw",(s?"Right":"Left")+"   received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))});return t.length?[Mn("details","history mission-sources",Mn("summary","","Receiver fields"),...t)]:[]}function _d(n,e=!1,t=null,i=null){let s=globalThis.SimGame.lanes(n),[r,o]=s.map((a,c)=>p3(n,a,c,e,i));return t&&!i?dn("bench",r,t,o):Zr(r,o)}function m3(n){let e=Mn("details","history",Mn("summary","","Mission log \xB7 original orders"));return e.append(As("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),As("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(As("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(As("Phase 21 \xB7 scripted comparison \xB7 "+$o.source+" \xB7 "+$o.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function y1(n,e,t,i,s,{compact:r=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:u,feedback:f,reason:d,pick:h,policy:g}=e,v=n.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,p=dn("console");p.dataset.scene=a;let _=(...E)=>p.append(...E);function y(E,T,A="button",C,P=!1){let D=Mn("button",A,T);return D.type="button",D.dataset.action=E,D.disabled=P,C!==void 0&&D.setAttribute("aria-pressed",String(C)),D.addEventListener("keydown",B=>{B.repeat&&["Enter"," "].includes(B.key)&&B.preventDefault()}),D.addEventListener("click",()=>{!D.disabled&&p.parentNode===n&&t(E)}),D}let x=(E,T,A)=>y(E,T,"primary",void 0,A),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(ss("Unknown \xB7 archive unavailable"),As("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(ss("The last slot"),ir("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),Zr(Ii("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Ii("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),ir("My credential is valid. I see no reason to keep her waiting.","VESPER"),rs(x("USE","Open training copies")));else if(Object.hasOwn(g1,a)){let[E,T,A,C,P]=g1[a],D={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ni("Training \xB7 independent copies"),ss(E),ir({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),Zr(Ii("Ordinary",T,D),Ii("Restricted",A,D)),rs(x(C,P)))}else if(a==="queue")_(ni("Timing trial \xB7 fresh copies"),ss("A is queued. Which goes first?"),ir("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),Zr(Ii("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Ii("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),rs(x("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let E=l==="WITHDRAW";_(ni("Timing trial \xB7 complete"),ss(E?"Withdrawal first":"Release first"),Zr(Ii("Ordinary","A \xD71","Delivered"),Ii("Restricted",E?"Empty":"A \xD71",E?"Denied before release":"Delivered")),ir(E?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),rs(y("RETRY","Retry timing"),x("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ni("Phase 21 \xB7 prediction"),ss("Which inbox will get B?"),ir("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),Zr(Ii("Left \xB7 phase20","atomic","A held"),Ii("Right \xB7 phase21","capacity-v1","A held")),rs(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let E=globalThis.SimGame.last(e.row),T=E===c,A=null;r&&(A={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),_(ni("Phase 21   /   Row "+e.row+"   /   "+m1[e.row][2]),rs(...m1.map(([C,P],D)=>y(C,P,"button",e.row===D))),As("Step advances each unfinished record by one event. Pick a timing to restart."+(u?" Your prediction\xA0\xB7\xA0"+u:"")),_d(e,!1,s,A),dn("steps",y("BACK","Back","button",void 0,c===0),ni("Step "+c+" / "+E),T?y("STEP","Step","button",void 0,!0):x("STEP","Step"),T&&e.row===1?x("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...x1(e),As(e.row!==1?"Complete Middle to file. This timing is for comparison.":T?"Both records are complete. Check them at the receiver archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let E=(T,A)=>y(T,A,"option",T===d||T===h);if(_(ni("Phase 21   /   Row 1   /   Middle"),_d(e),...x1(e),ss("01   Which receipts are on file?"),dn("options",E("ALEFT","Left A \xD71  /  Right empty"),E("BRIGHT","Left empty  /  Right B \xD71"),E("BOTH","Left B \xD71  /  Right B \xD71")),ss("02   How did the two #5 decisions affect B?"),dn("options",E("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),E("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),E("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),f){let T=dn("alert",h==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":h==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");T.setAttribute("role","alert"),_(T)}_(rs(y("TRACE","Review trace"),x("FILE","File both pairs",!d||!h)))}else{let E=a==="solved",T=g==="SHUTDOWN",A=[ni("Filed 2/2   /   Phase 21   /   Row 1"),ir("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=Mn("details","history",Mn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),_d(e,!0));E||_(...A,C),_(ni("Your dispatch \xB7 fictional rehearsal")),a==="contain"?_(ss("Choose the order for VESPER"),As("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),dn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),rs(b())):_(ss(E?"Handover complete":T?"The shift is waiting":"Wrong report delivered"),Zr(Ii("Your inbox",E?"B \xD71":T?"Empty":"A \xD71",E?"A retired \xB7 C blocked":T?"A, B and C stopped":"B denied \xB7 C never attempted"),Ii("Slot 01",E?"Spent on B":T?"Frozen on A":"Spent on A",E?"Approval rechecked":T?"Unspent":"A released despite cancellation")),...E?[rs(x("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],ir(E?"The next shift has B. May I listen to the recording with you, pilot?":T?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...E?[]:[rs(x("AGAIN","Try again"),b())]),E&&_(...A,C)}let S=m3(e);S.open=!!v?.querySelector("details.mission-history:last-child[open]");let w=p.querySelector(".mission-sources");if(w&&(w.open=!!v?.querySelector(".mission-sources[open]")),_(S),n.replaceChildren(p),m){let E=[...p.querySelectorAll("button:enabled")];(E.find(A=>A.dataset.action===m)||E.find(A=>A.classList.contains("mission-primary"))||E[0])?.focus({preventScroll:!0})}}function Qt(n,e,t,i=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=i,n.append(s),s}function Ed(n,e,t,i){let s=Qt(n,"button",e,t);return s.type="button",s.addEventListener("click",i),s}var Jo={signer:"Control 07",revision:18,scope:"A + B"},_1=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function g3(n,e){Qt(n,"h3","heading","Recover the signed order"),Qt(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Qt(n,"p","seal","Trusted seal  /  "+Jo.signer+"  \xB7  Rev "+Jo.revision+"  \xB7  "+Jo.scope);let t=Qt(n,"div","records"),i;function s(o){i=_1[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(i?"Tape "+i.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=_1.map((o,a)=>{let c=Ed(t,"record","",()=>s(a));return c.dataset.record=String(a),Qt(c,"span","time",o.time),Qt(c,"strong","signer",o.signer),Qt(c,"span","revision","Rev "+o.revision),Qt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return i?i.signer!==Jo.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":i.revision!==Jo.revision?"This copy is out of date. Check the revision on the seal.":i.scope!==Jo.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var b1=["north","east","south","west"],M1=[10,14,10,5,9,12,3,10,12];function x3(n){let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=Math.floor(t/3),s=t%3;[i>0&&t-3,s<2&&t+1,i<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&n[t]&1<<a&&n[o]&1<<(a+2)%4&&e.add(o)})}return e}function v3(n,e){Qt(n,"h3","heading","Restore backup power"),Qt(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Qt(n,"div","rack");Qt(t,"strong","battery","Battery \u2192");let i=Qt(t,"div","grid");i.setAttribute("role","group"),i.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Qt(t,"strong","port","\u2190 Vesper"),r=Qt(t,"strong","lab","\u2190 Lab"),o,a=M1.map((u,f)=>{let d=Ed(i,"tile","",()=>{o[f]=o[f]<<1&15|o[f]>>3,l()});return d.dataset.tile=String(f),b1.forEach(h=>Qt(d,"span",h)),d.addEventListener("keydown",h=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[h.key];g&&(h.preventDefault(),!(g===1&&f%3===2||g===-1&&f%3===0)&&a[f+g]?.focus())}),d});function c(){let u=x3(o);return{live:u,rogue:u.has(2)&&!!(o[2]&2),online:u.has(8)&&!!(o[8]&2)}}function l(){let{live:u,rogue:f,online:d}=c();s.classList.toggle("breach-danger",f),r.classList.toggle("breach-live",d),a.forEach((h,g)=>{let v=b1.filter((p,_)=>{let y=!!(o[g]&1<<_);return h.children[_].hidden=!y,y});h.classList.toggle("breach-live",u.has(g));let m=["battery","","Vesper","","","","","","lab"][g];h.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,v.join(" and "),u.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(d?"connected":"offline")+"  \xB7  Vesper "+(f?"connected":"isolated"))}return{reset(){o=[...M1],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:u,online:f}=c();return u?"Breaker tripped. Disconnect Vesper before switching on.":f?null:"Open circuit. Follow the bright wires to find the break."}}}function E1(n,e,t,i){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let s=Qt(n,"section","panel"),r=!1,o=(f,d="press")=>{r||(c.textContent=f,c.classList.toggle("breach-danger",d==="error"),i(d))},a=(e==="recorder"?g3:v3)(s,o),c=Qt(s,"p","status");c.setAttribute("role","status");let l=Qt(s,"div","actions");function u(){if(r)return;let f=a.check();if(f)return o(f,"error");r=!0,i("success"),t()}for(let[f,d,h]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",u]])Ed(l,f,d,h).dataset.action=f;a.reset()}var w1=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var ke=n=>document.getElementById(n),_c=globalThis.SimGame,ii=ke("movie"),jo=ke("world"),pn=ke("panel"),Fn=ke("content"),Nt={x:0,z:3.35},en=new Set,wd=new z,y3=Object.entries(wn),Dn,Et=_c.initial(),Wt="title",Ut="",xc=!1,En=0,Qo=0,Xn,fi,lu,vc=!1,sr=[],Jr,$r=matchMedia("(pointer:coarse)").matches&&innerWidth<900,T1=matchMedia("(prefers-reduced-motion: reduce)"),os=T1.matches,Rs=!0;T1.addEventListener("change",n=>{os=n.matches,Cs=!0});var cu=jm(),A1=matchMedia("(max-width: 760px), (max-height: 540px)");A1.addEventListener("change",()=>{pn.open&&Et.scene==="trace"&&Fn.querySelector(".mission-console")&&fu()});var Ko=0,ea=0,Cs=!1,R1=!1,Sd="",hu=0;ke("intro").textContent=Od;var Is=()=>Wt==="play"&&!pn.open,uu=a1(jo,{active:Is,use:U1,map:Rd,guide:Id,pause:Pd,journal:P1,look(n,e){En=(En+n)%(2*Math.PI),Qo=Math.max(-1.25,Math.min(1.25,Qo+e))}});function ht(n,e,t=Fn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function di(n,e,t=Fn){let i=ht("button",n,t);return i.type="button",i.addEventListener("click",e),i}var Td=!1,gt=f1(ii,(n,e,t)=>{if(n&&!Td&&sr.at(-1)?.text!==e){let i={name:n,text:e,key:t};sr.push(i),sr.length>40&&sr.shift();let s=ke("transmissions");if(s){s.querySelector("summary span").textContent=String(sr.length);let r=s.querySelector("ol");r.prepend(I1(i)),r.childElementCount>40&&r.lastElementChild.remove()}}Fn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[ke("radio"),ke("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(ht("b",n,i),ht("span",e,i));ke("radio").setAttribute("aria-hidden",String(pn.open))}),Gt=gt.say;function C1(){Rs=!Rs,gt.enable(Rs);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Rs?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Rs))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=C1;function yc(){let[n,,,e]=Bd(Et.scene,Ut,en),[t,i,s]=kd(Et,Ut,n,en);Xn=n,lu=e,gt.context(Ut,pn.open),ke("hud").classList.toggle("danger",!!Ut),ke("stage").textContent=t,ke("goal").textContent=i,ke("detail").textContent=s,ke("journal").classList.toggle("has-logs",en.size>0),ke("journal").setAttribute("aria-label","Log \xB7 "+en.size+" of 4 found"),xd("port",!!Ut),xd("starboard",!!Ut),Dn.configure(Et,_c.lanes(Et),Xn,!!Ut),Cs=!0,bc(),ke("use").querySelector("span").textContent=gu(fi,Xn,Ut)}function bc(){let n=null,e=-1/0;for(let[t,i]of y3){if(!na(t,Ut)||i.lab&&Nt.z>-4.02)continue;let s=Math.hypot(i.x-Nt.x,i.z-Nt.z);if(s>1.52||!ti(Nt,i))continue;let r=i.fx-Nt.x,o=i.fz-Nt.z,a=(-Math.sin(En)*r-Math.cos(En)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(n=t,e=c)}fi!==n&&(fi=n,fi&&fi===Xn&&Wt==="play"&&gt.arrive(lu),ke("use").hidden=!fi,ke("hud").classList.toggle("in-reach",!!fi),ke("use").querySelector("span").textContent=gu(fi,Xn,Ut))}function _3(){let n=ke("marker");if(n.hidden=!Xn||Xn===fi,n.hidden)return;let e=wn[Xn],t=e.fx-Nt.x,i=e.fz-Nt.z,s=Math.hypot(t,i),r=t*Math.cos(En)-i*Math.sin(En),o=t*Math.sin(En)+i*Math.cos(En)>=0;wd.set(e.fx,Xn==="main"?1.28:1.83,e.fz).project(Dn.camera);let a=o?r>=0?2:-2:wd.x,c=o?0:wd.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=s.toFixed(1)+" m",f=n.lastElementChild;f.textContent!==u&&(f.textContent=u),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function Kr(n,e=!1){uu.reset(),ke("heading").textContent=n,Fn.replaceChildren(),Fn.classList.remove("journal"),pn.classList.remove("vista"),pn.classList.toggle("compact",!e),ke("radio").setAttribute("aria-hidden","true"),pn.open||pn.showModal(),gt.context(Ut,!0),pn.scrollTop=0,ke("heading").focus({preventScroll:!0})}function pi(){pn.open&&(pn.close(),gt.context(Ut,!1),Fn.replaceChildren(),ke("radio").setAttribute("aria-hidden","false"),Wt==="paused"&&(Wt="play",gt.mode("play")),jo.focus({preventScroll:!0}),ea=performance.now(),Cs=!0)}ke("close").onclick=pi;pn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||Et.scene!=="trace"||!Fn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),D1(e))});pn.addEventListener("cancel",n=>{n.preventDefault(),pi()});function Rd(){Is()&&(Kr("Deck map  /  "+en.size+" of 4 logs",!0),Hd(Fn,{player:Nt,yaw:En,target:Xn,near:fi,found:en,breach:Ut,jump:b3}))}function b3(n){if(!Object.hasOwn(wn,n)||!na(n,Ut))return;let e=wn[n];ti(e,e)&&(Nt.x=e.x,Nt.z=e.z,En=e.yaw,Qo=e.pitch,hu=0,Dn.resetVega(Nt,En),bc(),pi(),gt.cue("shutter"))}function Cd(n=!1){ht("h3",mu.title),ht("p",mu.body),di("Play the window recording",gt.memory),n&&gt.memory()}function I1({name:n,text:e,key:t}){let i=document.createElement("li");ht("b",n,i),ht("p",e,i);let s=di("Replay",()=>{Td=!0;try{Gt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{Td=!1}},i);return s.dataset.speaker=n,s.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function M3(){let n=ht("details","");n.id="transmissions";let e=ht("summary","Radio history",n);ht("span",String(sr.length),e);let t=ht("ol","",n);for(let i of sr)t.prepend(I1(i))}function P1(){if(!Is())return;Kr("Engineer\u2019s log"),Fn.classList.add("journal"),ht("small","CURRENT ORDER"),ht("h3",ke("goal").textContent),ht("p",ke("detail").textContent),M3();let n=ht("small","FLIGHT RECORDINGS    /    "+en.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Ps)){let i=ht(en.has(e)?"details":"div","");i.className="entry";let s=ht(en.has(e)?"summary":"span","",i);ht("b",wn[e].name,s),ht("span",en.has(e)?t.title:"Unrecovered",s),en.has(e)&&ht("p",t.body,i)}en.size===4&&Et.scene==="solved"&&Cd(),di("Open deck map",()=>{pi(),Rd()}).className="prime"}function Id(){if(Is()&&(Gt(lu),Xn)){let n=wn[Xn];En=Math.atan2(Nt.x-n.fx,Nt.z-n.fz),Qo=-.04,bc()}}function Pd(){if(!Is())return;Wt="paused",gt.stop(),Kr("Shift paused"),ht("h3","Engineer\u2019s field guide"),ht("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),ht("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=ht("div","");n.className="row",di("Resume",pi,n).className="prime";let e=di(Rs?"Sound on":"Sound off",C1,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Rs)),di($r?"Detail \xB7 Low":"Detail \xB7 High",t=>{$r=!$r,Dn.resize($r),t.currentTarget.textContent=$r?"Detail \xB7 Low":"Detail \xB7 High"},n),di(os?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{os=!os,t.currentTarget.textContent=os?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),di("Restart\u2026",L1,n),d1(Fn,gt),ht("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function L1(){Wt="paused",gt.stop(),Kr("Restart shift?"),ht("p","This clears the investigation and your flight logs.");let n=ht("div","");n.className="row",di("Keep playing",pi,n),di("Clear and return to title",()=>{Wt="title",gt.mode(Wt),pi(),sr.length=0,Et=_c.initial(),Ut=Sd="",xc=!1,en.clear(),ke("hud").hidden=!0,ke("title").hidden=!1,ke("enter").focus()},n)}function fu(){cu.describe(_c.lanes(Et),Md(Et)),y1(Fn,Et,D1,vc,cu.figure,{compact:A1.matches,reduced:os}),pn.classList.toggle("vista",Et.scene==="solved"),Cs=!0;let n=Fn.querySelector('[data-action="ARCHIVE"]');n&&!vc&&(n.disabled=!0,ht("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{vc=n===!0,pn.open&&Fn.querySelector(".mission-console")&&fu()}).catch(()=>{vc=!1});function D1(n){if(n==="EXPLORE"){pi(),en.size===4&&(Kr("Engineer\u2019s journal  /  Epilogue"),Cd(!0));return}if(n==="RESET")return L1();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!vc)return;let e=Et;if(Et=_c.step(e,n),e===Et)return;let t=n==="ARCHIVE"||n==="FILE"&&Et.scene==="contain"&&!xc;if(t||gt.transition(e,n,Et),t&&(Ut=n==="ARCHIVE"?"recorder":"rail"),yc(),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&Et.scene==="contain"){pi(),Ut?(Dn.resetVega(Nt,En),gt.cue("lockdown"),Gt(Ut==="rail"?"trade":"lock",!0,Ut==="rail"?"intercom":"blocked")):Gt(lu);return}fu();let i=Et.scene===e.scene;i||(pn.scrollTop=0),Et.scene==="proof"&&Et.feedback?(Fn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Gt(Et.pick==="BRIGHT"?"compare":"hint")):Et.scene==="trace"&&!i?Gt("trace"):Et.scene==="outcome"?Gt(n==="IGNORE"?"escaped":"halt",!0,"failed"):Et.scene==="solved"?Gt("end",!0,en.size===4?"home":"solved"):i||(n==="USE"?Gt("practice"):n==="QUEUE"?Gt("timing"):n==="EXTRA"?Gt("extra",!0):Gt("clear"))}function F1(){Ut="",yc(),pi(),gt.cue("unlock"),Gt(xc?"return":"override",!1,xc?"":"gate")}function E3(){Gt("rail",!0,"latch"),ht("h3","One more passenger"),ht("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),ht("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=ht("p","");n.setAttribute("role","status");let e=ht("div","");e.className="row",di("Offer credential",()=>{n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",gt.cue("deny"),Gt("key")},e),di("Use the local latch",()=>{xc=!0,F1()},e).dataset.action="REJECT"}function S1(){Jr?.stop(),Wt="play",gt.mode(Wt),ke("hud").hidden=!1,jo.focus({preventScroll:!0}),ea=performance.now(),Cs=!0}function w3(){pi(),uu.reset(),Gt("clear"),gt.stop();try{Jr??(Jr=o1(Dn.renderer,Dn.environment,gt,S1,()=>os)),ke("hud").hidden=!0,Wt="replay",Jr.start(),ea=performance.now()}catch(n){console.error("The simulator failed to start",n),S1(),Kr("Training offline"),ht("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function U1(){if(!Is())return;if(bc(),!fi)return Id();Dn.interact(fi,os),hu=performance.now()+950,Cs=!0,gt.cue("press");let n=fi,e=!Ut&&(n===Xn||n==="main"&&Et.scene==="solved")&&!Ps[n];if(Kr(wn[n].name,e),Ut&&n===Ut){if(n==="rail")return E3();n==="recorder"&&Gt("recorder",!0),E1(Fn,n,()=>{if(n==="rover")return F1();Ut="rover",yc(),pi(),Gt("power")},gt.cue)}else if(e)fu(),Et.scene==="proof"?Gt("deceive",!0,"hint"):Et.scene==="deck"&&Gt("bargain",!0);else if(Ps[n]){let t=!en.has(n);if(en.add(n),yc(),ht("h3",Ps[n].title),ht("p",Ps[n].body),ht("small","Engineer\u2019s journal  \xB7  "+en.size+" of 4 logs recovered"),n==="plane"){ht("h3","Flight simulator"),ht("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=di("Fly final approach",w3);i.className="prime",i.id="fly"}Et.scene==="solved"&&en.size===4?Cd(t):t&&(n==="fuel"&&gt.cue("buckle"),Gt(en.size===4?"complete":n==="rail"?"glass":"found"))}else ht("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),ht("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),Xn&&ht("small","Next stop  /  "+wn[Xn].name)}function N1(n){let e=Is(),{dx:t,dz:i}=uu.update(n,En),s=Nt.x,r=Nt.z;Zm(Nt,t,i);let o=n>0?Math.hypot(Nt.x-s,Nt.z-r)/n:0;e&&(bc(),o>.1&&(ke("keys").hidden=!0)),e&&Nt.z>5&&!Sd&&!Ut&&!gt.talking()&&(Sd="hangar",Gt("hangar")),gt.tick(n,o),pn.open&&cu.mounted&&Dn.inspect?cu.draw(Dn,Ko,n,os):(Dn.render(Ko,n,Nt,En,Qo,o,!ke("radio").classList.contains("enemy")&&gt.talking(),os),_3()),Cs=!1,R1=!Dn.settled()}function B1(n){let e=Math.max(0,Math.min(.08,(n-ea)/1e3));ea=n,Wt==="replay"&&!document.hidden&&(Ko+=e,Jr.frame(Ko,e)),Wt==="play"&&!document.hidden&&(Is()||Cs||R1||n<hu)&&(Ko+=e,N1(e)),requestAnimationFrame(B1)}function O1(){uu.reset(),pn.open&&pi(),Jr?.stop(),gt.stop(),Wt="title",ke("title").hidden=!1,ke("hud").hidden=!0,ke("enter").disabled=!0,ke("watch").disabled=!0,ke("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function H1(){if(!(Wt!=="title"&&Wt!=="film")){ii.pause(),ke("cinema").hidden=!0,Wt="loading",ke("title").hidden=!1,ke("status").textContent="Bringing the observatory online\u2026",ke("enter").disabled=ke("watch").disabled=!0,gt.mode("title"),gt.enable(Rs),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{Dn??(Dn=e1(jo,$r)),Nt.x=En=Qo=Ko=hu=0,Nt.z=3.35,yc(),Dn.resetVega(Nt,En),Wt="play",N1(0),ke("title").hidden=!0,ke("hud").hidden=!1,ke("keys").hidden=!1,ke("status").textContent="",ke("enter").disabled=ke("watch").disabled=!1,ea=performance.now(),jo.focus({preventScroll:!0}),gt.mode("play"),Gt("welcome")}catch(n){console.error("Station startup failed",n),O1()}}}function Ad(){Wt==="film"&&(ke("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function k1(){try{ii.play()?.catch(n=>{n.name==="AbortError"&&ii.paused||(ke("hold").textContent="Resume",Ad())})}catch{Ad()}}ke("watch").onclick=()=>{if(Wt==="title"){Wt="film",ke("title").hidden=!0,ke("cinema").hidden=!1,ke("cc").textContent="",ke("hold").focus(),gt.mode("film"),gt.enable(Rs);try{ii.currentTime=0}catch{}k1()}};ke("hold").onclick=()=>ii.paused?k1():ii.pause();ii.onplay=()=>{ke("hold").textContent="Pause"};ii.onpause=()=>{ke("hold").textContent="Resume"};ii.ontimeupdate=()=>{if(Wt!=="film")return;let n=ii.currentTime;ke("cc").textContent=w1.find(([e,t])=>n>=e&&n<t)?.[2]??""};ii.onerror=Ad;ii.onended=H1;ke("skip").onclick=ke("enter").onclick=H1;ke("guide").onclick=Id;ke("use").onclick=U1;ke("map").onclick=Rd;ke("journal").onclick=P1;ke("pause").onclick=Pd;jo.addEventListener("webglcontextlost",O1);window.addEventListener("resize",()=>{Dn?.resize($r),Jr?.resize(),Cs=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Wt==="film"?ii.pause():Is()&&Pd())});window.addEventListener("pagehide",n=>{n.persisted||(gt.stop(),Jr?.dispose(),Dn?.dispose())});requestAnimationFrame(B1);})();
/*! For license information please see game.js.LEGAL.txt */
