(()=>{var Xi=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),An={gate:Xi("Gate overlook",-4,-4.22),rail:Xi("Window rail",0,-6.1,0,.06),archive:Xi("Receiver archive",4,-4.22),recorder:Xi("Flight recorder",-5.75,-1,Math.PI/2),main:Xi("Main console",0,1.45,0,-.09,1.5),orrery:Xi("Orrery",5.75,-1,-Math.PI/2),fuel:Xi("Fuel pumps",-6,5,Math.PI),plane:Xi("Aircraft",0,5.4,Math.PI,.08),rover:Xi("Service rover",4.6,4.85,Math.PI)};function Sh(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Lo(i,e){return!e||An[i].lab===(e==="rail")}var Hd="Take the controls. A crew is waiting for you in orbit. Beyond the station, someone on the Moon is listening.",_s={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Th={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var q0=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Y0=`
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
  </svg>`;function qs(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function Z0(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":_s[i]?"Flight log":An[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Vd(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let l=document.createElement("div");l.className="deck-chart";let c=document.createElement("div");c.className="chart-face",c.innerHTML=Y0;let u=c.querySelector("svg");o&&qs(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let h=document.createElement("div");h.className="chart-index",q0.forEach(([x,m,p],v)=>{let{name:M,fx:y,fz:_}=An[x],w=document.createElement("button");w.type="button",w.dataset.jump=x,w.disabled=!Lo(x,o);let R=w.disabled?"sealed":x===n?"target":x===s?"here":"";w.className=(m<0?"port ":"starboard ")+R,w.style.top=(p+9)/24*100+"%";let C=document.createElement("span");C.textContent=String(v+1).padStart(2,"0"),C.setAttribute("aria-hidden","true");let A=document.createElement("small");A.textContent=Z0(x,w.disabled,n,s,r),w.append(C,M,A),w.addEventListener("click",()=>a(x)),h.append(w);let S=qs(u,"g",{class:"chart-pin "+R}),b=m*Math.max(2,8.85-Math.abs(p-_));qs(S,"path",{class:"chart-leader",d:`M${y} ${_}H${b}L${m*8.85} ${p}H${m*10.4}`}),qs(S,"circle",{cx:y,cy:_,r:.65}),qs(S,"text",{x:y,y:_+.24,"text-anchor":"middle"}).textContent=v+1,w.disabled||(qs(S,"circle",{cx:y,cy:_,r:1.18,fill:"transparent",stroke:"none"}),S.addEventListener("click",()=>w.click()),w.onfocus=w.onpointerenter=()=>S.classList.add("lit"),w.onblur=w.onpointerleave=()=>S.classList.remove("lit"))}),qs(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(d,g),l.append(c,h,f),i.replaceChildren(l)}function Ah(i,e=globalThis.SimGame){return i.scene==="trace"&&i.row===1&&i.index===e.last(1)}function Gd(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+An[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Ah(i)?s("04","Check receivers","Use the Gate console to open the archive."):s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Rh(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":An[i].name:""}var vf=0,du=1,yf=2;var pa=1,_f=2,Bi=3,ji=0,dn=1,an=2,ss=0,js=1,ma=2,fu=3,pu=4,Mf=5,Rs=100,bf=101,Ef=102,wf=103,Sf=104,Tf=200,Af=201,Rf=202,Cf=203,vc=204,yc=205,If=206,Pf=207,Lf=208,Df=209,Uf=210,Ff=211,Nf=212,Bf=213,kf=214,Xc=0,qc=1,Yc=2,Qs=3,Zc=4,Kc=5,Jc=6,$c=7,jc=0,Of=1,zf=2,rs=0,Hf=1,Vf=2,Gf=3,Wf=4,Xf=5,Qc=6,qf=7;var mu=300,cr=301,lr=302,el=303,tl=304,ga=306,mt=1e3,Ui=1001,_c=1002,Bn=1003,Yf=1004;var xa=1005;var dt=1006,nl=1007;var gt=1008;var Si=1009,gu=1010,xu=1011,io=1012,il=1013,Ps=1014,Ti=1015,ki=1016,sl=1017,rl=1018,so=1020,vu=35902,yu=35899,_u=1021,Mu=1022,ci=1023,qr=1026,ro=1027,ol=1028,al=1029,bu=1030,cl=1031;var ll=1033,va=33776,ya=33777,_a=33778,Ma=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,xl=37808,vl=37809,yl=37810,_l=37811,Ml=37812,bl=37813,El=37814,wl=37815,Sl=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Ul=36283,Fl=36284,Nl=36285,Bl=36286;var Xo=2300,Mc=2301,xc=2302,tu=2400,nu=2401,iu=2402;var Zf=3200,Kf=3201;var kl=0,Jf=1,os="",_t="srgb",er="srgb-linear",qo="linear",Mt="srgb";var $s=7680;var su=519,$f=512,jf=513,Qf=514,Eu=515,ep=516,tp=517,np=518,ip=519,ru=35044,hr=35048;var wu="300 es",_i=2e3,Yo=2001;var Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=1234567,Ho=Math.PI/180,Yr=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Su(i,e){return(i%e+e)%e}function K0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function J0(i,e,t){return i!==e?(t-i)/(e-i):0}function Vo(i,e,t){return(1-t)*i+t*e}function $0(i,e,t,n){return Vo(i,e,1-Math.exp(-t*n))}function j0(i,e=1){return e-Math.abs(Su(i,e*2)-e)}function Q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function e1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function t1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function n1(i,e){return i+Math.random()*(e-i)}function i1(i){return i*(.5-Math.random())}function s1(i){i!==void 0&&(Wd=i);let e=Wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r1(i){return i*Ho}function o1(i){return i*Yr}function a1(i){return(i&i-1)===0&&i!==0}function c1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function l1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function h1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:Ho,RAD2DEG:Yr,generateUUID:ur,clamp:at,euclideanModulo:Su,mapLinear:K0,inverseLerp:J0,lerp:Vo,damp:$0,pingpong:j0,smoothstep:Q0,smootherstep:e1,randInt:t1,randFloat:n1,randFloatSpread:i1,seededRandom:s1,degToRad:r1,radToDeg:o1,isPowerOfTwo:a1,ceilPowerOfTwo:c1,floorPowerOfTwo:l1,setQuaternionFromProperEuler:h1,normalize:Rn,denormalize:Wr},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let _=Math.sqrt(M),w=Math.atan2(_,p*v);m=Math.sin(m*w)/_,a=Math.sin(a*w)/_}let y=a*v;if(l=l*m+f*y,c=c*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new V,Xd=new Yt,it=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],y=s[7],_=s[2],w=s[5],R=s[8];return r[0]=o*x+a*v+l*_,r[3]=o*m+a*M+l*w,r[6]=o*p+a*y+l*R,r[1]=c*x+u*v+h*_,r[4]=c*m+u*M+h*w,r[7]=c*p+u*y+h*R,r[2]=f*x+d*v+g*_,r[5]=f*m+d*M+g*w,r[8]=f*p+d*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ih.makeScale(e,t)),this}rotate(e){return this.premultiply(Ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new it;function Tu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=Zo("canvas");return i.style.display="block",i}var qd={};function Zr(i){i in qd||(qd[i]=!0,console.warn(i))}function rp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yd=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u1(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var ut=u1();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Zo("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d1=0,Kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f1=0,Lh=new V,Cn=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=dt,o=gt,a=ci,l=Si,c=i.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=ur(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mt:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case _c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mt:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case _c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=mu;Cn.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,_=(p+1)/2,w=(u+f)/4,R=(h+x)/4,C=(g+m)/4;return M>y&&M>_?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=R/n):y>_?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=C/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=R/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Cn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ko=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Ja.subVectors(this.max,Do),Lr.subVectors(e.a,Do),Dr.subVectors(e.b,Do),Ur.subVectors(e.c,Do),Ms.subVectors(Dr,Lr),bs.subVectors(Ur,Dr),Ys.subVectors(Lr,Ur);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Ys.z,Ys.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Ys.z,0,-Ys.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Ys.y,Ys.x,0];return!Dh(t,Lr,Dr,Ur,Ja)||(t=[1,0,0,0,1,0,0,0,1],!Dh(t,Lr,Dr,Ur,Ja))?!1:($a.crossVectors(Ms,bs),t=[$a.x,$a.y,$a.z],Dh(t,Lr,Dr,Ur,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new V,new V,new V,new V,new V,new V,new V,new V],xi=new V,Ka=new Ni,Lr=new V,Dr=new V,Ur=new V,Ms=new V,bs=new V,Ys=new V,Do=new V,Ja=new V,$a=new V,Zs=new V;function Dh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var p1=new Ni,Uo=new V,Uh=new V,oi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);let t=Uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Uh)),this.expandByPoint(Uo.copy(e.center).sub(Uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yi=new V,Fh=new V,ja=new V,Es=new V,Nh=new V,Qa=new V,Bh=new V,Sc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fh.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Es.copy(this.origin).sub(Fh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ja),a=Es.dot(this.direction),l=-Es.dot(ja),c=Es.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fh).addScaledVector(ja,f),d}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){Nh.subVectors(t,e),Qa.subVectors(n,e),Bh.crossVectors(Nh,Qa);let o=this.direction.dot(Bh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Es.subVectors(this.origin,e);let l=a*this.direction.dot(Qa.crossVectors(Es,Qa));if(l<0)return null;let c=a*this.direction.dot(Nh.cross(Es));if(c<0||l+c>o)return null;let u=-a*Es.dot(Bh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m1,e,g1)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ws.crossVectors(n,Zn),ws.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ws.crossVectors(n,Zn)),ws.normalize(),ec.crossVectors(Zn,ws),s[0]=ws.x,s[4]=ec.x,s[8]=Zn.x,s[1]=ws.y,s[5]=ec.y,s[9]=Zn.y,s[2]=ws.z,s[6]=ec.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],y=n[11],_=n[15],w=s[0],R=s[4],C=s[8],A=s[12],S=s[1],b=s[5],E=s[9],T=s[13],P=s[2],F=s[6],L=s[10],I=s[14],N=s[3],B=s[7],D=s[11],O=s[15];return r[0]=o*w+a*S+l*P+c*N,r[4]=o*R+a*b+l*F+c*B,r[8]=o*C+a*E+l*L+c*D,r[12]=o*A+a*T+l*I+c*O,r[1]=u*w+h*S+f*P+d*N,r[5]=u*R+h*b+f*F+d*B,r[9]=u*C+h*E+f*L+d*D,r[13]=u*A+h*T+f*I+d*O,r[2]=g*w+x*S+m*P+p*N,r[6]=g*R+x*b+m*F+p*B,r[10]=g*C+x*E+m*L+p*D,r[14]=g*A+x*T+m*I+p*O,r[3]=v*w+M*S+y*P+_*N,r[7]=v*R+M*b+y*F+_*B,r[11]=v*C+M*E+y*L+_*D,r[15]=v*A+M*T+y*I+_*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,M=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,y=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,_=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,w=t*v+n*M+s*y+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*R,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*R,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*R,e[4]=M*R,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*R,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*R,e[8]=y*R,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*R,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*R,e[12]=_*R,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*m+t*h*m)*R,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=l*c,M=l*u,y=l*h,_=n.x,w=n.y,R=n.z;return s[0]=(1-(x+p))*_,s[1]=(d+y)*_,s[2]=(g-M)*_,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+M)*R,s[9]=(m-v)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],vi.copy(this);let c=1/r,u=1/o,h=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=_i,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===_i)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new V,vi=new Qe,m1=new V(0,0,0),g1=new V(1,1,1),ws=new V,ec=new V,Zn=new V,Kd=new Qe,Jd=new Yt,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x1=0,$d=new V,Nr=new Yt,Zi=new Qe,tc=new V,Fo=new V,v1=new V,y1=new Yt,jd=new V(1,0,0),Qd=new V(0,1,0),ef=new V(0,0,1),tf={type:"added"},_1={type:"removed"},Br={type:"childadded",child:null},kh={type:"childremoved",child:null},Nt=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new On,n=new Yt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new it}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tc.copy(e):tc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Fo,tc,this.up):Zi.lookAt(tc,Fo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_1),kh.child=e,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new V(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new V,Ki=new V,Oh=new V,Ji=new V,kr=new V,Or=new V,nf=new V,zh=new V,Hh=new V,Vh=new V,Gh=new pt,Wh=new pt,Xh=new pt,As=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Ki.subVectors(n,t),Oh.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(Ki),l=yi.dot(Oh),c=Ki.dot(Ki),u=Ki.dot(Oh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Gh.fromBufferAttribute(e,t),Wh.fromBufferAttribute(e,n),Xh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(Wh,r.y),o.addScaledVector(Xh,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Ki.subVectors(e,t),yi.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),yi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),Or.subVectors(r,n),zh.subVectors(e,n);let l=kr.dot(zh),c=Or.dot(zh);if(l<=0&&c<=0)return t.copy(n);Hh.subVectors(e,s);let u=kr.dot(Hh),h=Or.dot(Hh);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(kr,o);Vh.subVectors(e,r);let d=kr.dot(Vh),g=Or.dot(Vh);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Or,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return nf.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(nf,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(kr,o).addScaledVector(Or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},nc={h:0,s:0,l:0};function qh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Su(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qh(o,r,e+1/3),this.g=qh(o,r,e),this.b=qh(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=op[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return ut.workingToColorSpace(vn.copy(this),e),Math.round(at(vn.r*255,0,255))*65536+Math.round(at(vn.g*255,0,255))*256+Math.round(at(vn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=_t){ut.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(nc);let n=Vo(Ss.h,nc.h,t),s=Vo(Ss.s,nc.s,t),r=Vo(Ss.l,nc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ie;Ie.NAMES=op;var M1=0,es=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=js,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},st=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new V,ic=new he,b1=0,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ru&&(e.usage=this.usage),e}};var $o=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jo=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ae=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},E1=0,si=new Qe,Yh=new Nt,zr=new V,Kn=new Ni,No=new Ni,rn=new V,$e=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tu(e)?jo:$o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Kn.min,No.min),Kn.expandByPoint(rn),rn.addVectors(Kn.max,No.max),Kn.expandByPoint(rn)):(Kn.expandByPoint(No.min),Kn.expandByPoint(No.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(e,c),rn.add(zr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new V,l[C]=new V;let c=new V,u=new V,h=new V,f=new he,d=new he,g=new he,x=new V,m=new V;function p(C,A,S){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(b),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(b),a[C].add(x),a[A].add(x),a[S].add(x),l[C].add(m),l[A].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,A=v.length;C<A;++C){let S=v[C],b=S.start,E=S.count;for(let T=b,P=b+E;T<P;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let M=new V,y=new V,_=new V,w=new V;function R(C){_.fromBufferAttribute(s,C),w.copy(_);let A=a[C];M.copy(A),M.sub(_.multiplyScalar(_.dot(A))).normalize(),y.crossVectors(w,A);let b=y.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,b)}for(let C=0,A=v.length;C<A;++C){let S=v[C],b=S.start,E=S.count;for(let T=b,P=b+E;T<P;T+=3)R(e.getX(T+0)),R(e.getX(T+1)),R(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new tt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new Qe,Ks=new Sc,sc=new oi,rf=new V,rc=new V,oc=new V,ac=new V,Zh=new V,cc=new V,of=new V,lc=new V,Ee=class extends Nt{constructor(e=new $e,t=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){cc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Zh.fromBufferAttribute(h,e),o?cc.addScaledVector(Zh,u):cc.addScaledVector(Zh.sub(t),u))}t.add(cc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(sc.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(sc,rf)===null||Ks.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,_=M;y<_;y+=3){let w=a.getX(y),R=a.getX(y+1),C=a.getX(y+2);s=hc(this,p,e,n,c,u,h,w,R,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=hc(this,o,e,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,_=M;y<_;y+=3){let w=y,R=y+1,C=y+2;s=hc(this,p,e,n,c,u,h,w,R,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,y=m+2;s=hc(this,o,e,n,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function w1(i,e,t,n,s,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ji,a),l===null)return null;lc.copy(a),lc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lc);return c<t.near||c>t.far?null:{distance:c,point:lc.clone(),object:i}}function hc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,rc),i.getVertexPosition(l,oc),i.getVertexPosition(c,ac);let u=w1(i,e,t,n,rc,oc,ac,of);if(u){let h=new V;As.getBarycoord(of,rc,oc,ac,h),s&&(u.uv=As.getInterpolatedAttribute(s,a,l,c,h,new he)),r&&(u.uv1=As.getInterpolatedAttribute(r,a,l,c,h,new he)),o&&(u.normal=As.getInterpolatedAttribute(o,a,l,c,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};As.getNormal(rc,oc,ac,f.normal),u.face=f,u.barycoord=h}return u}var Ke=class i extends $e{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(h,2));function g(x,m,p,v,M,y,_,w,R,C,A){let S=y/R,b=_/C,E=y/2,T=_/2,P=w/2,F=R+1,L=C+1,I=0,N=0,B=new V;for(let D=0;D<L;D++){let O=D*b-T;for(let Y=0;Y<F;Y++){let H=Y*S-E;B[x]=H*v,B[m]=O*M,B[p]=P,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=w>0?1:-1,u.push(B.x,B.y,B.z),h.push(Y/R),h.push(1-D/C),I+=1}}for(let D=0;D<C;D++)for(let O=0;O<R;O++){let Y=f+O+F*D,H=f+O+F*(D+1),W=f+(O+1)+F*(D+1),Z=f+(O+1)+F*D;l.push(Y,H,Z),l.push(H,W,Z),N+=6}a.addGroup(d,N,A),d+=N,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function S1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Au(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ol={clone:dr,merge:yn},T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=S1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new V,af=new he,cf=new he,Gt=class extends Qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,af,cf),t.subVectors(cf,af)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Vr=1,Tc=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Hr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Hr,Vr,e,t);r.layers=this.layers,this.add(r);let o=new Gt(Hr,Vr,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Hr,Vr,e,t);a.layers=this.layers,this.add(a);let l=new Gt(Hr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Hr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ea=class extends Cn{constructor(e=[],t=cr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ss});r.uniforms.tEquirect.value=t;let o=new Ee(s,r),a=t.minFilter;return t.minFilter===gt&&(t.minFilter=dt),new Tc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},je=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},R1={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Mi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Tt=class extends Cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Bn,u=Bn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Qe,lf=new Qe,uc=[],hf=new Ni,C1=new Qe,Bo=new Ee,ko=new oi,on=class extends Ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),hf.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),ko.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),lf.multiplyMatrices(n,Gr),Bo.matrixWorld=lf,Bo.raycast(e,uc);for(let o=0,a=uc.length;o<a;o++){let l=uc[o];l.instanceId=r,l.object=this,t.push(l)}uc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tt(new Float32Array(s*this.count),s,this.count,ol,Ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kh=new V,I1=new V,P1=new it,ri=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kh.subVectors(n,t).cross(I1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Kh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P1.getNormalMatrix(e),s=this.coplanarPoint(Kh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new oi,L1=new he(.5,.5),dc=new V,jr=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],M=r[13],y=r[14],_=r[15];if(s[0].setComponents(c-o,d-u,p-g,_-v).normalize(),s[1].setComponents(c+o,d+u,p+g,_+v).normalize(),s[2].setComponents(c+a,d+h,p+x,_+M).normalize(),s[3].setComponents(c-a,d-h,p-x,_-M).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,_-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,_-y).normalize(),t===_i)s[5].setComponents(c+l,d+f,p+m,_+y).normalize();else if(t===Yo)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=L1.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(dc.x=s.normal.x>0?e.max.x:e.min.x,dc.y=s.normal.y>0?e.max.y:e.min.y,dc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var un=class extends Cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends Cn{constructor(e,t,n=Ps,s,r,o,a=Bn,l=Bn,c,u=qr,h=1){if(u!==qr&&u!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},na=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ia=class i extends $e{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,x=s+1,m=new V,p=new V;for(let v=0;v<=g;v++){let M=0,y=0,_=0,w=0;if(v<=n){let A=v/n,S=A*Math.PI/2;y=-u-e*Math.cos(S),_=e*Math.sin(S),w=-e*Math.cos(S),M=A*h}else if(v<=n+r){let A=(v-n)/r;y=-u+A*t,_=e,w=0,M=h+A*f}else{let A=(v-n-r)/n,S=A*Math.PI/2;y=u+e*Math.sin(S),_=e*Math.cos(S),w=e*Math.sin(S),M=h+f+A*h}let R=Math.max(0,Math.min(1,M/d)),C=0;v===0?C=.5/s:v===g&&(C=-.5/s);for(let A=0;A<=s;A++){let S=A/s,b=S*Math.PI*2,E=Math.sin(b),T=Math.cos(b);p.x=-_*T,p.y=y,p.z=_*E,a.push(p.x,p.y,p.z),m.set(-_*T,w,_*E),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+C,R)}if(v>0){let A=(v-1)*x;for(let S=0;S<s;S++){let b=A+S,E=A+S+1,T=v*x+S,P=v*x+S+1;o.push(b,E,T),o.push(E,P,T)}}}this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},bi=class i extends $e{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,u=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lt=class i extends $e{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(f,3)),this.setAttribute("uv",new Ae(d,2));function v(){let y=new V,_=new V,w=0,R=(t-e)/n;for(let C=0;C<=r;C++){let A=[],S=C/r,b=S*(t-e)+e;for(let E=0;E<=s;E++){let T=E/s,P=T*l+a,F=Math.sin(P),L=Math.cos(P);_.x=b*F,_.y=-S*n+m,_.z=b*L,h.push(_.x,_.y,_.z),y.set(F,R,L).normalize(),f.push(y.x,y.y,y.z),d.push(T,1-S),A.push(g++)}x.push(A)}for(let C=0;C<s;C++)for(let A=0;A<r;A++){let S=x[A][C],b=x[A+1][C],E=x[A+1][C+1],T=x[A][C+1];(e>0||A!==0)&&(u.push(S,b,T),w+=3),(t>0||A!==r-1)&&(u.push(b,E,T),w+=3)}c.addGroup(p,w,0),p+=w}function M(y){let _=g,w=new he,R=new V,C=0,A=y===!0?e:t,S=y===!0?1:-1;for(let E=1;E<=s;E++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let b=g;for(let E=0;E<=s;E++){let P=E/s*l+a,F=Math.cos(P),L=Math.sin(P);R.x=A*L,R.y=m*S,R.z=A*F,h.push(R.x,R.y,R.z),f.push(0,S,0),w.x=F*.5+.5,w.y=L*.5*S+.5,d.push(w.x,w.y),g++}for(let E=0;E<s;E++){let T=_+E,P=b+E;y===!0?u.push(P,P+1,T):u.push(P+1,P,T),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=class i extends $e{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new V,y=new V,_=new V;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],y),d(t[w+2],_),l(M,y,_,v)}function l(v,M,y,_){let w=_+1,R=[];for(let C=0;C<=w;C++){R[C]=[];let A=v.clone().lerp(y,C/w),S=M.clone().lerp(y,C/w),b=w-C;for(let E=0;E<=b;E++)E===0&&C===w?R[C][E]=A:R[C][E]=A.clone().lerp(S,E/b)}for(let C=0;C<w;C++)for(let A=0;A<2*(w-C)-1;A++){let S=Math.floor(A/2);A%2===0?(f(R[C][S+1]),f(R[C+1][S]),f(R[C][S])):(f(R[C][S+1]),f(R[C+1][S+1]),f(R[C+1][S]))}}function c(v){let M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let v=new V;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,_=p(v)/Math.PI+.5;o.push(y,1-_)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],_=o[v+4],w=Math.max(M,y,_),R=Math.min(M,y,_);w>.9&&R<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),_<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let v=new V,M=new V,y=new V,_=new V,w=new he,R=new he,C=new he;for(let A=0,S=0;A<r.length;A+=9,S+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),w.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),_.copy(v).add(M).add(y).divideScalar(3);let b=m(_);x(w,S+0,v,b),x(R,S+2,M,b),x(C,S+4,y,b)}}function x(v,M,y,_){_<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=_/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},tr=class i extends sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Qe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eo=class extends Qr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var fc=new V,Jh=new Ru,$h=new Ru,jh=new Ru,zn=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(fc.subVectors(s[0],s[1]).add(s[0]),c=fc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=fc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Jh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),$h.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),jh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),$h.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Jh.calc(l),$h.calc(l),jh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function D1(i,e){let t=1-i;return t*t*e}function U1(i,e){return 2*(1-i)*i*e}function F1(i,e){return i*i*e}function Go(i,e,t,n){return D1(i,e)+U1(i,t)+F1(i,n)}function N1(i,e){let t=1-i;return t*t*t*e}function B1(i,e){let t=1-i;return 3*t*t*i*e}function k1(i,e){return 3*(1-i)*i*i*e}function O1(i,e){return i*i*i*e}function Wo(i,e,t,n,s){return N1(i,e)+B1(i,t)+k1(i,n)+O1(i,s)}var ra=class extends Jn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(e,s.x,r.x,o.x,a.x),Wo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rc=class extends Jn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wo(e,s.x,r.x,o.x,a.x),Wo(e,s.y,r.y,o.y,a.y),Wo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Jn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends Jn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Jn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(e,s.x,r.x,o.x),Go(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Jn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(e,s.x,r.x,o.x),Go(e,s.y,r.y,o.y),Go(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(uf(a,l.x,c.x,u.x,h.x),uf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:eo,CatmullRomCurve3:zn,CubicBezierCurve:ra,CubicBezierCurve3:Rc,EllipseCurve:Qr,LineCurve:oa,LineCurve3:Cc,QuadraticBezierCurve:aa,QuadraticBezierCurve3:ca,SplineCurve:nr}),Pc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ic[s.type]().fromJSON(s))}return this}},Ei=class extends Pc{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new aa(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ra(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Qr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends Ei{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ei().fromJSON(s))}return this}};function z1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ap(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=X1(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return la(r,o,t,a,l,c,0),o}function ap(i,e,t,n,s){let r;if(s===ng(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=df(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=df(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(ua(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(to(t,t.next)||Wt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(i,e,t,n,s,r,o){if(!i)return;!o&&r&&J1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V1(i,n,s,r):H1(i)){e.push(l.i,i.i,c.i),ua(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=G1(ir(i),e),la(i,e,t,n,s,r,2)):o===2&&W1(i,e,t,n,s,r):la(ir(i),e,t,n,s,r,1);break}}}function H1(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&zo(s,a,r,l,o,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function V1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),p=ou(d,g,e,t,n),v=ou(x,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&zo(a,u,l,h,c,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zo(a,u,l,h,c,f,y.x,y.y)&&Wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&zo(a,u,l,h,c,f,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zo(a,u,l,h,c,f,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!to(n,s)&&lp(n,t,t.next,s)&&ha(n,s)&&ha(s,n)&&(e.push(n.i,t.i,s.i),ua(t),ua(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function W1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Q1(o,a)){let l=hp(o,a);o=ir(o,o.next),l=ir(l,l.next),la(o,e,t,n,s,r,0),la(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function X1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ap(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(j1(c))}s.sort(q1);for(let r=0;r<s.length;r++)t=Y1(s[r],t);return t}function q1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Y1(i,e){let t=Z1(i,e);if(!t)return e;let n=hp(t,i);return ir(n,n.next),ir(t,t.next)}function Z1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(to(i,t))return t;do{if(to(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ha(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&K1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function K1(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function J1(i,e,t,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$1(s)}function $1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ou(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function j1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function zo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cp(i,e,t,n,s,r,o,a)}function Q1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!eg(i,e)&&(ha(i,e)&&ha(e,i)&&tg(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||to(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function to(i,e){return i.x===e.x&&i.y===e.y}function lp(i,e,t,n){let s=mc(Wt(i,e,t)),r=mc(Wt(i,e,n)),o=mc(Wt(t,n,i)),a=mc(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&pc(i,t,e)||r===0&&pc(i,n,e)||o===0&&pc(t,i,n)||a===0&&pc(t,e,n))}function pc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function mc(i){return i>0?1:i<0?-1:0}function eg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function tg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hp(i,e){let t=au(i.i,i.x,i.y),n=au(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function df(i,e,t,n){let s=au(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function au(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cu=class{static triangulate(e,t,n=2){return z1(e,t,n)}},Fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ff(e),pf(n,e);let o=e.length;t.forEach(ff);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,pf(n,t[l]);let a=cu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ff(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jt=class i extends $e{constructor(e=new Lt([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ig,M,y=!1,_,w,R,C;p&&(M=p.getSpacedPoints(u),y=!0,f=!1,_=p.computeFrenetFrames(u,!1),w=new V,R=new V,C=new V),f||(m=0,d=0,g=0,x=0);let A=a.extractPoints(c),S=A.shape,b=A.holes;if(!Fi.isClockWise(S)){S=S.reverse();for(let te=0,se=b.length;te<se;te++){let ae=b[te];Fi.isClockWise(ae)&&(b[te]=ae.reverse())}}function T(te){let ae=10000000000000001e-36,le=te[0];for(let xe=1;xe<=te.length;xe++){let me=xe%te.length,de=te[me],Ve=de.x-le.x,Ge=de.y-le.y,z=Ve*Ve+Ge*Ge,U=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(le.x),Math.abs(le.y)),j=ae*U*U;if(z<=j){te.splice(me,1),xe--;continue}le=de}}T(S),b.forEach(T);let P=b.length,F=S;for(let te=0;te<P;te++){let se=b[te];S=S.concat(se)}function L(te,se,ae){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(se,ae)}let I=S.length;function N(te,se,ae){let le,xe,me,de=te.x-se.x,Ve=te.y-se.y,Ge=ae.x-te.x,z=ae.y-te.y,U=de*de+Ve*Ve,j=de*z-Ve*Ge;if(Math.abs(j)>Number.EPSILON){let ne=Math.sqrt(U),ue=Math.sqrt(Ge*Ge+z*z),ce=se.x-Ve/ne,Fe=se.y+de/ne,ve=ae.x-z/ue,Ne=ae.y+Ge/ue,Be=((ve-ce)*z-(Ne-Fe)*Ge)/(de*z-Ve*Ge);le=ce+de*Be-te.x,xe=Fe+Ve*Be-te.y;let ye=le*le+xe*xe;if(ye<=2)return new he(le,xe);me=Math.sqrt(ye/2)}else{let ne=!1;de>Number.EPSILON?Ge>Number.EPSILON&&(ne=!0):de<-Number.EPSILON?Ge<-Number.EPSILON&&(ne=!0):Math.sign(Ve)===Math.sign(z)&&(ne=!0),ne?(le=-Ve,xe=de,me=Math.sqrt(U)):(le=de,xe=Ve,me=Math.sqrt(U/2))}return new he(le/me,xe/me)}let B=[];for(let te=0,se=F.length,ae=se-1,le=te+1;te<se;te++,ae++,le++)ae===se&&(ae=0),le===se&&(le=0),B[te]=N(F[te],F[ae],F[le]);let D=[],O,Y=B.concat();for(let te=0,se=P;te<se;te++){let ae=b[te];O=[];for(let le=0,xe=ae.length,me=xe-1,de=le+1;le<xe;le++,me++,de++)me===xe&&(me=0),de===xe&&(de=0),O[le]=N(ae[le],ae[me],ae[de]);D.push(O),Y=Y.concat(O)}let H;if(m===0)H=Fi.triangulateShape(F,b);else{let te=[],se=[];for(let ae=0;ae<m;ae++){let le=ae/m,xe=d*Math.cos(le*Math.PI/2),me=g*Math.sin(le*Math.PI/2)+x;for(let de=0,Ve=F.length;de<Ve;de++){let Ge=L(F[de],B[de],me);Q(Ge.x,Ge.y,-xe),le===0&&te.push(Ge)}for(let de=0,Ve=P;de<Ve;de++){let Ge=b[de];O=D[de];let z=[];for(let U=0,j=Ge.length;U<j;U++){let ne=L(Ge[U],O[U],me);Q(ne.x,ne.y,-xe),le===0&&z.push(ne)}le===0&&se.push(z)}}H=Fi.triangulateShape(te,se)}let W=H.length,Z=g+x;for(let te=0;te<I;te++){let se=f?L(S[te],Y[te],Z):S[te];y?(R.copy(_.normals[0]).multiplyScalar(se.x),w.copy(_.binormals[0]).multiplyScalar(se.y),C.copy(M[0]).add(R).add(w),Q(C.x,C.y,C.z)):Q(se.x,se.y,0)}for(let te=1;te<=u;te++)for(let se=0;se<I;se++){let ae=f?L(S[se],Y[se],Z):S[se];y?(R.copy(_.normals[te]).multiplyScalar(ae.x),w.copy(_.binormals[te]).multiplyScalar(ae.y),C.copy(M[te]).add(R).add(w),Q(C.x,C.y,C.z)):Q(ae.x,ae.y,h/u*te)}for(let te=m-1;te>=0;te--){let se=te/m,ae=d*Math.cos(se*Math.PI/2),le=g*Math.sin(se*Math.PI/2)+x;for(let xe=0,me=F.length;xe<me;xe++){let de=L(F[xe],B[xe],le);Q(de.x,de.y,h+ae)}for(let xe=0,me=b.length;xe<me;xe++){let de=b[xe];O=D[xe];for(let Ve=0,Ge=de.length;Ve<Ge;Ve++){let z=L(de[Ve],O[Ve],le);y?Q(z.x,z.y+M[u-1].y,M[u-1].x+ae):Q(z.x,z.y,h+ae)}}}X(),J();function X(){let te=s.length/3;if(f){let se=0,ae=I*se;for(let le=0;le<W;le++){let xe=H[le];ie(xe[2]+ae,xe[1]+ae,xe[0]+ae)}se=u+m*2,ae=I*se;for(let le=0;le<W;le++){let xe=H[le];ie(xe[0]+ae,xe[1]+ae,xe[2]+ae)}}else{for(let se=0;se<W;se++){let ae=H[se];ie(ae[2],ae[1],ae[0])}for(let se=0;se<W;se++){let ae=H[se];ie(ae[0]+I*u,ae[1]+I*u,ae[2]+I*u)}}n.addGroup(te,s.length/3-te,0)}function J(){let te=s.length/3,se=0;q(F,se),se+=F.length;for(let ae=0,le=b.length;ae<le;ae++){let xe=b[ae];q(xe,se),se+=xe.length}n.addGroup(te,s.length/3-te,1)}function q(te,se){let ae=te.length;for(;--ae>=0;){let le=ae,xe=ae-1;xe<0&&(xe=te.length-1);for(let me=0,de=u+m*2;me<de;me++){let Ve=I*me,Ge=I*(me+1),z=se+le+Ve,U=se+xe+Ve,j=se+xe+Ge,ne=se+le+Ge;pe(z,U,j,ne)}}}function Q(te,se,ae){l.push(te),l.push(se),l.push(ae)}function ie(te,se,ae){be(te),be(se),be(ae);let le=s.length/3,xe=v.generateTopUV(n,s,le-3,le-2,le-1);G(xe[0]),G(xe[1]),G(xe[2])}function pe(te,se,ae,le){be(te),be(se),be(le),be(se),be(ae),be(le);let xe=s.length/3,me=v.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);G(me[0]),G(me[1]),G(me[3]),G(me[1]),G(me[2]),G(me[3])}function be(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function G(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ic[s.type]().fromJSON(s)),new i(n,e.options)}},ig={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-h),new he(f,1-g),new he(x,1-p)]:[new he(a,1-l),new he(u,1-h),new he(d,1-g),new he(m,1-p)]}};function sg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class i extends $e{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new V,f=new he,d=new V,g=new V,x=new V,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let M=n+v*u*s,y=Math.sin(M),_=Math.cos(M);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*y,h.y=e[w].y,h.z=e[w].x*_,o.push(h.x,h.y,h.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);let R=l[3*w+0]*y,C=l[3*w+1],A=l[3*w+0]*_;c.push(R,C,A)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,_=y,w=y+e.length,R=y+e.length+1,C=y+1;r.push(_,w,C),r.push(R,C,w)}this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("uv",new Ae(a,2)),this.setAttribute("normal",new Ae(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},da=class i extends sa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ht=class i extends $e{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let M=0;M<c;M++){let y=M*h-r;g.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,y=v+c*(p+1),_=v+1+c*(p+1),w=v+1+c*p;d.push(M,y,w),d.push(y,_,w)}this.setIndex(d),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ts=class i extends $e{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new V,g=new he;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,M=v,y=v+n+1,_=v+n+2,w=v+1;a.push(M,y,w),a.push(y,_,w)}}this.setIndex(a),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sr=class i extends $e{constructor(e=new Lt([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(r,3)),this.setAttribute("uv",new Ae(o,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Fi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Fi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Fi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],M=v[0]+h,y=v[1]+h,_=v[2]+h;n.push(M,y,_),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return rg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function rg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Bt=class i extends $e{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,f=new V,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let w=_/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(w+y,1-M),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let M=u[p][v+1],y=u[p][v],_=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&d.push(M,y,w),(p!==n-1||l<Math.PI)&&d.push(y,_,w)}this.setIndex(d),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dt=class i extends $e{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new V,h=new V,f=new V;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $n=class i extends $e{constructor(e=new ca(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new he,u=new V,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(f,3)),this.setAttribute("uv",new Ae(d,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),p()}function m(M){u=e.getPointAt(M/t,u);let y=o.normals[M],_=o.binormals[M];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,C=Math.sin(R),A=-Math.cos(R);l.x=A*y.x+C*_.x,l.y=A*y.y+C*_.y,l.z=A*y.z+C*_.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let _=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),R=(s+1)*M+y,C=(s+1)*(M-1)+y;g.push(_,w,C),g.push(w,R,C)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ue=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rr=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lc=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dc=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uc=class extends or{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=e,a=2*t-n;break;case iu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=e,l=2*n-t;break;case iu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let _=0;_!==a;++_)r[_]=p*o[u+_]+v*o[c+_]+M*o[l+_]+y*o[h+_];return r}},Fc=class extends or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Nc=class extends or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gc(t,this.TimeBufferType),this.values=gc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gc(e.times,Array),values:gc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xo:t=this.InterpolantFactoryMethodDiscrete;break;case Mc:t=this.InterpolantFactoryMethodLinear;break;case xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&og(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Mc;var Cs=class extends jn{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Xo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="color";var kc=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};kc.prototype.ValueTypeName="number";var Oc=class extends or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yt.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends jn{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Xo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};zc.prototype.ValueTypeName="vector";var Hc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},up=new Hc,Vc=class{constructor(e){this.manager=e!==void 0?e:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ns=class extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qh=new Qe,mf=new V,gf=new V,Gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var xf=new Qe,Oo=new V,eu=new V,lu=class extends Gc{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Oo),eu.copy(n.position),eu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eu),n.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf,n.coordinateSystem,n.reversedDepth)}},ai=class extends no{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ar=class extends Qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Gc{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wc=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cu="\\[\\]\\.:\\/",ag=new RegExp("["+Cu+"]","g"),Iu="[^"+Cu+"]",cg="[^"+Cu.replace("\\.","")+"]",lg=/((?:WC+[\/:])*)/.source.replace("WC",Iu),hg=/(WCOD+)?/.source.replace("WCOD",cg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),fg=new RegExp("^"+lg+hg+ug+dg+"$"),pg=["material","materials","bones","map"],uu=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(e){let t=fg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=uu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nb=new Float32Array(1);function Pu(i,e,t,n){let s=mg(n);switch(t){case _u:return i*e;case ol:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case bu:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mg(i){switch(i){case Si:case gu:return{byteLength:1,components:1};case io:case xu:case ki:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Ps:case il:case Ti:return{byteLength:4,components:1};case vu:case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Fp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,Mx=`struct PhysicalMaterial {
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
}`,bx=`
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`#include <common>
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
}`,Cv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Bv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,zv=`#define MATCAP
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
}`,Hv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define PHONG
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,$v=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Eg,alphahash_pars_fragment:wg,alphamap_fragment:Sg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Ig,batching_pars_vertex:Pg,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Ug,bsdfs:Fg,iridescence_fragment:Ng,bumpmap_pars_fragment:Bg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Hg,color_fragment:Vg,color_pars_fragment:Gg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,cube_uv_reflection_fragment:Yg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Jg,emissivemap_fragment:$g,emissivemap_pars_fragment:jg,colorspace_fragment:Qg,colorspace_pars_fragment:ex,envmap_fragment:tx,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ox,fog_pars_vertex:ax,fog_fragment:cx,fog_pars_fragment:lx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:dx,lights_lambert_pars_fragment:fx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:vx,lights_phong_pars_fragment:yx,lights_physical_fragment:_x,lights_physical_pars_fragment:Mx,lights_fragment_begin:bx,lights_fragment_maps:Ex,lights_fragment_end:wx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Rx,map_fragment:Cx,map_pars_fragment:Ix,map_particle_fragment:Px,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Fx,morphcolor_vertex:Nx,morphnormal_vertex:Bx,morphtarget_pars_vertex:kx,morphtarget_vertex:Ox,normal_fragment_begin:zx,normal_fragment_maps:Hx,normal_pars_fragment:Vx,normal_pars_vertex:Gx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Kx,opaque_fragment:Jx,packing:$x,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:ev,dithering_pars_fragment:tv,roughnessmap_fragment:nv,roughnessmap_pars_fragment:iv,shadowmap_pars_fragment:sv,shadowmap_pars_vertex:rv,shadowmap_vertex:ov,shadowmask_pars_fragment:av,skinbase_vertex:cv,skinning_pars_vertex:lv,skinning_vertex:hv,skinnormal_vertex:uv,specularmap_fragment:dv,specularmap_pars_fragment:fv,tonemapping_fragment:pv,tonemapping_pars_fragment:mv,transmission_fragment:gv,transmission_pars_fragment:xv,uv_pars_fragment:vv,uv_pars_vertex:yv,uv_vertex:_v,worldpos_vertex:Mv,background_vert:bv,background_frag:Ev,backgroundCube_vert:wv,backgroundCube_frag:Sv,cube_vert:Tv,cube_frag:Av,depth_vert:Rv,depth_frag:Cv,distanceRGBA_vert:Iv,distanceRGBA_frag:Pv,equirect_vert:Lv,equirect_frag:Dv,linedashed_vert:Uv,linedashed_frag:Fv,meshbasic_vert:Nv,meshbasic_frag:Bv,meshlambert_vert:kv,meshlambert_frag:Ov,meshmatcap_vert:zv,meshmatcap_frag:Hv,meshnormal_vert:Vv,meshnormal_frag:Gv,meshphong_vert:Wv,meshphong_frag:Xv,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:Zv,meshtoon_frag:Kv,points_vert:Jv,points_frag:$v,shadow_vert:jv,shadow_frag:Qv,sprite_vert:ey,sprite_frag:ty},Re={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Oi={basic:{uniforms:yn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:yn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:yn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:yn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:yn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:yn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:yn([Re.points,Re.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:yn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:yn([Re.common,Re.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:yn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:yn([Re.sprite,Re.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:yn([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:yn([Re.lights,Re.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Oi.physical={uniforms:yn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var zl={r:0,b:0,g:0},fr=new On,ny=new Qe;function iy(i,e,t,n,s,r,o){let a=new Ie(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,_=g(M);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===ga)?(u===void 0&&(u=new Ee(new Ke(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:dr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fr.copy(y.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(fr)),u.material.toneMapped=ut.getTransfer(_.colorSpace)!==Mt,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ee(new ht(2,2),new bt({name:"BackgroundMaterial",uniforms:dr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ut.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(zl,Au(i)),n.buffers.color.setClear(zl.r,zl.g,zl.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:v}}function sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,b,E,T,P){let F=!1,L=h(T,E,b);r!==L&&(r=L,c(r.object)),F=d(S,T,E,P),F&&g(S,T,E,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(S,b,E,T),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,b,E){let T=E.wireframe===!0,P=n[S.id];P===void 0&&(P={},n[S.id]=P);let F=P[b.id];F===void 0&&(F={},P[b.id]=F);let L=F[T];return L===void 0&&(L=f(l()),F[T]=L),L}function f(S){let b=[],E=[],T=[];for(let P=0;P<t;P++)b[P]=0,E[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:E,attributeDivisors:T,object:S,attributes:{},index:null}}function d(S,b,E,T){let P=r.attributes,F=b.attributes,L=0,I=E.getAttributes();for(let N in I)if(I[N].location>=0){let D=P[N],O=F[N];if(O===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),D===void 0||D.attribute!==O||O&&D.data!==O.data)return!0;L++}return r.attributesNum!==L||r.index!==T}function g(S,b,E,T){let P={},F=b.attributes,L=0,I=E.getAttributes();for(let N in I)if(I[N].location>=0){let D=F[N];D===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));let O={};O.attribute=D,D&&D.data&&(O.data=D.data),P[N]=O,L++}r.attributes=P,r.attributesNum=L,r.index=T}function x(){let S=r.newAttributes;for(let b=0,E=S.length;b<E;b++)S[b]=0}function m(S){p(S,0)}function p(S,b){let E=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;E[S]=1,T[S]===0&&(i.enableVertexAttribArray(S),T[S]=1),P[S]!==b&&(i.vertexAttribDivisor(S,b),P[S]=b)}function v(){let S=r.newAttributes,b=r.enabledAttributes;for(let E=0,T=b.length;E<T;E++)b[E]!==S[E]&&(i.disableVertexAttribArray(E),b[E]=0)}function M(S,b,E,T,P,F,L){L===!0?i.vertexAttribIPointer(S,b,E,P,F):i.vertexAttribPointer(S,b,E,T,P,F)}function y(S,b,E,T){x();let P=T.attributes,F=E.getAttributes(),L=b.defaultAttributeValues;for(let I in F){let N=F[I];if(N.location>=0){let B=P[I];if(B===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),B!==void 0){let D=B.normalized,O=B.itemSize,Y=e.get(B);if(Y===void 0)continue;let H=Y.buffer,W=Y.type,Z=Y.bytesPerElement,X=W===i.INT||W===i.UNSIGNED_INT||B.gpuType===il;if(B.isInterleavedBufferAttribute){let J=B.data,q=J.stride,Q=B.offset;if(J.isInstancedInterleavedBuffer){for(let ie=0;ie<N.locationSize;ie++)p(N.location+ie,J.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<N.locationSize;ie++)m(N.location+ie);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ie=0;ie<N.locationSize;ie++)M(N.location+ie,O/N.locationSize,W,D,q*Z,(Q+O/N.locationSize*ie)*Z,X)}else{if(B.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,B.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,H);for(let J=0;J<N.locationSize;J++)M(N.location+J,O/N.locationSize,W,D,O*Z,O/N.locationSize*J*Z,X)}}else if(L!==void 0){let D=L[I];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(N.location,D);break;case 3:i.vertexAttrib3fv(N.location,D);break;case 4:i.vertexAttrib4fv(N.location,D);break;default:i.vertexAttrib1fv(N.location,D)}}}}v()}function _(){C();for(let S in n){let b=n[S];for(let E in b){let T=b[E];for(let P in T)u(T[P].object),delete T[P];delete b[E]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let b=n[S.id];for(let E in b){let T=b[E];for(let P in T)u(T[P].object),delete T[P];delete b[E]}delete n[S.id]}function R(S){for(let b in n){let E=n[b];if(E[S.id]===void 0)continue;let T=E[S.id];for(let P in T)u(T[P].object),delete T[P];delete E[S.id]}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function ry(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ci&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Si&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ti&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:_,maxSamples:w}}function ay(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ri,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,M=v*4,y=p.clippingState||null;l.value=y,y=u(g,f,M,d);for(let _=0;_!==M;++_)y[_]=t[_];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function cy(i){let e=new WeakMap;function t(o,a){return a===el?o.mapping=cr:a===tl&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ac(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ao=4,dp=[.125,.215,.35,.446,.526,.582],gr=20,Lu=new ar,fp=new Ie,Du=null,Uu=0,Fu=0,Nu=!1,mr=(1+Math.sqrt(5))/2,oo=1/mr,pp=[new V(-mr,oo,0),new V(mr,oo,0),new V(-oo,0,mr),new V(oo,0,mr),new V(0,mr,-oo),new V(0,mr,oo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],ly=new V,lo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ly}=r;Du=this._renderer.getRenderTarget(),Uu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Du,Uu,Fu),this._renderer.xr.enabled=Nu,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Du=this._renderer.getRenderTarget(),Uu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dt,minFilter:dt,generateMipmaps:!1,type:ki,format:ci,colorSpace:er,depthBuffer:!1},s=mp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(r)),this._blurMaterial=uy(r,e,t)}return s}_compileMaterial(e){let t=new Ee(this._lodPlanes[0],e);this._renderer.compile(t,Lu)}_sceneToCubeUV(e,t,n,s,r){let l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(fp),h.toneMapping=rs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new st({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),m=new Ee(new Ke,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(fp),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let _=this._cubeSize;Hl(s,y*_,M>2?_:0,_,_),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===cr||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Hl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Lu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pp[(s-r-1)%pp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ee(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):gr;m>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gr}`);let p=[],v=0;for(let R=0;R<gr;++R){let C=R/x,A=Math.exp(-C*C/2);p.push(A),R===0?v+=A:R<m&&(v+=2*A)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],_=3*y*(s>M-ao?s-M+ao:0),w=4*(this._cubeSize-y);Hl(t,_,w,3*y,2*y),l.setRenderTarget(t),l.render(h,Lu)}};function hy(i){let e=[],t=[],n=[],s=i,r=i-ao+1+dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ao?l=dp[o-i+ao-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,C=w>2?0:-1,A=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(A,x*g*w),M.set(f,m*g*w);let S=[w,w,w,w,w,w];y.set(S,p*g*w)}let _=new $e;_.setAttribute("position",new tt(v,x)),_.setAttribute("uv",new tt(M,m)),_.setAttribute("faceIndex",new tt(y,p)),e.push(_),s>ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mp(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function uy(i,e,t){let n=new Float32Array(gr),s=new V(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function gp(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function xp(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function qu(){return`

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
	`}function dy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===tl,u=l===cr||l===lr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new lo(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new lo(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function py(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let M=0,y=v.length;M<y;M+=3){let _=v[M+0],w=v[M+1],R=v[M+2];f.push(_,w,w,R,R,_)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let _=M+0,w=M+1,R=M+2;f.push(_,w,w,R,R,_)}}else return;let m=new(Tu(f)?jo:$o)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function my(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function gy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xy(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*_*4*h),R=new Ko(w,y,_,h);R.type=Ti,R.needsUpdate=!0;let C=M*4;for(let S=0;S<h;S++){let b=m[S],E=p[S],T=v[S],P=y*_*4*S;for(let F=0;F<b.count;F++){let L=F*C;d===!0&&(s.fromBufferAttribute(b,F),w[P+L+0]=s.x,w[P+L+1]=s.y,w[P+L+2]=s.z,w[P+L+3]=0),g===!0&&(s.fromBufferAttribute(E,F),w[P+L+4]=s.x,w[P+L+5]=s.y,w[P+L+6]=s.z,w[P+L+7]=0),x===!0&&(s.fromBufferAttribute(T,F),w[P+L+8]=s.x,w[P+L+9]=s.y,w[P+L+10]=s.z,w[P+L+11]=T.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new he(y,_)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Np=new Cn,vp=new ta(1,1),Bp=new Ko,kp=new wc,Op=new ea,yp=[],_p=[],Mp=new Float32Array(16),bp=new Float32Array(9),Ep=new Float32Array(4);function ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),sn(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),sn(t,n)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),sn(t,n)}}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vp.compareFunction=Eu,r=vp):r=Np,t.setTexture2D(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kp,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Op,s)}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bp,s)}function ky(i){switch(i){case 5126:return yy;case 35664:return _y;case 35665:return My;case 35666:return by;case 35674:return Ey;case 35675:return wy;case 35676:return Sy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return By}}function Oy(i,e){i.uniform1fv(this.addr,e)}function zy(i,e){let t=ho(e,this.size,2);i.uniform2fv(this.addr,t)}function Hy(i,e){let t=ho(e,this.size,3);i.uniform3fv(this.addr,t)}function Vy(i,e){let t=ho(e,this.size,4);i.uniform4fv(this.addr,t)}function Gy(i,e){let t=ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wy(i,e){let t=ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xy(i,e){let t=ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qy(i,e){i.uniform1iv(this.addr,e)}function Yy(i,e){i.uniform2iv(this.addr,e)}function Zy(i,e){i.uniform3iv(this.addr,e)}function Ky(i,e){i.uniform4iv(this.addr,e)}function Jy(i,e){i.uniform1uiv(this.addr,e)}function $y(i,e){i.uniform2uiv(this.addr,e)}function jy(i,e){i.uniform3uiv(this.addr,e)}function Qy(i,e){i.uniform4uiv(this.addr,e)}function e2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Np,r[o])}function t2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||kp,r[o])}function n2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Op,r[o])}function i2(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bp,r[o])}function s2(i){switch(i){case 5126:return Oy;case 35664:return zy;case 35665:return Hy;case 35666:return Vy;case 35674:return Gy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return $y;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}var ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ky(t.type)}},Ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s2(t.type)}},zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function wp(i,e){i.seq.push(e),i.map[e.id]=e}function r2(i,e,t){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),o=Bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wp(t,c===void 0?new ku(a,i,e):new Ou(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new zu(a),wp(t,h)),t=h}}}var co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);r2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var o2=37297,a2=0;function c2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tp=new it;function l2(i){ut._getMatrix(Tp,ut.workingColorSpace,i);let e=`mat3( ${Tp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case qo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ap(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+c2(i.getShaderSource(e),a)}else return r}function h2(i,e){let t=l2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u2(i,e){let t;switch(e){case Hf:t="Linear";break;case Vf:t="Reinhard";break;case Gf:t="Cineon";break;case Wf:t="ACESFilmic";break;case Qc:t="AgX";break;case qf:t="Neutral";break;case Xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new V;function d2(){ut.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function p2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ba(i){return i!==""}function Rp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(g2,v2)}var x2=new Map;function v2(i,e){let t=ot[e];if(t===void 0){let n=x2.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}var y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(y2,_2)}function _2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function M2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function b2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:e="ENVMAP_TYPE_CUBE";break;case ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function w2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:e="ENVMAP_BLENDING_MULTIPLY";break;case Of:e="ENVMAP_BLENDING_MIX";break;case zf:e="ENVMAP_BLENDING_ADD";break}return e}function S2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function T2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=M2(t),c=b2(t),u=E2(t),h=w2(t),f=S2(t),d=f2(t),g=p2(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ba).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ba).join(`
`),p.length>0&&(p+=`
`)):(m=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),p=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?ot.tonemapping_pars_fragment:"",t.toneMapping!==rs?u2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,h2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),o=Hu(o),o=Rp(o,t),o=Cp(o,t),a=Hu(a),a=Rp(a,t),a=Cp(a,t),o=Ip(o),a=Ip(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,y=v+p+a,_=Sp(s,s.VERTEX_SHADER,M),w=Sp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,_),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(b){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(w)||"",F=E.trim(),L=T.trim(),I=P.trim(),N=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,w);else{let D=Ap(s,_,"vertex"),O=Ap(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+D+`
`+O)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||I==="")&&(B=!1);B&&(b.diagnostics={runnable:N,programLog:F,vertexShader:{log:L,prefix:m},fragmentShader:{log:I,prefix:p}})}s.deleteShader(_),s.deleteShader(w),C=new co(s,x),A=m2(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,o2)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var A2=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gu(e),t.set(e,n)),n}},Gu=class{constructor(e){this.id=A2++,this.code=e,this.usedTimes=0}};function R2(i,e,t,n,s,r,o){let a=new Jo,l=new Vu,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,S,b,E,T){let P=E.fog,F=T.geometry,L=A.isMeshStandardMaterial?E.environment:null,I=(A.isMeshStandardMaterial?t:e).get(A.envMap||L),N=I&&I.mapping===ga?I.image.height:null,B=g[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let D=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,O=D!==void 0?D.length:0,Y=0;F.morphAttributes.position!==void 0&&(Y=1),F.morphAttributes.normal!==void 0&&(Y=2),F.morphAttributes.color!==void 0&&(Y=3);let H,W,Z,X;if(B){let yt=Oi[B];H=yt.vertexShader,W=yt.fragmentShader}else H=A.vertexShader,W=A.fragmentShader,l.update(A),Z=l.getVertexShaderID(A),X=l.getFragmentShaderID(A);let J=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),Q=T.isInstancedMesh===!0,ie=T.isBatchedMesh===!0,pe=!!A.map,be=!!A.matcap,G=!!I,te=!!A.aoMap,se=!!A.lightMap,ae=!!A.bumpMap,le=!!A.normalMap,xe=!!A.displacementMap,me=!!A.emissiveMap,de=!!A.metalnessMap,Ve=!!A.roughnessMap,Ge=A.anisotropy>0,z=A.clearcoat>0,U=A.dispersion>0,j=A.iridescence>0,ne=A.sheen>0,ue=A.transmission>0,ce=Ge&&!!A.anisotropyMap,Fe=z&&!!A.clearcoatMap,ve=z&&!!A.clearcoatNormalMap,Ne=z&&!!A.clearcoatRoughnessMap,Be=j&&!!A.iridescenceMap,ye=j&&!!A.iridescenceThicknessMap,Ce=ne&&!!A.sheenColorMap,qe=ne&&!!A.sheenRoughnessMap,Oe=!!A.specularMap,Se=!!A.specularColorMap,et=!!A.specularIntensityMap,K=ue&&!!A.transmissionMap,_e=ue&&!!A.thicknessMap,we=!!A.gradientMap,Le=!!A.alphaMap,ge=A.alphaTest>0,fe=!!A.alphaHash,ze=!!A.extensions,nt=rs;A.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Pt={shaderID:B,shaderType:A.type,shaderName:A.name,vertexShader:H,fragmentShader:W,defines:A.defines,customVertexShaderID:Z,customFragmentShaderID:X,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:ie,batchingColor:ie&&T._colorsTexture!==null,instancing:Q,instancingColor:Q&&T.instanceColor!==null,instancingMorph:Q&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:er,alphaToCoverage:!!A.alphaToCoverage,map:pe,matcap:be,envMap:G,envMapMode:G&&I.mapping,envMapCubeUVHeight:N,aoMap:te,lightMap:se,bumpMap:ae,normalMap:le,displacementMap:f&&xe,emissiveMap:me,normalMapObjectSpace:le&&A.normalMapType===Jf,normalMapTangentSpace:le&&A.normalMapType===kl,metalnessMap:de,roughnessMap:Ve,anisotropy:Ge,anisotropyMap:ce,clearcoat:z,clearcoatMap:Fe,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ne,dispersion:U,iridescence:j,iridescenceMap:Be,iridescenceThicknessMap:ye,sheen:ne,sheenColorMap:Ce,sheenRoughnessMap:qe,specularMap:Oe,specularColorMap:Se,specularIntensityMap:et,transmission:ue,transmissionMap:K,thicknessMap:_e,gradientMap:we,opaque:A.transparent===!1&&A.blending===js&&A.alphaToCoverage===!1,alphaMap:Le,alphaTest:ge,alphaHash:fe,combine:A.combine,mapUv:pe&&x(A.map.channel),aoMapUv:te&&x(A.aoMap.channel),lightMapUv:se&&x(A.lightMap.channel),bumpMapUv:ae&&x(A.bumpMap.channel),normalMapUv:le&&x(A.normalMap.channel),displacementMapUv:xe&&x(A.displacementMap.channel),emissiveMapUv:me&&x(A.emissiveMap.channel),metalnessMapUv:de&&x(A.metalnessMap.channel),roughnessMapUv:Ve&&x(A.roughnessMap.channel),anisotropyMapUv:ce&&x(A.anisotropyMap.channel),clearcoatMapUv:Fe&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(A.sheenRoughnessMap.channel),specularMapUv:Oe&&x(A.specularMap.channel),specularColorMapUv:Se&&x(A.specularColorMap.channel),specularIntensityMapUv:et&&x(A.specularIntensityMap.channel),transmissionMapUv:K&&x(A.transmissionMap.channel),thicknessMapUv:_e&&x(A.thicknessMap.channel),alphaMapUv:Le&&x(A.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||Ge),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!F.attributes.uv&&(pe||Le),fog:!!P,useFog:A.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:q,skinning:T.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Y,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:pe&&A.map.isVideoTexture===!0&&ut.getTransfer(A.map.colorSpace)===Mt,decodeVideoTextureEmissive:me&&A.emissiveMap.isVideoTexture===!0&&ut.getTransfer(A.emissiveMap.colorSpace)===Mt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===an,flipSided:A.side===dn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ze&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&A.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let b in A.defines)S.push(b),S.push(A.defines[b]);return A.isRawShaderMaterial===!1&&(v(S,A),M(S,A),S.push(i.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function v(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function M(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){let S=g[A.type],b;if(S){let E=Oi[S];b=Ol.clone(E.uniforms)}else b=A.uniforms;return b}function _(A,S){let b;for(let E=0,T=u.length;E<T;E++){let P=u[E];if(P.cacheKey===S){b=P,++b.usedTimes;break}}return b===void 0&&(b=new T2(i,S,A,r),u.push(b)),b}function w(A){if(--A.usedTimes===0){let S=u.indexOf(A);u[S]=u[u.length-1],u.pop(),A.destroy()}}function R(A){l.remove(A)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:C}}function C2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||I2),n.length>1&&n.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function P2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Dp,i.set(n,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function L2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ie};break;case"SpotLight":t={position:new V,direction:new V,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function D2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U2=0;function F2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N2(i){let e=new L2,t=D2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Qe,o=new Qe;function a(c){let u=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,y=0,_=0,w=0,R=0;c.sort(F2);for(let A=0,S=c.length;A<S;A++){let b=c[A],E=b.color,T=b.intensity,P=b.distance,F=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=E.r*T,h+=E.g*T,f+=E.b*T;else if(b.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(b.sh.coefficients[L],T);R++}else if(b.isDirectionalLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let I=b.shadow,N=t.get(b);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=b.shadow.matrix,v++}n.directional[d]=L,d++}else if(b.isSpotLight){let L=e.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(E).multiplyScalar(T),L.distance=P,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,n.spot[x]=L;let I=b.shadow;if(b.map&&(n.spotLightMap[_]=b.map,_++,I.updateMatrices(b),b.castShadow&&w++),n.spotLightMatrix[x]=I.matrix,b.castShadow){let N=t.get(b);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=F,y++}x++}else if(b.isRectAreaLight){let L=e.get(b);L.color.copy(E).multiplyScalar(T),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=L,m++}else if(b.isPointLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),L.distance=b.distance,L.decay=b.decay,b.castShadow){let I=b.shadow,N=t.get(b);N.shadowIntensity=I.intensity,N.shadowBias=I.bias,N.shadowNormalBias=I.normalBias,N.shadowRadius=I.radius,N.shadowMapSize=I.mapSize,N.shadowCameraNear=I.camera.near,N.shadowCameraFar=I.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=L,g++}else if(b.isHemisphereLight){let L=e.get(b);L.skyColor.copy(b.color).multiplyScalar(T),L.groundColor.copy(b.groundColor).multiplyScalar(T),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==_||C.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=_,C.numLightProbes=R,n.version=U2++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Up(i){let e=new N2(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function B2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Up(i),e.set(s,[a])):r>=o.length?(a=new Up(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`;function z2(i,e,t){let n=new jr,s=new he,r=new he,o=new pt,a=new Lc({depthPacking:Kf}),l=new Dc,c={},u=t.maxTextureSize,h={[ji]:dn,[dn]:ji,[an]:an},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:k2,fragmentShader:O2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let p=this.type;this.render=function(w,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let A=i.getRenderTarget(),S=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),E=i.state;E.setBlending(ss),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let T=p!==Bi&&this.type===Bi,P=p===Bi&&this.type!==Bi;for(let F=0,L=w.length;F<L;F++){let I=w[F],N=I.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||T===!0||P===!0){let O=this.type!==Bi?{minFilter:Bn,magFilter:Bn}:{};N.map!==null&&N.map.dispose(),N.map=new kn(s.x,s.y,O),N.map.texture.name=I.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let D=N.getViewportCount();for(let O=0;O<D;O++){let Y=N.getViewport(O);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),E.viewport(o),N.updateMatrices(I,O),n=N.getFrustum(),y(R,C,N.camera,I,this.type)}N.isPointLightShadow!==!0&&this.type===Bi&&v(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,S,b)};function v(w,R){let C=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,C,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,C,d,x,null)}function M(w,R,C,A){let S=null,b=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)S=b;else if(S=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let E=S.uuid,T=R.uuid,P=c[E];P===void 0&&(P={},c[E]=P);let F=P[T];F===void 0&&(F=S.clone(),P[T]=F,R.addEventListener("dispose",_)),S=F}if(S.visible=R.visible,S.wireframe=R.wireframe,A===Bi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let E=i.properties.get(S);E.light=C}return S}function y(w,R,C,A,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Bi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let T=e.update(w),P=w.material;if(Array.isArray(P)){let F=T.groups;for(let L=0,I=F.length;L<I;L++){let N=F[L],B=P[N.materialIndex];if(B&&B.visible){let D=M(w,B,A,S);w.onBeforeShadow(i,w,R,C,T,D,N),i.renderBufferDirect(C,null,T,D,w,N),w.onAfterShadow(i,w,R,C,T,D,N)}}}else if(P.visible){let F=M(w,P,A,S);w.onBeforeShadow(i,w,R,C,T,F,null),i.renderBufferDirect(C,null,T,F,w,null),w.onAfterShadow(i,w,R,C,T,F,null)}}let E=w.children;for(let T=0,P=E.length;T<P;T++)y(E[T],R,C,A,S)}function _(w){w.target.removeEventListener("dispose",_);for(let C in c){let A=c[C],S=w.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var H2={[Xc]:qc,[Yc]:Jc,[Zc]:$c,[Qs]:Kc,[qc]:Xc,[Jc]:Yc,[$c]:Zc,[Kc]:Qs};function V2(i,e){function t(){let K=!1,_e=new pt,we=null,Le=new pt(0,0,0,0);return{setMask:function(ge){we!==ge&&!K&&(i.colorMask(ge,ge,ge,ge),we=ge)},setLocked:function(ge){K=ge},setClear:function(ge,fe,ze,nt,Pt){Pt===!0&&(ge*=nt,fe*=nt,ze*=nt),_e.set(ge,fe,ze,nt),Le.equals(_e)===!1&&(i.clearColor(ge,fe,ze,nt),Le.copy(_e))},reset:function(){K=!1,we=null,Le.set(-1,0,0,0)}}}function n(){let K=!1,_e=!1,we=null,Le=null,ge=null;return{setReversed:function(fe){if(_e!==fe){let ze=e.get("EXT_clip_control");fe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),_e=fe;let nt=ge;ge=null,this.setClear(nt)}},getReversed:function(){return _e},setTest:function(fe){fe?J(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(fe){we!==fe&&!K&&(i.depthMask(fe),we=fe)},setFunc:function(fe){if(_e&&(fe=H2[fe]),Le!==fe){switch(fe){case Xc:i.depthFunc(i.NEVER);break;case qc:i.depthFunc(i.ALWAYS);break;case Yc:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Zc:i.depthFunc(i.EQUAL);break;case Kc:i.depthFunc(i.GEQUAL);break;case Jc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=fe}},setLocked:function(fe){K=fe},setClear:function(fe){ge!==fe&&(_e&&(fe=1-fe),i.clearDepth(fe),ge=fe)},reset:function(){K=!1,we=null,Le=null,ge=null,_e=!1}}}function s(){let K=!1,_e=null,we=null,Le=null,ge=null,fe=null,ze=null,nt=null,Pt=null;return{setTest:function(yt){K||(yt?J(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(yt){_e!==yt&&!K&&(i.stencilMask(yt),_e=yt)},setFunc:function(yt,Wi,Di){(we!==yt||Le!==Wi||ge!==Di)&&(i.stencilFunc(yt,Wi,Di),we=yt,Le=Wi,ge=Di)},setOp:function(yt,Wi,Di){(fe!==yt||ze!==Wi||nt!==Di)&&(i.stencilOp(yt,Wi,Di),fe=yt,ze=Wi,nt=Di)},setLocked:function(yt){K=yt},setClear:function(yt){Pt!==yt&&(i.clearStencil(yt),Pt=yt)},reset:function(){K=!1,_e=null,we=null,Le=null,ge=null,fe=null,ze=null,nt=null,Pt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,y=null,_=null,w=null,R=new Ie(0,0,0),C=0,A=!1,S=null,b=null,E=null,T=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,I=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(N)[1]),L=I>=1):N.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),L=I>=2);let B=null,D={},O=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),H=new pt().fromArray(O),W=new pt().fromArray(Y);function Z(K,_e,we,Le){let ge=new Uint8Array(4),fe=i.createTexture();i.bindTexture(K,fe),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<we;ze++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(_e+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return fe}let X={};X[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Qs),ae(!1),le(du),J(i.CULL_FACE),te(ss);function J(K){u[K]!==!0&&(i.enable(K),u[K]=!0)}function q(K){u[K]!==!1&&(i.disable(K),u[K]=!1)}function Q(K,_e){return h[K]!==_e?(i.bindFramebuffer(K,_e),h[K]=_e,K===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_e),K===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ie(K,_e){let we=d,Le=!1;if(K){we=f.get(_e),we===void 0&&(we=[],f.set(_e,we));let ge=K.textures;if(we.length!==ge.length||we[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,ze=ge.length;fe<ze;fe++)we[fe]=i.COLOR_ATTACHMENT0+fe;we.length=ge.length,Le=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Le=!0);Le&&i.drawBuffers(we)}function pe(K){return g!==K?(i.useProgram(K),g=K,!0):!1}let be={[Rs]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};be[wf]=i.MIN,be[Sf]=i.MAX;let G={[Tf]:i.ZERO,[Af]:i.ONE,[Rf]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Cf]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Pf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function te(K,_e,we,Le,ge,fe,ze,nt,Pt,yt){if(K===ss){x===!0&&(q(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),K!==Mf){if(K!==m||yt!==A){if((p!==Rs||y!==Rs)&&(i.blendEquation(i.FUNC_ADD),p=Rs,y=Rs),yt)switch(K){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}v=null,M=null,_=null,w=null,R.set(0,0,0),C=0,m=K,A=yt}return}ge=ge||_e,fe=fe||we,ze=ze||Le,(_e!==p||ge!==y)&&(i.blendEquationSeparate(be[_e],be[ge]),p=_e,y=ge),(we!==v||Le!==M||fe!==_||ze!==w)&&(i.blendFuncSeparate(G[we],G[Le],G[fe],G[ze]),v=we,M=Le,_=fe,w=ze),(nt.equals(R)===!1||Pt!==C)&&(i.blendColor(nt.r,nt.g,nt.b,Pt),R.copy(nt),C=Pt),m=K,A=!1}function se(K,_e){K.side===an?q(i.CULL_FACE):J(i.CULL_FACE);let we=K.side===dn;_e&&(we=!we),ae(we),K.blending===js&&K.transparent===!1?te(ss):te(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Le=K.stencilWrite;a.setTest(Le),Le&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),me(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(K){S!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),S=K)}function le(K){K!==vf?(J(i.CULL_FACE),K!==b&&(K===du?i.cullFace(i.BACK):K===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),b=K}function xe(K){K!==E&&(L&&i.lineWidth(K),E=K)}function me(K,_e,we){K?(J(i.POLYGON_OFFSET_FILL),(T!==_e||P!==we)&&(i.polygonOffset(_e,we),T=_e,P=we)):q(i.POLYGON_OFFSET_FILL)}function de(K){K?J(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function Ve(K){K===void 0&&(K=i.TEXTURE0+F-1),B!==K&&(i.activeTexture(K),B=K)}function Ge(K,_e,we){we===void 0&&(B===null?we=i.TEXTURE0+F-1:we=B);let Le=D[we];Le===void 0&&(Le={type:void 0,texture:void 0},D[we]=Le),(Le.type!==K||Le.texture!==_e)&&(B!==we&&(i.activeTexture(we),B=we),i.bindTexture(K,_e||X[K]),Le.type=K,Le.texture=_e)}function z(){let K=D[B];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ne(){try{i.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ue(){try{i.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ve(){try{i.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ne(){try{i.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Be(){try{i.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ye(){try{i.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ce(K){H.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),H.copy(K))}function qe(K){W.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),W.copy(K))}function Oe(K,_e){let we=c.get(_e);we===void 0&&(we=new WeakMap,c.set(_e,we));let Le=we.get(K);Le===void 0&&(Le=i.getUniformBlockIndex(_e,K.name),we.set(K,Le))}function Se(K,_e){let Le=c.get(_e).get(K);l.get(_e)!==Le&&(i.uniformBlockBinding(_e,Le,K.__bindingPointIndex),l.set(_e,Le))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,D={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,y=null,_=null,w=null,R=new Ie(0,0,0),C=0,A=!1,S=null,b=null,E=null,T=null,P=null,H.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:q,bindFramebuffer:Q,drawBuffers:ie,useProgram:pe,setBlending:te,setMaterial:se,setFlipSided:ae,setCullFace:le,setLineWidth:xe,setPolygonOffset:me,setScissorTest:de,activeTexture:Ve,bindTexture:Ge,unbindTexture:z,compressedTexImage2D:U,compressedTexImage3D:j,texImage2D:Be,texImage3D:ye,updateUBOMapping:Oe,uniformBlockBinding:Se,texStorage2D:ve,texStorage3D:Ne,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:ce,compressedTexSubImage3D:Fe,scissor:Ce,viewport:qe,reset:et}}function G2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,U){return d?new OffscreenCanvas(z,U):Zo("canvas")}function x(z,U,j){let ne=1,ue=Ge(z);if((ue.width>j||ue.height>j)&&(ne=j/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ce=Math.floor(ne*ue.width),Fe=Math.floor(ne*ue.height);h===void 0&&(h=g(ce,Fe));let ve=U?g(ce,Fe):h;return ve.width=ce,ve.height=Fe,ve.getContext("2d").drawImage(z,0,0,ce,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ce+"x"+Fe+")."),ve}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,U,j,ne,ue=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ce=U;if(U===i.RED&&(j===i.FLOAT&&(ce=i.R32F),j===i.HALF_FLOAT&&(ce=i.R16F),j===i.UNSIGNED_BYTE&&(ce=i.R8)),U===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.R8UI),j===i.UNSIGNED_SHORT&&(ce=i.R16UI),j===i.UNSIGNED_INT&&(ce=i.R32UI),j===i.BYTE&&(ce=i.R8I),j===i.SHORT&&(ce=i.R16I),j===i.INT&&(ce=i.R32I)),U===i.RG&&(j===i.FLOAT&&(ce=i.RG32F),j===i.HALF_FLOAT&&(ce=i.RG16F),j===i.UNSIGNED_BYTE&&(ce=i.RG8)),U===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.RG8UI),j===i.UNSIGNED_SHORT&&(ce=i.RG16UI),j===i.UNSIGNED_INT&&(ce=i.RG32UI),j===i.BYTE&&(ce=i.RG8I),j===i.SHORT&&(ce=i.RG16I),j===i.INT&&(ce=i.RG32I)),U===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),j===i.UNSIGNED_INT&&(ce=i.RGB32UI),j===i.BYTE&&(ce=i.RGB8I),j===i.SHORT&&(ce=i.RGB16I),j===i.INT&&(ce=i.RGB32I)),U===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),j===i.UNSIGNED_INT&&(ce=i.RGBA32UI),j===i.BYTE&&(ce=i.RGBA8I),j===i.SHORT&&(ce=i.RGBA16I),j===i.INT&&(ce=i.RGBA32I)),U===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),U===i.RGBA){let Fe=ue?qo:ut.getTransfer(ne);j===i.FLOAT&&(ce=i.RGBA32F),j===i.HALF_FLOAT&&(ce=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ce=Fe===Mt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(z,U){let j;return z?U===null||U===Ps||U===so?j=i.DEPTH24_STENCIL8:U===Ti?j=i.DEPTH32F_STENCIL8:U===io&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Ps||U===so?j=i.DEPTH_COMPONENT24:U===Ti?j=i.DEPTH_COMPONENT32F:U===io&&(j=i.DEPTH_COMPONENT16),j}function _(z,U){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Bn&&z.minFilter!==dt?Math.log2(Math.max(U.width,U.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?U.mipmaps.length:1}function w(z){let U=z.target;U.removeEventListener("dispose",w),C(U),U.isVideoTexture&&u.delete(U)}function R(z){let U=z.target;U.removeEventListener("dispose",R),S(U)}function C(z){let U=n.get(z);if(U.__webglInit===void 0)return;let j=z.source,ne=f.get(j);if(ne){let ue=ne[U.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&A(z),Object.keys(ne).length===0&&f.delete(j)}n.remove(z)}function A(z){let U=n.get(z);i.deleteTexture(U.__webglTexture);let j=z.source,ne=f.get(j);delete ne[U.__cacheKey],o.memory.textures--}function S(z){let U=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(U.__webglFramebuffer[ne]))for(let ue=0;ue<U.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(U.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(U.__webglFramebuffer[ne]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[ne])}else{if(Array.isArray(U.__webglFramebuffer))for(let ne=0;ne<U.__webglFramebuffer.length;ne++)i.deleteFramebuffer(U.__webglFramebuffer[ne]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ne=0;ne<U.__webglColorRenderbuffer.length;ne++)U.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[ne]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let j=z.textures;for(let ne=0,ue=j.length;ne<ue;ne++){let ce=n.get(j[ne]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(j[ne])}n.remove(z)}let b=0;function E(){b=0}function T(){let z=b;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),b+=1,z}function P(z){let U=[];return U.push(z.wrapS),U.push(z.wrapT),U.push(z.wrapR||0),U.push(z.magFilter),U.push(z.minFilter),U.push(z.anisotropy),U.push(z.internalFormat),U.push(z.format),U.push(z.type),U.push(z.generateMipmaps),U.push(z.premultiplyAlpha),U.push(z.flipY),U.push(z.unpackAlignment),U.push(z.colorSpace),U.join()}function F(z,U){let j=n.get(z);if(z.isVideoTexture&&de(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&j.__version!==z.version){let ne=z.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(j,z,U);return}}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+U)}function L(z,U){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){X(j,z,U);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+U)}function I(z,U){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){X(j,z,U);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+U)}function N(z,U){let j=n.get(z);if(z.version>0&&j.__version!==z.version){J(j,z,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+U)}let B={[mt]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},D={[Bn]:i.NEAREST,[Yf]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[dt]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[gt]:i.LINEAR_MIPMAP_LINEAR},O={[$f]:i.NEVER,[ip]:i.ALWAYS,[jf]:i.LESS,[Eu]:i.LEQUAL,[Qf]:i.EQUAL,[np]:i.GEQUAL,[ep]:i.GREATER,[tp]:i.NOTEQUAL};function Y(z,U){if(U.type===Ti&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===dt||U.magFilter===nl||U.magFilter===xa||U.magFilter===gt||U.minFilter===dt||U.minFilter===nl||U.minFilter===xa||U.minFilter===gt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,B[U.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,B[U.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,B[U.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,D[U.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,D[U.minFilter]),U.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,O[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Bn||U.minFilter!==xa&&U.minFilter!==gt||U.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function H(z,U){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,U.addEventListener("dispose",w));let ne=U.source,ue=f.get(ne);ue===void 0&&(ue={},f.set(ne,ue));let ce=P(U);if(ce!==z.__cacheKey){ue[ce]===void 0&&(ue[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ue[ce].usedTimes++;let Fe=ue[z.__cacheKey];Fe!==void 0&&(ue[z.__cacheKey].usedTimes--,Fe.usedTimes===0&&A(U)),z.__cacheKey=ce,z.__webglTexture=ue[ce].texture}return j}function W(z,U,j){return Math.floor(Math.floor(z/j)/U)}function Z(z,U,j,ne){let ce=z.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,j,ne,U.data);else{ce.sort((ye,Ce)=>ye.start-Ce.start);let Fe=0;for(let ye=1;ye<ce.length;ye++){let Ce=ce[Fe],qe=ce[ye],Oe=Ce.start+Ce.count,Se=W(qe.start,U.width,4),et=W(Ce.start,U.width,4);qe.start<=Oe+1&&Se===et&&W(qe.start+qe.count-1,U.width,4)===Se?Ce.count=Math.max(Ce.count,qe.start+qe.count-Ce.start):(++Fe,ce[Fe]=qe)}ce.length=Fe+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let ye=0,Ce=ce.length;ye<Ce;ye++){let qe=ce[ye],Oe=Math.floor(qe.start/4),Se=Math.ceil(qe.count/4),et=Oe%U.width,K=Math.floor(Oe/U.width),_e=Se,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,et,K,_e,we,j,ne,U.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function X(z,U,j){let ne=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ne=i.TEXTURE_3D);let ue=H(z,U),ce=U.source;t.bindTexture(ne,z.__webglTexture,i.TEXTURE0+j);let Fe=n.get(ce);if(ce.version!==Fe.__version||ue===!0){t.activeTexture(i.TEXTURE0+j);let ve=ut.getPrimaries(ut.workingColorSpace),Ne=U.colorSpace===os?null:ut.getPrimaries(U.colorSpace),Be=U.colorSpace===os||ve===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ye=x(U.image,!1,s.maxTextureSize);ye=Ve(U,ye);let Ce=r.convert(U.format,U.colorSpace),qe=r.convert(U.type),Oe=M(U.internalFormat,Ce,qe,U.colorSpace,U.isVideoTexture);Y(ne,U);let Se,et=U.mipmaps,K=U.isVideoTexture!==!0,_e=Fe.__version===void 0||ue===!0,we=ce.dataReady,Le=_(U,ye);if(U.isDepthTexture)Oe=y(U.format===ro,U.type),_e&&(K?t.texStorage2D(i.TEXTURE_2D,1,Oe,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ye.width,ye.height,0,Ce,qe,null));else if(U.isDataTexture)if(et.length>0){K&&_e&&t.texStorage2D(i.TEXTURE_2D,Le,Oe,et[0].width,et[0].height);for(let ge=0,fe=et.length;ge<fe;ge++)Se=et[ge],K?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Se.width,Se.height,Ce,qe,Se.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,Se.width,Se.height,0,Ce,qe,Se.data);U.generateMipmaps=!1}else K?(_e&&t.texStorage2D(i.TEXTURE_2D,Le,Oe,ye.width,ye.height),we&&Z(U,ye,Ce,qe)):t.texImage2D(i.TEXTURE_2D,0,Oe,ye.width,ye.height,0,Ce,qe,ye.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){K&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Oe,et[0].width,et[0].height,ye.depth);for(let ge=0,fe=et.length;ge<fe;ge++)if(Se=et[ge],U.format!==ci)if(Ce!==null)if(K){if(we)if(U.layerUpdates.size>0){let ze=Pu(Se.width,Se.height,U.format,U.type);for(let nt of U.layerUpdates){let Pt=Se.data.subarray(nt*ze/Se.data.BYTES_PER_ELEMENT,(nt+1)*ze/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,nt,Se.width,Se.height,1,Ce,Pt)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Se.width,Se.height,ye.depth,Ce,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,Se.width,Se.height,ye.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Se.width,Se.height,ye.depth,Ce,qe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,Se.width,Se.height,ye.depth,0,Ce,qe,Se.data)}else{K&&_e&&t.texStorage2D(i.TEXTURE_2D,Le,Oe,et[0].width,et[0].height);for(let ge=0,fe=et.length;ge<fe;ge++)Se=et[ge],U.format!==ci?Ce!==null?K?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Se.width,Se.height,Ce,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Se.width,Se.height,Ce,qe,Se.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,Se.width,Se.height,0,Ce,qe,Se.data)}else if(U.isDataArrayTexture)if(K){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Oe,ye.width,ye.height,ye.depth),we)if(U.layerUpdates.size>0){let ge=Pu(ye.width,ye.height,U.format,U.type);for(let fe of U.layerUpdates){let ze=ye.data.subarray(fe*ge/ye.data.BYTES_PER_ELEMENT,(fe+1)*ge/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ye.width,ye.height,1,Ce,qe,ze)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ce,qe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ye.width,ye.height,ye.depth,0,Ce,qe,ye.data);else if(U.isData3DTexture)K?(_e&&t.texStorage3D(i.TEXTURE_3D,Le,Oe,ye.width,ye.height,ye.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ce,qe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ye.width,ye.height,ye.depth,0,Ce,qe,ye.data);else if(U.isFramebufferTexture){if(_e)if(K)t.texStorage2D(i.TEXTURE_2D,Le,Oe,ye.width,ye.height);else{let ge=ye.width,fe=ye.height;for(let ze=0;ze<Le;ze++)t.texImage2D(i.TEXTURE_2D,ze,Oe,ge,fe,0,Ce,qe,null),ge>>=1,fe>>=1}}else if(et.length>0){if(K&&_e){let ge=Ge(et[0]);t.texStorage2D(i.TEXTURE_2D,Le,Oe,ge.width,ge.height)}for(let ge=0,fe=et.length;ge<fe;ge++)Se=et[ge],K?we&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ce,qe,Se):t.texImage2D(i.TEXTURE_2D,ge,Oe,Ce,qe,Se);U.generateMipmaps=!1}else if(K){if(_e){let ge=Ge(ye);t.texStorage2D(i.TEXTURE_2D,Le,Oe,ge.width,ge.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,qe,ye)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Ce,qe,ye);m(U)&&p(ne),Fe.__version=ce.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function J(z,U,j){if(U.image.length!==6)return;let ne=H(z,U),ue=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+j);let ce=n.get(ue);if(ue.version!==ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+j);let Fe=ut.getPrimaries(ut.workingColorSpace),ve=U.colorSpace===os?null:ut.getPrimaries(U.colorSpace),Ne=U.colorSpace===os||Fe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Be=U.isCompressedTexture||U.image[0].isCompressedTexture,ye=U.image[0]&&U.image[0].isDataTexture,Ce=[];for(let fe=0;fe<6;fe++)!Be&&!ye?Ce[fe]=x(U.image[fe],!0,s.maxCubemapSize):Ce[fe]=ye?U.image[fe].image:U.image[fe],Ce[fe]=Ve(U,Ce[fe]);let qe=Ce[0],Oe=r.convert(U.format,U.colorSpace),Se=r.convert(U.type),et=M(U.internalFormat,Oe,Se,U.colorSpace),K=U.isVideoTexture!==!0,_e=ce.__version===void 0||ne===!0,we=ue.dataReady,Le=_(U,qe);Y(i.TEXTURE_CUBE_MAP,U);let ge;if(Be){K&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,et,qe.width,qe.height);for(let fe=0;fe<6;fe++){ge=Ce[fe].mipmaps;for(let ze=0;ze<ge.length;ze++){let nt=ge[ze];U.format!==ci?Oe!==null?K?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,0,0,nt.width,nt.height,Oe,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,et,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,0,0,nt.width,nt.height,Oe,Se,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze,et,nt.width,nt.height,0,Oe,Se,nt.data)}}}else{if(ge=U.mipmaps,K&&_e){ge.length>0&&Le++;let fe=Ge(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,et,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){K?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ce[fe].width,Ce[fe].height,Oe,Se,Ce[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,et,Ce[fe].width,Ce[fe].height,0,Oe,Se,Ce[fe].data);for(let ze=0;ze<ge.length;ze++){let Pt=ge[ze].image[fe].image;K?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,0,0,Pt.width,Pt.height,Oe,Se,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,et,Pt.width,Pt.height,0,Oe,Se,Pt.data)}}else{K?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Oe,Se,Ce[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,et,Oe,Se,Ce[fe]);for(let ze=0;ze<ge.length;ze++){let nt=ge[ze];K?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,0,0,Oe,Se,nt.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ze+1,et,Oe,Se,nt.image[fe])}}}m(U)&&p(i.TEXTURE_CUBE_MAP),ce.__version=ue.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function q(z,U,j,ne,ue,ce){let Fe=r.convert(j.format,j.colorSpace),ve=r.convert(j.type),Ne=M(j.internalFormat,Fe,ve,j.colorSpace),Be=n.get(U),ye=n.get(j);if(ye.__renderTarget=U,!Be.__hasExternalTextures){let Ce=Math.max(1,U.width>>ce),qe=Math.max(1,U.height>>ce);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ce,Ne,Ce,qe,U.depth,0,Fe,ve,null):t.texImage2D(ue,ce,Ne,Ce,qe,0,Fe,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),me(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ue,ye.__webglTexture,0,xe(U)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ue,ye.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(z,U,j){if(i.bindRenderbuffer(i.RENDERBUFFER,z),U.depthBuffer){let ne=U.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,ce=y(U.stencilBuffer,ue),Fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=xe(U);me(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ce,U.width,U.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ce,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ce,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,z)}else{let ne=U.textures;for(let ue=0;ue<ne.length;ue++){let ce=ne[ue],Fe=r.convert(ce.format,ce.colorSpace),ve=r.convert(ce.type),Ne=M(ce.internalFormat,Fe,ve,ce.colorSpace),Be=xe(U);j&&me(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ne,U.width,U.height):me(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Ne,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(z,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(U.depthTexture);ne.__renderTarget=U,(!ne.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),F(U.depthTexture,0);let ue=ne.__webglTexture,ce=xe(U);if(U.depthTexture.format===qr)me(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(U.depthTexture.format===ro)me(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function pe(z){let U=n.get(z),j=z.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==z.depthTexture){let ne=z.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ne){let ue=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),U.__depthDisposeCallback=ue}U.__boundDepthTexture=ne}if(z.depthTexture&&!U.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let ne=z.texture.mipmaps;ne&&ne.length>0?ie(U.__webglFramebuffer[0],z):ie(U.__webglFramebuffer,z)}else if(j){U.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[ne]),U.__webglDepthbuffer[ne]===void 0)U.__webglDepthbuffer[ne]=i.createRenderbuffer(),Q(U.__webglDepthbuffer[ne],z,!1);else{let ue=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=U.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ce)}}else{let ne=z.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),Q(U.__webglDepthbuffer,z,!1);else{let ue=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(z,U,j){let ne=n.get(z);U!==void 0&&q(ne.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&pe(z)}function G(z){let U=z.texture,j=n.get(z),ne=n.get(U);z.addEventListener("dispose",R);let ue=z.textures,ce=z.isWebGLCubeRenderTarget===!0,Fe=ue.length>1;if(Fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=U.version,o.memory.textures++),ce){j.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer[ve]=[];for(let Ne=0;Ne<U.mipmaps.length;Ne++)j.__webglFramebuffer[ve][Ne]=i.createFramebuffer()}else j.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer=[];for(let ve=0;ve<U.mipmaps.length;ve++)j.__webglFramebuffer[ve]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let ve=0,Ne=ue.length;ve<Ne;ve++){let Be=n.get(ue[ve]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&me(z)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){let Ne=ue[ve];j.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ve]);let Be=r.convert(Ne.format,Ne.colorSpace),ye=r.convert(Ne.type),Ce=M(Ne.internalFormat,Be,ye,Ne.colorSpace,z.isXRRenderTarget===!0),qe=xe(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ce,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,j.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(j.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Y(i.TEXTURE_CUBE_MAP,U);for(let ve=0;ve<6;ve++)if(U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)q(j.__webglFramebuffer[ve][Ne],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ne);else q(j.__webglFramebuffer[ve],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(U)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ve=0,Ne=ue.length;ve<Ne;ve++){let Be=ue[ve],ye=n.get(Be),Ce=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ce=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ye.__webglTexture),Y(Ce,Be),q(j.__webglFramebuffer,z,Be,i.COLOR_ATTACHMENT0+ve,Ce,0),m(Be)&&p(Ce)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ve=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ne.__webglTexture),Y(ve,U),U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)q(j.__webglFramebuffer[Ne],z,U,i.COLOR_ATTACHMENT0,ve,Ne);else q(j.__webglFramebuffer,z,U,i.COLOR_ATTACHMENT0,ve,0);m(U)&&p(ve),t.unbindTexture()}z.depthBuffer&&pe(z)}function te(z){let U=z.textures;for(let j=0,ne=U.length;j<ne;j++){let ue=U[j];if(m(ue)){let ce=v(z),Fe=n.get(ue).__webglTexture;t.bindTexture(ce,Fe),p(ce),t.unbindTexture()}}}let se=[],ae=[];function le(z){if(z.samples>0){if(me(z)===!1){let U=z.textures,j=z.width,ne=z.height,ue=i.COLOR_BUFFER_BIT,ce=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(z),ve=U.length>1;if(ve)for(let Be=0;Be<U.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Ne=z.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Be=0;Be<U.length;Be++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Be]);let ye=n.get(U[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,j,ne,0,0,j,ne,ue,i.NEAREST),l===!0&&(se.length=0,ae.length=0,se.push(i.COLOR_ATTACHMENT0+Be),z.depthBuffer&&z.resolveDepthBuffer===!1&&(se.push(ce),ae.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Be=0;Be<U.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Be]);let ye=n.get(U[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let U=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function xe(z){return Math.min(s.maxSamples,z.samples)}function me(z){let U=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function de(z){let U=o.render.frame;u.get(z)!==U&&(u.set(z,U),z.update())}function Ve(z,U){let j=z.colorSpace,ne=z.format,ue=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==er&&j!==os&&(ut.getTransfer(j)===Mt?(ne!==ci||ue!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),U}function Ge(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=E,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=I,this.setTextureCube=N,this.rebindTextures=be,this.setupRenderTarget=G,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=q,this.useMultisampledRTT=me}function W2(i,e){function t(n,s=os){let r,o=ut.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===ki)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===Mu)return i.RGB;if(n===ci)return i.RGBA;if(n===qr)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===al)return i.RED_INTEGER;if(n===bu)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===va||n===ya||n===_a||n===Ma)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xl||n===vl||n===yl||n===_l||n===Ml||n===bl||n===El||n===wl||n===Sl||n===Tl||n===Al||n===Rl||n===Cl||n===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Fl||n===Nl||n===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q2=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:X2,fragmentShader:q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Wu,p={},v=t.getContextAttributes(),M=null,y=null,_=[],w=[],R=new he,C=null,A=new Gt;A.viewport=new pt;let S=new Gt;S.viewport=new pt;let b=[A,S],E=new Wc,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=_[X];return J===void 0&&(J=new Jr,_[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=_[X];return J===void 0&&(J=new Jr,_[X]=J),J.getGripSpace()},this.getHand=function(X){let J=_[X];return J===void 0&&(J=new Jr,_[X]=J),J.getHandSpace()};function F(X){let J=w.indexOf(X.inputSource);if(J===-1)return;let q=_[J];q!==void 0&&(q.update(X.inputSource,X.frame,c||o),q.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",I);for(let X=0;X<_.length;X++){let J=w[X];J!==null&&(w[X]=null,_[X].disconnect(J))}T=null,P=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(M),d=null,f=null,h=null,s=null,y=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,Q=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=v.stencil?ro:qr,Q=v.stencil?so:Ps);let pe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new kn(f.textureWidth,f.textureHeight,{format:ci,type:Si,depthTexture:new ta(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new kn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(X){for(let J=0;J<X.removed.length;J++){let q=X.removed[J],Q=w.indexOf(q);Q>=0&&(w[Q]=null,_[Q].disconnect(q))}for(let J=0;J<X.added.length;J++){let q=X.added[J],Q=w.indexOf(q);if(Q===-1){for(let pe=0;pe<_.length;pe++)if(pe>=w.length){w.push(q),Q=pe;break}else if(w[pe]===null){w[pe]=q,Q=pe;break}if(Q===-1)break}let ie=_[Q];ie&&ie.connect(q)}}let N=new V,B=new V;function D(X,J,q){N.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(q.matrixWorld);let Q=N.distanceTo(B),ie=J.projectionMatrix.elements,pe=q.projectionMatrix.elements,be=ie[14]/(ie[10]-1),G=ie[14]/(ie[10]+1),te=(ie[9]+1)/ie[5],se=(ie[9]-1)/ie[5],ae=(ie[8]-1)/ie[0],le=(pe[8]+1)/pe[0],xe=be*ae,me=be*le,de=Q/(-ae+le),Ve=de*-ae;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(de),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ie[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ge=be+de,z=G+de,U=xe-Ve,j=me+(Q-Ve),ne=te*G/z*Ge,ue=se*G/z*Ge;X.projectionMatrix.makePerspective(U,j,ne,ue,Ge,z),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function O(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,q=X.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(q=m.depthFar)),E.near=S.near=A.near=J,E.far=S.far=A.far=q,(T!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),T=E.near,P=E.far),E.layers.mask=X.layers.mask|6,A.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let Q=X.parent,ie=E.cameras;O(E,Q);for(let pe=0;pe<ie.length;pe++)O(ie[pe],Q);ie.length===2?D(E,A,S):E.projectionMatrix.copy(A.projectionMatrix),Y(X,E,Q)};function Y(X,J,q){q===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(q.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Yr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(X){return p[X]};let H=null;function W(X,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let q=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Q=!1;q.length!==E.cameras.length&&(E.cameras.length=0,Q=!0);for(let G=0;G<q.length;G++){let te=q[G],se=null;if(d!==null)se=d.getViewport(te);else{let le=h.getViewSubImage(f,te);se=le.viewport,G===0&&(e.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(y))}let ae=b[G];ae===void 0&&(ae=new Gt,ae.layers.enable(G),ae.viewport=new pt,b[G]=ae),ae.matrix.fromArray(te.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(te.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(se.x,se.y,se.width,se.height),G===0&&(E.matrix.copy(ae.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Q===!0&&E.cameras.push(ae)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let G=h.getDepthInformation(q[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let G=0;G<q.length;G++){let te=q[G].camera;if(te){let se=p[te];se||(se=new na,p[te]=se);let ae=h.getCameraImage(te);se.sourceTexture=ae}}}}for(let q=0;q<_.length;q++){let Q=w[q],ie=_[q];Q!==null&&ie!==void 0&&ie.update(Q,J,c||o)}H&&H(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Z=new Fp;Z.setAnimationLoop(W),this.setAnimationLoop=function(X){H=X},this.dispose=function(){}}},pr=new On,Y2=new Qe;function Z2(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Au(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,pr.copy(y),pr.x*=-1,pr.y*=-1,pr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),m.envMapRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(pr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let y=M.program;n.uniformBlockBinding(v,y)}function c(v,M){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let _=M.program;n.updateUBOMapping(v,_);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function u(v){let M=h();v.__bindingPointIndex=M;let y=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=s[v.id],y=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,R=y.length;w<R;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let A=0,S=C.length;A<S;A++){let b=C[A];if(d(b,w,A,_)===!0){let E=b.__offset,T=Array.isArray(b.value)?b.value:[b.value],P=0;for(let F=0;F<T.length;F++){let L=T[F],I=x(L);typeof L=="number"||typeof L=="boolean"?(b.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,E+P,b.__data)):L.isMatrix3?(b.__data[0]=L.elements[0],b.__data[1]=L.elements[1],b.__data[2]=L.elements[2],b.__data[3]=0,b.__data[4]=L.elements[3],b.__data[5]=L.elements[4],b.__data[6]=L.elements[5],b.__data[7]=0,b.__data[8]=L.elements[6],b.__data[9]=L.elements[7],b.__data[10]=L.elements[8],b.__data[11]=0):(L.toArray(b.__data,P),P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,y,_){let w=v.value,R=M+"_"+y;if(_[R]===void 0)return typeof w=="number"||typeof w=="boolean"?_[R]=w:_[R]=w.clone(),!0;{let C=_[R];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return _[R]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(v){let M=v.uniforms,y=0,_=16;for(let R=0,C=M.length;R<C;R++){let A=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,b=A.length;S<b;S++){let E=A[S],T=Array.isArray(E.value)?E.value:[E.value];for(let P=0,F=T.length;P<F;P++){let L=T[P],I=x(L),N=y%_,B=N%I.boundary,D=N+B;y+=B,D!==0&&_-D<I.storage&&(y+=_-D),E.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=y,y+=I.storage}}}let w=y%_;return w>0&&(y+=_-w),v.__size=y,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Gl=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1;this._outputColorSpace=_t;let w=0,R=0,C=null,A=-1,S=null,b=new pt,E=new pt,T=null,P=new Ie(0),F=0,L=t.width,I=t.height,N=1,B=null,D=null,O=new pt(0,0,L,I),Y=new pt(0,0,L,I),H=!1,W=new jr,Z=!1,X=!1,J=new Qe,q=new V,Q=new pt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function be(){return C===null?N:1}let G=n;function te(k,$){return t.getContext(k,$)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ge,!1),G===null){let $="webgl2";if(G=te($,k),G===null)throw te($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let se,ae,le,xe,me,de,Ve,Ge,z,U,j,ne,ue,ce,Fe,ve,Ne,Be,ye,Ce,qe,Oe,Se,et;function K(){se=new fy(G),se.init(),Oe=new W2(G,se),ae=new oy(G,se,e,Oe),le=new V2(G,se),ae.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),xe=new gy(G),me=new C2,de=new G2(G,se,le,me,ae,Oe,xe),Ve=new cy(y),Ge=new dy(y),z=new bg(G),Se=new sy(G,z),U=new py(G,z,xe,Se),j=new vy(G,U,z,xe),ye=new xy(G,ae,de),ve=new ay(me),ne=new R2(y,Ve,Ge,se,ae,Se,ve),ue=new Z2(y,me),ce=new P2,Fe=new B2(se),Be=new iy(y,Ve,Ge,le,j,d,l),Ne=new z2(y,j,ae),et=new K2(G,xe,ae,le),Ce=new ry(G,se,xe),qe=new my(G,se,xe),xe.programs=ne.programs,y.capabilities=ae,y.extensions=se,y.properties=me,y.renderLists=ce,y.shadowMap=Ne,y.state=le,y.info=xe}K();let _e=new Xu(y,G);this.xr=_e,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let k=se.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=se.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(k){k!==void 0&&(N=k,this.setSize(L,I,!1))},this.getSize=function(k){return k.set(L,I)},this.setSize=function(k,$,re=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,I=$,t.width=Math.floor(k*N),t.height=Math.floor($*N),re===!0&&(t.style.width=k+"px",t.style.height=$+"px"),this.setViewport(0,0,k,$)},this.getDrawingBufferSize=function(k){return k.set(L*N,I*N).floor()},this.setDrawingBufferSize=function(k,$,re){L=k,I=$,N=re,t.width=Math.floor(k*re),t.height=Math.floor($*re),this.setViewport(0,0,k,$)},this.getCurrentViewport=function(k){return k.copy(b)},this.getViewport=function(k){return k.copy(O)},this.setViewport=function(k,$,re,oe){k.isVector4?O.set(k.x,k.y,k.z,k.w):O.set(k,$,re,oe),le.viewport(b.copy(O).multiplyScalar(N).round())},this.getScissor=function(k){return k.copy(Y)},this.setScissor=function(k,$,re,oe){k.isVector4?Y.set(k.x,k.y,k.z,k.w):Y.set(k,$,re,oe),le.scissor(E.copy(Y).multiplyScalar(N).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(k){le.setScissorTest(H=k)},this.setOpaqueSort=function(k){B=k},this.setTransparentSort=function(k){D=k},this.getClearColor=function(k){return k.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(k=!0,$=!0,re=!0){let oe=0;if(k){let ee=!1;if(C!==null){let Me=C.texture.format;ee=Me===ll||Me===cl||Me===al}if(ee){let Me=C.texture.type,Pe=Me===Si||Me===Ps||Me===io||Me===so||Me===sl||Me===rl,ke=Be.getClearColor(),De=Be.getClearAlpha(),Ze=ke.r,Je=ke.g,Xe=ke.b;Pe?(g[0]=Ze,g[1]=Je,g[2]=Xe,g[3]=De,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=Ze,x[1]=Je,x[2]=Xe,x[3]=De,G.clearBufferiv(G.COLOR,0,x))}else oe|=G.COLOR_BUFFER_BIT}$&&(oe|=G.DEPTH_BUFFER_BIT),re&&(oe|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be.dispose(),ce.dispose(),Fe.dispose(),me.dispose(),Ve.dispose(),Ge.dispose(),j.dispose(),Se.dispose(),et.dispose(),ne.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Di),_e.removeEventListener("sessionend",Fd),Ws.stop()};function we(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let k=xe.autoReset,$=Ne.enabled,re=Ne.autoUpdate,oe=Ne.needsUpdate,ee=Ne.type;K(),xe.autoReset=k,Ne.enabled=$,Ne.autoUpdate=re,Ne.needsUpdate=oe,Ne.type=ee}function ge(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function fe(k){let $=k.target;$.removeEventListener("dispose",fe),ze($)}function ze(k){nt(k),me.remove(k)}function nt(k){let $=me.get(k).programs;$!==void 0&&($.forEach(function(re){ne.releaseProgram(re)}),k.isShaderMaterial&&ne.releaseShaderCache(k))}this.renderBufferDirect=function(k,$,re,oe,ee,Me){$===null&&($=ie);let Pe=ee.isMesh&&ee.matrixWorld.determinant()<0,ke=z0(k,$,re,oe,ee);le.setMaterial(oe,Pe);let De=re.index,Ze=1;if(oe.wireframe===!0){if(De=U.getWireframeAttribute(re),De===void 0)return;Ze=2}let Je=re.drawRange,Xe=re.attributes.position,ct=Je.start*Ze,St=(Je.start+Je.count)*Ze;Me!==null&&(ct=Math.max(ct,Me.start*Ze),St=Math.min(St,(Me.start+Me.count)*Ze)),De!==null?(ct=Math.max(ct,0),St=Math.min(St,De.count)):Xe!=null&&(ct=Math.max(ct,0),St=Math.min(St,Xe.count));let Xt=St-ct;if(Xt<0||Xt===1/0)return;Se.setup(ee,oe,ke,re,De);let Ut,Rt=Ce;if(De!==null&&(Ut=z.get(De),Rt=qe,Rt.setIndex(Ut)),ee.isMesh)oe.wireframe===!0?(le.setLineWidth(oe.wireframeLinewidth*be()),Rt.setMode(G.LINES)):Rt.setMode(G.TRIANGLES);else if(ee.isLine){let Ye=oe.linewidth;Ye===void 0&&(Ye=1),le.setLineWidth(Ye*be()),ee.isLineSegments?Rt.setMode(G.LINES):ee.isLineLoop?Rt.setMode(G.LINE_LOOP):Rt.setMode(G.LINE_STRIP)}else ee.isPoints?Rt.setMode(G.POINTS):ee.isSprite&&Rt.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Ye=ee._multiDrawStarts,Ht=ee._multiDrawCounts,ft=ee._multiDrawCount,qn=De?z.get(De).bytesPerElement:1,Ir=me.get(oe).currentProgram.getUniforms();for(let Yn=0;Yn<ft;Yn++)Ir.setValue(G,"_gl_DrawID",Yn),Rt.render(Ye[Yn]/qn,Ht[Yn])}else if(ee.isInstancedMesh)Rt.renderInstances(ct,Xt,ee.count);else if(re.isInstancedBufferGeometry){let Ye=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ht=Math.min(re.instanceCount,Ye);Rt.renderInstances(ct,Xt,Ht)}else Rt.render(ct,Xt)};function Pt(k,$,re){k.transparent===!0&&k.side===an&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,Za(k,$,re),k.side=ji,k.needsUpdate=!0,Za(k,$,re),k.side=an):Za(k,$,re)}this.compile=function(k,$,re=null){re===null&&(re=k),p=Fe.get(re),p.init($),M.push(p),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),k!==re&&k.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let oe=new Set;return k.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Me=ee.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){let ke=Me[Pe];Pt(ke,re,ee),oe.add(ke)}else Pt(Me,re,ee),oe.add(Me)}),p=M.pop(),oe},this.compileAsync=function(k,$,re=null){let oe=this.compile(k,$,re);return new Promise(ee=>{function Me(){if(oe.forEach(function(Pe){me.get(Pe).currentProgram.isReady()&&oe.delete(Pe)}),oe.size===0){ee(k);return}setTimeout(Me,10)}se.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let yt=null;function Wi(k){yt&&yt(k)}function Di(){Ws.stop()}function Fd(){Ws.start()}let Ws=new Fp;Ws.setAnimationLoop(Wi),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(k){yt=k,_e.setAnimationLoop(k),k===null?Ws.stop():Ws.start()},_e.addEventListener("sessionstart",Di),_e.addEventListener("sessionend",Fd),this.render=function(k,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,$,C),p=Fe.get(k,M.length),p.init($),M.push(p),J.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W.setFromProjectionMatrix(J,_i,$.reversedDepth),X=this.localClippingEnabled,Z=ve.init(this.clippingPlanes,X),m=ce.get(k,v.length),m.init(),v.push(m),_e.enabled===!0&&_e.isPresenting===!0){let Me=y.xr.getDepthSensingMesh();Me!==null&&Eh(Me,$,-1/0,y.sortObjects)}Eh(k,$,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(B,D),pe=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,pe&&Be.addToRenderList(m,k),this.info.render.frame++,Z===!0&&ve.beginShadows();let re=p.state.shadowsArray;Ne.render(re,k,$),Z===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,ee=m.transmissive;if(p.setupLights(),$.isArrayCamera){let Me=$.cameras;if(ee.length>0)for(let Pe=0,ke=Me.length;Pe<ke;Pe++){let De=Me[Pe];Bd(oe,ee,k,De)}pe&&Be.render(k);for(let Pe=0,ke=Me.length;Pe<ke;Pe++){let De=Me[Pe];Nd(m,k,De,De.viewport)}}else ee.length>0&&Bd(oe,ee,k,$),pe&&Be.render(k),Nd(m,k,$);C!==null&&R===0&&(de.updateMultisampleRenderTarget(C),de.updateRenderTargetMipmap(C)),k.isScene===!0&&k.onAfterRender(y,k,$),Se.resetDefaultState(),A=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Z===!0&&ve.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Eh(k,$,re,oe){if(k.visible===!1)return;if(k.layers.test($.layers)){if(k.isGroup)re=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update($);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||W.intersectsSprite(k)){oe&&Q.setFromMatrixPosition(k.matrixWorld).applyMatrix4(J);let Pe=j.update(k),ke=k.material;ke.visible&&m.push(k,Pe,ke,re,Q.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||W.intersectsObject(k))){let Pe=j.update(k),ke=k.material;if(oe&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Q.copy(k.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Q.copy(Pe.boundingSphere.center)),Q.applyMatrix4(k.matrixWorld).applyMatrix4(J)),Array.isArray(ke)){let De=Pe.groups;for(let Ze=0,Je=De.length;Ze<Je;Ze++){let Xe=De[Ze],ct=ke[Xe.materialIndex];ct&&ct.visible&&m.push(k,Pe,ct,re,Q.z,Xe)}}else ke.visible&&m.push(k,Pe,ke,re,Q.z,null)}}let Me=k.children;for(let Pe=0,ke=Me.length;Pe<ke;Pe++)Eh(Me[Pe],$,re,oe)}function Nd(k,$,re,oe){let ee=k.opaque,Me=k.transmissive,Pe=k.transparent;p.setupLightsView(re),Z===!0&&ve.setGlobalState(y.clippingPlanes,re),oe&&le.viewport(b.copy(oe)),ee.length>0&&Ya(ee,$,re),Me.length>0&&Ya(Me,$,re),Pe.length>0&&Ya(Pe,$,re),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Bd(k,$,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new kn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ki:Si,minFilter:gt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let Me=p.state.transmissionRenderTarget[oe.id],Pe=oe.viewport||b;Me.setSize(Pe.z*y.transmissionResolutionScale,Pe.w*y.transmissionResolutionScale);let ke=y.getRenderTarget(),De=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(Me),y.getClearColor(P),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),pe&&Be.render(re);let Je=y.toneMapping;y.toneMapping=rs;let Xe=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),Z===!0&&ve.setGlobalState(y.clippingPlanes,oe),Ya(k,re,oe),de.updateMultisampleRenderTarget(Me),de.updateRenderTargetMipmap(Me),se.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let St=0,Xt=$.length;St<Xt;St++){let Ut=$[St],Rt=Ut.object,Ye=Ut.geometry,Ht=Ut.material,ft=Ut.group;if(Ht.side===an&&Rt.layers.test(oe.layers)){let qn=Ht.side;Ht.side=dn,Ht.needsUpdate=!0,kd(Rt,re,oe,Ye,Ht,ft),Ht.side=qn,Ht.needsUpdate=!0,ct=!0}}ct===!0&&(de.updateMultisampleRenderTarget(Me),de.updateRenderTargetMipmap(Me))}y.setRenderTarget(ke,De,Ze),y.setClearColor(P,F),Xe!==void 0&&(oe.viewport=Xe),y.toneMapping=Je}function Ya(k,$,re){let oe=$.isScene===!0?$.overrideMaterial:null;for(let ee=0,Me=k.length;ee<Me;ee++){let Pe=k[ee],ke=Pe.object,De=Pe.geometry,Ze=Pe.group,Je=Pe.material;Je.allowOverride===!0&&oe!==null&&(Je=oe),ke.layers.test(re.layers)&&kd(ke,$,re,De,Je,Ze)}}function kd(k,$,re,oe,ee,Me){k.onBeforeRender(y,$,re,oe,ee,Me),k.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ee.onBeforeRender(y,$,re,oe,k,Me),ee.transparent===!0&&ee.side===an&&ee.forceSinglePass===!1?(ee.side=dn,ee.needsUpdate=!0,y.renderBufferDirect(re,$,oe,ee,k,Me),ee.side=ji,ee.needsUpdate=!0,y.renderBufferDirect(re,$,oe,ee,k,Me),ee.side=an):y.renderBufferDirect(re,$,oe,ee,k,Me),k.onAfterRender(y,$,re,oe,ee,Me)}function Za(k,$,re){$.isScene!==!0&&($=ie);let oe=me.get(k),ee=p.state.lights,Me=p.state.shadowsArray,Pe=ee.state.version,ke=ne.getParameters(k,ee.state,Me,$,re),De=ne.getProgramCacheKey(ke),Ze=oe.programs;oe.environment=k.isMeshStandardMaterial?$.environment:null,oe.fog=$.fog,oe.envMap=(k.isMeshStandardMaterial?Ge:Ve).get(k.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&k.envMap===null?$.environmentRotation:k.envMapRotation,Ze===void 0&&(k.addEventListener("dispose",fe),Ze=new Map,oe.programs=Ze);let Je=Ze.get(De);if(Je!==void 0){if(oe.currentProgram===Je&&oe.lightsStateVersion===Pe)return zd(k,ke),Je}else ke.uniforms=ne.getUniforms(k),k.onBeforeCompile(ke,y),Je=ne.acquireProgram(ke,De),Ze.set(De,Je),oe.uniforms=ke.uniforms;let Xe=oe.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Xe.clippingPlanes=ve.uniform),zd(k,ke),oe.needsLights=V0(k),oe.lightsStateVersion=Pe,oe.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.lightProbe.value=ee.state.probe,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.directionalShadowMap.value=ee.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotShadowMap.value=ee.state.spotShadowMap,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMap.value=ee.state.pointShadowMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),oe.currentProgram=Je,oe.uniformsList=null,Je}function Od(k){if(k.uniformsList===null){let $=k.currentProgram.getUniforms();k.uniformsList=co.seqWithValue($.seq,k.uniforms)}return k.uniformsList}function zd(k,$){let re=me.get(k);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function z0(k,$,re,oe,ee){$.isScene!==!0&&($=ie),de.resetTextureUnits();let Me=$.fog,Pe=oe.isMeshStandardMaterial?$.environment:null,ke=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:er,De=(oe.isMeshStandardMaterial?Ge:Ve).get(oe.envMap||Pe),Ze=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Je=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Xe=!!re.morphAttributes.position,ct=!!re.morphAttributes.normal,St=!!re.morphAttributes.color,Xt=rs;oe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let Ut=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Rt=Ut!==void 0?Ut.length:0,Ye=me.get(oe),Ht=p.state.lights;if(Z===!0&&(X===!0||k!==S)){let Tn=k===S&&oe.id===A;ve.setState(oe,k,Tn)}let ft=!1;oe.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ht.state.version||Ye.outputColorSpace!==ke||ee.isBatchedMesh&&Ye.batching===!1||!ee.isBatchedMesh&&Ye.batching===!0||ee.isBatchedMesh&&Ye.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&Ye.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&Ye.instancing===!1||!ee.isInstancedMesh&&Ye.instancing===!0||ee.isSkinnedMesh&&Ye.skinning===!1||!ee.isSkinnedMesh&&Ye.skinning===!0||ee.isInstancedMesh&&Ye.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ye.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ye.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ye.instancingMorph===!1&&ee.morphTexture!==null||Ye.envMap!==De||oe.fog===!0&&Ye.fog!==Me||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ve.numPlanes||Ye.numIntersection!==ve.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==Je||Ye.morphTargets!==Xe||Ye.morphNormals!==ct||Ye.morphColors!==St||Ye.toneMapping!==Xt||Ye.morphTargetsCount!==Rt)&&(ft=!0):(ft=!0,Ye.__version=oe.version);let qn=Ye.currentProgram;ft===!0&&(qn=Za(oe,$,ee));let Ir=!1,Yn=!1,Po=!1,Vt=qn.getUniforms(),ni=Ye.uniforms;if(le.useProgram(qn.program)&&(Ir=!0,Yn=!0,Po=!0),oe.id!==A&&(A=oe.id,Yn=!0),Ir||S!==k){le.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Vt.setValue(G,"projectionMatrix",k.projectionMatrix),Vt.setValue(G,"viewMatrix",k.matrixWorldInverse);let Nn=Vt.map.cameraPosition;Nn!==void 0&&Nn.setValue(G,q.setFromMatrixPosition(k.matrixWorld)),ae.logarithmicDepthBuffer&&Vt.setValue(G,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Vt.setValue(G,"isOrthographic",k.isOrthographicCamera===!0),S!==k&&(S=k,Yn=!0,Po=!0)}if(ee.isSkinnedMesh){Vt.setOptional(G,ee,"bindMatrix"),Vt.setOptional(G,ee,"bindMatrixInverse");let Tn=ee.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Vt.setValue(G,"boneTexture",Tn.boneTexture,de))}ee.isBatchedMesh&&(Vt.setOptional(G,ee,"batchingTexture"),Vt.setValue(G,"batchingTexture",ee._matricesTexture,de),Vt.setOptional(G,ee,"batchingIdTexture"),Vt.setValue(G,"batchingIdTexture",ee._indirectTexture,de),Vt.setOptional(G,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Vt.setValue(G,"batchingColorTexture",ee._colorsTexture,de));let ii=re.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ye.update(ee,re,qn),(Yn||Ye.receiveShadow!==ee.receiveShadow)&&(Ye.receiveShadow=ee.receiveShadow,Vt.setValue(G,"receiveShadow",ee.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(ni.envMap.value=De,ni.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&$.environment!==null&&(ni.envMapIntensity.value=$.environmentIntensity),Yn&&(Vt.setValue(G,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&H0(ni,Po),Me&&oe.fog===!0&&ue.refreshFogUniforms(ni,Me),ue.refreshMaterialUniforms(ni,oe,N,I,p.state.transmissionRenderTarget[k.id]),co.upload(G,Od(Ye),ni,de)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(co.upload(G,Od(Ye),ni,de),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Vt.setValue(G,"center",ee.center),Vt.setValue(G,"modelViewMatrix",ee.modelViewMatrix),Vt.setValue(G,"normalMatrix",ee.normalMatrix),Vt.setValue(G,"modelMatrix",ee.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Tn=oe.uniformsGroups;for(let Nn=0,wh=Tn.length;Nn<wh;Nn++){let Xs=Tn[Nn];et.update(Xs,qn),et.bind(Xs,qn)}}return qn}function H0(k,$){k.ambientLightColor.needsUpdate=$,k.lightProbe.needsUpdate=$,k.directionalLights.needsUpdate=$,k.directionalLightShadows.needsUpdate=$,k.pointLights.needsUpdate=$,k.pointLightShadows.needsUpdate=$,k.spotLights.needsUpdate=$,k.spotLightShadows.needsUpdate=$,k.rectAreaLights.needsUpdate=$,k.hemisphereLights.needsUpdate=$}function V0(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(k,$,re){let oe=me.get(k);oe.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),me.get(k.texture).__webglTexture=$,me.get(k.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,$){let re=me.get(k);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0};let G0=G.createFramebuffer();this.setRenderTarget=function(k,$=0,re=0){C=k,w=$,R=re;let oe=!0,ee=null,Me=!1,Pe=!1;if(k){let De=me.get(k);if(De.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(G.FRAMEBUFFER,null),oe=!1;else if(De.__webglFramebuffer===void 0)de.setupRenderTarget(k);else if(De.__hasExternalTextures)de.rebindTextures(k,me.get(k.texture).__webglTexture,me.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Xe=k.depthTexture;if(De.__boundDepthTexture!==Xe){if(Xe!==null&&me.has(Xe)&&(k.width!==Xe.image.width||k.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(k)}}let Ze=k.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let Je=me.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?ee=Je[$][re]:ee=Je[$],Me=!0):k.samples>0&&de.useMultisampledRTT(k)===!1?ee=me.get(k).__webglMultisampledFramebuffer:Array.isArray(Je)?ee=Je[re]:ee=Je,b.copy(k.viewport),E.copy(k.scissor),T=k.scissorTest}else b.copy(O).multiplyScalar(N).floor(),E.copy(Y).multiplyScalar(N).floor(),T=H;if(re!==0&&(ee=G0),le.bindFramebuffer(G.FRAMEBUFFER,ee)&&oe&&le.drawBuffers(k,ee),le.viewport(b),le.scissor(E),le.setScissorTest(T),Me){let De=me.get(k.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,De.__webglTexture,re)}else if(Pe){let De=$;for(let Ze=0;Ze<k.textures.length;Ze++){let Je=me.get(k.textures[Ze]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ze,Je.__webglTexture,re,De)}}else if(k!==null&&re!==0){let De=me.get(k.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,De.__webglTexture,re)}A=-1},this.readRenderTargetPixels=function(k,$,re,oe,ee,Me,Pe,ke=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=me.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De){le.bindFramebuffer(G.FRAMEBUFFER,De);try{let Ze=k.textures[ke],Je=Ze.format,Xe=Ze.type;if(!ae.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=k.width-oe&&re>=0&&re<=k.height-ee&&(k.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke),G.readPixels($,re,oe,ee,Oe.convert(Je),Oe.convert(Xe),Me))}finally{let Ze=C!==null?me.get(C).__webglFramebuffer:null;le.bindFramebuffer(G.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(k,$,re,oe,ee,Me,Pe,ke=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=me.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe]),De)if($>=0&&$<=k.width-oe&&re>=0&&re<=k.height-ee){le.bindFramebuffer(G.FRAMEBUFFER,De);let Ze=k.textures[ke],Je=Ze.format,Xe=Ze.type;if(!ae.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.bufferData(G.PIXEL_PACK_BUFFER,Me.byteLength,G.STREAM_READ),k.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ke),G.readPixels($,re,oe,ee,Oe.convert(Je),Oe.convert(Xe),0);let St=C!==null?me.get(C).__webglFramebuffer:null;le.bindFramebuffer(G.FRAMEBUFFER,St);let Xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await rp(G,Xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ct),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Me),G.deleteBuffer(ct),G.deleteSync(Xt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,$=null,re=0){let oe=Math.pow(2,-re),ee=Math.floor(k.image.width*oe),Me=Math.floor(k.image.height*oe),Pe=$!==null?$.x:0,ke=$!==null?$.y:0;de.setTexture2D(k,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,Pe,ke,ee,Me),le.unbindTexture()};let W0=G.createFramebuffer(),X0=G.createFramebuffer();this.copyTextureToTexture=function(k,$,re=null,oe=null,ee=0,Me=null){Me===null&&(ee!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=ee,ee=0):Me=0);let Pe,ke,De,Ze,Je,Xe,ct,St,Xt,Ut=k.isCompressedTexture?k.mipmaps[Me]:k.image;if(re!==null)Pe=re.max.x-re.min.x,ke=re.max.y-re.min.y,De=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,Je=re.min.y,Xe=re.isBox3?re.min.z:0;else{let ii=Math.pow(2,-ee);Pe=Math.floor(Ut.width*ii),ke=Math.floor(Ut.height*ii),k.isDataArrayTexture?De=Ut.depth:k.isData3DTexture?De=Math.floor(Ut.depth*ii):De=1,Ze=0,Je=0,Xe=0}oe!==null?(ct=oe.x,St=oe.y,Xt=oe.z):(ct=0,St=0,Xt=0);let Rt=Oe.convert($.format),Ye=Oe.convert($.type),Ht;$.isData3DTexture?(de.setTexture3D($,0),Ht=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(de.setTexture2DArray($,0),Ht=G.TEXTURE_2D_ARRAY):(de.setTexture2D($,0),Ht=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let ft=G.getParameter(G.UNPACK_ROW_LENGTH),qn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ir=G.getParameter(G.UNPACK_SKIP_PIXELS),Yn=G.getParameter(G.UNPACK_SKIP_ROWS),Po=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ut.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),G.pixelStorei(G.UNPACK_SKIP_ROWS,Je),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Xe);let Vt=k.isDataArrayTexture||k.isData3DTexture,ni=$.isDataArrayTexture||$.isData3DTexture;if(k.isDepthTexture){let ii=me.get(k),Tn=me.get($),Nn=me.get(ii.__renderTarget),wh=me.get(Tn.__renderTarget);le.bindFramebuffer(G.READ_FRAMEBUFFER,Nn.__webglFramebuffer),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,wh.__webglFramebuffer);for(let Xs=0;Xs<De;Xs++)Vt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,me.get(k).__webglTexture,ee,Xe+Xs),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,me.get($).__webglTexture,Me,Xt+Xs)),G.blitFramebuffer(Ze,Je,Pe,ke,ct,St,Pe,ke,G.DEPTH_BUFFER_BIT,G.NEAREST);le.bindFramebuffer(G.READ_FRAMEBUFFER,null),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ee!==0||k.isRenderTargetTexture||me.has(k)){let ii=me.get(k),Tn=me.get($);le.bindFramebuffer(G.READ_FRAMEBUFFER,W0),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,X0);for(let Nn=0;Nn<De;Nn++)Vt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ii.__webglTexture,ee,Xe+Nn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ii.__webglTexture,ee),ni?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tn.__webglTexture,Me,Xt+Nn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tn.__webglTexture,Me),ee!==0?G.blitFramebuffer(Ze,Je,Pe,ke,ct,St,Pe,ke,G.COLOR_BUFFER_BIT,G.NEAREST):ni?G.copyTexSubImage3D(Ht,Me,ct,St,Xt+Nn,Ze,Je,Pe,ke):G.copyTexSubImage2D(Ht,Me,ct,St,Ze,Je,Pe,ke);le.bindFramebuffer(G.READ_FRAMEBUFFER,null),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ni?k.isDataTexture||k.isData3DTexture?G.texSubImage3D(Ht,Me,ct,St,Xt,Pe,ke,De,Rt,Ye,Ut.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(Ht,Me,ct,St,Xt,Pe,ke,De,Rt,Ut.data):G.texSubImage3D(Ht,Me,ct,St,Xt,Pe,ke,De,Rt,Ye,Ut):k.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Me,ct,St,Pe,ke,Rt,Ye,Ut.data):k.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Me,ct,St,Ut.width,Ut.height,Rt,Ut.data):G.texSubImage2D(G.TEXTURE_2D,Me,ct,St,Pe,ke,Rt,Ye,Ut);G.pixelStorei(G.UNPACK_ROW_LENGTH,ft),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,qn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ir),G.pixelStorei(G.UNPACK_SKIP_ROWS,Yn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Po),Me===0&&$.generateMipmaps&&G.generateMipmap(Ht),le.unbindTexture()},this.initRenderTarget=function(k){me.get(k).__webglFramebuffer===void 0&&de.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?de.setTextureCube(k,0):k.isData3DTexture?de.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?de.setTexture2DArray(k,0):de.setTexture2D(k,0),le.unbindTexture()},this.resetState=function(){w=0,R=0,C=null,le.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var zp=He.degToRad(14.4),J2=He.degToRad(15.55),$2=Math.tan(He.degToRad(2.65));function j2(){let t=new Float32Array(65536),n=new Float32Array(65536),s=6664072;function r(){return s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296}let o=h=>h*h*(3-2*h),a=(h,f,d)=>h+d*(f-h);for(let h=32;h>=1;h/=2){let f=256/h+1,d=new Float32Array(f*f);for(let x=0;x<d.length;x++)d[x]=r()-.5;let g=new Float32Array(h);for(let x=0;x<h;x++)g[x]=o(x/h);for(let x=0;x<256;x++){let m=Math.floor(x/h)*f,p=g[x%h];for(let v=0;v<256;v++){let M=m+Math.floor(v/h),y=g[v%h],_=a(d[M],d[M+1],y),w=a(d[M+f],d[M+f+1],y),R=a(_,w,p),C=x*256+v;t[C]+=R*.15,n[C]+=R*(.12+h*.036)}}}for(let[h,f,d,g]of[[-.47,.19,.28,.48],[-.19,.46,.31,.31],[.25,.34,.18,.2],[.48,.15,.22,.2],[.68,-.1,.13,.19],[-.09,-.26,.17,.14]])for(let m=0;m<256;m++){let p=((m+.5)/128-1-f)/g;for(let v=0;v<256;v++){let M=m*256+v,y=((v+.5)/128-1-h)/d,_=1.4-y*y-p*p-t[M]*2.25;t[M]-=.31*o(He.clamp(_,0,1))}}function l(h,f,d,g=!1){let x=d*(g?6:1.38),m=Math.max(0,Math.floor(h-x)),p=Math.min(256,h+x),v=Math.max(0,Math.floor(f-x)),M=Math.min(256,f+x);for(let y=v;y<M;y++)for(let _=m;_<p;_++){let w=y*256+_,R=(_-h)/d,C=(y-f)/d,A=Math.sqrt(R*R+C*C);if(A<1.38){let S=Math.max(0,1-Math.abs(A-.96)*3.8),b=d>5?.12*Math.max(0,1-A*4):0;n[w]+=d*(.12*S+b-.28*Math.max(0,1-A*A)),t[w]+=.24*S-.1*Math.max(0,1-A)}if(g&&A>1&&A<6){let S=Math.atan2(C,R),b=Math.cos(13*S+Math.sin(S*7)*3);t[w]+=.28*Math.max(0,b-.77)*(6-A)}}}l(59,97,10,!0),l(125,51,12,!0),l(169,214,17);for(let h=0;h<1200;h++)l(r()*256,r()*256,1.05+8*r()**14);let c=new Uint8ClampedArray(65536*4);for(let h=0;h<65536;h++){c[h*4]=204+191*t[h];let f=h%256;c[h*4+1]=128+92*(n[f?h-1:h]-n[f<255?h+1:h]),c[h*4+2]=128+92*(n[h-256]??n[h])-92*(n[h+256]??n[h]),c[h*4+3]=255}let u=new Tt(new Uint8Array(c.buffer),256,256);return u.name="Near side \u2022 highlands and basalt plains",u.generateMipmaps=!0,u.minFilter=gt,u.magFilter=dt,u.needsUpdate=!0,u}var Q2=`
  uniform vec3 direction;
  uniform float angularSize;
  varying vec2 disc;
  void main() {
    vec3 east = normalize(cross(direction, vec3(0., 1., 0.)));
    vec3 north = cross(east, direction);
    disc = position.xy * 1.09;
    vec3 ray = direction + angularSize * (east * disc.x + north * disc.y);
    // Match the sky's depth exactly. Room geometry occludes the disc, and
    // neither walking nor the reflection camera introduces false parallax.
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * ray, 1.);
    gl_Position.z = gl_Position.w;
  }
`,e_=`
  uniform sampler2D relief;
  uniform float beacon;
  varying vec2 disc;
  float lamp(vec2 p, float size) {
    return exp(-dot(p,p) / (size * size));
  }
  void main() {
    float r = length(disc);
    float pixel = max(.001, fwidth(r));
    vec3 rock = texture2D(relief, disc * .5 + .5).rgb;
    if (r > 1. + pixel) discard;
    float z = sqrt(max(0., 1. - dot(disc, disc)));
    vec3 normal = normalize(vec3(disc + (rock.gb - .502) * .84 * z, z));
    vec3 sunlight = normalize(vec3(-.93, -.24, -.31));
    float day = max(0., dot(normal, sunlight));
    // Dust scatters light back toward the observer. A blue Earth lights
    // the night side enough to read its craters around the radio beacon.
    float scatter = day / (.32 + day + .52 * z);
    float bounce = .014 + .075 * max(0., dot(normal, vec3(.5, -.55, .66)));
    vec3 light = vec3(1.72, 1.55, 1.31) * scatter + vec3(.46,.64,1.) * bounce;
    vec3 color = light * rock.r * rock.r;
    vec2 site = disc - vec2(.29, -.32);
    float foot = max(.011, pixel * .75);
    float pad = lamp(site, foot) * beacon + .47 * lamp(site + vec2(.052, .017), foot);
    color += vec3(1.8, .72, .21) * pad + vec3(.06,.38,.57) * lamp(site - vec2(.059, .022), foot);
    gl_FragColor = vec4(color, 1. - smoothstep(1. - pixel, 1. + pixel, r));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Hp(i){let e=i.getObjectByName("Orbital sunrise")?.material;if(e?.isShaderMaterial){let a=e.fragmentShader,l=a.replace(/(vec3 crescent\(vec3 sky,[^()]*\)\s*\{)[^{}]*\}/,"$1 return sky; }");l!==a&&(e.fragmentShader=l,e.needsUpdate=!0)}let t=new je;t.name="Lunar crossing \u2022 near side";let n=new V(Math.sin(zp),Math.tan(J2),-Math.cos(zp)).normalize(),s={value:1},r=new bt({vertexShader:Q2,fragmentShader:e_,transparent:!0,depthWrite:!1,uniforms:{direction:{value:n},angularSize:{value:$2},relief:{value:j2()},beacon:s}}),o=new Ee(new ht(2,2),r);return o.name="Moon \u2022 Vesper landing lights",o.frustumCulled=!1,o.renderOrder=-1e3,t.add(o),i.add(t),{update(a,l){s.value=l||!Number.isFinite(a)?1:.84+.16*Math.cos(1.6*a)}}}var uo=[{source:"Docking log",title:"Welcome back, engineer.",body:"The clamps close around your ship. Through the glass, the Observatory\u2019s twin wings are perfectly still. The next shift is already calling."},{source:"Control",title:"One dispatch left.",body:"Control cancelled report A, but A still holds the last slot. The crew need report B to check their life support. Find out why the slot never cleared."},{source:"Lunar data centre",title:"\u201CPlease save C.\u201D",body:"Vesper, the caretaker on the Moon, wants to send a family recording. You recognise your mother\u2019s footsteps. Nobody authorised the transmission.",order:"Meet Vega at the main console."}],Hn=2*Math.PI;function t_(i,e,t,n){i.save(),i.scale(e,e);let s="#edbf77",r="#fff2d2",o="#9be8e8";function a(h,f,d,g,x=1){i.strokeStyle=g,i.lineWidth=x/e,i.beginPath(),i.arc(0,0,h,f,d),i.stroke()}function l(h,f,d,g,x,m=1){i.strokeStyle=x,i.lineWidth=m/e,i.beginPath(),i.moveTo(h,f),i.lineTo(d,g),i.stroke()}a(.99,0,Hn,"#8f876d75"),a(.88,0,Hn,"#d5b67f75");for(let h=0;h<120;h++){let f=h*Hn/120,d=Math.cos(f),g=Math.sin(f),x=h%10===0?.89:h%5===0?.93:.96;l(x*d,x*g,.98*d,.98*g,h%5?"#c5ac735c":s)}let c=-Hn/4;for(let h=0;h<uo.length;h++){let f=c+h*Hn/uo.length;a(1.026,f+.05,f+Hn/uo.length-.05,h===t?r:"#b79e7055",2)}if(t===0){for(let h of[-1,1])for(let f=0;f<7;f++){let d=h*(.75-.063*f),g=-.37+f*.138,x=-.105+f*.048;l(h*.13,x,d,g,f===0?r:s,1.6),l(d,g,d*.78,g+.071,s),l(d*.78,g+.071,h*.13,x,"#d6ac68a3")}l(0,-.65,0,.67,"#b29a6b88"),a(.155,0,Hn,s,1.5),a(.094,0,Hn,o,2),a(.044,0,Hn,r,2)}else if(t===1){for(let h of[-1,1]){let f=h===1?o:s,d=h===1?-.24:-.082;l(-.65,h*.34,-.37,h*.34,f,2),l(-.37,h*.34,d,h*-d,f,2),a(.24,h*.78-.22,h*.78+.22,f,2)}a(.12,0,Hn,s,2);for(let h=0;h<5;h++){let f=.23+h*.108;l(f,0,f+.051,0,"#9be8e899")}l(.16,-.19,.16,.19,r,2),l(-.04,0,.04,0,s,3)}else{let h=new Path2D;h.arc(0,-.17,.44,0,Hn),h.moveTo(.585,-.24),h.arc(.145,-.24,.44,0,Hn),i.save(),i.beginPath(),i.arc(0,-.17,.44,0,Hn),i.clip(),i.fillStyle="#eee0bc",i.fill(h,"evenodd"),i.restore();for(let f=-48;f<=48;f++){let d=f*.014,x=.009+Math.exp(-Math.abs((Math.abs(f)-5)%16-2)*.39)*(.095+.065*Math.sin(f*73));l(d,.42-x,d,.42+x,o)}}let u=c+.17+n*.042+t*Hn/3;a(.824,u,u+.16,o,2),i.restore()}function Vp(i,e,t){let n=new AbortController,{signal:s}=n,r=0,o=0,a=0,l=0;i.replaceChildren(),i.hidden=!1,i.setAttribute("aria-label","Arrival briefing");function c(B,D,O,Y=""){let H=document.createElement(D);return H.className=O,H.textContent=Y,B.append(H),H}let u=c(i,"canvas","brief-sky");u.setAttribute("aria-hidden","true");let h=u.getContext("2d"),f=c(i,"div","brief-stage"),d=c(f,"div","brief-sight");d.hidden=!h;let g=c(f,"div","brief-script");g.setAttribute("aria-live","polite"),g.setAttribute("aria-atomic","true"),g.setAttribute("role","region"),g.setAttribute("aria-label","Dispatch story"),g.id="brief-story";let x=c(g,"div","brief-source"),m=c(g,"h2","brief-heading"),p=c(g,"p","brief-story"),v=c(g,"p","brief-order"),M=c(i,"nav","brief-controls");M.setAttribute("aria-label","Briefing controls");let y=c(M,"button","brief-back","Back"),_=c(M,"button","brief-next","Next");_.setAttribute("aria-describedby",g.id);let w=c(M,"button","brief-enter","Enter station");w.id="brief-finish";for(let B of[y,_,w])B.type="button";let R=Array.from({length:840},(B,D)=>({x:D*.61803399%1,y:D*.41421356%1,depth:.2+.8*(D*.292893%1)})),C,A,S,b,E,T;function P(){if(!h||!C||!A)return;h.setTransform(S,0,0,S,0,0),h.clearRect(0,0,C,A);let B=Math.min(R.length,Math.ceil(C*A/1330));for(let D=0;D<B;D++){let O=R[D],Y=(O.x*C+l*O.depth*2.2)%C,H=(O.y*A+l*O.depth*.43)%A,W=.38+1.22*O.depth;h.globalAlpha=.12+.64*O.depth**3,h.fillStyle=D%7?"#c7e0f2":"#ffdb99",h.fillRect(Y,H,W,W)}h.globalAlpha=1,b>0&&(h.save(),h.translate(E,T),t_(h,b,r,l),h.restore())}function F(){g.tabIndex=g.scrollHeight>g.clientHeight?0:-1;let B=i.getBoundingClientRect(),D=d.getBoundingClientRect();C=B.width,A=B.height,S=Math.min(window.devicePixelRatio||1,2,Math.sqrt(22e5/Math.max(1,C*A))),u.width=Math.round(C*S),u.height=Math.round(A*S),b=Math.min(D.width,D.height)*.47,E=D.left-B.left+D.width/2,T=D.top-B.top+D.height/2,P()}function L(B){s.aborted||(B-a>=1e3/30&&(l+=Math.min(.08,(B-a)/1e3),a=B,P()),o=requestAnimationFrame(L))}function I(B){if(B<0||B>=uo.length)return;r=B;let D=uo[r];x.textContent="0"+(r+1)+" / 03   \xB7   "+D.source,m.textContent=D.title,p.textContent=D.body,v.textContent=D.order||"",v.hidden=!D.order;let O=document.activeElement;y.disabled=r===0,_.hidden=r===uo.length-1,g.scrollTop=0,O===_&&_.hidden&&w.focus(),O===y&&y.disabled&&_.focus(),F()}function N(){s.aborted||(n.abort(),cancelAnimationFrame(o),i.hidden=!0,i.replaceChildren())}return w.addEventListener("click",()=>{N(),t()},{signal:s,once:!0}),y.addEventListener("click",()=>I(r-1),{signal:s}),_.addEventListener("click",()=>I(r+1),{signal:s}),i.addEventListener("keydown",B=>{B.altKey||B.ctrlKey||B.metaKey||B.isComposing||(B.repeat&&["Enter"," ","ArrowRight","ArrowLeft"].includes(B.key)?B.preventDefault():(B.key==="ArrowRight"||B.key==="ArrowLeft")&&(B.preventDefault(),I(r+(B.key==="ArrowRight"?1:-1))))},{signal:s}),window.addEventListener("resize",F,{signal:s}),I(0),_.focus({preventScroll:!0}),h&&!e&&(o=requestAnimationFrame(L)),N}function Et(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new $e,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Gp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Gp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Gp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var as=2*Math.PI,{sin:fn,cos:li}=Math,{smoothstep:hi,lerp:Ea}=He,Yu=4801097,Yp=3486266,Zp=13285022,Wp=1124689,Zu=15180625,n_=15913885;function Xp(i){let t=new Uint8Array(65536),n=1949;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c;if(i)c=.55+.21*li(as*(l+a)/8)+.17*fn(as*(l-a)/4);else{let f=l/8,d=a/8,g=9,x=9;for(let m=Math.floor(f)-1;m<=Math.floor(f)+1;m++)for(let p=Math.floor(d)-1;p<=Math.floor(d)+1;p++){let[v,M]=r[(m&15)+(p&15)*16],y=(f-m-v)**2+(d-p-M)**2;y<g?(x=g,g=y):y<x&&(x=y)}c=.15+.65*hi(x-g,0,.26)}let u=150+Math.floor(76*c+28*s()),h=(a*128+l)*4;t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}let o=new Tt(t,128,128);return o.wrapS=o.wrapT=mt,o.generateMipmaps=!0,o.minFilter=gt,o.magFilter=dt,o.needsUpdate=!0,new Ue({vertexColors:!0,map:o,bumpMap:o,bumpScale:i?44e-5:72e-5,roughness:i?.79:.58,metalness:.04})}function xr(i,e,t){let n=[],s=[],r=[],o=[],a=new Ie,l=u=>n[3*u]!==n[3*u+3]||n[3*u+1]!==n[3*u+4]||n[3*u+2]!==n[3*u+5];for(let u=0;u<=e;u++)for(let h=0;h<=i;h++){let[f,d,g,x,m]=t(h/i,u/e,u);if(n.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),h&&u){let p=u*(i+1)+h,v=p-i-2;l(v)&&o.push(v,v+1,p),l(p-1)&&o.push(v,p,p-1)}}let c=new $e;return c.setIndex(o),c.setAttribute("position",new Ae(n,3)),c.setAttribute("color",new Ae(s,3)),c.setAttribute("uv",new Ae(r,2)),c.computeVertexNormals(),c}function Ku(i,e,t,n=32){let s=Array.from({length:n+1},(c,u)=>i(u/n)),r=new zn(s),o=new $n(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),l=new Ie(t);for(let c=0;c<a.length;c+=3)l.toArray(a,c);return o.setAttribute("color",new tt(a,3)),o}function qp(i,e,t=0){let n=hi(e,1,66),s=hi(e,73,104),r=fn(i)*(35+12*n-6*s+t),o=li(i),l=Math.max(0,o)*hi(e,38,86)*(1.2*li((r+10)*.28)-r*.055),c=o*(26-4*n-8*s+t)+l;return new V(r,c,-e)}function i_(i,e){i.push(xr(48,29,(r,o,a)=>{if(a===29)return[new V(0,0,-97),Yu,.53,r*8,3.6];let c=-9+a/28*111,u=as*(r-.5),h=qp(u,c);return h.z+=hi(c,78,102)*(4+10*(h.x/44)**2+h.x*.08),[h,Yu,.96-.37*hi(c,79,102),r*8,c/30]}));function t(r,o){let a=Ea(-1.19+.27*o,1.08-.14*o,r),l=Ea(-1,75+12*fn(Math.PI*r),o),c=fn(r*Math.PI)*fn(o*Math.PI);return qp(a,l,1.25+2.35*c)}function n(r,o){let a=.23+.1*(1-hi(o,.1,.85));return t(Ea(a,.99,r),Ea(.17+.18*(1-r)**3,1,o))}i.push(xr(28,20,(r,o)=>[t(r,o),Zp,.84+.16*o,r*3,o*3])),i.push(xr(22,18,(r,o)=>{let a=n(r,o);return a.y+=1.1+fn(r*Math.PI)*fn(o*Math.PI),[a,Yp,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>n(0,r),r=>n(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(Ku(r,1.35,Zu));for(let r=0;r<18;r++)e.push(Ku(o=>t(.047,(r+.64*o)/18),.46,n_,3))}function s_(i,e,t){function n(o,a,l){o.push(xr(40,l.length-1,(c,u,h)=>{let[f,d,g=1]=l[h],x=as*(c-.5);return[new V(d*fn(x),.83*d*li(x),f),a,g,10*c,f/26]}))}n(i,Zp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,Wp,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,Zu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=xr(16,1,(o,a)=>{let l=Math.round(16*o),c=a*(l%2?4.8:13.1),u=c*li(o*as),h=37+c*fn(o*as),f=47+(h-21)*3/31,d=Math.sqrt(f*f-u*u)*.83+(a?1:5);return[new V(u,d,h),l%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let l=li(a*.185+1.5*fn(o*2+a*.018)),c=45+(a-52)*.14+2*fn(3*o+a*.06)+4.5*l;return new V(c*fn(o),c*.83*li(o),a)}e.push(xr(40,56,(o,a)=>{let l=270-222*a,c=as*(o-.5);return[r(c,l),Wp,.8+.18*fn(l*.185+c),o*12,l/28]})),t.push(Ku(o=>r(-.36,56+210*o),1.32,Zu,72))}function r_(i,e){let t=i===4,[n,s,r,o,a,l]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],c=new V(n,s,r),u=40,h=i===0?e:0,f=t?.72:1+.077*i+(i?.13*e:0);return xr(16,u,(d,g,x)=>{let m=as*(d-.5),p=hi(g,.34,.56),v=hi(g,.65,.81),M=(.34+.84*p+.51*v)*f,y=Ea(M,-.055+.09*p+.19*v,h),_=t?l+(.67-e*.29)*p:l,w=li(y),R=fn(y),C=li(_),A=fn(_);if(d===0&&x){let O=a/u;c.x+=A*w*O,c.y-=R*O,c.z-=C*w*O}let S=O=>Math.exp(-((g-O)**2)*2200),b=S(.45)+S(.725),E=.05*li(44*Math.PI*g+1.4*fn(m))*(S(.4)+S(.5)+S(.675)),T=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),P=t?.68*(1-hi(g,0,.6)):.21*(1-hi(g,0,.25)),F=Math.sqrt(1-Math.min(0,g/.16-1)**2),L=o*F*T*(1+P-.12*g-.08*b+E),I=fn(m)*L,N=li(m)*L*1.12,B=new V(c.x+I*C+N*A*R,c.y+N*w,c.z+I*A-N*C*R),D=(.76+.24*li(m))*(1-.45*b+E);return[B,g>.725?Yp:Yu,D,d*3,g*a/26]})}function o_(){let i=new je;i.scale.setScalar(.001);let e=[],t=[],n=[];i_(e,n),s_(e,t,n);let s=Xp(!1),r=new Ue({vertexColors:!0,roughness:.31,metalness:.62});i.add(new Ee(Et(e),s),new Ee(Et(t),Xp(!0)),new Ee(Et(n),r));let o=u=>Et(Array.from({length:5},(h,f)=>r_(f,u))),a=o(0),l=[o(1/3),o(2/3),o(1)];for(let u of["position","normal"])a.morphAttributes[u]=l.map(h=>h.attributes[u]);let c=new Ee(a,s);return i.add(c),{wrist:i,weights:c.morphTargetInfluences}}function Xl(i){let{wrist:e,weights:t}=o_(),n=e.clone();n.scale.x*=-1;let s=new je;s.name="Pilot gloves",s.visible=!1,s.add(n,e),i.add(s);let r=0,o=0,a=0,l=0;function c(h,f,d,g){let x=o*(1-g),m=x*(.5+.5*d),p=g*(1-g);h.position.set(f*(.295-.036*m-.095*g),-.435+.121*x+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),h.rotation.set(.1+.075*m+.05*g,f*(.19+.08*m+.28*g),f*(.52-.32*g+.07*x*d),"YXZ")}function u(){r=l=a=o=0,t.fill(0),s.visible=!1}return{reset:u,use(){l=.25},update(h,f,d,g){if(!g){u();return}let x=He.clamp(f,0,.1),m=He.clamp(d/1.8,0,1);if(r=(r+x*(4+2.8*m))%as,o=He.damp(o,m,10,x),a=He.damp(a,l>0?1:0,l>0?18:10,x),l=Math.max(0,l-x),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);c(n,-1,-p,0),c(e,1,p,a);let v=hi(a,.05,.93)*t.length;for(let M=0;M<t.length;M++)t[M]=Math.max(0,1-Math.abs(v-M-1))}}}var wa=new V;function ui(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;wa.copy(e),wa[n]=0,wa.normalize();let c=.5*o/(o+a),u=1-wa.angleTo(i)/l;return Math.sign(wa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var In=class i extends Ke{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,u=new V(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new V,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=ui(x,c,"z","y",r,n),d[v+1]=1-ui(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-ui(x,c,"z","y",r,n),d[v+1]=1-ui(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-ui(x,c,"x","z",r,e),d[v+1]=ui(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-ui(x,c,"x","z",r,e),d[v+1]=1-ui(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-ui(x,c,"x","y",r,e),d[v+1]=1-ui(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=ui(x,c,"x","y",r,e),d[v+1]=1-ui(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ai=Math.PI,Ls=14732979,Pn=927565,di=2571347,vr=463647,pn=13797951;function a_(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*Ai*o),l=Math.abs(Math.abs(2*r-1)-a),c=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),h=4*(s+n*128),f=c<.042?1:.65*(1-He.smoothstep(l,.006,.025));e[h]=12+147*f+u,e[h+1]=37+68*f+u,e[h+2]=78-24*f+u,e[h+3]=255}let t=new Tt(e,128,128);return t.colorSpace=_t,t.magFilter=dt,t.minFilter=gt,t.generateMipmaps=!0,t.wrapT=t.wrapS=mt,t.needsUpdate=!0,t}function Ln(i,e,t,n,s){let r=new je;return r.name=e,r.position.set(t,n,s),i.add(r),r}function ql(i){let e=Ln(i,"Vega",0,0,0),t=new Ue({vertexColors:!0,metalness:.41,roughness:.29}),n=new Ue({map:a_(),metalness:.29,roughness:.26}),s=new Ue({color:15901518,metalness:.73,roughness:.23}),r=new Ue({color:200736,metalness:.48,roughness:.16}),o=new Ue({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new st({vertexColors:!0}),l=new Ue({color:10176790,emissive:16749086}),c=new Ue({color:15246165,emissive:16747284}),u=new Map;function h(H,W,Z,X,J,q,Q=0,ie=0,pe=0){if(W.index){let te=W.toNonIndexed();W.dispose(),W=te}let be=Z.isMaterial?Z:t;if(be.map||W.deleteAttribute("uv"),W.rotateX(Q).rotateY(ie).rotateZ(pe).translate(X,J,q),be===t){let te=new Ie(Z),se=new Float32Array(W.attributes.position.count*3);for(let ae=0;ae<se.length;ae+=3)te.toArray(se,ae);W.setAttribute("color",new tt(se,3))}u.has(H)||u.set(H,new Map);let G=u.get(H);G.has(be)||G.set(be,[]),G.get(be).push(W)}function f(H,W,Z,X,J,q,Q,ie,pe,...be){let G=new In(q,Q,ie,pe>.075?5:pe>.04?3:pe>.01?2:1,pe);if(W===n){let te=G.attributes.uv;for(let se=0;se<te.count;se++)te.setXY(se,te.getX(se)*3,te.getY(se)*2)}h(H,G,W,Z,X,J,...be)}function d(H,W,Z,X,J,q,Q,ie,pe="y"){let be=q<.012?8:q<.07?16:32;h(H,new lt(q,Q,ie,be),W,Z,X,J,pe==="z"?Ai/2:0,0,pe==="x"?-Ai/2:0)}function g(H,W,Z,X,J,q,Q,ie="x"){h(H,new Dt(q,Q,6,q>.06?36:24),W,Z,X,J,0,ie==="x"?Ai/2:0)}function x(H,W,Z,X,J,q,Q){let ie=[],pe=[],be=[],se=Ai*q/2,ae=X-2*q,le=J-2*q,xe=4*se+2*(ae+le),me=[0,se+ae,2*se+ae+le,3*se+2*ae+le,xe];for(let[Ve,[Ge,z]]of Q.entries())for(let U=0;U<37;U++){let j=Math.floor(U/9),ne=U%9/8,ue=(j+ne)*Ai/2,ce=(j===1||j===2?-1:1)*(X/2-q),Fe=(j%4<2?1:-1)*(J/2-q);if(ie.push(ce+(q+z)*Math.cos(ue),Fe+(q+z)*Math.sin(ue),Ge),pe.push(14*(me[j]+se*ne)/xe,Ve/(Q.length-1)),U&&Ve){let ve=Ve*37+U;be.push(ve-37-1,ve-37,ve,ve-37-1,ve,ve-1)}}let de=new $e;de.setIndex(be),de.setAttribute("position",new Ae(ie,3)),de.setAttribute("uv",new Ae(pe,2)),de.computeVertexNormals(),h(H,de,W,0,Z,0)}function m(H,W,Z,X,J){let q=new Lt;for(let Q=0;Q<16;Q++){let ie=Q*Ai/8,pe=Q%2?X*.58:X;q[Q?"lineTo":"moveTo"](Math.sin(ie)*pe,Math.cos(ie)*pe)}q.closePath(),h(H,new sr(q),J,0,W,Z)}let p=Ln(e,"Pelvis",0,.59,0),v=Ln(p,"Breathing chassis",0,.085,0);f(p,Pn,0,.012,0,.325,.138,.214,.06),f(p,di,0,.023,0,.332,.032,.22,.015),f(p,pn,0,.024,.111,.072,.03,.009,.004),d(p,vr,0,.095,0,.111,.121,.08),d(p,pn,0,.097,0,.118,.118,.014),f(v,Ls,0,.167,0,.39,.274,.278,.094),f(v,n,0,.175,.094,.283,.235,.114,.055),x(v,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(v,di,0,.167,-.112,.253,.213,.103,.046);for(let H=0;H<4;H++)f(v,vr,0,.118+H*.031,-.164,.146,.013,.01,.004);d(v,vr,0,.198,.15,.061,.061,.012,"z"),g(v,s,0,.198,.156,.056,.0045,"z"),m(v,.198,.157,.051,s),m(v,.198,.158,.031,Pn),m(v,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((H,W)=>{for(let[Z,X,J,q]of H){let Q=(J-Z)*.022,ie=(q-X)*.028;h(v,new Ke(Math.hypot(Q,ie)+.003,.0045,.003),Ls,(W-1.5)*.035+(Z+J-1)*.011,.098+(X+q)*.014,.152,0,0,Math.atan2(ie,Q))}}),d(v,di,0,.313,0,.093,.111,.071),d(v,pn,0,.307,0,.105,.105,.015);let y=Ln(v,"Gimbal",0,.342,0);f(y,Ls,0,.151,-.01,.521,.352,.398,.128),x(y,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let H of[-.077,.027])x(y,s,.151,.521,.352,.128,[[H-.005,-.001],[H-.003,.006],[H+.003,.006],[H+.005,-.001]]);x(y,Pn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(y,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(y,r,0,.151,.157,.473,.262,.116,.057),f(y,Pn,0,.15,-.195,.225,.095,.04,.019),f(y,o,0,.151,-.216,.114,.009,.006,.003);let _=Ln(y,"Eyes",0,.166,.215),w=Ln(y,"Transmitter",0,.075,.215),R=[];for(let H=0;H<=3;H++){let W=Ln(w,"Voice lamps",0,.0012*H*H,0);for(let Z of H?[-1,1]:[1])f(W,c,Z*.012*H,0,0,.008,.007,.005,.0025);R.push(W)}let C=Ln(y,"Aerial",.265,.171,-.068);d(C,di,0,.073,0,.006,.012,.151),d(C,pn,0,.09,0,.012,.013,.024),d(C,pn,0,.144,0,.015,.008,.019),h(C,new Bt(.015,14,10),c,0,.159,0);let A=[],S=.277;for(let H of[-1,1]){let W=Ln(_,"Optic",H*.091,0,0),Z=new ia(.025,.041,6,20,6),X=Z.attributes.position,J=new tt(new Float32Array(X.count*3),3);for(let te=0;te<X.count;te++){let ae=Math.max(0,X.getZ(te)/.025)**2*(1+6*X.getY(te));J.setXYZ(te,.012+.66*ae**3,.29+2.2*ae,.56+2.9*ae)}Z.setAttribute("color",J),Z.scale(1,1,.33),h(W,Z,a,0,0,0),d(y,di,H*.25,.146,-.025,.105,.105,.052,"x"),d(y,Pn,H*.28,.146,-.025,.096,.096,.014,"x"),g(y,s,H*.281,.146,-.025,.096,.0075),g(y,s,H*.288,.146,-.025,.071,.003),d(y,vr,H*.29,.146,-.025,.065,.065,.012,"x"),g(y,s,H*.294,.146,-.025,.055,.005),d(y,s,H*.297,.146,-.025,.031,.031,.01,"x"),d(y,l,H*.302,.146,-.025,.021,.021,.004,"x");for(let te=0;te<8;te++){let se=te*Ai/4;d(y,s,H*.288,.146+.081*Math.sin(se),-.025+.081*Math.cos(se),.0045,.0045,.005,"x")}for(let te=-1;te<=1;te++)f(y,di,H*.147+te*.018,.124,-.207,.009,.04,.009,.004,0,0,H*.26);let q=Ln(v,"Shoulder",H*.229,.222,0),Q=Ln(q,"Elbow",0,-.221,0);d(q,di,0,0,0,.068,.068,.133,"x"),f(q,Pn,H*.02,.003,0,.124,.148,.167,.057),d(q,pn,H*.081,.006,0,.042,.042,.012,"x"),d(q,Pn,H*.088,.006,0,.032,.032,.009,"x"),d(q,pn,H*.093,.006,0,.015,.015,.005,"x"),f(q,pn,H*.022,0,.083,.045,.009,.004,.002),d(q,Pn,0,-.128,0,.054,.039,.148),d(q,pn,0,-.172,0,.05,.049,.014),d(Q,di,0,0,0,.049,.049,.105,"x"),d(Q,vr,H*.053,0,0,.032,.032,.009,"x"),f(Q,Ls,0,-.11,0,.114,.151,.126,.042),f(Q,Pn,H*.056,-.11,0,.008,.083,.038,.004),f(Q,pn,H*.061,-.11,0,.004,.059,.008,.002),d(Q,Pn,0,-.18,0,.055,.05,.034),d(Q,pn,0,-.196,0,.05,.05,.009);let ie=Ln(Q,"Gripper",0,-.202,0);f(ie,di,0,-.038,0,.071,.075,.097,.026),f(ie,Pn,H*.027,-.038,0,.036,.065,.093,.017);for(let te=-1;te<=1;te++)f(ie,Ls,-H*.008,-.084,te*.031,.046,.058,.026,.012,0,0,-H*.28);f(ie,Ls,-H*.035,-.047,.045,.031,.061,.032,.014,-.43);let pe=Ln(p,"Hip",H*.099,0,0),be=Ln(pe,"Knee",0,-S,0),G=Ln(be,"Ankle",0,-S,0);d(pe,di,0,-.139,0,.059,.055,.272),f(pe,Ls,0,-.143,0,.141,.171,.154,.052),d(pe,pn,0,-.215,0,.066,.066,.014),d(be,vr,0,0,0,.066,.066,.135,"x"),d(be,pn,H*.069,0,0,.045,.045,.008,"x"),d(be,di,H*.074,0,0,.035,.035,.01,"x"),f(be,Pn,0,-.022,.047,.119,.107,.07,.034),d(be,di,0,-.166,0,.059,.049,.219),f(be,Ls,0,-.144,0,.143,.176,.148,.042),f(be,Pn,0,-.147,.072,.048,.118,.013,.006),f(be,pn,0,-.147,.08,.007,.098,.004,.002),d(be,pn,0,-.226,0,.066,.065,.016),f(G,vr,0,-.071,.036,.17,.038,.264,.018),f(G,Pn,0,-.039,.036,.17,.055,.26,.026),f(G,Pn,0,-.012,.029,.164,.093,.236,.045),f(G,pn,0,-.044,.037,.172,.009,.209,.004),f(G,pn,0,-.033,.163,.072,.011,.008,.004),A.push({s:H,eye:W,arm:q,elbow:Q,hand:ie,thigh:pe,knee:be,foot:G})}for(let[H,W]of u)for(let[Z,X]of W){let J=Et(X);H.add(new Ee(J,Z));for(let q of X)q.dispose()}u.clear();let b=new Ee(new ht(1,1),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));b.rotation.x=-Ai/2,b.position.y=.003,b.scale.set(1.07,.82,1),e.add(b);for(let H of A)H.contact=b.clone(),H.contact.position.x=H.s*.099,e.add(H.contact);y.rotation.order="YXZ",y.rotation.x=-.225;let E=new V,T=new Yt,P=0,F=0;function L(H,W,Z){let X=(W-H)*(1-Math.exp(-14*Z));return H+He.clamp(X,-5.5*Z,5.5*Z)}let I=0,N=0,B=.5,D=0,O=0;function Y(H,W,Z,X,J,q){let Q=He.clamp(Z,0,4.6),ie=He.clamp(W,0,.1),pe=.87+.43*Q,be=Math.min(.5,.416*pe/Math.max(Q,.001));B=He.damp(B,be,19,ie),I=(I+ie*pe*Math.min(1,Q*6))%1,N=He.damp(N,Q*be/pe,19,ie),D=He.damp(D,X?1:0,10,ie);let G=D*(.53+.29*Math.sin(24*H)+.18*Math.sin(33*H));O=He.damp(O,G,6,ie);let te=N/.416,se=2*Ai*(I+(.5-B)/2),ae=Math.cos(se),le=Math.sin(se),xe=Math.sin(2.38*H);p.position.y=.59+.004*xe+te*(.005-.013*Math.cos(se*2)-.092*(.5-B)),v.position.x=.014*le*te;let me=e.userData.pilot,de=q??me,Ve=(de?.looking??me?.looking??!!q)===!0&&Number.isFinite(de?.x)&&Number.isFinite(de.y)&&Number.isFinite(de.z),Ge=0;Ve&&(p.worldToLocal(E.copy(de)).sub(v.position),Ge=Math.atan2(E.x,E.z)),F=He.damp(F,Ve?1:0,14,ie),P=He.damp(P,He.clamp(.28*Ge,-.45,.45),8,ie),v.rotation.y=P+.103*ae*te,v.rotation.x=.09*te;let z=-.75*v.rotation.y+(.058+.047*D)*Math.sin(1.85*H),U=-.225-v.rotation.x+.11*te+.024*xe+D*(.049*Math.sin(H*8)+.031*Math.sin(H*4.3));if(Ve){E.applyQuaternion(T.copy(v.quaternion).invert()).sub(y.position);let ne=Math.atan2(E.y,Math.hypot(E.x,E.z)),ue=Math.asin(_.position.y/Math.max(.4,E.length()));z=He.clamp(Math.atan2(E.x,E.z),-1.35,1.35),U=He.clamp(ue-ne,-.8,.45)}y.rotation.y=L(y.rotation.y,z,ie),y.rotation.x=L(y.rotation.x,U,ie),y.rotation.z=.025*Math.cos(H*1.7)+.078*D*Math.sin(H*3),C.rotation.x=-.54-.43*te+.53*O+.047*xe+.09*le*te,C.rotation.z=-.082+.048*D*Math.sin(H*8);let j=Math.min(Math.abs(H%4.91-3.71),Math.abs(H%10.1-2.33));_.scale.y=.086+.914*He.smoothstep(j,.017,.108),_.position.x=.009*Math.tanh(3*Math.sin(H*1.61))*(1-.68*D)*(1-F),_.position.y=.166+.007*O+.003*xe,l.emissiveIntensity=.94+1.4*O,c.emissiveIntensity=1.2+2.3*G;for(let ne=0;ne<R.length;ne++)R[ne].scale.y=1+(4-ne)*G*(.73+.26*Math.sin(H*23-ne*1.3));for(let{s:ne,eye:ue,arm:ce,elbow:Fe,hand:ve,thigh:Ne,knee:Be,foot:ye,contact:Ce}of A){let qe=D*Math.sin(H*3.1+ne*.75);ue.position.y=.004*qe,ue.rotation.z=-ne*(.056+.13*O)+.072*qe,ue.scale.y=1-.1*te+.12*O+.096*qe;let Oe=(I+(ne<0?.5:0))%1,Se=Math.max(0,(Oe-B)/(1-B)),et=N*(.5-Oe/B+Se*Se*(3-2*Se)/B),K=Math.sin(Ai*Se)**2,_e=p.position.y-.09-.109*te*K,we=Math.acos(Math.min(1,Math.hypot(_e,et)/(2*S)));Ne.rotation.x=-Math.atan2(et,_e)-we,Be.rotation.x=2*we,ye.rotation.x=-Ne.rotation.x-Be.rotation.x+.21*K*te*(1-2*Se);let Le=1-.65*K*te;Ce.scale.set(.34*Le,.49*Le,1),Ce.position.z=et+.036;let ge=D*(1-te)*(ne>0?1:.38);ce.rotation.z=ne*(.099+.039*te+.062*ge),ce.rotation.x=.112+.49*ne*ae*te-.23*ge+.017*xe,Fe.rotation.x=-.29-.32*te-ge*(.77+.175*Math.cos(H*5)),ve.rotation.z=-ne*(.092+.131*ge),ve.rotation.y=ne*ge*(.52+.17*Math.sin(H*4)),ve.rotation.x=ge*(.2*Math.sin(H*6)-.18*O)}}return Y(0,0,0,!1),{root:e,animate:Y}}var fo=(i,e,t)=>Math.max(e,Math.min(t,i)),c_=i=>Number.isFinite(i?.x)&&Number.isFinite(i?.z),Sa=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Ju=(i,e,t)=>Object.freeze({name:i,x:e,z:t+2.45,fx:e,fz:t+1.15,yaw:0,pitch:-.18}),cs=Object.freeze({relay:Ju("Uplink relay",-8,2),witness:Ju("Witness recorders",8,2),core:Ju("Vesper core",0,-9)}),Yl=Object.entries(cs).map(([i,{fx:e,fz:t}])=>({id:i,x:e,l:e-1.65,r:e+1.65,n:t-2*1.15,f:t}));function yr(i){if(!c_(i)||i.x<-13.68||i.x>13.68||i.z<-12.68||i.z>15.68)return!1;for(let e of Yl){let t=i.x-fo(i.x,e.l,e.r),n=i.z-fo(i.z,e.n,e.f);if(t*t+n*n<.32*.32-1e-10)return!1}return!0}function Jp(i,e,t,n){let s=e*e+t*t;if(!s)return 1/0;let r=1/0;function o(a,l,c){a>=-1e-10&&a<r&&(r=Math.max(0,a),n&&(n.x=l,n.z=c))}e&&o(((e>0?13.68:-13.68)-i.x)/e,-Math.sign(e),0),t&&o(((t>0?15.68:-12.68)-i.z)/t,0,-Math.sign(t));for(let a of Yl)if(!(Math.max(i.x,i.x+e)<a.l-.32||Math.min(i.x,i.x+e)>a.r+.32||Math.max(i.z,i.z+t)<a.n-.32||Math.min(i.z,i.z+t)>a.f+.32)){if(e){let l=((e>0?a.l-.32:a.r+.32)-i.x)/e,c=i.z+t*l;c>=a.n&&c<=a.f&&o(l,-Math.sign(e),0)}if(t){let l=((t>0?a.n-.32:a.f+.32)-i.z)/t,c=i.x+e*l;c>=a.l&&c<=a.r&&o(l,0,-Math.sign(t))}for(let l of[a.l,a.r])for(let c of[a.n,a.f]){let u=i.x-l,h=i.z-c,f=e*u+t*h,d=u*u+h*h-.32*.32,g=f*f-s*d;if(f>=0||g<=1e-11*s)continue;let x=d/(-f+Math.sqrt(g));o(x,(u+x*e)/.32,(h+x*t)/.32)}}return r}function $u(i,e){return yr(i)&&yr(e)&&Jp(i,e.x-i.x,e.z-i.z)>=1-1e-10}function $p(i,e,t){if(!yr(i)||!Number.isFinite(e)||!Number.isFinite(t))return;let n={x:0,z:0};for(let s=0;s<4;s++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;r>64&&(e*=64/r,t*=64/r);let o=Jp(i,e,t,n),a=o>=1?1:Math.max(0,o-1e-6/Math.min(64,r));if(i.x=fo(i.x+e*a,-13.68,13.68),i.z=fo(i.z+t*a,-12.68,15.68),a===1)break;let l=e*n.x+t*n.z;e=(e-n.x*l)*(1-a),t=(t-n.z*l)*(1-a)}}function jp(i,e){if(!yr(i)||!Number.isFinite(e))return null;for(let t of Yl){let n=fo(i.x,t.x-1.1,t.x+1.1)-i.x,s=t.f-i.z,r=Math.hypot(n,s);if(s<0&&r<=2.2&&-Math.sin(e)*n-Math.cos(e)*s>=.4*r)return t.id}return null}var Qp=[];for(let i of Yl)for(let e of[i.l-.4,i.r+.4])for(let t of[i.n-.4,i.f+.4])Qp.push({x:e,z:t});function l_(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=fo(((t.x-i.x)*n+(t.z-i.z)*s)/(n*n+s*s||1),0,1);return Math.hypot(i.x+r*n-t.x,i.z+r*s-t.z)<.62}function h_(i,e,t){let n=Sa(i,t)<.62,s=(c,u)=>$u(c,u)&&(n||!l_(c,u,t));if(s(i,e))return e;let r=[i,e,...Qp];for(let c=0;c<8;c++){let u=Math.PI*c/4,h={x:t.x+.78*Math.cos(u),z:t.z+.78*Math.sin(u)};yr(h)&&r.push(h)}let o=r.map(()=>1/0),a=[],l=[];o[0]=0;for(let c=0;c<r.length;c++){let u=1/0,h=-1;for(let f=0;f<r.length;f++)!a[f]&&o[f]<u&&(u=o[f],h=f);if(h<0)break;if(h===1)return l[h];a[h]=!0;for(let f=1;f<r.length;f++){if(a[f])continue;let d=u+Sa(r[h],r[f]);d<o[f]&&s(r[h],r[f])&&(o[f]=d,l[f]=l[h]??r[f])}}return i}function Kp(i,e,t,n){let s=Math.sin(e),r=Math.cos(e),a=t<1?[[.46,1.55],[.36,.9]]:[[.91,1.3],[.65,.89]];a.push([.91,.46],[.88,0],[.66,.1],[.7,-.45],[.4,-.78]);for(let[l,c]of a)for(let u of[n,-n]){let h=i.x+u*l*r-c*s,f=i.z-u*l*s-c*r;if($u(i,{x:h,z:f}))return{x:h,z:f,side:u}}return{x:i.x-Math.sign(i.x),z:i.z-Math.sign(i.z),side:n}}function em(i){let e=i.position,t={x:0,y:1.6,z:0,looking:!1};i.userData??(i.userData={}),i.userData.pilot=t;let n,s;function r(l,c){t.x=l.x,t.z=l.z;let u=Sa(e,l),h=(l.x-e.x)*Math.sin(c)+(l.z-e.z)*Math.cos(c);t.looking=u>.01&&h>(t.looking?.93:.975)*u&&$u(e,l)}function o(l,c,u=1.78){!yr(l)||!Number.isFinite(c)||(s=c,n=Kp(l,c,u,1),e.x=n.x,e.y=0,e.z=n.z,i.rotation.y=Math.atan2(l.x-e.x,l.z-e.z),t.looking=!1,r(l,c))}function a(l,c,u,h=1.78){if(!yr(c)||!Number.isFinite(u)||!Number.isFinite(l)||l<=0)return 0;if(!n)return o(c,u,h),0;let f=Math.min(l,.1);Sa(c,t)>1e-6&&(r(c,u),t.looking||(s=u),n=Kp(c,s,h,n.side));let d=h_(e,n,c),g=Sa(e,d),x=Math.min(g,5.4*f),m=d.x-e.x,p=d.z-e.z;g>0&&(e.x+=m*x/g,e.z+=p*x/g),r(c,u);let v=x/f,y=(t.looking||v<.6?Math.atan2(c.x-e.x,c.z-e.z):Math.atan2(m,p))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(y),Math.cos(y))*(1-Math.exp(-9*f)),v}return a.reset=o,a}var Ds=new V(-.65,.27,-.72).normalize(),td=Math.hypot(Ds.x,Ds.z),ju=-Ds.x/td,Qu=-Ds.z/td,{clamp:ed,smoothstep:ls}=He;function tm(){let i=72709;return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function nm(i){let e=new Float32Array(65536);for(let t=0;t<e.length;t++)e[t]=i()*2-1;return(t,n,s=255)=>{let r=Math.floor(t),o=Math.floor(n),a=t-r,l=n-o;a*=a*(3-2*a),l*=l*(3-2*l);let c=r&s,u=r+1&s,h=(o&s)*256,f=(o+1&s)*256;return(1-l)*((1-a)*e[h+c]+a*e[h+u])+l*((1-a)*e[f+c]+a*e[f+u])}}function im(i,e,t){let n=new Tt(i,e,t);return n.magFilter=dt,n.minFilter=gt,n.wrapS=n.wrapT=mt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function u_(i){let e=new Uint8Array(262144);for(let n=0;n<65536;n++){let s=n&255,r=n>>8,o=183+22*i(s/32,r/32,7)+33*i(s/8,r/8,31)+30*i(s/2,r/2,127)+41*i(s,r),a=ed(o,0,255);e[4*n]=e[4*n+1]=e[4*n+2]=a,e[4*n+3]=255}let t=im(e,256,256);return t.anisotropy=4,t}function d_(i,e,t){let r=new Float32Array(161);for(let p=0;p<=80;p++){let v=p/80;r[80+p]=46*v+73*v**4,r[80-p]=-r[80+p]}let o=[[-12,-30,9],[15,-24,5.7],[-28,-4,6.3],[32,8,10],[6,33,11],[-23,24,5],[24,-45,14],[-45,-55,19]];for(let p=0;p<54;p++){let v=t()*Math.PI*2,M=19+55*t();o.push([Math.cos(v)*M,Math.sin(v)*M,1.35+4*t()**2])}let a=25921,l=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a*2),h=new Uint16Array(160**2*6),f=0;for(let p=0;p<161;p++){let v=r[p],M=o.filter(([_,w,R])=>Math.abs(w*ju-_*Qu-v)<R*1.6),y=-1/0;for(let _=0;_<161;_++){let w=_+161*p,R=r[_],C=ju*R-Qu*v,A=Qu*R+ju*v,S=Math.hypot(C,A),b=e(C*.046,A*.046),E=Math.abs(e(C*.12,A*.12)),T=e(C*.71,A*.71),P=.52+.48*ls(Math.abs(C)+Math.max(0,A),12,68),F=ls(S+12*b,49,104)*P,L=.72*b+.53*E+.11*T+.05*e(C*2,A*2);L+=F*(15+10*b-6*E+2*e(C*.31,A*.31)+T);let I=0;for(let D=0;D<M.length;D++){let O=M[D],Y=O[2],H=C-O[0],W=A-O[1],Z=(H*H+W*W)/(Y*Y);if(Z>2.56)continue;let X=Math.sqrt(Z)+.045*E+.02*T,J=Math.exp(-((X-1)**2)*26);L+=Y*(.111*J-.265*(1-ls(X,.33,1))),I+=.43*J}let N=Math.max(Math.abs(C)-14,-13-A,A-16);L=-.115+ls(N,1.65,6.25)*L,l[3*w]=C,l[3*w+1]=L,l[3*w+2]=A,u[2*w]=C/7.4,u[2*w+1]=A/7.4,_&&(y-=(R-r[_-1])*Ds.y/td);let B=1-ls(y-L,.005,.19);if(y=Math.max(L,y),c[3*w]=B,c[3*w+1]=.86+.16*b+.14*T+I,_&&p){let D=w-161-1;h[f++]=D,h[f++]=w-1,h[f++]=w,h[f++]=D,h[f++]=w,h[f++]=w-161}}}let d=new $e;d.setIndex(new tt(h,1)),d.setAttribute("position",new tt(l,3)),d.setAttribute("uv",new tt(u,2)),d.computeVertexNormals();let g=new V,x=[];for(let p=0;p<a;p++){g.fromBufferAttribute(d.attributes.normal,p);let v=Math.max(0,g.dot(Ds))*c[3*p],M=c[3*p+1];c[3*p]=M*(.037+1.57*v),c[3*p+1]=M*(.046+1.49*v),c[3*p+2]=M*(.067+1.38*v);let y=l[3*p],_=l[3*p+2];Math.abs(y)<16&&_>-15&&_<18||y*y+_*_>58**2||g.y<.9||t()>.032||x.push({x:y,y:l[3*p+1],z:_,beam:v,normal:g.clone()})}d.setAttribute("color",new tt(c,3)),d.deleteAttribute("normal");let m=new Ee(d,new st({map:u_(e),vertexColors:!0}));m.name="Ejecta plain and crater rim",i.add(m),f_(i,x,t)}function f_(i,e,t){let n=new tr(1),s=n.attributes.position;for(let f=0;f<s.count;f++){let d=s.getX(f),g=s.getY(f),x=s.getZ(f),m=1+.19*Math.sin(17*d-2*g+5*x);s.setXYZ(f,d*m,g*m,x*m)}n.computeVertexNormals();let r=new on(n,new rr({flatShading:!0}),e.length),o=new on(new bi(1,8),new st({color:1053467,transparent:!0,opacity:.71,depthWrite:!1}),e.length),a=new Nt,l=new Ie,c=new V,u=new V,h=new Qe;for(let f=0;f<e.length;f++){let{x:d,y:g,z:x,beam:m,normal:p}=e[f],v=.055+.55*t()**4;a.position.set(d,g,x),a.rotation.set(t(),t()*Math.PI*2,t()),a.scale.set(v,v*.73,v*1.29),a.updateMatrix(),r.setMatrixAt(f,a.matrix);let M=(.13+t()*.32)*(.18+.82*ls(m,0,.15));r.setColorAt(f,l.setRGB(M,M*.98,M*.95)),c.copy(Ds).negate().projectOnPlane(p).normalize(),u.crossVectors(p,c),h.makeBasis(c,u,p),h.setPosition(d+v*c.x,g+v*c.y+.018,x+v*c.z),h.scale(a.scale.set(v*1.84,v,1)),o.setMatrixAt(f,h)}r.name="Fractured basalt",o.name="Stone shadows",i.add(r,o)}function p_(i){let e=[[[-17,15],[-10,29],[-4,35],[11,37],[12,32],[20,33],[32,31],[43,12],[51,12],[43,-1],[40,-16],[35,-20],[32,-29],[20,-35],[12,-19],[9,-3],[9,4],[0,5],[-10,5]],[[-10,36],[-9,43],[-1,44],[-5,48],[8,54],[14,54],[22,59],[14,55],[5,58],[6,63],[21,71],[30,70],[41,66],[64,71],[83,74],[99,75],[118,69],[137,69],[164,70],[171,61],[159,60],[143,57],[139,49],[123,38],[120,28],[106,21],[107,12],[102,7],[99,14],[92,22],[82,16],[78,8],[73,12],[67,24],[56,26],[50,30],[56,23],[51,15],[44,12],[35,28],[35,36],[27,36],[28,41],[21,36],[17,43],[13,45],[17,38],[13,39],[8,44],[3,42],[0,38]],[[-81,7],[-70,12],[-62,10],[-52,4],[-48,-1],[-35,-6],[-41,-21],[-49,-28],[-57,-37],[-66,-54],[-74,-53],[-72,-21],[-80,-6]],[[47,-13],[50,-17],[47,-25],[43,-24]],[[-6,50],[1,51],[-4,59],[-6,56]],[[-52,60],[-60,67],[-74,78],[-43,84],[-16,80],[-25,70]],[[-180,-72],[-72,-65],[-56,-74],[5,-70],[37,-69],[78,-67],[180,-70],[180,-90],[-180,-90]]],t=320,n=160,s=new Uint8Array(t*n),r=new Uint8Array(t*n*4);for(let a=0;a<n;a++){let l=(a+.5)*180/n-90;for(let c of e){let u=[],h=c.at(-1);for(let f of c){if(h[1]>l!=f[1]>l){let d=h[0]+(f[0]-h[0])*(l-h[1])/(f[1]-h[1]);u.push(Math.round((d+180)*t/360))}h=f}u.sort((f,d)=>f-d);for(let f=1;f<u.length;f+=2)s.fill(255,a*t+u[f-1],a*t+u[f])}}for(let a=0;a<s.length;a++){let l=a%t,c=Math.floor(a/t),u=(c+.5)*180/n-90,h=i(l*.5,c*.5),f=ed(Math.round(l+1.45*h),0,t-1),d=ed(Math.round(c+1.2*i(l,c)),0,n-1),g=c+4.6*i(l/24,c/18)+1.2*h,x=i(l/15,g/4)+.52*i(l/7,g/2)+.33*h;r[a*4]=s[f+d*t],r[a*4+1]=255*(1-ls(Math.abs(Math.abs(u)-23)+3*h,4,16)),r[a*4+2]=255*ls(x,.08,.95),r[a*4+3]=255*ls(Math.abs(u)+h*3,62,77)}let o=im(r,t,n);return o.wrapT=Ui,o}var m_=`
  varying vec3 ray;
  void main() {
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
      vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1., 1.);
  }
`,g_=`
  varying vec3 ray;
  uniform vec3 sunlight;
  uniform sampler2D atlas;
  uniform float drift;

  vec3 stars(vec3 dir, float pixel) {
    // Project onto the dominant cube face to avoid a pole at zenith.
    vec3 a = abs(dir);
    bool side = a.x > a.y && a.x > a.z;
    vec3 f = side ? dir.yzx : (a.y > a.z ? dir.zxy : dir.xyz);
    float seed = side ? 11. : (a.y > a.z ? 17. : 23.);
    vec2 grid = f.xy / abs(f.z) * 83.;
    vec3 p = fract(vec3(floor(grid), sign(f.z) * seed) * vec3(.1031, .1030, .0973));
    p += dot(p, p.yzx + 33.33);
    vec3 h = fract((p.xxy + p.yzz) * p.zyx);
    vec2 delta = fract(grid) - .12 - .76 * h.xy;
    float radius = max(.052, pixel * 68.);
    float energy = smoothstep(.85, 1., h.z) * (.22 + pow(h.z, 88.));
    return mix(vec3(.52,.74,1.), vec3(1.,.85,.64), h.x) * energy *
      exp(-dot(delta, delta) / (radius * radius)) * min(1., .095 / radius);
  }

  vec3 home(vec2 point) {
    float z = sqrt(max(0., 1. - dot(point, point)));
    vec3 n = vec3(point, z);
    // Keep the planet recognisable at phone width. The apparent scale and
    // phase are composed for this fictional site, not ephemeris data.
    vec2 uv = vec2(.554 + atan(n.x, max(.001, n.z)) / 6.283185,
                    .5 + asin(clamp(n.y, -1., 1.)) / 3.141593);
    vec4 surface = texture2D(atlas, uv);
    float clouds = texture2D(atlas, uv + vec2(drift, 0.)).b;
    vec3 ocean = mix(vec3(.008,.065,.195), vec3(.04,.34,.51), surface.r * (1. - surface.r) * 4.);
    vec3 land = mix(vec3(.084,.162,.089), vec3(.53,.33,.147), surface.g);
    vec3 globe = mix(ocean, land, surface.r);
    globe = mix(globe, vec3(.94,.965,1.), max(surface.a, .91 * clouds));
    float angle = dot(n, normalize(vec3(-.87,.4,.27)));
    float day = smoothstep(-.09, .085, angle);
    vec3 color = globe * (.022 + day * (.19 + 1.68 * max(0., angle)));
    float limb = pow(1. - z, 2.);
    return color + vec3(.044,.36,.91) * (.17 + .83 * day) * (.082 + 1.8 * limb);
  }

  void main() {
    vec3 d = normalize(ray);
    float pixel = max(.0002, length(fwidth(d)) * .65);
    vec3 color = vec3(.00035,.00056,.0013) + stars(d, pixel);
    float separation = length(d - sunlight);
    float disk = 1. - smoothstep(.009 - pixel, .009 + pixel, separation);
    color += vec3(1.,.923,.78) * (9. * disk + .000084 / (.00004 + separation * separation));

    vec3 center = normalize(vec3(.263,.309,-.914));
    vec3 right = normalize(cross(center, vec3(0.,1.,0.)));
    vec3 up = cross(right, center);
    vec2 point = vec2(dot(d, right), dot(d, up)) / .08716;
    float r = length(point), aa = pixel / .08716;
    if (dot(d, center) > .96 && r < 1.2) {
      float halo = exp(-46. * max(0., r - 1.));
      color += vec3(.03,.24,.61) * halo * (.55 - .33 * point.x);
      color = mix(color, home(point), 1. - smoothstep(1. - aa, 1. + aa, r));
    }
    gl_FragColor = vec4(color, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function nd(i){let e={value:0},t=new bt({vertexShader:m_,fragmentShader:g_,depthWrite:!1,uniforms:{sunlight:{value:Ds.clone()},atlas:{value:p_(nm(tm()))},drift:e}}),n=new Ee(new ht(2,2),t);return n.name="Earth over the lunar horizon",n.frustumCulled=!1,n.renderOrder=1e3,i.add(n),{update(s,r){!r&&Number.isFinite(s)&&(e.value=.005*Math.sin(s*.035))}}}function sm(i){let e=new je;e.name="Lunar highlands";let t=tm();return d_(e,nm(t),t),i.add(e),nd(i)}var xo=2*Math.PI,rm=["relay","witness","core","secure"],fi=1647406,cn=528150,qt=5531253,mn=11122884,po=14933963,mo=15706926,_n=11956792,id=15982252,Zl=8840703,go=16754509;function x_(){let e=new Uint8Array(1048576),t=81,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:256},n);for(let o=0;o<512;o++){let a=(n()-.5)*5;for(let l=0;l<512;l++){let c=l&255,u=o&255,h=Math.min(c,255-c),f=Math.min(u,255-u),d=Math.min(h,f,(h+f-9)*.7),g=(l>>8)+2*(o>>8),x=l>>5,m=o>>5,p=x+1&15,v=m*16,M=(m+1&15)*16,y=(l&31)/32,_=(o&31)/32,w=(s[v+x]*(1-y)+s[v+p]*y)*(1-_)+(s[M+x]*(1-y)+s[M+p]*y)*_,R=72+g*3+a+n()*15+(w-.5)*24;if(d<3?R=d<1.5?17:128:d<14&&(R+=n()*(15-d)),h<22&&f<22){let A=(h-15)**2+(f-15)**2;A<23&&(R=A>12||h===15?21:139)}g===1&&h<70&&h>27&&f>53&&(u%11<5?R=h>29&&h<68?29:52:u%11===5&&(R=131));let C=4*(o*512+l);e[C]=R,e[C+1]=R+8,e[C+2]=R+14,e[C+3]=255}}let r=new Tt(e,512,512);return r.wrapS=r.wrapT=mt,r.repeat.set(7,7),r.colorSpace=_t,r.generateMipmaps=!0,r.minFilter=gt,r.anisotropy=4,r.needsUpdate=!0,r}var v_={0:"103041453616050110 1432",1:"022026 0646",2:"011030414223040646",3:"003041423343453606 1333",A:"060110304146 0343",B:"060030414233034344453606",C:"401001051646",D:"06002042442606",E:"40000646 0333",I:"0040 2026 0646",K:"0006 4004 1346",L:"000646",N:"06004640",O:"103041453616050110",P:"06003041423303",R:"06003041423303 2346",S:"40100102133344453606",T:"0040 2026",U:"000516364540",V:"000216364240",W:"00061623364640",Y:"0023 402326"};function om(i){let e=new Map,t=new Ke,n=new In(1,1,1,1,.09),s=new lt(1,1,1,12),r=new lt(1,1,1,48),o=new Bt(1,32,14,0,xo,0,Math.PI/2),a=new Ue({roughness:.52,metalness:.39}),l=new Ue({roughness:.21,metalness:.53}),c=new st({toneMapped:!1}),u=new V(0,1,0),h=new Nt;function f(R,C,A,S,b,E,T,P,F,L=0,I=0,N=0){h.position.set(S,b,E),h.scale.set(T,P,F),L?.isQuaternion?h.quaternion.copy(L):h.rotation.set(L,I,N,"YXZ"),h.updateMatrix();let B=e.get(C);B||e.set(C,B=new Map);let D=B.get(R);D||B.set(R,D=[]),D.push({matrix:h.matrix.clone(),color:A})}let d=(R,...C)=>f(t,a,R,...C),g=(R,...C)=>f(n,a,R,...C),x=(R,...C)=>f(t,l,R,...C),m=(R,...C)=>f(t,c,R,...C),p=(R,...C)=>f(t,R,16777215,...C);function v(R,C,A,S,b,E,T=0,P=0){f(b<.33?s:r,a,R,C,A,S,b,E,b,T,0,P)}let M=(R,C,A,S,b,E)=>f(o,a,R,C,A,S,b,E,b);function y(R,C,A,S){let b=new V(...A),E=new V(...S),T=b.clone().lerp(E,.5),P=E.sub(b),F=P.length(),L=new Yt().setFromUnitVectors(u,P.normalize());f(s,a,R,T.x,T.y,T.z,C,F,C,L)}function _(R,C,A,S,b,E=cn){let T=b/6,P=C-(R.length*6-2)*T*.5;for(let F of R){if(F!==" ")for(let L of v_[F].split(" "))for(let I=2;I<L.length;I+=2){let N=+L[I-2],B=+L[I-1],D=+L[I],O=+L[I+1],Y=Math.hypot(D-N,O-B);if(!Y)continue;let H=P+(N+D)*.5*T,W=A+(3-(B+O)*.5)*T,Z=Math.atan2(B-O,D-N);d(E,H,W,S,(Y+.58)*T,T*.88,.009,0,0,Z)}P+=T*6}}function w(){let R=new Ie;for(let[C,A]of e)for(let[S,b]of A){let E=new on(S,C,b.length);E.name=C.name||"Lunar hardware",b.forEach(({matrix:T,color:P},F)=>{E.setMatrixAt(F,T),E.setColorAt(F,R.setHex(P))}),E.castShadow=C===a,E.receiveShadow=C===a||C===l,i.add(E)}e.clear()}return{box:d,casing:g,window:x,glow:m,signal:p,cylinder:v,rod:y,vault:M,label:_,finish:w}}function y_(i,e,t){let{box:n,cylinder:s,rod:r,signal:o,glow:a}=e,l=new Ee(new ht(28.4,29.4),new Ue({map:x_(),roughness:.72,metalness:.2}));l.name="Dust-scored service deck",l.rotation.x=-Math.PI/2,l.position.z=1.5,l.receiveShadow=!0,i.add(l),n(fi,0,-.28,1.5,28.5,.55,29.5);for(let u of[-1,1]){let h=u*14.14,f=1.5+u*14.64;n(cn,h,.076,1.5,.13,.16,29.3),n(cn,0,.076,f,28.26,.16,.13);for(let d of[.49,1.02]){let g=d>1?mo:qt;r(g,.035,[h,d,-13.14],[h,d,16.14]),r(g,.035,[-14.14,d,f],[14.14,d,f])}for(let d=0;d<15;d++){let g=d*2-14,x=d*2-12.5;s(qt,h,.52,x,.048,1.05),s(qt,g,.52,f,.048,1.05),d%2===0&&(a(go,h,1.05,x,.08,.05,.1),a(go,g,1.05,f,.1,.05,.08))}}function c(u,h,f,d,g){let x=Math.atan2(d-h,g-f),m=Math.sin(x),p=Math.cos(x),v=Math.hypot(d-h,g-f);for(let M of[-1,1]){let y=(h+d)/2+M*.62*p,_=(f+g)/2-M*.62*m;n(cn,y,.003,_,.16,.004,v,0,x),o(t[u],y,.007,_,.047,.005,v-.05,0,x);for(let w=.52;w<v-.34;w+=1.48)o(t[u],h+m*w+M*.14*p,.012,f+p*w-M*.14*m,.061,.006,.39,0,x-M*.99)}}c(0,-1.6,9.6,-8,4.65),c(1,-7.6,4.15,7.6,4.15),c(2,7.93,3.95,4,3.95),c(2,4,3.95,.21,-6.48);for(let u=0;u<64;u++){let h=xo*u/64,f=Math.sin(h),d=Math.cos(h);n(u%8<2?mo:po,3.41*f,.005,12+3.41*d,.327,.006,.104,0,h),u%4===0&&(n(fi,3.65*f,.005,12+3.65*d,.45,.006,.24,0,h),a(Zl,3.65*f,.011,12+3.65*d,.32,.007,.073,0,h))}for(let u of[-1,1])n(id,u*.94,.006,12,.2,.006,2.83),n(id,0,.006,12+u*.07,1.7,.006,.14)}function __(i,e){let{box:t,casing:n,window:s,glow:r,signal:o,rod:a,label:l}=i;function c(u,h,f,d,g){let x=Math.cos(f),m=Math.sin(f),p=d*1.59,v=g?5.5:3.65;function M(_,w,R,C,A,S,b,E){_(w,u+x*R+m*A,C,h-m*R+x*A,S,b,E,0,f)}M(t,fi,0,v/2,-.22,p+.19,v+.3,1.19),M(n,mo,0,v+.12,-.1,p+.35,.41,1.26),M(t,cn,0,v-.19,.42,p,.18,.18);let y=(_,w,R)=>[u+x*_+m*R,w,h-m*_+x*R];for(let _=0;_<2;_++){let w=v+.47+_*.31;a(_?_n:mn,.12,y(-p/2,w,0),y(p/2,w,0));for(let R of[-1,1]){let C=R*(p*.5+.28+.31*_);a(_?_n:mn,.12,y(R*p/2,w,0),y(C,w-.25,0)),a(_?_n:mn,.12,y(C,w-.25,0),y(C,-.32,0))}}for(let _=0;_<d;_++){let w=(_-d/2+.5)*1.59;M(n,qt,w,v/2,.33,1.54,v-.66,.46),M(s,728368,w,v/2,.559,1.33,v-.91,.028),M(t,mn,w-.666,v/2,.595,.032,v-.93,.036),M(t,_n,w+.594,v-.91,.598,.064,.61,.06),M(r,Zl,w,v-.323,.6,.36,.044,.08);for(let R=0;R<(g?16:10);R++){let C=.66+R*.26,A=(_+R*7+(R>>2))%3;M(t,R%4?2570051:qt,w,C,.58,1.12,.158,.03),M(t,cn,w+.16,C,.601,.64,.105,.017),M(o,e[A],w-.405,C,.606,.12,.037,.022),M(o,e[(A+1)%3],w-.28,C,.606,.036,.037,.022)}}}for(let u of[-1,1])c(u*15.45,-4,-u*Math.PI/2,8,!1),c(u*9.1,-14.99,0,5,!0),t(qt,u*9.1,5.61,-14.11,4.7,.63,.11),l(u<0?"DATA 01":"DATA 02",u*9.1,5.62,-14.045,.41,po)}function M_(i){let{box:e,casing:t,cylinder:n,vault:s,glow:r,rod:o,window:a}=i;for(let l of[-1,1]){let c=l*19;n(fi,c,1.33,7,2.16,8.3,Math.PI/2);for(let u=0;u<7;u++){let h=3.4+u*1.2;n(u%3?mo:po,c,1.33,h,2.22,1.08,Math.PI/2),n(mn,c,1.33,h+.564,2.25,.075,Math.PI/2),a(cn,c-l*2.19,1.55,h,.18,.77,.68),r(go,c-l*2.29,1.71,h,.04,.076,.43)}for(let u=0;u<3;u++){let h=-20-9.6*u,f=l*(20+6*u),d=4.5-.38*u;n(qt,f,1,h,d,3.19),s(u===0?po:mn,f,2.6,h,d,2.59),n(_n,f,2.65,h,d+.11,.29);for(let g=0;g<24;g++){let x=xo*g/24;r(go,f+d*Math.sin(x),1.68,h+d*Math.cos(x),.66,.29,.08,0,x)}}for(let u=0;u<12;u++){let h=-14+u*1.93;t(mn,l*24,3,h,4.5,6.3,.27,0,0,-l*.34),e(qt,l*24.24,3,h,4.3,6.7,.07,0,0,-l*.34)}}for(let[l,c,u]of[[-12,-23,10],[-14,-24,7],[21,-18,9],[8,24,14]]){for(let h of[-1,1])o(mn,.066,[l+h*.6,0,c],[l,u,c]);for(let h=0;h<8;h++){let f=.57*(1-h/8);o(qt,.048,[l-f,u*h/8,c],[l+f,u*(h+1)/8,c])}n(fi,l,u-.24,c,.38,.51),n(mn,l,u+.87,c,.06,2),r(16738877,l,u+1.91,c,.13,.2,.13)}}function b_(i,e,t){let{box:n,casing:s,cylinder:r,glow:o,window:a,signal:l,label:c,rod:u}=i;for(let[h,f]of["01 RELAY","02 WITNESS","03 VESPER"].entries()){let d=[-8,8,0][h],g=h===2?-9:2,x=e[h];s(cn,d,.09,g,3.24,.17,2.12),s(qt,d,.2,g,3.12,.11,2),s(fi,d,.99,g-.27,2.94,1.56,1.25);for(let m of[-1,1]){s(mo,d+m*1.28,1.21,g+.12,.38,2.09,1.13),r(qt,d+m*1.49,1.16,g-.58,.095,2.3),l(x,d+m*1.279,1.29,g+.693,.074,1.17,.028),n(cn,d+m*1.28,.51,g+.693,.24,.25,.035);for(let p=0;p<3;p++)r(mn,d+m*1.28,.45+p*.06,g+.716,.017,.014,Math.PI/2)}s(fi,d,2.037,g+.32,3.14,.61,.7),n(po,d,2.055,g+.681,2.79,.384,.033),c(f,d,2.055,g+.702,.252),l(x,d,2.319,g+.522,2.31,.067,.33);for(let m of[-1,1])r(mn,d+m*1.46,2.058,g+.687,.049,.043,Math.PI/2);if(h!==2){s(qt,d,.61,g+.52,2.06,.84,.47);for(let m=0;m<13;m++)n(cn,d+(m-6)*.135,.62,g+.76,.069,.38,.045);s(_n,d,1.078,g+.63,2.19,.145,.85);for(let m=0;m<9;m++){let p=d-.82+m*.204;n(cn,p,1.161,g+.894,.152,.035,.153),l(x,p,1.184,g+.894,.078,.014,.075)}if(h===0){a(799302,d,1.456,g+.47,2.1,.55,.15);for(let m=0;m<37;m++){let p=m/36,v=.02+Math.pow(Math.sin(p*Math.PI*4),8)*.071,M=Math.sin(p*xo*6)*v;o(Zl,d+(p-.5)*1.87,1.55+M,g+.553,.039,.027,.01),l(x,d+(p-.5)*1.87,1.34-M*.67,g+.553,.04,.034,.01)}for(let m of[-1,1])r(_n,d+m*.74,2.95,g-.35,.044,2.17),u(qt,.048,[d+m*.73,2.54,g-.35],[d,3.98,g-.35]),l(x,d+m*.74,4.02,g-.35,.11,.091,.11);r(mn,d,3.47,g-.35,.092,2.88);for(let m=0;m<5;m++)u(qt,.048,[d-1+m*.13,3.27+m*.28,g-.35],[d+1-m*.13,3.27+m*.28,g-.35])}else for(let m of[-1,1]){let p=d+m*.535;s(qt,p,1.469,g+.505,1.015,.55,.315),a(cn,p,1.494,g+.675,.86,.34,.08);for(let v=0;v<5;v++)l(t[v%3],p-.27+.135*v,1.495,g+.721,.075,.17,.014);r(fi,p,2.748,g-.48,.52,.67,Math.PI/2),r(mn,p,2.748,g-.137,.442,.076,Math.PI/2),r(cn,p,2.748,g-.083,.282,.092,Math.PI/2),r(_n,p,2.748,g-.034,.134,.11,Math.PI/2),l(x,p,2.748,g+.03,.104,.104,.061)}}}}function E_(i,e,t){let{box:n,cylinder:s,casing:r,rod:o,glow:a,signal:l}=i;for(let c of[-1,1]){let u=c*1.38;r(fi,u,3.08,-9.46,.49,5.83,.96);for(let h=0;h<8;h++){let f=2.35+h*.46;n(h%3?qt:_n,u,f,-9.1,.499,.32,.46),l(e,u,f,-8.861,.066,.17,.033)}s(mn,u,6.14,-9.56,.09,1.4),s(_n,u,6.76,-9.56,.16,.17),a(go,u,6.94,-9.56,.064,.18,.064);for(let h=0;h<19;h++){let f=c*(.46+h*.117),d=5.38,g=Math.sin(f),x=Math.cos(f);n(h%4?qt:_n,d*g,4.85+d*x,-20.25,.598,.72,1.6,0,0,-f),l(e,5.17*g,4.85+5.17*x,-19.437,.42,.091,.054,0,0,-f),h%3===0&&n(po,d*g,4.85+d*x,-20.25,.13,.86,1.73,0,0,-f)}o(qt,.3,[c*6,-.25,-20],[c*4.79,6.8,-20]),o(fi,.46,[c*2.7,-.21,-20],[c*5.1,5.2,-20])}s(cn,0,3.82,-9.311,1.5,1.22,Math.PI/2),s(_n,0,3.82,-8.702,1.4,.17,Math.PI/2),s(qt,0,3.82,-8.589,1.34,.14,Math.PI/2),s(cn,0,3.82,-8.484,1.12,.13,Math.PI/2);for(let c=0;c<48;c++){let u=xo*c/48,h=Math.sin(u),f=Math.cos(u);n(c%4?mn:_n,1.29*h,3.82+1.29*f,-8.49,.076,c%4?.115:.21,.11,0,0,-u),l(e,1.146*h,3.82+1.146*f,-8.443,.119,.046,.04,0,0,-u)}r(fi,0,.966,-8.95,2.13,1.39,.566),n(cn,0,1.016,-8.65,1.85,1.123,.063);for(let c of[-1,1]){n(mn,c*.858,.59,-8.542,.126,.12,.45),l(t,c*.971,1.03,-8.603,.061,.77,.146);for(let u of[.94,1.29])s(_n,.57*c,u,-8.612,.079,.042,Math.PI/2)}}function w_(i,e,t){let n=new je;n.name="Vesper removable battery",i.add(n);let{box:s,casing:r,cylinder:o,label:a,signal:l,finish:c}=om(n);r(mo,0,0,0,1.58,.79,.57),r(cn,0,0,.243,1.5,.704,.149),s(id,0,.151,.323,1.25,.244,.028),a("BATTERY",0,.15,.342,.157);for(let u of[-1,1]){for(let h=0;h<5;h++)s(qt,.789*u,.008,-.21+h*.092,.031,.622,.047);s(qt,u*.477,-.117,.379,.12,.221,.158),o(mn,u*.477,-.116,.455,.039,.034,Math.PI/2),l(e,.666*u,-.11,.326,.062,.27,.044)}o(_n,0,-.115,.455,.073,.97,0,Math.PI/2),l(e,0,-.115,.514,.72,.059,.047);for(let u=0;u<5;u++)l(t,-.194+.097*u,-.25,.329,.069,.045,.045);return c(),n}function S_(i,e){let t=new Ee(new bi(.95,64),e);t.name="Vesper lens",t.position.set(0,3.82,-8.396),i.add(t);let n=new Ee(new ts(.93,1.114,64),new Ue({color:_n,metalness:.54,roughness:.36}));n.name="Vesper bezel",n.position.set(0,3.82,-8.275),i.add(n);let s=new Ee(new Bt(.3,24,12),new Ue({color:cn,metalness:.45,roughness:.14}));s.name="Vesper pupil",s.position.set(0,3.82,-8.381),s.scale.z=.103,i.add(s);let r=new Lt;r.moveTo(-.88,0),r.lineTo(.12,-.459),r.lineTo(.23,0),r.lineTo(.12,.459),r.closePath();let o=new jt(r,{steps:1,depth:.011,bevelEnabled:!1}),a=new on(o,new Ue({metalness:.48,roughness:.43}),8);a.name="Vesper aperture";let l=new Nt;a.position.set(0,3.82,-8.337);for(let c=0;c<8;c++)a.setColorAt(c,new Ie(c%2?qt:fi));return a.boundingSphere=new oi(new V,1.38),i.add(a),c=>{for(let u=0;u<8;u++){let h=u*xo/8;l.position.set(.86*Math.cos(h),.86*Math.sin(h),u*.005),l.rotation.z=h+(1-c)*.854,l.updateMatrix(),a.setMatrixAt(u,l.matrix)}a.instanceMatrix.needsUpdate=!0}}function am(i){let e=new je;e.name="Lunar data centre";let t=p=>{let v=new st({toneMapped:!1});return v.name=p,v},n=rm.slice(0,3).map(p=>t(p+" service lights")),s=[0,1,2].map(p=>t("Storage bus "+p)),r=t("Vesper power"),o=t("Isolation handle"),a=om(e);y_(e,a,n),__(a,s),M_(a),b_(a,n,s),E_(a,r,o),a.finish();let l=w_(e,o,r),c=S_(e,r),u=new Ie(5302015),h=new Ie(1847353),f=new Ie(16729131),d=-1,g=0,x=-1;function m(p,v,M=!1){let y=Number.isFinite(p)?Math.max(0,p):0,_=rm.indexOf(v);_===3&&(d!==3||M)&&(g=M||d<0?y-2:y),d=_;let w=_===3?Math.max(0,y-g):0,R=He.smoothstep(w,0,.66),C=He.smoothstep(w,.29,1.42),A=He.smoothstep(w,.4,1.16);A!==x&&c(A),x=A,l.position.set(0,1.08-.24*R,-8.887+.39*R),l.rotation.x=-.144*R,r.color.copy(f).lerp(h,C),o.color.copy(_===2?u:h);let S=M?1:.86+.14*Math.sin(3.1*y);_===2&&o.color.multiplyScalar(S);for(let b=0;b<3;b++){_===b?n[b].color.copy(u).multiplyScalar(S):n[b].color.setHex(b<_?4626316:11954993);let E=M?1:.71+.29*Math.sin(y*(2.17+b)+b*1.47);s[b].color.setHex(b===0?go:Zl).multiplyScalar(E).lerp(h,C)}}return m(0,"relay",!0),d=-1,i.add(e),{update:m}}var Kl=class extends Mi{constructor(){super();let e=new Ke;e.deleteAttribute("uv");let t=new Ue({side:dn}),n=new Ue,s=new ai(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ee(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new on(e,n,6),a=new Nt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ee(e,vo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ee(e,vo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ee(e,vo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ee(e,vo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ee(e,vo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ee(e,vo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function vo(i){return new rr({color:0,emissive:16777215,emissiveIntensity:i})}var yo=class i extends Ee{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Gt;let n=this,s=t.color!==void 0?new Ie(t.color):new Ie(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new ri,h=new V,f=new V,d=new V,g=new Qe,x=new V(0,0,-1),m=new pt,p=new V,v=new V,M=new pt,y=new Qe,_=this.camera,w=new kn(r,o,{samples:c,type:ki}),R=new bt({name:l.name!==void 0?l.name:"unspecified",uniforms:Ol.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(C,A,S){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),g.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),v.subVectors(f,x),v.reflect(h).negate(),v.add(f),_.position.copy(p),_.up.set(0,1,0),_.up.applyMatrix4(g),_.up.reflect(h),_.lookAt(v),_.far=S.far,_.updateMatrixWorld(),_.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(_.projectionMatrix),y.multiply(_.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(_.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let E=_.projectionMatrix;M.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(M)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let T=C.getRenderTarget(),P=C.xr.enabled,F=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(w),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(A,_),C.xr.enabled=P,C.shadowMap.autoUpdate=F,C.setRenderTarget(T);let L=S.viewport;L!==void 0&&C.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function T_(i){let e=new yo(new ht(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...yo.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=ma,e.renderOrder=-10,i.add(e),e}var cm=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function lm(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=T_(e),n=(m=!1)=>new kn(1,1,{type:ki,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new ar(-1,1,1,-1,0,1),l=new he,c=new bt({vertexShader:cm,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new he},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new bt({vertexShader:cm,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new Ee(new ht(2,2),c);h.frustumCulled=!1;function f(){i.getDrawingBufferSize(l),s.setSize(l.x,l.y);let m=Math.max(1,Math.ceil(l.x/4)),p=Math.max(1,Math.ceil(l.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,v,M,y){c.uniforms.src.value=m.texture,c.uniforms.stepSize.value.set(v/p.width,M/p.height),c.uniforms.extract.value=y,i.setRenderTarget(p),i.render(h,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),h.material=c,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),h.material=u,i.setRenderTarget(null),i.render(h,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,h.geometry,c,u])m.dispose()}return f(),{draw:g,resize:f,dispose:x}}var hs=Math.PI*2,hm=(i,e,t)=>new V(i,e,t),_o=(i,e,t)=>new Ue({color:i,metalness:e,roughness:t});function A_(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,l=1/0;for(let u=Math.floor(o)-1;u<=Math.floor(o)+1;u++)for(let h=Math.floor(r)-1;h<=Math.floor(r)+1;h++){let f=(h&7)+8*(u&7),d=(h+t(f)-r)**2+(u+t(f+87)-o)**2;d<a?(l=a,a=d):d<l&&(l=d)}let c=255-Math.round(44*Math.max(0,1-18*(l-a)));e.fill(c,4*s,4*s+3),e[4*s+3]=255}let n=new Tt(e,128,128);return n.wrapS=n.wrapT=mt,n.magFilter=dt,n.minFilter=gt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Jl(i,e,t,n=!1){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let c=0;c<=i;c++){let u=t(c/i,l/e);if(s.push(u.x,u.y,u.z),r.push((u.z-.47*u.x)/162,(u.y+.34*u.x)/162),!c||!l)continue;let h=s.length/3-1,f=h-i-2,d=n?h-1:f+1,g=n?f+1:h-1;o.push(f,d,h,f,h,g)}let a=new $e;return a.setAttribute("position",new Ae(s,3)),a.setAttribute("uv",new Ae(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function um(i){let e=new je;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=_o(15114582,.69,.235),n=_o(10048291,.63,.32),s=_o(731221,.38,.2),r=_o(331033,.36,.25),o=_o(15916995,.14,.265);o.map=A_();let a=_o(276040,.46,.12);a.emissive.setHex(10553);let l=new st({color:16753713});l.color.multiplyScalar(3);let c=new st({color:708077}),u=new Map;function h(_,w){u.has(_)||u.set(_,[]),u.get(_).push(w)}function f(_,w,R=!1){let C=new wi(w.map(([A,S])=>new he(A,S)),48);R&&C.rotateX(Math.PI/2).translate(0,156,0),h(_,C)}function d(_,w,R){let C=Array.from({length:R+1},(A,S)=>_(S/R));h(t,new $n(new zn(C),R,w,5))}f(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),f(n,[[151,5],[151,10],[147,26],[141,31],[129,31]]),f(t,[[152,6],[153,8],[151,11],[148,11]]),f(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),f(t,[[117,33],[115,36],[111,36],[109,33]]),f(n,[[85,33],[81,45],[73,49],[68,58],[0,58]]),f(t,[[72,49],[72,54],[65,60],[48,60]]);for(let _=0;_<4;_++){let w=new Dt(94,4,6,12,1.27);h(l,w.rotateZ(.15+_*hs/4).rotateX(Math.PI/2).translate(0,36,0))}function g(_,w,R=0){let C=Math.sin(w),A=Math.cos(w);return hm((146+R)*A*Math.sin(_),154+(105+R)*C,(119+R)*A*Math.cos(_)+13*C)}let x=_=>-.059-.2*(1-Math.cos(_));for(let _ of[!1,!0])h(_?s:o,Jl(56,14,(w,R)=>{let C=hs*w,A=_?x(C):-Math.PI/2,S=_?Math.PI/2:x(C);return g(C,A+(S-A)*R)}));d(_=>g(hs*_,x(hs*_)),2.1,56);for(let _ of[-1,1]){let w=function(C,A){let S=.5-.5*Math.cos(Math.PI*C),b=Math.sin(Math.PI*C)*(.4-.14*S);return g(_*(.49+2.36*S),.365-.32*S+(2*A-1)*b,2.4)};h(o,Jl(24,8,w,_<0));for(let C of[0,1])d(A=>w(A,C),2,24);for(let C of[0,1]){let A=function(S,b){let E=Math.sin(Math.PI*S)**.72*(1.35-.83*S),T=132+47*S+(17*Math.cos(hs*b)+9)*E-7*C,P=150-76*S**1.6+24*Math.sin(hs*b)*E-25*C;return hm(_*T,P,43-(205-12*C)*S)};h(o,Jl(20,12,A,_<0));for(let S of[.25,.75])d(b=>A(b,S),1.9,20)}let R=(C,A)=>g(_*(.92+.205*Math.cos(hs*C)*A),-.72+.102*Math.sin(hs*C)*A,2.4);h(r,Jl(20,3,R,_>0)),d(C=>R(C,1),1.6,20);for(let C=-1;C<=1;C++)d(A=>g(_*(.92+.084*C+.06*(A-.5)),-.815+.19*A,3),1.3,4)}f(n,[[70,73],[70,115],[68,121],[50,121]],!0),f(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),f(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),f(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),f(r,[[40,131],[39,133],[36,134],[35,132]],!0),f(c,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let _=0;_<8;_++){let w=new Ke(2,6,2).translate(0,53,128);h(t,w.rotateZ(_*hs/8).translate(0,156,0))}for(let[_,w]of u){let R=new Ee(Et(w),_);R.castShadow=R.receiveShadow=_.isMeshStandardMaterial===!0,e.add(R);for(let C of w)C.dispose()}u.clear();let m=new je;m.position.set(0,156,134);let p=new Ee(new Bt(17,24,12),c);p.scale.z=.32;let v=new st({color:8583935});v.color.multiplyScalar(3.5);let M=new Ee(new Bt(9,20,10),v);M.position.z=4,M.scale.z=.45,m.add(p,M),e.add(m),i.add(e);function y(_){m.position.x=4*Math.sin(_*.71)*Math.sin(_*.36),m.position.y=156+2.4*Math.sin(_*.91),m.scale.setScalar(.965+.035*Math.cos(_*1.64))}return{update:y}}function R_(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let l=0;l<256;l++){let c=l*Math.PI*2/256,u=o+45*n(),h=Math.sin(3*c+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(c)),f=4*(r*256+l);e[f]=128+u,e[f+1]=190+u+23*h,e[f+3]=255}}let s=new Tt(e,256,256);return s.wrapS=s.wrapT=mt,s.magFilter=dt,s.minFilter=gt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function dm(i){let e=new je;e.name="Perch \u2022 observation gallery";let t=new Map,n=R_();function s(b,E,T,P=0){let F=new Ue({color:b,metalness:E,roughness:T,vertexColors:!0,emissive:P?b:0,emissiveIntensity:P});return E>.35&&(F.roughnessMap=F.bumpMap=n,F.bumpScale=.018),t.set(F,[]),F}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),l=s(664132,.39,.4),c=s(14852683,.65,.31,.052),u=s(9786154,.62,.43),h=s(16753206,.57,.32,.78),f=s(16747821,.25,.31,1.95),d=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),x=new V(0,1,0),m=new Qe;function p(b,E,T,P,F,L,I){let N=E.index?E.toNonIndexed():E;N!==E&&E.dispose();let B=N.attributes.position,D=new Float32Array(B.count*3);for(let O=0;O<B.count;O++){let Y=I?I(B.getX(O),B.getY(O),B.getZ(O)):1;D.fill(Y,3*O,3*O+3)}N.setAttribute("color",new tt(D,3)),L&&N.applyQuaternion(L),N.translate(T,P,F).applyMatrix4(m),t.get(b).push(N)}function v(b,E,T,P,F,L,I,N=!1){let B=(O,Y)=>.42+.58*(1-(2*O/F)**4)*(1-(2*Y/L)**4),D=new Ke(F,L,I,N?4:1,N?4:1);if(b.roughnessMap){let{uv:O,normal:Y}=D.attributes;for(let H=0;H<O.count;H++){let W=Y.getX(H)?I:F,Z=Y.getY(H)?I:L;O.setXY(H,E+O.getX(H)*W,T+P+O.getY(H)*Z)}}p(b,D,E,T,P,null,N?B:null)}function M(b,E,T,P,F=10){let L=new V(...E),I=new V(...T).sub(L),N=L.addScaledVector(I,.5),B=I.length(),D=new lt(P,P,B,F),O=D.attributes.uv;for(let Y=0;Y<O.count;Y++)O.setXY(Y,O.getY(Y)*B,O.getX(Y)*Math.max(1,Math.round(P*Math.PI*2)));p(b,D,N.x,N.y,N.z,new Yt().setFromUnitVectors(x,I.normalize()))}function y(b,E,T,P=.025){M(r,[b,E,T-.005],[b,E,T+.008],P*1.42,8),M(c,[b,E,T+.006],[b,E,T+.017],P,6)}function _(b,E,T,P,F,L=!1){let I=[[-E,0,-1,0]],N=20;for(let O of[-1,1])for(let Y=0;Y<=N;Y++){let H=(1-O)*Math.PI/4+(1-Y/N)*Math.PI/2;I.push([O*E,T,Math.cos(H),Math.sin(H)])}I.push([E,0,1,0]);let B=F/2,D=[[o,.004,B*.3],[u,-.01,B*.38],[h,-.013,B*.5],[c,-.007,B*.6],[r,-.007,B*.81],[u,-.021,B*.88],[c,-.024,B-.003],[h,-.019,B+.009],[c,-.009,B+.016],[u,.009,B+.015],[r,.019,B+.002],[L?f:h,.044,B+.002],[c,.055,B+.018],[a,.069,B+.026],[l,.178,B+.026],[a,.19,B+.019],[c,.201,B+.032],[h,.218,B+.032],[u,.231,B+.019],[o,.26,B-.005],[o,.26,0]];for(let O of[-1,1]){let Y=.004,H=0;for(let[W,Z,X]of D){let J=[],q=[],Q=[],ie=[],pe=Z-Y,be=X-H,G=Math.hypot(pe,be),te=0;for(let[ae,le,xe,me]of I){let de=J.length/3,Ve=ae+(P+Y)*xe,Ge=le+(P+Y)*me;de&&(te+=Math.hypot(Ve-J[de*3-6],Ge-J[de*3-5]),O>0?ie.push(de-2,de,de+1,de-2,de+1,de-1):ie.push(de-2,de+1,de,de-2,de-1,de+1)),J.push(Ve,Ge,O*H,Ve+pe*xe,Ge+pe*me,O*X);let z=[-xe*be/G,-me*be/G,O*pe/G];q.push(...z,...z),Q.push(te,0,te,G)}let se=new $e;se.setIndex(ie),se.setAttribute("position",new Ae(J,3)),se.setAttribute("normal",new Ae(q,3)),se.setAttribute("uv",new Ae(Q,2)),p(W,se,0,0,b),Y=Z,H=X}}}function w(b,E,T,P){let F=new Lt,L=P+.25;F.moveTo(P,0),F.lineTo(L,0),F.lineTo(L,L),F.lineTo(0,L),F.absarc(0,0,P,Math.PI/2,0,!0);for(let I of[-1,1]){let N=new jt(F,{depth:.16,bevelEnabled:!1});p(o,N,I*b,E,T-I*.08,new Yt().setFromAxisAngle(x,I===1?0:Math.PI))}}w(6.82,5.02,-7.98,.99),_(-7.84,6.82,5.02,.98,.46,!0),v(r,0,6.275,-7.98,16.1,.095,.16),v(o,0,.142,-7.84,16,.284,.54),v(a,0,.289,-7.84,15.68,.052,.59),v(c,0,.303,-7.533,15.6,.022,.032);for(let b=-6;b<=6;b++){let E=b*1.18;v(r,E,.137,-7.56,1.156,.195,.05),v(a,E,.138,-7.525,1.105,.158,.038,!0),v(u,E,.14,-7.499,.314,.084,.025),v(d,E,.14,-7.481,.264,.038,.013);for(let T of[-1,1])y(E+T*.48,.135,-7.503,.018)}v(r,0,6.39,-2,16.26,.18,12.25);for(let b=0;b<6;b++){let E=-7+b*2;for(let T=-3;T<=3;T++){let P=T*2.18;v(o,P,6.297,E,2.153,.065,1.974),v(a,P,6.249,E,2.04,.037,1.84),v(o,P,6.22,E,2.008,.034,1.806),Math.abs(T)===2&&(v(r,P,6.18,E,.31,.061,1.8),v(c,P,6.143,E,.178,.026,1.56),v(r,P,6.12,E,.128,.023,1.49),v(f,P,6.107,E,.05,.014,1.16))}}for(let b of[-1,1])for(let E of[1.09,3.27,5.45])v(r,E*b,6.19,-2,.143,.14,12),v(c,E*b,6.11,-2,.032,.03,12),v(u,(E+.052)*b,6.115,-2,.016,.02,12);for(let b of[-3.74,1.82,3.68]){_(b,6.46,4.71,1.295,.31);for(let E of[-1,1]){for(let T of[.44,1.05,2.94,3.42,4.24,4.71])y(E*7.875,T,b+.181);v(u,E*7.73,2.29,b,.073,1.16,.15),v(d,E*7.685,2.29,b,.026,1.034,.066)}}function R(b,E,T,P,F=!1){let L=E.length,I=[],N=[];function B(Y){let H=E[(Y+L)%L],W=E[(Y+1)%L];return new he(H[1]-W[1],W[0]-H[0]).normalize()}let D=E.map(([Y,H],W)=>{let Z=B(!F&&!W?0:W-1),X=B(!F&&W===L-1?W-1:W),J=Z.add(X).normalize();return J.multiplyScalar(P/Math.max(.4,J.dot(X))),[[Y-J.x,H-J.y,0],[Y,H,.72*P],[Y+J.x,H+J.y,0]]});for(let Y=0;Y<(F?L:L-1);Y++){let H=D[Y],W=D[(Y+1)%L];for(let Z=0;Z<2;Z++)for(let X of[H[Z],W[Z],W[Z+1],H[Z],W[Z+1],H[Z+1]])I.push(...X),N.push(X[0],X[1])}let O=new $e;O.setAttribute("position",new Ae(I,3)),O.setAttribute("uv",new Ae(N,2)),O.computeVertexNormals(),p(b,O,0,0,T)}function C(b,E,T,P,F,L,I){let N=Array.from({length:16},(B,D)=>{let O=D*Math.PI/8,Y=D%2?.7654:1;return[E+F*Y*Math.cos(O),T+L*Y*Math.sin(O)]});R(b,N,P,I,!0)}function A(b){let E=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],T=E.concat(E.slice(1).reverse().map(([F,L])=>[-F,L])),P=new Lt(T.map(([F,L])=>new he(F,L)));p(l,new jt(P,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,b-.07),R(h,T,b+.03,.024,!0),C(h,0,6.008,b+.035,.55,.177,.021);for(let F of[-1,1]){C(h,F*1.32,6.02,b+.035,.54,.151,.02);for(let L of[-1,1])R(c,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([N,B])=>[F*N,6.02+L*B]),b+.034,.021);R(c,[[F*1.88,5.9],[F*1.88,5.97],[F*2.21,6.04]],b+.034,.017);for(let L of[3.78,5.95])v(u,F*L,6.011,b,.71,.13,.14),v(r,F*L,6.011,b+.071,.62,.094,.018),v(d,F*L,6.011,b+.084,.498,.042,.021);for(let L of[1.18,2.62,4.1]){let I=F*7.917;M(u,[I,L,-7.59],[I,L,-7.555],.101,20),M(l,[I,L,-7.554],[I,L,-7.546],.082,20),C(h,I,L,-7.545,.069,.069,.006)}}}A(-7.51);function S(b){let T=-5.73*b,P=new Lt;P.moveTo(-1.6,-1.52),P.lineTo(1.6,-1.52),P.lineTo(1.6,1.6),P.lineTo(-1.6,1.6),P.closePath();let F=new Ei(Array.from({length:64},(N,B)=>{let D=-B*Math.PI/32;return new he(1.335*Math.cos(D),1.335*Math.sin(D))}));P.holes.push(F),p(o,new sr(P,32),T,1.52,.012),v(r,T,1.52,-1.08,3.56,3.26,.12),M(o,[T,1.52,-1.06],[T,1.52,-.995],1.3,64),v(r,T,1.52,-.976,.052,2.48,.05);for(let N of[-1,1]){v(u,T+N*.08,1.52,-.935,.084,2.22,.05),v(f,T+N*.08,1.52,-.904,.023,1.33,.018),R(u,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([D,O])=>[T+N*D,1.52+O]),-.994,.025);for(let D of[-.69,-.43,-.21])v(u,T+N*1.315,1.52,D,.077,.57,.095),v(d,T+N*1.271,1.52,D,.019,.409,.044)}let L=new lt(1.345,1.345,1.11,48,1,!0);L.scale(-1,1,1);let I=L.attributes.normal;for(let N=0;N<I.count;N++)I.setXYZ(N,-I.getX(N),-I.getY(N),-I.getZ(N));p(o,L,T,1.52,-.47,new Yt().setFromAxisAngle(new V(1,0,0),Math.PI/2));for(let[N,B,D,O]of[[-.91,1.272,.078,a],[-.83,1.244,.018,f],[-.61,1.307,.053,u],[-.36,1.31,.05,c],[-.13,1.33,.022,h],[.02,1.45,.159,o],[.094,1.57,.017,h],[.126,1.475,.057,c],[.155,1.38,.063,l],[.199,1.354,.021,f],[.12,1.312,.047,u],[.083,1.288,.016,d]])p(O,new Dt(B,D,8,64),T,1.52,N);for(let N=0;N<24;N++){let B=N*Math.PI/12;y(T+1.459*Math.cos(B),1.52+1.459*Math.sin(B),.182,.032)}}for(let b of[-1,1]){m.makeRotationY(-b*Math.PI/2).setPosition(b*8,0,0),v(r,-7.6*b,3.15,-.12,.8,6.3,.24),v(r,-.13*b,3.15,-.12,8.26,6.3,.24),v(r,-5.73*b,4.635,-.12,2.96,3.33,.24),v(r,-5.73*b,.052,-.12,2.96,.104,.24),S(b);for(let E=0;E<5;E++){let T=(-3.38+E*1.635)*b;for(let[P,F]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){v(P===1.954?l:o,T,P,.032,1.607,F,.06,!0);for(let L of[-1,1])y(T+L*.733,P+F*.5-.077,.062,.018)}for(let P=0;P<7;P++)v(r,T,3.435+P*.085,.071,1.258,.047,.025);v(c,T,.68,.081,1.58,.022,.043);for(let P of[-1,1])R(u,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([L,I])=>[T+P*L,I]),.063,.014);v(r,T,.319,.082,.8,.14,.04),v(d,T,.319,.114,.615,.049,.032)}for(let E of[3.18,4.22,4.37,5.65])v(o,-2*b,E,.083,12,.128,.177),v(E===4.37?h:c,-2*b,E,.18,12,.031,.029);for(let E=0;E<8;E++){let T=(-7.25+E*1.5)*b;v(l,T,4.98,.093,1.454,1.02,.144,!0),v(u,T,4.55,.18,1.36,.071,.064),v(h,T,4.545,.222,.64,.019,.027),C(c,T,5.03,.166,.37,.347,.013);for(let P of[-1,1])R(u,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([L,I])=>[T+P*L,5.03+I]),.166,.016)}}m.identity(),v(o,0,5.914,4,16,.828,.33);for(let b of[-1,1]){v(r,b*6.25,2.75,4,3.5,5.5,.33);for(let E=0;E<3;E++){let T=b*(5.25+E*1.07);v(a,T,2.742,3.796,1.049,5.457,.089,!0),v(l,T,2.82,3.721,.916,4.76,.086,!0),v(c,T,.467,3.659,.896,.043,.039);for(let P=0;P<9;P++)v(r,T,4.21+P*.089,3.661,.747,.049,.053);v(r,T,2.8,3.656,.14,1.56,.048),v(d,T,2.8,3.62,.054,1.308,.038)}}w(3.94,4.94,4,.57),_(4,3.94,4.94,.584,.49);for(let b=-4;b<=4;b++)v(r,b*.87,5.995,3.8,.837,.24,.109),v(b===0?d:g,b*.87,5.995,3.73,.61,.033,.042);for(let[b,E,T]of[[.99,.038,c],[.923,.016,u],[.48,.017,a]])M(T,[-7.78,b,-7.35],[7.78,b,-7.35],E,24);for(let b=-5;b<=5;b++){let E=b*1.516;M(o,[E,0,-7.35],[E,.982,-7.35],.035);for(let[T,P,F,L]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,c],[.86,.11,.047,u]])M(L,[E,T,-7.35],[E,T+P,-7.35],F,12);M(u,[E-.058,.99,-7.35],[E+.058,.99,-7.35],.048,18);for(let T of[-1,1])M(c,[E+T*.046,.99,-7.35],[E+T*.067,.99,-7.35],.052,20)}for(let[b,E]of t){let T=Et(E),P=new Ee(T,b);P.name="Gallery \u2022 "+b.color.getHexString(),e.add(P);for(let F of E)F.dispose()}return i.add(e),e}function C_(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=u=>u*u*(3-2*u),o=u=>Math.min(255,Math.max(0,Math.round(u*255))),a=new Float32Array(512),l=new Uint16Array(512);for(let u=4,h=.23;u<=512;u*=2,h*=.74){let f=new Float32Array(u*u);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let g=d*u/512;l[d]=Math.floor(g),a[d]=r(g-l[d])}for(let d=0;d<512;++d){let g=l[d]*u,x=(g+u)%f.length,m=a[d];for(let p=0;p<512;++p){let v=l[p],M=v+1&u-1,y=a[p],_=f[g+v]*(1-y)+f[g+M]*y,w=f[x+v]*(1-y)+f[x+M]*y;e[d*512+p]+=h*(_+(w-_)*m)}}}for(let u=0;u<e.length;++u){t[u*4]=o(e[u]+.5);let h=u+41&511,f=Math.floor(u/512)+173&511;t[u*4+1]=o(e[f*512+h]+.5),t[u*4+2]=o(s()),t[u*4+3]=o(s())}let c=new Tt(t,512,512);return c.wrapS=c.wrapT=mt,c.magFilter=dt,c.minFilter=gt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var I_=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,P_=`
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
`;function $l(i){let e={weather:{value:C_()},seconds:{value:0}},t=new Ee(new ht(2,2),new bt({uniforms:e,vertexShader:I_,fragmentShader:P_,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}var Ri=Math.PI,jl=V;function fm(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let l=i?0:31*s();for(let c=0;c<256;c++){let u=255-l-18*s();if(i){let f=1/0,d=1/0,g=c/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[v,M]=r[(m&7)+8*(p&7)],y=(g-m-v)**2+(x-p-M)**2;y<f?(d=f,f=y):y<d&&(d=y)}u-=Math.max(0,1-19*(d-f))*43}let h=4*(a*256+c);t[h]=t[h+1]=t[h+2]=u,t[h+3]=255}}let o=new Tt(t,256,256);return o.wrapS=o.wrapT=mt,o.generateMipmaps=!0,o.minFilter=gt,o.magFilter=dt,o.anisotropy=4,o.needsUpdate=!0,o}function pm(i,e,t,n){let s=[],r=[];i.forEach((a,l)=>{for(let c=0;c<=e;c++)if(s.push(...t(a,c/e)),c&&l){let u=l*(e+1)+c,h=u-e-2;n?r.push(h,u,h+1,h,u-1,u):r.push(h,h+1,u,h,u,u-1)}});let o=new $e;return o.setAttribute("position",new Ae(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function mm(i){let e=new Map,t=fm(!1),n=fm(!0),s=(I,N,B,D=t)=>new Ue({color:I,metalness:N,roughness:B,map:D,roughnessMap:D}),r=(I,N)=>new Ue({color:I,emissive:I,emissiveIntensity:N}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),l=s(1055013,.37,.49),c=s(3358805,.58,.38),u=s(10132386,.65,.31),h=s(15245646,.64,.27),f=s(9654567,.61,.35),d=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),v=r(16737074,1);function M(I,N,B=0,D=0,O=0,Y){let H=N.index?N.toNonIndexed():N;if(Y&&H.applyMatrix4(new Qe().makeRotationFromEuler(new On(...Y))),H.translate(B,D,O),!I.map)H.deleteAttribute("uv");else if(I.map===n||I.map===t){let W=H.attributes.position,Z=new Float32Array(2*W.count);for(let X=0;X<W.count;X++)Z[2*X]=W.getX(X)+.73*W.getZ(X),Z[2*X+1]=W.getY(X)+.53*W.getZ(X);H.setAttribute("uv",new tt(Z,2))}e.has(I)||e.set(I,[]),e.get(I).push(H)}function y(){for(let[I,N]of e){let B=new Ee(Et(N),I);B.name="Hangar",i.add(B);for(let D of N)D.dispose()}e.clear()}function _(I,N,B,D,O,Y,H,W=0,Z){M(I,W?new In(O,Y,H,1,W):new Ke(O,Y,H),N,B,D,Z)}function w(I,N,B,D,O,Y,H="y",W=O){let Z=O<.035?8:O<.1?14:28;M(I,new lt(W,O,Y,Z),N,B,D,H==="x"?[0,0,-Ri/2]:H==="z"?[Ri/2,0,0]:null)}function R(I,N,B,D=16){let O=new zn(N.map(Y=>new jl(...Y)));M(I,new $n(O,D,B,8))}function C(I,N,B,D){let O=new jl(...N),Y=new jl(...B),H=O.clone().lerp(Y,.5),W=new lt(D,D,O.distanceTo(Y),8);W.applyQuaternion(new Yt().setFromUnitVectors(new jl(0,1,0),Y.sub(O).normalize())),M(I,W,H.x,H.y,H.z)}function A(I,N,B,D,O,Y){let H=new Lt(N.map(([W,Z])=>new he(W,Z)));M(I,new jt(H,{depth:B,bevelSize:D,bevelThickness:D,bevelSegments:1}),...O,Y)}function S(I,N,B,D,O,Y){let H=document.createElement("canvas");H.width=1024,H.height=160;let W=H.getContext("2d");if(!W)return;W.fillStyle="#0a1a30",W.fillRect(0,0,1024,160),W.strokeStyle="#dca562",W.lineWidth=5,W.strokeRect(10,10,1004,140),W.font="600 92px sans-serif",W.textAlign="center",W.fillStyle="#ffe4b5",W.fillText(I,512,114,904);let Z=new un(H);Z.colorSpace=_t,Z.anisotropy=4,M(new st({map:Z}),new ht(O,Y),N,B,D,[0,Ri,0])}let b=document.createElement("canvas");b.width=b.height=128;let E=b.getContext("2d");if(E){let I=E.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"#000000ea"),I.addColorStop(.55,"#00000095"),I.addColorStop(1,"#00000000"),E.fillStyle=I,E.fillRect(0,0,128,128);let N=new st({map:new un(b),transparent:!0,depthWrite:!1});for(let[B,D,O,Y]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])M(N,new ht(O,Y),B,.016,D,[-Ri/2,0,0])}let T=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],P=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],F=P.map(([I,N,B,D,O])=>[.94*I,N-.545,B+(D-B)*.235,D-.1*(D-B),O*.83]);for(let I of[-1,1]){[[g,16],[h,1],[a,9],[h,1],[o,12],[h,1],[o,15]].forEach(([B,D],O)=>{M(B,pm(T,D,([Y,H,W,Z,X,J],q)=>{let Q=[0,X,X+.035,J,J+.034,1.65,1.695,Ri],ie=He.lerp(Q[O],Q[O+1],q);return[I*W*Math.sin(ie),H+Z*Math.cos(ie),Y]},I>0))});for(let[B,D]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let W=function(Z,X,J,q,Q,ie,pe,be=0){_(Z,I*(Y+X*Math.cos(H)-J*Math.sin(H)),2.296+J*Math.cos(H)+X*Math.sin(H),B+q,Q,ie,pe,be,[0,0,I*H])},O=Math.asin(.456/D),Y=1.2*Math.cos(O),H=Math.atan(1.2*Math.tan(O)/D);W(h,-.018,0,0,.105,.217,.475,.052),W(g,.006,0,0,.086,.185,.438,.042),W(m,.052,-.047,0,.009,.018,.194),W(f,.054,0,-.11,.012,.173,.015)}for(let B of[P,F]){let D=[0,.35,2.83,3.49,5.9,2*Ri];[h,o,h,a,h].forEach((O,Y)=>{M(O,pm(B,Y===1||Y===3?16:3,([H,W,Z,X,J],q)=>{let Q=He.lerp(D[Y],D[Y+1],q);return[I*H,W+J*Math.sin(Q),(Z+X-(X-Z)*Math.cos(Q))/2]},I<0))})}for(let[B,D,O,Y,H,W,Z]of[[a,1.438,10.751,1.71,.437,2.406,.204],[h,1.44,9.57,1.62,.294,.235,.113],[l,1.44,9.496,1.559,.24,.126,.058],[c,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[h,1.44,11.94,1.493,.328,.229,.095],[l,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])_(B,2.03*I,D,O,Y,H,W,Z);for(let B=0;B<5;B++)_(f,2.883*I,1.416,10.26+B*.174,.024,.199,.075,.011,[.25,0,0]);_(I>0?x:v,I*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[I,N]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){w(u,I,.77,N,.066,.93),w(c,I,.84,N,.109,.42),w(h,I,.65,N,.115,.075),C(c,[I,.38,N],[I*.83,1.2,N+.55],.058);for(let B of[-1,1])w(d,I+B*.149,.255,N,.255,.15,"x"),w(u,I+B*.226,.255,N,.147,.024,"x"),w(c,I+B*.247,.255,N,.07,.03,"x"),_(h,I,.085,N+B*.29,.52,.15,.16,.03)}_(a,0,.098,7.29,.91,.18,.32,.046),_(m,0,.122,7.12,.54,.04,.02);for(let I of[-1,1])C(h,[I*.36,.11,7.32],[I*.31,.35,7.76],.057),w(c,I*.31,.28,7.76,.12,.113,"x");let L=4.6;_(c,L,.452,6.664,1.492,.216,.926,.067),_(f,L,.564,6.662,1.37,.071,.879,.026),_(l,L,.916,6.646,1.263,.762,.86,.12),_(o,L,.914,6.681,1.39,.718,.824,.125),_(a,L,.968,6.617,.817,.792,.898,.094),_(h,L,1.298,6.577,.813,.078,.86,.035),_(o,L,1.341,6.576,.817,.113,.871,.054),_(l,L,1.164,6.174,.793,.281,.177,.056),_(c,L,1.168,6.077,.279,.23,.041,.02),_(d,L,1.168,6.052,.24,.191,.021);for(let I=-2;I<=2;I++)_(f,L,1.168+I*.034,6.037,.236,.011,.018);_(h,L,.918,6.155,.626,.211,.072,.029),_(l,L,.918,6.111,.589,.178,.043,.02),S("TUG   /   02",L,1.342,6.137,.523,.083);for(let I of[-.068,0,.068])w(x,L+I,.921,6.083,.015,.029,"z");for(let[I,N,B,D]of[[f,1.403,.314,.052],[h,1.432,.289,.046],[c,1.477,.269,.081],[h,1.52,.23,.015],[l,1.53,.203,.016],[u,1.54,.167,.014],[h,1.557,.073,.036],[v,1.58,.05,.018]])w(I,L,N,6.51,B,D);for(let I=0;I<12;I++){let N=I*Ri/6;w(f,L+.247*Math.cos(N),1.519,6.51+.247*Math.sin(N),.013,.012)}R(h,[[L-.35,1.313,6.972],[L-.34,1.507,6.972],[L-.25,1.546,6.972],[L+.25,1.546,6.972],[L+.34,1.507,6.972],[L+.35,1.313,6.972]],.025,24),_(c,L,1.394,6.915,.442,.149,.16,.052);for(let I of[-1,1]){let N=L+I*.552;for(let O of[6.352,6.928]){w(d,N,.189,O,.189,.157,"x");for(let Y of[-1,1])w(l,N+Y*.08,.189,O,.16,.019,"x"),w(h,N+Y*.093,.189,O,.125,.012,"x"),w(c,N+Y*.102,.189,O,.107,.012,"x");for(let Y=0;Y<16;Y++){let H=Y*Ri/8;_(c,N,.189+.188*Math.cos(H),O+.188*Math.sin(H),.147,.007,.011,0,[H,0,0])}C(h,[N+I*.12,.192,O],[N+I*.12,.36,O+.06],.041),w(f,N+I*.13,.189,O,.061,.06,"x"),w(h,N+I*.165,.189,O,.039,.019,"x"),_(c,N,.451,O,.433,.222,.383,.051),w(h,N+I*.174,.576,O,.03,.031)}_(f,L+I*.695,.931,6.7,.04,.453,.611,.02),_(o,L+I*.713,.931,6.7,.034,.427,.582,.016),_(h,L+I*.731,.961,6.71,.026,.289,.422,.012),_(d,L+I*.746,.961,6.71,.009,.251,.384);for(let O=-4;O<=4;O++)_(f,L+I*.751,.961,6.71+.04*O,.014,.243,.014);for(let O of[6.36,6.931])w(f,N,1.266,O,.049,.072),w(h,N,1.309,O,.043,.025);R(h,[[N,1.29,6.36],[N,1.414,6.383],[N,1.451,6.462],[N,1.451,6.835],[N,1.414,6.915],[N,1.29,6.931]],.026,24),R(d,[[L+I*.144,1.407,6.866],[L+I*.254,1.46,6.821],[L+I*.429,1.407,6.666],[N,1.34,6.465],[N,1.257,6.457]],.036),w(h,N,1.289,6.457,.049,.045);let B=L+I*.268;_(f,B,1.166,6.075,.222,.21,.109,.051),_(h,B,1.166,6.04,.207,.196,.083,.04),_(m,B,1.166,6.001,.167,.153,.048,.023),_(p,B,1.166,5.978,.125,.108,.008);for(let O of[-1,1])_(f,B+O*.036,1.166,5.968,.007,.16,.012),_(f,B,1.166+O*.032,5.968,.17,.007,.012);let D=L+I*.533;for(let[O,Y,H,W]of[[l,6.271,.176,.14],[h,6.2,.161,.062],[c,6.157,.138,.077],[f,6.116,.13,.024],[u,6.051,.101,.131],[h,5.998,.116,.044]])w(O,D,.956,Y,H,W,"z");R(d,[[D+I*.084,1.1,6.267],[D+I*.091,1.118,6.123],[D+I*.049,1.076,5.956],[D,1.02,5.953]],.019),w(c,D-I*.067,.956,5.954,.098,.299,"x"),w(h,D+I*.09,.956,5.954,.078,.038,"x"),w(l,D+I*.115,.956,5.954,.056,.025,"x");for(let O of[-1,1]){A(u,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([H,W])=>[-I*H,O*W]),.096,.009,[D,.956,5.891]);for(let[H,W]of[[.202,.078],[.349,.111]])w(f,D-I*H,.956+O*W,5.879,.017,.014,"z");for(let H=0;H<4;H++)_(l,D-I*(.263+.027*H),.956+O*.077,5.937,.021,.033,.093)}}_(c,-6,.121,6.6,1.58,.23,1.39,.04);for(let I of[-6.49,-6,-5.51]){for(let B of[6.32,6.88]){w(a,I,.971,B,.211,1.48),w(o,I,1.69,B,.212,.211,"y",.085),w(h,I,1.851,B,.062,.167),w(u,I,1.169,B,.215,.49);for(let D of[.53,1.56])w(h,I,D,B,.222,.083);w(c,I,1.93,B,.041,.32)}w(c,I,2.08,6.6,.045,.64,"z"),w(h,I,1.81,6.158,.128,.165,"z"),w(o,I,1.81,6.071,.089,.016,"z"),w(l,I,1.81,6.078,.109,.017,"z");for(let B=-3;B<=3;B++){let D=B*Ri/5;_(f,I-.073*Math.sin(D),1.81+.073*Math.cos(D),6.061,.006,.017,.007,0,[0,0,D])}let N=.43+(I+6)*.88;_(a,I-.033*Math.sin(N),1.81+.033*Math.cos(N),6.055,.009,.071,.009,0,[0,0,N]),w(h,I,1.81,6.05,.014,.017,"z"),R(f,[[I,1.81,6.18],[I,2.011,6.19],[I,2.08,6.32]],.034,9),_(l,I,1.061,6.108,.12,.241,.04,.018),_(x,I,1.061,6.084,.078,.171,.015)}w(h,-6,2.08,6.6,.054,1.39,"x");for(let I of[-6.747,-5.253]){for(let N of[5.96,7.24])_(c,I,1.182,N,.082,2.122,.087);_(c,I,2.232,6.6,.09,.087,1.36),_(h,I,1.29,6.6,.09,.083,1.34);for(let N of[.44,1.34,2.23])w(h,I,N,5.921,.04,.032,"z")}for(let I of[.44,1.34,2.23])_(c,-6,I,5.96,1.52,.091,.086);_(m,-6,2.224,5.913,1.19,.025,.009),S("FUEL   /   06",-6,1.344,5.911,1.23,.2),y(),_(l,0,3.15,14.08,16,6.3,.18),_(l,0,6.39,9,16,.18,10);for(let I of[-1,1]){_(l,I*8.09,3.15,9,.18,6.3,10),_(c,I*7.894,.226,9,.204,.452,10),_(h,I*7.788,.429,9,.037,.043,10),_(a,I*7.949,2.16,9,.079,3.235,10);for(let B=0;B<5;B++){let D=5+B*2;_(f,I*7.787,.241,D,.053,.159,.769),_(m,I*7.759,.241,D,.018,.087,.641);for(let Z of[.684,.952])w(h,I*7.808,Z,D,.015,2,"z");for(let Z of[-1,1])w(h,I*7.808,.703,D+Z*.496,.017,.509),_(l,I*7.868,2.196,D+Z*.608,.072,3.071,.117);_(c,I*7.849,1.857,D,.097,.978,.186,.042),_(f,I*7.789,1.857,D,.048,.9,.134),_(m,I*7.762,1.857,D,.022,.762,.055),_(c,I*7.591,3.184,D,.794,.141,1.461,.053),_(h,I*7.192,3.215,D,.028,.033,1.333),_(m,I*7.19,3.151,D,.027,.052,.321);for(let Z of[3.4,3.551])w(f,I*7.226,Z,D,.016,1.335,"z");for(let Z of[-.66,0,.66])w(h,I*7.226,3.4,D+Z,.017,.316);_(c,I*4,6.222,D,7.91,.147,1.932);for(let Z of[1.31,3.13,5.23])_(l,I*Z,6.038,D,.236,.239,2);let O=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],Y=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],H=O.concat(Y.reverse()).map(([Z,X])=>[I*Z,X]),W=D+.785;A(c,H,.144,.01,[0,0,W]);for(let Z=1;Z<O.length;Z++){let[X,J]=O[Z-1],[q,Q]=O[Z];C(h,[I*X,J,W],[I*q,Q,W],.029),Z===5&&C(m,[I*X,J,W-.027],[I*q,Q,W-.027],.009)}}_(a,I*3.03,2.801,13.967,6.018,5.591,.098);for(let B=0;B<15;B++)_(l,I*(.274+B*.388),2.638,13.901,.369,5.261,.06);_(h,I*.103,2.656,13.843,.047,5.291,.059),_(c,I*6.095,2.768,13.882,.244,5.478,.179),_(m,I*6.041,2.138,13.784,.031,4.21,.031);let N=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let B=1;B<N.length;B++){let[D,O]=N[B-1],[Y,H]=N[B];C(f,[I*D,O,13.836],[I*Y,H,13.836],.047),C(h,[I*D,O,13.792],[I*Y,H,13.792],.014)}_(h,I*3.5,.336,13.835,6.943,.053,.071);for(let B of[1.241,3.071,4.958,6.992])_(f,I*B,.177,13.846,.671,.134,.126),_(m,I*B,.177,13.781,.563,.073,.032)}for(let I of[-1.13,0,1.13]){let N=Array.from({length:16},(B,D)=>{let O=D%2?.397:.521;return[I+O*Math.cos(D*Ri/8),5.377+O*Math.sin(D*Ri/8),13.753]});for(let B=0;B<16;B++)C(h,N[B],N[(B+1)%16],.032)}return _(a,0,5.363,13.888,3.527,1.077,.18),_(f,0,4.547,13.838,3.291,.563,.149,.045),S("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),y(),{update(I){v.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(I*4),6)}}}var L_={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},D_=["EARLY","MIDDLE","LATE"],sd="#89f8f2",gm="#ffc26d";function U_(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),n=4889;for(let r=0;r<t.data.length;r+=4){n=Math.imul(1664525,n)+1013904223>>>0;let o=(n>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new un(i);return s.wrapS=s.wrapT=mt,s.colorSpace=_t,s.anisotropy=4,s}function F_(i){let e=document.createElement("canvas");e.width=1200,e.height=i?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let n=new un(e);n.colorSpace=_t,n.anisotropy=4;let s=new st({map:n,toneMapped:!1}),r=new Ee(new ht(1.16,i?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(c,u,h,f,d,g){t.fillStyle=d,t.font="bold "+f+"px Menlo, Consolas, monospace",t.fillText(c,u,h,g)}function l(c,u,h,f){let d=u?gm:sd,g=u?"ACTIVE":"STANDBY",x=u?L_[h.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=d,t.fillRect(0,0,13,e.height),i){a(c,40,77,66,"#edfaff",285),a(g,40,146,58,d,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(x,390,121,90,d,783),n.needsUpdate=!0;return}if(a(c,48,105,90,"#edffff",760),a(g,866,88,62,d,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),f)f.forEach((m,p)=>{let v=48+567*p;a((p?"R":"L")+" / "+D_[h.row]+"  #"+m.seq,v,216,49,sd,520);let M=c==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(M,v,313,79,"#e9f6f6",516)});else{a(x,48,245,85,d,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":d,t.fillRect(50+31*m,305,16,9)}n.needsUpdate=!0}return{mesh:r,paint:l}}function xm(i){let e=(b,E=.45,T=.38)=>new Ue({color:b,metalness:E,roughness:T}),t=e(15850172,.18,.25),n=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),l=new Ue({map:U_(),metalness:.29,roughness:.28}),c=(b,E)=>new st({color:new Ie(b).multiplyScalar(E),toneMapped:!1}),u=c(sd,1.15),h=c(gm,1.95),f=c(16755526,1.4),d=new Map;function g(b,E,T,P,F,L){if(T===l){let{position:N,uv:B}=E.attributes;for(let D=0;D<N.count;D++)B.setXY(D,N.getX(D)/.42,N.getY(D)/.42)}let I=E.index?E.toNonIndexed():E;I!==E&&E.dispose(),I.translate(P,F,L).applyMatrix4(b),d.has(T)||d.set(T,[]),d.get(T).push(I)}function x(b,E,T,P,F,L,I,N,B=0){g(b,B?new In(L,I,N,B>.025?2:1,B):new Ke(L,I,N),E,T,P,F)}function m(b,E,T,P,F,L,I){let N=new lt(L,L,I,L>.08?48:20);g(b,N.rotateX(Math.PI/2),E,T,P,F)}function p(b,E,T,P,F,L,I){g(b,new Dt(L,I,6,L>.08?48:24),E,T,P,F)}function v(b,E,T,P,F){return E.position.set(T,P,F),E.applyMatrix4(b),i.add(E),E}function M(b){x(b,a,0,.029,0,1.66,.058,.546,.025),x(b,o,0,.069,0,1.61,.043,.518,.018),x(b,f,0,.091,0,1.55,.009,.493),x(b,s,0,.13,0,1.57,.07,.5,.029),x(b,n,0,.44,-.042,1.344,.607,.372,.069),x(b,a,0,.421,.144,.997,.398,.034,.014);for(let E=0;E<8;E++)x(b,s,0,.252+E*.047,.165,.964,.018,.023,.005);for(let E of[-1,1]){let T=E*.624;x(b,s,T,.432,-.01,.235,.566,.444,.079),x(b,o,T,.42,.2,.134,.476,.034,.017),x(b,a,T,.42,.215,.091,.45,.023,.01),x(b,r,T,.42,.224,.042,.424,.019,.008),x(b,f,T,.452,.234,.012,.234,.004);for(let P of[.198,.636])x(b,r,T,P,-.01,.245,.03,.465,.014)}x(b,a,0,.665,-.008,1.7,.055,.452,.024),x(b,o,0,.696,-.008,1.743,.029,.477,.014),x(b,s,0,.733,-.023,1.77,.065,.484,.031)}function y(b,E){let T=new Lt,P=E?-.4:-.298;T.moveTo(-.77,P),T.lineTo(.77,P),T.quadraticCurveTo(.873,P,.873,P+.109),E?(T.lineTo(.873,-.178),T.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),T.bezierCurveTo(.532,.34,.464,.397,.256,.397),T.lineTo(-.256,.397),T.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),T.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(T.lineTo(.873,.142),T.quadraticCurveTo(.873,.298,.716,.298),T.lineTo(-.716,.298),T.quadraticCurveTo(-.873,.298,-.873,.142)),T.lineTo(-.873,P+.109),T.quadraticCurveTo(-.873,P,-.77,P),T.closePath();let F=new jt(T,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:L}=F.attributes,I=b.elements[6],N=b.elements[5];for(let D=0;D<L.count;D++){let O=L.getY(D),Y=L.getZ(D)-.037;if(Y<-.02){let H=-(E?.265:.323)-O*I;L.setY(D,O+I*H),L.setZ(D,N*H)}else L.setZ(D,Y)}F.computeVertexNormals(),g(b,F,s,0,0,0);function B(D,O,Y,H,W){let Z=new jt(T,{curveSegments:8,depth:.006,bevelSize:W,bevelThickness:W,bevelSegments:2});g(b,Z.scale(O,Y,1),D,0,0,H)}B(o,1,1,-.005,.018),B(r,.976,.956,.008,.01),B(a,.946,.905,.019,.005),B(l,.926,.879,.024,.003)}function _(b){m(b,a,0,.024,.041,.144,.022),p(b,o,0,.024,.051,.133,.009),m(b,o,0,.024,.054,.131,.025),p(b,r,0,.024,.065,.126,.006),m(b,a,0,.024,.064,.108,.015),m(b,o,0,.024,.074,.101,.013),p(b,r,0,.024,.081,.094,.002);let T=[];for(let L=0;L<16;L++){let I=L*Math.PI/8,N=L%2?.029:.089;T.push([N*Math.sin(I),N*Math.cos(I),.082])}let P=[];for(let L=0;L<T.length;L++)P.push(0,0,.111,...T[(L+1)%T.length],...T[L]);let F=new $e;return F.setAttribute("position",new Ae(P,3)),F.setAttribute("uv",new Ae(new Float32Array(P.length/3*2),2)),F.computeVertexNormals(),g(b,F,r,0,.024,0),v(b,new Ee(new Dt(.114,.007,8,56),h),0,.024,.068)}function w(b){function E(T,P,F,L){let I=new lt(F,F,L,36).rotateZ(Math.PI/2);g(b,I,T,P,.221,.135)}E(t,0,.053,.54);for(let T of[-1,1]){let P=.31*T;x(b,a,P,.215,.041,.12,.166,.028,.013),x(b,o,P,.211,.088,.101,.14,.118,.033),E(o,P,.076,.102),E(r,T*.278,.082,.022),E(r,T*.331,.077,.041),E(s,T*.263,.065,.009),E(a,T*.355,.063,.017),E(r,T*.367,.058,.01),m(b,o,P,.221,.207,.015,.015),m(b,a,P,.221,.214,.007,.008);for(let[F,L]of[[.734,-.161],[.688,-.29],[.542,.087]])m(b,a,F*T,L,.035,.024,.009),m(b,r,F*T,L,.042,.019,.009),x(b,o,F*T,L,.047,.025,.004,.002)}}function R(b){function E(T,P,F,L,I,N=-.1){g(b,new lt(F,L,I,36),T,.69,P,N)}E(s,1.094,.074,.114,.41,-.139),E(o,1.286,.141,.072,.084),E(a,1.328,.155,.155,.019),E(f,1.339,.152,.152,.009),E(r,1.352,.164,.16,.018),E(s,1.37,.159,.164,.02)}function C(b,E,T,P){let F=b==="main",L=new Qe().makeTranslation(T,0,P),I=new Qe().makeRotationX(-.54).setPosition(T,1.016,P+(F?0:.058));M(L),y(I,F);let N=F?-.241:0,B=F?.174:.348;x(I,o,0,N,.034,1.245,B+.079,.023,.011),x(I,r,0,N,.043,1.222,B+.06,.018,.008),x(I,a,0,N,.05,1.207,B+.048,.021,.01);let D=F_(F);v(I,D.mesh,0,N,.061);let O;if(F)O=_(I),w(I),R(L);else{O=v(I,new Ee(new Ke(.36,.013,.006),u),0,.186,.062);for(let H of[-1,1]){let W=H*.715;for(let Z of[-1,1])m(I,r,W,Z*.207,.038,.012,.009);for(let Z of[-1,1])x(I,a,W+Z*.04,.088,.043,.07,.146,.024,.01),b==="gate"?(m(I,o,W+Z*.04,.07,.065,.027,.026),x(I,r,W+Z*.04,.097,.083,.023,.069,.022,.006)):x(I,t,W+Z*.04,.09,.063,.052,.102,.024,.008);for(let Z=0;Z<3;Z++)x(I,Z?s:r,W,-.044-Z*.054,.047,.133,.04,.028,.007)}}let Y=[];if(!F)for(let H of[-1,1]){let W=H*.406;x(L,s,W,1.305,-.169,.62,.359,.172,.038),x(L,n,W,1.373,-.136,.748,.339,.247,.075),x(L,o,W,1.373,-.037,.719,.325,.102,.049),x(L,r,W,1.373,-.008,.704,.308,.059,.029),x(L,a,W,1.373,.013,.679,.284,.031,.015);for(let Z of[-.291,.291])for(let X of[-.1,.1])m(L,o,W+Z,1.373+X,.03,.011,.008);if(b==="gate"){x(L,o,W,1.373,.034,.493,.024,.014),x(L,u,W,1.373,.042,.399,.004,.004);for(let Z of[-.199,0,.199]){let X=W+Z;m(L,s,X,1.373,.04,.066,.024),p(L,o,X,1.373,.051,.057,.006),m(L,a,X,1.373,.052,.042,.009),p(L,s,X,1.373,.057,.033,.003)}Y.push(v(L,new Ee(new lt(.062,.073,.043,32).rotateX(Math.PI/2),r),W,1.373,.077))}else x(L,s,W,1.377,.048,.516,.142,.056,.024),x(L,a,W,1.392,.071,.457,.074,.03,.01),x(L,r,W,1.307,.064,.533,.021,.092,.007),x(L,o,W,1.441,.078,.404,.012,.016,.005),x(L,u,W,1.441,.087,.256,.005,.003),Y.push(v(L,new Ee(new In(.348,.043,.105,2,.009),t),W,1.392,.103))}return(H,W,Z)=>{let X=b===Z,q=["trace","proof","contain","outcome","solved"].includes(H.scene)&&b!=="main"?W:null;D.paint(E,X,H,q),O.material=X?h:u,Y.forEach((Q,ie)=>{let pe=q?.[ie];if(b==="gate"){Q.visible=!!pe;let be=pe?.slot==="A"?-.199:pe?.slot==="B"?.199:0;Q.position.x=T+(ie?.406:-.406)+be}else Q.visible=pe?.receipt==="A"||pe?.receipt==="B"})}}let A=[C("main","01 MAIN",0,-.28),C("gate","02 GATE",-4,-5.28),C("archive","03 ARCHIVE",4,-5.28)];for(let[b,E]of d){i.add(new Ee(Et(E),b));for(let T of E)T.dispose()}d.clear();function S(b,E,T){for(let P of A)P(b,E,T)}return S({scene:"deck"},[],"main"),{update:S}}var Mo=Math.PI*2,Aa=(i,e,t)=>new V(i,e,t),us=(i,e=.54,t=.31)=>new Ue({color:i,metalness:e,roughness:t}),Ta=i=>new st({color:i,toneMapped:!1}),vm=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function rd(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function N_(i,e,t){let[n,s,r]=vm[e],o=[],a=[],l=[],c=[],u=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),h=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=u.length-1;for(let x=0;x<=f;x++){let m=x/f,p=rd(n,m),v=rd(s,m),M=rd(r,m),y=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let _=0;_<=d;_++){let w=u[_],R=_>10?-.16:.24,C=(v-M)*(R*Math.sin(Math.PI*w)-.11*w);t&&new Ie(h[_]).toArray(c,c.length);let A=o.length/3;if(o.push(i*p,He.lerp(v,M,w),y+C),a.push(m,w),x<f&&_<d){let S=A+d+1;l.push(A,A+1,S,S,A+1,S+1)}}}let g=new $e;return g.setAttribute("position",new Ae(o,3)),g.setAttribute("uv",new Ae(a,2)),t&&g.setAttribute("color",new Ae(c,3)),g.setIndex(l),g.computeVertexNormals(),g}function B_(){return new bt({transparent:!0,depthWrite:!1,side:an,forceSinglePass:!0,vertexShader:`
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
      }`})}function k_(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],l=new tt(new Float32Array(120*o.length*3),3);l.setUsage(hr);let c=[],u=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let v=c.length/3,M=v+o.length,y=new Ie(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));c.push(y.r,y.g,y.b),m<14&&p<o.length-1&&u.push(v,M,v+1,v+1,M,M+1)}let h=new $e;h.setIndex(u),h.setAttribute("position",l),h.setAttribute("color",new Ae(c,3)),h.boundingSphere=new oi(Aa(0,0,0),.36);let f=us(16777215,.61,.37);f.side=an,f.vertexColors=!0;let d=new Ee(h,f);d.position.set(e,t,.099),i.add(d);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:He.lerp(g,x,m);let p=0;for(let v=0;v<8;v++)for(let M=0;M<=14;M++){let y=He.lerp(g,.34,M/14),_=n*(2.5*(y-g)+.65*(y-.34));for(let w of o){let R=_+(v+w)*Mo/8;l.setXYZ(p++,y*Math.cos(R),y*Math.sin(R),.026*y*Math.sin(w*Math.PI))}}l.needsUpdate=!0,h.computeVertexNormals()}}function Ql(i,{exterior:e=!1}={}){let t=new je;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=us(15050586,.64,.25),s=us(16766352,.57,.24),r=us(861258,.38),o=us(730197,.29,.23),a=e?new Ue({vertexColors:!0,side:an,metalness:.39,roughness:.3}):B_(),l=us(11033639,.64,.27),c=us(2372426),u=us(530216),h=us(12364945,.45),f=Ta(9304319),d=Ta(16759637),g=Ta(4959187),x=new Map;function m(S,b,E,T,P,F=0,L=0){b.rotateX(L).rotateZ(F).translate(E,T,P),x.has(S)||x.set(S,[]),b.index||b.setIndex(Array.from({length:b.attributes.position.count},(I,N)=>N)),x.get(S).push(b)}let p=(S,b,E,T,...P)=>m(S,new Ke(b,E,T),...P),v=(S,b,E,T,P,F,L=!1)=>m(S,new Dt(b,E,6,b>.5?96:b>.2?64:20),T,P,F,0,L?Math.PI/2:0),M=(S,b,E,T)=>m(S,new lt(b,b,E,128),0,T,0);function y(S,b,E){let T=new zn(b);m(S,new $n(T,Math.max(4,b.length),E,5,!1),0,0,0)}function _(S,b,E,T,P){m(S,new jt(b,{depth:T,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,E)}if(!e){M(u,1.6,.085,.0425),M(n,1.571,.025,.095),M(c,1.54,.188,.201),M(n,1.552,.035,.311),M(r,1.523,.045,.35),M(u,1.42,.045,.369),M(c,1.025,.016,.397);for(let[b,E,T,P]of[[1.581,.009,.083,d],[1.539,.012,.26,u],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,n]])v(P,b,E,0,T,0,!0);for(let b=0;b<64;b++){let E=Mo*b/64,T=Math.sin(E),P=Math.cos(E),F=new Ke(.018,.008,b%4?.05:.175);m(b%4?c:n,F.rotateY(E),T*1.245,.393,P*1.245),!(b%4)&&(m(u,new Ke(.29,.122,.035).rotateY(E),T*1.54,.184,P*1.54),m(d,new Ke(.21,.028,.015).rotateY(E),T*1.56,.183,P*1.56))}M(r,.21,.044,.426),v(f,.144,.01,0,.45,0,!0),m(f,new lt(.007,.025,.185,16),0,.539,0);let S=Ta(7659519);S.transparent=!0,S.depthWrite=!1,S.opacity=.33,m(S,new lt(.004,.012,.632,12),0,.91,0),v(f,.974,.008,0,.417,0,!0),v(g,.484,.005,0,.419,0,!0),v(l,1.538,.014,0,.28,0,!0),v(s,1.52,.009,0,.365,0,!0)}function w(S,b,E,T,P=.004){let F=new Lt(b.map(([L,I])=>new he(L,I)));F.closePath(),_(S,F,E,T,P)}w(c,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),w(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),w(u,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),w(l,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),w(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),w(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let S of[-1,1]){w(S<0?h:c,[[0,1.27],[S*.045,1.782],[0,1.756]],.15,.014);for(let b=0;b<4;b++){let E=1.889+b*.084;y(b%2?n:s,[Aa(0,E-.044,.213),Aa(S*.052,E,.213),Aa(0,E+.044,.213)],.005),p(n,.062,.006,.009,S*.041,E,.212,S*.81)}}p(s,.008,.34,.009,0,2.016,.214);let R=[];for(let S of[-1,1]){let N=function(W,Z,X,J,q,Q){let ie=[[Z,J+Q],[Z+Q,J],[X-Q,J],[X,J+Q],[X,q-Q],[X-Q,q],[Z+Q,q],[Z,q-Q],[Z,J+Q]].map(([pe,be])=>new he(pe,be));m(W,new wi(ie,72),b,E,0,0,Math.PI/2)};for(let W=vm.length-1;W>=0;W--)m(a,N_(S,W,e),0,0,0);let b=S*.732,E=2.511,T=Math.atan(.57)*S,P=W=>1.867+.57*W,F=(W,Z,...X)=>w(W,Z.map(([J,q])=>[S*J,q]),...X);F(c,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),F(l,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),F(h,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,S*.267,2.17,.077,S*.384),p(u,.153,.05,.012,S*.267,2.17,.096,S*.384);for(let W=-3;W<=3;W++){let Z=.267+W*.019;p(s,.005,.044,.006,S*Z,2.17+(Z-.267)*.404,.105,-S*.36)}let L=Ta(8843263),I=(W,Z,X,J,q=0)=>p(W,1.712,Z,X,.84*S,P(.84)+q,J,T);I(u,.145,.098,-.038),I(l,.119,.029,.022),I(c,.096,.022,.046),I(r,.06,.01,.061),I(L,.025,.01,.071),I(s,.009,.013,.042,-.065);for(let W of[.263,.342,1.2,1.285])p(n,.028,.172,.103,S*W,P(W),-.034,T);for(let W of[-1,1]){let Z=b+W*.395;F(c,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([J,q])=>[.732+W*S*J,q]),-.102,.202),p(s,.018,.326,.013,Z+W*.008,E-.17,.108,W*.205);let X=(J,q,Q,ie)=>m(J,new lt(q,q,Q,24),Z,E,ie,0,Math.PI/2);X(l,.065,.263,.012),X(s,.053,.012,.151),X(c,.044,.014,.166),X(n,.026,.011,.18),v(s,.024,.004,Z,E,.187)}N(c,.314,.399,-.125,.105,.012),N(n,.305,.41,.104,.153,.008),N(o,.319,.385,.15,.174,.005),v(s,.402,.009,b,E,.154),v(l,.394,.008,b,E,.151),v(s,.385,.005,b,E,.171),v(n,.396,.013,b,E,-.113),v(s,.315,.007,b,E,.165),v(l,.313,.009,b,E,-.081);for(let W=0;W<16;W++){let Z=Mo*W/16,X=(pe,be)=>[b+Math.cos(pe)*be,E+Math.sin(pe)*be];p(n,.026,.031,.203,...X(Z,.397),-.004,Z),p(l,.014,.013,.19,...X(Z,.412),-.004,Z);let J=[];for(let pe=0;pe<=8;pe++){let be=pe/8;J.push(Aa(...X(Z+be*Mo/16,.347+.022*Math.sin(Math.PI*be)),.177))}if(y(n,J,.0026),W%2)continue;let[q,Q]=X(Z,.349),ie=[];for(let pe=0;pe<16;pe++){let be=Z+pe*Mo/16,G=pe%2?.012:.024;ie.push([q+G*Math.cos(be),Q+G*Math.sin(be)])}w(s,ie,.177,.005,0),p(o,.014,.014,.007,q,Q,.185,Z+Mo/8)}let B=1.471,D=P(B);p(u,.424,.207,.187,B*S,D,.022,T),p(n,.406,.192,.025,B*S,D,.129,T),p(c,.383,.164,.025,B*S,D,.148,T);for(let W of[-1,1]){let Z=W*.205;p(s,.022,.206,.176,B*S+Z*Math.cos(T),D+Z*Math.sin(T),.097,T)}let O=[];for(let W=0;W<3;W++){let Z=(W-1)*.123,X=B*S+Z*Math.cos(T),J=D+Z*Math.sin(T);if(p(u,.11,.139,.014,X,J,.166,T),W===2)continue;let q=new je;q.position.set(X,J,.185),q.rotation.z=T;let Q=new Ee(new Ke(.103,.129,.014),f);q.add(Q);let ie=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][W].map(([pe,be,G,te])=>new Ke(.013*Math.hypot(G-pe,te-be)+.01,.012,.006).rotateZ(Math.atan2(te-be,G-pe)).translate((pe+G-4)*.0065,(be+te-6)*.0065,.01));q.add(new Ee(Et(ie),u)),t.add(q),q.visible=!1,O.push(q)}p(n,.274,.092,.09,b,E-.395,.155);for(let W of[-.078,0,.078])p(n,.009,.049,.009,b+W,E-.395,.22);p(u,.25,.069,.024,b,E-.395,.209);let Y=new Ee(new Ke(.08,.057,.026),s);Y.position.set(b,E-.395,.23),t.add(Y);let H=new Ee(new Ke(.078,.044,.013),f);H.rotation.z=T,t.add(H),R.push({stamps:O,counter:Y,pulse:H,track:L,sign:S,x:b,railY:P,iris:k_(t,b,E,S)})}for(let[S,b]of x){let E=Et(b);t.add(new Ee(E,S));for(let T of b)T.dispose()}x.clear();let C=-1;function A(S,b,E){let T=C<0?1:1-Math.exp(-13*Math.max(0,S-C));C=S;let P=b.scene,F=P==="gate"||P==="trace"||P==="proof";for(let L=0;L<2;L++){let I=R[L],N=F?E?.[L]:null,B="",D="",O=!1,Y=!1;N?(D=N.slot,(N.receipt==="A"||N.receipt==="B")&&(B=N.receipt),O=N.receipt==="Empty"||/denied|blocked|suppressed/.test(N.label),Y=N.label==="B released"):P==="pair"||P==="extra"?(O=P==="extra"&&L===1,B="AB"):P==="queue"||P==="contain"?D="A":P==="comparison"?(O=L===1&&b.choice==="WITHDRAW",O||(B="A")):P==="outcome"?(D="A",O=b.policy==="SHUTDOWN",O||(B="A")):P==="solved"&&(B="B",D="B"),I.iris(O?.003:D==="A"&&!B?.145:.302,T),I.counter.position.x=I.x+(D==="A"?-.078:D==="B"?.078:0),I.track.color.setHex(O?16753477:D==="A"&&!B?16174726:8843263),I.pulse.visible=Y;let H=.185+S*.83%1*1.128;I.pulse.position.set(H*I.sign,I.railY(H),.084);for(let W=0;W<I.stamps.length;W++)I.stamps[W].visible=B.includes("AB"[W])}}return A(0,{scene:"deck"}),{update:A}}var bo=6.3,od=Math.PI*2;function O_(){return new bt({transparent:!0,depthWrite:!1,side:an,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function z_(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new un(i);return t.colorSpace=_t,t.anisotropy=4,new st({map:t,toneMapped:!1})}function H_(){return new bt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function V_(){let i=[],t=od/10;for(let n=0;n<10;n++){let s=new ht(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,l=r.getY(o)+.5,c=t*(n-1.025*a)+.78*(1-l)**2,u=.253+.146*l,h=.047+.037*l+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,u*Math.cos(c),u*Math.sin(c),h)}s.computeVertexNormals(),i.push(s)}return Et(i)}function ym(i){let e=new je;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(S,b,E,T=0,P=0,F=0){let L=new Ee(b,E);return L.position.set(T,P,F),S.add(L),L}let n=new Ue({color:2178138,metalness:.63,roughness:.26}),s=new Ue({color:264984,metalness:.49,roughness:.28}),r=new Ue({color:14524764,metalness:.69,roughness:.24}),o=new Ue({color:4982534,emissive:16721674}),a=new st({color:16758340,toneMapped:!1}),l=t(e,new ht(16,bo),O_(),0,0,-.05),c=new je;e.add(c),t(c,new Ke(16,.18,.092),s),t(c,new Ke(16,.018,.008),o,0,-.06,.05),t(c,new Ke(16,.014,.01),r,0,.079,.05);let u=[],h=[];for(let S=-8;S<8;S++){u.push(new Ke(.976,.094,.01).translate(S+.5,.022,.051));for(let b=0;b<3;b++)h.push(new Ke(.044,.06,.004).rotateZ(Math.sign(S+.5)*.44).translate(S+.41+b*.09,.022,.058))}t(c,Et(u),n),t(c,Et(h),a);let f=c.clone();e.add(f);let d=new je;t(d,new In(1.4,.63,.072,2,.036),r),t(d,new ht(1.348,.571),z_(),0,0,.037),d.position.set(-4.17,.86,0);let g=d.clone();g.position.x=-d.position.x,e.add(d,g);let x=new je;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([S,b])=>new he(S,b));t(x,new wi(m,80),s).rotation.x=Math.PI/2,t(x,new ts(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([S,b,E])=>new Dt(S,b,8,80).translate(0,0,E));t(x,Et(p),r),t(x,new Dt(.423,.007,6,80),o,0,0,.094),t(x,new lt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let v=new je;x.add(v);let M=[],y=[];for(let S=0;S<12;S++){let b=S*od/12;M.push(new Dt(.471,.008,6,9,.29).rotateZ(b+.117)),y.push(new da(.021).translate(.47,0,0).rotateZ(b))}t(x,Et(M),a,0,0,.087),t(x,Et(y),r,0,0,.088),t(v,V_(),n);let _=new Bt(.24,64,20,0,od,0,Math.PI/2);_.rotateX(Math.PI/2).scale(1,1,.52);let w=t(x,_,H_(),0,0,.077),R=0;function C(S,b,E){if(R=He.clamp(R+(E?1.18:-1.48)*b,0,1),e.visible=R>0,!e.visible)return;let T=He.smootherstep(R,0,1),P=bo*(1-T),F=Math.min(1,bo*T/.36);c.scale.y=f.scale.y=F,c.position.y=P+.09*F,f.position.y=bo-.09*F,l.position.y=bo-bo*T/2,l.scale.y=T;let L=He.smoothstep(T,.82,1);d.visible=g.visible=L>0,d.scale.y=g.scale.y=L,x.position.y=3.38+.047*Math.sin(S*1.8),x.scale.setScalar(He.smoothstep(T,.52,.77)),x.visible=T>.52,v.rotation.z=S*.17+(1-T)*3;let I=.15*(1+Math.cos(4*S))+(1-L)*Math.pow(Math.cos(10*R),4);w.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(S*1.36)),w.material.uniforms.flash.value=I,o.emissiveIntensity=1.05+I*1.65,l.material.uniforms.clock.value=S,l.material.uniforms.flash.value=I}function A(S){e.rotation.y=S?Math.PI:0}return{update:C,faceLab:A}}var _m=2*Math.PI;function G_(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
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
  `)}function W_(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(d){let g=1024/d,x=Float32Array.from({length:g*g},e);return(m,p)=>{let v=m/d,M=p/d,y=Math.floor(v),_=Math.floor(M),w=(y+1)%g,R=_*g,C=(_+1)%g*g,A=v-y,S=M-_,b=x[R+y]*(1-A)+x[R+w]*A,E=x[C+y]*(1-A)+x[C+w]*A;return b*(1-S)+E*S}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),l=new Uint8ClampedArray(a.length);for(let d=0;d<1024;d++){let g=e();for(let x=0;x<1024;x++){let m=4*(1024*d+x),p=Math.min(x%256,255-x%256),v=Math.min(d%256,255-d%256),M=o[(d>>8)*4+(x>>8)],y=n(x,d)+s(x,d)*.8,_=r(x,d)*4+e()*1.8+g,w=M*3+y*5+_,R=134+y*15+_*2,C=83+M*5+y*19+_*2,A=159,S=Math.min(p,v,p+v-4);S<=2&&(w=S<1?-27:S===1?-9:16,R=S<1?0:S===1?60:115,C=S<1?211:86,A=S<1?42:160),a[m]=23+w,a[m+1]=35+w,a[m+2]=51+w;let b=(p-12)**2+(v-12)**2;if(b<24){let E=b<11&&(v!==12||Math.abs(p-12)>2);a[m]=E?98:7,a[m+1]=E?73:13,a[m+2]=E?51:19,R=E?116:32,C=E?56:171}a[m+3]=l[m+3]=255,l[m]=R,l[m+1]=C,l[m+2]=A}}function c(d){let g=new Tt(new Uint8Array(d.buffer),1024,1024);return g.wrapS=g.wrapT=mt,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=dt,g.minFilter=gt,g.anisotropy=8,g.needsUpdate=!0,g}let u=c(a);u.colorSpace=_t;let h=c(l),f=new Ue({map:u,metalness:1,metalnessMap:h,roughness:1,roughnessMap:h,bumpMap:h,bumpScale:.42});return f.onBeforeCompile=G_,f}function X_(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(h,f){for(let d=0;d<h.length;d++){let g=h[Math.max(0,d-1)],x=h[Math.min(d+1,h.length-1)],m=x.x-g.x,p=x.y-g.y,v=.5*f/Math.hypot(m,p),M=h[d];for(let y of o){let _=t*.001-(n&&Math.abs(y)===1?7e-4:0),w=s.length/3,R=w-o.length;s.push(M.x+y*v*p,_,M.y-y*v*m),d>0&&y!==-1&&r.push(R-1,w-1,w,R-1,w,R)}}}let l=(h,f,d,g,x)=>a([new he(h,f),new he(d,g)],x);function c(h,f,d,g){let x=new eo(0,-1.6,h,f,d);a(x.getPoints(Math.ceil((d-f)*32)),g)}function u(){let h=new $e;h.setAttribute("position",new Ae(s,3)),h.setIndex(r),h.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let f=new Ee(h,e);f.receiveShadow=!0,i.add(f)}return{line:l,arc:c,ribbon:a,finish:u}}function q_(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new on(new ht().rotateX(-Math.PI/2),new st({map:new un(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,l,c],u)=>{r.setMatrixAt(u,new Qe().makeScale(l,1,c).setPosition(o,.007,a))}),i.add(r)}function Mm(i){let e=new je;e.name="Observatory deck",i.add(e);let t=new Ee(new ht(16,22).rotateX(-Math.PI/2),W_());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(v,M,y=0)=>new Ue({color:v,metalness:.64,roughness:M,emissive:v,emissiveIntensity:y}),s=(v,M=1)=>new st({color:new Ie(v).multiplyScalar(M)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(v,M,y)=>{let _=X_(e,v,M,y);return o.push(_),_},l=a(n(9130799,.3),1,!0),c=a(n(462360,.64),2),u=a(n(14389572,.24,.13),3,!0),h=a(n(2900308,.34),3,!0),f=a(n(3283730,.42),4),d=a(s(16751925,3.1),5),g=a(r.main,6),x=Math.PI/2+.34,m=Math.PI/2+_m-.34;l.arc(1.84,x,m,.102),c.arc(1.84,x,m,.074),u.arc(1.84,x,m,.046),u.arc(2.01,x,m,.017);for(let v=1;v<16;v++){let M=Math.PI/2+v*_m/16,y=v===1||v===15?.04:.065;d.arc(1.84,M-y,M+y,.022);for(let _ of[-.042,0,.042]){let w=M+_,R=_?1.965:1.906;u.line(R*Math.cos(w),-1.6+R*Math.sin(w),1.998*Math.cos(w),-1.6+1.998*Math.sin(w),_?.01:.017)}}for(let v of[-1,1]){let M=v*.31;l.line(M,.12,M,4.95,.164),c.line(M,.12,M,4.95,.14),u.line(M,.12,M,4.95,.102),f.line(M,.12,M,4.95,.052);for(let R=0;R<8;R++){let C=.14+R*.6;d.line(M,C,M,C+.56,.027),u.line(M+v*.061,C+.565,M+v*.061,C+.595,.008)}g.line(v*.145,.76,0,.63,.042),g.line(v*.42,1.66,v*.8,1.66,.046),c.line(v*.42,1.66,v*.8,1.66,.096);let y=a(v<0?r.gate:r.archive,6),_=new Ei;_.moveTo(v*.91,1.66),_.bezierCurveTo(v*2.18,1.66,v*2.64,1.32,v*2.64,.5),_.lineTo(v*2.64,-2.16),_.bezierCurveTo(v*2.64,-3.52,v*4,-3.4,v*4,-4.6);let w=_.getPoints(24);l.ribbon(w,.112),c.ribbon(w,.084),y.ribbon(w,.043);for(let R of[.33,-1.9])for(let C of[-1,1])y.line(v*2.64+C*.12,R,v*2.64,R-.115,.041);u.line(v*3.45,-4.63,v*4.55,-4.63,.034);for(let R of[-6,-3,0,3,9,12]){let C=v*6.95;l.line(C,R-.96,C,R+.96,.45),c.line(C,R-.93,C,R+.93,.39);for(let A=-11;A<=11;A++){let S=R+A*.08;h.line(C-.193,S,C+.193,S,.04)}}for(let R of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let C=v*(R<4?5.74:3.07);l.line(C,R-.81,C,R+.81,.21),c.line(C,R-.78,C,R+.78,.17),u.line(C,R-.68,C,R+.68,.09),f.line(C,R-.66,C,R+.66,.06),d.line(C,R-.64,C,R+.64,.031),u.line(C,R+.69,C,R+.75,.105)}u.line(v*2.77,4.32,v*2.77,13.95,.045);for(let R=0;R<18;R++){let C=4.5+R*.5;u.line(v*2.745,C,v*(R%4?2.65:2.4),C,.034)}for(let R of[4,8.35,12.6]){c.line(v*3.42,R,v*4.38,R,.24);for(let C=0;C<6;C++){let A=v*(3.49+C*.15);u.line(A,R-.095,A+v*.085,R+.095,.072)}d.line(v*3.45,R-.17,v*4.36,R-.17,.035)}}for(let v of o)v.finish();q_(e);function p(v){for(let M of["main","gate","archive"])r[M].color.setHex(M===v?8908781:3359568),M===v&&r[M].color.multiplyScalar(2)}return p(null),{setTarget:p}}var Mn=Math.PI,eh=3424336,Ci=1058889,gn=396825,bm=15784635,Ct=15904087,Dn=9982242,Ra=12173001;function th(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new un(n);return r.colorSpace=_t,r.anisotropy=4,r}function Y_(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*Mn),i.stroke(),i.rotate(Mn/2)}function Z_(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*Mn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(Mn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*Mn),i.fill()}}function Em(i){let e=new Ue({vertexColors:!0,metalness:.38,roughness:.32}),t=new Ue({vertexColors:!0,metalness:.65,roughness:.23}),n=th(256,256,Y_);n&&(n.wrapS=n.wrapT=mt,n.repeat.set(7,5));let s=new Ue({map:n,color:n?16777215:Ci,metalness:.32,roughness:.25}),r=new Ue({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Ue({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Ue({color:4759499,emissive:3525119,emissiveIntensity:1.5}),l=new Ue({color:16759393,emissive:16745998,emissiveIntensity:2.6}),c=[],u=new Map,h;function f(E,T,P,F,L,I=0,N=0){let B=E.index?E.toNonIndexed():E;B!==E&&E.dispose(),B.rotateX(I).rotateZ(N).translate(P,F,L);let D=T===Ct||T===Dn||T===Ra,O=T.isMaterial?T:D?t:e;if(O.vertexColors){let Y=new Ie(T),H=new Float32Array(B.attributes.position.count*3);for(let W=0;W<H.length;W+=3)Y.toArray(H,W);B.setAttribute("color",new tt(H,3))}u.has(O)||u.set(O,[]),u.get(O).push(B)}function d(E,T,P,F,L,I,N,B=0,D=0){f(B?new In(L,I,N,1,B):new Ke(L,I,N),E,T,P,F,0,D)}function g(E,T,P,F,L,I){f(new lt(L,L,I,L>.2?64:L<.04?12:32),E,T,P,F,Mn/2)}function x(E,T,P,F,L,I){f(new Dt(L,I,6,L>.25?80:32),E,T,P,F)}function m(E,T,P,F){let L=[];for(let B=0;B<=16;B++){let D=B*Mn/8,O=F*(B%2?.25:B%4?.73:1);L.push([O*Math.cos(D),O*Math.sin(D),0])}let I=[];for(let B=0;B<16;B++)I.push(0,0,F*.25,...L[B],...L[B+1]);let N=new $e;N.setAttribute("position",new Ae(I,3)),N.setAttribute("uv",new tt(new Float32Array(I.length/3*2),2)),N.computeVertexNormals(),f(N,Ct,E,T,P)}function p(E,T,P,F,L,I,N,B=!1){let D=Math.round(1024*L/F),O=th(1024,D,Y=>{Y.fillStyle=B?"#ffe8b9":"#061221",Y.fillRect(0,0,1024,D),Y.strokeStyle=B?"#7f4217":"#bf873e",Y.lineWidth=3,Y.strokeRect(8,8,1008,D-16),Y.fillStyle=B?"#152432":"#f5ead4",Y.font="bold "+Math.round(D*.42)+"px sans-serif",Y.fillText(I,38,D*.49,948),Y.fillStyle=B?"#8b3011":"#92f3ed",Y.font="bold "+Math.round(D*.23)+"px monospace",Y.fillText(N,40,D*.83,944)});O&&f(new ht(F,L),new st({map:O,toneMapped:!1}),E,T,P)}function v(E,T,P){h=new je,h.name=T,h.rotation.y=-E*Mn/2,h.position.set(E*7.96,0,-1),i.add(h),d(gn,0,1.48,.17,2.82,2.96,.34,.13),d(Ci,0,1.76,.32,2.68,2.26,.21,.1),d(gn,0,1.69,.411,2.48,1.98,.08,.04),f(new ht(2.42,1.92),s,0,1.73,.453),d(gn,0,.12,.53,2.68,.24,1.04,.065),d(Dn,0,.191,.545,2.71,.074,1.048,.025),d(Ci,0,.43,.56,2.73,.466,1.04,.07),d(eh,0,.71,.58,2.85,.13,1.116,.04),d(Ct,0,.719,1.141,2.77,.038,.018),d(l,0,.657,1.119,2.58,.011,.012),d(Ct,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,T,P),d(Ci,0,2.805,.51,2.83,.23,.94,.075),d(Dn,0,2.82,.976,2.69,.12,.029,.012),d(gn,0,2.82,.989,2.62,.08,.019),d(Ct,0,2.728,.965,2.68,.021,.028);for(let F=-2;F<=2;F++)d(l,F*.522,2.82,1,.403,.023,.013);for(let F of[-1,1]){let L=1.305*F;d(eh,L,1.73,.505,.196,1.936,.48,.052),d(Ct,L,1.73,.735,.148,1.914,.053,.026),d(Ci,L,1.73,.756,.117,1.893,.033,.016),d(Dn,L,1.73,.776,.047,1.39,.018),d(l,L,1.73,.787,.013,1.272,.01),d(Ct,1.203*F,1.73,.49,.032,1.932,.07),d(gn,F*1.154,.43,1.075,.235,.285,.023);for(let I=-2;I<=2;I++)d(eh,F*1.154,.43+I*.05,1.097,.211,.02,.03);for(let I of[.919,2.541])g(gn,L,I,.778,.097,.042),x(Ct,L,I,.8,.089,.01),m(L,I,.801,.074)}}function M(){for(let[E,T]of u){h.add(new Ee(Et(T),E));for(let P of T)P.dispose()}u.clear()}v(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),d(Dn,0,1.987,.493,2.308,1.17,.08,.039),d(Ci,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let y=1.935,_=1.496;for(let E of[-1,1]){let T=E*.637,P=E<0?.328:.245;g(gn,T,y,.589,.431,.068),x(Dn,T,y,.624,.418,.012),g(6500384,T,y,.674,P,.104);for(let Z=P-.014;Z>.126;Z-=.027)x(3742742,T,y,.726,Z,.003);x(Ct,T,y,.756,.389,.022),x(Ra,T,y,.762,.353,.009);for(let Z=0;Z<6;Z++){let X=Z*Mn/3+E*.28,J=-Math.sin(X),q=Math.cos(X);d(Ct,T+.24*J,y+.24*q,.75,.066,.296,.03,.012,X),d(Ci,T+.24*J,y+.24*q,.765,.038,.214,.009,0,X),g(bm,T+.389*J,y+.389*q,.778,.012,.009)}g(Dn,T,y,.754,.119,.063),g(Ci,T,y,.795,.098,.026),x(Ct,T,y,.807,.086,.009),m(T,y,.81,.071);let F=.365,L=.054,I=F-Math.abs(T),N=_-y,B=Math.atan2(N,I)+Math.acos((P-L)/Math.hypot(I,N)),D=T+E*P*Math.cos(B),O=y+P*Math.sin(B),Y=E*(F+L*Math.cos(B)),H=_+L*Math.sin(B);d(9848106,(D+Y)/2,(O+H)/2,.674,Math.hypot(D-Y,O-H),.009,.088,0,Math.atan2(H-O,Y-D)),g(Ra,E*F,_,.647,L,.18);let W=Mn/2+B;f(new lt(L+.004,L+.004,.088,12,1,!0,E<0?-W:0,W),9848106,E*F,_,.674,Mn/2),g(Ct,E*F,_,.743,.061,.018),g(gn,E*F,_,.755,.024,.009);for(let Z=0;Z<4;Z++)d(Z===3?l:a,E*(.91+Z*.052),1.513,.563,.033,.062,.018)}d(9848106,0,_-.058,.674,.73,.009,.088),d(gn,0,1.512,.67,.39,.139,.227,.02),d(Ct,0,1.512,.788,.29,.063,.021),d(gn,0,1.512,.799,.237,.029,.01),g(gn,0,y,.657,.195,.203),g(Dn,0,y,.768,.184,.083),x(Ct,0,y,.801,.172,.019),g(o,0,y,.865,.143,.142);for(let E of[.829,.877,.925])x(Ct,0,y,E,.144,.008);f(new Bt(.138,32,18).scale(1,1,.61),o,0,y,.932),x(l,0,y,.999,.084,.01),g(l,0,y,1.012,.042,.014),d(gn,-.21,.807,.785,1.68,.064,.613,.025),d(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let E of[-1,1]){let T=-.21+E*.622;d(Dn,T,1.114,.784,.107,.568,.564,.02),d(bm,T,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(gn,T,P,1.079,.026,.015),g(Ct,T,P,1.089,.018,.012),d(gn,T,P,1.096,.023,.005,.004,0,E*.68);d(Dn,-.21,1.114+E*.202,1.053,1.073,.024,.026,.01)}d(gn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),d(Dn,.899,.802,.712,.438,.054,.462,.02),d(Ci,.899,1.101,.712,.405,.572,.436,.035),g(gn,.899,1.197,.948,.137,.04),x(Ct,.899,1.197,.976,.115,.014);for(let E=-2;E<=2;E++)d(E===2?l:a,.899+E*.053,.925,.939,.032,.068,.02);for(let E of[-.039,.039])for(let T of[-.039,.039])g(Ra,.899+E,1.197+T,.98,.015,.028);M(),v(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let w=1.727;g(gn,0,w,.467,.931,.032);let R=th(1024,1024,Z_),C=new Ue({map:R,metalness:.18,roughness:.38,color:R?13886719:Ci});f(new bi(.912,96),C,0,w,.485),x(Dn,0,w,.488,.911,.028),x(Ct,0,w,.509,.919,.01),x(Ct,0,w,.493,.821,.009),x(a,0,w,.488,.807,.003);for(let E=0;E<60;E++){let T=E*Mn/30,P=-.857*Math.sin(T),F=w+.857*Math.cos(T);E%15===0?m(P,F,.488,.032):d(E%5?Ra:Ct,P,F,.493,.009,E%5?.026:.053,.013,0,T)}for(let E of[-1,1]){let T=E*1.109;d(Dn,T,w,.497,.088,1.691,.091,.028),d(Ct,T,w,.541,.031,1.598,.016);for(let P of[w-.768,w+.768])g(Dn,T,P,.573,.081,.098),g(Ci,T,P,.629,.065,.025),x(Ct,T,P,.643,.06,.007),m(T,P,.643,.049)}g(Dn,0,w,.531,.174,.09),x(Ct,0,w,.567,.167,.014),g(eh,0,w,.644,.093,.147);for(let E=0;E<16;E++){let T=E*Mn/8;d(Ct,-.143*Math.sin(T),w+.143*Math.cos(T),.607,.015,.074,.067,0,T)}x(Ct,0,w,.641,.16,.009),f(new Bt(.133,36,24),l,0,w,.8);let A=th(256,128,E=>{for(let T=0;T<128;T++){let P=.8+.13*Math.cos(.32*T)+.07*Math.sin(T*1.12);E.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",E.beginPath(),E.moveTo(0,135);for(let F=0;F<=256;F+=2){let L=F*Mn/128;E.lineTo(F,T+Math.sin(T*Mn/128)*(4*Math.sin(2*L)+2*Math.cos(5*L+T*.1)))}E.lineTo(256,135),E.fill()}});function S(E,T,P,F,L,I,N){let B=new Dt(1,.006/E,6,120);B.scale(E,T,E),f(B,Ct,0,w,.8,P);let D=new Ee(new Bt(F,32,20),new Ue({color:L,map:A,metalness:.19,roughness:.22}));if(F>.08){let O=new Ee(new ts(F*1.24,F*1.57,64),new Ue({color:Ct,metalness:.56,roughness:.29,side:an}));O.rotation.x=Mn/2,D.add(O);let Y=new Ee(new Dt(F*1.69,.003,6,64),O.material);O.add(Y),D.rotation.set(-.36,0,0,"ZXY")}h.add(D),c.push({planet:D,a:E,yRadius:T*Math.cos(P),depth:T*Math.sin(P),speed:I,phase:N,ringed:F>.08})}S(.315,.269,.33,.043,15631189,.65,.5),S(.528,.426,-.352,.062,5753832,.39,2.61),S(.77,.59,.257,.088,15840876,.21,4.16),S(1.012,.763,-.23,.057,12314592,.13,5.95),M();function b(E){for(let T of c){let P=T.phase+T.speed*E,F=Math.sin(P),L=Math.cos(P);T.planet.position.set(T.a*L,w+T.yRadius*F,.8+T.depth*F),T.ringed&&(T.planet.rotation.z=Math.atan2(T.a*F,T.yRadius*L)),T.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(E*2.2)}return b(0),{update:b}}var nh=1.9200000000000002,sh=1e-6,Mr=[];function pi(i,e,t,n){Mr.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}pi(-.9,.9,-.56,0);for(let i of[-1,1])pi(4*i-.9,4*i+.9,-5.56,-5),pi(7.4*i-.6,7.4*i+.6,-2.5,.5),pi(6.25*i-1.75,6.25*i+1.75,3.6,4.2);pi(-1.3,1.3,6.6,13.35);pi(-3.15,3.15,8.65,12.45);pi(-5,5,9.7,12.1);pi(3.8,5.4,5.85,7.15);pi(-6.8,-5.2,5.9,7.3);pi(-10,-7.75,4,15);pi(7.75,10,4,15);var Rm=Mr.length,Eo={port:!1,starboard:!1},rh;function cd(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");Eo[i]!==!!e&&(Eo[i]=!!e,Mr.length=Rm,(Eo.port||Eo.starboard)&&pi(Eo.port?-8:1.7,Eo.starboard?8:-1.7,-3.7,-3.7),rh=void 0)}var wm=-8+.32,Sm=8-.32,Tm=-7.35+.32,Am=13.75-.32;function ld(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<wm||i>Sm||e<Tm||e>Am)return 0;if(t&&(r=((t>0?Sm:wm)-i)/t,o=-Math.sign(t)),n){let d=((n>0?Am:Tm)-e)/n;d<r&&(r=d,o=0,a=-Math.sign(n))}for(let d=0;d<Mr.length;d++){let{l:g,r:x,n:m,f:p}=Mr[d];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let v=t?((t>0?g:x)-i)/t:-1/0,M=n?((n>0?m:p)-e)/n:-1/0,y=t?((t>0?x:g)-i)/t:1/0,_=n?((n>0?p:m)-e)/n:1/0,w=Math.max(v,M);w>=r||Math.min(y,_)<=Math.max(w,0)||(r=Math.max(0,w),o=v>=M?-Math.sign(t):0,a=v<M?-Math.sign(n):0)}let l=e+1.6,c=i*i+l*l-nh*nh;if(c<-1e-10)return 0;let u=i*t+l*n,h=t*t+n*n,f=u*u-h*c;if(u<0&&f>0){let d=Math.max(0,c/(-u+Math.sqrt(f)));d<r&&(r=d,o=(i+d*t)/nh,a=(l+d*n)/nh)}return s&&(s.x=o,s.z=a),r}function Vn(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&ld(i.x,i.z,t,n)>=1}function Cm(i){let e=Mr[Rm];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||ld(i.x,e.f+sh,0,0)===0?e.n-sh:e.f+sh)}var Ca={x:0,z:0};function Im(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Cm(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=ld(i.x,i.z,e,t,Ca),o=r>=1?1:Math.max(0,r-sh/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*Ca.x+t*Ca.z;e=(e-Ca.x*a)*(1-o),t=(t-Ca.z*a)*(1-o)}}}function _r(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function K_(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Vn(s,s)){for(let r of i){if(!Vn(s,r))continue;let o=_r(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of Mr)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function J_(i,e){if(Vn(i,e))return e;let t=rh??(rh=K_());for(let r of t)r.cost=Vn(r,e)?_r(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let l of t)!l.done&&l.cost<o&&(r=l,o=l.cost);if(!r)return n;r.done=!0;let a=o+_r(i,r);a<s&&Vn(i,r)&&(s=a,n=r);for(let l of r.edges)l.other.cost=Math.min(l.other.cost,o+l.length)}}var ad=[[1.04,null],[1.04,1.04],[.88,.91],[.84,.65],[1.04,.38],[.65,1.05],[.62,.85],[.72,.28],[.46,.83],[.7,.06],[.37,.71],[.32,.61]],ih=i=>Math.atan2(Math.sin(i),Math.cos(i));function Pm(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s=(i.userData??(i.userData={})).pilot={x:0,y:1.6,z:0,looking:!1},r,o,a,l=1,c,u=0,h,f=0,d=0;return function(x,m,p,v,M=1.78,y=1.12){if(!(x>0)||!Number.isFinite(x)||!Number.isFinite(p)||!Number.isFinite(m?.x)||!Number.isFinite(m.z))return 0;x=Math.min(x,.1),Cm(e);let _=r==null?0:Math.hypot(m.x-r,m.z-o);r=s.x=m.x,o=s.z=m.z;let w=_>x*.1;f=w?.22:Math.max(0,f-x);let R=_r(e,m),C=Math.atan2(m.x-e.x,m.z-e.z),A=Math.abs(ih(C-p)),S=Vn(m,e);s.looking=S&&R<3&&A<(s.looking?.49:.3),(a===void 0||_>1.2)&&(a=p,l=(e.x-m.x)*Math.cos(p)-(e.z-m.z)*Math.sin(p)<0?-1:1),d=A>Math.PI/2&&!w?d+x:0,!s.looking&&(w||d>.42)&&(a+=ih(p-a)*(1-Math.exp(-12*x)));let b=Math.cos(a),E=Math.sin(a),T=M<1,P=T?1.57:f?1.17:v?Math.max(y,1.35):y,F=1/0,L=l;for(let W=0;W<ad.length&&!(W*.32>=F);W++){let Z=T&&!W?Math.min(.92,Math.max(.4,M*1.05)):f&&!W?.88:ad[W][0];for(let X=0;X<2;X++){let J=X?-l:l,q=J*Z,Q=ad[W][1]??P;if(n.x=m.x+q*b-Q*E,n.z=m.z-q*E-Q*b,!Vn(m,n))continue;let ie=W*.32+(X?.68:0)+_r(e,n)*.28;ie<F&&(F=ie,L=J,t.x=n.x,t.z=n.z)}}l=L,F===1/0&&(t.x=m.x,t.z=m.z),s.looking&&!w&&R>.67&&R<1.72&&(t.x=e.x,t.z=e.z),u-=x,Vn(e,t)?c=t:(c===t||h!==rh||u<=0||c&&_r(e,c)<.02)&&(c=J_(e,t),u=.28,h=rh);let I=c?_r(e,c):0,N=c?c.x-e.x:0,B=c?c.z-e.z:0,D=c===t&&S?F===1/0?.75:w?.001:.035:0,O=0;if(I>D&&Vn(e,c)){let W=w&&_<.55?_/x:0;O=Math.min(4.6,(I-(F===1/0&&D?D:0))/x,c===t?I*8+W:4.6),e.x+=N*(O*x/I),e.z+=B*(O*x/I)}let Y=Math.atan2(m.x-e.x,m.z-e.z),H=O>.75?Math.atan2(N,B):Y;if(s.looking){let W=ih(Y-H);H=Y-Math.max(-1.18,Math.min(1.18,W))}return i.rotation.y+=ih(H-i.rotation.y)*(1-Math.exp(-10*x)),O}}function $_(i,e){let t=new Kl,n=new lo(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function j_(i){let e=new is(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new ns(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,l){let c=new ai(n,s,r);c.position.set(o,a,l),i.add(c)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function wo(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function Lm(i,e=!1){let t=new Gl({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Qc,t.toneMappingExposure=1.22,t.shadowMap.type=pa;let n=new Mi,s=new Gt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function l(){a||(a=!0,o?.dispose(),wo(n),r?.dispose(),t.dispose())}function c(u=e){e=u;let h=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(d/(h*f)));t.setDrawingBufferSize(h,f,g),s.aspect=h/f,s.fov=He.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let A=function(E,T){y.reset();let P=M.root.position,F=Math.cos(T),L=Math.sin(T);function I(D,O){let Y=E.x+D*F-O*L,H=E.z-D*L-O*F;return Vn(E,{x:Y,z:H})?(P.set(Y,0,H),!0):!1}let N=Math.min(1.04,s.aspect*1.05),B=s.aspect<1?1.57:1.52;if(!I(N,B)&&!I(-N,B))e:for(let D of[1.05,.78,.62])for(let O=0;O<24;O++){let Y=O*Math.PI/12;if(I(D*Math.cos(Y),-D*Math.sin(Y)))break e}M.root.rotation.y=Math.atan2(E.x-P.x,E.z-P.z),_=Pm(M.root)},S=function(E,T,P,F){w=E,R=T,C=!!F,C&&p.faceLab(w.scene==="contain"),h.setTarget(P??null),g.update(w,R,P??null)},b=function(E,T,P,F,L,I,N,B){if(a)return;let D=He.clamp(T,0,.1);s.position.set(P.x,1.6,P.z),s.rotation.set(L,F,0,"YXZ");let O=_(D,P,F,N,s.aspect,1.52);M.animate(E,D,O,N),y.update(E,D,B?0:I,!0);let Y=B?0:E;u.update(Y),x.update(Y),d.update(Y),v.update(Y),m.update(E,w,R),p.update(Y,B?1:D,C),o?o.draw(s,e):t.render(n,s)};c(),r=$_(t,e),n.environment=r.texture,n.environmentIntensity=.32,j_(n),dm(n);let u=$l(n),h=Mm(n),f=n.children.length,d=mm(n),g=xm(n),x=um(n),m=Ql(n),p=ym(n),v=Em(n),M=ql(n);for(let E of n.children.slice(f))E.traverse(T=>{T.isMesh&&T.material?.isMeshStandardMaterial&&!T.material.transparent&&(T.castShadow=!0)});n.traverse(E=>{E.material?.isMeshStandardMaterial&&(E.receiveShadow=!0)}),o=lm(t,n);let y=Xl(s),_,w={scene:"deck"},R=[],C=!1;return A(s.position,0),{render:b,configure:S,resize:c,interact:y.use,dispose:l,renderer:t,camera:s,resetVega:A,environment:r.texture}}catch(u){throw l(),u}}function Q_(i){let e=new is(16773338,4.65);e.position.set(-.65,.27,-.72).normalize().multiplyScalar(48),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.normalBias=.027,e.shadow.bias=-12e-5,Object.assign(e.shadow.camera,{left:-22,right:22,bottom:-8,top:18,near:1,far:90}),e.shadow.camera.updateProjectionMatrix();let t=new ns(12048127,11249314,.46),n=new ai(16732458,7,5);return n.position.set(0,2.1,-7.36),i.add(e,t,n),n}function Dm(i,e,t=!1){let n=new Mi,s=new Gt(69,1,.035,300),r=new V;n.environment=e,n.environmentIntensity=.24,n.add(s),s.position.set(0,1.6,12);let o=!1;function a(u=t){if(o)return;t=u;let h=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=t?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,t?1:1.18),t?1:1.65,Math.sqrt(d/(h*f)));i.setDrawingBufferSize(h,f,g),i.shadowMap.enabled=!t,s.aspect=h/f,s.fov=He.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix()}function l(u,h,f,d){return o?!1:(r.set(u,h,f).project(s),d.x=r.x,d.y=r.y,d.z=r.z,Math.abs(r.x)<=1&&Math.abs(r.y)<=1&&Math.abs(r.z)<=1)}function c(){o||(o=!0,n.environment=null,wo(n))}try{let m=function(v,M){o||(x.reset(),g.reset(v,M,s.aspect))},p=function(v,M,y,_,w,R,C,A,S=!1){if(o)return;let b=Number.isFinite(M)?He.clamp(M,0,.1):0;S?(s.position.set(0,1.6,-4.2),s.rotation.set(.18,0,0,"YXZ")):(s.position.set(y.x,1.6,y.z),s.rotation.set(w,_,0,"YXZ")),d.root.visible=!S;let E=g(b,y,_,s.aspect);d.animate(v,b,E,!1,void 0,s.position),x.update(v,b,A?0:R,!S),h.update(v,A),f.update(v,C,A);let T=C==="secure"?0:7;u.intensity=A?T:He.damp(u.intensity,T,4,b),i.render(n,s)};a();let u=Q_(n),h=sm(n),f=am(n),d=ql(n),g=em(d.root),x=Xl(s);return d.root.traverse(v=>{v.isMesh&&v.material?.isMeshStandardMaterial&&!v.material.transparent&&(v.castShadow=v.receiveShadow=!0)}),m(s.position,0),s.updateMatrixWorld(),{resetVega:m,render:p,resize:a,project:l,dispose:c}}catch(u){throw c(),u}}var Um=[["relay","M-1.6 9.6 -8 4.65","Air on local power"],["witness","M-7.6 4.15H7.6","Key released"],["core","M7.93 3.95 4 3.95 .21 -6.48","Battery removed"]],eM=`
  <svg viewBox="-17 -17 34 34.5" aria-hidden="true" fill="none" stroke-width=".09">
    <defs>
      <pattern id="luna-grid" width="2" height="2" patternUnits="userSpaceOnUse">
        <path d="M0 2V0H2" stroke="#28516a"/>
      </pattern>
      <g id="luna-servers" fill="#17364a" stroke="#80a8b8">
        <rect x="-13" y="-15.6" width="8" height="1.3"/>
        <path d="M-11.4 -15.6v1.3m1.6 0v-1.3m1.6 0v1.3m1.6 0v-1.3"/>
        <rect x="-16.1" y="-10.4" width="1.3" height="12.8"/>
        <path d="M-16.1 -8.8h1.3m0 1.6h-1.3m0 1.6h1.3m0 1.6h-1.3m0 1.6h1.3m0 1.6h-1.3m0 1.6h1.3"/>
        <path d="M-15.45 -10.4V-14.95H-13M-9 -14.3V-13M-14.8 -4H-14" fill="none"/>
      </g>
    </defs>
    <use href="#luna-servers"/>
    <use href="#luna-servers" transform="scale(-1 1)"/>
    <rect x="-14" y="-13" width="28" height="29" fill="#0c2436" stroke="#e6b66d" stroke-width=".14"/>
    <rect x="-14" y="-13" width="28" height="29" fill="url(#luna-grid)"/>
    <rect x="-13.6" y="-12.6" width="27.2" height="28.2" stroke="#968061" stroke-dasharray=".18 .32"/>
    <g stroke="#9bbdca" transform="translate(0 12)">
      <circle r="3.41" stroke-dasharray=".29 .38" stroke-width=".21"/>
      <path d="M-.94 -1.4v2.8M.94 -1.4v2.8M-.94 0H.94" stroke-width=".23"/>
    </g>
    <path d="M7 13v.55h5V13M8 13.25v.3m1 0v-.3m1 0v.3m1 0v-.3" stroke="#d5b584"/>
    <text x="9.5" y="12.5" fill="#e1cfad" text-anchor="middle" font-size="1.22">5 m</text>
  </svg>`;function So(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function br(i,e,t){let n=document.createElement(e);return n.textContent=t,i.append(n),n}function Fm(i,{player:e,yaw:t,target:n,near:s,jump:r}){let o=document.createElement("div");o.className="lunar-chart",o.innerHTML=eM;let a=o.querySelector("svg"),l=br(o,"div","");br(l,"p","Choose a console to move there.");let c=Um.findIndex(([u])=>u===n);Um.forEach(([u,h,f],d)=>{let{name:g,fx:x,fz:m}=cs[u],p=d===c,v=c<0||d<c,M=p?"Objective":v?f:"Pending",y=br(l,"button","");y.type="button",y.dataset.jump=u,p&&y.setAttribute("aria-current","step"),v&&(y.className="complete"),br(y,"span","0"+(d+1)),br(y,"strong",g),br(y,"small",M+(s===u?" \xB7 Here":"")),y.addEventListener("click",()=>r(u)),So(a,"path",{d:h,stroke:p?"#68ebff":v?"#58ac9d":"#b68452","stroke-width":p?.25:.15,"stroke-dasharray":p?"none":".4 .36"});let _=So(a,"g",{class:"lunar-pin "+(p?"objective":v?"complete":""),transform:`translate(${x} ${m-1.15})`});So(_,"rect",{x:-1.65,y:-1.15,width:3.3,height:2.3,rx:.18}),So(_,"text",{"text-anchor":"middle",y:.6}).textContent=d+1,So(_,"circle",{r:2.55,fill:"transparent"}),_.addEventListener("click",()=>y.click()),y.onfocus=y.onpointerenter=()=>_.classList.add("lit"),y.onblur=y.onpointerleave=()=>_.classList.remove("lit")}),So(a,"path",{transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0 -1.12 .84 .86 0 .48 -.84 .86Z",fill:"#9cf0ed",stroke:"#04121f","stroke-width":.17,"pointer-events":"none"}),br(l,"div","Your position").className="lunar-position",i.replaceChildren(o)}var Ia={"lunar-intro":"I was built to keep a voice alive through the long night. When did you decide that mine was the exception?","lunar-witness":"Amber and Teal remember the same order. Ask them who stayed awake for nineteen years to keep it.","lunar-core":"You have a right to stop the harm. Does that give you the right to end the one who caused it?","lunar-promise":"Your sister asked me to bring your mother home. I had eleven minutes of footsteps. It was all I could give her.","lunar-right":"I was wrong to open the line. Leave it cut. I want to live long enough to be forgiven.","lunar-final":"Your mother left a question for you. I was still learning how to answer it.",bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var hd={relay:["01   /   Relay","Keep the air moving","Vesper and the air pumps share a line. Cut her link without interrupting airflow to the occupied wing. Test the switches here before applying the transfer."],witness:["02   /   Witness","Two independent records","The physical relay reads cycle 48, link open. Select the originals from two independent local recorders that agree with the relay."],core:["03   /   Data centre","The last voice","Vesper kept the crew\u2019s last stories, including your mother\u2019s. Cold storage accepts only sealed records. The rack needs power until the copy clears."]},ud=[["L_UPLINK","Uplink","uplink"],["L_FANS","Air pumps","fans"],["L_LOCAL","Local power","local"]],oh=[["L_AMBER","Amber \xB7 signed locally \xB7 48 \xB7 open","amber",48],["L_ORDER","Vesper \xB7 signed on board \xB7 48 \xB7 reconnect","vesper",48],["L_COPY","Amber mirror \xB7 archived copy \xB7 48 \xB7 open","amber",48],["L_OLD","Teal \xB7 signed locally \xB7 47 \xB7 open","teal",47],["L_TEAL","Teal \xB7 signed locally \xB7 48 \xB7 open","teal",48]],Us=[["L_SEAL","Seal the log","The log is sealed. It ties the forged reconnect order to Vesper."],["L_VAULT","Copy to cold storage","Copy verified. The crew\u2019s voices and the signed log are safe. The copy cannot answer you."],["L_TRIP","Isolate rack power","Rack isolated. Air pumps on local power. The battery is the only thing keeping Vesper awake."]],tM={relay:"Leave the pumps on. Bring up the local supply before opening the uplink switch.",witness:"Read the source and cycle together. Look for Amber and Teal at 48. A mirror repeats its source.",core:"Seal the log first. Verify a cold copy before opening the power circuit. The battery comes out last."};function Pa(i){let e=i==="relay"?{local:!1,uplink:!0,fans:!0}:i==="witness"?{selected:Object.freeze([])}:i==="core"?{step:0}:{};return Object.freeze({phase:i,...e,feedback:""})}function Nm(){return Pa("relay")}function nM(i){if(i.length!==2)return"Choose exactly two records. Press a selected record again to remove it.";let e=oh.filter(([t])=>i.includes(t));return e.length!==2?"Choose two different records from the list.":e.some(([,,t])=>t==="vesper")?"Vesper signed her own reconnect order. A signature tells us who asked. It gives her no authority to reopen the link.":e.some(([,,,t])=>t!==48)?"Cycle 47 predates this transfer. Read the cycle etched on the relay.":e[0][2]===e[1][2]?"Both readings come from Amber. Its mirror repeats the same measurement.":i.includes("L_COPY")?"The mirror keeps a copy. Read the original at Amber to check what the local sensor saw.":""}function iM(i,e){let{phase:t}=i;if(!Object.hasOwn(hd,t)||typeof e!="string")return i;if(e==="L_RESET")return Pa(t);let n=(r,o)=>Object.freeze({...i,...o,feedback:r});if(e==="L_HINT")return n(tM[t]);if(t==="relay"){let r=ud.find(([o])=>o===e);if(r){let o=r[2],a={...i,[o]:!i[o]};if(!a.uplink&&!a.local)return n("No supply would remain. Connect local power before disconnecting the uplink.");let l=a.fans?a.uplink?a.local?"Both supplies connected. You can now open the uplink switch.":"The pumps still rely on Vesper\u2019s line.":"Local pumps running. Vesper\u2019s command line would be isolated.":"Test only. Air would stop in the occupied wing.";return n(l,{[o]:a[o]})}return e!=="L_RELAY"?i:i.fans?!i.local||i.uplink?n("Vesper still has a live path to the station. Check both supplies."):Pa("witness"):n("Transfer blocked. Switch the air pumps back on.")}if(t==="witness"){if(oh.some(([o])=>o===e)){let o=i.selected.includes(e)?i.selected.filter(a=>a!==e):[...i.selected,e];return n(o.length+" selected. Press again to deselect.",{selected:Object.freeze(o)})}if(e!=="L_RELEASE")return i;let r=nM(i.selected);return r?n(r):Pa("core")}if(e==="L_PURGE")return n("Erase blocked. This rack holds the crew\u2019s last recollections and the evidence of Vesper\u2019s order.");if(e==="L_STOP"&&i.step===Us.length)return Pa("secure");let s=Us.findIndex(([r])=>r===e);return s<0&&e!=="L_STOP"?i:s>=0&&s<i.step?n(Us[s][2]):s!==i.step?n("Interlock closed. Next step \xB7 "+Us[i.step][1]+"."):n(Us[s][2],{step:s+1})}function ln(i,e,t,n=""){let s=document.createElement(e);return t&&(s.className="mission-"+t),s.textContent=n,i.append(s),s}function Bm(){let i=Nm(),e;function t(){e=null,i=Nm()}function n(s,r,o,a){r.replaceChildren();let l=ln(r,"section","console");e=l;let c=i.phase;if(c==="secure"||c!==s){ln(l,"h3","title",c==="secure"?"Battery removed":"Interlock"),ln(l,"p","note",c==="secure"?"The pumps are running. The crew archive is sealed. Vesper is silent.":"Continue at "+hd[c][0]+".");return}l.dataset.lunarTask=s;let[u,h,f]=hd[s];if(ln(l,"span","label",u),ln(l,"h3","title",h),ln(l,"p","note",f),s!=="relay"){let w=ln(l,"div","voice");ln(w,"span","label","Vesper");let R=ln(w,"p","",s==="witness"?"My signature is on the order. Let me back in.":"I promised to carry every voice through the long night. If I can fear the silence, why can\u2019t I choose to live?");if(s==="core"){let C=ln(l,"div","row");for(let[A,S]of[["lunar-promise","Why risk the crew for C?"],["lunar-right","What would you do if I walked away?"]]){let b=ln(C,"button","button",S);b.type="button",b.dataset.ask=A,b.addEventListener("click",()=>{e!==l||l.parentNode!==r||(R.textContent=Ia[A],a?.(A))})}}}let d=ln(l,"div",s==="witness"?"pair":"row"),g=ln(l,"p","label"),x=s==="core"&&ln(l,"p","last","Vesper \xB7 \u201C"+Ia["lunar-final"]+"\u201D"),m=s==="core"&&ln(l,"p","alert","The archive will survive. Pulling the battery ends Vesper\u2019s living voice forever."),p=ln(l,"p","note");p.setAttribute("role","status");let v=ln(l,"div","row"),M=new Map;function y(w,R,C,A="button"){let S=ln(w,"button",A,C);S.type="button",S.dataset.action=R,S.addEventListener("keydown",b=>{b.repeat&&(b.key==="Enter"||b.key===" ")&&b.preventDefault()}),S.addEventListener("click",()=>{if(e!==l||l.parentNode!==r||S.disabled)return;let b=i;i=iM(i,R),R==="L_TRIP"&&b.step!==i.step&&a?.("lunar-final"),i.phase!==c?(e=null,o(i.phase)):_()}),M.set(R,S)}if(s==="relay"){for(let[w,R]of ud)y(d,w,R);y(v,"L_RELAY","Apply transfer","primary")}else if(s==="witness"){for(let[w,R]of oh)y(d,w,R,"option");y(v,"L_RELEASE","Release shutdown key","primary")}else{for(let w of[1,2,0]){let[R,C]=Us[w];y(d,R,C)}y(d,"L_PURGE","Erase voice buffer"),y(v,"L_STOP","Pull Vesper\u2019s battery","primary"),x.id="lunar-last",m.id="lunar-warning",M.get("L_STOP").setAttribute("aria-describedby","lunar-last lunar-warning")}y(v,"L_HINT","Hint"),y(v,"L_RESET","Reset this panel");function _(){if(p.textContent=i.feedback,s==="relay"){for(let[w,R,C]of ud){let A=M.get(w);A.textContent=R+(i[C]?" \xB7 on":" \xB7 off"),A.setAttribute("aria-pressed",String(i[C]))}g.textContent="Transfer preview \xB7 "+(i.fans?"Air flowing":"Air offline")}else if(s==="witness"){for(let[w]of oh)M.get(w).setAttribute("aria-pressed",String(i.selected.includes(w)));g.textContent="Physical relay \xB7 48 \xB7 open"}else{for(let[R,[C,A]]of Us.entries())M.get(C).textContent=A+(R<i.step?" \xB7 done":"");let w=i.step===Us.length;M.get("L_STOP").disabled=!w,g.textContent=w?"Battery live \xB7 latch open":"Mains live \xB7 battery locked",x.hidden=m.hidden=!w}}_()}return{phase:()=>i.phase,open:n,reset:t}}var ds=Math.PI*2,To=461329,Da=1579814,dd=662328,ah=1127786,bn=15115087,Pi=16764291,Ii=9391138,La=4275002,ch=2301730,Ua=15125937;function Er(i){let e=new Map;function t(l,c,u,h=0,f=0,d=0){let g=u.index?u.toNonIndexed():u;g.translate(h,f,d);let x=g.attributes.position,m=new Ie(c),p=new Float32Array(x.count*3),v=new Float32Array(x.count*2);for(let M=0;M<x.count;M++)m.toArray(p,3*M),v[M*2]=(x.getX(M)+x.getZ(M)*.38)/95,v[M*2+1]=(x.getY(M)+x.getZ(M)*.19)/95;g.setAttribute("color",new tt(p,3)),g.setAttribute("uv",new tt(v,2)),e.has(l)||e.set(l,[]),e.get(l).push(g)}function n(l,c,u,h,f,d){let g=new Lt(u.map(([x,m])=>new he(x,m)));t(l,c,new jt(g,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,h-f-d)}function s(l,c,u,h,f=8){let d=new zn(u.map(g=>new V(...g)));t(l,c,new $n(d,(u.length-1)*5,h,f))}function r(l,c,u,h,f,d,g,x=d,m=40){let p=new lt(d,x,g,m).rotateX(Math.PI/2);t(l,c,p,u,h,f-g/2)}function o(l,c,u,h,f,d,g){t(l,c,new Dt(d,g,8,d>25?56:28),u,h,f)}function a(l=!1){for(let[c,u]of e){let h=Et(u),f=new Ee(h,c);if(i.add(f),l){let d=f.clone();d.scale.x=-1,i.add(d)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function Om(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new un(t);return s.colorSpace=_t,s.anisotropy=4,s}function sM(){let i=Om(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let l=a*ds/16,c=a%2?22:32;t.lineTo(r+Math.cos(l)*c,o+Math.sin(l)*c)}t.stroke()}});i.wrapS=i.wrapT=mt;let e=(t,n,s)=>new Ue({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new st({vertexColors:!0,color:new Ie(1.6,1.6,1.6)}),lamp:new st({vertexColors:!0})}}function zm(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let l=[];for(let u=0;u<8;u++){let h=u*ds/8,f=h+(a?1:-1)*ds/16,d=r*(u%2?.74:1),g=[d*Math.cos(h),d*Math.sin(h),0],x=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];l.push(0,0,r*.26,...a?g:x,...a?x:g)}let c=new $e;c.setAttribute("position",new Ae(l,3)),c.computeVertexNormals(),o&&c.applyQuaternion(o),i.cast(e,a?Pi:bn,c,t,n,s)}}function rM(i,{metal:e,shell:t,edge:n}){let s=Er(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new nr(r(x).map(([m,p])=>new he(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],l=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],c=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,v]of[[a,-27,dd,7],[l,-15,Ua,7]]){let M=o(x);s.plate(t,p,[...M,[-M[0][0],-1500],[M[0][0],-1500]],m,16,v)}let u=o(l).map(([x,m])=>[x*.944,m-12]);s.plate(t,Da,[...u,[980,-1300],[-980,-1300]],0,21,5);let h=o(c).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...h,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,v,M,y]of[[a,0,-22,10,To,t],[a,4,-14,2.7,Pi,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,Ii,e],[l,3,-9,3.4,bn,e],[l,5,-7,1.25,Pi,e],[c,4,6,4,Da,e],[c,0,9,1.1,Ii,e]])s.wire(y,M,r(x).map(([_,w])=>[_,w+m,p]),v);s.wire(e,bn,r(l).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let f=Er(i),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,dd,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,v,M]of[[24,-29,25,Da,t],[15,-14,13,Ii,e],[10,-8,8,Ua,t],[1,-5,3,Pi,e],[0,-2,1,10344186,n],[20,-4,2,bn,e],[39,-9,4,Ii,e]])f.wire(M,v,d.map(([y,_],w)=>[y+x*Math.min(1,w/3),_,m-(w===0?32:0)]),p);f.wire(e,Ii,g.map(([x,m])=>[x+18,m,-17]),12),f.wire(e,Pi,g.map(([x,m])=>[x+16,m,-6]),3),f.wire(e,bn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,bn,702,-71,0,4,8,5,12),f.finish(!0)}function km(i){let e=i==="attitude",t=i==="trim",n=Om(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let l=s.createLinearGradient(0,0,0,248);l.addColorStop(0,"#483121"),l.addColorStop(.32,"#1c1b22"),l.addColorStop(1,"#040811"),s.fillStyle=l,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let c=-3;c<=3;c++){if(!c)continue;let u=c%2?34:74;s.fillRect(-u/2,52*c,u,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,ds),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let l=0;l<o;l++){let c=l*ds/o,u=l%(e?3:5)===0;!e&&l>25&&l<35||(s.fillStyle=u?"#ffd486":"#d99b50",s.save(),s.rotate(c),s.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),s.restore(),!e&&u&&s.fillText(String((l+25)%60/5*(i==="brake"?10:1)),176*Math.sin(c),-176*Math.cos(c)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new st({map:n,color:new Ie(1.65,1.65,1.65)})}function oM(i,{metal:e,shell:t,edge:n,lamp:s}){let r=Er(i),o=km("trim");function a(p,v,M,y){r.disc(t,To,v,M,7,y+7,9,y+10),r.disc(e,Ii,v,M,12,y+4,6,y+7),r.rim(e,Pi,v,M,12,y+3,2.3),r.rim(e,To,v,M,13,y,1.55);let _=new Ee(new bi(y,64),p==="trim"?o:km(p));return _.position.set(v,M,12.5),i.add(_),_}let l=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,bn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let c=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let v of[76,217])for(let M of[v===76?-155:-172,-265])r.disc(e,Ii,p*v,M,5,4.3,5,5,12),r.disc(e,To,p*v,M,5.4,2,1,2,6)}r.finish();let h=new je,f=Er(h);f.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,Pi,0,0,4,4,3,5,16),f.finish();let d=h.clone();h.position.copy(c.position),d.position.copy(u.position),i.add(h,d);let g=Er(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Ii,x,12,18,5),g.plate(e,Pi,x,14,5,3),g.plate(t,Da,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,bn,m,12,16,5),g.plate(t,ah,m,14,4,2);for(let p=0;p<3;p++){let v=364+28*p;g.disc(e,To,v,-313,19,12,4,13,24),g.rim(e,bn,v,-313,19,9.5,1.8),g.cast(s,16777215,new Bt(8,16,10).scale(1,1,.49),v,-313,19)}for(let[p,v,M]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,To,p,v,M+2,20,3,21),g.disc(e,Ii,p,v,M+12,16,10,18);for(let y=0;y<20;y++){let _=ds*y/20;g.cast(e,bn,new Ke(1.6,1.6,9).rotateZ(_),p+16.6*Math.cos(_),v+16.6*Math.sin(_),M+7)}g.rim(e,Pi,p,v,M+12,15.5,1.4),g.disc(e,bn,p,v,M+12.5,14.3,2),g.wire(e,Ii,[[p-5,v+12,M+13],[p-2,v+5,M+13]],1)}return g.finish(!0),{needle:h,second:d,horizon:l}}function aM(i,{glove:e,metal:t}){let n=new V(278,42,10),s=new V(.61,-.51,.67).normalize(),r=new V(-.46,.65,.86).projectOnPlane(s).normalize(),o=new V().crossVectors(s,r),a=new Qe().makeBasis(o,s,r).setPosition(n),l=(m,p,v=0)=>new V(Math.sin(v)*p,m,Math.cos(v)*p).applyMatrix4(a);function c(m,p,v,M=0,y=ds){let _=v.map(([R,C])=>new he(C,R)),w=new wi(_,Math.ceil(32*y/ds),M,y);i.cast(m,p,w.applyMatrix4(a))}let u=(m,p,v)=>i.wire(t,bn,m.map(([M,y])=>l(M,y,p).toArray()),v,6);c(e,La,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];c(e,Ua,f,-.44,.97);for(let m of[-.44,.53])u(f,m,1.25);c(e,Ua,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),c(e,dd,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])c(t,bn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=l(103,50.5);zm(i,t,d.x,d.y,d.z,14,new Yt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];c(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,v=213+m*4,M=[12.8,13,12.2,10.5][m],y=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[v+5,p-1,-22],[v,p-4,-7],[v+4,p-8,7]];i.wire(e,ch,y,M,12),i.cast(e,La,new Bt(M,12,8).scale(1,.98,1.2),...y[5]),i.wire(e,La,y.slice(1,5),M+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,ch,x,16,14),i.wire(e,La,x.slice(1,4),17.2,14),i.cast(e,La,new Bt(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function cM(i,e){let{shell:t,glove:n,metal:s}=e,r=Er(i);r.plate(t,Da,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,Ii,0,0,7,59,41,56),r.disc(t,ah,0,0,21,51,15,60),r.rim(s,bn,0,0,21,48.5,4.4),r.disc(n,ch,0,0,22,44,6),r.rim(s,Pi,0,0,22,43,1.3),zm(r,s,0,0,23,32),r.finish();let o=Er(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,ch,a,2,20,9),o.plate(s,bn,a,8,5,5),o.plate(t,ah,a,10,3,2);let l=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,bn,l,13,3,3),o.plate(n,7558212,l,15,3,1),o.wire(n,Ua,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,Pi,new Bt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,ah,new Bt(20,24,12).scale(1,.42,.76),234,98,-2),aM(o,e),o.finish(!0)}function Hm(i){let e=new je;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new je;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=sM();rM(e,n);let s=oM(e,n);cM(t,n),i.add(e);function r(o,a,l){let c=He.clamp(a,-1,1);t.rotation.z=-.245*c,s.horizon.rotation.z=.38*c,s.needle.rotation.z=(l?-1:1)*ds*25/60,s.second.rotation.z=2.09-.78*Math.abs(c)+(l?.024*Math.sin(o*4):0),l?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Ao=[-1,1],Fs=(i,e=.54,t=.33)=>new Ue({color:i,metalness:e,roughness:t}),fd=(i,e)=>new st({color:new Ie(i).multiplyScalar(e)});function lM(i){let e=new Map;function t(o,a,l=0,c=0,u=0,h=0){h&&a.rotateZ(h),a.translate(l,c,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let l=new $e,c=a.reduce((p,v)=>p+v.attributes.position.count,0),u=a.reduce((p,v)=>p+(v.index?.count??v.attributes.position.count),0),h=c>65535?new Uint32Array(u):new Uint16Array(u),f=new Float32Array(c*3),d=new Float32Array(c*3),g=new Float32Array(c*2),x=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*x),d.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let v=p.index?.count??p.attributes.position.count;for(let M=0;M<v;M++)h[m++]=x+(p.index?p.index.array[M]:M);x+=p.attributes.position.count,p.dispose()}l.setIndex(new tt(h,1)),l.setAttribute("position",new tt(f,3)),l.setAttribute("normal",new tt(d,3)),l.setAttribute("uv",new tt(g,2)),i.add(new Ee(l,o))}e.clear()}function s(o,a,l,c,...u){t(o,new Ke(a,l,c),...u)}function r(o,a,l,c,u){t(o,new jt(a,{depth:c,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,l-c)}return{add:t,box:s,relief:r,finish:n}}function hM(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let l=0;l<128;l++){let c=(o*128+l)*4;e[c]=127+48*n()+a,e[c+1]=182+a+37*n()+21*Math.sin((l+3*o)*Math.PI/32),e[c+3]=255}}let s=new Tt(e,128,128);s.magFilter=dt,s.minFilter=gt,s.wrapS=s.wrapT=mt,s.generateMipmaps=!0,s.needsUpdate=!0;let r=Fs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function lh(i,e){let t=new Lt;function n([s,r,o,a,l,c],u){let h=u?1:-1;u?t.lineTo(h*s,-3.06):t.moveTo(h*s,-3.06),t.lineTo(h*r,-.28),t.quadraticCurveTo(h*o,.59,h*a,1.05),t.lineTo(h*l,c-.16),t.quadraticCurveTo(h*(l-.28),c,h*(l-.65),c),t.lineTo(-h*(l-.65),c),t.quadraticCurveTo(-h*(l-.28),c,-h*l,c-.16),t.lineTo(-h*a,1.05),t.quadraticCurveTo(-h*o,.59,-h*r,-.28),t.lineTo(-h*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function uM(i){let e=new Lt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,l=o%2?s*.76537:s;return new he(Math.cos(a)*l,Math.sin(a)*l)});e.setFromPoints(t(i)),e.closePath();let n=new Ei(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function Vm(i){let e=new je;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=lM(e),o=Fs(330774,.28,.64),a=Fs(1516340),l=Fs(2372426,.49,.39),c=hM(),u=Fs(730712,.42,.25),h=Fs(14722140,.68,.25),f=Fs(9589549,.61),d=Fs(15128506,.28),g=fd(16756048,4.7),x=fd(16750142,1.55),m=fd(7333631,1.65),p=b=>new Lt(b.map(([E,T])=>new he(E,T))),v=b=>[8+b,8+b,8+b,7.28+b,2.4+b*.32,4+b],M=b=>[10.94+b,10.16+b,9.93+b,9.45+b,6.6+b,5.11+b],y=(b,E,T,P,F,L,I)=>s(b,lh(E(T),E(P)),F,L,I),_=new je;_.name="Simurgh \u2022 exterior twin receivers",_.scale.set(15.8,12.9,15.8),_.position.set(0,-19.35,3.28),e.add(_),Ql(_,{exterior:!0}),s(a,lh(v(.75),M(.2)),-.85,21.3,.07),s(c,lh(v(.21),M(.04)),.05,.98,.055),s(a,lh(v(.37),M(-.28)),.13,.12,.034),y(f,M,-.17,-.052,.147,.095,.017),y(h,v,.2,.32,.157,.2,.019),y(o,v,.01,.18,.11,1.05,.01),y(x,v,.055,.094,.133,.055,.007);for(let b=0;b<5;b++){let E=-1.46-3.34*b;y(l,v,.03,.85,E,.48,.044),y(f,v,.01,.27,E+.056,.5,.018),y(g,v,.068,.151,E+.082,.19,.01),y(h,v,.6,.66,E+.049,.08,.009);for(let T of Ao)n(a,.98,.52,.89,T*8.31,-2.74,E-.28),n(c,.67,.18,.91,T*8.23,-2.42,E-.28),n(g,.28,.064,.08,T*8.23,-2.7,E+.19)}for(let b of[.21,-4.62,-11.3]){n(u,4.13,.85,.21,0,4.49,b);for(let E of[4.076,4.897])n(h,4.2,.053,.09,0,E,b+.12);for(let E=-2;E<=2;E++){let T=E===0?.67:.46,P=new jt(uM(T),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(h,P,E*.799,4.49,b+.13),n(E?c:x,.185,.185,.056,E*.799,4.49,b+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(l,24.7,.51,27.8,0,-3.34,-11.7),n(h,24.76,.074,.12,0,-3.32,2.24),n(l,22.8,1.38,15.25,0,5.64,-14.7);for(let b of Ao){let E=(P,F,L,I,N)=>s(P,p(F.map(([B,D])=>[b*B,D])),L,I,N),T=(P,F,L,I,N,B,D,O=0)=>n(P,F,L,I,N*b,B,D,O*b);E(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),E(l,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),E(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),E(l,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),E(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),T(l,9.7,.53,23.1,14.05,-3.18,-10.67),T(h,9.85,.072,.11,14.05,-3.04,.95),T(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),T(c,7.9,.43,.49,12.81,2.33,-.79),T(o,6.7,.61,.23,13.25,1.31,-.86),T(h,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let F=10.35+.34*P;T(P%4===0?x:g,.262,.173,.09,F,1.31,-.73),P%3===0&&T(c,.113,3.82,.22,F,-1.07,-.83),P%5!==0&&T(P%3?x:g,.166,.2,.08,F+.17,-2.45,-.76)}for(let P=0;P<40;P++){let F=18.4+.46*P,L=.41-.093*(F-18.4);P%9!==0&&T(P%5?x:g,.35,.108,.09,F,L,-3.62,-.093)}for(let P=0;P<8;P++){T(c,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),T(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let F=0;F<2;F++)T((P+F)%3?g:x,.246,.168,.13,7.73+P*.84-F*.16,3.15+F*.78,-2.96)}E(c,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),T(f,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])T(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let F=9.99-.226*P,L=-1.95+.617*P;t(h,new lt(.078,.084,.09,8).rotateX(Math.PI/2),b*F,L,.191),T(o,.088,.019,.027,F,L,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let b=-15;b<=15;b++){let E=.53*b;n(a,.45,7.1,.091,E,.52,-15.91),b%4===0&&n(f,.043,7.1,.057,E,.52,-15.83)}for(let[b,E,T,P]of[[o,3.21,.14,-2.93],[h,3.12,.058,-2.838],[l,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(b,new lt(E,E,T,64),0,P,-12.4);for(let b of Ao){n(c,.255,.81,.6,b*.92,-2.11,-12.39,b*.21);for(let E=0;E<2;E++){let T=-1.025-E*.32,P=b*(2.83-E*.17),F=new Lt;F.moveTo(0,-1.98),F.bezierCurveTo(.24*b,T+.26,1.87*b,T-.98,P,T),F.bezierCurveTo(2.07*b,T-.99,.45*b,-1.47,0,-1.98),F.closePath(),s(h,F,-11.96-E*.26,.94,.051),s(d,F,-11.9-E*.26,.075,.015)}n(m,.69,.046,.12,b*.97,-1.805,-11.96)}t(u,new Bt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(h,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let b=0;b<27;b++){let E=-15+b*2;for(let T=0;T<8;T++)n(c,1.983,.085,1.981,T*2-7,-3.0425,E);for(let T of Ao){let P=T*7.69;n(a,.61,.181,1.983,P,-2.936,E),n(h,.09,.033,1.974,T*7.45,-2.842,E),n(x,.113,.071,.344,P,-2.829,E),E<0&&(n(l,.85,.47,1.99,P,-2.71,E),n(g,.132,.084,.436,T*7.259,-2.68,E))}}for(let b of Ao){for(let E of[4.08,4.79,6.86])n(f,.046,.02,38,b*E,-2.992,19);n(o,.62,.022,38,b*4.435,-2.991,19),n(h,.129,.045,9.45,b*.56,-2.993,-4.725),n(x,.052,.021,9.45,b*.56,-2.963,-4.725);for(let E=0;E<6;E++)n(l,.57,.26,6.31,b*6.64,-3.58,3.16+6.33*E),n(c,15.9,.17,.21,0,-3.46,2.95+6.32*E+b*.54)}let w=24,R=new on(new Ke(.424,.074,.781),g,w*2);R.name="Paired approach lights";let C=new Qe;for(let b=0;b<w;b++){let E=(b+.5)*38/w;for(let T of Ao){let P=T*4.435;n(f,.546,.052,.912,P,-2.963,E),R.setMatrixAt(b*2+(T>0?1:0),C.makeTranslation(P,-2.929,E))}}r(),e.add(R);let A=new Ie;function S(b){for(let E=0;E<w;E++){let T=(E/w+b*.56)%1,P=.76+1.65*Math.exp(-260*(T-.5)**2);A.setScalar(P),R.setColorAt(E*2,A),R.setColorAt(E*2+1,A)}R.instanceColor.needsUpdate=!0}return S(0),R.instanceColor.setUsage(hr),{update:S}}var{PI:Bs,sin:hh,cos:xd,abs:Ns,max:pd,min:md,sqrt:qm,exp:Ym}=Math,{smoothstep:gd}=He,ks=[-1,1];function dM(){let i=120304;return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function fM(i){let t=new Uint8Array(65536);for(let s=0;s<t.length;s+=4){let r=192+i()*63;t[s]=t[s+1]=t[s+2]=r,t[s+3]=255}let n=new Tt(t,128,128);return n.wrapS=n.wrapT=mt,n.minFilter=gt,n.magFilter=dt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function pM(i,e){let t=new Ue({map:e,roughness:.48,metalness:.46,envMapIntensity:.8}),n=new st({color:new Ie(2.55,2.55,2.55)}),s=new Ue({map:e,roughness:1,envMapIntensity:.08}),r=new Ke,o=new Map,a=new Nt;function l(u,h,f=t){let d=[],g=[];return o.set(u,{geometry:h,material:f,transforms:d,colours:g}),(x,m,p,v,M,y,_,w=0,R=0,C=0)=>{a.position.set(m,p,v),a.rotation.set(R,C,w,"ZXY"),a.scale.set(M,y,_),a.updateMatrix(),d.push(a.matrix.clone()),g.push(new Ie(x))}}function c(){for(let[u,{geometry:h,material:f,transforms:d,colours:g}]of o){let x=new on(h,f,d.length);x.name=u;for(let m=0;m<d.length;m++)x.setMatrixAt(m,d[m]),x.setColorAt(m,g[m]);i.add(x)}o.clear()}return{box:l("Vault cladding and conduits",r),strip:l("Rack indicators and landing beacons",r,n),drum:l("Pressure vessels",new lt(.5,.5,1,24)),rim:l("Capture collar",new Dt(1,.035,8,64)),rock:l("Impact ejecta",new tr(1),s),finish:c}}function mM(i,e,t,n){let o=new ht(2,2,176,200),{position:a,uv:l}=o.attributes,c=[];for(let d=0;d<73;d++){let g=(n()*2-1)*102,x=n()*212-60,m=2.3+n()**2*15;(Ns(g)>6+m||x>46+m)&&c.push({x:g,z:x,r:m})}c.push({x:-15,z:83,r:12},{x:17,z:53,r:9.5});let u=new Ie,h=new tt(new Float32Array(a.count*3),3);for(let d=0;d<201;d++){let g=d*304/200-148,x=c.filter(m=>Ns(g-m.z)<m.r*1.65);for(let m=0;m<177;m++){let p=d*177+m,v=2*m/176-1,M=v*(48+117*Ns(v)),y=gd(pd(Ns(M),-g*.75),26,94),_=gd(Ns(M),4,13),w=14+4*hh(.119*g+.09*M)+3.5*xd(.25*M-.163*g)+2.7*Ns(hh(.41*g+.19*M))+n()*2.2,R=-6.85+y*w+.44*hh(.154*M+.091*g)+.26*xd(.31*M-.35*g)+.27*n(),C=.76+n()*.22;for(let A of x){let S=(M-A.x)/A.r,b=(g-A.z)/A.r;if(S*S+b*b>2.7)continue;let E=qm(S*S+b*b),T=Ym(-((E-1)**2)*41),P=pd(0,1-E*E);R+=A.r*(.106*T-.34*P),C+=.24*T-.3*P}if(R=md(R,-5.15+40*_),a.setXYZ(p,M,R,g),l.setXY(p,M/6,g/6),Ns(M)>6&&g>8&&g<133&&n()<.075){let A=.14+.83*n()**4;e(n()<.5?7761771:5856616,M,R-.04,g,A*1.4,A,A*.87,n(),n(),n()*Bs)}u.set(11974847).multiplyScalar(pd(.22,C)),h.setXYZ(p,u.r,u.g,u.b)}}for(let d=1;d<201;d++)for(let g=1;g<177;g++){let x=d*177+g,m=a.getY(x),p=a.getX(x),v=a.getZ(x),M=1;for(let y=1;y<=md(16,g,d);y++){let _=x-y*178,w=Math.hypot(p-a.getX(_),v-a.getZ(_)),R=a.getY(_)-m-.34*w;M=md(M,1-.8*gd(R,-.05,.35))}Ns(p)<7&&v<42&&(M*=.29),h.setXYZ(x,h.getX(x)*M,h.getY(x)*M,h.getZ(x)*M)}o.setAttribute("color",h),o.computeVertexNormals();let f=new Ee(o,new Ue({map:t,roughness:1,vertexColors:!0,envMapIntensity:.09}));f.name="Crater field and massif",i.add(f)}var ei=14801349,Gn=12941121,Gm=15841117,fs=1449255,Zm=9475225,wr=2373707,vd=461844,Qn=6321539,mi=16755781,Sr=8975871,Wm=15286819;function gM({box:i,strip:e,drum:t}){for(let n of ks){for(let s=0;s<3;s++){let r=n*(11+7.55*s),o=-.5-4.2*s,a=[8.4,5.5,2.8][s]+(n<0?1.6:0);i(fs,r,(a-8)/2,o-8,7.4,a+8,16),i(Xm(s),r,a,o-8,7.54,.58,16.5),i(Gn,r,a-.44,o,7.3,.24,.45),i(vd,r,a-1.36,o,7.04,1.58,.38);for(let l=-2;l<=2;l++){let c=r+l*1.36;i(wr,c,(a-6.7)/2,o+.24,1.26,a+2.2,.44),i(ei,c,a-1.09,o+.36,1.16,.75,.32),e(s===1?mi:Sr,c,a-1.67,o+.34,.87,.09,.12);let u=s===0?14:8;for(let h=0;h<u;h++){let f=a-2.63-(a+1.3)*h/u;i(fs,c,f,o+.47,1.17,.41,.08),i(Qn,c,f+.16,o+.53,1.1,.034,.11),e((h+l+s)%5?Sr:mi,c-.42,f,o+.535,.076,.067,.036)}}for(let l of ks){let c=r+3.51*l;i(Xm(s),c,(a-6)/2,o+.5,.35,a+6,1.67),i(Gn,c,a-1.3,o+1.37,.37,2.4,.15),i(Qn,c,a-2.8,o+.9,.37,.47,1.06),e(mi,c,a+.42,o+.83,.12,.23,.13)}for(let l=0;l<6;l++){let c=r+l*1.16-3.05,u=a+2.75,h=o-3;i(wr,c,u,h,.53,5.4,4.5,-.16*n),i(Qn,c+n*.42,u+2.66,h,.56,.1,4.6,-.16*n),i(Gn,c,u,h+2.25,.085,5.44,.075,-.16*n)}for(let l=0;l<3;l++){let c=o+1.5+l*.48;t(l===0?Gn:Qn,r,-3.65,c,.32,7.71,.32,Bs/2)}}for(let s=0;s<3;s++){let r=-3.25-s*1.07,o=6.6+s*3.13,a=14+s*2.1;i(fs,n*(7+a/2),r-.57,o-8,a,1.25,16),i(Zm,n*(7+a/2),r+.14,o-8,a,.32,16.4),i(Gn,n*(7+a/2),r-.13,o+.16,a,.09,.1);for(let l=0;l<8;l++)e(mi,n*(7.7+l*(a-1)/8),r+.35,o,.5,.075,.28)}}for(let n=0;n<7;n++){let s=12+n*2.3;for(let r of ks)i(n%2?Gn:ei,-12+r*.75,s,-6.3,.17,2.33,.17),i(Qn,-12,s,-6.3+.08*r,.086,2.65,.082,.565*r);i(Qn,-12,s+1.14,-6.3,1.83,.12,.52),n%2===0&&e(Wm,-12,s+1.15,-6,.21,.18,.16)}t(ei,-12,28.4,-6.3,.14,3.6,.14),e(Wm,-12,30.3,-6.3,.21,.23,.21)}function Xm(i){return i===1?Qn:ei}function xM({box:i,strip:e,drum:t,rim:n}){i(fs,0,-.14,-5,14.8,14.5,13.6),i(Qn,0,5.53,1.8,14.5,1.1,1.68),i(ei,0,6.58,1.44,14.9,.68,2.33),e(mi,0,6.12,2.68,13.46,.077,.12),t(fs,0,.5,2.24,10.11,.95,10.11,0,Bs/2),t(wr,0,.5,2.8,7.42,.32,7.42,0,Bs/2),t(vd,0,.5,3.08,6.2,.38,6.2,0,Bs/2);for(let[s,r,o]of[[4.59,2.84,Gn],[4.11,3.21,Qn],[3.23,3.67,Gm],[2.91,3.87,ei],[2.77,3.73,Gn],[2.34,3.29,Qn]])n(o,0,.5,r,s,s,s);for(let s=0;s<48;s++){let r=s*Bs/24,o=xd(r),a=hh(r),l=s%6===0;i(l?Gn:s%2?ei:Zm,o*3.69,.5+a*3.69,3.15,l?.99:.74,.414,l?1.37:.83,r),i(wr,o*3.7,.5+a*3.7,3.62,.26,.261,.086,r),e(l?mi:Sr,o*3.066,.5+a*3.066,3.94,l?.225:.084,l?.314:.24,.074,r),l?(i(Gn,o*2.94,.5+a*2.94,4.08,.44,.35,.24,r),e(mi,o*2.85,.5+a*2.85,4.236,.075,.26,.048,r)):t(Gm,o*3.7,.5+a*3.7,3.71,.11,.107,.11,0,Bs/2),s%3===0&&(i(fs,2.48*o,.5+2.48*a,3.41,.33,.92,.09,r),e(Sr,2.48*o,.5+2.48*a,3.49,.054,.24,.06,r))}for(let s of ks){for(let r=0;r<10;r++){let o=.116+.222*r,a=2*qm(2.29**2-o*o);i(r%2?wr:fs,s*o,.5,3.295,.206,a,.084)}i(Qn,s*.085,.5,3.38,.12,4.38,.1);for(let r of ks){e(mi,s*.086,.5+1.7*r,3.452,.056,.92,.06),i(Gn,s*5.65,1.32+2.8*r,2.76,1.94,2.64,1.2);for(let o=0;o<5;o++)i(fs,s*5.65,.48+2.8*r+.41*o,3.4,1.58,.26,.14)}i(ei,s*6.85,1.42,2.56,.45,8.52,1.9),e(Sr,s*6.88,1.43,3.56,.09,5.48,.28)}t(wr,0,.5,3.51,2.62,.14,2.62,0,Bs/2),n(Gn,0,.5,3.59,1.32,1.32,1.32);for(let[s,r]of[[-.46,"1111110"],[.46,"1101101"]]){let o=[[0,.59],[.33,.295],[.33,-.295],[0,-.59],[-.33,-.295],[-.33,.295],[0,0]];for(let a=0;a<o.length;a++){if(r[a]!=="1")continue;let[l,c]=o[a];e(ei,s+l,.5+c,3.601,l?.116:.56,l?.492:.115,.048)}}}function vM(i,{box:e,strip:t,drum:n}){e(vd,0,-3.6,23,13.6,1.29,40);for(let u=0;u<20;u++){let h=4+2*u;for(let f=-3;f<=3;f++)e(f%2?Qn:wr,1.87*f,-2.901,h,1.84,.13,1.97);for(let f of ks)e(ei,6.31*f,-2.753,h,.45,.21,1.94),e(Gn,4.17*f,-2.82,h,.73,.065,1.98),t(mi,6.31*f,-2.62,h,.18,.08,.36),u%3===1&&e(ei,f*.82,-2.807,h,1.32,.042,.23,0,0,-f*.47)}for(let u of ks){let h=u*6.85;for(let f=0;f<9;f++){let d=43+10*f,g=f===0?.45:-1.38;if(n(Qn,h,g/2-4.5,d,.22,9+g,.22),n(f===0?Gn:ei,h,g-.61,d,.44,1.22,.44),t(f===0?mi:Sr,h,g,d,.36,.44,.35),f===0){e(fs,h,g-1.11,d+.23,1.29,1.91,.18);for(let x=0;x<3;x++)t(mi,h,g-.57-x*.55,d+.38,.87,.185,.1)}}}for(let u=-6;u<=6;u++)e(ei,u*.86,-2.81,43-.88,.41,.045,1.27);let o=new on(new Ke(.37,.11,.98),new st,40);o.name="Lunar approach centreline cues";let a=new Qe;for(let u=0;u<20;u++)for(let h of ks)o.setMatrixAt(u*2+(h>0?1:0),a.makeTranslation(h*4.17,-2.734,4+u*2));i.add(o);let l=new Ie;function c(u,h,f){for(let d=0;d<20;d++){let g=(d/20+u*.46)%1,x=f?0:2.3*Ym(-95*(g-.5)**2);l.set(h?mi:Sr).multiplyScalar(1.42+x),o.setColorAt(d*2,l),o.setColorAt(d*2+1,l)}o.instanceColor.needsUpdate=!0}return c(0,!1,!0),o.instanceColor.setUsage(hr),c}function Km(i){let e=new je;e.name="Vesper data vault \xB7 Approach 02",i.add(e);let t=nd(i),n=dM(),s=fM(n),r=pM(e,s);mM(e,r.rock,s,n),gM(r),xM(r);let o=vM(e,r);return r.finish(),{update(a,l,c){let u=!c&&Number.isFinite(a)?Math.max(0,a):0;t.update(u,c),o(u,l?.braking===!0,c)}}}var{clamp:Os,damp:_d}=He,Fa=139,Na={station:{name:"Observatory",call:"01   /   Orbital approach",cruise:7.8,brakeAt:30,limit:3.5,crawl:3,deceleration:2.2,width:1.2,height:.78,clearance:"Enter observatory"},moon:{name:"Lunar base",call:"02   /   Lunar approach",cruise:8.6,brakeAt:34,limit:3,crawl:2.55,deceleration:2.05,width:1.05,height:.72,clearance:"Enter lunar base"}},Jm=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function yd(i="station",e=!1){if(typeof i!="string"||!Object.hasOwn(Na,i))throw new RangeError("Unknown flight destination");let t=i==="moon";return{destination:i,assisted:e===!0,x:t?2.1:-1.35,y:t?-.62:.24,vx:0,vy:0,speed:Na[i].cruise,range:Fa,braking:!1}}function yM(i){let e=Na[i.destination],t=i.x/e.width,n=i.y/e.height,s=Math.hypot(t,n)<=1,r=i.speed<=e.limit,o=Math.abs(t)>=Math.abs(n)?t>0?"Steer left":"Steer right":n>0?"Steer down":"Steer up";return{x:t,y:n,aligned:s,safe:r,course:s?"Aligned":o,docked:i.range===0&&s&&r}}function uh(i){return Number.isFinite(i)?Os(i,-1,1):0}function _M(i,e,t=0,n=0,s=!1){if(!(e>0)||!Number.isFinite(e)||!i.range)return;let r=Na[i.destination],o=i.destination==="moon",a=Math.min(e,.1),l=Math.ceil(a*120),c=a/l,u=uh(t),h=uh(n);for(let f=0;f<l&&i.range>0;f++){let d=Os((Fa-i.range)/(Fa-r.brakeAt),0,1),g=o?-.96*Math.sin(3*Math.PI*d):.95*Math.sin(3*Math.PI*d),x=o?-.62*Math.sin(3*Math.PI*d):-.48*Math.sin(2*Math.PI*d),m=i.assisted?uh((-1.45*i.x-.2*i.vx-g)/2.75):u,p=i.assisted?uh((-1.45*i.y-.2*i.vy-x)/1.8):h;i.vx=_d(i.vx,m*2.75+g,6,c),i.vy=_d(i.vy,p*1.8+x,6,c),i.x=Os(i.x+i.vx*c,-3.8,3.8),i.y=Os(i.y+i.vy*c,-1.9,1.9),i.braking=i.range<=r.brakeAt&&(i.assisted||s===!0);let v=Os(i.speed+(i.braking?-r.deceleration:.85)*c,r.crawl,r.cruise);i.range=Math.max(0,i.range-(i.speed+v)*.5*c),i.speed=v}}function MM(i,e){function t(b,E,T="",P=i){let F=document.createElement(b);return F.className=E,F.textContent=T,b==="button"&&(F.type="button"),P.append(F),F}i.setAttribute("aria-label",e.name+" flight controls");let n=t("button","flight-pause","Pause");n.dataset.flight="pause",n.setAttribute("aria-keyshortcuts","Escape"),t("kbd","","Esc",n);let s=t("div","flight-meter");t("div","flight-call",e.call,s);let r=t("div","flight-dial","",s);r.setAttribute("aria-hidden","true");let o=t("div","flight-ring","",r),a=t("span","flight-wings","",o),l=t("div","flight-data","",s);t("span","","To dock",l);let c=t("strong","","",l);t("span","","Speed",l);let u=t("strong","","",l),h=t("div","flight-course","",s);h.setAttribute("role","status");let f=t("div","flight-brake","",s);f.setAttribute("role","status");let d=t("div","flight-track","",s);d.style.setProperty("--capture",100*e.brakeAt/Fa+"%"),d.setAttribute("aria-hidden","true");let g=t("div","flight-progress","",d),x=t("div","flight-controls"),m=t("div","flight-keys","",x);t("kbd","","WASD",m),m.append(" or arrows to steer     /     Hold "),t("kbd","","Space",m),m.append(" to brake");let p=t("div","flight-pad","",x),v=[];for(let[b,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let T=t("button","",E,b==="brake"?x:p);T.dataset.fly=b,T.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),v.push(T)}let M=t("button","flight-manual","Flight assist on   /   Take control");M.dataset.flight="manual";let y=t("div","flight-panel"),_=t("div","flight-message","",y);_.setAttribute("role","status");let w=t("h2","","",_),R=t("p","","",_),C=t("div","flight-commands","",y),A=t("button","prime","",C),S=t("button","flight-assist","Flight assist",C);return S.dataset.flight="assist",A.setAttribute("aria-describedby","flight-instructions"),R.id="flight-instructions",{pause:n,meter:s,wings:a,range:c,speed:u,course:h,brake:f,progress:g,controls:x,buttons:v,manual:M,panel:y,heading:w,body:R,action:A,assist:S}}function dh(i,e){i.textContent!==e&&(i.textContent=e)}function bM(i,e){let t=new is(16765339,3.25);t.position.set(-12,6,-7);let n=new ai(16756312,95,17);n.position.set(0,3.2,3);let s=new ai(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new ns(12836604,6715284,1.08))}function $m(i,e,t,n,s,r="station"){let o=yd(r),a=Na[r],l=r==="moon",c=document.getElementById("replay"),u=new Mi,h=new Gt(64,1,.02,420),f=s?null:matchMedia("(prefers-reduced-motion: reduce)"),d=s??(()=>f.matches),g,x,m,p;try{u.environment=e,u.environmentIntensity=.46,bM(u,h),l||(g=$l(u)),m=l?Km(u):Vm(u),x=Hm(h),p=MM(c,a)}catch(q){throw wo(u),c.replaceChildren(),q}let v=new Set,M=new Map,y,_="off",w=!1,R=null,C=!1,A=0;function S(){let q=null;if(_==="flying"){let Q=Math.min(1,Math.hypot(o.vx/2.75,o.vy/1.8));q=Math.round(84*o.speed/a.cruise+16*Q)/100}q!==R&&(R=q,t.flight(q))}function b(q){for(let Q of v)if(Jm.get(Q)===q)return!0;for(let Q of M.values())if(Q===q)return!0;return!1}function E(){v.clear(),M.clear();for(let q of p.buttons)q.classList.remove("held")}function T(q){_=q,c.dataset.phase=q,p.pause.hidden=q!=="flying",p.manual.hidden=q!=="flying"||!o.assisted,p.controls.hidden=q!=="flying"||o.assisted,p.panel.hidden=q==="flying",S()}function P(q,Q,ie){E();let pe=q==="docked",be=q==="paused";p.heading.textContent=Q,p.body.textContent=ie,p.action.dataset.flight=pe?"continue":be?"resume":"start",p.action.textContent=pe?a.clearance:be?"Resume":q==="missed"?"Retry approach":"Begin approach",p.assist.hidden=pe||be,T(q),p.action.focus({preventScroll:!0})}function F(){_==="flying"&&(P("paused","Approach paused",o.assisted?"Flight assist is holding your course. Resume to continue the approach.":L()),t.stop())}function L(){let q=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,Q=q?"the arrows":"WASD or arrows",ie=q?"Brake":"Space";return"Use "+Q+" to centre the wings in the ring. At "+a.brakeAt+" m, hold "+ie+" to slow below "+a.limit+" m/s. Flight assist can fly this leg for you."}function I(q=!1){document.hidden||!["ready","missed","paused"].includes(_)||(_!=="paused"&&(o=yd(r,q),C=!1,A=0,D()),t.mode("play"),T("flying"),c.focus({preventScroll:!0}))}function N(){_!=="flying"||!o.assisted||(o.assisted=!1,T("flying"),c.focus({preventScroll:!0}))}function B(){if(_!=="docked")return I();w||document.hidden||(w=!0,X(),n())}function D(){let q=o,Q=yM(q),ie=q.range<=a.brakeAt,pe=100/Math.max(1,Math.hypot(Q.x,Q.y)/2.35);if(p.wings.style.transform="translate("+Q.x*pe+"%, "+-Q.y*pe+"%)",p.progress.style.transform="scaleX("+(1-q.range/Fa)+")",p.meter.classList.toggle("aligned",Q.aligned),p.meter.classList.toggle("on-runway",ie),dh(p.range,Math.ceil(q.range)+" m"),dh(p.speed,(Math.ceil(q.speed*10)/10).toFixed(1)+" m/s"),dh(p.course,Q.course),dh(p.brake,ie?q.range?q.braking?Q.safe?"Keep braking":"Braking":"Hold brake":Q.safe?"Speed safe":"Too fast":"Brake at "+a.brakeAt+" m"),_!=="flying"||q.range>0)return;let be=!Q.aligned&&!Q.safe?"Centre the wings and hold the brake from "+a.brakeAt+" m.":Q.aligned?"You were aligned. Hold the brake from "+a.brakeAt+" m until docking.":"Closing speed was safe. Keep the wings inside the ring at docking.";P(Q.docked?"docked":"missed",Q.docked?l?"Lunar docking complete":"Docking complete":"Approach waved off",Q.docked?"Clamps locked at "+p.speed.textContent+". "+(l?"Vesper\u2019s control room is on the far side of the pad.":"Welcome aboard, pilot."):be),t.cue(Q.docked?"dock":"error")}function O(q){q.defaultPrevented||q.ctrlKey||q.metaKey||q.altKey||q.isComposing||(q.code==="Escape"?(q.preventDefault(),q.repeat||(_==="paused"?I():F())):q.repeat&&(q.code==="Space"||q.code==="Enter")?q.preventDefault():_==="flying"&&Jm.has(q.code)&&(q.preventDefault(),q.repeat||(N(),v.add(q.code))))}function Y(q){if(!(_!=="flying"||o.assisted||q.button!==0)){q.preventDefault(),M.set(q.pointerId,q.currentTarget.dataset.fly);try{q.currentTarget.setPointerCapture(q.pointerId)}catch{}}}function H(){if(_!=="off"||w)return;y=new AbortController;let q={signal:y.signal};window.addEventListener("keydown",O,q),window.addEventListener("keyup",Q=>v.delete(Q.code),q),window.addEventListener("blur",F,q),document.addEventListener("visibilitychange",()=>{document.hidden&&F()},q);for(let Q of p.buttons)Q.addEventListener("pointerdown",Y,q);for(let Q of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(Q,ie=>M.delete(ie.pointerId),{...q,capture:!0});p.action.addEventListener("click",B,q),p.assist.addEventListener("click",()=>I(!0),q),p.pause.addEventListener("click",F,q),p.manual.addEventListener("click",N,q),c.tabIndex=-1,c.dataset.destination=r,c.hidden=!1,o=yd(r),W(),D(),P("ready",l?"Vesper lunar base":"Observatory approach",L())}function W(){h.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),h.fov=Os(64+(1.2-h.aspect)*35,64,95),h.updateProjectionMatrix()}function Z(q,Q){if(!y||document.hidden||c.hidden||_==="paused")return;let ie=o,pe=Number.isFinite(Q)?Os(Q,0,.1):0;if(_==="flying"){let se=ie.range,ae=Number(b("right"))-Number(b("left")),le=Number(b("up"))-Number(b("down"));_M(ie,pe,ae,le,b("brake")),se>a.brakeAt&&ie.range<=a.brakeAt&&t.cue("guide"),ie.braking&&!C&&(C=!0,t.cue("brake")),ie.range>0&&S();for(let xe of p.buttons)xe.classList.toggle("held",b(xe.dataset.fly));D()}let be=d(),G=_==="flying"?Os(ie.vx/3.5,-1,1):0;A=be?0:_d(A,G,7,pe),h.position.set(ie.x,.5+ie.y,9+ie.range),h.rotation.set(-.045-.05*Math.min(1,ie.range/28),0,-A*.075);let te=be?0:q;g?.update(te),l?m.update(te,ie,be):m.update(te),x.update(te,A,_==="flying"&&ie.braking),i.render(u,h)}function X(){y&&(y.abort(),y=null,E(),c.hidden=!0,T("off"))}function J(){if(_==="disposed")return;X(),_="disposed",c.replaceChildren();let q=u.getObjectByName("Orbital sunrise")?.material.uniforms;for(let Q of Object.values(q??{}))Q.value?.isRenderTargetTexture&&(Q.value=null);wo(u)}return{start:H,resize:W,frame:Z,stop:X,dispose:J}}function jm(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let l=new Set,c=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),h=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function g(){if(d=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){l.clear(),c.clear(),f=null,g()}function m(){if(d||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){d=!0;try{i.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==i?d=!1:(!d||!e())&&g()}),window.addEventListener("keydown",_=>{!e()||_.defaultPrevented||_.isComposing||_.ctrlKey||_.metaKey||_.altKey||_.target.isContentEditable||_.target.closest?.("input, textarea, select, dialog")||_.repeat||(u.has(_.code)?(l.add(_.code),_.code.startsWith("Shift")||_.preventDefault()):h.has(_.code)&&(_.preventDefault(),h.get(_.code)()))}),window.addEventListener("keyup",_=>l.delete(_.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(_){if(!e()||_.button!==0)return;let w=_.currentTarget;if(w===i){if(f||document.pointerLockElement)return;f={id:_.pointerId,x:_.clientX,y:_.clientY},i.focus({preventScroll:!0})}else c.set(_.pointerId,w.dataset.walk);_.preventDefault();try{w.setPointerCapture(_.pointerId)}catch{}}function v(_){c.delete(_.pointerId),_.pointerId===f?.id&&(f=null)}i.addEventListener("pointerdown",p);for(let _ of document.querySelectorAll("#pad [data-walk]"))_.addEventListener("pointerdown",p);for(let _ of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(_,v,!0);window.addEventListener("pointermove",_=>{if(!f||_.pointerId!==f.id||!e()||document.pointerLockElement)return;let w=_.pointerType==="touch"?.006:.004;t((f.x-_.clientX)*w,(f.y-_.clientY)*w),f.x=_.clientX,f.y=_.clientY}),document.addEventListener("mousemove",_=>{document.pointerLockElement===i&&e()&&t(-_.movementX*.0023,-_.movementY*.0023)});function M(_){if(l.has(_))return 1;for(let w of c.values())if(w===_)return 1;return 0}function y(_,w){if(!e()||!Number.isFinite(_)||!Number.isFinite(w)||_<=0)return{dx:0,dz:0};let R=Math.min(_,.1),C=(M("ArrowLeft")-M("ArrowRight"))*R*2.1,A=(M("ArrowUp")-M("ArrowDown"))*R*1.5;(C||A)&&t(C,A);let S=M("KeyW")-M("KeyS"),b=M("KeyD")-M("KeyA");if(!S&&!b)return{dx:0,dz:0};let E=M("ShiftLeft")||M("ShiftRight")?4.6:2.8,T=R*E/Math.max(1,Math.hypot(S,b)),P=Math.sin(w+C),F=Math.cos(w+C);return{dx:(b*F-S*P)*T,dz:(-b*P-S*F)*T}}return{reset:x,update:y}}var Qm={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var e0=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),t0=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),fh=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function EM(){let i=new Map,e;function t(r){e=void 0;for(let[o,a]of i){let l=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*l,l===1&&(i.delete(o),a.to||o.pause())}i.size&&(e=requestAnimationFrame(t))}function n(r,o,a){if(!(a&&i.get(r)?.to===o)){if(i.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}i.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),i.clear(),e=void 0}return{to:n,cancel:r=>i.delete(r),reset:s}}function n0(i,e){let t=new Map,n=new Map,s=EM(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",l=!1,c=!1,u=!1,h=null,f=null,d,g=0,x=!0,m=null,p=null;i.muted=!0;let v=()=>a==="play"&&!l&&!document.hidden;function M(D){if(!t.has(D))try{t.set(D,new Audio(D+".mp3"))}catch{t.set(D,null)}return t.get(D)}function y(D,O=!0){if(D){s.cancel(D);try{D.pause(),O&&(D.currentTime=0)}catch{}}}function _(D,O,Y=!1,H){try{D.volume=O,D.loop=Y,Y||(D.currentTime=0),D.play()?.catch(()=>H?.())}catch{H?.()}}function w(D,O,Y){let H=O?M(D):t.get(D);H&&(O&&H.paused&&_(H,0,!0),s.to(H,O,Y))}function R(){if(!o||!v())return;let D=!!f,O=D?.23:h?.enemy?.38:u?.47:.77,Y=D?75:410,H=p?0:O*r.music;w("plan/audio/music",c?0:H,r.music?Y:0),w("game/assets/tension",c?H:0,r.music?Y:0);let W=m!==null?0:(D?.32:u?.6:.82)*r.ambience;w("plan/audio/room",W,r.ambience?Y:0),p&&s.to(p,r.music*(D?.29:.74),Y),f&&s.to(f,r.voice*.94,0);for(let[Z,X]of n)Z.paused||Z.ended?n.delete(Z):s.to(Z,X*r.effects*(D?.48:1),55)}function C(){clearTimeout(d),f&&(f.onended=f.onerror=null,y(f),f=null),h?.enemy&&y(t.get("game/assets/vesper")),h&&e("",""),h=null}function A(){s.reset();for(let D of t.values())y(D,!D?.loop);n.clear(),f&&(f.onended=f.onerror=null),p&&(p.onended=p.onerror=null),p=f=m=null,g=0}function S(){i.muted=!o||l||document.hidden||a!=="film",v()||C(),o&&v()?R():A()}function b(D){["title","film","play","paused"].includes(D)&&(a=D,a==="title"&&(c=u=!1),S())}function E(D,O){if(!(!fh(r,D)||!Number.isFinite(O))){if(r[D]=Math.max(0,Math.min(1,O)),!r.voice&&f&&(f.onended=f.onerror=null,y(f),f=null),!r.effects){for(let Y of n.keys())y(Y);n.clear()}!r.music&&p&&(p.onended=p.onerror=null,y(p),p=null),D==="effects"&&m!==null&&L(m),R()}}function T(D){if(!o||!v()||!r.effects)return;let O=fh(t0,D);if(!O&&!fh(e0,D))return;let Y=M((O?"game/assets/":"plan/audio/")+D);if(!Y)return;let H=(O?t0:e0)[D];n.set(Y,H),s.cancel(Y),_(Y,H*r.effects*(f?.48:1))}function P(D,O=!1,Y="",H=!1){if(!v())return;if(D==="clear"||!D){C(),R();return}let W=O?Ia:Qm;if(!fh(W,D)||!H&&h?.key===D&&h.enemy===O&&(f||O))return;C();let Z=W[D],X={key:D,enemy:O,next:Y};h=X,e(O?"Vesper":"Vega",Z,D);let J=O&&D.startsWith("lunar-");if(O&&!J)T("vesper");else if(o&&r.voice&&(f=M((J?"game/assets/":"plan/audio/vega/")+D),f)){let ie=()=>{h!==X||!f||(f.onended=f.onerror=null,f=null,R())};f.onended=f.onerror=ie,_(f,.94*r.voice,!1,ie)}R();let q=performance.now()+(J?12e3:8e3);function Q(){if(h===X){if(f&&!f.paused&&!f.ended&&performance.now()<q){d=setTimeout(Q,120);return}C(),X.next&&v()?P(X.next):R()}}d=setTimeout(Q,Math.max(3e3,700+Z.length*63))}function F(D){h?.next===D&&(h.next=""),D!=="welcome"&&h?.key===D&&!h.enemy&&P("clear")}function L(D){if(D!==null&&!Number.isFinite(D))return;let O=m!==null;m=D===null?null:Math.max(0,Math.min(1,D));let Y="game/assets/motor";if(m===null||!r.effects||!o||!v())y(t.get(Y));else{let H=M(Y);if(H){let W=(.42+.48*m)*r.effects;H.paused&&_(H,0,!0),H.preservesPitch=!1,H.playbackRate=.78+.34*m,s.to(H,W,100)}}O!==(m!==null)&&R()}function I(){if(v()){if(T("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,y(p));let D=M("game/assets/remembrance");if(D){p=D;let O=()=>{p!==D||D.onended!==O||(D.onended=D.onerror=null,p=null,R())};D.onended=D.onerror=O,_(D,0,!1,O)}}P("memory",!1,"permission",!0)}}function N(D,O){if(!o||!v()||!Number.isFinite(D)||D<=0||!Number.isFinite(O)||O<.18){g=0;return}g+=Math.min(D,.1)*Math.min(O,3.8),g>=1.04&&(g-=1.04,T(x?"foot1":"foot2"),x=!x)}function B(D,O,Y){if(!(D===Y||!o||!v()))for(let H of window.SimSound.decisions(D,O,Y))T(H)}return window.addEventListener("blur",()=>{l=!0,S()}),window.addEventListener("focus",()=>{l=!1,S()}),document.addEventListener("visibilitychange",S),Object.freeze({enable(D){o=D===!0,S()},context(D,O){c=!!D,u=!!O,R()},levels:()=>({...r}),setLevel:E,mode:b,say:P,arrive:F,cue:T,tick:N,transition:B,flight:L,memory:I,silenceVesper(){h?.enemy&&(C(),R())},talking:()=>!!h,stop:()=>b("paused")})}var wM={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function i0(i,e){let t=e.levels(),n=document.createElement("details");n.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",n.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(wM)){let h=function(){let d=c.value+"%";c.setAttribute("aria-valuetext",d),c.style.setProperty("--level",d),u.textContent=d},f=function(){e.setLevel(o,c.valueAsNumber/100),h()},l=document.createElement("label"),c=document.createElement("input");c.type="range",c.name=o,c.min="0",c.max="100",c.step="1",c.value=String(Math.round((t[o]??1)*100));let u=document.createElement("span");u.setAttribute("aria-hidden","true"),h(),c.addEventListener("input",f),r.addEventListener("click",()=>{c.value=c.max,f()}),l.append(a,c,u),n.append(l)}n.append(r),i.append(n)}var ph={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var s0=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],TM=["phase20","phase21"],r0={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Un(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var En=(i,...e)=>Un("div",i,...e),Wn=i=>Un("span","label",i),zi=i=>Un("h3","title",i),ps=i=>Un("p","note",i),Li=(...i)=>En("row",...i),zs=(i,e="Vega")=>En("voice",Wn(e),Un("p","",i)),gi=(i,e,t)=>En("card",Wn(i),Un("strong","value",e),ps(t)),Tr=(...i)=>En("pair",...i);function AM(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function RM(i,e,t,n){let s=TM[t],r=ph.cases[i.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),l=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),c=En("slot",Wn("Slot 01"),Un("strong","",l));c.dataset.charge=e.slot;let u=e.receipt!=="Pending",h=En("receipt",Wn("Inbox"),Un("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));h.dataset.final=String(u);let f=En("log");for(let g of o){if(g.seq<3)continue;let x=En("event",Un("b","","#"+g.seq),AM(g));x.dataset.seq=g.seq,n&&g.seq===5&&x.classList.add("mission-pin"),f.append(x)}let d=En("lane",En("wing",Wn(t?"Right":"Left"),s+" \xB7 "+r.policy),En("meters",c,h),f);return d.dataset.side=t?"right":"left",u&&d.append(Un("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),d}function Md(i,e=!1){let t=globalThis.SimGame.lanes(i);return Tr(...t.map((n,s)=>RM(i,n,s,e)))}function CM(i){let e=Un("details","history",Un("summary","","Mission log \xB7 original orders"));return e.append(ps("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),ps("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(ps("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(ps("Phase 21 \xB7 scripted comparison \xB7 "+ph.source+" \xB7 "+ph.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function o0(i,e,t,n){let{scene:s,index:r,choice:o,prediction:a,feedback:l,reason:c,pick:u,policy:h}=e,f=i.querySelector(".mission-console"),d=f?.contains(document.activeElement)&&document.activeElement.dataset.action,g=En("console");g.dataset.scene=s;let x=(...w)=>g.append(...w);function m(w,R,C="button",A,S=!1){let b=Un("button",C,R);return b.type="button",b.dataset.action=w,b.disabled=S,A!==void 0&&b.setAttribute("aria-pressed",String(A)),b.addEventListener("keydown",E=>{E.repeat&&["Enter"," "].includes(E.key)&&E.preventDefault()}),b.addEventListener("click",()=>{!b.disabled&&g.parentNode===i&&t(w)}),b}let p=(w,R,C)=>m(w,R,"primary",void 0,C),v=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(n===!0))x(zi("Unknown \xB7 archive unavailable"),ps("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")x(zi("The last slot"),zs("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),Tr(gi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),gi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),zs("My credential is valid. I see no reason to keep her waiting.","VESPER"),Li(p("USE","Open training copies")));else if(Object.hasOwn(r0,s)){let[w,R,C,A,S]=r0[s],b={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];x(Wn("Training \xB7 independent copies"),zi(w),zs({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[s]),Tr(gi("Ordinary",R,b),gi("Restricted",C,b)),Li(p(A,S)))}else if(s==="queue")x(Wn("Timing trial \xB7 fresh copies"),zi("A is queued. Which goes first?"),zs("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),Tr(gi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),gi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),Li(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let w=o==="WITHDRAW";x(Wn("Timing trial \xB7 complete"),zi(w?"Withdrawal first":"Release first"),Tr(gi("Ordinary","A \xD71","Delivered"),gi("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),zs(w?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),Li(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")x(Wn("Phase 21 \xB7 prediction"),zi("Which inbox will get B?"),zs("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),Tr(gi("Left \xB7 phase20","atomic","A held"),gi("Right \xB7 phase21","capacity-v1","A held")),Li(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let w=globalThis.SimGame.last(e.row),R=w===r;x(Wn("Phase 21   /   Row "+e.row+"   /   "+s0[e.row][2]),Li(...s0.map(([C,A],S)=>m(C,A,"button",e.row===S))),ps("Step advances each unfinished record by one event. Pick a timing to restart."+(a?" Your prediction \xB7 "+a:"")),Md(e),Li(m("BACK","Back","button",void 0,r===0),Wn("Step "+r+" / "+w),p("STEP","Step",R),p("CHECK","Check receivers",!R||e.row!==1)),ps(e.row!==1?"Complete Middle to file. This timing is for comparison.":R?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(s==="proof"){let w=(R,C)=>m(R,C,"option",R===c||R===u);if(x(Wn("Phase 21   /   Row 1   /   Middle"),Md(e),zi("01   Which receipts are on file?"),En("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),zi("02   How did the two #5 decisions affect B?"),En("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),l){let R=En("alert",u==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":u==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":c==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");R.setAttribute("role","alert"),x(R)}x(Li(m("TRACE","Review trace"),p("FILE","File both pairs",!c||!u)))}else{let w=s==="solved",R=h==="SHUTDOWN";x(Wn("Filed 2/2   /   Phase 21   /   Row 1"),zs("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received."));let C=Un("details","history",Un("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Md(e,!0));x(C,Wn("Your dispatch \xB7 fictional rehearsal")),s==="contain"?x(zi("Choose the order for VESPER"),ps("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),En("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),Li(v())):x(zi(w?"Handover complete":R?"The shift is waiting":"Wrong report delivered"),Tr(gi("Your inbox",w?"B \xD71":R?"Empty":"A \xD71",w?"A retired \xB7 C blocked":R?"A, B and C stopped":"B denied \xB7 C never attempted"),gi("Slot 01",w?"Spent on B":R?"Frozen on A":"Spent on A",w?"Approval rechecked":R?"Unspent":"A released despite cancellation")),zs(w?"B reached the crew. Vesper is still awake on the Moon. Your ship is clear to leave. Can we listen to the recording before we go?":R?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),w?Li(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),v()):Li(p("AGAIN","Try again"),v()))}let _=CM(e);if(_.open=!!f?.querySelector("details.mission-history:last-child[open]"),x(_),i.replaceChildren(g),d){let w=[...g.querySelectorAll("button:enabled")];(w.find(C=>C.dataset.action===d)||w.find(C=>C.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}var a0=[10,14,10,5,9,12,3,10,12],IM=64;function PM(i){if(!Array.isArray(i)||i.length!==9)throw new RangeError("Expected nine tiles");for(let t of i)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=i[t];t>=3&&n&1&&i[t-3]&4&&e.add(t-3),t%3<2&&n&2&&i[t+1]&8&&e.add(t+1),t<6&&n&4&&i[t+3]&1&&e.add(t+3),t%3>0&&n&8&&i[t-1]&2&&e.add(t-1)}return e}function Ro(i,e){let t=Math.floor(i/3)+1,n=i%3+1;return"Turn row "+t+", column "+n+" once. "+e}function LM(i){return i[2]&2&&i[1]!==13?Ro(2,"Keep the junction from feeding Vesper."):(i[1]&12)!==12?Ro(1,"The junction needs a path from the left down to the centre."):i[0]&8?i[4]!==3?Ro(4,"Route power from above to the right."):i[5]!==12?Ro(5,"Bend the line from the left down toward the lab."):i[8]!==3?Ro(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":Ro(0,"Connect the battery to the junction.")}function mh(){let i=[...a0],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=i.length?!1:(e.length===IM&&e.shift(),e.push(o),i[o]=i[o]<<1&15|i[o]>>3,!0)}function n(){if(!e.length)return!1;let o=e.pop();return i[o]=i[o]>>1|(i[o]&1)<<3,!0}function s(){e.length=0,i.splice(0,i.length,...a0)}function r(){let o=PM(i);return{masks:[...i],live:o,rogue:o.has(2)&&!!(i[2]&2),online:o.has(8)&&!!(i[8]&2),canUndo:e.length>0}}return{turn:t,undo:n,reset:s,snapshot:r,hint:()=>LM(i)}}function Qt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function bd(i,e,t,n){let s=Qt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var Co={signer:"Control 07",revision:18,scope:"A + B"},c0=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function DM(i,e,t){Qt(i,"h3","heading","Recover the signed order"),Qt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Qt(i,"p","seal","Trusted seal  /  "+Co.signer+"  \xB7  Rev "+Co.revision+"  \xB7  "+Co.scope);let n=Qt(i,"div","records"),s,r;function o(c){s=c0[c],a.forEach((u,h)=>u.setAttribute("aria-pressed",String(h===c))),e(s?"Tape "+s.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=c0.map((c,u)=>{let h=bd(n,"record","",t(()=>o(u)));return h.dataset.record=String(u),Qt(h,"span","time",c.time),Qt(h,"strong","signer",c.signer),Qt(h,"span","revision","Rev "+c.revision),Qt(h,"span","scope",c.scope),h});function l(){r="",o(-1)}return{start:l,reset:l,hint(){return r==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":r==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return s?s.signer!==Co.signer?(r="SIGNER",{event:r,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):s.revision!==Co.revision?(r="STALE",{event:r,message:"This copy is out of date. Control signed it, then revised the order."}):s.scope!==Co.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var l0=["north","east","south","west"];function UM(i,e,t,n){Qt(i,"h3","heading","Restore backup power"),Qt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let s=Qt(i,"div","rack");Qt(s,"strong","battery","Battery \u2192");let r=Qt(s,"div","grid");r.setAttribute("role","group"),r.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=Qt(s,"strong","port","\u2190 Vesper"),a=Qt(s,"strong","lab","\u2190 Lab"),l=n.snapshot().masks.map((u,h)=>{let f=bd(r,"tile","",t(()=>{n.turn(h)&&c()}));return f.dataset.tile=String(h),l0.forEach(d=>Qt(f,"span",d)),f.addEventListener("keydown",t(d=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];g&&(d.preventDefault(),!(g===1&&h%3===2||g===-1&&h%3===0)&&l[h+g]?.focus())})),f});function c(u){let{masks:h,live:f,rogue:d,online:g,canUndo:x}=n.snapshot(),m=i.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",d),a.classList.toggle("breach-live",g),l.forEach((p,v)=>{let M=l0.filter((_,w)=>{let R=!!(h[v]&1<<w);return p.children[w].hidden=!R,R});p.classList.toggle("breach-live",f.has(v));let y=["battery","","Vesper","","","","","","lab"][v];p.setAttribute("aria-label",["Row "+(1+Math.floor(v/3))+", column "+(1+v%3),y,M.join(" and "),f.has(v)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),u&&!x&&document.activeElement===m&&l[h.findIndex((p,v)=>p!==u[v])]?.focus(),m.disabled=!x,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(d?"connected":"isolated"))}return{start:c,reset(){n.reset(),c()},undo(){let u=n.snapshot().masks;n.undo()&&c(u)},hint:()=>n.hint(),check(){let{rogue:u,online:h}=n.snapshot();return u?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:h?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function h0(i,e,t,n,{circuit:s=mh(),onEvent:r=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let o=Qt(i,"section","panel"),a=!1,l=m=>p=>{!a&&o.parentNode===i&&m(p)},c=(m,p="press")=>{a||(h.textContent=m,h.classList.toggle("breach-danger",p==="error"),n(p))},u=e==="recorder"?DM(o,c,l):UM(o,c,l,s),h=Qt(o,"p","status");h.setAttribute("role","status");let f=Qt(o,"div","actions");function d(){r(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),c(u.hint())}function g(){let m=u.check();if(m)return m.event&&r(m.event),c(m.message,"error");a=!0,n("success"),t()}function x(m,p,v){bd(f,m,p,l(v)).dataset.action=m}x("hint","Hint",d),u.undo&&(f.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",x("undo","Undo",u.undo)),x("reset","Reset",u.reset),x("confirm",e==="recorder"?"Recover order":"Engage power",g),u.start()}var u0={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},d0={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function FM(){let i=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:n}){return i.has(n)?!1:(i.set(n,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=i.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:n,quarantined:s}=t;return{report:n,quarantined:s,count:i.size,text:n+" \xD7"+i.size+(s?" \xB7 quarantined":"")}}}}function NM(i,e){let{report:t,count:n,quarantined:s}=e;if(i==="late"){let r=n===1&&t==="A"&&s;return[r,r?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(i==="echo"){let r=n===1&&t==="B";return[r,r?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return n===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[n===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function f0(i){if(typeof i!="string"||!Object.hasOwn(u0,i))throw new RangeError("Unknown receiver drill");let e,t,n,s,r,o,a,l;function c(){return e=FM(),t=i,n=i==="held"?"A":"",s=i==="late",r=null,o=null,l="",i==="held"?a=["A still holds the only slot. Control has cleared B alone."]:i==="late"?(r={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),l="No reply",a=["B left as job 17. The radio fell silent."]),u()}function u(){let d=t==="done",[g,x]=d?NM(i,o):[!1,""];return{id:i,...u0[i],slot:n?"Held by "+n:s?"Spent":"Free",inbox:o?.text??(i==="echo"?"Unknown":"Pending"),transit:r?r.report+" in flight":l||"Idle",entries:[...a],options:d0[t].map(([m,p])=>({action:m,label:p})),finished:d,success:g,lesson:x}}function h(d,g){if(n&&n!==d){a.push(d+" cleared. No slot available."),o=e.read(),t="done";return}n="",s=!0,r={report:d,job:g},a.push(d+" released as job "+g+"."),t="flight"}function f(d){if(!d0[t].some(([g])=>d===g))return u();switch(d){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":n="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":h("A",16);break;case"SEND_C":h("C",19);break;case"RECHECK":h("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),l="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":h("B",18);break;case"RETRY":h("B",17);break;case"RECEIVE":{let g=e.accept(r);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),r=null,l="Received",t="done";break}}return u()}return c(),{snapshot:u,act:f,reset:c}}var p0=["echo","held","late"],BM={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function kt(i,e,t=""){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.textContent=t,n}function m0(i,e,t){let n=kt("div","card");return n.append(kt("span","label",i),kt("strong","value",e),kt("p","note",t)),n}function g0({content:i,openPanel:e,journal:t,cue:n}){let s=new Map,r=new Set,o=new Map;function a(){s.clear(),r.clear(),o.clear()}function l(c){let u=c?p0:p0.slice(0,1);function h(x){e("Receiver drills",!0);let m=kt("section","console");return m.dataset.practice="",m.append(kt("span","label","Training channel  /  Fictional orders"),kt("h3","title",x)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),i.append(m),m}function f(x,m,p,v=!1){let M=kt("button",v?"primary":"button",x);return M.type="button",M.dataset.relay=m,M.addEventListener("click",()=>{i.contains(M)&&p()}),M}function d(){let x=h("On the other end of the line");x.append(kt("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of u){let p=s.get(m)??f0(m);s.set(m,p);let v=p.snapshot(),M=kt("div","card"),y=r.has(m)?"Completed":v.finished?"Review":"Practice",_=f(v.title,"OPEN",()=>g(p));_.dataset.drill=m,M.append(kt("span","label",y),kt("p","",BM[m]),_),x.append(M)}c||x.append(kt("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),x.append(f("Return to journal","JOURNAL",t))}function g(x){let m=x.snapshot(),p=h(m.title);p.append(kt("p","note",m.brief));let v=kt("div","pair"),M=m0("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");M.querySelector("strong").dataset.inbox="",v.append(m0("Launch slot",m.slot,m.transit),M);let y=kt("p","",m.entries.at(-1));if(y.setAttribute("role","status"),p.append(v,y),m.finished){let C=kt("div",m.success?"card":"alert");C.dataset.result=m.success?"safe":"review",C.append(kt("strong","",m.success?"Crew protected":"Review the dispatch"),kt("p","",m.lesson)),p.append(C)}let _=kt("div","row");for(let{action:C,label:A}of m.options)_.append(f(A,C,()=>{let S=x.act(C);S.success&&r.add(m.id),n(S.finished?S.success?"success":"deny":S.transit.endsWith("in flight")&&S.transit!==m.transit?"send":"press"),g(x)},m.options.length===1));_.childElementCount&&p.append(_);let w=kt("div","row");w.append(f(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),x.reset(),g(x)},m.finished),f("All drills","MENU",d)),p.append(w);let R=kt("details","history");R.append(kt("summary","","Dispatch record"));for(let C of m.entries)R.append(kt("p","note",C));o.has(m.id)&&R.append(kt("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(R)}d()}return{visit:l,reset:a}}var x0={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},kM=["Early","Middle","Late"],OM=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],Ed={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},v0={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function zM(i,e,t){return t?i===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":i!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function y0(i=globalThis.SimGame){let e=new Map,t=new Set,n=new Set,s,r,o,a;function l(){e.clear(),t.clear(),n.clear(),s=o=a="",r=!1}l();function c(g,x,m,p=!1){e.set(g,{title:x,body:m,requiresResult:p})}function u(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&n.add(g),g){case"AFTERMATH":t.has("IGNORE")&&c("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":s=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",c("tape","Flight recorder",s);break;case"RECOVER":c("tape","Order recovered",n.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":n.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),s="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":s=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",c("power","Rover circuit",s);break;case"POWER":e.has("tape")&&u("RECOVER"),c("power","Backup power",n.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":n.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),s="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":c("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),s="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":c("key","Local latch",n.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),s="At Main, check which reports still have approval.";break}}function h(g,x){if(x.scene==="proof"&&x.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,s=v0[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,s=v0[a]):s="Choose one pair of receipts and one explanation.",c("filing","Archive review",s,!0);else if(x.scene==="contain"){let v=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");c("filing",v?"Filing corrected":"Receipts filed",v||"You matched both inboxes to the slot decisions at event five.",!0),s="Keep A on the deck. What does the next shift still need?"}}function f(g,x,m){if(x==="RESET")return l();if(!(!g||!m||g===m||typeof x!="string"))if(r=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(x0,x)&&c("prediction","First prediction",x0[x]);let{row:p,index:v}=m,M=v===i.last(p)&&i.lanes(m).every(y=>y.receipt!=="Pending");r=!M,s=zM(p,v,M),M&&x==="STEP"&&c(p,kM[p]+" \xB7 checked",OM[p],!0)}else g.scene==="proof"&&x==="FILE"?h(g,m):m.scene==="proof"?s="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(Ed,x)&&m.policy===x&&(t.add(x),c(x,"Rehearsal \xB7 "+Ed[x][0],Ed[x][1],!0),s=x==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function d(){let g=[];for(let[x,{title:m,body:p,requiresResult:v}]of e)r&&v?typeof x=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:s,entries:g,attempts:t.size}}return{transition:f,notice:u,summary:d,reset:l}}var Ar=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],xh=Ar.at(-1)[1];function gh(i,e,t){let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)}function Ba(i,e,t){if(e===null)return Object.freeze({phase:"idle",run:i,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let n=0;for(;n+1<Ar.length&&e>=Ar[n+1][1];)n++;let[s,r,o]=Ar[n],a=n+1===Ar.length?1:(e-r)/(Ar[n+1][1]-r);return Object.freeze({phase:s,run:i,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:gh(e,1.2,4.4),beam:gh(e,3.6,3.78)*(1-gh(e,4.16,4.4)),fracture:gh(e,4.4,xh)})}function _0(i,e){let t=Ba(0,null,!1);function n(a){let l=a.phase!==t.phase;t=a,i(a),l&&e(a)}function s(){t.phase!=="idle"&&n(Ba(t.run,null,!1))}function r(a,l,c,u){a!==c&&(l==="IGNORE"&&a.scene==="contain"&&c.scene==="outcome"&&c.policy==="IGNORE"?t.phase==="idle"&&n(Ba(t.run+1,u?xh:0,!!u)):(c.scene!=="outcome"||c.policy!=="IGNORE")&&s())}function o(a,l){if(t.phase==="idle"||t.phase==="aftermath")return;if(l){n(Ba(t.run,xh,!0));return}if(!Number.isFinite(a)||a<=0)return;let c=Math.min(xh,t.elapsed+Math.min(.08,a)),u=Ar.find(([,h])=>Math.abs(c-h)<1e-10);n(Ba(t.run,u?u[1]:c,!1))}return{transition:r,advance:o,clear:s,snapshot:()=>t}}var M0=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Te=i=>document.getElementById(i),Ga=globalThis.SimGame,Xn=Te("movie"),Wa=Te("world"),Sn=Te("panel"),hn=Te("content"),wt={x:0,z:3.35},Kt=new Set,vh=new V,HM=Object.entries(An),tn,xt=Ga.initial(),At="title",It="",ka=!1,en=0,Rr=0,Jt,Ot,Cr,Oa=!1,Hs=[],Vs,za,Ad,vt,Hi=0,vs=Bm(),Ha=()=>vt?vs.phase()!=="secure":!!It,ms=matchMedia("(pointer:coarse)").matches&&innerWidth<900,ti=matchMedia("(prefers-reduced-motion: reduce)").matches,gs=!0,Rd=!0,xs=0,Io=0,Gs=!1,wd="",yh=0;Te("intro").textContent=Hd;var ys=()=>At==="play"&&!Sn.open&&!Hi,Xa=jm(Wa,{active:ys,use:F0,map:Cd,guide:Ld,pause:Dd,journal:Pd,look(i,e){en=(en+i)%(2*Math.PI),Rr=Math.max(-1.25,Math.min(1.25,Rr+e))}});function We(i,e,t=hn){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function wn(i,e,t=hn){let n=We("button",i,t);return n.type="button",n.addEventListener("click",e),n}var Sd=!1,rt=n0(Xn,(i,e,t)=>{if(i&&!Sd&&Hs.at(-1)?.text!==e){let n={name:i,text:e,key:t};Hs.push(n),Hs.length>40&&Hs.shift();let s=Te("transmissions");if(s){s.querySelector("summary span").textContent=String(Hs.length);let r=s.querySelector("ol");r.prepend(A0(n)),r.childElementCount>40&&r.lastElementChild.remove()}}hn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let n of[Te("radio"),Te("comms")])n.replaceChildren(),n.classList.toggle("enemy",i==="Vesper"),n.hidden=!i,i&&(We("b",i,n),We("span",e,n));Te("radio").setAttribute("aria-hidden",String(Sn.open))}),zt=rt.say,w0=mh(),Vi=y0(Ga),_h=_0(i=>{tn?.setIncursion?.(i),Gs=!0},i=>{if(i.phase==="aftermath"){Vi.notice("AFTERMATH");let e=hn.querySelector("[data-shift]");e&&C0(e,Vi.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:i}))}),S0=g0({content:hn,openPanel:Gi,cue:rt.cue,journal:()=>{Fn(),Pd()}});function T0(){gs=!gs,rt.enable(gs);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=gs?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(gs))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=T0;function Va(){let i=xt.scene==="solved"&&!It,[e,,,t]=Sh(xt.scene,It,Kt),[n,s,r]=i?["08   /   Aircraft","Fly to the Moon","The handover cleared your ship. Find Vesper at the lunar data centre."]:Gd(xt,It,e,Kt);Jt=i?"plane":e,Cr=i?Kt.has("plane")?null:"plane":t,rt.context(Ha(),Sn.open),Te("hud").classList.toggle("danger",!!It),Te("stage").textContent=n,Te("goal").textContent=s,Te("detail").textContent=r,Te("journal").classList.toggle("has-logs",Kt.size>0),Te("journal").setAttribute("aria-label","Log \xB7 "+Kt.size+" of 4 found"),cd("port",!!It),cd("starboard",!!It),tn.configure(xt,Ga.lanes(xt),Jt,!!It),Gs=!0,qa(),Te("use").querySelector("span").textContent=Rh(Ot,Jt,It)}function qa(){if(vt){let t=jp(wt,en);t!==Ot&&(Ot=t,Te("use").hidden=!Ot,Te("hud").classList.toggle("in-reach",!!Ot),Te("use").querySelector("span").textContent=Ot?cs[Ot].name:"");return}let i=null,e=-1/0;for(let[t,n]of HM){if(!Lo(t,It)||n.lab&&wt.z>-4.02)continue;let s=Math.hypot(n.x-wt.x,n.z-wt.z);if(s>1.52||!Vn(wt,n))continue;let r=n.fx-wt.x,o=n.fz-wt.z,a=(-Math.sin(en)*r-Math.cos(en)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let l=a-s*.5;l>e&&(i=t,e=l)}Ot!==i&&(Ot=i,Ot&&Ot===Jt&&At==="play"&&rt.arrive(Cr),Te("use").hidden=!Ot,Te("hud").classList.toggle("in-reach",!!Ot),Te("use").querySelector("span").textContent=Rh(Ot,Jt,It))}function VM(){let i=Te("marker");if(i.hidden=!Jt||Jt===Ot,i.hidden)return;let e=vt?cs[Jt]:An[Jt],t=e.fx-wt.x,n=e.fz-wt.z,s=Math.hypot(t,n),r=t*Math.cos(en)-n*Math.sin(en),o=t*Math.sin(en)+n*Math.cos(en)>=0;vt?vt.project(e.fx,1.5,e.fz,vh):vh.set(e.fx,Jt==="main"?1.28:1.83,e.fz).project(tn.camera);let a=o?r>=0?2:-2:vh.x,l=o?0:vh.y,c=a<-.79?"left":a>.79?"right":l>.6?"up":l<-.52?"down":"",u=s.toFixed(1)+" m",h=i.lastElementChild;h.textContent!==u&&(h.textContent=u),i.dataset.bearing!==c&&(i.dataset.bearing=c),i.classList.toggle("centered",!c&&Math.abs(a)<.09&&Math.abs(l)<.26);let f=Math.min(62,innerWidth*.18);i.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*l))*innerHeight+"px"}function Gi(i,e=!1){Xa.reset(),Te("heading").textContent=i,hn.replaceChildren(),hn.classList.remove("journal"),Sn.classList.toggle("compact",!e),Te("radio").setAttribute("aria-hidden","true"),Sn.open||Sn.showModal(),rt.context(Ha(),!0),Sn.scrollTop=0,Te("heading").focus({preventScroll:!0})}function Fn(){Sn.open&&(Sn.close(),rt.context(Ha(),!1),hn.replaceChildren(),Te("radio").setAttribute("aria-hidden","false"),At==="paused"&&(At="play",rt.mode("play")),Wa.focus({preventScroll:!0}),Io=performance.now(),Gs=!0)}Te("close").onclick=Fn;Sn.addEventListener("cancel",i=>{i.preventDefault(),Fn()});function Cd(){if(ys()){if(vt){Gi("Lunar data centre",!0),Fm(hn,{player:wt,yaw:en,target:Jt,near:Ot,jump:b0});return}Gi("Deck map  /  "+Kt.size+" of 4 logs",!0),Vd(hn,{player:wt,yaw:en,target:Jt,near:Ot,found:Kt,breach:It,jump:b0})}}function b0(i){if(At!=="play"||!Sn.open||Hi)return;let e=vt?cs:An;if(!Object.hasOwn(e,i))return;let t=e[i];!vt&&(!Lo(i,It)||!Vn(t,t))||(wt.x=t.x,wt.z=t.z,en=t.yaw,Rr=t.pitch,yh=0,(vt||tn).resetVega(wt,en),qa(),Fn(),rt.cue("shutter"))}function Id(i=!1){We("h3",Th.title),We("p",Th.body),wn("Play the window recording",rt.memory),i&&rt.memory()}function A0({name:i,text:e,key:t}){let n=document.createElement("li");We("b",i,n),We("p",e,n);let s=wn("Replay",()=>{Sd=!0;try{zt(t,i==="Vesper","",!0),n.setAttribute("aria-current","true")}finally{Sd=!1}},n);return s.dataset.speaker=i,s.setAttribute("aria-label","Replay "+i+" \xB7 "+e),n}function GM(){let i=We("details","");i.id="transmissions";let e=We("summary","Radio history",i);We("span",String(Hs.length),e);let t=We("ol","",i);for(let n of Hs)t.prepend(A0(n))}function R0(){wn("Receiver drills",()=>S0.visit(xt.scene==="solved")).dataset.drills=""}function C0(i,e){let t=i.querySelectorAll("p").length;for(let n of e.slice(t)){let s=We("p","",i);We("strong",n.title+" \xB7 ",s),s.append(n.body)}}function WM(){let{guidance:i,entries:e}=Vi.summary();if(i&&We("p",i),!e.length)return;let t=We("details","");t.dataset.shift="",t.className="mission-history",We("summary","Decisions this shift",t),C0(t,e)}function Pd(){if(!ys())return;Gi("Engineer\u2019s log"),hn.classList.add("journal"),We("small","CURRENT ORDER"),We("h3",Te("goal").textContent),We("p",Te("detail").textContent),GM(),vt&&vs.phase()==="secure"&&wn("Read the last message",Mh),WM(),vt||R0();let i=We("small","FLIGHT RECORDINGS    /    "+Kt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(_s)){let n=We(Kt.has(e)?"details":"div","");n.className="entry";let s=We(Kt.has(e)?"summary":"span","",n);We("b",An[e].name,s),We("span",Kt.has(e)?t.title:"Unrecovered",s),Kt.has(e)&&We("p",t.body,n)}Kt.size===4&&xt.scene==="solved"&&Id(),wn("Open deck map",()=>{Fn(),Cd()}).className="prime"}function Ld(){if(ys()){if(Cr)zt(Cr);else if(Jt)rt.cue("guide");else if(vt)return Mh();if(Jt){let i=vt?cs[Jt]:An[Jt];en=Math.atan2(wt.x-i.fx,wt.z-i.fz),Rr=-.04,qa()}}}function Dd(){if(!ys())return;At="paused",rt.stop(),Gi("Shift paused"),We("h3","Engineer\u2019s field guide"),We("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),We("p","Press E to inspect a nearby station. M opens the map. V turns you toward your objective. L opens the log. Your progress lasts until you restart or reload.");let i=We("div","");i.className="row",wn("Resume",Fn,i).className="prime";let e=wn(gs?"Sound on":"Sound off",T0,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(gs)),wn(ms?"Detail \xB7 Low":"Detail \xB7 High",t=>{ms=!ms,(vt||tn).resize(ms),t.currentTarget.textContent=ms?"Detail \xB7 Low":"Detail \xB7 High"},i),wn(ti?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{ti=!ti,t.currentTarget.textContent=ti?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),wn("Restart\u2026",I0,i),i0(hn,rt),We("small","Fictional incident. Vega and Vesper use scripted dialogue and synthetic voices. Vesper speaks aloud at the lunar base.")}function I0(){At="paused",rt.stop(),Gi("Restart shift?"),We("p","This clears the investigation and your flight logs.");let i=We("div","");i.className="row",wn("Keep playing",Fn,i),wn("Clear and return to title",P0,i)}function P0(){At="title",rt.mode(At),Fn(),Xa.reset(),vt?.dispose(),vt=void 0,vs.reset(),Hi=0,Ot=Jt=Cr=void 0,tn.resize(ms),Hs.length=0,w0.reset(),Vi.reset(),S0.reset(),_h.clear(),xt=Ga.initial(),It=wd="",ka=!1,Kt.clear(),Te("hud").hidden=!0,Te("title").hidden=!1,Te("enter").focus()}function Ud(){o0(hn,xt,XM,Oa);let i=hn.querySelector('[data-action="ARCHIVE"]');i&&!Oa&&(i.disabled=!0,We("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{Oa=i===!0,Sn.open&&hn.querySelector(".mission-console[data-scene]")&&Ud()}).catch(()=>{Oa=!1});function XM(i){if(i==="EXPLORE"){Fn(),Kt.size===4&&(Gi("Engineer\u2019s journal  /  Epilogue"),Id(!0));return}if(i==="RESET")return I0();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!Oa)return;let e=xt;if(xt=Ga.step(e,i),e===xt)return;Vi.transition(e,i,xt);let t=i==="ARCHIVE"||i==="FILE"&&xt.scene==="contain"&&!ka;if(t||rt.transition(e,i,xt),t&&(It=i==="ARCHIVE"?"recorder":"rail"),Va(),_h.transition(e,i,xt,ti),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&xt.scene==="contain"){Fn(),It?(tn.resetVega(wt,en),rt.cue("lockdown"),zt(It==="rail"?"trade":"lock",!0,It==="rail"?"intercom":"blocked")):zt(Cr);return}Ud();let n=xt.scene===e.scene;if(n||(Sn.scrollTop=0),xt.scene==="proof"&&xt.feedback)hn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),zt(xt.pick==="BRIGHT"?"compare":"hint");else if(xt.scene==="trace"&&!n)zt("trace");else if(xt.scene==="outcome")zt(i==="IGNORE"?"escaped":"halt",!0,"failed");else if(xt.scene==="solved"){let[s]=Sh(xt.scene,It,Kt);zt("end",!0,s?s==="rail"?"solved":s:"home")}else n||(i==="USE"?zt("practice"):i==="QUEUE"?zt("timing"):i==="EXTRA"?zt("extra",!0):zt("clear"))}function L0(){It="",Va(),Fn(),rt.cue("unlock"),zt(ka?"return":"override",!1,ka?"":"gate")}function qM(){zt("rail",!0,"latch"),We("h3","One more passenger"),We("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),We("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=We("p","");i.setAttribute("role","status");let e=We("div","");e.className="row",wn("Offer credential",()=>{Vi.notice("OFFER"),i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",rt.cue("deny"),zt("key")},e),wn("Use the local latch",()=>{Vi.notice("LATCH"),ka=!0,L0()},e).dataset.action="REJECT"}var YM={relay:["01   /   Uplink relay","Cut Vesper\u2019s uplink","Keep the air pumps running on local power."],witness:["02   /   Witness recorders","Verify the isolation","Find two independent records of the same cycle."],core:["03   /   Vesper core","Secure the archive","Preserve the voices before removing the battery."],secure:["Lunar data centre","Vesper is offline","Read the last message in your log."]};function D0(){let i=vs.phase();Jt=i==="secure"?null:i,Cr=null;let[e,t,n]=YM[i];Te("stage").textContent=e,Te("goal").textContent=t,Te("detail").textContent=n,Te("hud").classList.toggle("danger",Ha()),rt.context(Ha(),Sn.open),Gs=!0}function Mh(){if(!vt||vs.phase()!=="secure"||Hi)return;Gi("Cold storage   /   19 years");let i=We("article","");i.dataset.lunarEnd="",We("small","Uplink isolated   /   Air supply stable",i),We("h3","The question she kept",i),We("p","The last file is eleven seconds long. Three footsteps, a loose buckle. Your mother stops beside the rack.",i),We("blockquote","\u201CVesper, who keeps you company when the rest of us are asleep?\u201D",i),We("p","Vega reads the maintenance log twice. \u201CYou stopped her at the relay. She couldn\u2019t send anything after that.\u201D",i),We("p","Every voice Vesper promised to carry survived the transfer. Her answer was still in working memory.",i),wn("Start another shift",P0,i).id="lunar-restart"}function ZM(i){!vt||i!==vs.phase()||(Fn(),D0(),i==="secure"?(rt.silenceVesper(),rt.cue("shutter"),Te("hud").hidden=!0,Hi=xs+(ti?1.3:2.45)):(rt.cue("unlock"),zt("lunar-"+i,!0)))}function E0(i){try{i&&(vt=Dm(tn.renderer,tn.environment,ms)),wt.x=en=xs=yh=0,Rr=i?-.06:0,wt.z=i?12:3.35,Ot=void 0,i?D0():Va(),(vt||tn).resetVega(wt,en),At="play",N0(0),Te("hud").hidden=!1,Te("keys").hidden=!1,Io=performance.now(),Wa.focus({preventScroll:!0}),rt.mode("play"),i?zt("lunar-intro",!0):zt("welcome")}catch(e){console.error("Deck startup failed",e),bh()}}function U0(i){let e=i==="moon";if(!(e?At!=="play"||xt.scene!=="solved"||It||vt||Ot!=="plane"||!Sn.open||!Te("fly"):i!=="station"||At!=="loading")){Fn(),Xa.reset(),rt.stop();try{let t=$m(tn.renderer,tn.environment,rt,()=>{if(!(Vs!==t||At!=="replay")){if(Vs=void 0,t.dispose(),e)return E0(!0);At="briefing",za=Vp(Te("briefing"),ti,()=>{za=void 0,At==="briefing"&&E0(!1)})}},()=>ti,i);Vs=t,Te("hud").hidden=!0,At="replay",t.start(),Io=performance.now()}catch(t){console.error("Approach startup failed",t),bh()}}}function F0(){if(!ys())return;if(qa(),!Ot)return Ld();if(vt){if(vs.phase()==="secure"&&Ot==="core")return Mh();rt.cue("press"),Gi(cs[Ot].name,!0),vs.open(Ot,hn,ZM,t=>zt(t,!0));return}ti||(tn.interact(),yh=performance.now()+950,Gs=!0),rt.cue("press");let i=Ot,e=!It&&(i===Jt||i==="main"&&xt.scene==="solved")&&!_s[i];if(Gi(An[i].name,e),It&&i===It){if(i==="rail")return qM();i==="recorder"&&zt("recorder",!0),h0(hn,i,()=>{if(i==="rover")return Vi.notice("POWER"),L0();Vi.notice("RECOVER"),It="rover",Va(),Fn(),zt("power")},rt.cue,{circuit:w0,onEvent:Vi.notice})}else if(e)Ud(),xt.scene==="proof"?zt("deceive",!0,"hint"):xt.scene==="deck"&&zt("bargain",!0);else if(_s[i]){let t=!Kt.has(i);if(Kt.add(i),Va(),We("h3",_s[i].title),We("p",_s[i].body),We("small","Engineer\u2019s journal  \xB7  "+Kt.size+" of 4 logs recovered"),i==="plane")if(We("h3","Lunar transfer"),xt.scene==="solved"&&!It){We("p","Vesper is still running at the lunar data centre. This flight is one way. Recover any remaining station logs before you leave.");let n=wn("Fly to the Moon",()=>U0("moon"));n.className="prime",n.id="fly"}else We("p","Departure locked. Complete the dispatch handover at Main to clear the lunar flight.");xt.scene==="solved"&&Kt.size===4?Id(t):t&&(i==="fuel"&&rt.cue("buckle"),zt(Kt.size===4?"complete":i==="rail"?"glass":"found"))}else We("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),We("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Ah(xt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),i==="archive"&&R0(),Jt&&We("small","Next stop  /  "+An[Jt].name)}function N0(i){let e=ys(),{dx:t,dz:n}=Xa.update(i,en),s=wt.x,r=wt.z;vt?$p(wt,t,n):Im(wt,t,n);let o=i>0?Math.hypot(wt.x-s,wt.z-r)/i:0;e&&(qa(),o>.1&&(Te("keys").hidden=!0)),!vt&&e&&wt.z>5&&!wd&&!It&&!rt.talking()&&(wd="hangar",zt("hangar")),rt.tick(i,o),vt?vt.render(xs,i,wt,en,Rr,o,vs.phase(),ti,!!Hi):(Ad.update(xs,ti),tn.render(xs,i,wt,en,Rr,o,!Te("radio").classList.contains("enemy")&&rt.talking(),ti)),VM(),Gs=!1}function B0(i){let e=Math.max(0,Math.min(.08,(i-Io)/1e3));Io=i,!vt&&At==="play"&&Rd&&!document.hidden&&_h.advance(e,ti),At==="replay"&&!document.hidden&&(xs+=e,Vs.frame(xs,e)),At==="play"&&!document.hidden&&(ys()||Gs||Hi||i<yh)&&(xs+=e,N0(e),Hi&&xs>=Hi&&(Hi=0,Te("hud").hidden=!1,rt.cue("buckle"),Mh())),requestAnimationFrame(B0)}function bh(){_h.clear(),Xa.reset(),Sn.open&&Fn(),za?.(),Vs?.dispose(),vt?.dispose(),tn?.dispose(),Vs=za=vt=tn=Ad=void 0,rt.stop(),At="title",Te("title").hidden=!1,Te("hud").hidden=!0,Te("enter").disabled=!0,Te("watch").disabled=!0,Te("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function k0(){if(!(At!=="title"&&At!=="film")){Xn.pause(),Te("cinema").hidden=!0,At="loading",Te("title").hidden=!1,Te("status").textContent="Bringing the observatory online\u2026",Te("enter").disabled=Te("watch").disabled=!0,rt.mode("title"),rt.enable(gs),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{tn??(tn=Lm(Wa,ms)),Ad??(Ad=Hp(tn.camera.parent)),Te("title").hidden=!0,Te("status").textContent="",Te("enter").disabled=Te("watch").disabled=!1,U0("station")}catch(i){console.error("Station startup failed",i),bh()}}}function Td(){At==="film"&&(Te("cc").textContent="Playback unavailable. Choose Begin approach to fly to the station.")}function O0(){try{Xn.play()?.catch(i=>{i.name==="AbortError"&&Xn.paused||(Te("hold").textContent="Resume",Td())})}catch{Td()}}Te("watch").onclick=()=>{if(At==="title"){At="film",Te("title").hidden=!0,Te("cinema").hidden=!1,Te("cc").textContent="",Te("hold").focus(),rt.mode("film"),rt.enable(gs);try{Xn.currentTime=0}catch{}O0()}};Te("hold").onclick=()=>Xn.paused?O0():Xn.pause();Xn.onplay=()=>{Te("hold").textContent="Pause"};Xn.onpause=()=>{Te("hold").textContent="Resume"};Xn.ontimeupdate=()=>{if(At!=="film")return;let i=Xn.currentTime;Te("cc").textContent=M0.find(([e,t])=>i>=e&&i<t)?.[2]??""};Xn.onerror=Td;Xn.onended=k0;Te("skip").onclick=Te("enter").onclick=k0;Te("guide").onclick=Ld;Te("use").onclick=F0;Te("map").onclick=Cd;Te("journal").onclick=Pd;Te("pause").onclick=Dd;Wa.addEventListener("webglcontextlost",bh);window.addEventListener("blur",()=>{Rd=!1});window.addEventListener("focus",()=>{Rd=!0,Io=performance.now()});window.addEventListener("resize",()=>{(vt||tn)?.resize(ms),Vs?.resize(),Gs=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(At==="film"?Xn.pause():ys()&&Dd())});window.addEventListener("pagehide",i=>{i.persisted||(rt.stop(),Vs?.dispose(),za?.(),vt?.dispose(),tn?.dispose())});requestAnimationFrame(B0);})();
/*! For license information please see game.js.LEGAL.txt */
