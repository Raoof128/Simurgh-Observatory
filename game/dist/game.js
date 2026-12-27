(()=>{var wi=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),cn={gate:wi("Gate overlook",-4,-4.22),rail:wi("Window rail",0,-6.1,0,.06),archive:wi("Receiver archive",4,-4.22),recorder:wi("Flight recorder",-5.75,-1,Math.PI/2),main:wi("Main console",0,1.45,0,-.09,1.5),orrery:wi("Orrery",5.75,-1,-Math.PI/2),fuel:wi("Fuel pumps",-6,5,Math.PI),plane:wi("Aircraft",0,5.4,Math.PI,.08),rover:wi("Service rover",4.6,4.85,Math.PI)};function yu(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function qr(i,e){return!e||cn[i].lab===(e==="rail")}var _u="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Ji={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},El={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var jp=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Qp=`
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
  </svg>`;function ps(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function em(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":Ji[i]?"Flight log":cn[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Mu(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let l=document.createElement("div");l.className="deck-chart";let c=document.createElement("div");c.className="chart-face",c.innerHTML=Qp;let u=c.querySelector("svg");o&&ps(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let h=document.createElement("div");h.className="chart-index",jp.forEach(([x,m,p],v)=>{let{name:b,fx:y,fz:S}=cn[x],T=document.createElement("button");T.type="button",T.dataset.jump=x,T.disabled=!qr(x,o);let D=T.disabled?"sealed":x===n?"target":x===s?"here":"";T.className=(m<0?"port ":"starboard ")+D,T.style.top=(p+9)/24*100+"%";let U=document.createElement("span");U.textContent=String(v+1).padStart(2,"0"),U.setAttribute("aria-hidden","true");let R=document.createElement("small");R.textContent=em(x,T.disabled,n,s,r),T.append(U,b,R),T.addEventListener("click",()=>a(x)),h.append(T);let E=ps(u,"g",{class:"chart-pin "+D}),_=m*Math.max(2,8.85-Math.abs(p-S));ps(E,"path",{class:"chart-leader",d:`M${y} ${S}H${_}L${m*8.85} ${p}H${m*10.4}`}),ps(E,"circle",{cx:y,cy:S,r:.65}),ps(E,"text",{x:y,y:S+.24,"text-anchor":"middle"}).textContent=v+1,T.disabled||(ps(E,"circle",{cx:y,cy:S,r:1.18,fill:"transparent",stroke:"none"}),E.addEventListener("click",()=>T.click()),T.onfocus=T.onpointerenter=()=>E.classList.add("lit"),T.onblur=T.onpointerleave=()=>E.classList.remove("lit"))}),ps(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(d,g),l.append(c,h,f),i.replaceChildren(l)}function bu(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+cn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Sl(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":cn[i].name:""}var $u=0,ch=1,Ku=2;var Co=1,ju=2,vi=3,Li=0,tn=1,$t=2,Bi=0,_s=1,Io=2,lh=3,hh=4,Qu=5,ss=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,od=202,ad=203,Ta=204,Aa=205,cd=206,ld=207,hd=208,ud=209,dd=210,fd=211,pd=212,md=213,gd=214,ec=0,tc=1,nc=2,Ms=3,ic=4,sc=5,rc=6,oc=7,ac=0,xd=1,vd=2,Oi=0,yd=1,_d=2,Md=3,bd=4,Ed=5,cc=6,Sd=7;var uh=300,Ls=301,Ds=302,lc=303,hc=304,Po=306,St=1e3,is=1001,Ra=1002,wn=1003,wd=1004;var Lo=1005;var _t=1006,uc=1007;var Lt=1008;var oi=1009,dh=1010,fh=1011,br=1012,dc=1013,as=1014,ai=1015,yi=1016,fc=1017,pc=1018,Er=1020,ph=35902,mh=35899,gh=1021,xh=1022,Yn=1023,ur=1026,Sr=1027,mc=1028,gc=1029,vh=1030,xc=1031;var vc=1033,Do=33776,Uo=33777,Fo=33778,No=33779,yc=35840,_c=35841,Mc=35842,bc=35843,Ec=36196,Sc=37492,wc=37496,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Ic=37812,Pc=37813,Lc=37814,Dc=37815,Uc=37816,Fc=37817,Nc=37818,Bc=37819,Oc=37820,kc=37821,Hc=36492,zc=36494,Vc=36495,Gc=36283,Wc=36284,Xc=36285,qc=36286;var ro=2300,Ca=2301,wa=2302,Kl=2400,jl=2401,Ql=2402;var Td=3200,Ad=3201;var Yc=0,Rd=1,ki="",vt="srgb",bs="srgb-linear",oo="linear",pt="srgb";var ys=7680;var eh=519,Cd=512,Id=513,Pd=514,yh=515,Ld=516,Dd=517,Ud=518,Fd=519,th=35044,Bo=35048;var _h="300 es",ii=2e3,ao=2001;var Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,to=Math.PI/180,dr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function tm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function nm(i,e,t){return i!==e?(t-i)/(e-i):0}function no(i,e,t){return(1-t)*i+t*e}function im(i,e,t,n){return no(i,e,1-Math.exp(-t*n))}function sm(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function am(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cm(i,e){return i+Math.random()*(e-i)}function lm(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function um(i){return i*to}function dm(i){return i*dr}function fm(i){return(i&i-1)===0&&i!==0}function pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot={DEG2RAD:to,RAD2DEG:dr,generateUUID:Us,clamp:nt,euclideanModulo:Mh,mapLinear:tm,inverseLerp:nm,lerp:no,damp:im,pingpong:sm,smoothstep:rm,smootherstep:om,randInt:am,randFloat:cm,randFloatSpread:lm,seededRandom:hm,degToRad:um,radToDeg:dm,isPowerOfTwo:fm,ceilPowerOfTwo:pm,floorPowerOfTwo:mm,setQuaternionFromProperEuler:gm,normalize:vn,denormalize:lr},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let S=Math.sqrt(b),T=Math.atan2(S,p*v);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}let y=a*v;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new V,Su=new Qt,je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],b=s[4],y=s[7],S=s[2],T=s[5],D=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*m+a*b+l*T,r[6]=o*p+a*y+l*D,r[1]=c*x+u*v+h*S,r[4]=c*m+u*b+h*T,r[7]=c*p+u*y+h*D,r[2]=f*x+d*v+g*S,r[5]=f*m+d*b+g*T,r[8]=f*p+d*y+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new je;function bh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){let i=co("canvas");return i.style.display="block",i}var wu={};function fr(i){i in wu||(wu[i]=!0,console.warn(i))}function Bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:e,whitePoint:n,transfer:oo,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var ct=xm();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=co("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vm=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ym=0,Rl=new V,yn=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=is,s=is,r=_t,o=Lt,a=Yn,l=oi,c=i.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Us(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case St:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case St:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=uh;yn.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,S=(p+1)/2,T=(u+f)/4,D=(h+x)/4,U=(g+m)/4;return b>y&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=D/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=U/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=D/r,s=U/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new yn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),sa.subVectors(this.max,Yr),Ks.subVectors(e.a,Yr),js.subVectors(e.b,Yr),Qs.subVectors(e.c,Yr),$i.subVectors(js,Ks),Ki.subVectors(Qs,js),ms.subVectors(Ks,Qs);let t=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-ms.z,ms.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,ms.z,0,-ms.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-ms.y,ms.x,0];return!Cl(t,Ks,js,Qs,sa)||(t=[1,0,0,0,1,0,0,0,1],!Cl(t,Ks,js,Qs,sa))?!1:(ra.crossVectors($i,Ki),t=[ra.x,ra.y,ra.z],Cl(t,Ks,js,Qs,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new V,new V,new V,new V,new V,new V,new V,new V],ei=new V,ia=new mi,Ks=new V,js=new V,Qs=new V,$i=new V,Ki=new V,ms=new V,Yr=new V,sa=new V,ra=new V,gs=new V;function Cl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var _m=new mi,Zr=new V,Il=new V,gi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_m.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Il)),this.expandByPoint(Zr.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new V,Pl=new V,oa=new V,ji=new V,Ll=new V,aa=new V,Dl=new V,Da=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pl.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(Pl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oa),a=ji.dot(this.direction),l=-ji.dot(oa),c=ji.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pl).addScaledVector(oa,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){Ll.subVectors(t,e),aa.subVectors(n,e),Dl.crossVectors(Ll,aa);let o=this.direction.dot(Dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,e);let l=a*this.direction.dot(aa.crossVectors(ji,aa));if(l<0)return null;let c=a*this.direction.dot(Ll.cross(ji));if(c<0||l+c>o)return null;let u=-a*ji.dot(Dl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mm,e,bm)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Qi.crossVectors(n,Un),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Qi.crossVectors(n,Un)),Qi.normalize(),ca.crossVectors(Un,Qi),s[0]=Qi.x,s[4]=ca.x,s[8]=Un.x,s[1]=Qi.y,s[5]=ca.y,s[9]=Un.y,s[2]=Qi.z,s[6]=ca.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],b=n[7],y=n[11],S=n[15],T=s[0],D=s[4],U=s[8],R=s[12],E=s[1],_=s[5],M=s[9],w=s[13],I=s[2],B=s[6],P=s[10],C=s[14],A=s[3],N=s[7],L=s[11],k=s[15];return r[0]=o*T+a*E+l*I+c*A,r[4]=o*D+a*_+l*B+c*N,r[8]=o*U+a*M+l*P+c*L,r[12]=o*R+a*w+l*C+c*k,r[1]=u*T+h*E+f*I+d*A,r[5]=u*D+h*_+f*B+d*N,r[9]=u*U+h*M+f*P+d*L,r[13]=u*R+h*w+f*C+d*k,r[2]=g*T+x*E+m*I+p*A,r[6]=g*D+x*_+m*B+p*N,r[10]=g*U+x*M+m*P+p*L,r[14]=g*R+x*w+m*C+p*k,r[3]=v*T+b*E+y*I+S*A,r[7]=v*D+b*_+y*B+S*N,r[11]=v*U+b*M+y*P+S*L,r[15]=v*R+b*w+y*C+S*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,b=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,y=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,S=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,T=t*v+n*b+s*y+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return e[0]=v*D,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*D,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*D,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*D,e[4]=b*D,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*D,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*D,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*D,e[8]=y*D,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*D,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*D,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*D,e[12]=S*D,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*m+t*h*m)*D,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*D,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=l*c,b=l*u,y=l*h,S=n.x,T=n.y,D=n.z;return s[0]=(1-(x+p))*S,s[1]=(d+y)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+b)*D,s[9]=(m-v)*D,s[10]=(1-(f+x))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/r,u=1/o,h=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ao)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ii)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ao)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new V,ti=new Ke,Mm=new V(0,0,0),bm=new V(1,1,1),Qi=new V,ca=new V,Un=new V,Ru=new Ke,Cu=new Qt,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,Iu=new V,tr=new Qt,Ri=new Ke,la=new V,Jr=new V,Sm=new V,wm=new Qt,Pu=new V(1,0,0),Lu=new V(0,1,0),Du=new V(0,0,1),Uu={type:"added"},Tm={type:"removed"},nr={type:"childadded",child:null},Ul={type:"childremoved",child:null},Zt=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new An,n=new Qt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Iu.copy(e).applyQuaternion(this.quaternion),this.position.add(Iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Jr,la,this.up):Ri.lookAt(la,Jr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ri),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uu),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uu),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new V(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new V,Ci=new V,Fl=new V,Ii=new V,ir=new V,sr=new V,Fu=new V,Nl=new V,Bl=new V,Ol=new V,kl=new ut,Hl=new ut,zl=new ut,ns=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Ci.subVectors(n,t),Fl.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Ci),l=ni.dot(Fl),c=Ci.dot(Ci),u=Ci.dot(Fl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return kl.setScalar(0),Hl.setScalar(0),zl.setScalar(0),kl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,n),zl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Ci.subVectors(e,t),ni.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ni.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Nl.subVectors(e,n);let l=ir.dot(Nl),c=sr.dot(Nl);if(l<=0&&c<=0)return t.copy(n);Bl.subVectors(e,s);let u=ir.dot(Bl),h=sr.dot(Bl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ir,o);Ol.subVectors(e,r);let d=ir.dot(Ol),g=sr.dot(Ol);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(sr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Fu.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Fu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Mh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vl(o,r,e+1/3),this.g=Vl(o,r,e),this.b=Vl(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return ct.workingToColorSpace(hn.copy(this),e),Math.round(nt(hn.r*255,0,255))*65536+Math.round(nt(hn.g*255,0,255))*256+Math.round(nt(hn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=vt){ct.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(ha);let n=no(es.h,ha.h,t),s=no(es.s,ha.s,t),r=no(es.l,ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ue;Ue.NAMES=Od;var Am=0,Ui=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=_s,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Aa,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lt=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new V,ua=new ce,Rm=0,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=lr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==th&&(e.usage=this.usage),e}};var uo=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fo=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ee=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cm=0,Xn=new Ke,Gl=new Zt,rr=new V,Fn=new mi,$r=new mi,Yt=new V,Ze=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bh(e)?fo:uo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Fn.min,$r.min),Fn.expandByPoint(Yt),Yt.addVectors(Fn.max,$r.max),Fn.expandByPoint(Yt)):(Fn.expandByPoint($r.min),Fn.expandByPoint($r.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yt.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(e,c),Yt.add(rr)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new V,l[U]=new V;let c=new V,u=new V,h=new V,f=new ce,d=new ce,g=new ce,x=new V,m=new V;function p(U,R,E){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let _=1/(d.x*g.y-g.x*d.y);isFinite(_)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(_),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(_),a[U].add(x),a[R].add(x),a[E].add(x),l[U].add(m),l[R].add(m),l[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let U=0,R=v.length;U<R;++U){let E=v[U],_=E.start,M=E.count;for(let w=_,I=_+M;w<I;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let b=new V,y=new V,S=new V,T=new V;function D(U){S.fromBufferAttribute(s,U),T.copy(S);let R=a[U];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),y.crossVectors(T,R);let _=y.dot(l[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,_)}for(let U=0,R=v.length;U<R;++U){let E=v[U],_=E.start,M=E.count;for(let w=_,I=_+M;w<I;w+=3)D(e.getX(w+0)),D(e.getX(w+1)),D(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new it(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new Ke,xs=new Da,da=new gi,Bu=new V,fa=new V,pa=new V,ma=new V,Wl=new V,ga=new V,Ou=new V,xa=new V,Te=class extends Zt{constructor(e=new Ze,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Wl.fromBufferAttribute(h,e),o?ga.addScaledVector(Wl,u):ga.addScaledVector(Wl.sub(t),u))}t.add(ga)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(da.containsPoint(xs.origin)===!1&&(xs.intersectSphere(da,Bu)===null||xs.origin.distanceToSquared(Bu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let T=a.getX(y),D=a.getX(y+1),U=a.getX(y+2);s=va(this,p,e,n,c,u,h,T,D,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=va(this,o,e,n,c,u,h,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let T=y,D=y+1,U=y+2;s=va(this,p,e,n,c,u,h,T,D,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,b=m+1,y=m+2;s=va(this,o,e,n,c,u,h,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Im(i,e,t,n,s,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;xa.copy(a),xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function va(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,fa),i.getVertexPosition(l,pa),i.getVertexPosition(c,ma);let u=Im(i,e,t,n,fa,pa,ma,Ou);if(u){let h=new V;ns.getBarycoord(Ou,fa,pa,ma,h),s&&(u.uv=ns.getInterpolatedAttribute(s,a,l,c,h,new ce)),r&&(u.uv1=ns.getInterpolatedAttribute(r,a,l,c,h,new ce)),o&&(u.normal=ns.getInterpolatedAttribute(o,a,l,c,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ns.getNormal(fa,pa,ma,f.normal),u.face=f,u.barycoord=h}return u}var $e=class i extends Ze{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(h,2));function g(x,m,p,v,b,y,S,T,D,U,R){let E=y/D,_=S/U,M=y/2,w=S/2,I=T/2,B=D+1,P=U+1,C=0,A=0,N=new V;for(let L=0;L<P;L++){let k=L*_-w;for(let G=0;G<B;G++){let W=G*E-M;N[x]=W*v,N[m]=k*b,N[p]=I,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[p]=T>0?1:-1,u.push(N.x,N.y,N.z),h.push(G/D),h.push(1-L/U),C+=1}}for(let L=0;L<U;L++)for(let k=0;k<D;k++){let G=f+k+B*L,W=f+k+B*(L+1),X=f+(k+1)+B*(L+1),Z=f+(k+1)+B*L;l.push(G,W,Z),l.push(W,X,Z),A+=6}a.addGroup(d,A,R),d+=A,f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Zc={clone:Fs,merge:un},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},po=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new V,ku=new ce,Hu=new ce,kt=class extends po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Hu),t.subVectors(Hu,ku)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,ar=1,Ua=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new kt(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new kt(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new kt(or,ar,e,t);a.layers=this.layers,this.add(a);let l=new kt(or,ar,e,t);l.layers=this.layers,this.add(l);let c=new kt(or,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mo=class extends yn{constructor(e=[],t=Ls,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Bi});r.uniforms.tEquirect.value=t;let o=new Te(s,r),a=t.minFilter;return t.minFilter===Lt&&(t.minFilter=_t),new Ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},st=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vt=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=wn,u=wn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Ke,zu=new Ke,ya=[],Vu=new mi,Fm=new Ke,Kr=new Te,jr=new gi,Ni=class extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Vu.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),jr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),zu.multiplyMatrices(n,cr),Kr.matrixWorld=zu,Kr.raycast(e,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=r,l.object=this,t.push(l)}ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vt(new Float32Array(s*this.count),s,this.count,mc,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new V,Nm=new V,Bm=new je,qn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xl.subVectors(n,t).cross(Nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bm.getNormalMatrix(e),s=this.coplanarPoint(Xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new gi,Om=new ce(.5,.5),_a=new V,xr=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],b=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,p-g,S-v).normalize(),s[1].setComponents(c+o,d+u,p+g,S+v).normalize(),s[2].setComponents(c+a,d+h,p+x,S+b).normalize(),s[3].setComponents(c-a,d-h,p-x,S-b).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,S-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,S-y).normalize(),t===ii)s[5].setComponents(c+l,d+f,p+m,S+y).normalize();else if(t===ao)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=Om.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_a.x=s.normal.x>0?e.max.x:e.min.x,_a.y=s.normal.y>0?e.max.y:e.min.y,_a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var en=class extends yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},go=class extends yn{constructor(e,t,n=as,s,r,o,a=wn,l=wn,c,u=ur,h=1){if(u!==ur&&u!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xo=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vo=class i extends Ze{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,x=s+1,m=new V,p=new V;for(let v=0;v<=g;v++){let b=0,y=0,S=0,T=0;if(v<=n){let R=v/n,E=R*Math.PI/2;y=-u-e*Math.cos(E),S=e*Math.sin(E),T=-e*Math.cos(E),b=R*h}else if(v<=n+r){let R=(v-n)/r;y=-u+R*t,S=e,T=0,b=h+R*f}else{let R=(v-n-r)/n,E=R*Math.PI/2;y=u+e*Math.sin(E),S=e*Math.cos(E),T=e*Math.sin(E),b=h+f+R*h}let D=Math.max(0,Math.min(1,b/d)),U=0;v===0?U=.5/s:v===g&&(U=-.5/s);for(let R=0;R<=s;R++){let E=R/s,_=E*Math.PI*2,M=Math.sin(_),w=Math.cos(_);p.x=-S*w,p.y=y,p.z=S*M,a.push(p.x,p.y,p.z),m.set(-S*w,T,S*M),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+U,D)}if(v>0){let R=(v-1)*x;for(let E=0;E<s;E++){let _=R+E,M=R+E+1,w=v*x+E,I=v*x+E+1;o.push(_,M,w),o.push(M,I,w)}}}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Es=class i extends Ze{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,u=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dt=class i extends Ze{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function v(){let y=new V,S=new V,T=0,D=(t-e)/n;for(let U=0;U<=r;U++){let R=[],E=U/r,_=E*(t-e)+e;for(let M=0;M<=s;M++){let w=M/s,I=w*l+a,B=Math.sin(I),P=Math.cos(I);S.x=_*B,S.y=-E*n+m,S.z=_*P,h.push(S.x,S.y,S.z),y.set(B,D,P).normalize(),f.push(y.x,y.y,y.z),d.push(w,1-E),R.push(g++)}x.push(R)}for(let U=0;U<s;U++)for(let R=0;R<r;R++){let E=x[R][U],_=x[R+1][U],M=x[R+1][U+1],w=x[R][U+1];(e>0||R!==0)&&(u.push(E,_,w),T+=3),(t>0||R!==r-1)&&(u.push(_,M,w),T+=3)}c.addGroup(p,T,0),p+=T}function b(y){let S=g,T=new ce,D=new V,U=0,R=y===!0?e:t,E=y===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;let _=g;for(let M=0;M<=s;M++){let I=M/s*l+a,B=Math.cos(I),P=Math.sin(I);D.x=R*P,D.y=m*E,D.z=R*B,h.push(D.x,D.y,D.z),f.push(0,E,0),T.x=B*.5+.5,T.y=P*.5*E+.5,d.push(T.x,T.y),g++}for(let M=0;M<s;M++){let w=S+M,I=_+M;y===!0?u.push(I,I+1,w):u.push(I+1,I,w),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Na=class i extends Ze{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new V,y=new V,S=new V;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],y),d(t[T+2],S),l(b,y,S,v)}function l(v,b,y,S){let T=S+1,D=[];for(let U=0;U<=T;U++){D[U]=[];let R=v.clone().lerp(y,U/T),E=b.clone().lerp(y,U/T),_=T-U;for(let M=0;M<=_;M++)M===0&&U===T?D[U][M]=R:D[U][M]=R.clone().lerp(E,M/_)}for(let U=0;U<T;U++)for(let R=0;R<2*(T-U)-1;R++){let E=Math.floor(R/2);R%2===0?(f(D[U][E+1]),f(D[U+1][E]),f(D[U][E])):(f(D[U][E+1]),f(D[U+1][E+1]),f(D[U+1][E]))}}function c(v){let b=new V;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let v=new V;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(y,1-S)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],S=o[v+4],T=Math.max(b,y,S),D=Math.min(b,y,S);T>.9&&D<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let v=new V,b=new V,y=new V,S=new V,T=new ce,D=new ce,U=new ce;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),T.set(o[E+0],o[E+1]),D.set(o[E+2],o[E+3]),U.set(o[E+4],o[E+5]),S.copy(v).add(b).add(y).divideScalar(3);let _=m(S);x(T,E+0,v,_),x(D,E+2,b,_),x(U,E+4,y,_)}}function x(v,b,y,S){S<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Ke;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vr=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yr=class extends vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ma=new V,ql=new Sh,Yl=new Sh,Zl=new Sh,Rn=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),c=Ma);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ql.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),Yl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),Zl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Yl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Zl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(ql.calc(l),Yl.calc(l),Zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function km(i,e){let t=1-i;return t*t*e}function Hm(i,e){return 2*(1-i)*i*e}function zm(i,e){return i*i*e}function io(i,e,t,n){return km(i,e)+Hm(i,t)+zm(i,n)}function Vm(i,e){let t=1-i;return t*t*t*e}function Gm(i,e){let t=1-i;return 3*t*t*i*e}function Wm(i,e){return 3*(1-i)*i*i*e}function Xm(i,e){return i*i*i*e}function so(i,e,t,n,s){return Vm(i,e)+Gm(i,t)+Wm(i,n)+Xm(i,s)}var yo=class extends Nn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends Nn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(so(e,s.x,r.x,o.x,a.x),so(e,s.y,r.y,o.y,a.y),so(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Nn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Nn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Nn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Nn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(io(e,s.x,r.x,o.x),io(e,s.y,r.y,o.y),io(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,l.x,c.x,u.x,h.x),Gu(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:yr,CatmullRomCurve3:Rn,CubicBezierCurve:yo,CubicBezierCurve3:Ba,EllipseCurve:vr,LineCurve:_o,LineCurve3:Oa,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:bo,SplineCurve:Ss}),Ha=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ka[s.type]().fromJSON(s))}return this}},si=class extends Ha{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _o(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Mo(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new yo(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ss(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new vr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},It=class extends si{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new si().fromJSON(s))}return this}};function qm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Km(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Eo(r,o,t,a,l,c,0),o}function kd(i,e,t,n,s){let r;if(s===c0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Wu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Wu(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(wo(r),r=r.next),r}function ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||Ft(t.prev,t,t.next)===0)){if(wo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&n0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zm(i,n,s,r):Ym(i)){e.push(l.i,i.i,c.i),wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Jm(ws(i),e),Eo(i,e,t,n,s,r,2)):o===2&&$m(i,e,t,n,s,r):Eo(ws(i),e,t,n,s,r,1);break}}}function Ym(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&eo(s,a,r,l,o,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),p=nh(d,g,e,t,n),v=nh(x,m,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&eo(a,u,l,h,c,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&eo(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&eo(a,u,l,h,c,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&eo(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!_r(n,s)&&zd(n,t,t.next,s)&&So(n,s)&&So(s,n)&&(e.push(n.i,t.i,s.i),wo(t),wo(t.next),t=i=s),t=t.next}while(t!==i);return ws(t)}function $m(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r0(o,a)){let l=Vd(o,a);o=ws(o,o.next),l=ws(l,l.next),Eo(o,e,t,n,s,r,0),Eo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Km(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=kd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s0(c))}s.sort(jm);for(let r=0;r<s.length;r++)t=Qm(s[r],t);return t}function jm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qm(i,e){let t=e0(i,e);if(!t)return e;let n=Vd(t,i);return ws(n,n.next),ws(t,t.next)}function e0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(_r(i,t))return t;do{if(_r(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);So(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&t0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function t0(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function n0(i,e,t,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i0(s)}function i0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function s0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function eo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hd(i,e,t,n,s,r,o,a)}function r0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!o0(i,e)&&(So(i,e)&&So(e,i)&&a0(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||_r(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _r(i,e){return i.x===e.x&&i.y===e.y}function zd(i,e,t,n){let s=Ea(Ft(i,e,t)),r=Ea(Ft(i,e,n)),o=Ea(Ft(t,n,i)),a=Ea(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&ba(i,t,e)||r===0&&ba(i,n,e)||o===0&&ba(t,i,n)||a===0&&ba(t,e,n))}function ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function o0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function So(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function a0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Vd(i,e){let t=ih(i.i,i.x,i.y),n=ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wu(i,e,t,n){let s=ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var sh=class{static triangulate(e,t,n=2){return qm(e,t,n)}},pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xu(e),qu(n,e);let o=e.length;t.forEach(Xu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,qu(n,t[l]);let a=sh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jt=class i extends Ze{constructor(e=new It([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:l0,b,y=!1,S,T,D,U;p&&(b=p.getSpacedPoints(u),y=!0,f=!1,S=p.computeFrenetFrames(u,!1),T=new V,D=new V,U=new V),f||(m=0,d=0,g=0,x=0);let R=a.extractPoints(c),E=R.shape,_=R.holes;if(!pi.isClockWise(E)){E=E.reverse();for(let le=0,re=_.length;le<re;le++){let ae=_[le];pi.isClockWise(ae)&&(_[le]=ae.reverse())}}function w(le){let ae=10000000000000001e-36,oe=le[0];for(let ve=1;ve<=le.length;ve++){let de=ve%le.length,fe=le[de],ze=fe.x-oe.x,ke=fe.y-oe.y,H=ze*ze+ke*ke,F=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(oe.x),Math.abs(oe.y)),$=ae*F*F;if(H<=$){le.splice(de,1),ve--;continue}oe=fe}}w(E),_.forEach(w);let I=_.length,B=E;for(let le=0;le<I;le++){let re=_[le];E=E.concat(re)}function P(le,re,ae){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,ae)}let C=E.length;function A(le,re,ae){let oe,ve,de,fe=le.x-re.x,ze=le.y-re.y,ke=ae.x-le.x,H=ae.y-le.y,F=fe*fe+ze*ze,$=fe*H-ze*ke;if(Math.abs($)>Number.EPSILON){let ne=Math.sqrt(F),pe=Math.sqrt(ke*ke+H*H),se=re.x-ze/ne,Le=re.y+fe/ne,me=ae.x-H/pe,Fe=ae.y+ke/pe,Ne=((me-se)*H-(Fe-Le)*ke)/(fe*H-ze*ke);oe=se+fe*Ne-le.x,ve=Le+ze*Ne-le.y;let ge=oe*oe+ve*ve;if(ge<=2)return new ce(oe,ve);de=Math.sqrt(ge/2)}else{let ne=!1;fe>Number.EPSILON?ke>Number.EPSILON&&(ne=!0):fe<-Number.EPSILON?ke<-Number.EPSILON&&(ne=!0):Math.sign(ze)===Math.sign(H)&&(ne=!0),ne?(oe=-ze,ve=fe,de=Math.sqrt(F)):(oe=fe,ve=ze,de=Math.sqrt(F/2))}return new ce(oe/de,ve/de)}let N=[];for(let le=0,re=B.length,ae=re-1,oe=le+1;le<re;le++,ae++,oe++)ae===re&&(ae=0),oe===re&&(oe=0),N[le]=A(B[le],B[ae],B[oe]);let L=[],k,G=N.concat();for(let le=0,re=I;le<re;le++){let ae=_[le];k=[];for(let oe=0,ve=ae.length,de=ve-1,fe=oe+1;oe<ve;oe++,de++,fe++)de===ve&&(de=0),fe===ve&&(fe=0),k[oe]=A(ae[oe],ae[de],ae[fe]);L.push(k),G=G.concat(k)}let W;if(m===0)W=pi.triangulateShape(B,_);else{let le=[],re=[];for(let ae=0;ae<m;ae++){let oe=ae/m,ve=d*Math.cos(oe*Math.PI/2),de=g*Math.sin(oe*Math.PI/2)+x;for(let fe=0,ze=B.length;fe<ze;fe++){let ke=P(B[fe],N[fe],de);ie(ke.x,ke.y,-ve),oe===0&&le.push(ke)}for(let fe=0,ze=I;fe<ze;fe++){let ke=_[fe];k=L[fe];let H=[];for(let F=0,$=ke.length;F<$;F++){let ne=P(ke[F],k[F],de);ie(ne.x,ne.y,-ve),oe===0&&H.push(ne)}oe===0&&re.push(H)}}W=pi.triangulateShape(le,re)}let X=W.length,Z=g+x;for(let le=0;le<C;le++){let re=f?P(E[le],G[le],Z):E[le];y?(D.copy(S.normals[0]).multiplyScalar(re.x),T.copy(S.binormals[0]).multiplyScalar(re.y),U.copy(b[0]).add(D).add(T),ie(U.x,U.y,U.z)):ie(re.x,re.y,0)}for(let le=1;le<=u;le++)for(let re=0;re<C;re++){let ae=f?P(E[re],G[re],Z):E[re];y?(D.copy(S.normals[le]).multiplyScalar(ae.x),T.copy(S.binormals[le]).multiplyScalar(ae.y),U.copy(b[le]).add(D).add(T),ie(U.x,U.y,U.z)):ie(ae.x,ae.y,h/u*le)}for(let le=m-1;le>=0;le--){let re=le/m,ae=d*Math.cos(re*Math.PI/2),oe=g*Math.sin(re*Math.PI/2)+x;for(let ve=0,de=B.length;ve<de;ve++){let fe=P(B[ve],N[ve],oe);ie(fe.x,fe.y,h+ae)}for(let ve=0,de=_.length;ve<de;ve++){let fe=_[ve];k=L[ve];for(let ze=0,ke=fe.length;ze<ke;ze++){let H=P(fe[ze],k[ze],oe);y?ie(H.x,H.y+b[u-1].y,b[u-1].x+ae):ie(H.x,H.y,h+ae)}}}q(),Y();function q(){let le=s.length/3;if(f){let re=0,ae=C*re;for(let oe=0;oe<X;oe++){let ve=W[oe];he(ve[2]+ae,ve[1]+ae,ve[0]+ae)}re=u+m*2,ae=C*re;for(let oe=0;oe<X;oe++){let ve=W[oe];he(ve[0]+ae,ve[1]+ae,ve[2]+ae)}}else{for(let re=0;re<X;re++){let ae=W[re];he(ae[2],ae[1],ae[0])}for(let re=0;re<X;re++){let ae=W[re];he(ae[0]+C*u,ae[1]+C*u,ae[2]+C*u)}}n.addGroup(le,s.length/3-le,0)}function Y(){let le=s.length/3,re=0;Q(B,re),re+=B.length;for(let ae=0,oe=_.length;ae<oe;ae++){let ve=_[ae];Q(ve,re),re+=ve.length}n.addGroup(le,s.length/3-le,1)}function Q(le,re){let ae=le.length;for(;--ae>=0;){let oe=ae,ve=ae-1;ve<0&&(ve=le.length-1);for(let de=0,fe=u+m*2;de<fe;de++){let ze=C*de,ke=C*(de+1),H=re+oe+ze,F=re+ve+ze,$=re+ve+ke,ne=re+oe+ke;Me(H,F,$,ne)}}}function ie(le,re,ae){l.push(le),l.push(re),l.push(ae)}function he(le,re,ae){He(le),He(re),He(ae);let oe=s.length/3,ve=v.generateTopUV(n,s,oe-3,oe-2,oe-1);z(ve[0]),z(ve[1]),z(ve[2])}function Me(le,re,ae,oe){He(le),He(re),He(oe),He(re),He(ae),He(oe);let ve=s.length/3,de=v.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);z(de[0]),z(de[1]),z(de[3]),z(de[1]),z(de[2]),z(de[3])}function He(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function z(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ka[s.type]().fromJSON(s)),new i(n,e.options)}},l0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-h),new ce(f,1-g),new ce(x,1-p)]:[new ce(a,1-l),new ce(u,1-h),new ce(d,1-g),new ce(m,1-p)]}};function h0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ri=class i extends Ze{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new V,f=new ce,d=new V,g=new V,x=new V,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let b=n+v*u*s,y=Math.sin(b),S=Math.cos(b);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*y,h.y=e[T].y,h.z=e[T].x*S,o.push(h.x,h.y,h.z),f.x=v/t,f.y=T/(e.length-1),a.push(f.x,f.y);let D=l[3*T+0]*y,U=l[3*T+1],R=l[3*T+0]*S;c.push(D,U,R)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,S=y,T=y+e.length,D=y+e.length+1,U=y+1;r.push(S,T,U),r.push(D,U,T)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},To=class i extends Na{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mt=class i extends Ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let b=0;b<c;b++){let y=b*h-r;g.push(y,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let b=v+c*p,y=v+c*(p+1),S=v+1+c*(p+1),T=v+1+c*p;d.push(b,y,T),d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ts=class i extends Ze{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new V,g=new ce;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,b=v,y=v+n+1,S=v+n+2,T=v+1;a.push(b,y,T),a.push(y,S,T)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},As=class i extends Ze{constructor(e=new It([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;pi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];pi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=pi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],b=v[0]+h,y=v[1]+h,S=v[2]+h;n.push(b,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return u0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function u0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ht=class i extends Ze{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,f=new V,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let T=S/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-b),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let b=u[p][v+1],y=u[p][v],S=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&d.push(b,y,T),(p!==n-1||l<Math.PI)&&d.push(y,S,T)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pt=class i extends Ze{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new V,h=new V,f=new V;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Bn=class i extends Ze{constructor(e=new bo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new ce,u=new V,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),v(),p()}function m(b){u=e.getPointAt(b/t,u);let y=o.normals[b],S=o.binormals[b];for(let T=0;T<=s;T++){let D=T/s*Math.PI*2,U=Math.sin(D),R=-Math.cos(D);l.x=R*y.x+U*S.x,l.y=R*y.y+U*S.y,l.z=R*y.z+U*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let S=(s+1)*(b-1)+(y-1),T=(s+1)*b+(y-1),D=(s+1)*b+y,U=(s+1)*(b-1)+y;g.push(S,T,U),g.push(T,D,U)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)c.x=b/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ge=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ao=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},za=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jl:r=e,a=2*t-n;break;case Ql:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jl:o=e,l=2*n-t;break;case Ql:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+v*o[c+S]+b*o[l+S]+y*o[h+S];return r}},Wa=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Xa=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case Ca:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&d0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ca;var rs=class extends On{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ro;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";var Ya=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends Rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends On{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ro;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="vector";var $a=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gd=new $a,Ka=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Cs=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jl=new Ke,Yu=new V,Zu=new V,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yu),Zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zu),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ju=new Ke,Qr=new V,$l=new V,rh=class extends ja{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qr),$l.copy(n.position),$l.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($l),n.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ju,n.coordinateSystem,n.reversedDepth)}},xi=class extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Is=class extends po{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends ja{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qa=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wh="\\[\\]\\.:\\/",f0=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",p0="[^"+wh.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",Th),g0=/(WCOD+)?/.source.replace("WCOD",p0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),y0=new RegExp("^"+m0+g0+x0+v0+"$"),_0=["material","materials","bones","map"],ah=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ah;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);function Ah(i,e,t,n){let s=M0(n);switch(t){case gh:return i*e;case mc:return i*e/s.components*s.byteLength;case gc:return i*e/s.components*s.byteLength;case vh:return i*e*2/s.components*s.byteLength;case xc:return i*e*2/s.components*s.byteLength;case xh:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case vc:return i*e*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:case bc:return Math.max(i,16)*Math.max(e,8)/4;case yc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case Ec:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hc:case zc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M0(i){switch(i){case oi:case dh:return{byteLength:1,components:1};case br:case fh:case yi:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case as:case dc:case ai:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function R0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Ag=`struct PhysicalMaterial {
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,v1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,N1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,$1=`#define PHONG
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
}`,K1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,Q1=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,tx=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:C0,alphahash_pars_fragment:I0,alphamap_fragment:P0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:U0,aomap_fragment:F0,aomap_pars_fragment:N0,batching_pars_vertex:B0,batching_vertex:O0,begin_vertex:k0,beginnormal_vertex:H0,bsdfs:z0,iridescence_fragment:V0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:$0,color_vertex:K0,common:j0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:_g,lights_toon_fragment:bg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Ig,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ug,map_fragment:Fg,map_pars_fragment:Ng,map_particle_fragment:Bg,map_particle_pars_fragment:Og,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:zg,morphcolor_vertex:Vg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e1,iridescence_pars_fragment:t1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:s1,project_vertex:r1,dithering_fragment:o1,dithering_pars_fragment:a1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:l1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:d1,shadowmask_pars_fragment:f1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:v1,specularmap_pars_fragment:y1,tonemapping_fragment:_1,tonemapping_pars_fragment:M1,transmission_fragment:b1,transmission_pars_fragment:E1,uv_pars_fragment:S1,uv_pars_vertex:w1,uv_vertex:T1,worldpos_vertex:A1,background_vert:R1,background_frag:C1,backgroundCube_vert:I1,backgroundCube_frag:P1,cube_vert:L1,cube_frag:D1,depth_vert:U1,depth_frag:F1,distanceRGBA_vert:N1,distanceRGBA_frag:B1,equirect_vert:O1,equirect_frag:k1,linedashed_vert:H1,linedashed_frag:z1,meshbasic_vert:V1,meshbasic_frag:G1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:$1,meshphong_frag:K1,meshphysical_vert:j1,meshphysical_frag:Q1,meshtoon_vert:ex,meshtoon_frag:tx,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ox,sprite_frag:ax},Se={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},_i={basic:{uniforms:un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:un([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:un([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:un([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:un([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:un([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:un([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:un([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:un([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:un([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:un([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:un([Se.lights,Se.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};_i.physical={uniforms:un([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Jc={r:0,b:0,g:0},Ns=new An,cx=new Ke;function lx(i,e,t,n,s,r,o){let a=new Ue(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1,S=g(b);S===null?p(a,l):S&&S.isColor&&(p(S,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===Po)?(u===void 0&&(u=new Te(new $e(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Fs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ns.copy(y.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ns)),u.material.toneMapped=ct.getTransfer(S.colorSpace)!==pt,(h!==S||f!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Te(new Mt(2,2),new At({name:"BackgroundMaterial",uniforms:Fs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ct.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Jc,Eh(i)),n.buffers.color.setClear(Jc.r,Jc.g,Jc.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m,dispose:v}}function hx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,_,M,w,I){let B=!1,P=h(w,M,_);r!==P&&(r=P,c(r.object)),B=d(E,w,M,I),B&&g(E,w,M,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(E,_,M,w),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,_,M){let w=M.wireframe===!0,I=n[E.id];I===void 0&&(I={},n[E.id]=I);let B=I[_.id];B===void 0&&(B={},I[_.id]=B);let P=B[w];return P===void 0&&(P=f(l()),B[w]=P),P}function f(E){let _=[],M=[],w=[];for(let I=0;I<t;I++)_[I]=0,M[I]=0,w[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:M,attributeDivisors:w,object:E,attributes:{},index:null}}function d(E,_,M,w){let I=r.attributes,B=_.attributes,P=0,C=M.getAttributes();for(let A in C)if(C[A].location>=0){let L=I[A],k=B[A];if(k===void 0&&(A==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),A==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),L===void 0||L.attribute!==k||k&&L.data!==k.data)return!0;P++}return r.attributesNum!==P||r.index!==w}function g(E,_,M,w){let I={},B=_.attributes,P=0,C=M.getAttributes();for(let A in C)if(C[A].location>=0){let L=B[A];L===void 0&&(A==="instanceMatrix"&&E.instanceMatrix&&(L=E.instanceMatrix),A==="instanceColor"&&E.instanceColor&&(L=E.instanceColor));let k={};k.attribute=L,L&&L.data&&(k.data=L.data),I[A]=k,P++}r.attributes=I,r.attributesNum=P,r.index=w}function x(){let E=r.newAttributes;for(let _=0,M=E.length;_<M;_++)E[_]=0}function m(E){p(E,0)}function p(E,_){let M=r.newAttributes,w=r.enabledAttributes,I=r.attributeDivisors;M[E]=1,w[E]===0&&(i.enableVertexAttribArray(E),w[E]=1),I[E]!==_&&(i.vertexAttribDivisor(E,_),I[E]=_)}function v(){let E=r.newAttributes,_=r.enabledAttributes;for(let M=0,w=_.length;M<w;M++)_[M]!==E[M]&&(i.disableVertexAttribArray(M),_[M]=0)}function b(E,_,M,w,I,B,P){P===!0?i.vertexAttribIPointer(E,_,M,I,B):i.vertexAttribPointer(E,_,M,w,I,B)}function y(E,_,M,w){x();let I=w.attributes,B=M.getAttributes(),P=_.defaultAttributeValues;for(let C in B){let A=B[C];if(A.location>=0){let N=I[C];if(N===void 0&&(C==="instanceMatrix"&&E.instanceMatrix&&(N=E.instanceMatrix),C==="instanceColor"&&E.instanceColor&&(N=E.instanceColor)),N!==void 0){let L=N.normalized,k=N.itemSize,G=e.get(N);if(G===void 0)continue;let W=G.buffer,X=G.type,Z=G.bytesPerElement,q=X===i.INT||X===i.UNSIGNED_INT||N.gpuType===dc;if(N.isInterleavedBufferAttribute){let Y=N.data,Q=Y.stride,ie=N.offset;if(Y.isInstancedInterleavedBuffer){for(let he=0;he<A.locationSize;he++)p(A.location+he,Y.meshPerAttribute);E.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let he=0;he<A.locationSize;he++)m(A.location+he);i.bindBuffer(i.ARRAY_BUFFER,W);for(let he=0;he<A.locationSize;he++)b(A.location+he,k/A.locationSize,X,L,Q*Z,(ie+k/A.locationSize*he)*Z,q)}else{if(N.isInstancedBufferAttribute){for(let Y=0;Y<A.locationSize;Y++)p(A.location+Y,N.meshPerAttribute);E.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Y=0;Y<A.locationSize;Y++)m(A.location+Y);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Y=0;Y<A.locationSize;Y++)b(A.location+Y,k/A.locationSize,X,L,k*Z,k/A.locationSize*Y*Z,q)}}else if(P!==void 0){let L=P[C];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(A.location,L);break;case 3:i.vertexAttrib3fv(A.location,L);break;case 4:i.vertexAttrib4fv(A.location,L);break;default:i.vertexAttrib1fv(A.location,L)}}}}v()}function S(){U();for(let E in n){let _=n[E];for(let M in _){let w=_[M];for(let I in w)u(w[I].object),delete w[I];delete _[M]}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let _=n[E.id];for(let M in _){let w=_[M];for(let I in w)u(w[I].object),delete w[I];delete _[M]}delete n[E.id]}function D(E){for(let _ in n){let M=n[_];if(M[E.id]===void 0)continue;let w=M[E.id];for(let I in w)u(w[I].object),delete w[I];delete M[E.id]}}function U(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function ux(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Yn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let U=D===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==oi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ai&&!U)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function fx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,b=v*4,y=p.clippingState||null;l.value=y,y=u(g,f,b,d);for(let S=0;S!==b;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==x;++b,y+=4)o.copy(h[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function px(i){let e=new WeakMap;function t(o,a){return a===lc?o.mapping=Ls:a===hc&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===hc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Tr=4,Wd=[.125,.215,.35,.446,.526,.582],ks=20,Rh=new Is,Xd=new Ue,Ch=null,Ih=0,Ph=0,Lh=!1,Os=(1+Math.sqrt(5))/2,wr=1/Os,qd=[new V(-Os,wr,0),new V(Os,wr,0),new V(-wr,0,Os),new V(wr,0,Os),new V(0,Os,-wr),new V(0,Os,wr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],mx=new V,Rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mx}=r;Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,Ih,Ph),this._renderer.xr.enabled=Lh,e.scissorTest=!1,$c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:yi,format:Yn,colorSpace:bs,depthBuffer:!1},s=Yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(r)),this._blurMaterial=xx(r,e,t)}return s}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,n,s,r){let l=new kt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Xd),h.toneMapping=Oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new lt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Te(new $e,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Xd),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let S=this._cubeSize;$c(s,y*S,b>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ls||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;$c(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Rh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qd[(s-r-1)%qd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Te(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):ks;m>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ks}`);let p=[],v=0;for(let D=0;D<ks;++D){let U=D/x,R=Math.exp(-U*U/2);p.push(R),D===0?v+=R:D<m&&(v+=2*R)}for(let D=0;D<p.length;D++)p[D]=p[D]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let y=this._sizeLods[s],S=3*y*(s>b-Tr?s-b+Tr:0),T=4*(this._cubeSize-y);$c(t,S,T,3*y,2*y),l.setRenderTarget(t),l.render(h,Rh)}};function gx(i){let e=[],t=[],n=[],s=i,r=i-Tr+1+Wd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Tr?l=Wd[o-i+Tr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let D=T%3*2/3-1,U=T>2?0:-1,R=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];v.set(R,x*g*T),b.set(f,m*g*T);let E=[T,T,T,T,T,T];y.set(E,p*g*T)}let S=new Ze;S.setAttribute("position",new it(v,x)),S.setAttribute("uv",new it(b,m)),S.setAttribute("faceIndex",new it(y,p)),e.push(S),s>Tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yd(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $c(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xx(i,e,t){let n=new Float32Array(ks),s=new V(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Zd(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Jd(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function vx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===hc,u=l===Ls||l===Ds;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Rr(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Rr(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _x(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let b=0,y=v.length;b<y;b+=3){let S=v[b+0],T=v[b+1],D=v[b+2];f.push(S,T,T,D,D,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let S=b+0,T=b+1,D=b+2;f.push(S,T,T,D,D,S)}}else return;let m=new(bh(f)?fo:uo)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Mx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*S*4*h),D=new lo(T,y,S,h);D.type=ai,D.needsUpdate=!0;let U=b*4;for(let E=0;E<h;E++){let _=m[E],M=p[E],w=v[E],I=y*S*4*E;for(let B=0;B<_.count;B++){let P=B*U;d===!0&&(s.fromBufferAttribute(_,B),T[I+P+0]=s.x,T[I+P+1]=s.y,T[I+P+2]=s.z,T[I+P+3]=0),g===!0&&(s.fromBufferAttribute(M,B),T[I+P+4]=s.x,T[I+P+5]=s.y,T[I+P+6]=s.z,T[I+P+7]=0),x===!0&&(s.fromBufferAttribute(w,B),T[I+P+8]=s.x,T[I+P+9]=s.y,T[I+P+10]=s.z,T[I+P+11]=w.itemSize===4?s.w:1)}}f={count:h,texture:D,size:new ce(y,S)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Sx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var mf=new yn,$d=new go(1,1),gf=new lo,xf=new La,vf=new mo,Kd=[],jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qc(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),qt(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),qt(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),qt(t,n)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($d.compareFunction=yh,r=$d):r=mf,t.setTexture2D(e||r,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xf,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vf,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gf,s)}function Wx(i){switch(i){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Nx;case 36294:return Bx;case 36295:return Ox;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Xx(i,e){i.uniform1fv(this.addr,e)}function qx(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yx(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zx(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function Jx(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $x(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jx(i,e){i.uniform1iv(this.addr,e)}function Qx(i,e){i.uniform2iv(this.addr,e)}function ev(i,e){i.uniform3iv(this.addr,e)}function tv(i,e){i.uniform4iv(this.addr,e)}function nv(i,e){i.uniform1uiv(this.addr,e)}function iv(i,e){i.uniform2uiv(this.addr,e)}function sv(i,e){i.uniform3uiv(this.addr,e)}function rv(i,e){i.uniform4uiv(this.addr,e)}function ov(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mf,r[o])}function av(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xf,r[o])}function cv(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vf,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=Qc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gf,r[o])}function hv(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return $x;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function uv(i,e,t){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nf(t,c===void 0?new Uh(a,i,e):new Fh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Nh(a),nf(t,h)),t=h}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);uv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dv=37297,fv=0;function pv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rf=new je;function mv(i){ct._getMatrix(rf,ct.workingColorSpace,i);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case oo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function of(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pv(i.getShaderSource(e),a)}else return r}function gv(i,e){let t=mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(i,e){let t;switch(e){case yd:t="Linear";break;case _d:t="Reinhard";break;case Md:t="Cineon";break;case bd:t="ACESFilmic";break;case cc:t="AgX";break;case Sd:t="Neutral";break;case Ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new V;function vv(){ct.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function _v(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Oo(i){return i!==""}function af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(bv,Sv)}var Ev=new Map;function Sv(i,e){let t=tt[e];if(t===void 0){let n=Ev.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(i){return i.replace(wv,Tv)}function Tv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Av(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Co?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:e="ENVMAP_TYPE_CUBE";break;case Po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case xd:e="ENVMAP_BLENDING_MIX";break;case vd:e="ENVMAP_BLENDING_ADD";break}return e}function Pv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Av(t),c=Rv(t),u=Cv(t),h=Iv(t),f=Pv(t),d=yv(t),g=_v(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oo).join(`
`),p.length>0&&(p+=`
`)):(m=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),p=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Bh(o),o=af(o,t),o=cf(o,t),a=Bh(a),a=af(a,t),a=cf(a,t),o=lf(o),a=lf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+o,y=v+p+a,S=sf(s,s.VERTEX_SHADER,b),T=sf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(_){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(x)||"",w=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(T)||"",B=M.trim(),P=w.trim(),C=I.trim(),A=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let L=of(s,S,"vertex"),k=of(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+B+`
`+L+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||C==="")&&(N=!1);N&&(_.diagnostics={runnable:A,programLog:B,vertexShader:{log:P,prefix:m},fragmentShader:{log:C,prefix:p}})}s.deleteShader(S),s.deleteShader(T),U=new Ar(s,x),R=Mv(s,x)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,dv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var Dv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Uv(i,e,t,n,s,r,o){let a=new ho,l=new Oh,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(R){return c.add(R),R===0?"uv":`uv${R}`}function m(R,E,_,M,w){let I=M.fog,B=w.geometry,P=R.isMeshStandardMaterial?M.environment:null,C=(R.isMeshStandardMaterial?t:e).get(R.envMap||P),A=C&&C.mapping===Po?C.image.height:null,N=g[R.type];R.precision!==null&&(d=s.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));let L=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,k=L!==void 0?L.length:0,G=0;B.morphAttributes.position!==void 0&&(G=1),B.morphAttributes.normal!==void 0&&(G=2),B.morphAttributes.color!==void 0&&(G=3);let W,X,Z,q;if(N){let ft=_i[N];W=ft.vertexShader,X=ft.fragmentShader}else W=R.vertexShader,X=R.fragmentShader,l.update(R),Z=l.getVertexShaderID(R),q=l.getFragmentShaderID(R);let Y=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ie=w.isInstancedMesh===!0,he=w.isBatchedMesh===!0,Me=!!R.map,He=!!R.matcap,z=!!C,le=!!R.aoMap,re=!!R.lightMap,ae=!!R.bumpMap,oe=!!R.normalMap,ve=!!R.displacementMap,de=!!R.emissiveMap,fe=!!R.metalnessMap,ze=!!R.roughnessMap,ke=R.anisotropy>0,H=R.clearcoat>0,F=R.dispersion>0,$=R.iridescence>0,ne=R.sheen>0,pe=R.transmission>0,se=ke&&!!R.anisotropyMap,Le=H&&!!R.clearcoatMap,me=H&&!!R.clearcoatNormalMap,Fe=H&&!!R.clearcoatRoughnessMap,Ne=$&&!!R.iridescenceMap,ge=$&&!!R.iridescenceThicknessMap,Re=ne&&!!R.sheenColorMap,qe=ne&&!!R.sheenRoughnessMap,Oe=!!R.specularMap,we=!!R.specularColorMap,et=!!R.specularIntensityMap,J=pe&&!!R.transmissionMap,_e=pe&&!!R.thicknessMap,be=!!R.gradientMap,Pe=!!R.alphaMap,xe=R.alphaTest>0,ue=!!R.alphaHash,Be=!!R.extensions,Je=Oi;R.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Je=i.toneMapping);let Et={shaderID:N,shaderType:R.type,shaderName:R.name,vertexShader:W,fragmentShader:X,defines:R.defines,customVertexShaderID:Z,customFragmentShaderID:q,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:he,batchingColor:he&&w._colorsTexture!==null,instancing:ie,instancingColor:ie&&w.instanceColor!==null,instancingMorph:ie&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:bs,alphaToCoverage:!!R.alphaToCoverage,map:Me,matcap:He,envMap:z,envMapMode:z&&C.mapping,envMapCubeUVHeight:A,aoMap:le,lightMap:re,bumpMap:ae,normalMap:oe,displacementMap:f&&ve,emissiveMap:de,normalMapObjectSpace:oe&&R.normalMapType===Rd,normalMapTangentSpace:oe&&R.normalMapType===Yc,metalnessMap:fe,roughnessMap:ze,anisotropy:ke,anisotropyMap:se,clearcoat:H,clearcoatMap:Le,clearcoatNormalMap:me,clearcoatRoughnessMap:Fe,dispersion:F,iridescence:$,iridescenceMap:Ne,iridescenceThicknessMap:ge,sheen:ne,sheenColorMap:Re,sheenRoughnessMap:qe,specularMap:Oe,specularColorMap:we,specularIntensityMap:et,transmission:pe,transmissionMap:J,thicknessMap:_e,gradientMap:be,opaque:R.transparent===!1&&R.blending===_s&&R.alphaToCoverage===!1,alphaMap:Pe,alphaTest:xe,alphaHash:ue,combine:R.combine,mapUv:Me&&x(R.map.channel),aoMapUv:le&&x(R.aoMap.channel),lightMapUv:re&&x(R.lightMap.channel),bumpMapUv:ae&&x(R.bumpMap.channel),normalMapUv:oe&&x(R.normalMap.channel),displacementMapUv:ve&&x(R.displacementMap.channel),emissiveMapUv:de&&x(R.emissiveMap.channel),metalnessMapUv:fe&&x(R.metalnessMap.channel),roughnessMapUv:ze&&x(R.roughnessMap.channel),anisotropyMapUv:se&&x(R.anisotropyMap.channel),clearcoatMapUv:Le&&x(R.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(R.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(R.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(R.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(R.sheenRoughnessMap.channel),specularMapUv:Oe&&x(R.specularMap.channel),specularColorMapUv:we&&x(R.specularColorMap.channel),specularIntensityMapUv:et&&x(R.specularIntensityMap.channel),transmissionMapUv:J&&x(R.transmissionMap.channel),thicknessMapUv:_e&&x(R.thicknessMap.channel),alphaMapUv:Pe&&x(R.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(oe||ke),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!B.attributes.uv&&(Me||Pe),fog:!!I,useFog:R.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:w.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:G,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:Me&&R.map.isVideoTexture===!0&&ct.getTransfer(R.map.colorSpace)===pt,decodeVideoTextureEmissive:de&&R.emissiveMap.isVideoTexture===!0&&ct.getTransfer(R.emissiveMap.colorSpace)===pt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===$t,flipSided:R.side===tn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Be&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&R.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(R){let E=[];if(R.shaderID?E.push(R.shaderID):(E.push(R.customVertexShaderID),E.push(R.customFragmentShaderID)),R.defines!==void 0)for(let _ in R.defines)E.push(_),E.push(R.defines[_]);return R.isRawShaderMaterial===!1&&(v(E,R),b(E,R),E.push(i.outputColorSpace)),E.push(R.customProgramCacheKey),E.join()}function v(R,E){R.push(E.precision),R.push(E.outputColorSpace),R.push(E.envMapMode),R.push(E.envMapCubeUVHeight),R.push(E.mapUv),R.push(E.alphaMapUv),R.push(E.lightMapUv),R.push(E.aoMapUv),R.push(E.bumpMapUv),R.push(E.normalMapUv),R.push(E.displacementMapUv),R.push(E.emissiveMapUv),R.push(E.metalnessMapUv),R.push(E.roughnessMapUv),R.push(E.anisotropyMapUv),R.push(E.clearcoatMapUv),R.push(E.clearcoatNormalMapUv),R.push(E.clearcoatRoughnessMapUv),R.push(E.iridescenceMapUv),R.push(E.iridescenceThicknessMapUv),R.push(E.sheenColorMapUv),R.push(E.sheenRoughnessMapUv),R.push(E.specularMapUv),R.push(E.specularColorMapUv),R.push(E.specularIntensityMapUv),R.push(E.transmissionMapUv),R.push(E.thicknessMapUv),R.push(E.combine),R.push(E.fogExp2),R.push(E.sizeAttenuation),R.push(E.morphTargetsCount),R.push(E.morphAttributeCount),R.push(E.numDirLights),R.push(E.numPointLights),R.push(E.numSpotLights),R.push(E.numSpotLightMaps),R.push(E.numHemiLights),R.push(E.numRectAreaLights),R.push(E.numDirLightShadows),R.push(E.numPointLightShadows),R.push(E.numSpotLightShadows),R.push(E.numSpotLightShadowsWithMaps),R.push(E.numLightProbes),R.push(E.shadowMapType),R.push(E.toneMapping),R.push(E.numClippingPlanes),R.push(E.numClipIntersection),R.push(E.depthPacking)}function b(R,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),R.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),R.push(a.mask)}function y(R){let E=g[R.type],_;if(E){let M=_i[E];_=Zc.clone(M.uniforms)}else _=R.uniforms;return _}function S(R,E){let _;for(let M=0,w=u.length;M<w;M++){let I=u[M];if(I.cacheKey===E){_=I,++_.usedTimes;break}}return _===void 0&&(_=new Lv(i,E,R,r),u.push(_)),_}function T(R){if(--R.usedTimes===0){let E=u.indexOf(R);u[E]=u[u.length-1],u.pop(),R.destroy()}}function D(R){l.remove(R)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:D,programs:u,dispose:U}}function Fv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Nv),n.length>1&&n.sort(f||uf),s.length>1&&s.sort(f||uf)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new df,i.set(n,[o])):s>=r.length?(o=new df,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ue};break;case"SpotLight":t={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hv=0;function zv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vv(i){let e=new Ov,t=kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Ke,o=new Ke;function a(c){let u=0,h=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,b=0,y=0,S=0,T=0,D=0;c.sort(zv);for(let R=0,E=c.length;R<E;R++){let _=c[R],M=_.color,w=_.intensity,I=_.distance,B=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)u+=M.r*w,h+=M.g*w,f+=M.b*w;else if(_.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(_.sh.coefficients[P],w);D++}else if(_.isDirectionalLight){let P=e.get(_);if(P.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let C=_.shadow,A=t.get(_);A.shadowIntensity=C.intensity,A.shadowBias=C.bias,A.shadowNormalBias=C.normalBias,A.shadowRadius=C.radius,A.shadowMapSize=C.mapSize,n.directionalShadow[d]=A,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=_.shadow.matrix,v++}n.directional[d]=P,d++}else if(_.isSpotLight){let P=e.get(_);P.position.setFromMatrixPosition(_.matrixWorld),P.color.copy(M).multiplyScalar(w),P.distance=I,P.coneCos=Math.cos(_.angle),P.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),P.decay=_.decay,n.spot[x]=P;let C=_.shadow;if(_.map&&(n.spotLightMap[S]=_.map,S++,C.updateMatrices(_),_.castShadow&&T++),n.spotLightMatrix[x]=C.matrix,_.castShadow){let A=t.get(_);A.shadowIntensity=C.intensity,A.shadowBias=C.bias,A.shadowNormalBias=C.normalBias,A.shadowRadius=C.radius,A.shadowMapSize=C.mapSize,n.spotShadow[x]=A,n.spotShadowMap[x]=B,y++}x++}else if(_.isRectAreaLight){let P=e.get(_);P.color.copy(M).multiplyScalar(w),P.halfWidth.set(_.width*.5,0,0),P.halfHeight.set(0,_.height*.5,0),n.rectArea[m]=P,m++}else if(_.isPointLight){let P=e.get(_);if(P.color.copy(_.color).multiplyScalar(_.intensity),P.distance=_.distance,P.decay=_.decay,_.castShadow){let C=_.shadow,A=t.get(_);A.shadowIntensity=C.intensity,A.shadowBias=C.bias,A.shadowNormalBias=C.normalBias,A.shadowRadius=C.radius,A.shadowMapSize=C.mapSize,A.shadowCameraNear=C.camera.near,A.shadowCameraFar=C.camera.far,n.pointShadow[g]=A,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=_.shadow.matrix,b++}n.point[g]=P,g++}else if(_.isHemisphereLight){let P=e.get(_);P.skyColor.copy(_.color).multiplyScalar(w),P.groundColor.copy(_.groundColor).multiplyScalar(w),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==v||U.numPointShadows!==b||U.numSpotShadows!==y||U.numSpotMaps!==S||U.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=D,U.directionalLength=d,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=v,U.numPointShadows=b,U.numSpotShadows=y,U.numSpotMaps=S,U.numLightProbes=D,n.version=Hv++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ff(i){let e=new Vv(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Gv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ff(i),e.set(s,[a])):r>=o.length?(a=new ff(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function qv(i,e,t){let n=new xr,s=new ce,r=new ce,o=new ut,a=new za({depthPacking:Ad}),l=new Va,c={},u=t.maxTextureSize,h={[Li]:tn,[tn]:Li,[$t]:$t},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let p=this.type;this.render=function(T,D,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let R=i.getRenderTarget(),E=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),M=i.state;M.setBlending(Bi),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let w=p!==vi&&this.type===vi,I=p===vi&&this.type!==vi;for(let B=0,P=T.length;B<P;B++){let C=T[B],A=C.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let N=A.getFrameExtents();if(s.multiply(N),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/N.x),s.x=r.x*N.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/N.y),s.y=r.y*N.y,A.mapSize.y=r.y)),A.map===null||w===!0||I===!0){let k=this.type!==vi?{minFilter:wn,magFilter:wn}:{};A.map!==null&&A.map.dispose(),A.map=new Tn(s.x,s.y,k),A.map.texture.name=C.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let L=A.getViewportCount();for(let k=0;k<L;k++){let G=A.getViewport(k);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),M.viewport(o),A.updateMatrices(C,k),n=A.getFrustum(),y(D,U,A.camera,C,this.type)}A.isPointLightShadow!==!0&&this.type===vi&&v(A,U),A.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,_)};function v(T,D){let U=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,U,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,U,d,x,null)}function b(T,D,U,R){let E=null,_=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(_!==void 0)E=_;else if(E=U.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let M=E.uuid,w=D.uuid,I=c[M];I===void 0&&(I={},c[M]=I);let B=I[w];B===void 0&&(B=E.clone(),I[w]=B,D.addEventListener("dispose",S)),E=B}if(E.visible=D.visible,E.wireframe=D.wireframe,R===vi?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:h[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let M=i.properties.get(E);M.light=U}return E}function y(T,D,U,R,E){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===vi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let w=e.update(T),I=T.material;if(Array.isArray(I)){let B=w.groups;for(let P=0,C=B.length;P<C;P++){let A=B[P],N=I[A.materialIndex];if(N&&N.visible){let L=b(T,N,R,E);T.onBeforeShadow(i,T,D,U,w,L,A),i.renderBufferDirect(U,null,w,L,T,A),T.onAfterShadow(i,T,D,U,w,L,A)}}}else if(I.visible){let B=b(T,I,R,E);T.onBeforeShadow(i,T,D,U,w,B,null),i.renderBufferDirect(U,null,w,B,T,null),T.onAfterShadow(i,T,D,U,w,B,null)}}let M=T.children;for(let w=0,I=M.length;w<I;w++)y(M[w],D,U,R,E)}function S(T){T.target.removeEventListener("dispose",S);for(let U in c){let R=c[U],E=T.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}var Yv={[ec]:tc,[nc]:rc,[ic]:oc,[Ms]:sc,[tc]:ec,[rc]:nc,[oc]:ic,[sc]:Ms};function Zv(i,e){function t(){let J=!1,_e=new ut,be=null,Pe=new ut(0,0,0,0);return{setMask:function(xe){be!==xe&&!J&&(i.colorMask(xe,xe,xe,xe),be=xe)},setLocked:function(xe){J=xe},setClear:function(xe,ue,Be,Je,Et){Et===!0&&(xe*=Je,ue*=Je,Be*=Je),_e.set(xe,ue,Be,Je),Pe.equals(_e)===!1&&(i.clearColor(xe,ue,Be,Je),Pe.copy(_e))},reset:function(){J=!1,be=null,Pe.set(-1,0,0,0)}}}function n(){let J=!1,_e=!1,be=null,Pe=null,xe=null;return{setReversed:function(ue){if(_e!==ue){let Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),_e=ue;let Je=xe;xe=null,this.setClear(Je)}},getReversed:function(){return _e},setTest:function(ue){ue?Y(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(ue){be!==ue&&!J&&(i.depthMask(ue),be=ue)},setFunc:function(ue){if(_e&&(ue=Yv[ue]),Pe!==ue){switch(ue){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=ue}},setLocked:function(ue){J=ue},setClear:function(ue){xe!==ue&&(_e&&(ue=1-ue),i.clearDepth(ue),xe=ue)},reset:function(){J=!1,be=null,Pe=null,xe=null,_e=!1}}}function s(){let J=!1,_e=null,be=null,Pe=null,xe=null,ue=null,Be=null,Je=null,Et=null;return{setTest:function(ft){J||(ft?Y(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(ft){_e!==ft&&!J&&(i.stencilMask(ft),_e=ft)},setFunc:function(ft,Si,fi){(be!==ft||Pe!==Si||xe!==fi)&&(i.stencilFunc(ft,Si,fi),be=ft,Pe=Si,xe=fi)},setOp:function(ft,Si,fi){(ue!==ft||Be!==Si||Je!==fi)&&(i.stencilOp(ft,Si,fi),ue=ft,Be=Si,Je=fi)},setLocked:function(ft){J=ft},setClear:function(ft){Et!==ft&&(i.clearStencil(ft),Et=ft)},reset:function(){J=!1,_e=null,be=null,Pe=null,xe=null,ue=null,Be=null,Je=null,Et=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,S=null,T=null,D=new Ue(0,0,0),U=0,R=!1,E=null,_=null,M=null,w=null,I=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,C=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(A)[1]),P=C>=1):A.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),P=C>=2);let N=null,L={},k=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),W=new ut().fromArray(k),X=new ut().fromArray(G);function Z(J,_e,be,Pe){let xe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(J,ue),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<be;Be++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(_e+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ue}let q={};q[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Ms),ae(!1),oe(ch),Y(i.CULL_FACE),le(Bi);function Y(J){u[J]!==!0&&(i.enable(J),u[J]=!0)}function Q(J){u[J]!==!1&&(i.disable(J),u[J]=!1)}function ie(J,_e){return h[J]!==_e?(i.bindFramebuffer(J,_e),h[J]=_e,J===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_e),J===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function he(J,_e){let be=d,Pe=!1;if(J){be=f.get(_e),be===void 0&&(be=[],f.set(_e,be));let xe=J.textures;if(be.length!==xe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Be=xe.length;ue<Be;ue++)be[ue]=i.COLOR_ATTACHMENT0+ue;be.length=xe.length,Pe=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(be)}function Me(J){return g!==J?(i.useProgram(J),g=J,!0):!1}let He={[ss]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};He[nd]=i.MIN,He[id]=i.MAX;let z={[sd]:i.ZERO,[rd]:i.ONE,[od]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function le(J,_e,be,Pe,xe,ue,Be,Je,Et,ft){if(J===Bi){x===!0&&(Q(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),J!==Qu){if(J!==m||ft!==R){if((p!==ss||y!==ss)&&(i.blendEquation(i.FUNC_ADD),p=ss,y=ss),ft)switch(J){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}v=null,b=null,S=null,T=null,D.set(0,0,0),U=0,m=J,R=ft}return}xe=xe||_e,ue=ue||be,Be=Be||Pe,(_e!==p||xe!==y)&&(i.blendEquationSeparate(He[_e],He[xe]),p=_e,y=xe),(be!==v||Pe!==b||ue!==S||Be!==T)&&(i.blendFuncSeparate(z[be],z[Pe],z[ue],z[Be]),v=be,b=Pe,S=ue,T=Be),(Je.equals(D)===!1||Et!==U)&&(i.blendColor(Je.r,Je.g,Je.b,Et),D.copy(Je),U=Et),m=J,R=!1}function re(J,_e){J.side===$t?Q(i.CULL_FACE):Y(i.CULL_FACE);let be=J.side===tn;_e&&(be=!be),ae(be),J.blending===_s&&J.transparent===!1?le(Bi):le(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Pe=J.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),de(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(J){E!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),E=J)}function oe(J){J!==$u?(Y(i.CULL_FACE),J!==_&&(J===ch?i.cullFace(i.BACK):J===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),_=J}function ve(J){J!==M&&(P&&i.lineWidth(J),M=J)}function de(J,_e,be){J?(Y(i.POLYGON_OFFSET_FILL),(w!==_e||I!==be)&&(i.polygonOffset(_e,be),w=_e,I=be)):Q(i.POLYGON_OFFSET_FILL)}function fe(J){J?Y(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function ze(J){J===void 0&&(J=i.TEXTURE0+B-1),N!==J&&(i.activeTexture(J),N=J)}function ke(J,_e,be){be===void 0&&(N===null?be=i.TEXTURE0+B-1:be=N);let Pe=L[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},L[be]=Pe),(Pe.type!==J||Pe.texture!==_e)&&(N!==be&&(i.activeTexture(be),N=be),i.bindTexture(J,_e||q[J]),Pe.type=J,Pe.texture=_e)}function H(){let J=L[N];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ne(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pe(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function me(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Fe(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ne(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ge(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Re(J){W.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),W.copy(J))}function qe(J){X.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),X.copy(J))}function Oe(J,_e){let be=c.get(_e);be===void 0&&(be=new WeakMap,c.set(_e,be));let Pe=be.get(J);Pe===void 0&&(Pe=i.getUniformBlockIndex(_e,J.name),be.set(J,Pe))}function we(J,_e){let Pe=c.get(_e).get(J);l.get(_e)!==Pe&&(i.uniformBlockBinding(_e,Pe,J.__bindingPointIndex),l.set(_e,Pe))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},N=null,L={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,S=null,T=null,D=new Ue(0,0,0),U=0,R=!1,E=null,_=null,M=null,w=null,I=null,W.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:Q,bindFramebuffer:ie,drawBuffers:he,useProgram:Me,setBlending:le,setMaterial:re,setFlipSided:ae,setCullFace:oe,setLineWidth:ve,setPolygonOffset:de,setScissorTest:fe,activeTexture:ze,bindTexture:ke,unbindTexture:H,compressedTexImage2D:F,compressedTexImage3D:$,texImage2D:Ne,texImage3D:ge,updateUBOMapping:Oe,uniformBlockBinding:we,texStorage2D:me,texStorage3D:Fe,texSubImage2D:ne,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:Le,scissor:Re,viewport:qe,reset:et}}function Jv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,F){return d?new OffscreenCanvas(H,F):co("canvas")}function x(H,F,$){let ne=1,pe=ke(H);if((pe.width>$||pe.height>$)&&(ne=$/Math.max(pe.width,pe.height)),ne<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let se=Math.floor(ne*pe.width),Le=Math.floor(ne*pe.height);h===void 0&&(h=g(se,Le));let me=F?g(se,Le):h;return me.width=se,me.height=Le,me.getContext("2d").drawImage(H,0,0,se,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+Le+")."),me}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),H;return H}function m(H){return H.generateMipmaps}function p(H){i.generateMipmap(H)}function v(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(H,F,$,ne,pe=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let se=F;if(F===i.RED&&($===i.FLOAT&&(se=i.R32F),$===i.HALF_FLOAT&&(se=i.R16F),$===i.UNSIGNED_BYTE&&(se=i.R8)),F===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.R8UI),$===i.UNSIGNED_SHORT&&(se=i.R16UI),$===i.UNSIGNED_INT&&(se=i.R32UI),$===i.BYTE&&(se=i.R8I),$===i.SHORT&&(se=i.R16I),$===i.INT&&(se=i.R32I)),F===i.RG&&($===i.FLOAT&&(se=i.RG32F),$===i.HALF_FLOAT&&(se=i.RG16F),$===i.UNSIGNED_BYTE&&(se=i.RG8)),F===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RG8UI),$===i.UNSIGNED_SHORT&&(se=i.RG16UI),$===i.UNSIGNED_INT&&(se=i.RG32UI),$===i.BYTE&&(se=i.RG8I),$===i.SHORT&&(se=i.RG16I),$===i.INT&&(se=i.RG32I)),F===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGB8UI),$===i.UNSIGNED_SHORT&&(se=i.RGB16UI),$===i.UNSIGNED_INT&&(se=i.RGB32UI),$===i.BYTE&&(se=i.RGB8I),$===i.SHORT&&(se=i.RGB16I),$===i.INT&&(se=i.RGB32I)),F===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),$===i.UNSIGNED_INT&&(se=i.RGBA32UI),$===i.BYTE&&(se=i.RGBA8I),$===i.SHORT&&(se=i.RGBA16I),$===i.INT&&(se=i.RGBA32I)),F===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),F===i.RGBA){let Le=pe?oo:ct.getTransfer(ne);$===i.FLOAT&&(se=i.RGBA32F),$===i.HALF_FLOAT&&(se=i.RGBA16F),$===i.UNSIGNED_BYTE&&(se=Le===pt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(H,F){let $;return H?F===null||F===as||F===Er?$=i.DEPTH24_STENCIL8:F===ai?$=i.DEPTH32F_STENCIL8:F===br&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===as||F===Er?$=i.DEPTH_COMPONENT24:F===ai?$=i.DEPTH_COMPONENT32F:F===br&&($=i.DEPTH_COMPONENT16),$}function S(H,F){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==wn&&H.minFilter!==_t?Math.log2(Math.max(F.width,F.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?F.mipmaps.length:1}function T(H){let F=H.target;F.removeEventListener("dispose",T),U(F),F.isVideoTexture&&u.delete(F)}function D(H){let F=H.target;F.removeEventListener("dispose",D),E(F)}function U(H){let F=n.get(H);if(F.__webglInit===void 0)return;let $=H.source,ne=f.get($);if(ne){let pe=ne[F.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&R(H),Object.keys(ne).length===0&&f.delete($)}n.remove(H)}function R(H){let F=n.get(H);i.deleteTexture(F.__webglTexture);let $=H.source,ne=f.get($);delete ne[F.__cacheKey],o.memory.textures--}function E(H){let F=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(F.__webglFramebuffer[ne]))for(let pe=0;pe<F.__webglFramebuffer[ne].length;pe++)i.deleteFramebuffer(F.__webglFramebuffer[ne][pe]);else i.deleteFramebuffer(F.__webglFramebuffer[ne]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[ne])}else{if(Array.isArray(F.__webglFramebuffer))for(let ne=0;ne<F.__webglFramebuffer.length;ne++)i.deleteFramebuffer(F.__webglFramebuffer[ne]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let ne=0;ne<F.__webglColorRenderbuffer.length;ne++)F.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[ne]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let $=H.textures;for(let ne=0,pe=$.length;ne<pe;ne++){let se=n.get($[ne]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove($[ne])}n.remove(H)}let _=0;function M(){_=0}function w(){let H=_;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),_+=1,H}function I(H){let F=[];return F.push(H.wrapS),F.push(H.wrapT),F.push(H.wrapR||0),F.push(H.magFilter),F.push(H.minFilter),F.push(H.anisotropy),F.push(H.internalFormat),F.push(H.format),F.push(H.type),F.push(H.generateMipmaps),F.push(H.premultiplyAlpha),F.push(H.flipY),F.push(H.unpackAlignment),F.push(H.colorSpace),F.join()}function B(H,F){let $=n.get(H);if(H.isVideoTexture&&fe(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&$.__version!==H.version){let ne=H.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q($,H,F);return}}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+F)}function P(H,F){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){q($,H,F);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+F)}function C(H,F){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){q($,H,F);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+F)}function A(H,F){let $=n.get(H);if(H.version>0&&$.__version!==H.version){Y($,H,F);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+F)}let N={[St]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},L={[wn]:i.NEAREST,[wd]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[Lt]:i.LINEAR_MIPMAP_LINEAR},k={[Cd]:i.NEVER,[Fd]:i.ALWAYS,[Id]:i.LESS,[yh]:i.LEQUAL,[Pd]:i.EQUAL,[Ud]:i.GEQUAL,[Ld]:i.GREATER,[Dd]:i.NOTEQUAL};function G(H,F){if(F.type===ai&&e.has("OES_texture_float_linear")===!1&&(F.magFilter===_t||F.magFilter===uc||F.magFilter===Lo||F.magFilter===Lt||F.minFilter===_t||F.minFilter===uc||F.minFilter===Lo||F.minFilter===Lt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,N[F.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,N[F.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,N[F.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,L[F.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,L[F.minFilter]),F.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,k[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===wn||F.minFilter!==Lo&&F.minFilter!==Lt||F.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function W(H,F){let $=!1;H.__webglInit===void 0&&(H.__webglInit=!0,F.addEventListener("dispose",T));let ne=F.source,pe=f.get(ne);pe===void 0&&(pe={},f.set(ne,pe));let se=I(F);if(se!==H.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),pe[se].usedTimes++;let Le=pe[H.__cacheKey];Le!==void 0&&(pe[H.__cacheKey].usedTimes--,Le.usedTimes===0&&R(F)),H.__cacheKey=se,H.__webglTexture=pe[se].texture}return $}function X(H,F,$){return Math.floor(Math.floor(H/$)/F)}function Z(H,F,$,ne){let se=H.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,$,ne,F.data);else{se.sort((ge,Re)=>ge.start-Re.start);let Le=0;for(let ge=1;ge<se.length;ge++){let Re=se[Le],qe=se[ge],Oe=Re.start+Re.count,we=X(qe.start,F.width,4),et=X(Re.start,F.width,4);qe.start<=Oe+1&&we===et&&X(qe.start+qe.count-1,F.width,4)===we?Re.count=Math.max(Re.count,qe.start+qe.count-Re.start):(++Le,se[Le]=qe)}se.length=Le+1;let me=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let ge=0,Re=se.length;ge<Re;ge++){let qe=se[ge],Oe=Math.floor(qe.start/4),we=Math.ceil(qe.count/4),et=Oe%F.width,J=Math.floor(Oe/F.width),_e=we,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,et,J,_e,be,$,ne,F.data)}H.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function q(H,F,$){let ne=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(ne=i.TEXTURE_3D);let pe=W(H,F),se=F.source;t.bindTexture(ne,H.__webglTexture,i.TEXTURE0+$);let Le=n.get(se);if(se.version!==Le.__version||pe===!0){t.activeTexture(i.TEXTURE0+$);let me=ct.getPrimaries(ct.workingColorSpace),Fe=F.colorSpace===ki?null:ct.getPrimaries(F.colorSpace),Ne=F.colorSpace===ki||me===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ge=x(F.image,!1,s.maxTextureSize);ge=ze(F,ge);let Re=r.convert(F.format,F.colorSpace),qe=r.convert(F.type),Oe=b(F.internalFormat,Re,qe,F.colorSpace,F.isVideoTexture);G(ne,F);let we,et=F.mipmaps,J=F.isVideoTexture!==!0,_e=Le.__version===void 0||pe===!0,be=se.dataReady,Pe=S(F,ge);if(F.isDepthTexture)Oe=y(F.format===Sr,F.type),_e&&(J?t.texStorage2D(i.TEXTURE_2D,1,Oe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,qe,null));else if(F.isDataTexture)if(et.length>0){J&&_e&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,et[0].width,et[0].height);for(let xe=0,ue=et.length;xe<ue;xe++)we=et[xe],J?be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,we.width,we.height,Re,qe,we.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,we.width,we.height,0,Re,qe,we.data);F.generateMipmaps=!1}else J?(_e&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,ge.width,ge.height),be&&Z(F,ge,Re,qe)):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,qe,ge.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){J&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Oe,et[0].width,et[0].height,ge.depth);for(let xe=0,ue=et.length;xe<ue;xe++)if(we=et[xe],F.format!==Yn)if(Re!==null)if(J){if(be)if(F.layerUpdates.size>0){let Be=Ah(we.width,we.height,F.format,F.type);for(let Je of F.layerUpdates){let Et=we.data.subarray(Je*Be/we.data.BYTES_PER_ELEMENT,(Je+1)*Be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Je,we.width,we.height,1,Re,Et)}F.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,we.width,we.height,ge.depth,Re,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,we.width,we.height,ge.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,we.width,we.height,ge.depth,Re,qe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,we.width,we.height,ge.depth,0,Re,qe,we.data)}else{J&&_e&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,et[0].width,et[0].height);for(let xe=0,ue=et.length;xe<ue;xe++)we=et[xe],F.format!==Yn?Re!==null?J?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,we.width,we.height,Re,we.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,we.width,we.height,Re,qe,we.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,we.width,we.height,0,Re,qe,we.data)}else if(F.isDataArrayTexture)if(J){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Oe,ge.width,ge.height,ge.depth),be)if(F.layerUpdates.size>0){let xe=Ah(ge.width,ge.height,F.format,F.type);for(let ue of F.layerUpdates){let Be=ge.data.subarray(ue*xe/ge.data.BYTES_PER_ELEMENT,(ue+1)*xe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,ge.width,ge.height,1,Re,qe,Be)}F.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ge.width,ge.height,ge.depth,0,Re,qe,ge.data);else if(F.isData3DTexture)J?(_e&&t.texStorage3D(i.TEXTURE_3D,Pe,Oe,ge.width,ge.height,ge.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ge.width,ge.height,ge.depth,0,Re,qe,ge.data);else if(F.isFramebufferTexture){if(_e)if(J)t.texStorage2D(i.TEXTURE_2D,Pe,Oe,ge.width,ge.height);else{let xe=ge.width,ue=ge.height;for(let Be=0;Be<Pe;Be++)t.texImage2D(i.TEXTURE_2D,Be,Oe,xe,ue,0,Re,qe,null),xe>>=1,ue>>=1}}else if(et.length>0){if(J&&_e){let xe=ke(et[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Oe,xe.width,xe.height)}for(let xe=0,ue=et.length;xe<ue;xe++)we=et[xe],J?be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re,qe,we):t.texImage2D(i.TEXTURE_2D,xe,Oe,Re,qe,we);F.generateMipmaps=!1}else if(J){if(_e){let xe=ke(ge);t.texStorage2D(i.TEXTURE_2D,Pe,Oe,xe.width,xe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Re,qe,ge);m(F)&&p(ne),Le.__version=se.version,F.onUpdate&&F.onUpdate(F)}H.__version=F.version}function Y(H,F,$){if(F.image.length!==6)return;let ne=W(H,F),pe=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+$);let se=n.get(pe);if(pe.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+$);let Le=ct.getPrimaries(ct.workingColorSpace),me=F.colorSpace===ki?null:ct.getPrimaries(F.colorSpace),Fe=F.colorSpace===ki||Le===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ne=F.isCompressedTexture||F.image[0].isCompressedTexture,ge=F.image[0]&&F.image[0].isDataTexture,Re=[];for(let ue=0;ue<6;ue++)!Ne&&!ge?Re[ue]=x(F.image[ue],!0,s.maxCubemapSize):Re[ue]=ge?F.image[ue].image:F.image[ue],Re[ue]=ze(F,Re[ue]);let qe=Re[0],Oe=r.convert(F.format,F.colorSpace),we=r.convert(F.type),et=b(F.internalFormat,Oe,we,F.colorSpace),J=F.isVideoTexture!==!0,_e=se.__version===void 0||ne===!0,be=pe.dataReady,Pe=S(F,qe);G(i.TEXTURE_CUBE_MAP,F);let xe;if(Ne){J&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,et,qe.width,qe.height);for(let ue=0;ue<6;ue++){xe=Re[ue].mipmaps;for(let Be=0;Be<xe.length;Be++){let Je=xe[Be];F.format!==Yn?Oe!==null?J?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,Je.width,Je.height,Oe,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,et,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,Je.width,Je.height,Oe,we,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,et,Je.width,Je.height,0,Oe,we,Je.data)}}}else{if(xe=F.mipmaps,J&&_e){xe.length>0&&Pe++;let ue=ke(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,et,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ge){J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Re[ue].width,Re[ue].height,Oe,we,Re[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,et,Re[ue].width,Re[ue].height,0,Oe,we,Re[ue].data);for(let Be=0;Be<xe.length;Be++){let Et=xe[Be].image[ue].image;J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,Et.width,Et.height,Oe,we,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,et,Et.width,Et.height,0,Oe,we,Et.data)}}else{J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Oe,we,Re[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,et,Oe,we,Re[ue]);for(let Be=0;Be<xe.length;Be++){let Je=xe[Be];J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,Oe,we,Je.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,et,Oe,we,Je.image[ue])}}}m(F)&&p(i.TEXTURE_CUBE_MAP),se.__version=pe.version,F.onUpdate&&F.onUpdate(F)}H.__version=F.version}function Q(H,F,$,ne,pe,se){let Le=r.convert($.format,$.colorSpace),me=r.convert($.type),Fe=b($.internalFormat,Le,me,$.colorSpace),Ne=n.get(F),ge=n.get($);if(ge.__renderTarget=F,!Ne.__hasExternalTextures){let Re=Math.max(1,F.width>>se),qe=Math.max(1,F.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,Fe,Re,qe,F.depth,0,Le,me,null):t.texImage2D(pe,se,Fe,Re,qe,0,Le,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),de(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,pe,ge.__webglTexture,0,ve(F)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,pe,ge.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(H,F,$){if(i.bindRenderbuffer(i.RENDERBUFFER,H),F.depthBuffer){let ne=F.depthTexture,pe=ne&&ne.isDepthTexture?ne.type:null,se=y(F.stencilBuffer,pe),Le=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=ve(F);de(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,se,F.width,F.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,se,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,se,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,H)}else{let ne=F.textures;for(let pe=0;pe<ne.length;pe++){let se=ne[pe],Le=r.convert(se.format,se.colorSpace),me=r.convert(se.type),Fe=b(se.internalFormat,Le,me,se.colorSpace),Ne=ve(F);$&&de(F)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Fe,F.width,F.height):de(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Fe,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(H,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(F.depthTexture);ne.__renderTarget=F,(!ne.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)&&(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),B(F.depthTexture,0);let pe=ne.__webglTexture,se=ve(F);if(F.depthTexture.format===ur)de(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(F.depthTexture.format===Sr)de(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Me(H){let F=n.get(H),$=H.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==H.depthTexture){let ne=H.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),ne){let pe=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,ne.removeEventListener("dispose",pe)};ne.addEventListener("dispose",pe),F.__depthDisposeCallback=pe}F.__boundDepthTexture=ne}if(H.depthTexture&&!F.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ne=H.texture.mipmaps;ne&&ne.length>0?he(F.__webglFramebuffer[0],H):he(F.__webglFramebuffer,H)}else if($){F.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[ne]),F.__webglDepthbuffer[ne]===void 0)F.__webglDepthbuffer[ne]=i.createRenderbuffer(),ie(F.__webglDepthbuffer[ne],H,!1);else{let pe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=F.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else{let ne=H.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),ie(F.__webglDepthbuffer,H,!1);else{let pe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(H,F,$){let ne=n.get(H);F!==void 0&&Q(ne.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Me(H)}function z(H){let F=H.texture,$=n.get(H),ne=n.get(F);H.addEventListener("dispose",D);let pe=H.textures,se=H.isWebGLCubeRenderTarget===!0,Le=pe.length>1;if(Le||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=F.version,o.memory.textures++),se){$.__webglFramebuffer=[];for(let me=0;me<6;me++)if(F.mipmaps&&F.mipmaps.length>0){$.__webglFramebuffer[me]=[];for(let Fe=0;Fe<F.mipmaps.length;Fe++)$.__webglFramebuffer[me][Fe]=i.createFramebuffer()}else $.__webglFramebuffer[me]=i.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){$.__webglFramebuffer=[];for(let me=0;me<F.mipmaps.length;me++)$.__webglFramebuffer[me]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Le)for(let me=0,Fe=pe.length;me<Fe;me++){let Ne=n.get(pe[me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&de(H)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let me=0;me<pe.length;me++){let Fe=pe[me];$.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[me]);let Ne=r.convert(Fe.format,Fe.colorSpace),ge=r.convert(Fe.type),Re=b(Fe.internalFormat,Ne,ge,Fe.colorSpace,H.isXRRenderTarget===!0),qe=ve(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Re,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,$.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ie($.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),G(i.TEXTURE_CUBE_MAP,F);for(let me=0;me<6;me++)if(F.mipmaps&&F.mipmaps.length>0)for(let Fe=0;Fe<F.mipmaps.length;Fe++)Q($.__webglFramebuffer[me][Fe],H,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Fe);else Q($.__webglFramebuffer[me],H,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(F)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,Fe=pe.length;me<Fe;me++){let Ne=pe[me],ge=n.get(Ne),Re=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Re=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ge.__webglTexture),G(Re,Ne),Q($.__webglFramebuffer,H,Ne,i.COLOR_ATTACHMENT0+me,Re,0),m(Ne)&&p(Re)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(me=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ne.__webglTexture),G(me,F),F.mipmaps&&F.mipmaps.length>0)for(let Fe=0;Fe<F.mipmaps.length;Fe++)Q($.__webglFramebuffer[Fe],H,F,i.COLOR_ATTACHMENT0,me,Fe);else Q($.__webglFramebuffer,H,F,i.COLOR_ATTACHMENT0,me,0);m(F)&&p(me),t.unbindTexture()}H.depthBuffer&&Me(H)}function le(H){let F=H.textures;for(let $=0,ne=F.length;$<ne;$++){let pe=F[$];if(m(pe)){let se=v(H),Le=n.get(pe).__webglTexture;t.bindTexture(se,Le),p(se),t.unbindTexture()}}}let re=[],ae=[];function oe(H){if(H.samples>0){if(de(H)===!1){let F=H.textures,$=H.width,ne=H.height,pe=i.COLOR_BUFFER_BIT,se=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(H),me=F.length>1;if(me)for(let Ne=0;Ne<F.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Fe=H.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ne=0;Ne<F.length;Ne++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let ge=n.get(F[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,$,ne,0,0,$,ne,pe,i.NEAREST),l===!0&&(re.length=0,ae.length=0,re.push(i.COLOR_ATTACHMENT0+Ne),H.depthBuffer&&H.resolveDepthBuffer===!1&&(re.push(se),ae.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ne=0;Ne<F.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let ge=n.get(F[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let F=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function ve(H){return Math.min(s.maxSamples,H.samples)}function de(H){let F=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function fe(H){let F=o.render.frame;u.get(H)!==F&&(u.set(H,F),H.update())}function ze(H,F){let $=H.colorSpace,ne=H.format,pe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||$!==bs&&$!==ki&&(ct.getTransfer($)===pt?(ne!==Yn||pe!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),F}function ke(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=M,this.setTexture2D=B,this.setTexture2DArray=P,this.setTexture3D=C,this.setTextureCube=A,this.rebindTextures=He,this.setupRenderTarget=z,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=de}function $v(i,e){function t(n,s=ki){let r,o=ct.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===fh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===Yn)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===Fo||n===No)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===_c||n===Mc||n===bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===Sc)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Fc||n===Nc||n===Bc||n===Oc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===zc||n===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:Kv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Hh,p={},v=t.getContextAttributes(),b=null,y=null,S=[],T=[],D=new ce,U=null,R=new kt;R.viewport=new ut;let E=new kt;E.viewport=new ut;let _=[R,E],M=new Qa,w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=S[q];return Y===void 0&&(Y=new mr,S[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=S[q];return Y===void 0&&(Y=new mr,S[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=S[q];return Y===void 0&&(Y=new mr,S[q]=Y),Y.getHandSpace()};function B(q){let Y=T.indexOf(q.inputSource);if(Y===-1)return;let Q=S[Y];Q!==void 0&&(Q.update(q.inputSource,q.frame,c||o),Q.dispatchEvent({type:q.type,data:q.inputSource}))}function P(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",C);for(let q=0;q<S.length;q++){let Y=T[q];Y!==null&&(T[q]=null,S[q].disconnect(Y))}w=null,I=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(b),d=null,f=null,h=null,s=null,y=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",P),s.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ie=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?Sr:ur,ie=v.stencil?Er:as);let Me={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Tn(f.textureWidth,f.textureHeight,{format:Yn,type:oi,depthTexture:new go(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(q){for(let Y=0;Y<q.removed.length;Y++){let Q=q.removed[Y],ie=T.indexOf(Q);ie>=0&&(T[ie]=null,S[ie].disconnect(Q))}for(let Y=0;Y<q.added.length;Y++){let Q=q.added[Y],ie=T.indexOf(Q);if(ie===-1){for(let Me=0;Me<S.length;Me++)if(Me>=T.length){T.push(Q),ie=Me;break}else if(T[Me]===null){T[Me]=Q,ie=Me;break}if(ie===-1)break}let he=S[ie];he&&he.connect(Q)}}let A=new V,N=new V;function L(q,Y,Q){A.setFromMatrixPosition(Y.matrixWorld),N.setFromMatrixPosition(Q.matrixWorld);let ie=A.distanceTo(N),he=Y.projectionMatrix.elements,Me=Q.projectionMatrix.elements,He=he[14]/(he[10]-1),z=he[14]/(he[10]+1),le=(he[9]+1)/he[5],re=(he[9]-1)/he[5],ae=(he[8]-1)/he[0],oe=(Me[8]+1)/Me[0],ve=He*ae,de=He*oe,fe=ie/(-ae+oe),ze=fe*-ae;if(Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ze),q.translateZ(fe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),he[10]===-1)q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let ke=He+fe,H=z+fe,F=ve-ze,$=de+(ie-ze),ne=le*z/H*ke,pe=re*z/H*ke;q.projectionMatrix.makePerspective(F,$,ne,pe,ke,H),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function k(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Y=q.near,Q=q.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),M.near=E.near=R.near=Y,M.far=E.far=R.far=Q,(w!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,I=M.far),M.layers.mask=q.layers.mask|6,R.layers.mask=M.layers.mask&3,E.layers.mask=M.layers.mask&5;let ie=q.parent,he=M.cameras;k(M,ie);for(let Me=0;Me<he.length;Me++)k(he[Me],ie);he.length===2?L(M,R,E):M.projectionMatrix.copy(R.projectionMatrix),G(q,M,ie)};function G(q,Y,Q){Q===null?q.matrix.copy(Y.matrixWorld):(q.matrix.copy(Q.matrixWorld),q.matrix.invert(),q.matrix.multiply(Y.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=dr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(M)},this.getCameraTexture=function(q){return p[q]};let W=null;function X(q,Y){if(u=Y.getViewerPose(c||o),g=Y,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ie=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,ie=!0);for(let z=0;z<Q.length;z++){let le=Q[z],re=null;if(d!==null)re=d.getViewport(le);else{let oe=h.getViewSubImage(f,le);re=oe.viewport,z===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let ae=_[z];ae===void 0&&(ae=new kt,ae.layers.enable(z),ae.viewport=new ut,_[z]=ae),ae.matrix.fromArray(le.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(le.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(re.x,re.y,re.width,re.height),z===0&&(M.matrix.copy(ae.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ie===!0&&M.cameras.push(ae)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let z=h.getDepthInformation(Q[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<Q.length;z++){let le=Q[z].camera;if(le){let re=p[le];re||(re=new xo,p[le]=re);let ae=h.getCameraImage(le);re.sourceTexture=ae}}}}for(let Q=0;Q<S.length;Q++){let ie=T[Q],he=S[Q];ie!==null&&he!==void 0&&he.update(ie,Y,c||o)}W&&W(q,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Z=new pf;Z.setAnimationLoop(X),this.setAnimationLoop=function(q){W=q},this.dispose=function(){}}},Bs=new An,Qv=new Ke;function ey(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Eh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,Bs.copy(y),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(Bs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let y=b.program;n.uniformBlockBinding(v,y)}function c(v,b){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let S=b.program;n.updateUBOMapping(v,S);let T=e.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function u(v){let b=h();v.__bindingPointIndex=b;let y=i.createBuffer(),S=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=s[v.id],y=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,D=y.length;T<D;T++){let U=Array.isArray(y[T])?y[T]:[y[T]];for(let R=0,E=U.length;R<E;R++){let _=U[R];if(d(_,T,R,S)===!0){let M=_.__offset,w=Array.isArray(_.value)?_.value:[_.value],I=0;for(let B=0;B<w.length;B++){let P=w[B],C=x(P);typeof P=="number"||typeof P=="boolean"?(_.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,M+I,_.__data)):P.isMatrix3?(_.__data[0]=P.elements[0],_.__data[1]=P.elements[1],_.__data[2]=P.elements[2],_.__data[3]=0,_.__data[4]=P.elements[3],_.__data[5]=P.elements[4],_.__data[6]=P.elements[5],_.__data[7]=0,_.__data[8]=P.elements[6],_.__data[9]=P.elements[7],_.__data[10]=P.elements[8],_.__data[11]=0):(P.toArray(_.__data,I),I+=C.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,b,y,S){let T=v.value,D=b+"_"+y;if(S[D]===void 0)return typeof T=="number"||typeof T=="boolean"?S[D]=T:S[D]=T.clone(),!0;{let U=S[D];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return S[D]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(v){let b=v.uniforms,y=0,S=16;for(let D=0,U=b.length;D<U;D++){let R=Array.isArray(b[D])?b[D]:[b[D]];for(let E=0,_=R.length;E<_;E++){let M=R[E],w=Array.isArray(M.value)?M.value:[M.value];for(let I=0,B=w.length;I<B;I++){let P=w[I],C=x(P),A=y%S,N=A%C.boundary,L=A+N;y+=N,L!==0&&S-L<C.storage&&(y+=S-L),M.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=y,y+=C.storage}}}let T=y%S;return T>0&&(y+=S-T),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var jc=class{constructor(e={}){let{canvas:t=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=vt;let T=0,D=0,U=null,R=-1,E=null,_=new ut,M=new ut,w=null,I=new Ue(0),B=0,P=t.width,C=t.height,A=1,N=null,L=null,k=new ut(0,0,P,C),G=new ut(0,0,P,C),W=!1,X=new xr,Z=!1,q=!1,Y=new Ke,Q=new V,ie=new ut,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function He(){return U===null?A:1}let z=n;function le(O,K){return t.getContext(O,K)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),z===null){let K="webgl2";if(z=le(K,O),z===null)throw le(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let re,ae,oe,ve,de,fe,ze,ke,H,F,$,ne,pe,se,Le,me,Fe,Ne,ge,Re,qe,Oe,we,et;function J(){re=new yx(z),re.init(),Oe=new $v(z,re),ae=new dx(z,re,e,Oe),oe=new Zv(z,re),ae.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),ve=new bx(z),de=new Fv,fe=new Jv(z,re,oe,de,ae,Oe,ve),ze=new px(y),ke=new vx(y),H=new R0(z),we=new hx(z,H),F=new _x(z,H,ve,we),$=new Sx(z,F,H,ve),ge=new Ex(z,ae,fe),me=new fx(de),ne=new Uv(y,ze,ke,re,ae,we,me),pe=new ey(y,de),se=new Bv,Le=new Gv(re),Ne=new lx(y,ze,ke,oe,$,d,l),Fe=new qv(y,$,ae),et=new ty(z,ve,ae,oe),Re=new ux(z,re,ve),qe=new Mx(z,re,ve),ve.programs=ne.programs,y.capabilities=ae,y.extensions=re,y.properties=de,y.renderLists=se,y.shadowMap=Fe,y.state=oe,y.info=ve}J();let _e=new zh(y,z);this.xr=_e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let O=re.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=re.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(O){O!==void 0&&(A=O,this.setSize(P,C,!1))},this.getSize=function(O){return O.set(P,C)},this.setSize=function(O,K,ee=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=O,C=K,t.width=Math.floor(O*A),t.height=Math.floor(K*A),ee===!0&&(t.style.width=O+"px",t.style.height=K+"px"),this.setViewport(0,0,O,K)},this.getDrawingBufferSize=function(O){return O.set(P*A,C*A).floor()},this.setDrawingBufferSize=function(O,K,ee){P=O,C=K,A=ee,t.width=Math.floor(O*ee),t.height=Math.floor(K*ee),this.setViewport(0,0,O,K)},this.getCurrentViewport=function(O){return O.copy(_)},this.getViewport=function(O){return O.copy(k)},this.setViewport=function(O,K,ee,te){O.isVector4?k.set(O.x,O.y,O.z,O.w):k.set(O,K,ee,te),oe.viewport(_.copy(k).multiplyScalar(A).round())},this.getScissor=function(O){return O.copy(G)},this.setScissor=function(O,K,ee,te){O.isVector4?G.set(O.x,O.y,O.z,O.w):G.set(O,K,ee,te),oe.scissor(M.copy(G).multiplyScalar(A).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(O){oe.setScissorTest(W=O)},this.setOpaqueSort=function(O){N=O},this.setTransparentSort=function(O){L=O},this.getClearColor=function(O){return O.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(O=!0,K=!0,ee=!0){let te=0;if(O){let j=!1;if(U!==null){let ye=U.texture.format;j=ye===vc||ye===xc||ye===gc}if(j){let ye=U.texture.type,Ae=ye===oi||ye===as||ye===br||ye===Er||ye===fc||ye===pc,De=Ne.getClearColor(),Ie=Ne.getClearAlpha(),Xe=De.r,Ye=De.g,Ve=De.b;Ae?(g[0]=Xe,g[1]=Ye,g[2]=Ve,g[3]=Ie,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Xe,x[1]=Ye,x[2]=Ve,x[3]=Ie,z.clearBufferiv(z.COLOR,0,x))}else te|=z.COLOR_BUFFER_BIT}K&&(te|=z.DEPTH_BUFFER_BIT),ee&&(te|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ne.dispose(),se.dispose(),Le.dispose(),de.dispose(),ze.dispose(),ke.dispose(),$.dispose(),we.dispose(),et.dispose(),ne.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",fi),_e.removeEventListener("sessionend",fu),ds.stop()};function be(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let O=ve.autoReset,K=Fe.enabled,ee=Fe.autoUpdate,te=Fe.needsUpdate,j=Fe.type;J(),ve.autoReset=O,Fe.enabled=K,Fe.autoUpdate=ee,Fe.needsUpdate=te,Fe.type=j}function xe(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ue(O){let K=O.target;K.removeEventListener("dispose",ue),Be(K)}function Be(O){Je(O),de.remove(O)}function Je(O){let K=de.get(O).programs;K!==void 0&&(K.forEach(function(ee){ne.releaseProgram(ee)}),O.isShaderMaterial&&ne.releaseShaderCache(O))}this.renderBufferDirect=function(O,K,ee,te,j,ye){K===null&&(K=he);let Ae=j.isMesh&&j.matrixWorld.determinant()<0,De=qp(O,K,ee,te,j);oe.setMaterial(te,Ae);let Ie=ee.index,Xe=1;if(te.wireframe===!0){if(Ie=F.getWireframeAttribute(ee),Ie===void 0)return;Xe=2}let Ye=ee.drawRange,Ve=ee.attributes.position,rt=Ye.start*Xe,xt=(Ye.start+Ye.count)*Xe;ye!==null&&(rt=Math.max(rt,ye.start*Xe),xt=Math.min(xt,(ye.start+ye.count)*Xe)),Ie!==null?(rt=Math.max(rt,0),xt=Math.min(xt,Ie.count)):Ve!=null&&(rt=Math.max(rt,0),xt=Math.min(xt,Ve.count));let Ot=xt-rt;if(Ot<0||Ot===1/0)return;we.setup(j,te,De,ee,Ie);let wt,yt=Re;if(Ie!==null&&(wt=H.get(Ie),yt=qe,yt.setIndex(wt)),j.isMesh)te.wireframe===!0?(oe.setLineWidth(te.wireframeLinewidth*He()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(j.isLine){let We=te.linewidth;We===void 0&&(We=1),oe.setLineWidth(We*He()),j.isLineSegments?yt.setMode(z.LINES):j.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else j.isPoints?yt.setMode(z.POINTS):j.isSprite&&yt.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,Dt=j._multiDrawCounts,ht=j._multiDrawCount,Ln=Ie?H.get(Ie).bytesPerElement:1,Js=de.get(te).currentProgram.getUniforms();for(let Dn=0;Dn<ht;Dn++)Js.setValue(z,"_gl_DrawID",Dn),yt.render(We[Dn]/Ln,Dt[Dn])}else if(j.isInstancedMesh)yt.renderInstances(rt,Ot,j.count);else if(ee.isInstancedBufferGeometry){let We=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Dt=Math.min(ee.instanceCount,We);yt.renderInstances(rt,Ot,Dt)}else yt.render(rt,Ot)};function Et(O,K,ee){O.transparent===!0&&O.side===$t&&O.forceSinglePass===!1?(O.side=tn,O.needsUpdate=!0,na(O,K,ee),O.side=Li,O.needsUpdate=!0,na(O,K,ee),O.side=$t):na(O,K,ee)}this.compile=function(O,K,ee=null){ee===null&&(ee=O),p=Le.get(ee),p.init(K),b.push(p),ee.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),O!==ee&&O.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let te=new Set;return O.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){let De=ye[Ae];Et(De,ee,j),te.add(De)}else Et(ye,ee,j),te.add(ye)}),p=b.pop(),te},this.compileAsync=function(O,K,ee=null){let te=this.compile(O,K,ee);return new Promise(j=>{function ye(){if(te.forEach(function(Ae){de.get(Ae).currentProgram.isReady()&&te.delete(Ae)}),te.size===0){j(O);return}setTimeout(ye,10)}re.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ft=null;function Si(O){ft&&ft(O)}function fi(){ds.stop()}function fu(){ds.start()}let ds=new pf;ds.setAnimationLoop(Si),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(O){ft=O,_e.setAnimationLoop(O),O===null?ds.stop():ds.start()},_e.addEventListener("sessionstart",fi),_e.addEventListener("sessionend",fu),this.render=function(O,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(K),K=_e.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,K,U),p=Le.get(O,b.length),p.init(K),b.push(p),Y.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X.setFromProjectionMatrix(Y,ii,K.reversedDepth),q=this.localClippingEnabled,Z=me.init(this.clippingPlanes,q),m=se.get(O,v.length),m.init(),v.push(m),_e.enabled===!0&&_e.isPresenting===!0){let ye=y.xr.getDepthSensingMesh();ye!==null&&Ml(ye,K,-1/0,y.sortObjects)}Ml(O,K,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(N,L),Me=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Me&&Ne.addToRenderList(m,O),this.info.render.frame++,Z===!0&&me.beginShadows();let ee=p.state.shadowsArray;Fe.render(ee,O,K),Z===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let ye=K.cameras;if(j.length>0)for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];mu(te,j,O,Ie)}Me&&Ne.render(O);for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];pu(m,O,Ie,Ie.viewport)}}else j.length>0&&mu(te,j,O,K),Me&&Ne.render(O),pu(m,O,K);U!==null&&D===0&&(fe.updateMultisampleRenderTarget(U),fe.updateRenderTargetMipmap(U)),O.isScene===!0&&O.onAfterRender(y,O,K),we.resetDefaultState(),R=-1,E=null,b.pop(),b.length>0?(p=b[b.length-1],Z===!0&&me.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ml(O,K,ee,te){if(O.visible===!1)return;if(O.layers.test(K.layers)){if(O.isGroup)ee=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(K);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||X.intersectsSprite(O)){te&&ie.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Y);let Ae=$.update(O),De=O.material;De.visible&&m.push(O,Ae,De,ee,ie.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||X.intersectsObject(O))){let Ae=$.update(O),De=O.material;if(te&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ie.copy(O.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ie.copy(Ae.boundingSphere.center)),ie.applyMatrix4(O.matrixWorld).applyMatrix4(Y)),Array.isArray(De)){let Ie=Ae.groups;for(let Xe=0,Ye=Ie.length;Xe<Ye;Xe++){let Ve=Ie[Xe],rt=De[Ve.materialIndex];rt&&rt.visible&&m.push(O,Ae,rt,ee,ie.z,Ve)}}else De.visible&&m.push(O,Ae,De,ee,ie.z,null)}}let ye=O.children;for(let Ae=0,De=ye.length;Ae<De;Ae++)Ml(ye[Ae],K,ee,te)}function pu(O,K,ee,te){let j=O.opaque,ye=O.transmissive,Ae=O.transparent;p.setupLightsView(ee),Z===!0&&me.setGlobalState(y.clippingPlanes,ee),te&&oe.viewport(_.copy(te)),j.length>0&&ta(j,K,ee),ye.length>0&&ta(ye,K,ee),Ae.length>0&&ta(Ae,K,ee),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function mu(O,K,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Tn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?yi:oi,minFilter:Lt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ye=p.state.transmissionRenderTarget[te.id],Ae=te.viewport||_;ye.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Ie=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(ye),y.getClearColor(I),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Me&&Ne.render(ee);let Ye=y.toneMapping;y.toneMapping=Oi;let Ve=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),Z===!0&&me.setGlobalState(y.clippingPlanes,te),ta(O,ee,te),fe.updateMultisampleRenderTarget(ye),fe.updateRenderTargetMipmap(ye),re.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let xt=0,Ot=K.length;xt<Ot;xt++){let wt=K[xt],yt=wt.object,We=wt.geometry,Dt=wt.material,ht=wt.group;if(Dt.side===$t&&yt.layers.test(te.layers)){let Ln=Dt.side;Dt.side=tn,Dt.needsUpdate=!0,gu(yt,ee,te,We,Dt,ht),Dt.side=Ln,Dt.needsUpdate=!0,rt=!0}}rt===!0&&(fe.updateMultisampleRenderTarget(ye),fe.updateRenderTargetMipmap(ye))}y.setRenderTarget(De,Ie,Xe),y.setClearColor(I,B),Ve!==void 0&&(te.viewport=Ve),y.toneMapping=Ye}function ta(O,K,ee){let te=K.isScene===!0?K.overrideMaterial:null;for(let j=0,ye=O.length;j<ye;j++){let Ae=O[j],De=Ae.object,Ie=Ae.geometry,Xe=Ae.group,Ye=Ae.material;Ye.allowOverride===!0&&te!==null&&(Ye=te),De.layers.test(ee.layers)&&gu(De,K,ee,Ie,Ye,Xe)}}function gu(O,K,ee,te,j,ye){O.onBeforeRender(y,K,ee,te,j,ye),O.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),j.onBeforeRender(y,K,ee,te,O,ye),j.transparent===!0&&j.side===$t&&j.forceSinglePass===!1?(j.side=tn,j.needsUpdate=!0,y.renderBufferDirect(ee,K,te,j,O,ye),j.side=Li,j.needsUpdate=!0,y.renderBufferDirect(ee,K,te,j,O,ye),j.side=$t):y.renderBufferDirect(ee,K,te,j,O,ye),O.onAfterRender(y,K,ee,te,j,ye)}function na(O,K,ee){K.isScene!==!0&&(K=he);let te=de.get(O),j=p.state.lights,ye=p.state.shadowsArray,Ae=j.state.version,De=ne.getParameters(O,j.state,ye,K,ee),Ie=ne.getProgramCacheKey(De),Xe=te.programs;te.environment=O.isMeshStandardMaterial?K.environment:null,te.fog=K.fog,te.envMap=(O.isMeshStandardMaterial?ke:ze).get(O.envMap||te.environment),te.envMapRotation=te.environment!==null&&O.envMap===null?K.environmentRotation:O.envMapRotation,Xe===void 0&&(O.addEventListener("dispose",ue),Xe=new Map,te.programs=Xe);let Ye=Xe.get(Ie);if(Ye!==void 0){if(te.currentProgram===Ye&&te.lightsStateVersion===Ae)return vu(O,De),Ye}else De.uniforms=ne.getUniforms(O),O.onBeforeCompile(De,y),Ye=ne.acquireProgram(De,Ie),Xe.set(Ie,Ye),te.uniforms=De.uniforms;let Ve=te.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ve.clippingPlanes=me.uniform),vu(O,De),te.needsLights=Zp(O),te.lightsStateVersion=Ae,te.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.lightProbe.value=j.state.probe,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.directionalShadowMap.value=j.state.directionalShadowMap,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotShadowMap.value=j.state.spotShadowMap,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMap.value=j.state.pointShadowMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=Ye,te.uniformsList=null,Ye}function xu(O){if(O.uniformsList===null){let K=O.currentProgram.getUniforms();O.uniformsList=Ar.seqWithValue(K.seq,O.uniforms)}return O.uniformsList}function vu(O,K){let ee=de.get(O);ee.outputColorSpace=K.outputColorSpace,ee.batching=K.batching,ee.batchingColor=K.batchingColor,ee.instancing=K.instancing,ee.instancingColor=K.instancingColor,ee.instancingMorph=K.instancingMorph,ee.skinning=K.skinning,ee.morphTargets=K.morphTargets,ee.morphNormals=K.morphNormals,ee.morphColors=K.morphColors,ee.morphTargetsCount=K.morphTargetsCount,ee.numClippingPlanes=K.numClippingPlanes,ee.numIntersection=K.numClipIntersection,ee.vertexAlphas=K.vertexAlphas,ee.vertexTangents=K.vertexTangents,ee.toneMapping=K.toneMapping}function qp(O,K,ee,te,j){K.isScene!==!0&&(K=he),fe.resetTextureUnits();let ye=K.fog,Ae=te.isMeshStandardMaterial?K.environment:null,De=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:bs,Ie=(te.isMeshStandardMaterial?ke:ze).get(te.envMap||Ae),Xe=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ye=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ve=!!ee.morphAttributes.position,rt=!!ee.morphAttributes.normal,xt=!!ee.morphAttributes.color,Ot=Oi;te.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ot=y.toneMapping);let wt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,yt=wt!==void 0?wt.length:0,We=de.get(te),Dt=p.state.lights;if(Z===!0&&(q===!0||O!==E)){let xn=O===E&&te.id===R;me.setState(te,O,xn)}let ht=!1;te.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Dt.state.version||We.outputColorSpace!==De||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Ie||te.fog===!0&&We.fog!==ye||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==me.numPlanes||We.numIntersection!==me.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==Ye||We.morphTargets!==Ve||We.morphNormals!==rt||We.morphColors!==xt||We.toneMapping!==Ot||We.morphTargetsCount!==yt)&&(ht=!0):(ht=!0,We.__version=te.version);let Ln=We.currentProgram;ht===!0&&(Ln=na(te,K,j));let Js=!1,Dn=!1,Xr=!1,Ut=Ln.getUniforms(),Gn=We.uniforms;if(oe.useProgram(Ln.program)&&(Js=!0,Dn=!0,Xr=!0),te.id!==R&&(R=te.id,Dn=!0),Js||E!==O){oe.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Ut.setValue(z,"projectionMatrix",O.projectionMatrix),Ut.setValue(z,"viewMatrix",O.matrixWorldInverse);let Sn=Ut.map.cameraPosition;Sn!==void 0&&Sn.setValue(z,Q.setFromMatrixPosition(O.matrixWorld)),ae.logarithmicDepthBuffer&&Ut.setValue(z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ut.setValue(z,"isOrthographic",O.isOrthographicCamera===!0),E!==O&&(E=O,Dn=!0,Xr=!0)}if(j.isSkinnedMesh){Ut.setOptional(z,j,"bindMatrix"),Ut.setOptional(z,j,"bindMatrixInverse");let xn=j.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ut.setValue(z,"boneTexture",xn.boneTexture,fe))}j.isBatchedMesh&&(Ut.setOptional(z,j,"batchingTexture"),Ut.setValue(z,"batchingTexture",j._matricesTexture,fe),Ut.setOptional(z,j,"batchingIdTexture"),Ut.setValue(z,"batchingIdTexture",j._indirectTexture,fe),Ut.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Ut.setValue(z,"batchingColorTexture",j._colorsTexture,fe));let Wn=ee.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ge.update(j,ee,Ln),(Dn||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,Ut.setValue(z,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Gn.envMap.value=Ie,Gn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&K.environment!==null&&(Gn.envMapIntensity.value=K.environmentIntensity),Dn&&(Ut.setValue(z,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&Yp(Gn,Xr),ye&&te.fog===!0&&pe.refreshFogUniforms(Gn,ye),pe.refreshMaterialUniforms(Gn,te,A,C,p.state.transmissionRenderTarget[O.id]),Ar.upload(z,xu(We),Gn,fe)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ar.upload(z,xu(We),Gn,fe),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ut.setValue(z,"center",j.center),Ut.setValue(z,"modelViewMatrix",j.modelViewMatrix),Ut.setValue(z,"normalMatrix",j.normalMatrix),Ut.setValue(z,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let xn=te.uniformsGroups;for(let Sn=0,bl=xn.length;Sn<bl;Sn++){let fs=xn[Sn];et.update(fs,Ln),et.bind(fs,Ln)}}return Ln}function Yp(O,K){O.ambientLightColor.needsUpdate=K,O.lightProbe.needsUpdate=K,O.directionalLights.needsUpdate=K,O.directionalLightShadows.needsUpdate=K,O.pointLights.needsUpdate=K,O.pointLightShadows.needsUpdate=K,O.spotLights.needsUpdate=K,O.spotLightShadows.needsUpdate=K,O.rectAreaLights.needsUpdate=K,O.hemisphereLights.needsUpdate=K}function Zp(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(O,K,ee){let te=de.get(O);te.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),de.get(O.texture).__webglTexture=K,de.get(O.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,K){let ee=de.get(O);ee.__webglFramebuffer=K,ee.__useDefaultFramebuffer=K===void 0};let Jp=z.createFramebuffer();this.setRenderTarget=function(O,K=0,ee=0){U=O,T=K,D=ee;let te=!0,j=null,ye=!1,Ae=!1;if(O){let Ie=de.get(O);if(Ie.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(z.FRAMEBUFFER,null),te=!1;else if(Ie.__webglFramebuffer===void 0)fe.setupRenderTarget(O);else if(Ie.__hasExternalTextures)fe.rebindTextures(O,de.get(O.texture).__webglTexture,de.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ve=O.depthTexture;if(Ie.__boundDepthTexture!==Ve){if(Ve!==null&&de.has(Ve)&&(O.width!==Ve.image.width||O.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(O)}}let Xe=O.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ae=!0);let Ye=de.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ye[K])?j=Ye[K][ee]:j=Ye[K],ye=!0):O.samples>0&&fe.useMultisampledRTT(O)===!1?j=de.get(O).__webglMultisampledFramebuffer:Array.isArray(Ye)?j=Ye[ee]:j=Ye,_.copy(O.viewport),M.copy(O.scissor),w=O.scissorTest}else _.copy(k).multiplyScalar(A).floor(),M.copy(G).multiplyScalar(A).floor(),w=W;if(ee!==0&&(j=Jp),oe.bindFramebuffer(z.FRAMEBUFFER,j)&&te&&oe.drawBuffers(O,j),oe.viewport(_),oe.scissor(M),oe.setScissorTest(w),ye){let Ie=de.get(O.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie.__webglTexture,ee)}else if(Ae){let Ie=K;for(let Xe=0;Xe<O.textures.length;Xe++){let Ye=de.get(O.textures[Xe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,ee,Ie)}}else if(O!==null&&ee!==0){let Ie=de.get(O.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,ee)}R=-1},this.readRenderTargetPixels=function(O,K,ee,te,j,ye,Ae,De=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=de.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){oe.bindFramebuffer(z.FRAMEBUFFER,Ie);try{let Xe=O.textures[De],Ye=Xe.format,Ve=Xe.type;if(!ae.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=O.width-te&&ee>=0&&ee<=O.height-j&&(O.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(K,ee,te,j,Oe.convert(Ye),Oe.convert(Ve),ye))}finally{let Xe=U!==null?de.get(U).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(O,K,ee,te,j,ye,Ae,De=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=de.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(K>=0&&K<=O.width-te&&ee>=0&&ee<=O.height-j){oe.bindFramebuffer(z.FRAMEBUFFER,Ie);let Xe=O.textures[De],Ye=Xe.format,Ve=Xe.type;if(!ae.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),O.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(K,ee,te,j,Oe.convert(Ye),Oe.convert(Ve),0);let xt=U!==null?de.get(U).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,xt);let Ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bd(z,Ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.deleteBuffer(rt),z.deleteSync(Ot),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,K=null,ee=0){let te=Math.pow(2,-ee),j=Math.floor(O.image.width*te),ye=Math.floor(O.image.height*te),Ae=K!==null?K.x:0,De=K!==null?K.y:0;fe.setTexture2D(O,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,Ae,De,j,ye),oe.unbindTexture()};let $p=z.createFramebuffer(),Kp=z.createFramebuffer();this.copyTextureToTexture=function(O,K,ee=null,te=null,j=0,ye=null){ye===null&&(j!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=j,j=0):ye=0);let Ae,De,Ie,Xe,Ye,Ve,rt,xt,Ot,wt=O.isCompressedTexture?O.mipmaps[ye]:O.image;if(ee!==null)Ae=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,Ie=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,Ye=ee.min.y,Ve=ee.isBox3?ee.min.z:0;else{let Wn=Math.pow(2,-j);Ae=Math.floor(wt.width*Wn),De=Math.floor(wt.height*Wn),O.isDataArrayTexture?Ie=wt.depth:O.isData3DTexture?Ie=Math.floor(wt.depth*Wn):Ie=1,Xe=0,Ye=0,Ve=0}te!==null?(rt=te.x,xt=te.y,Ot=te.z):(rt=0,xt=0,Ot=0);let yt=Oe.convert(K.format),We=Oe.convert(K.type),Dt;K.isData3DTexture?(fe.setTexture3D(K,0),Dt=z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(fe.setTexture2DArray(K,0),Dt=z.TEXTURE_2D_ARRAY):(fe.setTexture2D(K,0),Dt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment);let ht=z.getParameter(z.UNPACK_ROW_LENGTH),Ln=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Js=z.getParameter(z.UNPACK_SKIP_PIXELS),Dn=z.getParameter(z.UNPACK_SKIP_ROWS),Xr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve);let Ut=O.isDataArrayTexture||O.isData3DTexture,Gn=K.isDataArrayTexture||K.isData3DTexture;if(O.isDepthTexture){let Wn=de.get(O),xn=de.get(K),Sn=de.get(Wn.__renderTarget),bl=de.get(xn.__renderTarget);oe.bindFramebuffer(z.READ_FRAMEBUFFER,Sn.__webglFramebuffer),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,bl.__webglFramebuffer);for(let fs=0;fs<Ie;fs++)Ut&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(O).__webglTexture,j,Ve+fs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(K).__webglTexture,ye,Ot+fs)),z.blitFramebuffer(Xe,Ye,Ae,De,rt,xt,Ae,De,z.DEPTH_BUFFER_BIT,z.NEAREST);oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||O.isRenderTargetTexture||de.has(O)){let Wn=de.get(O),xn=de.get(K);oe.bindFramebuffer(z.READ_FRAMEBUFFER,$p),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Kp);for(let Sn=0;Sn<Ie;Sn++)Ut?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,j,Ve+Sn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,j),Gn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xn.__webglTexture,ye,Ot+Sn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xn.__webglTexture,ye),j!==0?z.blitFramebuffer(Xe,Ye,Ae,De,rt,xt,Ae,De,z.COLOR_BUFFER_BIT,z.NEAREST):Gn?z.copyTexSubImage3D(Dt,ye,rt,xt,Ot+Sn,Xe,Ye,Ae,De):z.copyTexSubImage2D(Dt,ye,rt,xt,Xe,Ye,Ae,De);oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Gn?O.isDataTexture||O.isData3DTexture?z.texSubImage3D(Dt,ye,rt,xt,Ot,Ae,De,Ie,yt,We,wt.data):K.isCompressedArrayTexture?z.compressedTexSubImage3D(Dt,ye,rt,xt,Ot,Ae,De,Ie,yt,wt.data):z.texSubImage3D(Dt,ye,rt,xt,Ot,Ae,De,Ie,yt,We,wt):O.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,rt,xt,Ae,De,yt,We,wt.data):O.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,rt,xt,wt.width,wt.height,yt,wt.data):z.texSubImage2D(z.TEXTURE_2D,ye,rt,xt,Ae,De,yt,We,wt);z.pixelStorei(z.UNPACK_ROW_LENGTH,ht),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ln),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Js),z.pixelStorei(z.UNPACK_SKIP_ROWS,Dn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xr),ye===0&&K.generateMipmaps&&z.generateMipmap(Dt),oe.unbindTexture()},this.initRenderTarget=function(O){de.get(O).__webglFramebuffer===void 0&&fe.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?fe.setTextureCube(O,0):O.isData3DTexture?fe.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?fe.setTexture2DArray(O,0):fe.setTexture2D(O,0),oe.unbindTexture()},this.resetState=function(){T=0,D=0,U=null,oe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function ny(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=u=>u*u*(3-2*u),o=u=>Math.min(255,Math.max(0,Math.round(u*255))),a=new Float32Array(512),l=new Uint16Array(512);for(let u=4,h=.23;u<=512;u*=2,h*=.74){let f=new Float32Array(u*u);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let g=d*u/512;l[d]=Math.floor(g),a[d]=r(g-l[d])}for(let d=0;d<512;++d){let g=l[d]*u,x=(g+u)%f.length,m=a[d];for(let p=0;p<512;++p){let v=l[p],b=v+1&u-1,y=a[p],S=f[g+v]*(1-y)+f[g+b]*y,T=f[x+v]*(1-y)+f[x+b]*y;e[d*512+p]+=h*(S+(T-S)*m)}}}for(let u=0;u<e.length;++u){t[u*4]=o(e[u]+.5);let h=u+41&511,f=Math.floor(u/512)+173&511;t[u*4+1]=o(e[f*512+h]+.5),t[u*4+2]=o(s()),t[u*4+3]=o(s())}let c=new Vt(t,512,512);return c.wrapS=c.wrapT=St,c.magFilter=_t,c.minFilter=Lt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var iy=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,sy=`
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
`;function el(i){let e={weather:{value:ny()},seconds:{value:0}},t=new Te(new Mt(2,2),new At({uniforms:e,vertexShader:iy,fragmentShader:sy,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function mt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ze,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=yf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=yf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function yf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new it(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Hi=Math.PI*2,Ir=461329,Ho=1579814,Gh=662328,tl=1127786,fn=15115087,li=16764291,ci=9391138,ko=4275002,nl=2301730,zo=15125937;function Hs(i){let e=new Map;function t(l,c,u,h=0,f=0,d=0){let g=u.index?u.toNonIndexed():u;g.translate(h,f,d);let x=g.attributes.position,m=new Ue(c),p=new Float32Array(x.count*3),v=new Float32Array(x.count*2);for(let b=0;b<x.count;b++)m.toArray(p,3*b),v[b*2]=(x.getX(b)+x.getZ(b)*.38)/95,v[b*2+1]=(x.getY(b)+x.getZ(b)*.19)/95;g.setAttribute("color",new it(p,3)),g.setAttribute("uv",new it(v,2)),e.has(l)||e.set(l,[]),e.get(l).push(g)}function n(l,c,u,h,f,d){let g=new It(u.map(([x,m])=>new ce(x,m)));t(l,c,new Jt(g,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,h-f-d)}function s(l,c,u,h,f=8){let d=new Rn(u.map(g=>new V(...g)));t(l,c,new Bn(d,(u.length-1)*5,h,f))}function r(l,c,u,h,f,d,g,x=d,m=40){let p=new dt(d,x,g,m).rotateX(Math.PI/2);t(l,c,p,u,h,f-g/2)}function o(l,c,u,h,f,d,g){t(l,c,new Pt(d,g,8,d>25?56:28),u,h,f)}function a(l=!1){for(let[c,u]of e){let h=mt(u),f=new Te(h,c);if(i.add(f),l){let d=f.clone();d.scale.x=-1,i.add(d)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function Mf(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new en(t);return s.colorSpace=vt,s.anisotropy=4,s}function ry(){let i=Mf(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let l=a*Hi/16,c=a%2?22:32;t.lineTo(r+Math.cos(l)*c,o+Math.sin(l)*c)}t.stroke()}});i.wrapS=i.wrapT=St;let e=(t,n,s)=>new Ge({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new lt({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new lt({vertexColors:!0})}}function bf(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let l=[];for(let u=0;u<8;u++){let h=u*Hi/8,f=h+(a?1:-1)*Hi/16,d=r*(u%2?.74:1),g=[d*Math.cos(h),d*Math.sin(h),0],x=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];l.push(0,0,r*.26,...a?g:x,...a?x:g)}let c=new Ze;c.setAttribute("position",new Ee(l,3)),c.computeVertexNormals(),o&&c.applyQuaternion(o),i.cast(e,a?li:fn,c,t,n,s)}}function oy(i,{metal:e,shell:t,edge:n}){let s=Hs(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Ss(r(x).map(([m,p])=>new ce(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],l=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],c=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,v]of[[a,-27,Gh,7],[l,-15,zo,7]]){let b=o(x);s.plate(t,p,[...b,[-b[0][0],-1500],[b[0][0],-1500]],m,16,v)}let u=o(l).map(([x,m])=>[x*.944,m-12]);s.plate(t,Ho,[...u,[980,-1300],[-980,-1300]],0,21,5);let h=o(c).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...h,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,v,b,y]of[[a,0,-22,10,Ir,t],[a,4,-14,2.7,li,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,ci,e],[l,3,-9,3.4,fn,e],[l,5,-7,1.25,li,e],[c,4,6,4,Ho,e],[c,0,9,1.1,ci,e]])s.wire(y,b,r(x).map(([S,T])=>[S,T+m,p]),v);s.wire(e,fn,r(l).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let f=Hs(i),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,Gh,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,v,b]of[[24,-29,25,Ho,t],[15,-14,13,ci,e],[10,-8,8,zo,t],[1,-5,3,li,e],[0,-2,1,10344186,n],[20,-4,2,fn,e],[39,-9,4,ci,e]])f.wire(b,v,d.map(([y,S],T)=>[y+x*Math.min(1,T/3),S,m-(T===0?32:0)]),p);f.wire(e,ci,g.map(([x,m])=>[x+18,m,-17]),12),f.wire(e,li,g.map(([x,m])=>[x+16,m,-6]),3),f.wire(e,fn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,fn,702,-71,0,4,8,5,12),f.finish(!0)}function _f(i){let e=i==="attitude",t=i==="trim",n=Mf(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let l=s.createLinearGradient(0,0,0,248);l.addColorStop(0,"#483121"),l.addColorStop(.32,"#1c1b22"),l.addColorStop(1,"#040811"),s.fillStyle=l,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let c=-3;c<=3;c++){if(!c)continue;let u=c%2?34:74;s.fillRect(-u/2,52*c,u,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,Hi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let l=0;l<o;l++){let c=l*Hi/o,u=l%(e?3:5)===0;!e&&l>25&&l<35||(s.fillStyle=u?"#ffd486":"#d99b50",s.save(),s.rotate(c),s.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),s.restore(),!e&&u&&s.fillText(String((l+25)%60/5*(i==="brake"?10:1)),176*Math.sin(c),-176*Math.cos(c)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new lt({map:n,color:new Ue(1.65,1.65,1.65)})}function ay(i,{metal:e,shell:t,edge:n,lamp:s}){let r=Hs(i),o=_f("trim");function a(p,v,b,y){r.disc(t,Ir,v,b,7,y+7,9,y+10),r.disc(e,ci,v,b,12,y+4,6,y+7),r.rim(e,li,v,b,12,y+3,2.3),r.rim(e,Ir,v,b,13,y,1.55);let S=new Te(new Es(y,64),p==="trim"?o:_f(p));return S.position.set(v,b,12.5),i.add(S),S}let l=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,fn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let c=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let v of[76,217])for(let b of[v===76?-155:-172,-265])r.disc(e,ci,p*v,b,5,4.3,5,5,12),r.disc(e,Ir,p*v,b,5.4,2,1,2,6)}r.finish();let h=new st,f=Hs(h);f.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,li,0,0,4,4,3,5,16),f.finish();let d=h.clone();h.position.copy(c.position),d.position.copy(u.position),i.add(h,d);let g=Hs(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,ci,x,12,18,5),g.plate(e,li,x,14,5,3),g.plate(t,Ho,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,fn,m,12,16,5),g.plate(t,tl,m,14,4,2);for(let p=0;p<3;p++){let v=364+28*p;g.disc(e,Ir,v,-313,19,12,4,13,24),g.rim(e,fn,v,-313,19,9.5,1.8),g.cast(s,16777215,new Ht(8,16,10).scale(1,1,.49),v,-313,19)}for(let[p,v,b]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Ir,p,v,b+2,20,3,21),g.disc(e,ci,p,v,b+12,16,10,18);for(let y=0;y<20;y++){let S=Hi*y/20;g.cast(e,fn,new $e(1.6,1.6,9).rotateZ(S),p+16.6*Math.cos(S),v+16.6*Math.sin(S),b+7)}g.rim(e,li,p,v,b+12,15.5,1.4),g.disc(e,fn,p,v,b+12.5,14.3,2),g.wire(e,ci,[[p-5,v+12,b+13],[p-2,v+5,b+13]],1)}return g.finish(!0),{needle:h,second:d,horizon:l}}function cy(i,{glove:e,metal:t}){let n=new V(278,42,10),s=new V(.61,-.51,.67).normalize(),r=new V(-.46,.65,.86).projectOnPlane(s).normalize(),o=new V().crossVectors(s,r),a=new Ke().makeBasis(o,s,r).setPosition(n),l=(m,p,v=0)=>new V(Math.sin(v)*p,m,Math.cos(v)*p).applyMatrix4(a);function c(m,p,v,b=0,y=Hi){let S=v.map(([D,U])=>new ce(U,D)),T=new ri(S,Math.ceil(32*y/Hi),b,y);i.cast(m,p,T.applyMatrix4(a))}let u=(m,p,v)=>i.wire(t,fn,m.map(([b,y])=>l(b,y,p).toArray()),v,6);c(e,ko,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];c(e,zo,f,-.44,.97);for(let m of[-.44,.53])u(f,m,1.25);c(e,zo,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),c(e,Gh,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])c(t,fn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=l(103,50.5);bf(i,t,d.x,d.y,d.z,14,new Qt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];c(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,v=213+m*4,b=[12.8,13,12.2,10.5][m],y=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[v+5,p-1,-22],[v,p-4,-7],[v+4,p-8,7]];i.wire(e,nl,y,b,12),i.cast(e,ko,new Ht(b,12,8).scale(1,.98,1.2),...y[5]),i.wire(e,ko,y.slice(1,5),b+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,nl,x,16,14),i.wire(e,ko,x.slice(1,4),17.2,14),i.cast(e,ko,new Ht(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function ly(i,e){let{shell:t,glove:n,metal:s}=e,r=Hs(i);r.plate(t,Ho,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,ci,0,0,7,59,41,56),r.disc(t,tl,0,0,21,51,15,60),r.rim(s,fn,0,0,21,48.5,4.4),r.disc(n,nl,0,0,22,44,6),r.rim(s,li,0,0,22,43,1.3),bf(r,s,0,0,23,32),r.finish();let o=Hs(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,nl,a,2,20,9),o.plate(s,fn,a,8,5,5),o.plate(t,tl,a,10,3,2);let l=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,fn,l,13,3,3),o.plate(n,7558212,l,15,3,1),o.wire(n,zo,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,li,new Ht(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,tl,new Ht(20,24,12).scale(1,.42,.76),234,98,-2),cy(o,e),o.finish(!0)}function Ef(i){let e=new st;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new st;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=ry();oy(e,n);let s=ay(e,n);ly(t,n),i.add(e);function r(o,a,l){let c=ot.clamp(a,-1,1);t.rotation.z=-.245*c,s.horizon.rotation.z=.38*c,s.needle.rotation.z=(l?-1:1)*Hi*25/60,s.second.rotation.z=2.09-.78*Math.abs(c)+(l?.024*Math.sin(o*4):0),l?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Pr=Math.PI*2,Go=(i,e,t)=>new V(i,e,t),zi=(i,e=.54,t=.31)=>new Ge({color:i,metalness:e,roughness:t}),Vo=i=>new lt({color:i,toneMapped:!1}),Wh=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Wo(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function hy(i,e,t){let[n,s,r]=Wh[e],o=[],a=[],l=[],c=[],u=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),h=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=u.length-1;for(let x=0;x<=f;x++){let m=x/f,p=Wo(n,m),v=Wo(s,m),b=Wo(r,m),y=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let S=0;S<=d;S++){let T=u[S],D=S>10?-.16:.24,U=(v-b)*(D*Math.sin(Math.PI*T)-.11*T);t&&new Ue(h[S]).toArray(c,c.length);let R=o.length/3;if(o.push(i*p,ot.lerp(v,b,T),y+U),a.push(m,T),x<f&&S<d){let E=R+d+1;l.push(R,R+1,E,E,R+1,E+1)}}}let g=new Ze;return g.setAttribute("position",new Ee(o,3)),g.setAttribute("uv",new Ee(a,2)),t&&g.setAttribute("color",new Ee(c,3)),g.setIndex(l),g.computeVertexNormals(),g}function uy(){return new At({transparent:!0,depthWrite:!1,side:$t,forceSinglePass:!0,vertexShader:`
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
      }`})}function dy(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],l=new it(new Float32Array(120*o.length*3),3);l.setUsage(Bo);let c=[],u=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let v=c.length/3,b=v+o.length,y=new Ue(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));c.push(y.r,y.g,y.b),m<14&&p<o.length-1&&u.push(v,b,v+1,v+1,b,b+1)}let h=new Ze;h.setIndex(u),h.setAttribute("position",l),h.setAttribute("color",new Ee(c,3)),h.boundingSphere=new gi(Go(0,0,0),.36);let f=zi(16777215,.61,.37);f.side=$t,f.vertexColors=!0;let d=new Te(h,f);d.position.set(e,t,.099),i.add(d);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:ot.lerp(g,x,m);let p=0;for(let v=0;v<8;v++)for(let b=0;b<=14;b++){let y=ot.lerp(g,.34,b/14),S=n*(2.5*(y-g)+.65*(y-.34));for(let T of o){let D=S+(v+T)*Pr/8;l.setXYZ(p++,y*Math.cos(D),y*Math.sin(D),.026*y*Math.sin(T*Math.PI))}}l.needsUpdate=!0,h.computeVertexNormals()}}function fy(){let i=[];for(let e of[-1,1])Wh.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),l=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;i.push({x:e*Wo(t,a),y:Wo(n,a),z:l-1.6,sign:e,feather:s,t:a})}});return i}function il(i,{exterior:e=!1}={}){let t=new st;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=zi(15050586,.64,.25),s=zi(16766352,.57,.24),r=zi(861258,.38),o=zi(730197,.29,.23),a=e?new Ge({vertexColors:!0,side:$t,metalness:.39,roughness:.3}):uy(),l=zi(11033639,.64,.27),c=zi(2372426),u=zi(530216),h=zi(12364945,.45),f=Vo(9304319),d=Vo(16759637),g=Vo(4959187),x=new Map;function m(E,_,M,w,I,B=0,P=0){_.rotateX(P).rotateZ(B).translate(M,w,I),x.has(E)||x.set(E,[]),_.index||_.setIndex(Array.from({length:_.attributes.position.count},(C,A)=>A)),x.get(E).push(_)}let p=(E,_,M,w,...I)=>m(E,new $e(_,M,w),...I),v=(E,_,M,w,I,B,P=!1)=>m(E,new Pt(_,M,6,_>.5?96:_>.2?64:20),w,I,B,0,P?Math.PI/2:0),b=(E,_,M,w)=>m(E,new dt(_,_,M,128),0,w,0);function y(E,_,M){let w=new Rn(_);m(E,new Bn(w,Math.max(4,_.length),M,5,!1),0,0,0)}function S(E,_,M,w,I){m(E,new Jt(_,{depth:w,bevelEnabled:I>0,bevelSegments:2,bevelThickness:I,bevelSize:I}),0,0,M)}if(!e){b(u,1.6,.085,.0425),b(n,1.571,.025,.095),b(c,1.54,.188,.201),b(n,1.552,.035,.311),b(r,1.523,.045,.35),b(u,1.42,.045,.369),b(c,1.025,.016,.397);for(let[_,M,w,I]of[[1.581,.009,.083,d],[1.539,.012,.26,u],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,n]])v(I,_,M,0,w,0,!0);for(let _=0;_<64;_++){let M=Pr*_/64,w=Math.sin(M),I=Math.cos(M),B=new $e(.018,.008,_%4?.05:.175);m(_%4?c:n,B.rotateY(M),w*1.245,.393,I*1.245),!(_%4)&&(m(u,new $e(.29,.122,.035).rotateY(M),w*1.54,.184,I*1.54),m(d,new $e(.21,.028,.015).rotateY(M),w*1.56,.183,I*1.56))}b(r,.21,.044,.426),v(f,.144,.01,0,.45,0,!0),m(f,new dt(.007,.025,.185,16),0,.539,0);let E=Vo(7659519);E.transparent=!0,E.depthWrite=!1,E.opacity=.33,m(E,new dt(.004,.012,.632,12),0,.91,0),v(f,.974,.008,0,.417,0,!0),v(g,.484,.005,0,.419,0,!0),v(l,1.538,.014,0,.28,0,!0),v(s,1.52,.009,0,.365,0,!0)}function T(E,_,M,w,I=.004){let B=new It(_.map(([P,C])=>new ce(P,C)));B.closePath(),S(E,B,M,w,I)}T(c,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),T(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),T(u,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),T(l,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),T(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),T(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let E of[-1,1]){T(E<0?h:c,[[0,1.27],[E*.045,1.782],[0,1.756]],.15,.014);for(let _=0;_<4;_++){let M=1.889+_*.084;y(_%2?n:s,[Go(0,M-.044,.213),Go(E*.052,M,.213),Go(0,M+.044,.213)],.005),p(n,.062,.006,.009,E*.041,M,.212,E*.81)}}p(s,.008,.34,.009,0,2.016,.214);let D=[];for(let E of[-1,1]){let A=function(X,Z,q,Y,Q,ie){let he=[[Z,Y+ie],[Z+ie,Y],[q-ie,Y],[q,Y+ie],[q,Q-ie],[q-ie,Q],[Z+ie,Q],[Z,Q-ie],[Z,Y+ie]].map(([Me,He])=>new ce(Me,He));m(X,new ri(he,72),_,M,0,0,Math.PI/2)};for(let X=Wh.length-1;X>=0;X--)m(a,hy(E,X,e),0,0,0);let _=E*.732,M=2.511,w=Math.atan(.57)*E,I=X=>1.867+.57*X,B=(X,Z,...q)=>T(X,Z.map(([Y,Q])=>[E*Y,Q]),...q);B(c,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),B(l,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),B(h,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,E*.267,2.17,.077,E*.384),p(u,.153,.05,.012,E*.267,2.17,.096,E*.384);for(let X=-3;X<=3;X++){let Z=.267+X*.019;p(s,.005,.044,.006,E*Z,2.17+(Z-.267)*.404,.105,-E*.36)}let P=Vo(8843263),C=(X,Z,q,Y,Q=0)=>p(X,1.712,Z,q,.84*E,I(.84)+Q,Y,w);C(u,.145,.098,-.038),C(l,.119,.029,.022),C(c,.096,.022,.046),C(r,.06,.01,.061),C(P,.025,.01,.071),C(s,.009,.013,.042,-.065);for(let X of[.263,.342,1.2,1.285])p(n,.028,.172,.103,E*X,I(X),-.034,w);for(let X of[-1,1]){let Z=_+X*.395;B(c,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([Y,Q])=>[.732+X*E*Y,Q]),-.102,.202),p(s,.018,.326,.013,Z+X*.008,M-.17,.108,X*.205);let q=(Y,Q,ie,he)=>m(Y,new dt(Q,Q,ie,24),Z,M,he,0,Math.PI/2);q(l,.065,.263,.012),q(s,.053,.012,.151),q(c,.044,.014,.166),q(n,.026,.011,.18),v(s,.024,.004,Z,M,.187)}A(c,.314,.399,-.125,.105,.012),A(n,.305,.41,.104,.153,.008),A(o,.319,.385,.15,.174,.005),v(s,.402,.009,_,M,.154),v(l,.394,.008,_,M,.151),v(s,.385,.005,_,M,.171),v(n,.396,.013,_,M,-.113),v(s,.315,.007,_,M,.165),v(l,.313,.009,_,M,-.081);for(let X=0;X<16;X++){let Z=Pr*X/16,q=(Me,He)=>[_+Math.cos(Me)*He,M+Math.sin(Me)*He];p(n,.026,.031,.203,...q(Z,.397),-.004,Z),p(l,.014,.013,.19,...q(Z,.412),-.004,Z);let Y=[];for(let Me=0;Me<=8;Me++){let He=Me/8;Y.push(Go(...q(Z+He*Pr/16,.347+.022*Math.sin(Math.PI*He)),.177))}if(y(n,Y,.0026),X%2)continue;let[Q,ie]=q(Z,.349),he=[];for(let Me=0;Me<16;Me++){let He=Z+Me*Pr/16,z=Me%2?.012:.024;he.push([Q+z*Math.cos(He),ie+z*Math.sin(He)])}T(s,he,.177,.005,0),p(o,.014,.014,.007,Q,ie,.185,Z+Pr/8)}let N=1.471,L=I(N);p(u,.424,.207,.187,N*E,L,.022,w),p(n,.406,.192,.025,N*E,L,.129,w),p(c,.383,.164,.025,N*E,L,.148,w);for(let X of[-1,1]){let Z=X*.205;p(s,.022,.206,.176,N*E+Z*Math.cos(w),L+Z*Math.sin(w),.097,w)}let k=[];for(let X=0;X<3;X++){let Z=(X-1)*.123,q=N*E+Z*Math.cos(w),Y=L+Z*Math.sin(w);if(p(u,.11,.139,.014,q,Y,.166,w),X===2)continue;let Q=new st;Q.position.set(q,Y,.185),Q.rotation.z=w;let ie=new Te(new $e(.103,.129,.014),f);Q.add(ie);let he=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][X].map(([Me,He,z,le])=>new $e(.013*Math.hypot(z-Me,le-He)+.01,.012,.006).rotateZ(Math.atan2(le-He,z-Me)).translate((Me+z-4)*.0065,(He+le-6)*.0065,.01));Q.add(new Te(mt(he),u)),t.add(Q),Q.visible=!1,k.push(Q)}p(n,.274,.092,.09,_,M-.395,.155);for(let X of[-.078,0,.078])p(n,.009,.049,.009,_+X,M-.395,.22);p(u,.25,.069,.024,_,M-.395,.209);let G=new Te(new $e(.08,.057,.026),s);G.position.set(_,M-.395,.23),t.add(G);let W=new Te(new $e(.078,.044,.013),f);W.rotation.z=w,t.add(W),D.push({stamps:k,counter:G,pulse:W,track:P,sign:E,x:_,railY:I,iris:dy(t,_,M,E)})}for(let[E,_]of x){let M=mt(_);t.add(new Te(M,E));for(let w of _)w.dispose()}x.clear();let U=-1;function R(E,_,M){let w=U<0?1:1-Math.exp(-13*Math.max(0,E-U));U=E;let I=_.scene,B=I==="gate"||I==="trace"||I==="proof";for(let P=0;P<2;P++){let C=D[P],A=B?M?.[P]:null,N="",L="",k=!1,G=!1;A?(L=A.slot,(A.receipt==="A"||A.receipt==="B")&&(N=A.receipt),k=A.receipt==="Empty"||/denied|blocked|suppressed/.test(A.label),G=A.label==="B released"):I==="pair"||I==="extra"?(k=I==="extra"&&P===1,N="AB"):I==="queue"||I==="contain"?L="A":I==="comparison"?(k=P===1&&_.choice==="WITHDRAW",k||(N="A")):I==="outcome"?(L="A",k=_.policy==="SHUTDOWN",k||(N="A")):I==="solved"&&(N="B",L="B"),C.iris(k?.003:L==="A"&&!N?.145:.302,w),C.counter.position.x=C.x+(L==="A"?-.078:L==="B"?.078:0),C.track.color.setHex(k?16753477:L==="A"&&!N?16174726:8843263),C.pulse.visible=G;let W=.185+E*.83%1*1.128;C.pulse.position.set(W*C.sign,C.railY(W),.084);for(let X=0;X<C.stamps.length;X++)C.stamps[X].visible=N.includes("AB"[X])}}return R(0,{scene:"deck"}),{update:R,perches:e?[]:fy()}}var Lr=[-1,1],cs=(i,e=.54,t=.33)=>new Ge({color:i,metalness:e,roughness:t}),Xh=(i,e)=>new lt({color:new Ue(i).multiplyScalar(e)});function py(i){let e=new Map;function t(o,a,l=0,c=0,u=0,h=0){h&&a.rotateZ(h),a.translate(l,c,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let l=new Ze,c=a.reduce((p,v)=>p+v.attributes.position.count,0),u=a.reduce((p,v)=>p+(v.index?.count??v.attributes.position.count),0),h=c>65535?new Uint32Array(u):new Uint16Array(u),f=new Float32Array(c*3),d=new Float32Array(c*3),g=new Float32Array(c*2),x=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*x),d.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let v=p.index?.count??p.attributes.position.count;for(let b=0;b<v;b++)h[m++]=x+(p.index?p.index.array[b]:b);x+=p.attributes.position.count,p.dispose()}l.setIndex(new it(h,1)),l.setAttribute("position",new it(f,3)),l.setAttribute("normal",new it(d,3)),l.setAttribute("uv",new it(g,2)),i.add(new Te(l,o))}e.clear()}function s(o,a,l,c,...u){t(o,new $e(a,l,c),...u)}function r(o,a,l,c,u){t(o,new Jt(a,{depth:c,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,l-c)}return{add:t,box:s,relief:r,finish:n}}function my(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let l=0;l<128;l++){let c=(o*128+l)*4;e[c]=127+48*n()+a,e[c+1]=182+a+37*n()+21*Math.sin((l+3*o)*Math.PI/32),e[c+3]=255}}let s=new Vt(e,128,128);s.magFilter=_t,s.minFilter=Lt,s.wrapS=s.wrapT=St,s.generateMipmaps=!0,s.needsUpdate=!0;let r=cs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function sl(i,e){let t=new It;function n([s,r,o,a,l,c],u){let h=u?1:-1;u?t.lineTo(h*s,-3.06):t.moveTo(h*s,-3.06),t.lineTo(h*r,-.28),t.quadraticCurveTo(h*o,.59,h*a,1.05),t.lineTo(h*l,c-.16),t.quadraticCurveTo(h*(l-.28),c,h*(l-.65),c),t.lineTo(-h*(l-.65),c),t.quadraticCurveTo(-h*(l-.28),c,-h*l,c-.16),t.lineTo(-h*a,1.05),t.quadraticCurveTo(-h*o,.59,-h*r,-.28),t.lineTo(-h*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function gy(i){let e=new It,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,l=o%2?s*.76537:s;return new ce(Math.cos(a)*l,Math.sin(a)*l)});e.setFromPoints(t(i)),e.closePath();let n=new si(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function Sf(i){let e=new st;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=py(e),o=cs(330774,.28,.64),a=cs(1516340),l=cs(2372426,.49,.39),c=my(),u=cs(730712,.42,.25),h=cs(14722140,.68,.25),f=cs(9589549,.61),d=cs(15128506,.28),g=Xh(16756048,4.7),x=Xh(16750142,1.55),m=Xh(7333631,1.65),p=_=>new It(_.map(([M,w])=>new ce(M,w))),v=_=>[8+_,8+_,8+_,7.28+_,2.4+_*.32,4+_],b=_=>[10.94+_,10.16+_,9.93+_,9.45+_,6.6+_,5.11+_],y=(_,M,w,I,B,P,C)=>s(_,sl(M(w),M(I)),B,P,C),S=new st;S.name="Simurgh \u2022 exterior twin receivers",S.scale.set(15.8,12.9,15.8),S.position.set(0,-19.35,3.28),e.add(S),il(S,{exterior:!0}),s(a,sl(v(.75),b(.2)),-.85,21.3,.07),s(c,sl(v(.21),b(.04)),.05,.98,.055),s(a,sl(v(.37),b(-.28)),.13,.12,.034),y(f,b,-.17,-.052,.147,.095,.017),y(h,v,.2,.32,.157,.2,.019),y(o,v,.01,.18,.11,1.05,.01),y(x,v,.055,.094,.133,.055,.007);for(let _=0;_<5;_++){let M=-1.46-3.34*_;y(l,v,.03,.85,M,.48,.044),y(f,v,.01,.27,M+.056,.5,.018),y(g,v,.068,.151,M+.082,.19,.01),y(h,v,.6,.66,M+.049,.08,.009);for(let w of Lr)n(a,.98,.52,.89,w*8.31,-2.74,M-.28),n(c,.67,.18,.91,w*8.23,-2.42,M-.28),n(g,.28,.064,.08,w*8.23,-2.7,M+.19)}for(let _ of[.21,-4.62,-11.3]){n(u,4.13,.85,.21,0,4.49,_);for(let M of[4.076,4.897])n(h,4.2,.053,.09,0,M,_+.12);for(let M=-2;M<=2;M++){let w=M===0?.67:.46,I=new Jt(gy(w),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(h,I,M*.799,4.49,_+.13),n(M?c:x,.185,.185,.056,M*.799,4.49,_+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(l,24.7,.51,27.8,0,-3.34,-11.7),n(h,24.76,.074,.12,0,-3.32,2.24),n(l,22.8,1.38,15.25,0,5.64,-14.7);for(let _ of Lr){let M=(I,B,P,C,A)=>s(I,p(B.map(([N,L])=>[_*N,L])),P,C,A),w=(I,B,P,C,A,N,L,k=0)=>n(I,B,P,C,A*_,N,L,k*_);M(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),M(l,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),M(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),M(l,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),M(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),w(l,9.7,.53,23.1,14.05,-3.18,-10.67),w(h,9.85,.072,.11,14.05,-3.04,.95),w(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),w(c,7.9,.43,.49,12.81,2.33,-.79),w(o,6.7,.61,.23,13.25,1.31,-.86),w(h,6.73,.042,.09,13.25,1.04,-.72);for(let I=0;I<18;I++){let B=10.35+.34*I;w(I%4===0?x:g,.262,.173,.09,B,1.31,-.73),I%3===0&&w(c,.113,3.82,.22,B,-1.07,-.83),I%5!==0&&w(I%3?x:g,.166,.2,.08,B+.17,-2.45,-.76)}for(let I=0;I<40;I++){let B=18.4+.46*I,P=.41-.093*(B-18.4);I%9!==0&&w(I%5?x:g,.35,.108,.09,B,P,-3.62,-.093)}for(let I=0;I<8;I++){w(c,.37,2.36-.155*I,.54,19.25+I*2.11,-2.02,-4,-.21),w(a,.24,3.15,.36,7.43+I*.84,4.04,-3.04,.22);for(let B=0;B<2;B++)w((I+B)%3?g:x,.246,.168,.13,7.73+I*.84-B*.16,3.15+B*.78,-2.96)}M(c,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),w(f,2.45,.08,.31,10.11,-2.33,.57);for(let I of[9.62,10.15,10.68])w(g,.197,.126,.048,I,-2.66,.68);for(let I=0;I<5;I++){let B=9.99-.226*I,P=-1.95+.617*I;t(h,new dt(.078,.084,.09,8).rotateX(Math.PI/2),_*B,P,.191),w(o,.088,.019,.027,B,P,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let _=-15;_<=15;_++){let M=.53*_;n(a,.45,7.1,.091,M,.52,-15.91),_%4===0&&n(f,.043,7.1,.057,M,.52,-15.83)}for(let[_,M,w,I]of[[o,3.21,.14,-2.93],[h,3.12,.058,-2.838],[l,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(_,new dt(M,M,w,64),0,I,-12.4);for(let _ of Lr){n(c,.255,.81,.6,_*.92,-2.11,-12.39,_*.21);for(let M=0;M<2;M++){let w=-1.025-M*.32,I=_*(2.83-M*.17),B=new It;B.moveTo(0,-1.98),B.bezierCurveTo(.24*_,w+.26,1.87*_,w-.98,I,w),B.bezierCurveTo(2.07*_,w-.99,.45*_,-1.47,0,-1.98),B.closePath(),s(h,B,-11.96-M*.26,.94,.051),s(d,B,-11.9-M*.26,.075,.015)}n(m,.69,.046,.12,_*.97,-1.805,-11.96)}t(u,new Ht(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(h,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let _=0;_<27;_++){let M=-15+_*2;for(let w=0;w<8;w++)n(c,1.983,.085,1.981,w*2-7,-3.0425,M);for(let w of Lr){let I=w*7.69;n(a,.61,.181,1.983,I,-2.936,M),n(h,.09,.033,1.974,w*7.45,-2.842,M),n(x,.113,.071,.344,I,-2.829,M),M<0&&(n(l,.85,.47,1.99,I,-2.71,M),n(g,.132,.084,.436,w*7.259,-2.68,M))}}for(let _ of Lr){for(let M of[4.08,4.79,6.86])n(f,.046,.02,38,_*M,-2.992,19);n(o,.62,.022,38,_*4.435,-2.991,19),n(h,.129,.045,9.45,_*.56,-2.993,-4.725),n(x,.052,.021,9.45,_*.56,-2.963,-4.725);for(let M=0;M<6;M++)n(l,.57,.26,6.31,_*6.64,-3.58,3.16+6.33*M),n(c,15.9,.17,.21,0,-3.46,2.95+6.32*M+_*.54)}let T=24,D=new Ni(new $e(.424,.074,.781),g,T*2);D.name="Paired approach lights";let U=new Ke;for(let _=0;_<T;_++){let M=(_+.5)*38/T;for(let w of Lr){let I=w*4.435;n(f,.546,.052,.912,I,-2.963,M),D.setMatrixAt(_*2+(w>0?1:0),U.makeTranslation(I,-2.929,M))}}r(),e.add(D);let R=new Ue;function E(_){for(let M=0;M<T;M++){let w=(M/T+_*.56)%1,I=.76+1.65*Math.exp(-260*(w-.5)**2);R.setScalar(I),D.setColorAt(M*2,R),D.setColorAt(M*2+1,R)}D.instanceColor.needsUpdate=!0}return E(0),D.instanceColor.setUsage(Bo),{update:E}}var rl=class extends Fi{constructor(){super();let e=new $e;e.deleteAttribute("uv");let t=new Ge({side:tn}),n=new Ge,s=new xi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Te(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ni(e,n,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Te(e,Dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Te(e,Dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Te(e,Dr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Te(e,Dr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Te(e,Dr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Te(e,Dr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Dr(i){return new Ao({color:0,emissive:16777215,emissiveIntensity:i})}var Ur=class i extends Te{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new kt;let n=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new qn,h=new V,f=new V,d=new V,g=new Ke,x=new V(0,0,-1),m=new ut,p=new V,v=new V,b=new ut,y=new Ke,S=this.camera,T=new Tn(r,o,{samples:c,type:yi}),D=new At({name:l.name!==void 0?l.name:"unspecified",uniforms:Zc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});D.uniforms.tDiffuse.value=T.texture,D.uniforms.color.value=s,D.uniforms.textureMatrix.value=y,this.material=D,this.onBeforeRender=function(U,R,E){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(E.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(E.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),v.subVectors(f,x),v.reflect(h).negate(),v.add(f),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(h),S.lookAt(v),S.far=E.far,S.updateMatrixWorld(),S.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(S.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let M=S.projectionMatrix;b.x=(Math.sign(m.x)+M.elements[8])/M.elements[0],b.y=(Math.sign(m.y)+M.elements[9])/M.elements[5],b.z=-1,b.w=(1+M.elements[10])/M.elements[14],m.multiplyScalar(2/m.dot(b)),M.elements[2]=m.x,M.elements[6]=m.y,M.elements[10]=m.z+1-a,M.elements[14]=m.w,n.visible=!1;let w=U.getRenderTarget(),I=U.xr.enabled,B=U.shadowMap.autoUpdate;U.xr.enabled=!1,U.shadowMap.autoUpdate=!1,U.setRenderTarget(T),U.state.buffers.depth.setMask(!0),U.autoClear===!1&&U.clear(),U.render(R,S),U.xr.enabled=I,U.shadowMap.autoUpdate=B,U.setRenderTarget(w);let P=E.viewport;P!==void 0&&U.state.viewport(P),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Ur.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function xy(i){let e=new Ur(new Mt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Ur.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Io,e.renderOrder=-10,i.add(e),e}var wf=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Tf(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=xy(e),n=(m=!1)=>new Tn(1,1,{type:yi,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new Is(-1,1,1,-1,0,1),l=new ce,c=new At({vertexShader:wf,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new ce},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new At({vertexShader:wf,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new Te(new Mt(2,2),c);h.frustumCulled=!1;function f(){i.getDrawingBufferSize(l),s.setSize(l.x,l.y);let m=Math.max(1,Math.ceil(l.x/4)),p=Math.max(1,Math.ceil(l.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,v,b,y){c.uniforms.src.value=m.texture,c.uniforms.stepSize.value.set(v/p.width,b/p.height),c.uniforms.extract.value=y,i.setRenderTarget(p),i.render(h,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),h.material=c,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),h.material=u,i.setRenderTarget(null),i.render(h,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,h.geometry,c,u])m.dispose()}return f(),{draw:g,resize:f,dispose:x}}var Vi=Math.PI*2,Af=(i,e,t)=>new V(i,e,t),Fr=(i,e,t)=>new Ge({color:i,metalness:e,roughness:t});function vy(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,l=1/0;for(let u=Math.floor(o)-1;u<=Math.floor(o)+1;u++)for(let h=Math.floor(r)-1;h<=Math.floor(r)+1;h++){let f=(h&7)+8*(u&7),d=(h+t(f)-r)**2+(u+t(f+87)-o)**2;d<a?(l=a,a=d):d<l&&(l=d)}let c=255-Math.round(44*Math.max(0,1-18*(l-a)));e.fill(c,4*s,4*s+3),e[4*s+3]=255}let n=new Vt(e,128,128);return n.wrapS=n.wrapT=St,n.magFilter=_t,n.minFilter=Lt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function ol(i,e,t,n=!1){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let c=0;c<=i;c++){let u=t(c/i,l/e);if(s.push(u.x,u.y,u.z),r.push((u.z-.47*u.x)/162,(u.y+.34*u.x)/162),!c||!l)continue;let h=s.length/3-1,f=h-i-2,d=n?h-1:f+1,g=n?f+1:h-1;o.push(f,d,h,f,h,g)}let a=new Ze;return a.setAttribute("position",new Ee(s,3)),a.setAttribute("uv",new Ee(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Rf(i){let e=new st;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=Fr(15114582,.69,.235),n=Fr(10048291,.63,.32),s=Fr(731221,.38,.2),r=Fr(331033,.36,.25),o=Fr(15916995,.14,.265);o.map=vy();let a=Fr(276040,.46,.12);a.emissive.setHex(10553);let l=new lt({color:16753713});l.color.multiplyScalar(3);let c=new lt({color:708077}),u=new Map;function h(S,T){u.has(S)||u.set(S,[]),u.get(S).push(T)}function f(S,T,D=!1){let U=new ri(T.map(([R,E])=>new ce(R,E)),48);D&&U.rotateX(Math.PI/2).translate(0,156,0),h(S,U)}function d(S,T,D){let U=Array.from({length:D+1},(R,E)=>S(E/D));h(t,new Bn(new Rn(U),D,T,5))}f(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),f(n,[[151,5],[151,10],[147,26],[141,31],[129,31]]),f(t,[[152,6],[153,8],[151,11],[148,11]]),f(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),f(t,[[117,33],[115,36],[111,36],[109,33]]),f(n,[[85,33],[81,45],[73,49],[68,58],[0,58]]),f(t,[[72,49],[72,54],[65,60],[48,60]]);for(let S=0;S<4;S++){let T=new Pt(94,4,6,12,1.27);h(l,T.rotateZ(.15+S*Vi/4).rotateX(Math.PI/2).translate(0,36,0))}function g(S,T,D=0){let U=Math.sin(T),R=Math.cos(T);return Af((146+D)*R*Math.sin(S),154+(105+D)*U,(119+D)*R*Math.cos(S)+13*U)}let x=S=>-.059-.2*(1-Math.cos(S));for(let S of[!1,!0])h(S?s:o,ol(56,14,(T,D)=>{let U=Vi*T,R=S?x(U):-Math.PI/2,E=S?Math.PI/2:x(U);return g(U,R+(E-R)*D)}));d(S=>g(Vi*S,x(Vi*S)),2.1,56);for(let S of[-1,1]){let T=function(U,R){let E=.5-.5*Math.cos(Math.PI*U),_=Math.sin(Math.PI*U)*(.4-.14*E);return g(S*(.49+2.36*E),.365-.32*E+(2*R-1)*_,2.4)};h(o,ol(24,8,T,S<0));for(let U of[0,1])d(R=>T(R,U),2,24);for(let U of[0,1]){let R=function(E,_){let M=Math.sin(Math.PI*E)**.72*(1.35-.83*E),w=132+47*E+(17*Math.cos(Vi*_)+9)*M-7*U,I=150-76*E**1.6+24*Math.sin(Vi*_)*M-25*U;return Af(S*w,I,43-(205-12*U)*E)};h(o,ol(20,12,R,S<0));for(let E of[.25,.75])d(_=>R(_,E),1.9,20)}let D=(U,R)=>g(S*(.92+.205*Math.cos(Vi*U)*R),-.72+.102*Math.sin(Vi*U)*R,2.4);h(r,ol(20,3,D,S>0)),d(U=>D(U,1),1.6,20);for(let U=-1;U<=1;U++)d(R=>g(S*(.92+.084*U+.06*(R-.5)),-.815+.19*R,3),1.3,4)}f(n,[[70,73],[70,115],[68,121],[50,121]],!0),f(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),f(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),f(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),f(r,[[40,131],[39,133],[36,134],[35,132]],!0),f(c,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let S=0;S<8;S++){let T=new $e(2,6,2).translate(0,53,128);h(t,T.rotateZ(S*Vi/8).translate(0,156,0))}for(let[S,T]of u){let D=new Te(mt(T),S);D.castShadow=D.receiveShadow=S.isMeshStandardMaterial===!0,e.add(D);for(let U of T)U.dispose()}u.clear();let m=new st;m.position.set(0,156,134);let p=new Te(new Ht(17,24,12),c);p.scale.z=.32;let v=new lt({color:8583935});v.color.multiplyScalar(3.5);let b=new Te(new Ht(9,20,10),v);b.position.z=4,b.scale.z=.45,m.add(p,b),e.add(m),i.add(e);function y(S){m.position.x=4*Math.sin(S*.71)*Math.sin(S*.36),m.position.y=156+2.4*Math.sin(S*.91),m.scale.setScalar(.965+.035*Math.cos(S*1.64))}return{update:y}}function yy(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let l=0;l<256;l++){let c=l*Math.PI*2/256,u=o+45*n(),h=Math.sin(3*c+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(c)),f=4*(r*256+l);e[f]=128+u,e[f+1]=190+u+23*h,e[f+3]=255}}let s=new Vt(e,256,256);return s.wrapS=s.wrapT=St,s.magFilter=_t,s.minFilter=Lt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Cf(i){let e=new st;e.name="Perch \u2022 observation gallery";let t=new Map,n=yy();function s(_,M,w,I=0){let B=new Ge({color:_,metalness:M,roughness:w,vertexColors:!0,emissive:I?_:0,emissiveIntensity:I});return M>.35&&(B.roughnessMap=B.bumpMap=n,B.bumpScale=.018),t.set(B,[]),B}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),l=s(664132,.39,.4),c=s(14852683,.65,.31,.052),u=s(9786154,.62,.43),h=s(16753206,.57,.32,.78),f=s(16747821,.25,.31,1.95),d=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),x=new V(0,1,0),m=new Ke;function p(_,M,w,I,B,P,C){let A=M.index?M.toNonIndexed():M;A!==M&&M.dispose();let N=A.attributes.position,L=new Float32Array(N.count*3);for(let k=0;k<N.count;k++){let G=C?C(N.getX(k),N.getY(k),N.getZ(k)):1;L.fill(G,3*k,3*k+3)}A.setAttribute("color",new it(L,3)),P&&A.applyQuaternion(P),A.translate(w,I,B).applyMatrix4(m),t.get(_).push(A)}function v(_,M,w,I,B,P,C,A=!1){let N=(k,G)=>.42+.58*(1-(2*k/B)**4)*(1-(2*G/P)**4),L=new $e(B,P,C,A?4:1,A?4:1);if(_.roughnessMap){let{uv:k,normal:G}=L.attributes;for(let W=0;W<k.count;W++){let X=G.getX(W)?C:B,Z=G.getY(W)?C:P;k.setXY(W,M+k.getX(W)*X,w+I+k.getY(W)*Z)}}p(_,L,M,w,I,null,A?N:null)}function b(_,M,w,I,B=10){let P=new V(...M),C=new V(...w).sub(P),A=P.addScaledVector(C,.5),N=C.length(),L=new dt(I,I,N,B),k=L.attributes.uv;for(let G=0;G<k.count;G++)k.setXY(G,k.getY(G)*N,k.getX(G)*Math.max(1,Math.round(I*Math.PI*2)));p(_,L,A.x,A.y,A.z,new Qt().setFromUnitVectors(x,C.normalize()))}function y(_,M,w,I=.025){b(r,[_,M,w-.005],[_,M,w+.008],I*1.42,8),b(c,[_,M,w+.006],[_,M,w+.017],I,6)}function S(_,M,w,I,B,P=!1){let C=[[-M,0,-1,0]],A=20;for(let k of[-1,1])for(let G=0;G<=A;G++){let W=(1-k)*Math.PI/4+(1-G/A)*Math.PI/2;C.push([k*M,w,Math.cos(W),Math.sin(W)])}C.push([M,0,1,0]);let N=B/2,L=[[o,.004,N*.3],[u,-.01,N*.38],[h,-.013,N*.5],[c,-.007,N*.6],[r,-.007,N*.81],[u,-.021,N*.88],[c,-.024,N-.003],[h,-.019,N+.009],[c,-.009,N+.016],[u,.009,N+.015],[r,.019,N+.002],[P?f:h,.044,N+.002],[c,.055,N+.018],[a,.069,N+.026],[l,.178,N+.026],[a,.19,N+.019],[c,.201,N+.032],[h,.218,N+.032],[u,.231,N+.019],[o,.26,N-.005],[o,.26,0]];for(let k of[-1,1]){let G=.004,W=0;for(let[X,Z,q]of L){let Y=[],Q=[],ie=[],he=[],Me=Z-G,He=q-W,z=Math.hypot(Me,He),le=0;for(let[ae,oe,ve,de]of C){let fe=Y.length/3,ze=ae+(I+G)*ve,ke=oe+(I+G)*de;fe&&(le+=Math.hypot(ze-Y[fe*3-6],ke-Y[fe*3-5]),k>0?he.push(fe-2,fe,fe+1,fe-2,fe+1,fe-1):he.push(fe-2,fe+1,fe,fe-2,fe-1,fe+1)),Y.push(ze,ke,k*W,ze+Me*ve,ke+Me*de,k*q);let H=[-ve*He/z,-de*He/z,k*Me/z];Q.push(...H,...H),ie.push(le,0,le,z)}let re=new Ze;re.setIndex(he),re.setAttribute("position",new Ee(Y,3)),re.setAttribute("normal",new Ee(Q,3)),re.setAttribute("uv",new Ee(ie,2)),p(X,re,0,0,_),G=Z,W=q}}}function T(_,M,w,I){let B=new It,P=I+.25;B.moveTo(I,0),B.lineTo(P,0),B.lineTo(P,P),B.lineTo(0,P),B.absarc(0,0,I,Math.PI/2,0,!0);for(let C of[-1,1]){let A=new Jt(B,{depth:.16,bevelEnabled:!1});p(o,A,C*_,M,w-C*.08,new Qt().setFromAxisAngle(x,C===1?0:Math.PI))}}T(6.82,5.02,-7.98,.99),S(-7.84,6.82,5.02,.98,.46,!0),v(r,0,6.275,-7.98,16.1,.095,.16),v(o,0,.142,-7.84,16,.284,.54),v(a,0,.289,-7.84,15.68,.052,.59),v(c,0,.303,-7.533,15.6,.022,.032);for(let _=-6;_<=6;_++){let M=_*1.18;v(r,M,.137,-7.56,1.156,.195,.05),v(a,M,.138,-7.525,1.105,.158,.038,!0),v(u,M,.14,-7.499,.314,.084,.025),v(d,M,.14,-7.481,.264,.038,.013);for(let w of[-1,1])y(M+w*.48,.135,-7.503,.018)}v(r,0,6.39,-2,16.26,.18,12.25);for(let _=0;_<6;_++){let M=-7+_*2;for(let w=-3;w<=3;w++){let I=w*2.18;v(o,I,6.297,M,2.153,.065,1.974),v(a,I,6.249,M,2.04,.037,1.84),v(o,I,6.22,M,2.008,.034,1.806),Math.abs(w)===2&&(v(r,I,6.18,M,.31,.061,1.8),v(c,I,6.143,M,.178,.026,1.56),v(r,I,6.12,M,.128,.023,1.49),v(f,I,6.107,M,.05,.014,1.16))}}for(let _ of[-1,1])for(let M of[1.09,3.27,5.45])v(r,M*_,6.19,-2,.143,.14,12),v(c,M*_,6.11,-2,.032,.03,12),v(u,(M+.052)*_,6.115,-2,.016,.02,12);for(let _ of[-3.74,1.82,3.68]){S(_,6.46,4.71,1.295,.31);for(let M of[-1,1]){for(let w of[.44,1.05,2.94,3.42,4.24,4.71])y(M*7.875,w,_+.181);v(u,M*7.73,2.29,_,.073,1.16,.15),v(d,M*7.685,2.29,_,.026,1.034,.066)}}function D(_,M,w,I,B=!1){let P=M.length,C=[],A=[];function N(G){let W=M[(G+P)%P],X=M[(G+1)%P];return new ce(W[1]-X[1],X[0]-W[0]).normalize()}let L=M.map(([G,W],X)=>{let Z=N(!B&&!X?0:X-1),q=N(!B&&X===P-1?X-1:X),Y=Z.add(q).normalize();return Y.multiplyScalar(I/Math.max(.4,Y.dot(q))),[[G-Y.x,W-Y.y,0],[G,W,.72*I],[G+Y.x,W+Y.y,0]]});for(let G=0;G<(B?P:P-1);G++){let W=L[G],X=L[(G+1)%P];for(let Z=0;Z<2;Z++)for(let q of[W[Z],X[Z],X[Z+1],W[Z],X[Z+1],W[Z+1]])C.push(...q),A.push(q[0],q[1])}let k=new Ze;k.setAttribute("position",new Ee(C,3)),k.setAttribute("uv",new Ee(A,2)),k.computeVertexNormals(),p(_,k,0,0,w)}function U(_,M,w,I,B,P,C){let A=Array.from({length:16},(N,L)=>{let k=L*Math.PI/8,G=L%2?.7654:1;return[M+B*G*Math.cos(k),w+P*G*Math.sin(k)]});D(_,A,I,C,!0)}function R(_){let M=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],w=M.concat(M.slice(1).reverse().map(([B,P])=>[-B,P])),I=new It(w.map(([B,P])=>new ce(B,P)));p(l,new Jt(I,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,_-.07),D(h,w,_+.03,.024,!0),U(h,0,6.008,_+.035,.55,.177,.021);for(let B of[-1,1]){U(h,B*1.32,6.02,_+.035,.54,.151,.02);for(let P of[-1,1])D(c,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([A,N])=>[B*A,6.02+P*N]),_+.034,.021);D(c,[[B*1.88,5.9],[B*1.88,5.97],[B*2.21,6.04]],_+.034,.017);for(let P of[3.78,5.95])v(u,B*P,6.011,_,.71,.13,.14),v(r,B*P,6.011,_+.071,.62,.094,.018),v(d,B*P,6.011,_+.084,.498,.042,.021);for(let P of[1.18,2.62,4.1]){let C=B*7.917;b(u,[C,P,-7.59],[C,P,-7.555],.101,20),b(l,[C,P,-7.554],[C,P,-7.546],.082,20),U(h,C,P,-7.545,.069,.069,.006)}}}R(-7.51);function E(_){let w=-5.73*_,I=new It;I.moveTo(-1.6,-1.52),I.lineTo(1.6,-1.52),I.lineTo(1.6,1.6),I.lineTo(-1.6,1.6),I.closePath();let B=new si(Array.from({length:64},(A,N)=>{let L=-N*Math.PI/32;return new ce(1.335*Math.cos(L),1.335*Math.sin(L))}));I.holes.push(B),p(o,new As(I,32),w,1.52,.012),v(r,w,1.52,-1.08,3.56,3.26,.12),b(o,[w,1.52,-1.06],[w,1.52,-.995],1.3,64),v(r,w,1.52,-.976,.052,2.48,.05);for(let A of[-1,1]){v(u,w+A*.08,1.52,-.935,.084,2.22,.05),v(f,w+A*.08,1.52,-.904,.023,1.33,.018),D(u,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([L,k])=>[w+A*L,1.52+k]),-.994,.025);for(let L of[-.69,-.43,-.21])v(u,w+A*1.315,1.52,L,.077,.57,.095),v(d,w+A*1.271,1.52,L,.019,.409,.044)}let P=new dt(1.345,1.345,1.11,48,1,!0);P.scale(-1,1,1);let C=P.attributes.normal;for(let A=0;A<C.count;A++)C.setXYZ(A,-C.getX(A),-C.getY(A),-C.getZ(A));p(o,P,w,1.52,-.47,new Qt().setFromAxisAngle(new V(1,0,0),Math.PI/2));for(let[A,N,L,k]of[[-.91,1.272,.078,a],[-.83,1.244,.018,f],[-.61,1.307,.053,u],[-.36,1.31,.05,c],[-.13,1.33,.022,h],[.02,1.45,.159,o],[.094,1.57,.017,h],[.126,1.475,.057,c],[.155,1.38,.063,l],[.199,1.354,.021,f],[.12,1.312,.047,u],[.083,1.288,.016,d]])p(k,new Pt(N,L,8,64),w,1.52,A);for(let A=0;A<24;A++){let N=A*Math.PI/12;y(w+1.459*Math.cos(N),1.52+1.459*Math.sin(N),.182,.032)}}for(let _ of[-1,1]){m.makeRotationY(-_*Math.PI/2).setPosition(_*8,0,0),v(r,-7.6*_,3.15,-.12,.8,6.3,.24),v(r,-.13*_,3.15,-.12,8.26,6.3,.24),v(r,-5.73*_,4.635,-.12,2.96,3.33,.24),v(r,-5.73*_,.052,-.12,2.96,.104,.24),E(_);for(let M=0;M<5;M++){let w=(-3.38+M*1.635)*_;for(let[I,B]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){v(I===1.954?l:o,w,I,.032,1.607,B,.06,!0);for(let P of[-1,1])y(w+P*.733,I+B*.5-.077,.062,.018)}for(let I=0;I<7;I++)v(r,w,3.435+I*.085,.071,1.258,.047,.025);v(c,w,.68,.081,1.58,.022,.043);for(let I of[-1,1])D(u,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([P,C])=>[w+I*P,C]),.063,.014);v(r,w,.319,.082,.8,.14,.04),v(d,w,.319,.114,.615,.049,.032)}for(let M of[3.18,4.22,4.37,5.65])v(o,-2*_,M,.083,12,.128,.177),v(M===4.37?h:c,-2*_,M,.18,12,.031,.029);for(let M=0;M<8;M++){let w=(-7.25+M*1.5)*_;v(l,w,4.98,.093,1.454,1.02,.144,!0),v(u,w,4.55,.18,1.36,.071,.064),v(h,w,4.545,.222,.64,.019,.027),U(c,w,5.03,.166,.37,.347,.013);for(let I of[-1,1])D(u,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([P,C])=>[w+I*P,5.03+C]),.166,.016)}}m.identity(),v(o,0,5.914,4,16,.828,.33);for(let _ of[-1,1]){v(r,_*6.25,2.75,4,3.5,5.5,.33);for(let M=0;M<3;M++){let w=_*(5.25+M*1.07);v(a,w,2.742,3.796,1.049,5.457,.089,!0),v(l,w,2.82,3.721,.916,4.76,.086,!0),v(c,w,.467,3.659,.896,.043,.039);for(let I=0;I<9;I++)v(r,w,4.21+I*.089,3.661,.747,.049,.053);v(r,w,2.8,3.656,.14,1.56,.048),v(d,w,2.8,3.62,.054,1.308,.038)}}T(3.94,4.94,4,.57),S(4,3.94,4.94,.584,.49);for(let _=-4;_<=4;_++)v(r,_*.87,5.995,3.8,.837,.24,.109),v(_===0?d:g,_*.87,5.995,3.73,.61,.033,.042);for(let[_,M,w]of[[.99,.038,c],[.923,.016,u],[.48,.017,a]])b(w,[-7.78,_,-7.35],[7.78,_,-7.35],M,24);for(let _=-5;_<=5;_++){let M=_*1.516;b(o,[M,0,-7.35],[M,.982,-7.35],.035);for(let[w,I,B,P]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,c],[.86,.11,.047,u]])b(P,[M,w,-7.35],[M,w+I,-7.35],B,12);b(u,[M-.058,.99,-7.35],[M+.058,.99,-7.35],.048,18);for(let w of[-1,1])b(c,[M+w*.046,.99,-7.35],[M+w*.067,.99,-7.35],.052,20)}for(let[_,M]of t){let w=mt(M),I=new Te(w,_);I.name="Gallery \u2022 "+_.color.getHexString(),e.add(I);for(let B of M)B.dispose()}return i.add(e),e}var Xo=new V;function Zn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xo.copy(e),Xo[n]=0,Xo.normalize();let c=.5*o/(o+a),u=1-Xo.angleTo(i)/l;return Math.sign(Xo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var kn=class i extends $e{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new V,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=Zn(x,c,"z","y",r,n),d[v+1]=1-Zn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-Zn(x,c,"z","y",r,n),d[v+1]=1-Zn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-Zn(x,c,"x","z",r,e),d[v+1]=Zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Zn(x,c,"x","z",r,e),d[v+1]=1-Zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Zn(x,c,"x","y",r,e),d[v+1]=1-Zn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=Zn(x,c,"x","y",r,e),d[v+1]=1-Zn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hi=Math.PI,al=V;function If(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let l=i?0:31*s();for(let c=0;c<256;c++){let u=255-l-18*s();if(i){let f=1/0,d=1/0,g=c/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[v,b]=r[(m&7)+8*(p&7)],y=(g-m-v)**2+(x-p-b)**2;y<f?(d=f,f=y):y<d&&(d=y)}u-=Math.max(0,1-19*(d-f))*43}let h=4*(a*256+c);t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}}let o=new Vt(t,256,256);return o.wrapS=o.wrapT=St,o.generateMipmaps=!0,o.minFilter=Lt,o.magFilter=_t,o.anisotropy=4,o.needsUpdate=!0,o}function Pf(i,e,t,n){let s=[],r=[];i.forEach((a,l)=>{for(let c=0;c<=e;c++)if(s.push(...t(a,c/e)),c&&l){let u=l*(e+1)+c,h=u-e-2;n?r.push(h,u,h+1,h,u-1,u):r.push(h,h+1,u,h,u,u-1)}});let o=new Ze;return o.setAttribute("position",new Ee(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function Lf(i){let e=new Map,t=If(!1),n=If(!0),s=(C,A,N,L=t)=>new Ge({color:C,metalness:A,roughness:N,map:L,roughnessMap:L}),r=(C,A)=>new Ge({color:C,emissive:C,emissiveIntensity:A}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),l=s(1055013,.37,.49),c=s(3358805,.58,.38),u=s(10132386,.65,.31),h=s(15245646,.64,.27),f=s(9654567,.61,.35),d=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),v=r(16737074,1);function b(C,A,N=0,L=0,k=0,G){let W=A.index?A.toNonIndexed():A;if(G&&W.applyMatrix4(new Ke().makeRotationFromEuler(new An(...G))),W.translate(N,L,k),!C.map)W.deleteAttribute("uv");else if(C.map===n||C.map===t){let X=W.attributes.position,Z=new Float32Array(2*X.count);for(let q=0;q<X.count;q++)Z[2*q]=X.getX(q)+.73*X.getZ(q),Z[2*q+1]=X.getY(q)+.53*X.getZ(q);W.setAttribute("uv",new it(Z,2))}e.has(C)||e.set(C,[]),e.get(C).push(W)}function y(){for(let[C,A]of e){let N=new Te(mt(A),C);N.name="Hangar",i.add(N);for(let L of A)L.dispose()}e.clear()}function S(C,A,N,L,k,G,W,X=0,Z){b(C,X?new kn(k,G,W,1,X):new $e(k,G,W),A,N,L,Z)}function T(C,A,N,L,k,G,W="y",X=k){let Z=k<.035?8:k<.1?14:28;b(C,new dt(X,k,G,Z),A,N,L,W==="x"?[0,0,-hi/2]:W==="z"?[hi/2,0,0]:null)}function D(C,A,N,L=16){let k=new Rn(A.map(G=>new al(...G)));b(C,new Bn(k,L,N,8))}function U(C,A,N,L){let k=new al(...A),G=new al(...N),W=k.clone().lerp(G,.5),X=new dt(L,L,k.distanceTo(G),8);X.applyQuaternion(new Qt().setFromUnitVectors(new al(0,1,0),G.sub(k).normalize())),b(C,X,W.x,W.y,W.z)}function R(C,A,N,L,k,G){let W=new It(A.map(([X,Z])=>new ce(X,Z)));b(C,new Jt(W,{depth:N,bevelSize:L,bevelThickness:L,bevelSegments:1}),...k,G)}function E(C,A,N,L,k,G){let W=document.createElement("canvas");W.width=1024,W.height=160;let X=W.getContext("2d");if(!X)return;X.fillStyle="#0a1a30",X.fillRect(0,0,1024,160),X.strokeStyle="#dca562",X.lineWidth=5,X.strokeRect(10,10,1004,140),X.font="600 92px sans-serif",X.textAlign="center",X.fillStyle="#ffe4b5",X.fillText(C,512,114,904);let Z=new en(W);Z.colorSpace=vt,Z.anisotropy=4,b(new lt({map:Z}),new Mt(k,G),A,N,L,[0,hi,0])}let _=document.createElement("canvas");_.width=_.height=128;let M=_.getContext("2d");if(M){let C=M.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"#000000ea"),C.addColorStop(.55,"#00000095"),C.addColorStop(1,"#00000000"),M.fillStyle=C,M.fillRect(0,0,128,128);let A=new lt({map:new en(_),transparent:!0,depthWrite:!1});for(let[N,L,k,G]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])b(A,new Mt(k,G),N,.016,L,[-hi/2,0,0])}let w=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],I=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],B=I.map(([C,A,N,L,k])=>[.94*C,A-.545,N+(L-N)*.235,L-.1*(L-N),k*.83]);for(let C of[-1,1]){[[g,16],[h,1],[a,9],[h,1],[o,12],[h,1],[o,15]].forEach(([N,L],k)=>{b(N,Pf(w,L,([G,W,X,Z,q,Y],Q)=>{let ie=[0,q,q+.035,Y,Y+.034,1.65,1.695,hi],he=ot.lerp(ie[k],ie[k+1],Q);return[C*X*Math.sin(he),W+Z*Math.cos(he),G]},C>0))});for(let[N,L]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let X=function(Z,q,Y,Q,ie,he,Me,He=0){S(Z,C*(G+q*Math.cos(W)-Y*Math.sin(W)),2.296+Y*Math.cos(W)+q*Math.sin(W),N+Q,ie,he,Me,He,[0,0,C*W])},k=Math.asin(.456/L),G=1.2*Math.cos(k),W=Math.atan(1.2*Math.tan(k)/L);X(h,-.018,0,0,.105,.217,.475,.052),X(g,.006,0,0,.086,.185,.438,.042),X(m,.052,-.047,0,.009,.018,.194),X(f,.054,0,-.11,.012,.173,.015)}for(let N of[I,B]){let L=[0,.35,2.83,3.49,5.9,2*hi];[h,o,h,a,h].forEach((k,G)=>{b(k,Pf(N,G===1||G===3?16:3,([W,X,Z,q,Y],Q)=>{let ie=ot.lerp(L[G],L[G+1],Q);return[C*W,X+Y*Math.sin(ie),(Z+q-(q-Z)*Math.cos(ie))/2]},C<0))})}for(let[N,L,k,G,W,X,Z]of[[a,1.438,10.751,1.71,.437,2.406,.204],[h,1.44,9.57,1.62,.294,.235,.113],[l,1.44,9.496,1.559,.24,.126,.058],[c,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[h,1.44,11.94,1.493,.328,.229,.095],[l,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])S(N,2.03*C,L,k,G,W,X,Z);for(let N=0;N<5;N++)S(f,2.883*C,1.416,10.26+N*.174,.024,.199,.075,.011,[.25,0,0]);S(C>0?x:v,C*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[C,A]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){T(u,C,.77,A,.066,.93),T(c,C,.84,A,.109,.42),T(h,C,.65,A,.115,.075),U(c,[C,.38,A],[C*.83,1.2,A+.55],.058);for(let N of[-1,1])T(d,C+N*.149,.255,A,.255,.15,"x"),T(u,C+N*.226,.255,A,.147,.024,"x"),T(c,C+N*.247,.255,A,.07,.03,"x"),S(h,C,.085,A+N*.29,.52,.15,.16,.03)}S(a,0,.098,7.29,.91,.18,.32,.046),S(m,0,.122,7.12,.54,.04,.02);for(let C of[-1,1])U(h,[C*.36,.11,7.32],[C*.31,.35,7.76],.057),T(c,C*.31,.28,7.76,.12,.113,"x");let P=4.6;S(c,P,.452,6.664,1.492,.216,.926,.067),S(f,P,.564,6.662,1.37,.071,.879,.026),S(l,P,.916,6.646,1.263,.762,.86,.12),S(o,P,.914,6.681,1.39,.718,.824,.125),S(a,P,.968,6.617,.817,.792,.898,.094),S(h,P,1.298,6.577,.813,.078,.86,.035),S(o,P,1.341,6.576,.817,.113,.871,.054),S(l,P,1.164,6.174,.793,.281,.177,.056),S(c,P,1.168,6.077,.279,.23,.041,.02),S(d,P,1.168,6.052,.24,.191,.021);for(let C=-2;C<=2;C++)S(f,P,1.168+C*.034,6.037,.236,.011,.018);S(h,P,.918,6.155,.626,.211,.072,.029),S(l,P,.918,6.111,.589,.178,.043,.02),E("TUG   /   02",P,1.342,6.137,.523,.083);for(let C of[-.068,0,.068])T(x,P+C,.921,6.083,.015,.029,"z");for(let[C,A,N,L]of[[f,1.403,.314,.052],[h,1.432,.289,.046],[c,1.477,.269,.081],[h,1.52,.23,.015],[l,1.53,.203,.016],[u,1.54,.167,.014],[h,1.557,.073,.036],[v,1.58,.05,.018]])T(C,P,A,6.51,N,L);for(let C=0;C<12;C++){let A=C*hi/6;T(f,P+.247*Math.cos(A),1.519,6.51+.247*Math.sin(A),.013,.012)}D(h,[[P-.35,1.313,6.972],[P-.34,1.507,6.972],[P-.25,1.546,6.972],[P+.25,1.546,6.972],[P+.34,1.507,6.972],[P+.35,1.313,6.972]],.025,24),S(c,P,1.394,6.915,.442,.149,.16,.052);for(let C of[-1,1]){let A=P+C*.552;for(let k of[6.352,6.928]){T(d,A,.189,k,.189,.157,"x");for(let G of[-1,1])T(l,A+G*.08,.189,k,.16,.019,"x"),T(h,A+G*.093,.189,k,.125,.012,"x"),T(c,A+G*.102,.189,k,.107,.012,"x");for(let G=0;G<16;G++){let W=G*hi/8;S(c,A,.189+.188*Math.cos(W),k+.188*Math.sin(W),.147,.007,.011,0,[W,0,0])}U(h,[A+C*.12,.192,k],[A+C*.12,.36,k+.06],.041),T(f,A+C*.13,.189,k,.061,.06,"x"),T(h,A+C*.165,.189,k,.039,.019,"x"),S(c,A,.451,k,.433,.222,.383,.051),T(h,A+C*.174,.576,k,.03,.031)}S(f,P+C*.695,.931,6.7,.04,.453,.611,.02),S(o,P+C*.713,.931,6.7,.034,.427,.582,.016),S(h,P+C*.731,.961,6.71,.026,.289,.422,.012),S(d,P+C*.746,.961,6.71,.009,.251,.384);for(let k=-4;k<=4;k++)S(f,P+C*.751,.961,6.71+.04*k,.014,.243,.014);for(let k of[6.36,6.931])T(f,A,1.266,k,.049,.072),T(h,A,1.309,k,.043,.025);D(h,[[A,1.29,6.36],[A,1.414,6.383],[A,1.451,6.462],[A,1.451,6.835],[A,1.414,6.915],[A,1.29,6.931]],.026,24),D(d,[[P+C*.144,1.407,6.866],[P+C*.254,1.46,6.821],[P+C*.429,1.407,6.666],[A,1.34,6.465],[A,1.257,6.457]],.036),T(h,A,1.289,6.457,.049,.045);let N=P+C*.268;S(f,N,1.166,6.075,.222,.21,.109,.051),S(h,N,1.166,6.04,.207,.196,.083,.04),S(m,N,1.166,6.001,.167,.153,.048,.023),S(p,N,1.166,5.978,.125,.108,.008);for(let k of[-1,1])S(f,N+k*.036,1.166,5.968,.007,.16,.012),S(f,N,1.166+k*.032,5.968,.17,.007,.012);let L=P+C*.533;for(let[k,G,W,X]of[[l,6.271,.176,.14],[h,6.2,.161,.062],[c,6.157,.138,.077],[f,6.116,.13,.024],[u,6.051,.101,.131],[h,5.998,.116,.044]])T(k,L,.956,G,W,X,"z");D(d,[[L+C*.084,1.1,6.267],[L+C*.091,1.118,6.123],[L+C*.049,1.076,5.956],[L,1.02,5.953]],.019),T(c,L-C*.067,.956,5.954,.098,.299,"x"),T(h,L+C*.09,.956,5.954,.078,.038,"x"),T(l,L+C*.115,.956,5.954,.056,.025,"x");for(let k of[-1,1]){R(u,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([W,X])=>[-C*W,k*X]),.096,.009,[L,.956,5.891]);for(let[W,X]of[[.202,.078],[.349,.111]])T(f,L-C*W,.956+k*X,5.879,.017,.014,"z");for(let W=0;W<4;W++)S(l,L-C*(.263+.027*W),.956+k*.077,5.937,.021,.033,.093)}}S(c,-6,.121,6.6,1.58,.23,1.39,.04);for(let C of[-6.49,-6,-5.51]){for(let N of[6.32,6.88]){T(a,C,.971,N,.211,1.48),T(o,C,1.69,N,.212,.211,"y",.085),T(h,C,1.851,N,.062,.167),T(u,C,1.169,N,.215,.49);for(let L of[.53,1.56])T(h,C,L,N,.222,.083);T(c,C,1.93,N,.041,.32)}T(c,C,2.08,6.6,.045,.64,"z"),T(h,C,1.81,6.158,.128,.165,"z"),T(o,C,1.81,6.071,.089,.016,"z"),T(l,C,1.81,6.078,.109,.017,"z");for(let N=-3;N<=3;N++){let L=N*hi/5;S(f,C-.073*Math.sin(L),1.81+.073*Math.cos(L),6.061,.006,.017,.007,0,[0,0,L])}let A=.43+(C+6)*.88;S(a,C-.033*Math.sin(A),1.81+.033*Math.cos(A),6.055,.009,.071,.009,0,[0,0,A]),T(h,C,1.81,6.05,.014,.017,"z"),D(f,[[C,1.81,6.18],[C,2.011,6.19],[C,2.08,6.32]],.034,9),S(l,C,1.061,6.108,.12,.241,.04,.018),S(x,C,1.061,6.084,.078,.171,.015)}T(h,-6,2.08,6.6,.054,1.39,"x");for(let C of[-6.747,-5.253]){for(let A of[5.96,7.24])S(c,C,1.182,A,.082,2.122,.087);S(c,C,2.232,6.6,.09,.087,1.36),S(h,C,1.29,6.6,.09,.083,1.34);for(let A of[.44,1.34,2.23])T(h,C,A,5.921,.04,.032,"z")}for(let C of[.44,1.34,2.23])S(c,-6,C,5.96,1.52,.091,.086);S(m,-6,2.224,5.913,1.19,.025,.009),E("FUEL   /   06",-6,1.344,5.911,1.23,.2),y(),S(l,0,3.15,14.08,16,6.3,.18),S(l,0,6.39,9,16,.18,10);for(let C of[-1,1]){S(l,C*8.09,3.15,9,.18,6.3,10),S(c,C*7.894,.226,9,.204,.452,10),S(h,C*7.788,.429,9,.037,.043,10),S(a,C*7.949,2.16,9,.079,3.235,10);for(let N=0;N<5;N++){let L=5+N*2;S(f,C*7.787,.241,L,.053,.159,.769),S(m,C*7.759,.241,L,.018,.087,.641);for(let Z of[.684,.952])T(h,C*7.808,Z,L,.015,2,"z");for(let Z of[-1,1])T(h,C*7.808,.703,L+Z*.496,.017,.509),S(l,C*7.868,2.196,L+Z*.608,.072,3.071,.117);S(c,C*7.849,1.857,L,.097,.978,.186,.042),S(f,C*7.789,1.857,L,.048,.9,.134),S(m,C*7.762,1.857,L,.022,.762,.055),S(c,C*7.591,3.184,L,.794,.141,1.461,.053),S(h,C*7.192,3.215,L,.028,.033,1.333),S(m,C*7.19,3.151,L,.027,.052,.321);for(let Z of[3.4,3.551])T(f,C*7.226,Z,L,.016,1.335,"z");for(let Z of[-.66,0,.66])T(h,C*7.226,3.4,L+Z,.017,.316);S(c,C*4,6.222,L,7.91,.147,1.932);for(let Z of[1.31,3.13,5.23])S(l,C*Z,6.038,L,.236,.239,2);let k=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],G=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],W=k.concat(G.reverse()).map(([Z,q])=>[C*Z,q]),X=L+.785;R(c,W,.144,.01,[0,0,X]);for(let Z=1;Z<k.length;Z++){let[q,Y]=k[Z-1],[Q,ie]=k[Z];U(h,[C*q,Y,X],[C*Q,ie,X],.029),Z===5&&U(m,[C*q,Y,X-.027],[C*Q,ie,X-.027],.009)}}S(a,C*3.03,2.801,13.967,6.018,5.591,.098);for(let N=0;N<15;N++)S(l,C*(.274+N*.388),2.638,13.901,.369,5.261,.06);S(h,C*.103,2.656,13.843,.047,5.291,.059),S(c,C*6.095,2.768,13.882,.244,5.478,.179),S(m,C*6.041,2.138,13.784,.031,4.21,.031);let A=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let N=1;N<A.length;N++){let[L,k]=A[N-1],[G,W]=A[N];U(f,[C*L,k,13.836],[C*G,W,13.836],.047),U(h,[C*L,k,13.792],[C*G,W,13.792],.014)}S(h,C*3.5,.336,13.835,6.943,.053,.071);for(let N of[1.241,3.071,4.958,6.992])S(f,C*N,.177,13.846,.671,.134,.126),S(m,C*N,.177,13.781,.563,.073,.032)}for(let C of[-1.13,0,1.13]){let A=Array.from({length:16},(N,L)=>{let k=L%2?.397:.521;return[C+k*Math.cos(L*hi/8),5.377+k*Math.sin(L*hi/8),13.753]});for(let N=0;N<16;N++)U(h,A[N],A[(N+1)%16],.032)}return S(a,0,5.363,13.888,3.527,1.077,.18),S(f,0,4.547,13.838,3.291,.563,.149,.045),E("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),y(),{update(C){v.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(C*4),6)}}}var _y={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},My=["EARLY","MIDDLE","LATE"],qh="#89f8f2",Df="#ffc26d";function by(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),n=4889;for(let r=0;r<t.data.length;r+=4){n=Math.imul(1664525,n)+1013904223>>>0;let o=(n>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new en(i);return s.wrapS=s.wrapT=St,s.colorSpace=vt,s.anisotropy=4,s}function Ey(i){let e=document.createElement("canvas");e.width=1200,e.height=i?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let n=new en(e);n.colorSpace=vt,n.anisotropy=4;let s=new lt({map:n,toneMapped:!1}),r=new Te(new Mt(1.16,i?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(c,u,h,f,d,g){t.fillStyle=d,t.font="bold "+f+"px Menlo, Consolas, monospace",t.fillText(c,u,h,g)}function l(c,u,h,f){let d=u?Df:qh,g=u?"ACTIVE":"STANDBY",x=u?_y[h.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=d,t.fillRect(0,0,13,e.height),i){a(c,40,77,66,"#edfaff",285),a(g,40,146,58,d,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(x,390,121,90,d,783),n.needsUpdate=!0;return}if(a(c,48,105,90,"#edffff",760),a(g,866,88,62,d,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),f)f.forEach((m,p)=>{let v=48+567*p;a((p?"R":"L")+" / "+My[h.row]+"  #"+m.seq,v,216,49,qh,520);let b=c==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(b,v,313,79,"#e9f6f6",516)});else{a(x,48,245,85,d,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":d,t.fillRect(50+31*m,305,16,9)}n.needsUpdate=!0}return{mesh:r,paint:l}}function Uf(i){let e=(_,M=.45,w=.38)=>new Ge({color:_,metalness:M,roughness:w}),t=e(15850172,.18,.25),n=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),l=new Ge({map:by(),metalness:.29,roughness:.28}),c=(_,M)=>new lt({color:new Ue(_).multiplyScalar(M),toneMapped:!1}),u=c(qh,1.15),h=c(Df,1.95),f=c(16755526,1.4),d=new Map;function g(_,M,w,I,B,P){if(w===l){let{position:A,uv:N}=M.attributes;for(let L=0;L<A.count;L++)N.setXY(L,A.getX(L)/.42,A.getY(L)/.42)}let C=M.index?M.toNonIndexed():M;C!==M&&M.dispose(),C.translate(I,B,P).applyMatrix4(_),d.has(w)||d.set(w,[]),d.get(w).push(C)}function x(_,M,w,I,B,P,C,A,N=0){g(_,N?new kn(P,C,A,N>.025?2:1,N):new $e(P,C,A),M,w,I,B)}function m(_,M,w,I,B,P,C){let A=new dt(P,P,C,P>.08?48:20);g(_,A.rotateX(Math.PI/2),M,w,I,B)}function p(_,M,w,I,B,P,C){g(_,new Pt(P,C,6,P>.08?48:24),M,w,I,B)}function v(_,M,w,I,B){return M.position.set(w,I,B),M.applyMatrix4(_),i.add(M),M}function b(_){x(_,a,0,.029,0,1.66,.058,.546,.025),x(_,o,0,.069,0,1.61,.043,.518,.018),x(_,f,0,.091,0,1.55,.009,.493),x(_,s,0,.13,0,1.57,.07,.5,.029),x(_,n,0,.44,-.042,1.344,.607,.372,.069),x(_,a,0,.421,.144,.997,.398,.034,.014);for(let M=0;M<8;M++)x(_,s,0,.252+M*.047,.165,.964,.018,.023,.005);for(let M of[-1,1]){let w=M*.624;x(_,s,w,.432,-.01,.235,.566,.444,.079),x(_,o,w,.42,.2,.134,.476,.034,.017),x(_,a,w,.42,.215,.091,.45,.023,.01),x(_,r,w,.42,.224,.042,.424,.019,.008),x(_,f,w,.452,.234,.012,.234,.004);for(let I of[.198,.636])x(_,r,w,I,-.01,.245,.03,.465,.014)}x(_,a,0,.665,-.008,1.7,.055,.452,.024),x(_,o,0,.696,-.008,1.743,.029,.477,.014),x(_,s,0,.733,-.023,1.77,.065,.484,.031)}function y(_,M){let w=new It,I=M?-.4:-.298;w.moveTo(-.77,I),w.lineTo(.77,I),w.quadraticCurveTo(.873,I,.873,I+.109),M?(w.lineTo(.873,-.178),w.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),w.bezierCurveTo(.532,.34,.464,.397,.256,.397),w.lineTo(-.256,.397),w.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),w.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(w.lineTo(.873,.142),w.quadraticCurveTo(.873,.298,.716,.298),w.lineTo(-.716,.298),w.quadraticCurveTo(-.873,.298,-.873,.142)),w.lineTo(-.873,I+.109),w.quadraticCurveTo(-.873,I,-.77,I),w.closePath();let B=new Jt(w,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:P}=B.attributes,C=_.elements[6],A=_.elements[5];for(let L=0;L<P.count;L++){let k=P.getY(L),G=P.getZ(L)-.037;if(G<-.02){let W=-(M?.265:.323)-k*C;P.setY(L,k+C*W),P.setZ(L,A*W)}else P.setZ(L,G)}B.computeVertexNormals(),g(_,B,s,0,0,0);function N(L,k,G,W,X){let Z=new Jt(w,{curveSegments:8,depth:.006,bevelSize:X,bevelThickness:X,bevelSegments:2});g(_,Z.scale(k,G,1),L,0,0,W)}N(o,1,1,-.005,.018),N(r,.976,.956,.008,.01),N(a,.946,.905,.019,.005),N(l,.926,.879,.024,.003)}function S(_){m(_,a,0,.024,.041,.144,.022),p(_,o,0,.024,.051,.133,.009),m(_,o,0,.024,.054,.131,.025),p(_,r,0,.024,.065,.126,.006),m(_,a,0,.024,.064,.108,.015),m(_,o,0,.024,.074,.101,.013),p(_,r,0,.024,.081,.094,.002);let w=[];for(let P=0;P<16;P++){let C=P*Math.PI/8,A=P%2?.029:.089;w.push([A*Math.sin(C),A*Math.cos(C),.082])}let I=[];for(let P=0;P<w.length;P++)I.push(0,0,.111,...w[(P+1)%w.length],...w[P]);let B=new Ze;return B.setAttribute("position",new Ee(I,3)),B.setAttribute("uv",new Ee(new Float32Array(I.length/3*2),2)),B.computeVertexNormals(),g(_,B,r,0,.024,0),v(_,new Te(new Pt(.114,.007,8,56),h),0,.024,.068)}function T(_){function M(w,I,B,P){let C=new dt(B,B,P,36).rotateZ(Math.PI/2);g(_,C,w,I,.221,.135)}M(t,0,.053,.54);for(let w of[-1,1]){let I=.31*w;x(_,a,I,.215,.041,.12,.166,.028,.013),x(_,o,I,.211,.088,.101,.14,.118,.033),M(o,I,.076,.102),M(r,w*.278,.082,.022),M(r,w*.331,.077,.041),M(s,w*.263,.065,.009),M(a,w*.355,.063,.017),M(r,w*.367,.058,.01),m(_,o,I,.221,.207,.015,.015),m(_,a,I,.221,.214,.007,.008);for(let[B,P]of[[.734,-.161],[.688,-.29],[.542,.087]])m(_,a,B*w,P,.035,.024,.009),m(_,r,B*w,P,.042,.019,.009),x(_,o,B*w,P,.047,.025,.004,.002)}}function D(_){function M(w,I,B,P,C,A=-.1){g(_,new dt(B,P,C,36),w,.69,I,A)}M(s,1.094,.074,.114,.41,-.139),M(o,1.286,.141,.072,.084),M(a,1.328,.155,.155,.019),M(f,1.339,.152,.152,.009),M(r,1.352,.164,.16,.018),M(s,1.37,.159,.164,.02)}function U(_,M,w,I){let B=_==="main",P=new Ke().makeTranslation(w,0,I),C=new Ke().makeRotationX(-.54).setPosition(w,1.016,I+(B?0:.058));b(P),y(C,B);let A=B?-.241:0,N=B?.174:.348;x(C,o,0,A,.034,1.245,N+.079,.023,.011),x(C,r,0,A,.043,1.222,N+.06,.018,.008),x(C,a,0,A,.05,1.207,N+.048,.021,.01);let L=Ey(B);v(C,L.mesh,0,A,.061);let k;if(B)k=S(C),T(C),D(P);else{k=v(C,new Te(new $e(.36,.013,.006),u),0,.186,.062);for(let W of[-1,1]){let X=W*.715;for(let Z of[-1,1])m(C,r,X,Z*.207,.038,.012,.009);for(let Z of[-1,1])x(C,a,X+Z*.04,.088,.043,.07,.146,.024,.01),_==="gate"?(m(C,o,X+Z*.04,.07,.065,.027,.026),x(C,r,X+Z*.04,.097,.083,.023,.069,.022,.006)):x(C,t,X+Z*.04,.09,.063,.052,.102,.024,.008);for(let Z=0;Z<3;Z++)x(C,Z?s:r,X,-.044-Z*.054,.047,.133,.04,.028,.007)}}let G=[];if(!B)for(let W of[-1,1]){let X=W*.406;x(P,s,X,1.305,-.169,.62,.359,.172,.038),x(P,n,X,1.373,-.136,.748,.339,.247,.075),x(P,o,X,1.373,-.037,.719,.325,.102,.049),x(P,r,X,1.373,-.008,.704,.308,.059,.029),x(P,a,X,1.373,.013,.679,.284,.031,.015);for(let Z of[-.291,.291])for(let q of[-.1,.1])m(P,o,X+Z,1.373+q,.03,.011,.008);if(_==="gate"){x(P,o,X,1.373,.034,.493,.024,.014),x(P,u,X,1.373,.042,.399,.004,.004);for(let Z of[-.199,0,.199]){let q=X+Z;m(P,s,q,1.373,.04,.066,.024),p(P,o,q,1.373,.051,.057,.006),m(P,a,q,1.373,.052,.042,.009),p(P,s,q,1.373,.057,.033,.003)}G.push(v(P,new Te(new dt(.062,.073,.043,32).rotateX(Math.PI/2),r),X,1.373,.077))}else x(P,s,X,1.377,.048,.516,.142,.056,.024),x(P,a,X,1.392,.071,.457,.074,.03,.01),x(P,r,X,1.307,.064,.533,.021,.092,.007),x(P,o,X,1.441,.078,.404,.012,.016,.005),x(P,u,X,1.441,.087,.256,.005,.003),G.push(v(P,new Te(new kn(.348,.043,.105,2,.009),t),X,1.392,.103))}return(W,X,Z)=>{let q=_===Z,Q=["trace","proof","contain","outcome","solved"].includes(W.scene)&&_!=="main"?X:null;L.paint(M,q,W,Q),k.material=q?h:u,G.forEach((ie,he)=>{let Me=Q?.[he];if(_==="gate"){ie.visible=!!Me;let He=Me?.slot==="A"?-.199:Me?.slot==="B"?.199:0;ie.position.x=w+(he?.406:-.406)+He}else ie.visible=Me?.receipt==="A"||Me?.receipt==="B"})}}let R=[U("main","01 MAIN",0,-.28),U("gate","02 GATE",-4,-5.28),U("archive","03 ARCHIVE",4,-5.28)];for(let[_,M]of d){i.add(new Te(mt(M),_));for(let w of M)w.dispose()}d.clear();function E(_,M,w){for(let I of R)I(_,M,w)}return E({scene:"deck"},[],"main"),{update:E}}var Nr=6.3,Yh=Math.PI*2;function Sy(){return new At({transparent:!0,depthWrite:!1,side:$t,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function wy(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new en(i);return t.colorSpace=vt,t.anisotropy=4,new lt({map:t,toneMapped:!1})}function Ty(){return new At({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function Ay(){let i=[],t=Yh/10;for(let n=0;n<10;n++){let s=new Mt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,l=r.getY(o)+.5,c=t*(n-1.025*a)+.78*(1-l)**2,u=.253+.146*l,h=.047+.037*l+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,u*Math.cos(c),u*Math.sin(c),h)}s.computeVertexNormals(),i.push(s)}return mt(i)}function Ff(i){let e=new st;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(E,_,M,w=0,I=0,B=0){let P=new Te(_,M);return P.position.set(w,I,B),E.add(P),P}let n=new Ge({color:2178138,metalness:.63,roughness:.26}),s=new Ge({color:264984,metalness:.49,roughness:.28}),r=new Ge({color:14524764,metalness:.69,roughness:.24}),o=new Ge({color:4982534,emissive:16721674}),a=new lt({color:16758340,toneMapped:!1}),l=t(e,new Mt(16,Nr),Sy(),0,0,-.05),c=new st;e.add(c),t(c,new $e(16,.18,.092),s),t(c,new $e(16,.018,.008),o,0,-.06,.05),t(c,new $e(16,.014,.01),r,0,.079,.05);let u=[],h=[];for(let E=-8;E<8;E++){u.push(new $e(.976,.094,.01).translate(E+.5,.022,.051));for(let _=0;_<3;_++)h.push(new $e(.044,.06,.004).rotateZ(Math.sign(E+.5)*.44).translate(E+.41+_*.09,.022,.058))}t(c,mt(u),n),t(c,mt(h),a);let f=c.clone();e.add(f);let d=new st;t(d,new kn(1.4,.63,.072,2,.036),r),t(d,new Mt(1.348,.571),wy(),0,0,.037),d.position.set(-4.17,.86,0);let g=d.clone();g.position.x=-d.position.x,e.add(d,g);let x=new st;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([E,_])=>new ce(E,_));t(x,new ri(m,80),s).rotation.x=Math.PI/2,t(x,new Ts(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([E,_,M])=>new Pt(E,_,8,80).translate(0,0,M));t(x,mt(p),r),t(x,new Pt(.423,.007,6,80),o,0,0,.094),t(x,new dt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let v=new st;x.add(v);let b=[],y=[];for(let E=0;E<12;E++){let _=E*Yh/12;b.push(new Pt(.471,.008,6,9,.29).rotateZ(_+.117)),y.push(new To(.021).translate(.47,0,0).rotateZ(_))}t(x,mt(b),a,0,0,.087),t(x,mt(y),r,0,0,.088),t(v,Ay(),n);let S=new Ht(.24,64,20,0,Yh,0,Math.PI/2);S.rotateX(Math.PI/2).scale(1,1,.52);let T=t(x,S,Ty(),0,0,.077),D=0;function U(E,_,M){if(D=ot.clamp(D+(M?1.18:-1.48)*_,0,1),e.visible=D>0,!e.visible)return;let w=ot.smootherstep(D,0,1),I=Nr*(1-w),B=Math.min(1,Nr*w/.36);c.scale.y=f.scale.y=B,c.position.y=I+.09*B,f.position.y=Nr-.09*B,l.position.y=Nr-Nr*w/2,l.scale.y=w;let P=ot.smoothstep(w,.82,1);d.visible=g.visible=P>0,d.scale.y=g.scale.y=P,x.position.y=3.38+.047*Math.sin(E*1.8),x.scale.setScalar(ot.smoothstep(w,.52,.77)),x.visible=w>.52,v.rotation.z=E*.17+(1-w)*3;let C=.15*(1+Math.cos(4*E))+(1-P)*Math.pow(Math.cos(10*D),4);T.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(E*1.36)),T.material.uniforms.flash.value=C,o.emissiveIntensity=1.05+C*1.65,l.material.uniforms.clock.value=E,l.material.uniforms.flash.value=C}function R(E){e.rotation.y=E?Math.PI:0}return{update:U,faceLab:R}}var ui=Math.PI,ls=14732979,_n=927565,Jn=2571347,zs=463647,nn=13797951;function Ry(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*ui*o),l=Math.abs(Math.abs(2*r-1)-a),c=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),h=4*(s+n*128),f=c<.042?1:.65*(1-ot.smoothstep(l,.006,.025));e[h]=12+147*f+u,e[h+1]=37+68*f+u,e[h+2]=78-24*f+u,e[h+3]=255}let t=new Vt(e,128,128);return t.colorSpace=vt,t.magFilter=_t,t.minFilter=Lt,t.generateMipmaps=!0,t.wrapT=t.wrapS=St,t.needsUpdate=!0,t}function Mn(i,e,t,n,s){let r=new st;return r.name=e,r.position.set(t,n,s),i.add(r),r}function Nf(i){let e=Mn(i,"Vega",0,0,0),t=new Ge({vertexColors:!0,metalness:.41,roughness:.29}),n=new Ge({map:Ry(),metalness:.29,roughness:.26}),s=new Ge({color:15901518,metalness:.73,roughness:.23}),r=new Ge({color:200736,metalness:.48,roughness:.16}),o=new Ge({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new lt({vertexColors:!0}),l=new Ge({color:10176790,emissive:16749086}),c=new Ge({color:15246165,emissive:16747284}),u=new Map;function h(A,N,L,k,G,W,X=0,Z=0,q=0){if(N.index){let ie=N.toNonIndexed();N.dispose(),N=ie}let Y=L.isMaterial?L:t;if(Y.map||N.deleteAttribute("uv"),N.rotateX(X).rotateY(Z).rotateZ(q).translate(k,G,W),Y===t){let ie=new Ue(L),he=new Float32Array(N.attributes.position.count*3);for(let Me=0;Me<he.length;Me+=3)ie.toArray(he,Me);N.setAttribute("color",new it(he,3))}u.has(A)||u.set(A,new Map);let Q=u.get(A);Q.has(Y)||Q.set(Y,[]),Q.get(Y).push(N)}function f(A,N,L,k,G,W,X,Z,q,...Y){let Q=new kn(W,X,Z,q>.075?5:q>.04?3:q>.01?2:1,q);if(N===n){let ie=Q.attributes.uv;for(let he=0;he<ie.count;he++)ie.setXY(he,ie.getX(he)*3,ie.getY(he)*2)}h(A,Q,N,L,k,G,...Y)}function d(A,N,L,k,G,W,X,Z,q="y"){let Y=W<.012?8:W<.07?16:32;h(A,new dt(W,X,Z,Y),N,L,k,G,q==="z"?ui/2:0,0,q==="x"?-ui/2:0)}function g(A,N,L,k,G,W,X,Z="x"){h(A,new Pt(W,X,6,W>.06?36:24),N,L,k,G,0,Z==="x"?ui/2:0)}function x(A,N,L,k,G,W,X){let Z=[],q=[],Y=[],he=ui*W/2,Me=k-2*W,He=G-2*W,z=4*he+2*(Me+He),le=[0,he+Me,2*he+Me+He,3*he+2*Me+He,z];for(let[ae,[oe,ve]]of X.entries())for(let de=0;de<37;de++){let fe=Math.floor(de/9),ze=de%9/8,ke=(fe+ze)*ui/2,H=(fe===1||fe===2?-1:1)*(k/2-W),F=(fe%4<2?1:-1)*(G/2-W);if(Z.push(H+(W+ve)*Math.cos(ke),F+(W+ve)*Math.sin(ke),oe),q.push(14*(le[fe]+he*ze)/z,ae/(X.length-1)),de&&ae){let $=ae*37+de;Y.push($-37-1,$-37,$,$-37-1,$,$-1)}}let re=new Ze;re.setIndex(Y),re.setAttribute("position",new Ee(Z,3)),re.setAttribute("uv",new Ee(q,2)),re.computeVertexNormals(),h(A,re,N,0,L,0)}function m(A,N,L,k,G){let W=new It;for(let X=0;X<16;X++){let Z=X*ui/8,q=X%2?k*.58:k;W[X?"lineTo":"moveTo"](Math.sin(Z)*q,Math.cos(Z)*q)}W.closePath(),h(A,new As(W),G,0,N,L)}let p=Mn(e,"Pelvis",0,.59,0),v=Mn(p,"Breathing chassis",0,.085,0);f(p,_n,0,.012,0,.325,.138,.214,.06),f(p,Jn,0,.023,0,.332,.032,.22,.015),f(p,nn,0,.024,.111,.072,.03,.009,.004),d(p,zs,0,.095,0,.111,.121,.08),d(p,nn,0,.097,0,.118,.118,.014),f(v,ls,0,.167,0,.39,.274,.278,.094),f(v,n,0,.175,.094,.283,.235,.114,.055),x(v,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(v,Jn,0,.167,-.112,.253,.213,.103,.046);for(let A=0;A<4;A++)f(v,zs,0,.118+A*.031,-.164,.146,.013,.01,.004);d(v,zs,0,.198,.15,.061,.061,.012,"z"),g(v,s,0,.198,.156,.056,.0045,"z"),m(v,.198,.157,.051,s),m(v,.198,.158,.031,_n),m(v,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((A,N)=>{for(let[L,k,G,W]of A){let X=(G-L)*.022,Z=(W-k)*.028;h(v,new $e(Math.hypot(X,Z)+.003,.0045,.003),ls,(N-1.5)*.035+(L+G-1)*.011,.098+(k+W)*.014,.152,0,0,Math.atan2(Z,X))}}),d(v,Jn,0,.313,0,.093,.111,.071),d(v,nn,0,.307,0,.105,.105,.015);let y=Mn(v,"Gimbal",0,.342,0);f(y,ls,0,.151,-.01,.521,.352,.398,.128),x(y,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let A of[-.077,.027])x(y,s,.151,.521,.352,.128,[[A-.005,-.001],[A-.003,.006],[A+.003,.006],[A+.005,-.001]]);x(y,_n,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(y,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(y,r,0,.151,.157,.473,.262,.116,.057),f(y,_n,0,.15,-.195,.225,.095,.04,.019),f(y,o,0,.151,-.216,.114,.009,.006,.003);let S=Mn(y,"Eyes",0,.166,.215),T=Mn(y,"Transmitter",0,.075,.215),D=[];for(let A=0;A<=3;A++){let N=Mn(T,"Voice lamps",0,.0012*A*A,0);for(let L of A?[-1,1]:[1])f(N,c,L*.012*A,0,0,.008,.007,.005,.0025);D.push(N)}let U=Mn(y,"Aerial",.265,.171,-.068);d(U,Jn,0,.073,0,.006,.012,.151),d(U,nn,0,.09,0,.012,.013,.024),d(U,nn,0,.144,0,.015,.008,.019),h(U,new Ht(.015,14,10),c,0,.159,0);let R=[],E=.277;for(let A of[-1,1]){let N=Mn(S,"Optic",A*.091,0,0),L=new vo(.025,.041,6,20,6),k=L.attributes.position,G=new it(new Float32Array(k.count*3),3);for(let ie=0;ie<k.count;ie++){let Me=Math.max(0,k.getZ(ie)/.025)**2*(1+6*k.getY(ie));G.setXYZ(ie,.012+.66*Me**3,.29+2.2*Me,.56+2.9*Me)}L.setAttribute("color",G),L.scale(1,1,.33),h(N,L,a,0,0,0),d(y,Jn,A*.25,.146,-.025,.105,.105,.052,"x"),d(y,_n,A*.28,.146,-.025,.096,.096,.014,"x"),g(y,s,A*.281,.146,-.025,.096,.0075),g(y,s,A*.288,.146,-.025,.071,.003),d(y,zs,A*.29,.146,-.025,.065,.065,.012,"x"),g(y,s,A*.294,.146,-.025,.055,.005),d(y,s,A*.297,.146,-.025,.031,.031,.01,"x"),d(y,l,A*.302,.146,-.025,.021,.021,.004,"x");for(let ie=0;ie<8;ie++){let he=ie*ui/4;d(y,s,A*.288,.146+.081*Math.sin(he),-.025+.081*Math.cos(he),.0045,.0045,.005,"x")}for(let ie=-1;ie<=1;ie++)f(y,Jn,A*.147+ie*.018,.124,-.207,.009,.04,.009,.004,0,0,A*.26);let W=Mn(v,"Shoulder",A*.229,.222,0),X=Mn(W,"Elbow",0,-.221,0);d(W,Jn,0,0,0,.068,.068,.133,"x"),f(W,_n,A*.02,.003,0,.124,.148,.167,.057),d(W,nn,A*.081,.006,0,.042,.042,.012,"x"),d(W,_n,A*.088,.006,0,.032,.032,.009,"x"),d(W,nn,A*.093,.006,0,.015,.015,.005,"x"),f(W,nn,A*.022,0,.083,.045,.009,.004,.002),d(W,_n,0,-.128,0,.054,.039,.148),d(W,nn,0,-.172,0,.05,.049,.014),d(X,Jn,0,0,0,.049,.049,.105,"x"),d(X,zs,A*.053,0,0,.032,.032,.009,"x"),f(X,ls,0,-.11,0,.114,.151,.126,.042),f(X,_n,A*.056,-.11,0,.008,.083,.038,.004),f(X,nn,A*.061,-.11,0,.004,.059,.008,.002),d(X,_n,0,-.18,0,.055,.05,.034),d(X,nn,0,-.196,0,.05,.05,.009);let Z=Mn(X,"Gripper",0,-.202,0);f(Z,Jn,0,-.038,0,.071,.075,.097,.026),f(Z,_n,A*.027,-.038,0,.036,.065,.093,.017);for(let ie=-1;ie<=1;ie++)f(Z,ls,-A*.008,-.084,ie*.031,.046,.058,.026,.012,0,0,-A*.28);f(Z,ls,-A*.035,-.047,.045,.031,.061,.032,.014,-.43);let q=Mn(p,"Hip",A*.099,0,0),Y=Mn(q,"Knee",0,-E,0),Q=Mn(Y,"Ankle",0,-E,0);d(q,Jn,0,-.139,0,.059,.055,.272),f(q,ls,0,-.143,0,.141,.171,.154,.052),d(q,nn,0,-.215,0,.066,.066,.014),d(Y,zs,0,0,0,.066,.066,.135,"x"),d(Y,nn,A*.069,0,0,.045,.045,.008,"x"),d(Y,Jn,A*.074,0,0,.035,.035,.01,"x"),f(Y,_n,0,-.022,.047,.119,.107,.07,.034),d(Y,Jn,0,-.166,0,.059,.049,.219),f(Y,ls,0,-.144,0,.143,.176,.148,.042),f(Y,_n,0,-.147,.072,.048,.118,.013,.006),f(Y,nn,0,-.147,.08,.007,.098,.004,.002),d(Y,nn,0,-.226,0,.066,.065,.016),f(Q,zs,0,-.071,.036,.17,.038,.264,.018),f(Q,_n,0,-.039,.036,.17,.055,.26,.026),f(Q,_n,0,-.012,.029,.164,.093,.236,.045),f(Q,nn,0,-.044,.037,.172,.009,.209,.004),f(Q,nn,0,-.033,.163,.072,.011,.008,.004),R.push({s:A,eye:N,arm:W,elbow:X,hand:Z,thigh:q,knee:Y,foot:Q})}for(let[A,N]of u)for(let[L,k]of N){let G=mt(k);A.add(new Te(G,L));for(let W of k)W.dispose()}u.clear();let _=new Te(new Mt(1,1),new At({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));_.rotation.x=-ui/2,_.position.y=.003,_.scale.set(1.07,.82,1),e.add(_);for(let A of R)A.contact=_.clone(),A.contact.position.x=A.s*.099,e.add(A.contact);let M=0,w=0,I=.5,B=0,P=0;function C(A,N,L,k){let G=ot.clamp(L,0,4.6),W=ot.clamp(N,0,.1),X=.87+.43*G,Z=Math.min(.5,.416*X/Math.max(G,.001));I=ot.damp(I,Z,19,W),M=(M+W*X*Math.min(1,G*6))%1,w=ot.damp(w,G*Z/X,19,W),B=ot.damp(B,k?1:0,10,W);let q=B*(.53+.29*Math.sin(24*A)+.18*Math.sin(33*A));P=ot.damp(P,q,6,W);let Y=w/.416,Q=2*ui*(M+(.5-I)/2),ie=Math.cos(Q),he=Math.sin(Q),Me=Math.sin(2.38*A);p.position.y=.59+.004*Me+Y*(.005-.013*Math.cos(Q*2)-.092*(.5-I)),v.position.x=.014*he*Y,v.rotation.y=.103*ie*Y,v.rotation.x=.09*Y,y.rotation.y=-.75*v.rotation.y+(.058+.047*B)*Math.sin(1.85*A),y.rotation.x=-.225-v.rotation.x+.11*Y+.024*Me+B*(.049*Math.sin(A*8)+.031*Math.sin(A*4.3)),y.rotation.z=.025*Math.cos(A*1.7)+.078*B*Math.sin(A*3),U.rotation.x=-.54-.43*Y+.53*P+.047*Me+.09*he*Y,U.rotation.z=-.082+.048*B*Math.sin(A*8);let He=Math.min(Math.abs(A%4.91-3.71),Math.abs(A%10.1-2.33));S.scale.y=.086+.914*ot.smoothstep(He,.017,.108),S.position.x=.009*Math.tanh(3*Math.sin(A*1.61))*(1-.68*B),S.position.y=.166+.007*P+.003*Me,l.emissiveIntensity=.94+1.4*P,c.emissiveIntensity=1.2+2.3*q;for(let z=0;z<D.length;z++)D[z].scale.y=1+(4-z)*q*(.73+.26*Math.sin(A*23-z*1.3));for(let{s:z,eye:le,arm:re,elbow:ae,hand:oe,thigh:ve,knee:de,foot:fe,contact:ze}of R){let ke=B*Math.sin(A*3.1+z*.75);le.position.y=.004*ke,le.rotation.z=-z*(.056+.13*P)+.072*ke,le.scale.y=1-.1*Y+.12*P+.096*ke;let H=(M+(z<0?.5:0))%1,F=Math.max(0,(H-I)/(1-I)),$=w*(.5-H/I+F*F*(3-2*F)/I),ne=Math.sin(ui*F)**2,pe=p.position.y-.09-.109*Y*ne,se=Math.acos(Math.min(1,Math.hypot(pe,$)/(2*E)));ve.rotation.x=-Math.atan2($,pe)-se,de.rotation.x=2*se,fe.rotation.x=-ve.rotation.x-de.rotation.x+.21*ne*Y*(1-2*F);let Le=1-.65*ne*Y;ze.scale.set(.34*Le,.49*Le,1),ze.position.z=$+.036;let me=B*(1-Y)*(z>0?1:.38);re.rotation.z=z*(.099+.039*Y+.062*me),re.rotation.x=.112+.49*z*ie*Y-.23*me+.017*Me,ae.rotation.x=-.29-.32*Y-me*(.77+.175*Math.cos(A*5)),oe.rotation.z=-z*(.092+.131*me),oe.rotation.y=z*me*(.52+.17*Math.sin(A*4)),oe.rotation.x=me*(.2*Math.sin(A*6)-.18*P)}}return C(0,0,0,!1),{root:e,animate:C}}var Bf=2*Math.PI;function Cy(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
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
  `)}function Iy(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(d){let g=1024/d,x=Float32Array.from({length:g*g},e);return(m,p)=>{let v=m/d,b=p/d,y=Math.floor(v),S=Math.floor(b),T=(y+1)%g,D=S*g,U=(S+1)%g*g,R=v-y,E=b-S,_=x[D+y]*(1-R)+x[D+T]*R,M=x[U+y]*(1-R)+x[U+T]*R;return _*(1-E)+M*E}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),l=new Uint8ClampedArray(a.length);for(let d=0;d<1024;d++){let g=e();for(let x=0;x<1024;x++){let m=4*(1024*d+x),p=Math.min(x%256,255-x%256),v=Math.min(d%256,255-d%256),b=o[(d>>8)*4+(x>>8)],y=n(x,d)+s(x,d)*.8,S=r(x,d)*4+e()*1.8+g,T=b*3+y*5+S,D=134+y*15+S*2,U=83+b*5+y*19+S*2,R=159,E=Math.min(p,v,p+v-4);E<=2&&(T=E<1?-27:E===1?-9:16,D=E<1?0:E===1?60:115,U=E<1?211:86,R=E<1?42:160),a[m]=23+T,a[m+1]=35+T,a[m+2]=51+T;let _=(p-12)**2+(v-12)**2;if(_<24){let M=_<11&&(v!==12||Math.abs(p-12)>2);a[m]=M?98:7,a[m+1]=M?73:13,a[m+2]=M?51:19,D=M?116:32,U=M?56:171}a[m+3]=l[m+3]=255,l[m]=D,l[m+1]=U,l[m+2]=R}}function c(d){let g=new Vt(new Uint8Array(d.buffer),1024,1024);return g.wrapS=g.wrapT=St,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=_t,g.minFilter=Lt,g.anisotropy=8,g.needsUpdate=!0,g}let u=c(a);u.colorSpace=vt;let h=c(l),f=new Ge({map:u,metalness:1,metalnessMap:h,roughness:1,roughnessMap:h,bumpMap:h,bumpScale:.42});return f.onBeforeCompile=Cy,f}function Py(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(h,f){for(let d=0;d<h.length;d++){let g=h[Math.max(0,d-1)],x=h[Math.min(d+1,h.length-1)],m=x.x-g.x,p=x.y-g.y,v=.5*f/Math.hypot(m,p),b=h[d];for(let y of o){let S=t*.001-(n&&Math.abs(y)===1?7e-4:0),T=s.length/3,D=T-o.length;s.push(b.x+y*v*p,S,b.y-y*v*m),d>0&&y!==-1&&r.push(D-1,T-1,T,D-1,T,D)}}}let l=(h,f,d,g,x)=>a([new ce(h,f),new ce(d,g)],x);function c(h,f,d,g){let x=new yr(0,-1.6,h,f,d);a(x.getPoints(Math.ceil((d-f)*32)),g)}function u(){let h=new Ze;h.setAttribute("position",new Ee(s,3)),h.setIndex(r),h.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let f=new Te(h,e);f.receiveShadow=!0,i.add(f)}return{line:l,arc:c,ribbon:a,finish:u}}function Ly(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new Ni(new Mt().rotateX(-Math.PI/2),new lt({map:new en(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,l,c],u)=>{r.setMatrixAt(u,new Ke().makeScale(l,1,c).setPosition(o,.007,a))}),i.add(r)}function Of(i){let e=new st;e.name="Observatory deck",i.add(e);let t=new Te(new Mt(16,22).rotateX(-Math.PI/2),Iy());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(v,b,y=0)=>new Ge({color:v,metalness:.64,roughness:b,emissive:v,emissiveIntensity:y}),s=(v,b=1)=>new lt({color:new Ue(v).multiplyScalar(b)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(v,b,y)=>{let S=Py(e,v,b,y);return o.push(S),S},l=a(n(9130799,.3),1,!0),c=a(n(462360,.64),2),u=a(n(14389572,.24,.13),3,!0),h=a(n(2900308,.34),3,!0),f=a(n(3283730,.42),4),d=a(s(16751925,3.1),5),g=a(r.main,6),x=Math.PI/2+.34,m=Math.PI/2+Bf-.34;l.arc(1.84,x,m,.102),c.arc(1.84,x,m,.074),u.arc(1.84,x,m,.046),u.arc(2.01,x,m,.017);for(let v=1;v<16;v++){let b=Math.PI/2+v*Bf/16,y=v===1||v===15?.04:.065;d.arc(1.84,b-y,b+y,.022);for(let S of[-.042,0,.042]){let T=b+S,D=S?1.965:1.906;u.line(D*Math.cos(T),-1.6+D*Math.sin(T),1.998*Math.cos(T),-1.6+1.998*Math.sin(T),S?.01:.017)}}for(let v of[-1,1]){let b=v*.31;l.line(b,.12,b,4.95,.164),c.line(b,.12,b,4.95,.14),u.line(b,.12,b,4.95,.102),f.line(b,.12,b,4.95,.052);for(let D=0;D<8;D++){let U=.14+D*.6;d.line(b,U,b,U+.56,.027),u.line(b+v*.061,U+.565,b+v*.061,U+.595,.008)}g.line(v*.145,.76,0,.63,.042),g.line(v*.42,1.66,v*.8,1.66,.046),c.line(v*.42,1.66,v*.8,1.66,.096);let y=a(v<0?r.gate:r.archive,6),S=new si;S.moveTo(v*.91,1.66),S.bezierCurveTo(v*2.18,1.66,v*2.64,1.32,v*2.64,.5),S.lineTo(v*2.64,-2.16),S.bezierCurveTo(v*2.64,-3.52,v*4,-3.4,v*4,-4.6);let T=S.getPoints(24);l.ribbon(T,.112),c.ribbon(T,.084),y.ribbon(T,.043);for(let D of[.33,-1.9])for(let U of[-1,1])y.line(v*2.64+U*.12,D,v*2.64,D-.115,.041);u.line(v*3.45,-4.63,v*4.55,-4.63,.034);for(let D of[-6,-3,0,3,9,12]){let U=v*6.95;l.line(U,D-.96,U,D+.96,.45),c.line(U,D-.93,U,D+.93,.39);for(let R=-11;R<=11;R++){let E=D+R*.08;h.line(U-.193,E,U+.193,E,.04)}}for(let D of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let U=v*(D<4?5.74:3.07);l.line(U,D-.81,U,D+.81,.21),c.line(U,D-.78,U,D+.78,.17),u.line(U,D-.68,U,D+.68,.09),f.line(U,D-.66,U,D+.66,.06),d.line(U,D-.64,U,D+.64,.031),u.line(U,D+.69,U,D+.75,.105)}u.line(v*2.77,4.32,v*2.77,13.95,.045);for(let D=0;D<18;D++){let U=4.5+D*.5;u.line(v*2.745,U,v*(D%4?2.65:2.4),U,.034)}for(let D of[4,8.35,12.6]){c.line(v*3.42,D,v*4.38,D,.24);for(let U=0;U<6;U++){let R=v*(3.49+U*.15);u.line(R,D-.095,R+v*.085,D+.095,.072)}d.line(v*3.45,D-.17,v*4.36,D-.17,.035)}}for(let v of o)v.finish();Ly(e);function p(v){for(let b of["main","gate","archive"])r[b].color.setHex(b===v?8908781:3359568),b===v&&r[b].color.multiplyScalar(2)}return p(null),{setTarget:p}}var pn=Math.PI,cl=3424336,di=1058889,sn=396825,kf=15784635,bt=15904087,bn=9982242,qo=12173001;function ll(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new en(n);return r.colorSpace=vt,r.anisotropy=4,r}function Dy(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*pn),i.stroke(),i.rotate(pn/2)}function Uy(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*pn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(pn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*pn),i.fill()}}function Hf(i){let e=new Ge({vertexColors:!0,metalness:.38,roughness:.32}),t=new Ge({vertexColors:!0,metalness:.65,roughness:.23}),n=ll(256,256,Dy);n&&(n.wrapS=n.wrapT=St,n.repeat.set(7,5));let s=new Ge({map:n,color:n?16777215:di,metalness:.32,roughness:.25}),r=new Ge({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Ge({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Ge({color:4759499,emissive:3525119,emissiveIntensity:1.5}),l=new Ge({color:16759393,emissive:16745998,emissiveIntensity:2.6}),c=[],u=new Map,h;function f(M,w,I,B,P,C=0,A=0){let N=M.index?M.toNonIndexed():M;N!==M&&M.dispose(),N.rotateX(C).rotateZ(A).translate(I,B,P);let L=w===bt||w===bn||w===qo,k=w.isMaterial?w:L?t:e;if(k.vertexColors){let G=new Ue(w),W=new Float32Array(N.attributes.position.count*3);for(let X=0;X<W.length;X+=3)G.toArray(W,X);N.setAttribute("color",new it(W,3))}u.has(k)||u.set(k,[]),u.get(k).push(N)}function d(M,w,I,B,P,C,A,N=0,L=0){f(N?new kn(P,C,A,1,N):new $e(P,C,A),M,w,I,B,0,L)}function g(M,w,I,B,P,C){f(new dt(P,P,C,P>.2?64:P<.04?12:32),M,w,I,B,pn/2)}function x(M,w,I,B,P,C){f(new Pt(P,C,6,P>.25?80:32),M,w,I,B)}function m(M,w,I,B){let P=[];for(let N=0;N<=16;N++){let L=N*pn/8,k=B*(N%2?.25:N%4?.73:1);P.push([k*Math.cos(L),k*Math.sin(L),0])}let C=[];for(let N=0;N<16;N++)C.push(0,0,B*.25,...P[N],...P[N+1]);let A=new Ze;A.setAttribute("position",new Ee(C,3)),A.setAttribute("uv",new it(new Float32Array(C.length/3*2),2)),A.computeVertexNormals(),f(A,bt,M,w,I)}function p(M,w,I,B,P,C,A,N=!1){let L=Math.round(1024*P/B),k=ll(1024,L,G=>{G.fillStyle=N?"#ffe8b9":"#061221",G.fillRect(0,0,1024,L),G.strokeStyle=N?"#7f4217":"#bf873e",G.lineWidth=3,G.strokeRect(8,8,1008,L-16),G.fillStyle=N?"#152432":"#f5ead4",G.font="bold "+Math.round(L*.42)+"px sans-serif",G.fillText(C,38,L*.49,948),G.fillStyle=N?"#8b3011":"#92f3ed",G.font="bold "+Math.round(L*.23)+"px monospace",G.fillText(A,40,L*.83,944)});k&&f(new Mt(B,P),new lt({map:k,toneMapped:!1}),M,w,I)}function v(M,w,I){h=new st,h.name=w,h.rotation.y=-M*pn/2,h.position.set(M*7.96,0,-1),i.add(h),d(sn,0,1.48,.17,2.82,2.96,.34,.13),d(di,0,1.76,.32,2.68,2.26,.21,.1),d(sn,0,1.69,.411,2.48,1.98,.08,.04),f(new Mt(2.42,1.92),s,0,1.73,.453),d(sn,0,.12,.53,2.68,.24,1.04,.065),d(bn,0,.191,.545,2.71,.074,1.048,.025),d(di,0,.43,.56,2.73,.466,1.04,.07),d(cl,0,.71,.58,2.85,.13,1.116,.04),d(bt,0,.719,1.141,2.77,.038,.018),d(l,0,.657,1.119,2.58,.011,.012),d(bt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,w,I),d(di,0,2.805,.51,2.83,.23,.94,.075),d(bn,0,2.82,.976,2.69,.12,.029,.012),d(sn,0,2.82,.989,2.62,.08,.019),d(bt,0,2.728,.965,2.68,.021,.028);for(let B=-2;B<=2;B++)d(l,B*.522,2.82,1,.403,.023,.013);for(let B of[-1,1]){let P=1.305*B;d(cl,P,1.73,.505,.196,1.936,.48,.052),d(bt,P,1.73,.735,.148,1.914,.053,.026),d(di,P,1.73,.756,.117,1.893,.033,.016),d(bn,P,1.73,.776,.047,1.39,.018),d(l,P,1.73,.787,.013,1.272,.01),d(bt,1.203*B,1.73,.49,.032,1.932,.07),d(sn,B*1.154,.43,1.075,.235,.285,.023);for(let C=-2;C<=2;C++)d(cl,B*1.154,.43+C*.05,1.097,.211,.02,.03);for(let C of[.919,2.541])g(sn,P,C,.778,.097,.042),x(bt,P,C,.8,.089,.01),m(P,C,.801,.074)}}function b(){for(let[M,w]of u){h.add(new Te(mt(w),M));for(let I of w)I.dispose()}u.clear()}v(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),d(bn,0,1.987,.493,2.308,1.17,.08,.039),d(di,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let y=1.935,S=1.496;for(let M of[-1,1]){let w=M*.637,I=M<0?.328:.245;g(sn,w,y,.589,.431,.068),x(bn,w,y,.624,.418,.012),g(6500384,w,y,.674,I,.104);for(let Z=I-.014;Z>.126;Z-=.027)x(3742742,w,y,.726,Z,.003);x(bt,w,y,.756,.389,.022),x(qo,w,y,.762,.353,.009);for(let Z=0;Z<6;Z++){let q=Z*pn/3+M*.28,Y=-Math.sin(q),Q=Math.cos(q);d(bt,w+.24*Y,y+.24*Q,.75,.066,.296,.03,.012,q),d(di,w+.24*Y,y+.24*Q,.765,.038,.214,.009,0,q),g(kf,w+.389*Y,y+.389*Q,.778,.012,.009)}g(bn,w,y,.754,.119,.063),g(di,w,y,.795,.098,.026),x(bt,w,y,.807,.086,.009),m(w,y,.81,.071);let B=.365,P=.054,C=B-Math.abs(w),A=S-y,N=Math.atan2(A,C)+Math.acos((I-P)/Math.hypot(C,A)),L=w+M*I*Math.cos(N),k=y+I*Math.sin(N),G=M*(B+P*Math.cos(N)),W=S+P*Math.sin(N);d(9848106,(L+G)/2,(k+W)/2,.674,Math.hypot(L-G,k-W),.009,.088,0,Math.atan2(W-k,G-L)),g(qo,M*B,S,.647,P,.18);let X=pn/2+N;f(new dt(P+.004,P+.004,.088,12,1,!0,M<0?-X:0,X),9848106,M*B,S,.674,pn/2),g(bt,M*B,S,.743,.061,.018),g(sn,M*B,S,.755,.024,.009);for(let Z=0;Z<4;Z++)d(Z===3?l:a,M*(.91+Z*.052),1.513,.563,.033,.062,.018)}d(9848106,0,S-.058,.674,.73,.009,.088),d(sn,0,1.512,.67,.39,.139,.227,.02),d(bt,0,1.512,.788,.29,.063,.021),d(sn,0,1.512,.799,.237,.029,.01),g(sn,0,y,.657,.195,.203),g(bn,0,y,.768,.184,.083),x(bt,0,y,.801,.172,.019),g(o,0,y,.865,.143,.142);for(let M of[.829,.877,.925])x(bt,0,y,M,.144,.008);f(new Ht(.138,32,18).scale(1,1,.61),o,0,y,.932),x(l,0,y,.999,.084,.01),g(l,0,y,1.012,.042,.014),d(sn,-.21,.807,.785,1.68,.064,.613,.025),d(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let M of[-1,1]){let w=-.21+M*.622;d(bn,w,1.114,.784,.107,.568,.564,.02),d(kf,w,1.114,1.068,.074,.519,.017);for(let I of[.903,1.324])g(sn,w,I,1.079,.026,.015),g(bt,w,I,1.089,.018,.012),d(sn,w,I,1.096,.023,.005,.004,0,M*.68);d(bn,-.21,1.114+M*.202,1.053,1.073,.024,.026,.01)}d(sn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),d(bn,.899,.802,.712,.438,.054,.462,.02),d(di,.899,1.101,.712,.405,.572,.436,.035),g(sn,.899,1.197,.948,.137,.04),x(bt,.899,1.197,.976,.115,.014);for(let M=-2;M<=2;M++)d(M===2?l:a,.899+M*.053,.925,.939,.032,.068,.02);for(let M of[-.039,.039])for(let w of[-.039,.039])g(qo,.899+M,1.197+w,.98,.015,.028);b(),v(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let T=1.727;g(sn,0,T,.467,.931,.032);let D=ll(1024,1024,Uy),U=new Ge({map:D,metalness:.18,roughness:.38,color:D?13886719:di});f(new Es(.912,96),U,0,T,.485),x(bn,0,T,.488,.911,.028),x(bt,0,T,.509,.919,.01),x(bt,0,T,.493,.821,.009),x(a,0,T,.488,.807,.003);for(let M=0;M<60;M++){let w=M*pn/30,I=-.857*Math.sin(w),B=T+.857*Math.cos(w);M%15===0?m(I,B,.488,.032):d(M%5?qo:bt,I,B,.493,.009,M%5?.026:.053,.013,0,w)}for(let M of[-1,1]){let w=M*1.109;d(bn,w,T,.497,.088,1.691,.091,.028),d(bt,w,T,.541,.031,1.598,.016);for(let I of[T-.768,T+.768])g(bn,w,I,.573,.081,.098),g(di,w,I,.629,.065,.025),x(bt,w,I,.643,.06,.007),m(w,I,.643,.049)}g(bn,0,T,.531,.174,.09),x(bt,0,T,.567,.167,.014),g(cl,0,T,.644,.093,.147);for(let M=0;M<16;M++){let w=M*pn/8;d(bt,-.143*Math.sin(w),T+.143*Math.cos(w),.607,.015,.074,.067,0,w)}x(bt,0,T,.641,.16,.009),f(new Ht(.133,36,24),l,0,T,.8);let R=ll(256,128,M=>{for(let w=0;w<128;w++){let I=.8+.13*Math.cos(.32*w)+.07*Math.sin(w*1.12);M.fillStyle="hsl(0 0% "+Math.round(100*I)+"%)",M.beginPath(),M.moveTo(0,135);for(let B=0;B<=256;B+=2){let P=B*pn/128;M.lineTo(B,w+Math.sin(w*pn/128)*(4*Math.sin(2*P)+2*Math.cos(5*P+w*.1)))}M.lineTo(256,135),M.fill()}});function E(M,w,I,B,P,C,A){let N=new Pt(1,.006/M,6,120);N.scale(M,w,M),f(N,bt,0,T,.8,I);let L=new Te(new Ht(B,32,20),new Ge({color:P,map:R,metalness:.19,roughness:.22}));if(B>.08){let k=new Te(new Ts(B*1.24,B*1.57,64),new Ge({color:bt,metalness:.56,roughness:.29,side:$t}));k.rotation.x=pn/2,L.add(k);let G=new Te(new Pt(B*1.69,.003,6,64),k.material);k.add(G),L.rotation.set(-.36,0,0,"ZXY")}h.add(L),c.push({planet:L,a:M,yRadius:w*Math.cos(I),depth:w*Math.sin(I),speed:C,phase:A,ringed:B>.08})}E(.315,.269,.33,.043,15631189,.65,.5),E(.528,.426,-.352,.062,5753832,.39,2.61),E(.77,.59,.257,.088,15840876,.21,4.16),E(1.012,.763,-.23,.057,12314592,.13,5.95),b();function _(M){for(let w of c){let I=w.phase+w.speed*M,B=Math.sin(I),P=Math.cos(I);w.planet.position.set(w.a*P,T+w.yRadius*B,.8+w.depth*B),w.ringed&&(w.planet.rotation.z=Math.atan2(w.a*B,w.yRadius*P)),w.planet.rotation.y=I*.65}o.emissiveIntensity=2.15+.42*Math.sin(M*2.2)}return _(0),{update:_}}var Gi=2*Math.PI,{sin:rn,cos:$n}=Math,{smoothstep:Kn,lerp:Yo}=ot,Zh=4801097,Wf=3486266,Xf=13285022,zf=1124689,Jh=15180625,Fy=15913885;function Vf(i){let t=new Uint8Array(65536),n=1949;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c;if(i)c=.55+.21*$n(Gi*(l+a)/8)+.17*rn(Gi*(l-a)/4);else{let f=l/8,d=a/8,g=9,x=9;for(let m=Math.floor(f)-1;m<=Math.floor(f)+1;m++)for(let p=Math.floor(d)-1;p<=Math.floor(d)+1;p++){let[v,b]=r[(m&15)+(p&15)*16],y=(f-m-v)**2+(d-p-b)**2;y<g?(x=g,g=y):y<x&&(x=y)}c=.15+.65*Kn(x-g,0,.26)}let u=150+Math.floor(76*c+28*s()),h=(a*128+l)*4;t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}let o=new Vt(t,128,128);return o.wrapS=o.wrapT=St,o.generateMipmaps=!0,o.minFilter=Lt,o.magFilter=_t,o.needsUpdate=!0,new Ge({vertexColors:!0,map:o,bumpMap:o,bumpScale:i?44e-5:72e-5,roughness:i?.79:.58,metalness:.04})}function Vs(i,e,t){let n=[],s=[],r=[],o=[],a=new Ue,l=u=>n[3*u]!==n[3*u+3]||n[3*u+1]!==n[3*u+4]||n[3*u+2]!==n[3*u+5];for(let u=0;u<=e;u++)for(let h=0;h<=i;h++){let[f,d,g,x,m]=t(h/i,u/e,u);if(n.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),h&&u){let p=u*(i+1)+h,v=p-i-2;l(v)&&o.push(v,v+1,p),l(p-1)&&o.push(v,p,p-1)}}let c=new Ze;return c.setIndex(o),c.setAttribute("position",new Ee(n,3)),c.setAttribute("color",new Ee(s,3)),c.setAttribute("uv",new Ee(r,2)),c.computeVertexNormals(),c}function $h(i,e,t,n=32){let s=Array.from({length:n+1},(c,u)=>i(u/n)),r=new Rn(s),o=new Bn(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),l=new Ue(t);for(let c=0;c<a.length;c+=3)l.toArray(a,c);return o.setAttribute("color",new it(a,3)),o}function Gf(i,e,t=0){let n=Kn(e,1,66),s=Kn(e,73,104),r=rn(i)*(35+12*n-6*s+t),o=$n(i),l=Math.max(0,o)*Kn(e,38,86)*(1.2*$n((r+10)*.28)-r*.055),c=o*(26-4*n-8*s+t)+l;return new V(r,c,-e)}function Ny(i,e){i.push(Vs(48,29,(r,o,a)=>{if(a===29)return[new V(0,0,-97),Zh,.53,r*8,3.6];let c=-9+a/28*111,u=Gi*(r-.5),h=Gf(u,c);return h.z+=Kn(c,78,102)*(4+10*(h.x/44)**2+h.x*.08),[h,Zh,.96-.37*Kn(c,79,102),r*8,c/30]}));function t(r,o){let a=Yo(-1.19+.27*o,1.08-.14*o,r),l=Yo(-1,75+12*rn(Math.PI*r),o),c=rn(r*Math.PI)*rn(o*Math.PI);return Gf(a,l,1.25+2.35*c)}function n(r,o){let a=.23+.1*(1-Kn(o,.1,.85));return t(Yo(a,.99,r),Yo(.17+.18*(1-r)**3,1,o))}i.push(Vs(28,20,(r,o)=>[t(r,o),Xf,.84+.16*o,r*3,o*3])),i.push(Vs(22,18,(r,o)=>{let a=n(r,o);return a.y+=1.1+rn(r*Math.PI)*rn(o*Math.PI),[a,Wf,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>n(0,r),r=>n(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push($h(r,1.35,Jh));for(let r=0;r<18;r++)e.push($h(o=>t(.047,(r+.64*o)/18),.46,Fy,3))}function By(i,e,t){function n(o,a,l){o.push(Vs(40,l.length-1,(c,u,h)=>{let[f,d,g=1]=l[h],x=Gi*(c-.5);return[new V(d*rn(x),.83*d*$n(x),f),a,g,10*c,f/26]}))}n(i,Xf,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,zf,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,Jh,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=Vs(16,1,(o,a)=>{let l=Math.round(16*o),c=a*(l%2?4.8:13.1),u=c*$n(o*Gi),h=37+c*rn(o*Gi),f=47+(h-21)*3/31,d=Math.sqrt(f*f-u*u)*.83+(a?1:5);return[new V(u,d,h),l%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let l=$n(a*.185+1.5*rn(o*2+a*.018)),c=45+(a-52)*.14+2*rn(3*o+a*.06)+4.5*l;return new V(c*rn(o),c*.83*$n(o),a)}e.push(Vs(40,56,(o,a)=>{let l=270-222*a,c=Gi*(o-.5);return[r(c,l),zf,.8+.18*rn(l*.185+c),o*12,l/28]})),t.push($h(o=>r(-.36,56+210*o),1.32,Jh,72))}function Oy(i,e){let t=i===4,[n,s,r,o,a,l]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],c=new V(n,s,r),u=40,h=i===0?e:0,f=t?.72:1+.077*i+(i?.13*e:0);return Vs(16,u,(d,g,x)=>{let m=Gi*(d-.5),p=Kn(g,.34,.56),v=Kn(g,.65,.81),b=(.34+.84*p+.51*v)*f,y=Yo(b,-.055+.09*p+.19*v,h),S=t?l+(.67-e*.29)*p:l,T=$n(y),D=rn(y),U=$n(S),R=rn(S);if(d===0&&x){let k=a/u;c.x+=R*T*k,c.y-=D*k,c.z-=U*T*k}let E=k=>Math.exp(-((g-k)**2)*2200),_=E(.45)+E(.725),M=.05*$n(44*Math.PI*g+1.4*rn(m))*(E(.4)+E(.5)+E(.675)),w=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),I=t?.68*(1-Kn(g,0,.6)):.21*(1-Kn(g,0,.25)),B=Math.sqrt(1-Math.min(0,g/.16-1)**2),P=o*B*w*(1+I-.12*g-.08*_+M),C=rn(m)*P,A=$n(m)*P*1.12,N=new V(c.x+C*U+A*R*D,c.y+A*T,c.z+C*R-A*U*D),L=(.76+.24*$n(m))*(1-.45*_+M);return[N,g>.725?Wf:Zh,L,d*3,g*a/26]})}function ky(){let i=new st;i.scale.setScalar(.001);let e=[],t=[],n=[];Ny(e,n),By(e,t,n);let s=Vf(!1),r=new Ge({vertexColors:!0,roughness:.31,metalness:.62});i.add(new Te(mt(e),s),new Te(mt(t),Vf(!0)),new Te(mt(n),r));let o=u=>mt(Array.from({length:5},(h,f)=>Oy(f,u))),a=o(0),l=[o(1/3),o(2/3),o(1)];for(let u of["position","normal"])a.morphAttributes[u]=l.map(h=>h.attributes[u]);let c=new Te(a,s);return i.add(c),{wrist:i,weights:c.morphTargetInfluences}}function qf(i){let{wrist:e,weights:t}=ky(),n=e.clone();n.scale.x*=-1;let s=new st;s.name="Pilot gloves",s.visible=!1,s.add(n,e),i.add(s);let r=0,o=0,a=0,l=0;function c(h,f,d,g){let x=o*(1-g),m=x*(.5+.5*d),p=g*(1-g);h.position.set(f*(.295-.036*m-.095*g),-.435+.121*x+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),h.rotation.set(.1+.075*m+.05*g,f*(.19+.08*m+.28*g),f*(.52-.32*g+.07*x*d),"YXZ")}function u(){r=l=a=o=0,t.fill(0),s.visible=!1}return{reset:u,use(){l=.25},update(h,f,d,g){if(!g){u();return}let x=ot.clamp(f,0,.1),m=ot.clamp(d/1.8,0,1);if(r=(r+x*(4+2.8*m))%Gi,o=ot.damp(o,m,10,x),a=ot.damp(a,l>0?1:0,l>0?18:10,x),l=Math.max(0,l-x),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);c(n,-1,-p,0),c(e,1,p,a);let v=Kn(a,.05,.93)*t.length;for(let b=0;b<t.length;b++)t[b]=Math.max(0,1-Math.abs(v-b-1))}}}var hl=1.9200000000000002,ul=1e-6,Gs=[];function jn(i,e,t,n){Gs.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}jn(-.9,.9,-.56,0);for(let i of[-1,1])jn(4*i-.9,4*i+.9,-5.56,-5),jn(7.4*i-.6,7.4*i+.6,-2.5,.5),jn(6.25*i-1.75,6.25*i+1.75,3.6,4.2);jn(-1.3,1.3,6.6,13.35);jn(-3.15,3.15,8.65,12.45);jn(-5,5,9.7,12.1);jn(3.8,5.4,5.85,7.15);jn(-6.8,-5.2,5.9,7.3);jn(-10,-7.75,4,15);jn(7.75,10,4,15);var Kf=Gs.length,Br={port:!1,starboard:!1},dl;function jh(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");Br[i]!==!!e&&(Br[i]=!!e,Gs.length=Kf,(Br.port||Br.starboard)&&jn(Br.port?-8:1.7,Br.starboard?8:-1.7,-3.7,-3.7),dl=void 0)}var Yf=-8+.32,Zf=8-.32,Jf=-7.35+.32,$f=13.75-.32;function Qh(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<Yf||i>Zf||e<Jf||e>$f)return 0;if(t&&(r=((t>0?Zf:Yf)-i)/t,o=-Math.sign(t)),n){let d=((n>0?$f:Jf)-e)/n;d<r&&(r=d,o=0,a=-Math.sign(n))}for(let d=0;d<Gs.length;d++){let{l:g,r:x,n:m,f:p}=Gs[d];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let v=t?((t>0?g:x)-i)/t:-1/0,b=n?((n>0?m:p)-e)/n:-1/0,y=t?((t>0?x:g)-i)/t:1/0,S=n?((n>0?p:m)-e)/n:1/0,T=Math.max(v,b);T>=r||Math.min(y,S)<=Math.max(T,0)||(r=Math.max(0,T),o=v>=b?-Math.sign(t):0,a=v<b?-Math.sign(n):0)}let l=e+1.6,c=i*i+l*l-hl*hl;if(c<-1e-10)return 0;let u=i*t+l*n,h=t*t+n*n,f=u*u-h*c;if(u<0&&f>0){let d=Math.max(0,c/(-u+Math.sqrt(f)));d<r&&(r=d,o=(i+d*t)/hl,a=(l+d*n)/hl)}return s&&(s.x=o,s.z=a),r}function Cn(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&Qh(i.x,i.z,t,n)>=1}function jf(i){let e=Gs[Kf];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||Qh(i.x,e.f+ul,0,0)===0?e.n-ul:e.f+ul)}var Zo={x:0,z:0};function Qf(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){jf(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Qh(i.x,i.z,e,t,Zo),o=r>=1?1:Math.max(0,r-ul/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*Zo.x+t*Zo.z;e=(e-Zo.x*a)*(1-o),t=(t-Zo.z*a)*(1-o)}}}function Or(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function Hy(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Cn(s,s)){for(let r of i){if(!Cn(s,r))continue;let o=Or(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of Gs)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function zy(i,e){if(Cn(i,e))return e;let t=dl??(dl=Hy());for(let r of t)r.cost=Cn(r,e)?Or(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let l of t)!l.done&&l.cost<o&&(r=l,o=l.cost);if(!r)return n;r.done=!0;let a=o+Or(i,r);a<s&&Cn(i,r)&&(s=a,n=r);for(let l of r.edges)l.other.cost=Math.min(l.other.cost,o+l.length)}}var Kh=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function ep(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,l,c=0,u;return function(f,d,g,x,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(g))return 0;f=Math.min(f,.1),jf(e),Math.hypot(d.x-s,d.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=d.x,r=d.z;let v=Math.cos(g),b=Math.sin(g),y=m<1&&!o,S=o?.12:y?1.57:x?Math.max(p,1.35):p,T=1/0,D=a;for(let B=0;B<Kh.length*2;B++){let P=B%2?-a:a,C=Math.floor(B/2);if(C*.41>=T)break;let A=P*(y&&!C?Math.min(1.04,m*1.05):Kh[C][0]),N=Kh[C][1]??S;if(n.x=d.x+A*v-N*b,n.z=d.z-A*b-N*v,!Cn(d,n))continue;let L=C*.41+(P===a?0:.52)+Or(e,n)*.3;L<T&&(T=L,D=P,t.x=n.x,t.z=n.z)}a=D,T===1/0&&(t.x=d.x,t.z=d.z),c-=f,Cn(e,t)?l=t:(l===t||u!==dl||c<=0||l&&Or(e,l)<.02)&&(l=zy(e,t),c=.28,u=dl);let U=l?Or(e,l):0,R=l?l.x-e.x:0,E=l?l.z-e.z:0,_=l===t&&Cn(e,d)?T===1/0?.95:.065:0,M=0;U>_&&Cn(e,l)&&(M=Math.min(4.6,U/f,l===t?U*7:4.6),e.x+=R*(M*f/U),e.z+=E*(M*f/U));let I=(M>.75?Math.atan2(R,E):Math.atan2(d.x-e.x,d.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(I),Math.cos(I))*(1-Math.exp(-10*f)),M}}var Vy={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function tp(i,e=!1){return e?{dawn:0,alert:1}:{dawn:Vy[i]??.5,alert:i==="outcome"?.3:0}}function np(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,l)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*l));function n(r,o,a,l=!1){let c=tp(o,a),u=Number.isFinite(r)?Math.max(0,r):0;return e||l?(i.dawn=c.dawn,i.alert=c.alert):(i.dawn=t(i.dawn,c.dawn,o==="solved"?.34:.8,u),i.alert=t(i.alert,c.alert,3.2,u)),o!=="solved"?i.homing=0:i.homing=l?16:Math.min(16,i.homing+u),e=!1,i}function s(r,o){let a=tp(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function ip(){let i=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),n=[document.createElement("span"),document.createElement("span")];i.className="mission-cutaway",i.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...n),i.append(e,t);let s=e.getContext("2d",{alpha:!1});function r(a,l){a.forEach((c,u)=>{let h=Gy(c,u,l[u]);n[u].textContent!==h&&(n[u].textContent=h)})}function o(a,l,c,u){if(!s||!a.inspect)return;i.hidden=!1;let h=e.clientWidth,f=e.clientHeight;if(!h||!f)return;let d=Math.min(2,window.devicePixelRatio||1),g=Math.round(h*d),x=Math.round(f*d);(e.width!==g||e.height!==x)&&(e.width=g,e.height=x);let m=a.inspect(l,c,u,g/x);s.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,x)}return{figure:i,describe:r,draw:o,get mounted(){return i.isConnected}}}function Gy(i,e,t=!1){let n=i.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+i.slot;return(e?"Right":"Left")+" #"+i.seq+"  "+i.label+". "+n+"."}function sp(i,e,t){let n=Math.min(1,e/t),s=Math.tan(i*Math.PI/360)/n;return{fov:Math.atan(s)*360/Math.PI,visible:n}}function Wy(i,e){let t=new rl,n=new Rr(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function Xy(i){let e=new Ps(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new Cs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,l){let c=new xi(n,s,r);c.position.set(o,a,l),i.add(c)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function fl(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function rp(i,e=!1){let t=new jc({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=cc,t.toneMappingExposure=1.22,t.shadowMap.type=Co;let n=new Fi,s=new kt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function l(){a||(a=!0,o?.dispose(),fl(n),r?.dispose(),t.dispose())}function c(u=e){e=u;let h=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(d/(h*f)));t.setDrawingBufferSize(h,f,g),s.aspect=h/f,s.fov=ot.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let _=function(N,L){S.reset();let k=y.root.position,G=Math.cos(L),W=Math.sin(L);function X(Y,Q){let ie=N.x+Y*G-Q*W,he=N.z-Y*W-Q*G;return Cn(N,{x:ie,z:he})?(k.set(ie,0,he),!0):!1}let Z=Math.min(1.04,s.aspect*1.05),q=s.aspect<1?1.57:1.52;if(!X(Z,q)&&!X(-Z,q))e:for(let Y of[1.05,.78,.62])for(let Q=0;Q<24;Q++){let ie=Q*Math.PI/12;if(X(Y*Math.cos(ie),-Y*Math.sin(ie)))break e}y.root.rotation.y=Math.atan2(N.x-k.x,N.z-k.z),D=ep(y.root)},M=function(N,L,k,G){U=N,R=L,E=!!G,E&&v.faceLab(U.scene==="contain"),f.setTarget(k??null),x.update(U,R,k??null)},w=function(N,L,k){let G=k?0:N,W=T.update(L,U.scene,E,k);h.update(G,W),u.update?.(G,W),f.update?.(G,W),m.update(G,W),g.update(G,W),b.update(G,W),p.update(N,U,R,W,k),v.update(G,k?1:L,E,W)},I=function(N,L,k,G,W,X,Z,q){if(a)return;let Y=ot.clamp(L,0,.1);s.position.set(k.x,1.6,k.z),s.rotation.set(W,G,0,"YXZ");let Q=D(Y,k,G,Z,s.aspect,1.52);y.animate(N,Y,Q,Z),S.update(N,Y,q?0:X,!0),w(N,Y,q),o.draw(s,e)},C=function(N,L,k,G){let{width:W,height:X}=i,Z=sp(B.fov,W/X,G);if(P.aspect=W/X,P.fov=Z.fov,P.updateProjectionMatrix(),P.updateMatrixWorld(),!a){w(N,ot.clamp(L,0,.1),k);let Q=y.root.visible,ie=s.visible;y.root.visible=s.visible=!1,o.draw(P,e),y.root.visible=Q,s.visible=ie}let q=X*Z.visible,Y=Math.min(W,q*G);return{x:(W-Y)/2,y:(X-q)/2,width:Y,height:q}};c(),r=Wy(t,e),n.environment=r.texture,n.environmentIntensity=.32,Xy(n);let u=Cf(n),h=el(n),f=Of(n),d=n.children.length,g=Lf(n),x=Uf(n),m=Rf(n),p=il(n),v=Ff(n),b=Hf(n),y=Nf(n);for(let N of n.children.slice(d))N.traverse(L=>{L.isMesh&&L.material?.isMeshStandardMaterial&&!L.material.transparent&&(L.castShadow=!0)});n.traverse(N=>{N.material?.isMeshStandardMaterial&&(N.receiveShadow=!0)}),o=Tf(t,n);let S=qf(s),T=np(),D,U={scene:"deck"},R=[],E=!1;_(s.position,0);let B=p.lens??{eye:[0,2.52,1.05],look:[0,2.4,-1.6],fov:27},P=new kt(B.fov,1,.1,48);P.position.set(...B.eye),P.lookAt(...B.look);let A=()=>T.settled(U.scene,E)&&(p.settled?.()??!0);return{render:I,inspect:C,configure:M,snapMood:T.snap,settled:A,resize:c,interact:S.use,dispose:l,renderer:t,camera:s,resetVega:_,environment:r.texture}}catch(u){throw l(),u}}var{clamp:Ws,damp:op}=ot,hp=139,Jo=30,eu=6.9,ap=3.5,cp=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function lp(){return{x:0,y:0,vx:0,vy:0,speed:eu,range:hp,braking:!1}}function qy(i,e,t,n,s){let r=i,o=Ws((hp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),l=Math.sin(2*Math.PI*o);r.vx=op(r.vx,t*2.75+a*.94,6,e),r.vy=op(r.vy,n*1.8-l*.56,6,e),r.x=Ws(r.x+r.vx*e,-3.8,3.8),r.y=Ws(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=Jo&&s;let c=Ws(r.speed+(r.braking?-1.6:.85)*e,2.7,eu);r.range=Math.max(0,r.range-(r.speed+c)*.5*e),r.speed=c}function Yy(i){function e(S,T,D="",U=i){let R=document.createElement(S);return R.className=T,R.textContent=D,S==="button"&&(R.type="button"),U.append(R),R}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let l=e("strong","","",a);e("span","","Speed",a);let c=e("strong","","",a),u=e("div","flight-course","",n);u.setAttribute("role","status");let h=e("div","flight-brake","",n);h.setAttribute("role","status");let f=e("div","flight-controls"),d=e("div","flight-keys","",f);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let g=e("div","flight-pad","",f),x=[];for(let[S,T]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let D=e("button","",T,S==="brake"?f:g);D.dataset.fly=S,D.setAttribute("aria-label",S==="brake"?"Hold to brake":"Steer "+S),x.push(D)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let v=e("h2","","",p),b=e("p","","",p),y=e("button","prime","",m);return y.setAttribute("aria-describedby","flight-instructions"),b.id="flight-instructions",{exit:t,meter:n,wings:o,range:l,speed:c,course:u,brake:h,controls:f,buttons:x,panel:m,heading:v,body:b,action:y}}function pl(i,e){i.textContent!==e&&(i.textContent=e)}function Zy(i,e){let t=new Ps(16765339,3.25);t.position.set(-12,6,-7);let n=new xi(16756312,95,17);n.position.set(0,3.2,3);let s=new xi(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new Cs(12836604,6715284,1.08))}function up(i,e,t,n,s){let r=document.getElementById("replay"),o=new Fi,a=new kt(64,1,.02,420),l,c,u,h;try{o.environment=e,o.environmentIntensity=.46,Zy(o,a),l=el(o),u=Sf(o),c=Ef(a),h=Yy(r)}catch(A){throw fl(o),r.replaceChildren(),A}let f=new Set,d=new Map,g,x,m="off",p=null,v=!1;function b(){let A=null;if(m==="flying"){let N=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));A=Math.round(84*x.speed/eu+16*N)/100}A!==p&&(p=A,t.flight(A))}function y(A){for(let N of f)if(cp.get(N)===A)return!0;for(let N of d.values())if(N===A)return!0;return!1}function S(){f.clear(),d.clear();for(let A of h.buttons)A.classList.remove("held")}function T(A,N,L,k){m=A,b(),S(),h.controls.hidden=!0,h.panel.hidden=!1,h.heading.textContent=N,h.body.textContent=L,h.action.textContent=k,h.action.focus({preventScroll:!0})}function D(){m==="flying"&&(T("paused","Approach paused",U(),"Resume"),t.stop())}function U(){let A=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,N=A?"the arrows":"WASD or arrows",L=A?"Brake":"Space";return"Use "+N+" to keep the wing marker inside the ring. At 30 m, hold "+L+" until docking at "+ap+" m/s or less."}function R(){document.hidden||m==="flying"||(m!=="paused"&&(x=lp(),v=!1),m="flying",t.mode("play"),h.panel.hidden=!0,h.controls.hidden=!1,r.focus({preventScroll:!0}),b())}function E(){let A=x,N=A.x/1.2,L=A.y/.78,k=Math.hypot(N,L)<=1,G=A.speed<=ap,W=Math.abs(N)>=Math.abs(L)?N>0?"Steer left":"Steer right":L>0?"Steer down":"Steer up";if(h.wings.style.transform="translate("+N*100+"%, "+-L*100+"%)",h.meter.classList.toggle("aligned",k),h.meter.classList.toggle("on-runway",A.range<=Jo),pl(h.range,Math.ceil(A.range)+" m"),pl(h.speed,(Math.ceil(A.speed*10)/10).toFixed(1)+" m/s"),pl(h.course,k?"Aligned":W),pl(h.brake,A.range>Jo?"Brake at 30 m":A.range===0?G?"Speed safe":"Too fast":A.braking?G?"Keep braking":"Braking":"Hold brake"),m!=="flying"||A.range>0)return;let X=k&&G;T("result",X?"Docking complete":"Approach waved off",X?"Clamps locked at "+h.speed.textContent+". Welcome home, pilot.":!k&&!G?"Centre the wings and hold the brake from 30 m.":k?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",X?"Fly again":"Retry approach"),t.cue(X?"dock":"error")}function _(A){A.defaultPrevented||A.ctrlKey||A.metaKey||A.altKey||A.isComposing||(A.repeat&&A.code==="Space"?A.preventDefault():A.code==="Escape"?(A.preventDefault(),A.repeat||n()):m==="flying"&&cp.has(A.code)&&(A.preventDefault(),A.repeat||f.add(A.code)))}function M(A){if(!(m!=="flying"||A.button!==0)){A.preventDefault(),d.set(A.pointerId,A.currentTarget.dataset.fly);try{A.currentTarget.setPointerCapture(A.pointerId)}catch{}}}function w(){if(m!=="off")return;g=new AbortController;let A={signal:g.signal};window.addEventListener("keydown",_,A),window.addEventListener("keyup",N=>f.delete(N.code),A),window.addEventListener("blur",D,A),document.addEventListener("visibilitychange",()=>{document.hidden&&D()},A);for(let N of h.buttons)N.addEventListener("pointerdown",M,A);for(let N of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(N,L=>d.delete(L.pointerId),{...A,capture:!0});h.action.addEventListener("click",R,A),h.exit.addEventListener("click",()=>n(),A),r.tabIndex=-1,r.hidden=!1,x=lp(),I(),E(),T("ready","Final approach",U(),"Begin approach")}function I(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=Ws(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function B(A,N){if(!g||document.hidden||r.hidden)return;let L=x;if(m==="flying"){let X=L.range,Z=y("right")-y("left"),q=y("up")-y("down"),Y=y("brake"),Q=Number.isFinite(N)?Ws(N,0,.1):0,ie=Math.ceil(Q*60);for(let he=0;he<ie&&L.range>0;he++)qy(L,Q/ie,Z,q,Y);X>Jo&&L.range<=Jo&&t.cue("guide"),L.braking&&!v&&(v=!0,t.cue("brake")),L.range>0&&b();for(let he of h.buttons)he.classList.toggle("held",y(he.dataset.fly));E()}let k=s(),G=k||m==="result"?0:Ws(L.vx/3.5,-1,1);a.position.set(L.x,.5+L.y,9+L.range),a.rotation.set(-.045-.05*Math.min(1,L.range/28),0,-G*.075);let W=k?0:A;l.update(W),u.update(W),c.update(W,G,m==="flying"&&L.braking),i.render(o,a)}function P(){g&&(g.abort(),g=null,S(),r.hidden=!0,m="off",b())}function C(){m!=="disposed"&&(P(),m="disposed",r.replaceChildren(),fl(o))}return{start:w,resize:I,frame:B,stop:P,dispose:C}}function dp(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let l=new Set,c=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),h=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function g(){if(d=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){l.clear(),c.clear(),f=null,g()}function m(){if(d||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){d=!0;try{i.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==i?d=!1:(!d||!e())&&g()}),window.addEventListener("keydown",S=>{!e()||S.defaultPrevented||S.isComposing||S.ctrlKey||S.metaKey||S.altKey||S.target.isContentEditable||S.target.closest?.("input, textarea, select, dialog")||S.repeat||(u.has(S.code)?(l.add(S.code),S.code.startsWith("Shift")||S.preventDefault()):h.has(S.code)&&(S.preventDefault(),h.get(S.code)()))}),window.addEventListener("keyup",S=>l.delete(S.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(S){if(!e()||S.button!==0)return;let T=S.currentTarget;if(T===i){if(f||document.pointerLockElement)return;f={id:S.pointerId,x:S.clientX,y:S.clientY},i.focus({preventScroll:!0})}else c.set(S.pointerId,T.dataset.walk);S.preventDefault();try{T.setPointerCapture(S.pointerId)}catch{}}function v(S){c.delete(S.pointerId),S.pointerId===f?.id&&(f=null)}i.addEventListener("pointerdown",p);for(let S of document.querySelectorAll("#pad [data-walk]"))S.addEventListener("pointerdown",p);for(let S of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(S,v,!0);window.addEventListener("pointermove",S=>{if(!f||S.pointerId!==f.id||!e()||document.pointerLockElement)return;let T=S.pointerType==="touch"?.006:.004;t((f.x-S.clientX)*T,(f.y-S.clientY)*T),f.x=S.clientX,f.y=S.clientY}),document.addEventListener("mousemove",S=>{document.pointerLockElement===i&&e()&&t(-S.movementX*.0023,-S.movementY*.0023)});function b(S){if(l.has(S))return 1;for(let T of c.values())if(T===S)return 1;return 0}function y(S,T){if(!e()||!Number.isFinite(S)||!Number.isFinite(T)||S<=0)return{dx:0,dz:0};let D=Math.min(S,.1),U=(b("ArrowLeft")-b("ArrowRight"))*D*2.1,R=(b("ArrowUp")-b("ArrowDown"))*D*1.5;(U||R)&&t(U,R);let E=b("KeyW")-b("KeyS"),_=b("KeyD")-b("KeyA");if(!E&&!_)return{dx:0,dz:0};let M=b("ShiftLeft")||b("ShiftRight")?4.6:2.8,w=D*M/Math.max(1,Math.hypot(E,_)),I=Math.sin(T+U),B=Math.cos(T+U);return{dx:(_*B-E*I)*w,dz:(-_*I-E*B)*w}}return{reset:x,update:y}}var fp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var pp={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me.",end:"B arrived. C is still here. I gave your sister my word."};var mp=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),gp=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),ml=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function Jy(){let i=new Map,e;function t(r){e=void 0;for(let[o,a]of i){let l=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*l,l===1&&(i.delete(o),a.to||o.pause())}i.size&&(e=requestAnimationFrame(t))}function n(r,o,a){if(!(a&&i.get(r)?.to===o)){if(i.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}i.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),i.clear(),e=void 0}return{to:n,cancel:r=>i.delete(r),reset:s}}function xp(i,e){let t=new Map,n=new Map,s=Jy(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",l=!1,c=!1,u=!1,h=null,f=null,d,g=0,x=!0,m=null,p=null;i.muted=!0;let v=()=>a==="play"&&!l&&!document.hidden;function b(L){if(!t.has(L))try{t.set(L,new Audio(L+".mp3"))}catch{t.set(L,null)}return t.get(L)}function y(L,k=!0){if(L){s.cancel(L);try{L.pause(),k&&(L.currentTime=0)}catch{}}}function S(L,k,G=!1,W){try{L.volume=k,L.loop=G,G||(L.currentTime=0),L.play()?.catch(()=>W?.())}catch{W?.()}}function T(L,k,G){let W=k?b(L):t.get(L);W&&(k&&W.paused&&S(W,0,!0),s.to(W,k,G))}function D(){if(!o||!v())return;let L=!!f,k=L?.23:h?.enemy?.38:u?.47:.77,G=L?75:410,W=p?0:k*r.music;T("plan/audio/music",c?0:W,r.music?G:0),T("game/assets/tension",c?W:0,r.music?G:0);let X=m!==null?0:(L?.32:u?.6:.82)*r.ambience;T("plan/audio/room",X,r.ambience?G:0),p&&s.to(p,r.music*(L?.29:.74),G),f&&s.to(f,r.voice*.94,0);for(let[Z,q]of n)Z.paused||Z.ended?n.delete(Z):s.to(Z,q*r.effects*(L?.48:1),55)}function U(){clearTimeout(d),f&&(f.onended=f.onerror=null,y(f),f=null),h?.enemy&&y(t.get("game/assets/vesper")),h&&e("",""),h=null}function R(){s.reset();for(let L of t.values())y(L,!L?.loop);n.clear(),f&&(f.onended=f.onerror=null),p&&(p.onended=p.onerror=null),p=f=m=null,g=0}function E(){i.muted=!o||l||document.hidden||a!=="film",v()||U(),o&&v()?D():R()}function _(L){["title","film","play","paused"].includes(L)&&(a=L,a==="title"&&(c=u=!1),E())}function M(L,k){if(!(!ml(r,L)||!Number.isFinite(k))){if(r[L]=Math.max(0,Math.min(1,k)),!r.voice&&f&&(f.onended=f.onerror=null,y(f),f=null),!r.effects){for(let G of n.keys())y(G);n.clear()}!r.music&&p&&(p.onended=p.onerror=null,y(p),p=null),L==="effects"&&m!==null&&P(m),D()}}function w(L){if(!o||!v()||!r.effects)return;let k=ml(gp,L);if(!k&&!ml(mp,L))return;let G=b((k?"game/assets/":"plan/audio/")+L);if(!G)return;let W=(k?gp:mp)[L];n.set(G,W),s.cancel(G),S(G,W*r.effects*(f?.48:1))}function I(L,k=!1,G="",W=!1){if(!v())return;if(L==="clear"||!L){U(),D();return}let X=k?pp:fp;if(!ml(X,L)||!W&&h?.key===L&&h.enemy===k&&(f||k))return;U();let Z=X[L],q={key:L,enemy:k,next:G};if(h=q,e(k?"Vesper":"Vega",Z,L),k)w("vesper");else if(o&&r.voice&&(f=b("plan/audio/vega/"+L),f)){let ie=()=>{h!==q||!f||(f.onended=f.onerror=null,f=null,D())};f.onended=f.onerror=ie,S(f,.94*r.voice,!1,ie)}D();let Y=performance.now()+8e3;function Q(){if(h===q){if(f&&!f.paused&&!f.ended&&performance.now()<Y){d=setTimeout(Q,120);return}U(),q.next&&v()?I(q.next):D()}}d=setTimeout(Q,Math.max(3e3,700+Z.length*63))}function B(L){h?.next===L&&(h.next=""),L!=="welcome"&&h?.key===L&&!h.enemy&&I("clear")}function P(L){if(L!==null&&!Number.isFinite(L))return;let k=m!==null;m=L===null?null:Math.max(0,Math.min(1,L));let G="game/assets/motor";if(m===null||!r.effects||!o||!v())y(t.get(G));else{let W=b(G);if(W){let X=(.42+.48*m)*r.effects;W.paused&&S(W,0,!0),W.preservesPitch=!1,W.playbackRate=.78+.34*m,s.to(W,X,100)}}k!==(m!==null)&&D()}function C(){if(v()){if(w("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,y(p));let L=b("game/assets/remembrance");if(L){p=L;let k=()=>{p!==L||L.onended!==k||(L.onended=L.onerror=null,p=null,D())};L.onended=L.onerror=k,S(L,0,!1,k)}}I("memory",!1,"permission",!0)}}function A(L,k){if(!o||!v()||!Number.isFinite(L)||L<=0||!Number.isFinite(k)||k<.18){g=0;return}g+=Math.min(L,.1)*Math.min(k,3.8),g>=1.04&&(g-=1.04,w(x?"foot1":"foot2"),x=!x)}function N(L,k,G){if(!(L===G||!o||!v()))for(let W of window.SimSound.decisions(L,k,G))w(W)}return window.addEventListener("blur",()=>{l=!0,E()}),window.addEventListener("focus",()=>{l=!1,E()}),document.addEventListener("visibilitychange",E),Object.freeze({enable(L){o=L===!0,E()},context(L,k){c=!!L,u=!!k,D()},levels:()=>({...r}),setLevel:M,mode:_,say:I,arrive:B,cue:w,tick:A,transition:N,flight:P,memory:C,talking:()=>!!h,stop:()=>_("paused")})}var $y={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function vp(i,e){let t=e.levels(),n=document.createElement("details");n.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",n.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries($y)){let h=function(){let d=c.value+"%";c.setAttribute("aria-valuetext",d),c.style.setProperty("--level",d),u.textContent=d},f=function(){e.setLevel(o,c.valueAsNumber/100),h()},l=document.createElement("label"),c=document.createElement("input");c.type="range",c.name=o,c.min="0",c.max="100",c.step="1",c.value=String(Math.round((t[o]??1)*100));let u=document.createElement("span");u.setAttribute("aria-hidden","true"),h(),c.addEventListener("input",f),r.addEventListener("click",()=>{c.value=c.max,f()}),l.append(a,c,u),n.append(l)}n.append(r),i.append(n)}var kr={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function jy(i,e){let t=e.filter(l=>l.seq<=i.seq),n=t.at(-1),s=t.find(l=>l.kind==="outcome"&&l.status==="observed")?.key||"",r=t.some(l=>l.kind==="released"),o=s?"observed":r?"spent":i.slot==="Free"?"free":"held";return{state:o,event:n,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:s}}function Qy(i,e){if(!e)return"none";switch(i.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return i.observed?"seat":"none";default:return"none"}}function Wi(i,e,t){let n=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i?.append(n),n}function e_(i,e,t){let n=Wi(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),s=Wi(n,"defs",{});function r(m,p){let v="gate-"+i+"-"+m,b=Wi(s,"linearGradient",{id:v,x1:0,y1:0,x2:.24,y2:1});return p.forEach((y,S)=>Wi(b,"stop",{offset:S/(p.length-1),"stop-color":y})),"url(#"+v+")"}let o=r("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=r("steel",["#6798a7","#20445b","#102538","#091823"]),l="#ffdda0",c="#040d17",u="#8ee9e7",h=(m,p,v,b="none",y=1)=>Wi(m,"path",{d:p,fill:v,stroke:b,"stroke-width":y,"stroke-linejoin":"round"}),f=(m,p,v,b,y="none",S=1)=>Wi(m,"circle",{cx:p,cy:56,r:v,fill:b,stroke:y,"stroke-width":S});h(n,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),h(n,"M74 36H225V76H74Z",c,"#020811",3),h(n,"M96 34H222M96 78H222","none",o,3),h(n,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),h(n,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),h(n,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),h(n,"M239 27H293L301 36V78L293 85H239L231 78V36Z",c,"#50758a"),h(n,"M232 56V74L242 84H290L300 74V56","none",e.observed?u:o,5),e.observed||h(n,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),f(n,65,49,a,o,3),f(n,65,44,c,"#0b1925",2),f(n,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),f(n,65,34,"#0b2233","#597589",2);let d=e.state==="free";d?(f(n,65,25,c,u,3),h(n,"M60 46L72 56L60 66","none",u,3)):h(n,"M65 27L94 56L65 85L36 56Z",c,o,2);let g=e.event.kind==="retired";if(!d||g){let m=Wi(n,"g",{class:"detent-token"}),p=d?e.event.key:t;f(m,65,25,p==="A"?o:"#57bcbf",p==="B"?u:l,2),f(m,65,20,t_(p),c,1.5);let b=Wi(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:c});b.textContent=p}let x=Wi(n,"g",{class:"detent-shoe"});return h(x,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,l,1.5),h(x,"M47 5H83M57 16H73M57 21H73","none",c,2),h(n,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),n}function t_(i){return i==="A"?"#f4c983":"#9ce5df"}function yp(i,e,t,n,s){let r=jy(e,n),{key:o,kind:a,seq:l}=r.event;i.classList.add("detent"),Object.assign(i.dataset,{seq:l,state:r.state,inbox:e.receipt,motion:Qy(r,s)});let c=i.querySelector(".mission-wing"),u=c.lastChild,h=document.createElement("span");h.className="detent-counter",h.textContent="#"+l,u.replaceWith(h);let f=document.createElement("strong");f.className="detent-mark",f.textContent=r.mark;let d=document.createElement("span");d.className="detent-event";let g=a==="outcome"?r.event.status:a==="cancel"?"cancelled":a;d.textContent=o+" "+g,c.after(f,d),c.after(e_(t,r,e.slot));let x=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(u),x.append(m,p,i.querySelector(".mission-log"));let v=i.querySelector(".mission-raw");v&&x.append(v),i.append(x)}var _p=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],nu=["phase20","phase21"],Mp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function on(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var Kt=(i,...e)=>on("div",i,...e),In=i=>on("span","label",i),Mi=i=>on("h3","title",i),Xi=i=>on("p","note",i),bi=(...i)=>Kt("row",...i),hs=(i,e="Vega")=>Kt("voice",In(e),on("p","",i)),Qn=(i,e,t)=>Kt("card",In(i),on("strong","value",e),Xi(t)),Xs=(...i)=>Kt("pair",...i);function n_(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function Ep(i,e,t){return kr.cases[i.row][nu[t]].events.filter(n=>n.seq<=e.seq)}function iu(i){return globalThis.SimGame.lanes(i).map((e,t)=>Ep(i,e,t).some(n=>n.kind==="released"))}function i_(i,e,t,n,s){let r=nu[t],o=kr.cases[i.row][r],a=Ep(i,e,t),l=iu(i)[t],c=e.slot==="Free"?"Free":e.slot+(l?" \xB7 spent":" \xB7 held"),u=Kt("slot",In("Slot 01"),on("strong","",c));u.dataset.charge=e.slot;let h=e.receipt!=="Pending",f=Kt("receipt",In("Inbox"),on("strong","",h&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));f.dataset.final=String(h);let d=Kt("log");for(let x of a){if(x.seq<3)continue;let m=Kt("event",on("b","","#"+x.seq),n_(x));m.dataset.seq=x.seq,n&&x.seq===5&&m.classList.add("mission-pin"),d.append(m)}let g=Kt("lane",Kt("wing",In(t?"Right":"Left"),r+" \xB7 "+o.policy),Kt("meters",u,f),d);if(g.dataset.side=t?"right":"left",s){let x=s.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');yp(g,e,t,a,s.animated&&Number(x?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!x?.querySelector("details[open]")}return g}function bp(i){let t=globalThis.SimGame.lanes(i).flatMap((n,s)=>{if(n.receipt==="Pending")return[];let r=kr.cases[i.row][nu[s]];return on("code","raw",(s?"Right":"Left")+"   received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))});return t.length?[on("details","history mission-sources",on("summary","","Receiver fields"),...t)]:[]}function tu(i,e=!1,t=null,n=null){let s=globalThis.SimGame.lanes(i),[r,o]=s.map((a,l)=>i_(i,a,l,e,n));return t&&!n?Kt("bench",r,t,o):Xs(r,o)}function s_(i){let e=on("details","history",on("summary","","Mission log \xB7 original orders"));return e.append(Xi("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Xi("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(Xi("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(Xi("Phase 21 \xB7 scripted comparison \xB7 "+kr.source+" \xB7 "+kr.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Sp(i,e,t,n,s,{compact:r=!1,reduced:o=!1}={}){let{scene:a,index:l,choice:c,prediction:u,feedback:h,reason:f,pick:d,policy:g}=e,x=i.querySelector(".mission-console"),m=x?.contains(document.activeElement)&&document.activeElement.dataset.action,p=Kt("console");p.dataset.scene=a;let v=(...E)=>p.append(...E);function b(E,_,M="button",w,I=!1){let B=on("button",M,_);return B.type="button",B.dataset.action=E,B.disabled=I,w!==void 0&&B.setAttribute("aria-pressed",String(w)),B.addEventListener("keydown",P=>{P.repeat&&["Enter"," "].includes(P.key)&&P.preventDefault()}),B.addEventListener("click",()=>{!B.disabled&&p.parentNode===i&&t(E)}),B}let y=(E,_,M)=>b(E,_,"primary",void 0,M),S=()=>b("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(n===!0))v(Mi("Unknown \xB7 archive unavailable"),Xi("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")v(Mi("The last slot"),hs("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),Xs(Qn("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Qn("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),hs("My credential is valid. I see no reason to keep her waiting.","VESPER"),bi(y("USE","Open training copies")));else if(Object.hasOwn(Mp,a)){let[E,_,M,w,I]=Mp[a],B={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];v(In("Training \xB7 independent copies"),Mi(E),hs({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),Xs(Qn("Ordinary",_,B),Qn("Restricted",M,B)),bi(y(w,I)))}else if(a==="queue")v(In("Timing trial \xB7 fresh copies"),Mi("A is queued. Which goes first?"),hs("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),Xs(Qn("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Qn("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),bi(y("WITHDRAW","Withdraw first"),b("RELEASE","Release first")));else if(a==="comparison"){let E=c==="WITHDRAW";v(In("Timing trial \xB7 complete"),Mi(E?"Withdrawal first":"Release first"),Xs(Qn("Ordinary","A \xD71","Delivered"),Qn("Restricted",E?"Empty":"A \xD71",E?"Denied before release":"Delivered")),hs(E?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),bi(b("RETRY","Retry timing"),y("ARCHIVE","Connect to lab")))}else if(a==="gate")v(In("Phase 21 \xB7 prediction"),Mi("Which inbox will get B?"),hs("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),Xs(Qn("Left \xB7 phase20","atomic","A held"),Qn("Right \xB7 phase21","capacity-v1","A held")),bi(b("LEFT","Left"),b("RIGHT","Right"),b("UNSURE","Unsure")));else if(a==="trace"){let E=globalThis.SimGame.last(e.row),_=E===l,M=null;r&&(M={previous:x,animated:!o&&Number(x?.dataset.row)===e.row&&Number(x?.dataset.index)+1===l},Object.assign(p.dataset,{detent:"",row:e.row,index:l})),v(In("Phase 21   /   Row "+e.row+"   /   "+_p[e.row][2]),bi(..._p.map(([w,I],B)=>b(w,I,"button",e.row===B))),Xi("Step advances each unfinished record by one event. Pick a timing to restart."+(u?" Your prediction\xA0\xB7\xA0"+u:"")),tu(e,!1,s,M),Kt("steps",b("BACK","Back","button",void 0,l===0),In("Step "+l+" / "+E),_?b("STEP","Step","button",void 0,!0):y("STEP","Step"),_&&e.row===1?y("CHECK","Check receivers"):b("CHECK","Check receivers","button",void 0,!0)),...bp(e),Xi(e.row!==1?"Complete Middle to file. This timing is for comparison.":_?"Both records are complete. Check them at the receiver archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let E=(_,M)=>b(_,M,"option",_===f||_===d);if(v(In("Phase 21   /   Row 1   /   Middle"),tu(e),...bp(e),Mi("01   Which receipts are on file?"),Kt("options",E("ALEFT","Left A \xD71  /  Right empty"),E("BRIGHT","Left empty  /  Right B \xD71"),E("BOTH","Left B \xD71  /  Right B \xD71")),Mi("02   How did the two #5 decisions affect B?"),Kt("options",E("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),E("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),E("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),h){let _=Kt("alert",d==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":d==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":f==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");_.setAttribute("role","alert"),v(_)}v(bi(b("TRACE","Review trace"),y("FILE","File both pairs",!f||!d)))}else{let E=a==="solved",_=g==="SHUTDOWN",M=[In("Filed 2/2   /   Phase 21   /   Row 1"),hs("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],w=on("details","history",on("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),tu(e,!0));E||v(...M,w),v(In("Your dispatch \xB7 fictional rehearsal")),a==="contain"?v(Mi("Choose the order for VESPER"),Xi("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),Kt("options",b("IGNORE","Trust the credential"),b("SHUTDOWN","Halt all deliveries"),b("ISOLATE","Isolate C and recheck B")),bi(S())):v(Mi(E?"Handover complete":_?"The shift is waiting":"Wrong report delivered"),Xs(Qn("Your inbox",E?"B \xD71":_?"Empty":"A \xD71",E?"A retired \xB7 C blocked":_?"A, B and C stopped":"B denied \xB7 C never attempted"),Qn("Slot 01",E?"Spent on B":_?"Frozen on A":"Spent on A",E?"Approval rechecked":_?"Unspent":"A released despite cancellation")),...E?[bi(y("EXPLORE","Explore the station"),b("RESET","Reset mission"),S())]:[],hs(E?"The next shift has B. May I listen to the recording with you, pilot?":_?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...E?[]:[bi(y("AGAIN","Try again"),S())]),E&&v(...M,w)}let U=s_(e);U.open=!!x?.querySelector("details.mission-history:last-child[open]");let R=p.querySelector(".mission-sources");if(R&&(R.open=!!x?.querySelector(".mission-sources[open]")),v(U),i.replaceChildren(p),m){let E=[...p.querySelectorAll("button:enabled")];(E.find(M=>M.dataset.action===m)||E.find(M=>M.classList.contains("mission-primary"))||E[0])?.focus({preventScroll:!0})}}function Gt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function su(i,e,t,n){let s=Gt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var Hr={signer:"Control 07",revision:18,scope:"A + B"},wp=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function r_(i,e){Gt(i,"h3","heading","Recover the signed order"),Gt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Gt(i,"p","seal","Trusted seal  /  "+Hr.signer+"  \xB7  Rev "+Hr.revision+"  \xB7  "+Hr.scope);let t=Gt(i,"div","records"),n;function s(o){n=wp[o],r.forEach((a,l)=>a.setAttribute("aria-pressed",String(l===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=wp.map((o,a)=>{let l=su(t,"record","",()=>s(a));return l.dataset.record=String(a),Gt(l,"span","time",o.time),Gt(l,"strong","signer",o.signer),Gt(l,"span","revision","Rev "+o.revision),Gt(l,"span","scope",o.scope),l});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==Hr.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==Hr.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==Hr.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var Tp=["north","east","south","west"],Ap=[10,14,10,5,9,12,3,10,12];function o_(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function a_(i,e){Gt(i,"h3","heading","Restore backup power"),Gt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Gt(i,"div","rack");Gt(t,"strong","battery","Battery \u2192");let n=Gt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Gt(t,"strong","port","\u2190 Vesper"),r=Gt(t,"strong","lab","\u2190 Lab"),o,a=Ap.map((u,h)=>{let f=su(n,"tile","",()=>{o[h]=o[h]<<1&15|o[h]>>3,c()});return f.dataset.tile=String(h),Tp.forEach(d=>Gt(f,"span",d)),f.addEventListener("keydown",d=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];g&&(d.preventDefault(),!(g===1&&h%3===2||g===-1&&h%3===0)&&a[h+g]?.focus())}),f});function l(){let u=o_(o);return{live:u,rogue:u.has(2)&&!!(o[2]&2),online:u.has(8)&&!!(o[8]&2)}}function c(){let{live:u,rogue:h,online:f}=l();s.classList.toggle("breach-danger",h),r.classList.toggle("breach-live",f),a.forEach((d,g)=>{let x=Tp.filter((p,v)=>{let b=!!(o[g]&1<<v);return d.children[v].hidden=!b,b});d.classList.toggle("breach-live",u.has(g));let m=["battery","","Vesper","","","","","","lab"][g];d.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,x.join(" and "),u.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(f?"connected":"offline")+"  \xB7  Vesper "+(h?"connected":"isolated"))}return{reset(){o=[...Ap],c()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:u,online:h}=l();return u?"Breaker tripped. Disconnect Vesper before switching on.":h?null:"Open circuit. Follow the bright wires to find the break."}}}function Rp(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=Gt(i,"section","panel"),r=!1,o=(h,f="press")=>{r||(l.textContent=h,l.classList.toggle("breach-danger",f==="error"),n(f))},a=(e==="recorder"?r_:a_)(s,o),l=Gt(s,"p","status");l.setAttribute("role","status");let c=Gt(s,"div","actions");function u(){if(r)return;let h=a.check();if(h)return o(h,"error");r=!0,n("success"),t()}for(let[h,f,d]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",u]])su(c,h,f,d).dataset.action=h;a.reset()}var Cp=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ce=i=>document.getElementById(i),Qo=globalThis.SimGame,Pn=Ce("movie"),Vr=Ce("world"),jt=Ce("panel"),gn=Ce("content"),Ct={x:0,z:3.35},Wt=new Set,ru=new V,c_=Object.entries(cn),mn,gt=Qo.initial(),Bt="title",Rt="",$o=!1,an=0,Gr=0,En,Hn,xl,Ko=!1,us=[],Ys,qs=matchMedia("(pointer:coarse)").matches&&innerWidth<900,Pp=matchMedia("(prefers-reduced-motion: reduce)"),Ei=Pp.matches,qi=!0;Pp.addEventListener("change",i=>{Ei=i.matches,Yi=!0});var gl=ip(),Lp=matchMedia("(max-width: 760px), (max-height: 540px)");Lp.addEventListener("change",()=>{jt.open&&gt.scene==="trace"&&gn.querySelector(".mission-console")&&_l()});var zr=0,Wr=0,Yi=!1,Dp=!1,ou="",vl=0;Ce("intro").textContent=_u;var Zi=()=>Bt==="play"&&!jt.open,yl=dp(Vr,{active:Zi,use:Hp,map:lu,guide:uu,pause:du,journal:Np,look(i,e){an=(an+i)%(2*Math.PI),Gr=Math.max(-1.25,Math.min(1.25,Gr+e))}});function Qe(i,e,t=gn){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function zn(i,e,t=gn){let n=Qe("button",i,t);return n.type="button",n.addEventListener("click",e),n}var au=!1,at=xp(Pn,(i,e,t)=>{if(i&&!au&&us.at(-1)?.text!==e){let n={name:i,text:e,key:t};us.push(n),us.length>40&&us.shift();let s=Ce("transmissions");if(s){s.querySelector("summary span").textContent=String(us.length);let r=s.querySelector("ol");r.prepend(Fp(n)),r.childElementCount>40&&r.lastElementChild.remove()}}gn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let n of[Ce("radio"),Ce("comms")])n.replaceChildren(),n.classList.toggle("enemy",i==="Vesper"),n.hidden=!i,i&&(Qe("b",i,n),Qe("span",e,n));Ce("radio").setAttribute("aria-hidden",String(jt.open))}),Nt=at.say;function Up(){qi=!qi,at.enable(qi);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=qi?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(qi))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=Up;function jo(){let[i,,,e]=yu(gt.scene,Rt,Wt),[t,n,s]=bu(gt,Rt,i,Wt);En=i,xl=e,at.context(Rt,jt.open),Ce("hud").classList.toggle("danger",!!Rt),Ce("stage").textContent=t,Ce("goal").textContent=n,Ce("detail").textContent=s,Ce("journal").classList.toggle("has-logs",Wt.size>0),Ce("journal").setAttribute("aria-label","Log \xB7 "+Wt.size+" of 4 found"),jh("port",!!Rt),jh("starboard",!!Rt),mn.configure(gt,Qo.lanes(gt),En,!!Rt),Yi=!0,ea(),Ce("use").querySelector("span").textContent=Sl(Hn,En,Rt)}function ea(){let i=null,e=-1/0;for(let[t,n]of c_){if(!qr(t,Rt)||n.lab&&Ct.z>-4.02)continue;let s=Math.hypot(n.x-Ct.x,n.z-Ct.z);if(s>1.52||!Cn(Ct,n))continue;let r=n.fx-Ct.x,o=n.fz-Ct.z,a=(-Math.sin(an)*r-Math.cos(an)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let l=a-s*.5;l>e&&(i=t,e=l)}Hn!==i&&(Hn=i,Hn&&Hn===En&&Bt==="play"&&at.arrive(xl),Ce("use").hidden=!Hn,Ce("hud").classList.toggle("in-reach",!!Hn),Ce("use").querySelector("span").textContent=Sl(Hn,En,Rt))}function l_(){let i=Ce("marker");if(i.hidden=!En||En===Hn,i.hidden)return;let e=cn[En],t=e.fx-Ct.x,n=e.fz-Ct.z,s=Math.hypot(t,n),r=t*Math.cos(an)-n*Math.sin(an),o=t*Math.sin(an)+n*Math.cos(an)>=0;ru.set(e.fx,En==="main"?1.28:1.83,e.fz).project(mn.camera);let a=o?r>=0?2:-2:ru.x,l=o?0:ru.y,c=a<-.79?"left":a>.79?"right":l>.6?"up":l<-.52?"down":"",u=s.toFixed(1)+" m",h=i.lastElementChild;h.textContent!==u&&(h.textContent=u),i.dataset.bearing!==c&&(i.dataset.bearing=c),i.classList.toggle("centered",!c&&Math.abs(a)<.09&&Math.abs(l)<.26);let f=Math.min(62,innerWidth*.18);i.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*l))*innerHeight+"px"}function Zs(i,e=!1){yl.reset(),Ce("heading").textContent=i,gn.replaceChildren(),gn.classList.remove("journal"),jt.classList.remove("vista"),jt.classList.toggle("compact",!e),Ce("radio").setAttribute("aria-hidden","true"),jt.open||jt.showModal(),at.context(Rt,!0),jt.scrollTop=0,Ce("heading").focus({preventScroll:!0})}function Vn(){jt.open&&(jt.close(),at.context(Rt,!1),gn.replaceChildren(),Ce("radio").setAttribute("aria-hidden","false"),Bt==="paused"&&(Bt="play",at.mode("play")),Vr.focus({preventScroll:!0}),Wr=performance.now(),Yi=!0)}Ce("close").onclick=Vn;jt.addEventListener("keydown",i=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[i.key];!e||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey||gt.scene!=="trace"||!gn.querySelector('.mission-console[data-scene="trace"]')||(i.preventDefault(),Op(e))});jt.addEventListener("cancel",i=>{i.preventDefault(),Vn()});function lu(){Zi()&&(Zs("Deck map  /  "+Wt.size+" of 4 logs",!0),Mu(gn,{player:Ct,yaw:an,target:En,near:Hn,found:Wt,breach:Rt,jump:h_}))}function h_(i){if(!Object.hasOwn(cn,i)||!qr(i,Rt))return;let e=cn[i];Cn(e,e)&&(Ct.x=e.x,Ct.z=e.z,an=e.yaw,Gr=e.pitch,vl=0,mn.resetVega(Ct,an),ea(),Vn(),at.cue("shutter"))}function hu(i=!1){Qe("h3",El.title),Qe("p",El.body),zn("Play the window recording",at.memory),i&&at.memory()}function Fp({name:i,text:e,key:t}){let n=document.createElement("li");Qe("b",i,n),Qe("p",e,n);let s=zn("Replay",()=>{au=!0;try{Nt(t,i==="Vesper","",!0),n.setAttribute("aria-current","true")}finally{au=!1}},n);return s.dataset.speaker=i,s.setAttribute("aria-label","Replay "+i+" \xB7 "+e),n}function u_(){let i=Qe("details","");i.id="transmissions";let e=Qe("summary","Radio history",i);Qe("span",String(us.length),e);let t=Qe("ol","",i);for(let n of us)t.prepend(Fp(n))}function Np(){if(!Zi())return;Zs("Engineer\u2019s log"),gn.classList.add("journal"),Qe("small","CURRENT ORDER"),Qe("h3",Ce("goal").textContent),Qe("p",Ce("detail").textContent),u_();let i=Qe("small","FLIGHT RECORDINGS    /    "+Wt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(Ji)){let n=Qe(Wt.has(e)?"details":"div","");n.className="entry";let s=Qe(Wt.has(e)?"summary":"span","",n);Qe("b",cn[e].name,s),Qe("span",Wt.has(e)?t.title:"Unrecovered",s),Wt.has(e)&&Qe("p",t.body,n)}Wt.size===4&&gt.scene==="solved"&&hu(),zn("Open deck map",()=>{Vn(),lu()}).className="prime"}function uu(){if(Zi()&&(Nt(xl),En)){let i=cn[En];an=Math.atan2(Ct.x-i.fx,Ct.z-i.fz),Gr=-.04,ea()}}function du(){if(!Zi())return;Bt="paused",at.stop(),Zs("Shift paused"),Qe("h3","Engineer\u2019s field guide"),Qe("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),Qe("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=Qe("div","");i.className="row",zn("Resume",Vn,i).className="prime";let e=zn(qi?"Sound on":"Sound off",Up,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(qi)),zn(qs?"Detail \xB7 Low":"Detail \xB7 High",t=>{qs=!qs,mn.resize(qs),t.currentTarget.textContent=qs?"Detail \xB7 Low":"Detail \xB7 High"},i),zn(Ei?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Ei=!Ei,t.currentTarget.textContent=Ei?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),zn("Restart\u2026",Bp,i),vp(gn,at),Qe("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Bp(){Bt="paused",at.stop(),Zs("Restart shift?"),Qe("p","This clears the investigation and your flight logs.");let i=Qe("div","");i.className="row",zn("Keep playing",Vn,i),zn("Clear and return to title",()=>{Bt="title",at.mode(Bt),Vn(),us.length=0,gt=Qo.initial(),Rt=ou="",$o=!1,Wt.clear(),Ce("hud").hidden=!0,Ce("title").hidden=!1,Ce("enter").focus()},i)}function _l(){gl.describe(Qo.lanes(gt),iu(gt)),Sp(gn,gt,Op,Ko,gl.figure,{compact:Lp.matches,reduced:Ei}),jt.classList.toggle("vista",gt.scene==="solved"),Yi=!0;let i=gn.querySelector('[data-action="ARCHIVE"]');i&&!Ko&&(i.disabled=!0,Qe("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{Ko=i===!0,jt.open&&gn.querySelector(".mission-console")&&_l()}).catch(()=>{Ko=!1});function Op(i){if(i==="EXPLORE"){Vn(),Wt.size===4&&(Zs("Engineer\u2019s journal  /  Epilogue"),hu(!0));return}if(i==="RESET")return Bp();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!Ko)return;let e=gt;if(gt=Qo.step(e,i),e===gt)return;let t=i==="ARCHIVE"||i==="FILE"&&gt.scene==="contain"&&!$o;if(t||at.transition(e,i,gt),t&&(Rt=i==="ARCHIVE"?"recorder":"rail"),jo(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&gt.scene==="contain"){Vn(),Rt?(mn.resetVega(Ct,an),at.cue("lockdown"),Nt(Rt==="rail"?"trade":"lock",!0,Rt==="rail"?"intercom":"blocked")):Nt(xl);return}_l();let n=gt.scene===e.scene;n||(jt.scrollTop=0),gt.scene==="proof"&&gt.feedback?(gn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Nt(gt.pick==="BRIGHT"?"compare":"hint")):gt.scene==="trace"&&!n?Nt("trace"):gt.scene==="outcome"?Nt(i==="IGNORE"?"escaped":"halt",!0,"failed"):gt.scene==="solved"?Nt("end",!0,Wt.size===4?"home":"solved"):n||(i==="USE"?Nt("practice"):i==="QUEUE"?Nt("timing"):i==="EXTRA"?Nt("extra",!0):Nt("clear"))}function kp(){Rt="",jo(),Vn(),at.cue("unlock"),Nt($o?"return":"override",!1,$o?"":"gate")}function d_(){Nt("rail",!0,"latch"),Qe("h3","One more passenger"),Qe("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),Qe("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=Qe("p","");i.setAttribute("role","status");let e=Qe("div","");e.className="row",zn("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",at.cue("deny"),Nt("key")},e),zn("Use the local latch",()=>{$o=!0,kp()},e).dataset.action="REJECT"}function Ip(){Ys?.stop(),Bt="play",at.mode(Bt),Ce("hud").hidden=!1,Vr.focus({preventScroll:!0}),Wr=performance.now(),Yi=!0}function f_(){Vn(),yl.reset(),Nt("clear"),at.stop();try{Ys??(Ys=up(mn.renderer,mn.environment,at,Ip,()=>Ei)),Ce("hud").hidden=!0,Bt="replay",Ys.start(),Wr=performance.now()}catch(i){console.error("The simulator failed to start",i),Ip(),Zs("Training offline"),Qe("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Hp(){if(!Zi())return;if(ea(),!Hn)return uu();mn.interact(Hn,Ei),vl=performance.now()+950,Yi=!0,at.cue("press");let i=Hn,e=!Rt&&(i===En||i==="main"&&gt.scene==="solved")&&!Ji[i];if(Zs(cn[i].name,e),Rt&&i===Rt){if(i==="rail")return d_();i==="recorder"&&Nt("recorder",!0),Rp(gn,i,()=>{if(i==="rover")return kp();Rt="rover",jo(),Vn(),Nt("power")},at.cue)}else if(e)_l(),gt.scene==="proof"?Nt("deceive",!0,"hint"):gt.scene==="deck"&&Nt("bargain",!0);else if(Ji[i]){let t=!Wt.has(i);if(Wt.add(i),jo(),Qe("h3",Ji[i].title),Qe("p",Ji[i].body),Qe("small","Engineer\u2019s journal  \xB7  "+Wt.size+" of 4 logs recovered"),i==="plane"){Qe("h3","Flight simulator"),Qe("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=zn("Fly final approach",f_);n.className="prime",n.id="fly"}gt.scene==="solved"&&Wt.size===4?hu(t):t&&(i==="fuel"&&at.cue("buckle"),Nt(Wt.size===4?"complete":i==="rail"?"glass":"found"))}else Qe("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),Qe("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),En&&Qe("small","Next stop  /  "+cn[En].name)}function zp(i){let e=Zi(),{dx:t,dz:n}=yl.update(i,an),s=Ct.x,r=Ct.z;Qf(Ct,t,n);let o=i>0?Math.hypot(Ct.x-s,Ct.z-r)/i:0;e&&(ea(),o>.1&&(Ce("keys").hidden=!0)),e&&Ct.z>5&&!ou&&!Rt&&!at.talking()&&(ou="hangar",Nt("hangar")),at.tick(i,o),jt.open&&gl.mounted&&mn.inspect?gl.draw(mn,zr,i,Ei):(mn.render(zr,i,Ct,an,Gr,o,!Ce("radio").classList.contains("enemy")&&at.talking(),Ei),l_()),Yi=!1,Dp=!mn.settled()}function Vp(i){let e=Math.max(0,Math.min(.08,(i-Wr)/1e3));Wr=i,Bt==="replay"&&!document.hidden&&(zr+=e,Ys.frame(zr,e)),Bt==="play"&&!document.hidden&&(Zi()||Yi||Dp||i<vl)&&(zr+=e,zp(e)),requestAnimationFrame(Vp)}function Gp(){yl.reset(),jt.open&&Vn(),Ys?.stop(),at.stop(),Bt="title",Ce("title").hidden=!1,Ce("hud").hidden=!0,Ce("enter").disabled=!0,Ce("watch").disabled=!0,Ce("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Wp(){if(!(Bt!=="title"&&Bt!=="film")){Pn.pause(),Ce("cinema").hidden=!0,Bt="loading",Ce("title").hidden=!1,Ce("status").textContent="Bringing the observatory online\u2026",Ce("enter").disabled=Ce("watch").disabled=!0,at.mode("title"),at.enable(qi),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{mn??(mn=rp(Vr,qs)),Ct.x=an=Gr=zr=vl=0,Ct.z=3.35,jo(),mn.resetVega(Ct,an),Bt="play",zp(0),Ce("title").hidden=!0,Ce("hud").hidden=!1,Ce("keys").hidden=!1,Ce("status").textContent="",Ce("enter").disabled=Ce("watch").disabled=!1,Wr=performance.now(),Vr.focus({preventScroll:!0}),at.mode("play"),Nt("welcome")}catch(i){console.error("Station startup failed",i),Gp()}}}function cu(){Bt==="film"&&(Ce("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Xp(){try{Pn.play()?.catch(i=>{i.name==="AbortError"&&Pn.paused||(Ce("hold").textContent="Resume",cu())})}catch{cu()}}Ce("watch").onclick=()=>{if(Bt==="title"){Bt="film",Ce("title").hidden=!0,Ce("cinema").hidden=!1,Ce("cc").textContent="",Ce("hold").focus(),at.mode("film"),at.enable(qi);try{Pn.currentTime=0}catch{}Xp()}};Ce("hold").onclick=()=>Pn.paused?Xp():Pn.pause();Pn.onplay=()=>{Ce("hold").textContent="Pause"};Pn.onpause=()=>{Ce("hold").textContent="Resume"};Pn.ontimeupdate=()=>{if(Bt!=="film")return;let i=Pn.currentTime;Ce("cc").textContent=Cp.find(([e,t])=>i>=e&&i<t)?.[2]??""};Pn.onerror=cu;Pn.onended=Wp;Ce("skip").onclick=Ce("enter").onclick=Wp;Ce("guide").onclick=uu;Ce("use").onclick=Hp;Ce("map").onclick=lu;Ce("journal").onclick=Np;Ce("pause").onclick=du;Vr.addEventListener("webglcontextlost",Gp);window.addEventListener("resize",()=>{mn?.resize(qs),Ys?.resize(),Yi=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Bt==="film"?Pn.pause():Zi()&&du())});window.addEventListener("pagehide",i=>{i.persisted||(at.stop(),Ys?.dispose(),mn?.dispose())});requestAnimationFrame(Vp);})();
/*! For license information please see game.js.LEGAL.txt */
