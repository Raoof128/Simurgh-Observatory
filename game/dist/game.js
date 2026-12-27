(()=>{var Vi=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),fn={gate:Vi("Gate overlook",-4,-4.22),rail:Vi("Window rail",0,-6.1,0,.06),archive:Vi("Receiver archive",4,-4.22),recorder:Vi("Flight recorder",-5.75,-1,Math.PI/2),main:Vi("Main console",0,1.45,0,-.09,1.5),orrery:Vi("Orrery",5.75,-1,-Math.PI/2),fuel:Vi("Fuel pumps",-6,5,Math.PI),plane:Vi("Aircraft",0,5.4,Math.PI,.08),rover:Vi("Service rover",4.6,4.85,Math.PI)};function mf(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","glass"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n==="rail"?"glass":n?"hangar":"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Eo(i,e){return!e||fn[i].lab===(e==="rail")}var gf="You\u2019re the engineer on call. A rogue courier has taken the last dispatch slot. Find Vega and get the next shift\u2019s report home.",fs={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a little bell. I offered to fix it once."},fuel:{title:"Open mic",body:"I pulled the old pump recordings for my sister. On the day Mum died, the pumps were quiet for eleven minutes. You can hear a little bell moving across the deck, stopping every few steps."},orrery:{title:"First orbit",body:"There\u2019s a groove around the model where Vega dragged one foot while I was teaching her to walk. I got called away halfway through her first lap. When I came back she\u2019d done six."},rail:{title:"The owner\u2019s request",body:"My sister wants eleven minutes of pump audio sent home for Mum\u2019s memorial. She filed it as C. Vesper said yes before I could tell her who clears a flight."}},Ds={title:"At her own pace",body:"With B safely home, we play C here by the window. Between each little chime I can hear a foot scrape, then lift clean off the deck. \u201CShe said if I ever lost sight of her, I could follow the bell,\u201D Vega says. \u201CMay I record that for your sister?\u201D"};var Km=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],jm=`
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
  </svg>`;function Us(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function Qm(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":fs[i]?"Flight log":fn[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function xf(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=jm;let u=l.querySelector("svg");o&&Us(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let f=document.createElement("div");f.className="chart-index",Km.forEach(([x,m,p],v)=>{let{name:M,fx:y,fz:_}=fn[x],w=document.createElement("button");w.type="button",w.dataset.jump=x,w.disabled=!Eo(x,o);let R=w.disabled?"sealed":x===n?"target":x===s?"here":"";w.className=(m<0?"port ":"starboard ")+R,w.style.top=(p+9)/24*100+"%";let P=document.createElement("span");P.textContent=String(v+1).padStart(2,"0"),P.setAttribute("aria-hidden","true");let T=document.createElement("small");T.textContent=Qm(x,w.disabled,n,s,r),w.append(P,M,T),w.addEventListener("click",()=>a(x)),f.append(w);let S=Us(u,"g",{class:"chart-pin "+R}),b=m*Math.max(2,8.85-Math.abs(p-_));Us(S,"path",{class:"chart-leader",d:`M${y} ${_}H${b}L${m*8.85} ${p}H${m*10.4}`}),Us(S,"circle",{cx:y,cy:_,r:.65}),Us(S,"text",{x:y,y:_+.24,"text-anchor":"middle"}).textContent=v+1,w.disabled||(Us(S,"circle",{cx:y,cy:_,r:1.18,fill:"transparent",stroke:"none"}),S.addEventListener("click",()=>w.click()),w.onfocus=w.onpointerenter=()=>S.classList.add("lit"),w.onblur=w.onpointerleave=()=>S.classList.remove("lit"))}),Us(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let h=document.createElement("span");h.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(h,g),c.append(l,f,d),i.replaceChildren(c)}function vf(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+fn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function hh(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":fn[i].name:""}var Zf=0,Kh=1,Jf=2;var ra=1,$f=2,Fi=3,Ji=0,rn=1,on=2,ts=0,Vs=1,oa=2,jh=3,Qh=4,Kf=5,Ms=100,jf=101,Qf=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,ac=204,cc=205,od=206,ad=207,cd=208,ld=209,hd=210,ud=211,fd=212,dd=213,pd=214,Nc=0,Bc=1,Oc=2,Gs=3,kc=4,Hc=5,zc=6,Vc=7,Gc=0,md=1,gd=2,ns=0,xd=1,vd=2,yd=3,_d=4,Md=5,Wc=6,bd=7;var eu=300,tr=301,nr=302,Xc=303,qc=304,aa=306,St=1e3,_s=1001,lc=1002,Un=1003,Ed=1004;var ca=1005;var Mt=1006,Yc=1007;var Dt=1008;var _i=1009,tu=1010,nu=1011,Zr=1012,Zc=1013,is=1014,qn=1015,Ni=1016,Jc=1017,$c=1018,Jr=1020,iu=35902,su=35899,ru=1021,ou=1022,Fn=1023,Or=1026,$r=1027,Kc=1028,la=1029,au=1030,jc=1031;var Qc=1033,ha=33776,ua=33777,fa=33778,da=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,cl=37809,ll=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,yl=37820,_l=37821,Ml=36492,bl=36494,El=36495,wl=36283,Sl=36284,Tl=36285,Al=36286;var Bo=2300,hc=2301,oc=2302,kh=2400,Hh=2401,zh=2402;var wd=3200,Sd=3201;var Rl=0,Td=1,ss="",vt="srgb",Ws="srgb-linear",Oo="linear",mt="srgb";var zs=7680;var Vh=519,Ad=512,Rd=513,Cd=514,cu=515,Id=516,Pd=517,Ld=518,Dd=519,Gh=35044,lu=35048;var hu="300 es",ni=2e3,ko=2001;var $i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,Do=Math.PI/180,kr=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function e0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t0(i,e,t){return i!==e?(t-i)/(e-i):0}function Uo(i,e,t){return(1-t)*i+t*e}function n0(i,e,t,n){return Uo(i,e,1-Math.exp(-t*n))}function i0(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function s0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a0(i,e){return i+Math.random()*(e-i)}function c0(i){return i*(.5-Math.random())}function l0(i){i!==void 0&&(yf=i);let e=yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(i){return i*Do}function u0(i){return i*kr}function f0(i){return(i&i-1)===0&&i!==0}function d0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function p0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),h=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:Do,RAD2DEG:kr,generateUUID:ir,clamp:ot,euclideanModulo:uu,mapLinear:e0,inverseLerp:t0,lerp:Uo,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:o0,randFloat:a0,randFloatSpread:c0,seededRandom:l0,degToRad:h0,radToDeg:u0,isPowerOfTwo:f0,ceilPowerOfTwo:d0,floorPowerOfTwo:p0,setQuaternionFromProperEuler:m0,normalize:En,denormalize:Nr},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],h=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==d||l!==h||u!==g){let m=1-a,p=c*d+l*h+u*g+f*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let _=Math.sqrt(M),w=Math.atan2(_,p*v);m=Math.sin(m*w)/_,a=Math.sin(a*w)/_}let y=a*v;if(c=c*m+d*y,l=l*m+h*y,u=u*m+g*y,f=f*m+x*y,m===1-a){let _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],d=r[o+1],h=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*h-l*d,e[t+1]=c*g+u*d+l*f-a*h,e[t+2]=l*g+u*h+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),h=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new H,_f=new Zt,tt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],y=s[7],_=s[2],w=s[5],R=s[8];return r[0]=o*x+a*v+c*_,r[3]=o*m+a*M+c*w,r[6]=o*p+a*y+c*R,r[1]=l*x+u*v+f*_,r[4]=l*m+u*M+f*w,r[7]=l*p+u*y+f*R,r[2]=d*x+h*v+g*_,r[5]=d*m+h*M+g*w,r[8]=d*p+h*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,h=l*r-o*c,g=t*f+n*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=h*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fh.makeScale(e,t)),this}rotate(e){return this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fh=new tt;function fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=Ho("canvas");return i.style.display="block",i}var Mf={};function Hr(i){i in Mf||(Mf[i]=!0,console.warn(i))}function Fd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:e,whitePoint:n,transfer:Oo,toXYZ:bf,fromXYZ:Ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:bf,fromXYZ:Ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var lt=g0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Ho("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x0=0,zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var v0=0,ph=new H,wn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_s,s=_s,r=Mt,o=Dt,a=Fn,c=_i,l=i.DEFAULT_ANISOTROPY,u=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ir(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case St:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case St:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=eu;wn.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(h+1)/2,_=(p+1)/2,w=(u+d)/4,R=(f+x)/4,P=(g+m)/4;return M>y&&M>_?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=R/n):y>_?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=P/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=R/r,s=P/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new wn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Ba.subVectors(this.max,wo),wr.subVectors(e.a,wo),Sr.subVectors(e.b,wo),Tr.subVectors(e.c,wo),ds.subVectors(Sr,wr),ps.subVectors(Tr,Sr),Fs.subVectors(wr,Tr);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Fs.z,Fs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Fs.z,0,-Fs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Fs.y,Fs.x,0];return!mh(t,wr,Sr,Tr,Ba)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,wr,Sr,Tr,Ba))?!1:(Oa.crossVectors(ds,ps),t=[Oa.x,Oa.y,Oa.z],mh(t,wr,Sr,Tr,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new H,new H,new H,new H,new H,new H,new H,new H],pi=new H,Na=new Ln,wr=new H,Sr=new H,Tr=new H,ds=new H,ps=new H,Fs=new H,wo=new H,Ba=new H,Oa=new H,Ns=new H;function mh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var y0=new Ln,So=new H,gh=new H,Dn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):y0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(gh)),this.expandByPoint(So.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wi=new H,xh=new H,ka=new H,ms=new H,vh=new H,Ha=new H,yh=new H,pc=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xh.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ka),a=ms.dot(this.direction),c=-ms.dot(ka),l=ms.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xh).addScaledVector(ka,d),h}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){vh.subVectors(t,e),Ha.subVectors(n,e),yh.crossVectors(vh,Ha);let o=this.direction.dot(yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,e);let c=a*this.direction.dot(Ha.crossVectors(ms,Ha));if(c<0)return null;let l=a*this.direction.dot(vh.cross(ms));if(l<0||c+l>o)return null;let u=-a*ms.dot(yh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,r,o,a,c,l,u,f,d,h,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,d,h,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,f,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),o=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,g=l*u,x=l*f;t[0]=d+x*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,g=l*u,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=g*l-h,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+x,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,M0)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),gs.crossVectors(n,Wn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),gs.crossVectors(n,Wn)),gs.normalize(),za.crossVectors(Wn,gs),s[0]=gs.x,s[4]=za.x,s[8]=Wn.x,s[1]=gs.y,s[5]=za.y,s[9]=Wn.y,s[2]=gs.z,s[6]=za.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],y=n[11],_=n[15],w=s[0],R=s[4],P=s[8],T=s[12],S=s[1],b=s[5],E=s[9],A=s[13],U=s[2],L=s[6],D=s[10],C=s[14],I=s[3],B=s[7],z=s[11],O=s[15];return r[0]=o*w+a*S+c*U+l*I,r[4]=o*R+a*b+c*L+l*B,r[8]=o*P+a*E+c*D+l*z,r[12]=o*T+a*A+c*C+l*O,r[1]=u*w+f*S+d*U+h*I,r[5]=u*R+f*b+d*L+h*B,r[9]=u*P+f*E+d*D+h*z,r[13]=u*T+f*A+d*C+h*O,r[2]=g*w+x*S+m*U+p*I,r[6]=g*R+x*b+m*L+p*B,r[10]=g*P+x*E+m*D+p*z,r[14]=g*T+x*A+m*C+p*O,r[3]=v*w+M*S+y*U+_*I,r[7]=v*R+M*b+y*L+_*B,r[11]=v*P+M*E+y*D+_*z,r[15]=v*T+M*A+y*C+_*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*h-n*c*h)+x*(+t*c*h-t*l*d+r*o*d-s*o*h+s*l*u-r*c*u)+m*(+t*l*f-t*a*h-r*o*f+n*o*h+r*a*u-n*l*u)+p*(-s*a*u-t*c*f+t*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=f*m*l-x*d*l+x*c*h-a*m*h-f*c*p+a*d*p,M=g*d*l-u*m*l-g*c*h+o*m*h+u*c*p-o*d*p,y=u*x*l-g*f*l+g*a*h-o*x*h-u*a*p+o*f*p,_=g*f*c-u*x*c-g*a*d+o*x*d+u*a*m-o*f*m,w=t*v+n*M+s*y+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(x*d*r-f*m*r-x*s*h+n*m*h+f*s*p-n*d*p)*R,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*R,e[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*h-n*c*h)*R,e[4]=M*R,e[5]=(u*m*r-g*d*r+g*s*h-t*m*h-u*s*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*h+t*c*h)*R,e[8]=y*R,e[9]=(g*f*r-u*x*r-g*n*h+t*x*h+u*n*p-t*f*p)*R,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*h-t*a*h)*R,e[12]=_*R,e[13]=(u*x*s-g*f*s+g*n*d-t*x*d-u*n*m+t*f*m)*R,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*R,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,h=r*u,g=r*f,x=o*u,m=o*f,p=a*f,v=c*l,M=c*u,y=c*f,_=n.x,w=n.y,R=n.z;return s[0]=(1-(x+p))*_,s[1]=(h+y)*_,s[2]=(g-M)*_,s[3]=0,s[4]=(h-y)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+M)*R,s[9]=(m-v)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),a=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,u=1/o,f=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ni)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ko)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ni)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ko)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new H,mi=new $e,_0=new H(0,0,0),M0=new H(1,1,1),gs=new H,za=new H,Wn=new H,wf=new $e,Sf=new Zt,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b0=0,Tf=new H,Rr=new Zt,Xi=new $e,Va=new H,To=new H,E0=new H,w0=new Zt,Af=new H(1,0,0),Rf=new H(0,1,0),Cf=new H(0,0,1),If={type:"added"},S0={type:"removed"},Cr={type:"childadded",child:null},_h={type:"childremoved",child:null},nn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new gn,n=new Zt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new tt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Af,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(Cf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Af,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(Cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Va.copy(e):Va.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(To,Va,this.up):Xi.lookAt(Va,To,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new H(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new H,qi=new H,Mh=new H,Yi=new H,Ir=new H,Pr=new H,Pf=new H,bh=new H,Eh=new H,wh=new H,Sh=new ft,Th=new ft,Ah=new ft,ys=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),qi.subVectors(n,t),Mh.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(qi),c=gi.dot(Mh),l=qi.dot(qi),u=qi.dot(Mh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),Sh.fromBufferAttribute(e,t),Th.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),qi.subVectors(e,t),gi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),gi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,n),Pr.subVectors(r,n),bh.subVectors(e,n);let c=Ir.dot(bh),l=Pr.dot(bh);if(c<=0&&l<=0)return t.copy(n);Eh.subVectors(e,s);let u=Ir.dot(Eh),f=Pr.dot(Eh);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ir,o);wh.subVectors(e,r);let h=Ir.dot(wh),g=Pr.dot(wh);if(g>=0&&h<=g)return t.copy(r);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Pr,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Pf.subVectors(r,s),a=(f-u)/(f-u+(h-g)),t.copy(s).addScaledVector(Pf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=uu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rh(o,r,e+1/3),this.g=Rh(o,r,e),this.b=Rh(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return lt.workingToColorSpace(pn.copy(this),e),Math.round(ot(pn.r*255,0,255))*65536+Math.round(ot(pn.g*255,0,255))*256+Math.round(ot(pn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=vt){lt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Ga);let n=Uo(xs.h,Ga.h,t),s=Uo(xs.s,Ga.s,t),r=Uo(xs.l,Ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ie;Ie.NAMES=Nd;var T0=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Vs,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dt=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new H,Wa=new ce,A0=0,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gh&&(e.usage=this.usage),e}};var Go=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Me=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=0,ei=new $e,Ch=new nn,Lr=new H,Xn=new Ln,Ao=new Ln,tn=new H,Xe=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fu(e)?Wo:Go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Ch.lookAt(e),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Xn.min,Ao.min),Xn.expandByPoint(tn),tn.addVectors(Xn.max,Ao.max),Xn.expandByPoint(tn)):(Xn.expandByPoint(Ao.min),Xn.expandByPoint(Ao.max))}Xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(Lr.fromBufferAttribute(e,l),tn.add(Lr)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new H,c[P]=new H;let l=new H,u=new H,f=new H,d=new ce,h=new ce,g=new ce,x=new H,m=new H;function p(P,T,S){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),h.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),h.sub(d),g.sub(d);let b=1/(h.x*g.y-g.x*h.y);isFinite(b)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(b),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(b),a[P].add(x),a[T].add(x),a[S].add(x),c[P].add(m),c[T].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,T=v.length;P<T;++P){let S=v[P],b=S.start,E=S.count;for(let A=b,U=b+E;A<U;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let M=new H,y=new H,_=new H,w=new H;function R(P){_.fromBufferAttribute(s,P),w.copy(_);let T=a[P];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),y.crossVectors(w,T);let b=y.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,b)}for(let P=0,T=v.length;P<T;++P){let S=v[P],b=S.start,E=S.count;for(let A=b,U=b+E;A<U;A+=3)R(e.getX(A+0)),R(e.getX(A+1)),R(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,f=new H;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new et(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lf=new $e,Bs=new pc,Xa=new Dn,Df=new H,qa=new H,Ya=new H,Za=new H,Ih=new H,Ja=new H,Uf=new H,$a=new H,Te=class extends nn{constructor(e=new Xe,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Ih.fromBufferAttribute(f,e),o?Ja.addScaledVector(Ih,u):Ja.addScaledVector(Ih.sub(t),u))}t.add(Ja)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Xa.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Xa,Df)===null||Bs.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,_=M;y<_;y+=3){let w=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Ka(this,p,e,n,l,u,f,w,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Ka(this,o,e,n,l,u,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,h.start),M=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,_=M;y<_;y+=3){let w=y,R=y+1,P=y+2;s=Ka(this,p,e,n,l,u,f,w,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,y=m+2;s=Ka(this,o,e,n,l,u,f,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function C0(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ji,a),c===null)return null;$a.copy(a),$a.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($a);return l<t.near||l>t.far?null:{distance:l,point:$a.clone(),object:i}}function Ka(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,qa),i.getVertexPosition(c,Ya),i.getVertexPosition(l,Za);let u=C0(i,e,t,n,qa,Ya,Za,Uf);if(u){let f=new H;ys.getBarycoord(Uf,qa,Ya,Za,f),s&&(u.uv=ys.getInterpolatedAttribute(s,a,c,l,f,new ce)),r&&(u.uv1=ys.getInterpolatedAttribute(r,a,c,l,f,new ce)),o&&(u.normal=ys.getInterpolatedAttribute(o,a,c,l,f,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};ys.getNormal(qa,Ya,Za,d.normal),u.face=d,u.barycoord=f}return u}var Ke=class i extends Xe{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function g(x,m,p,v,M,y,_,w,R,P,T){let S=y/R,b=_/P,E=y/2,A=_/2,U=w/2,L=R+1,D=P+1,C=0,I=0,B=new H;for(let z=0;z<D;z++){let O=z*b-A;for(let G=0;G<L;G++){let X=G*S-E;B[x]=X*v,B[m]=O*M,B[p]=U,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=w>0?1:-1,u.push(B.x,B.y,B.z),f.push(G/R),f.push(1-z/P),C+=1}}for(let z=0;z<P;z++)for(let O=0;O<R;O++){let G=d+O+L*z,X=d+O+L*(z+1),Y=d+(O+1)+L*(z+1),J=d+(O+1)+L*z;c.push(G,X,J),c.push(X,Y,J),I+=6}a.addGroup(h,I,T),h+=I,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function I0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function du(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Cl={clone:sr,merge:xn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new H,Ff=new ce,Nf=new ce,Wt=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Nf),t.subVectors(Nf,Ff)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Ur=1,mc=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let c=new Wt(Dr,Ur,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Dr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qo=class extends wn{constructor(e=[],t=tr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ts});r.uniforms.tEquirect.value=t;let o=new Te(s,r),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=Mt),new mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ct=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ji=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Bt=class extends wn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Un,u=Un,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new $e,Bf=new $e,ja=[],Of=new Ln,U0=new $e,Ro=new Te,Co=new Dn,Qi=class extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Of.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Co.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Bf.multiplyMatrices(n,Fr),Ro.matrixWorld=Bf,Ro.raycast(e,ja);for(let o=0,a=ja.length;o<a;o++){let c=ja[o];c.instanceId=r,c.object=this,t.push(c)}ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bt(new Float32Array(s*this.count),s,this.count,Kc,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ph=new H,F0=new H,N0=new tt,ti=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ph.subVectors(n,t).cross(F0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ph),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||N0.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Dn,B0=new ce(.5,.5),Qa=new H,bs=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],h=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],M=r[13],y=r[14],_=r[15];if(s[0].setComponents(l-o,h-u,p-g,_-v).normalize(),s[1].setComponents(l+o,h+u,p+g,_+v).normalize(),s[2].setComponents(l+a,h+f,p+x,_+M).normalize(),s[3].setComponents(l-a,h-f,p-x,_-M).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,h-d,p-m,_-y).normalize();else if(s[4].setComponents(l-c,h-d,p-m,_-y).normalize(),t===ni)s[5].setComponents(l+c,h+d,p+m,_+y).normalize();else if(t===ko)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=B0.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pi=new $e,Li=new bs,xc=class i{constructor(){this.coordinateSystem=ni}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Pi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Pi,s.coordinateSystem,s.reversedDepth),Li.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Pi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Pi,s.coordinateSystem,s.reversedDepth),Li.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Pi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Pi,s.coordinateSystem,s.reversedDepth),Li.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Pi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Pi,s.coordinateSystem,s.reversedDepth),Li.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Pi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Li.setFromProjectionMatrix(Pi,s.coordinateSystem,s.reversedDepth),Li.containsPoint(e))return!0}return!1}clone(){return new i}};function Lh(i,e){return i-e}function O0(i,e){return i.z-e.z}function k0(i,e){return e.z-i.z}var Wh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},Pn=new $e,H0=new Ie(1,1,1),kf=new bs,z0=new xc,ec=new Ln,ks=new Dn,Io=new H,Hf=new H,V0=new H,Dh=new Wh,mn=new Te,tc=[];function G0(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,i.getComponent(r,o))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Hs(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Yo=class extends Te{constructor(e,t,n=t*2,s){super(new Xe,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Bt(t,e,e,Fn,qn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Bt(t,e,e,la,is);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Bt(t,e,e,Fn,qn);n.colorSpace=lt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),f=new et(u,c,l);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new et(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Pn),this.getBoundingBoxAt(r,ec).applyMatrix4(Pn),e.union(ec)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Pn),this.getBoundingSphereAt(r,ks).applyMatrix4(Pn),e.union(ks)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Lh),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Pn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(H0.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Lh),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(s&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let f=t.getAttribute(u),d=n.getAttribute(u);G0(f,d,c);let h=f.itemSize;for(let g=f.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<h;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*h,l*h)}if(s){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(u+d,c+o.getX(d));for(let d=o.count,h=f;d<h;d++)r.setX(u+d,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=s[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:d}=l,h=r.index,g=h.array,x=e-f;for(let m=u;m<u+d;m++)g[m]=g[m]+x;h.array.copyWithin(t,u,u+d),h.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=l,d=r.attributes;for(let h in d){let g=d[h],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new Ln,o=n.index,a=n.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(Io.fromBufferAttribute(a,u))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new Dn;this.getBoundingBoxAt(e,ec),ec.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=s.start,u=s.start+s.count;l<u;l++){let f=l;o&&(f=o.getX(f)),Io.fromBufferAttribute(a,f),c=Math.max(c,r.center.distanceToSquared(Io))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Lh);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Hs(this._multiDrawCounts,s),Hs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Hs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Hs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Hs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Xe,this._initializeGeometry(r));let o=this.geometry;r.index&&Hs(r.index.array,o.index.array);for(let a in r.attributes)Hs(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;mn.material=this.material,mn.geometry.index=o.index,mn.geometry.attributes=o.attributes,mn.geometry.boundingBox===null&&(mn.geometry.boundingBox=new Ln),mn.geometry.boundingSphere===null&&(mn.geometry.boundingSphere=new Dn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=s[l];mn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,mn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,mn.geometry.boundingBox),this.getBoundingSphereAt(l,mn.geometry.boundingSphere),mn.raycast(e,tc);for(let f=0,d=tc.length;f<d;f++){let h=tc[f];h.object=this,h.batchId=a,t.push(h)}tc.length=0}mn.material=null,mn.geometry.index=null,mn.geometry.attributes={},mn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,x=n.isArrayCamera?z0:kf;d&&!n.isArrayCamera&&(Pn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),kf.setFromProjectionMatrix(Pn,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){Pn.copy(this.matrixWorld).invert(),Io.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Pn),Hf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Pn);for(let M=0,y=c.length;M<y;M++)if(c[M].visible&&c[M].active){let _=c[M].geometryIndex;this.getMatrixAt(M,Pn),this.getBoundingSphereAt(_,ks).applyMatrix4(Pn);let w=!1;if(d&&(w=!x.intersectsSphere(ks,n)),!w){let R=f[_],P=V0.subVectors(ks.center,Io).dot(Hf);Dh.push(R.start,R.count,P,M)}}let p=Dh.list,v=this.customSort;v===null?p.sort(r.transparent?k0:O0):v.call(this,p,n);for(let M=0,y=p.length;M<y;M++){let _=p[M];l[m]=_.start*a,u[m]=_.count,g[m]=_.index,m++}Dh.reset()}else for(let p=0,v=c.length;p<v;p++)if(c[p].visible&&c[p].active){let M=c[p].geometryIndex,y=!1;if(d&&(this.getMatrixAt(p,Pn),this.getBoundingSphereAt(M,ks).applyMatrix4(Pn),y=!x.intersectsSphere(ks,n)),!y){let _=f[M];l[m]=_.start*a,u[m]=_.count,g[m]=p,m++}}h.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,r,o){this.onBeforeRender(e,null,s,r,o)}};var sn=class extends wn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zo=class extends wn{constructor(e,t,n=is,s,r,o,a=Un,c=Un,l,u=Or,f=1){if(u!==Or&&u!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jo=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class i extends Xe{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=n*2+r,x=s+1,m=new H,p=new H;for(let v=0;v<=g;v++){let M=0,y=0,_=0,w=0;if(v<=n){let T=v/n,S=T*Math.PI/2;y=-u-e*Math.cos(S),_=e*Math.sin(S),w=-e*Math.cos(S),M=T*f}else if(v<=n+r){let T=(v-n)/r;y=-u+T*t,_=e,w=0,M=f+T*d}else{let T=(v-n-r)/n,S=T*Math.PI/2;y=u+e*Math.sin(S),_=e*Math.cos(S),w=e*Math.sin(S),M=f+d+T*f}let R=Math.max(0,Math.min(1,M/h)),P=0;v===0?P=.5/s:v===g&&(P=-.5/s);for(let T=0;T<=s;T++){let S=T/s,b=S*Math.PI*2,E=Math.sin(b),A=Math.cos(b);p.x=-_*A,p.y=y,p.z=_*E,a.push(p.x,p.y,p.z),m.set(-_*A,w,_*E),m.normalize(),c.push(m.x,m.y,m.z),l.push(S+P,R)}if(v>0){let T=(v-1)*x;for(let S=0;S<s;S++){let b=T+S,E=T+S+1,A=v*x+S,U=v*x+S+1;o.push(b,E,A),o.push(E,U,A)}}}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},es=class i extends Xe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,u=new ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=n+f/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},it=class i extends Xe{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(h,2));function v(){let y=new H,_=new H,w=0,R=(t-e)/n;for(let P=0;P<=r;P++){let T=[],S=P/r,b=S*(t-e)+e;for(let E=0;E<=s;E++){let A=E/s,U=A*c+a,L=Math.sin(U),D=Math.cos(U);_.x=b*L,_.y=-S*n+m,_.z=b*D,f.push(_.x,_.y,_.z),y.set(L,R,D).normalize(),d.push(y.x,y.y,y.z),h.push(A,1-S),T.push(g++)}x.push(T)}for(let P=0;P<s;P++)for(let T=0;T<r;T++){let S=x[T][P],b=x[T+1][P],E=x[T+1][P+1],A=x[T][P+1];(e>0||T!==0)&&(u.push(S,b,A),w+=3),(t>0||T!==r-1)&&(u.push(b,E,A),w+=3)}l.addGroup(p,w,0),p+=w}function M(y){let _=g,w=new ce,R=new H,P=0,T=y===!0?e:t,S=y===!0?1:-1;for(let E=1;E<=s;E++)f.push(0,m*S,0),d.push(0,S,0),h.push(.5,.5),g++;let b=g;for(let E=0;E<=s;E++){let U=E/s*c+a,L=Math.cos(U),D=Math.sin(U);R.x=T*D,R.y=m*S,R.z=T*L,f.push(R.x,R.y,R.z),d.push(0,S,0),w.x=L*.5+.5,w.y=D*.5*S+.5,h.push(w.x,w.y),g++}for(let E=0;E<s;E++){let A=_+E,U=b+E;y===!0?u.push(U,U+1,A):u.push(U+1,U,A),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vc=class i extends Xe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new H,y=new H,_=new H;for(let w=0;w<t.length;w+=3)h(t[w+0],M),h(t[w+1],y),h(t[w+2],_),c(M,y,_,v)}function c(v,M,y,_){let w=_+1,R=[];for(let P=0;P<=w;P++){R[P]=[];let T=v.clone().lerp(y,P/w),S=M.clone().lerp(y,P/w),b=w-P;for(let E=0;E<=b;E++)E===0&&P===w?R[P][E]=T:R[P][E]=T.clone().lerp(S,E/b)}for(let P=0;P<w;P++)for(let T=0;T<2*(w-P)-1;T++){let S=Math.floor(T/2);T%2===0?(d(R[P][S+1]),d(R[P+1][S]),d(R[P][S])):(d(R[P][S+1]),d(R[P+1][S+1]),d(R[P+1][S]))}}function l(v){let M=new H;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let v=new H;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,_=p(v)/Math.PI+.5;o.push(y,1-_)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],_=o[v+4],w=Math.max(M,y,_),R=Math.min(M,y,_);w>.9&&R<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),_<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let v=new H,M=new H,y=new H,_=new H,w=new ce,R=new ce,P=new ce;for(let T=0,S=0;T<r.length;T+=9,S+=6){v.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),w.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),_.copy(v).add(M).add(y).divideScalar(3);let b=m(_);x(w,S+0,v,b),x(R,S+2,M,b),x(P,S+4,y,b)}}function x(v,M,y,_){_<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=_/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ce:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new $e;for(let h=0;h<=e;h++){let g=h/e;s[h]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(ot(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wr=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xr=class extends Wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var nc=new H,Uh=new pu,Fh=new pu,Nh=new pu,Bn=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(nc.subVectors(s[0],s[1]).add(s[0]),l=nc);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Uh.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,x,m),Fh.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,x,m),Nh.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Fh.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Nh.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(Uh.calc(c),Fh.calc(c),Nh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function W0(i,e){let t=1-i;return t*t*e}function X0(i,e){return 2*(1-i)*i*e}function q0(i,e){return i*i*e}function Fo(i,e,t,n){return W0(i,e)+X0(i,t)+q0(i,n)}function Y0(i,e){let t=1-i;return t*t*t*e}function Z0(i,e){let t=1-i;return 3*t*t*i*e}function J0(i,e){return 3*(1-i)*i*i*e}function $0(i,e){return i*i*i*e}function No(i,e,t,n,s){return Y0(i,e)+Z0(i,t)+J0(i,n)+$0(i,s)}var $o=class extends Yn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends Yn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Yn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Yn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Yn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Yn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y),Fo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(zf(a,c.x,l.x,u.x,f.x),zf(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:Xr,CatmullRomCurve3:Bn,CubicBezierCurve:$o,CubicBezierCurve3:yc,EllipseCurve:Wr,LineCurve:Ko,LineCurve3:_c,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Qo,SplineCurve:qs}),bc=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}},xi=class extends bc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ko(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new jo(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new $o(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Wr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ct=class extends xi{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xi().fromJSON(s))}return this}};function K0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Bd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ng(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<s;d+=t){let h=i[d],g=i[d+1];h<a&&(a=h),g<c&&(c=g),h>u&&(u=h),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return ea(r,o,t,a,c,l,0),o}function Bd(i,e,t,n,s){let r;if(s===dg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Vf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Vf(o/n|0,i[o],i[o+1],r);return r&&qr(r,r.next)&&(na(r),r=r.next),r}function Ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ea(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ag(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Q0(i,n,s,r):j0(i)){e.push(c.i,i.i,l.i),na(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=eg(Ys(i),e),ea(i,e,t,n,s,r,2)):o===2&&tg(i,e,t,n,s,r):ea(Ys(i),e,t,n,s,r,1);break}}}function j0(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),h=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&Lo(s,a,r,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Q0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,h=Math.min(a,c,l),g=Math.min(u,f,d),x=Math.max(a,c,l),m=Math.max(u,f,d),p=Xh(h,g,e,t,n),v=Xh(x,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=v;){if(M.x>=h&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lo(a,u,c,f,l,d,M.x,M.y)&&Nt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Lo(a,u,c,f,l,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=h&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Lo(a,u,c,f,l,d,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Lo(a,u,c,f,l,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function eg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qr(n,s)&&kd(n,t,t.next,s)&&ta(n,s)&&ta(s,n)&&(e.push(n.i,t.i,s.i),na(t),na(t.next),t=i=s),t=t.next}while(t!==i);return Ys(t)}function tg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hg(o,a)){let c=Hd(o,a);o=Ys(o,o.next),c=Ys(c,c.next),ea(o,e,t,n,s,r,0),ea(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ng(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Bd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(lg(l))}s.sort(ig);for(let r=0;r<s.length;r++)t=sg(s[r],t);return t}function ig(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sg(i,e){let t=rg(i,e);if(!t)return e;let n=Hd(t,i);return Ys(n,n.next),Ys(t,t.next)}function rg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(qr(i,t))return t;do{if(qr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Od(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ta(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&og(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function og(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function ag(i,e,t,n){let s=i;do s.z===0&&(s.z=Xh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cg(s)}function cg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Xh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function lg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Od(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Od(i,e,t,n,s,r,o,a)}function hg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ug(i,e)&&(ta(i,e)&&ta(e,i)&&fg(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||qr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qr(i,e){return i.x===e.x&&i.y===e.y}function kd(i,e,t,n){let s=sc(Nt(i,e,t)),r=sc(Nt(i,e,n)),o=sc(Nt(t,n,i)),a=sc(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&ic(i,t,e)||r===0&&ic(i,n,e)||o===0&&ic(t,i,n)||a===0&&ic(t,e,n))}function ic(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sc(i){return i>0?1:i<0?-1:0}function ug(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ta(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function fg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Hd(i,e){let t=qh(i.i,i.x,i.y),n=qh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vf(i,e,t,n){let s=qh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Yh=class{static triangulate(e,t,n=2){return K0(e,t,n)}},Di=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gf(e),Wf(n,e);let o=e.length;t.forEach(Gf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Wf(n,t[c]);let a=Yh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jt=class i extends Xe{constructor(e=new Ct([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:pg,M,y=!1,_,w,R,P;p&&(M=p.getSpacedPoints(u),y=!0,d=!1,_=p.computeFrenetFrames(u,!1),w=new H,R=new H,P=new H),d||(m=0,h=0,g=0,x=0);let T=a.extractPoints(l),S=T.shape,b=T.holes;if(!Di.isClockWise(S)){S=S.reverse();for(let ae=0,se=b.length;ae<se;ae++){let Q=b[ae];Di.isClockWise(Q)&&(b[ae]=Q.reverse())}}function A(ae){let Q=10000000000000001e-36,te=ae[0];for(let pe=1;pe<=ae.length;pe++){let oe=pe%ae.length,le=ae[oe],Ue=le.x-te.x,Le=le.y-te.y,k=Ue*Ue+Le*Le,F=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(te.x),Math.abs(te.y)),$=Q*F*F;if(k<=$){ae.splice(oe,1),pe--;continue}te=le}}A(S),b.forEach(A);let U=b.length,L=S;for(let ae=0;ae<U;ae++){let se=b[ae];S=S.concat(se)}function D(ae,se,Q){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(se,Q)}let C=S.length;function I(ae,se,Q){let te,pe,oe,le=ae.x-se.x,Ue=ae.y-se.y,Le=Q.x-ae.x,k=Q.y-ae.y,F=le*le+Ue*Ue,$=le*k-Ue*Le;if(Math.abs($)>Number.EPSILON){let ie=Math.sqrt(F),de=Math.sqrt(Le*Le+k*k),re=se.x-Ue/ie,Fe=se.y+le/ie,ge=Q.x-k/de,Be=Q.y+Le/de,Oe=((ge-re)*k-(Be-Fe)*Le)/(le*k-Ue*Le);te=re+le*Oe-ae.x,pe=Fe+Ue*Oe-ae.y;let xe=te*te+pe*pe;if(xe<=2)return new ce(te,pe);oe=Math.sqrt(xe/2)}else{let ie=!1;le>Number.EPSILON?Le>Number.EPSILON&&(ie=!0):le<-Number.EPSILON?Le<-Number.EPSILON&&(ie=!0):Math.sign(Ue)===Math.sign(k)&&(ie=!0),ie?(te=-Ue,pe=le,oe=Math.sqrt(F)):(te=le,pe=Ue,oe=Math.sqrt(F/2))}return new ce(te/oe,pe/oe)}let B=[];for(let ae=0,se=L.length,Q=se-1,te=ae+1;ae<se;ae++,Q++,te++)Q===se&&(Q=0),te===se&&(te=0),B[ae]=I(L[ae],L[Q],L[te]);let z=[],O,G=B.concat();for(let ae=0,se=U;ae<se;ae++){let Q=b[ae];O=[];for(let te=0,pe=Q.length,oe=pe-1,le=te+1;te<pe;te++,oe++,le++)oe===pe&&(oe=0),le===pe&&(le=0),O[te]=I(Q[te],Q[oe],Q[le]);z.push(O),G=G.concat(O)}let X;if(m===0)X=Di.triangulateShape(L,b);else{let ae=[],se=[];for(let Q=0;Q<m;Q++){let te=Q/m,pe=h*Math.cos(te*Math.PI/2),oe=g*Math.sin(te*Math.PI/2)+x;for(let le=0,Ue=L.length;le<Ue;le++){let Le=D(L[le],B[le],oe);ue(Le.x,Le.y,-pe),te===0&&ae.push(Le)}for(let le=0,Ue=U;le<Ue;le++){let Le=b[le];O=z[le];let k=[];for(let F=0,$=Le.length;F<$;F++){let ie=D(Le[F],O[F],oe);ue(ie.x,ie.y,-pe),te===0&&k.push(ie)}te===0&&se.push(k)}}X=Di.triangulateShape(ae,se)}let Y=X.length,J=g+x;for(let ae=0;ae<C;ae++){let se=d?D(S[ae],G[ae],J):S[ae];y?(R.copy(_.normals[0]).multiplyScalar(se.x),w.copy(_.binormals[0]).multiplyScalar(se.y),P.copy(M[0]).add(R).add(w),ue(P.x,P.y,P.z)):ue(se.x,se.y,0)}for(let ae=1;ae<=u;ae++)for(let se=0;se<C;se++){let Q=d?D(S[se],G[se],J):S[se];y?(R.copy(_.normals[ae]).multiplyScalar(Q.x),w.copy(_.binormals[ae]).multiplyScalar(Q.y),P.copy(M[ae]).add(R).add(w),ue(P.x,P.y,P.z)):ue(Q.x,Q.y,f/u*ae)}for(let ae=m-1;ae>=0;ae--){let se=ae/m,Q=h*Math.cos(se*Math.PI/2),te=g*Math.sin(se*Math.PI/2)+x;for(let pe=0,oe=L.length;pe<oe;pe++){let le=D(L[pe],B[pe],te);ue(le.x,le.y,f+Q)}for(let pe=0,oe=b.length;pe<oe;pe++){let le=b[pe];O=z[pe];for(let Ue=0,Le=le.length;Ue<Le;Ue++){let k=D(le[Ue],O[Ue],te);y?ue(k.x,k.y+M[u-1].y,M[u-1].x+Q):ue(k.x,k.y,f+Q)}}}q(),W();function q(){let ae=s.length/3;if(d){let se=0,Q=C*se;for(let te=0;te<Y;te++){let pe=X[te];me(pe[2]+Q,pe[1]+Q,pe[0]+Q)}se=u+m*2,Q=C*se;for(let te=0;te<Y;te++){let pe=X[te];me(pe[0]+Q,pe[1]+Q,pe[2]+Q)}}else{for(let se=0;se<Y;se++){let Q=X[se];me(Q[2],Q[1],Q[0])}for(let se=0;se<Y;se++){let Q=X[se];me(Q[0]+C*u,Q[1]+C*u,Q[2]+C*u)}}n.addGroup(ae,s.length/3-ae,0)}function W(){let ae=s.length/3,se=0;he(L,se),se+=L.length;for(let Q=0,te=b.length;Q<te;Q++){let pe=b[Q];he(pe,se),se+=pe.length}n.addGroup(ae,s.length/3-ae,1)}function he(ae,se){let Q=ae.length;for(;--Q>=0;){let te=Q,pe=Q-1;pe<0&&(pe=ae.length-1);for(let oe=0,le=u+m*2;oe<le;oe++){let Ue=C*oe,Le=C*(oe+1),k=se+te+Ue,F=se+pe+Ue,$=se+pe+Le,ie=se+te+Le;be(k,F,$,ie)}}}function ue(ae,se,Q){c.push(ae),c.push(se),c.push(Q)}function me(ae,se,Q){Je(ae),Je(se),Je(Q);let te=s.length/3,pe=v.generateTopUV(n,s,te-3,te-2,te-1);V(pe[0]),V(pe[1]),V(pe[2])}function be(ae,se,Q,te){Je(ae),Je(se),Je(te),Je(se),Je(Q),Je(te);let pe=s.length/3,oe=v.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);V(oe[0]),V(oe[1]),V(oe[3]),V(oe[1]),V(oe[2]),V(oe[3])}function Je(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function V(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mc[s.type]().fromJSON(s)),new i(n,e.options)}},pg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ce(r,o),new ce(a,c),new ce(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[s*3],h=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-f),new ce(d,1-g),new ce(x,1-p)]:[new ce(a,1-c),new ce(u,1-f),new ce(h,1-g),new ce(m,1-p)]}};function mg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vi=class i extends Xe{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new H,d=new ce,h=new H,g=new H,x=new H,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let v=0;v<=t;v++){let M=n+v*u*s,y=Math.sin(M),_=Math.cos(M);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*_,o.push(f.x,f.y,f.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);let R=c[3*w+0]*y,P=c[3*w+1],T=c[3*w+0]*_;l.push(R,P,T)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,_=y,w=y+e.length,R=y+e.length+1,P=y+1;r.push(_,w,P),r.push(R,P,w)}this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Zs=class i extends vc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gt=class i extends Xe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,d=t/c,h=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let M=0;M<l;M++){let y=M*f-r;g.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let M=v+l*p,y=v+l*(p+1),_=v+1+l*(p+1),w=v+1+l*p;h.push(M,y,w),h.push(y,_,w)}this.setIndex(h),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Js=class i extends Xe{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,d=(t-e)/s,h=new H,g=new ce;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,M=v,y=v+n+1,_=v+n+2,w=v+1;a.push(M,y,w),a.push(y,_,w)}}this.setIndex(a),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$s=class i extends Xe{constructor(e=new Ct([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(o,2));function l(u){let f=s.length/3,d=u.extractPoints(t),h=d.shape,g=d.holes;Di.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Di.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Di.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];h=h.concat(v)}for(let m=0,p=h.length;m<p;m++){let v=h[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],M=v[0]+f,y=v[1]+f,_=v[2]+f;n.push(M,y,_),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return gg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function gg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Lt=class i extends Xe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new H,d=new H,h=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let w=_/t;f.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(w+y,1-M),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let M=u[p][v+1],y=u[p][v],_=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&h.push(M,y,w),(p!==n-1||c<Math.PI)&&h.push(y,_,w)}this.setIndex(h),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var It=class i extends Xe{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new H,f=new H,d=new H;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){let x=g/s*r,m=h/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){let x=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,v=(s+1)*h+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yi=class i extends Xe{constructor(e=new Qo(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new ce,u=new H,f=[],d=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(h,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),p()}function m(M){u=e.getPointAt(M/t,u);let y=o.normals[M],_=o.binormals[M];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,P=Math.sin(R),T=-Math.cos(R);c.x=T*y.x+P*_.x,c.y=T*y.y+P*_.y,c.z=T*y.z+P*_.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let _=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),R=(s+1)*M+y,P=(s+1)*(M-1)+y;g.push(_,w,P),g.push(w,R,P)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)l.x=M/t,l.y=y/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ve=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ia=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ec=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends Ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hh:r=e,a=2*t-n;break;case zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hh:o=e,c=2*n-t;break;case zh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-h)*m+(1.5+h)*x+.5*g,y=h*m-h*x;for(let _=0;_!==a;++_)r[_]=p*o[u+_]+v*o[l+_]+M*o[c+_]+y*o[f+_];return r}},Tc=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},Ac=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rc(t,this.TimeBufferType),this.values=rc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rc(e.times,Array),values:rc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case hc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,h=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=hc;var Es=class extends Zn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Bo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Rc.prototype.ValueTypeName="color";var Cc=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Cc.prototype.ValueTypeName="number";var Ic=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Zt.slerpFlat(r,0,o,l-a,o,l,c);return r}},sa=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Zn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Bo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zd=new Lc,Dc=class{constructor(e){this.manager=e!==void 0?e:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},js=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bh=new $e,Xf=new H,qf=new H,Uc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yf=new $e,Po=new H,Oh=new H,Zh=class extends Uc{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),n.position.copy(Po),Oh.copy(n.position),Oh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Oh),n.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),Yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,n.coordinateSystem,n.reversedDepth)}},Ui=class extends Yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qs=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends Uc{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Jh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mu="\\[\\]\\.:\\/",vg=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",yg="[^"+mu.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",gu),Mg=/(WCOD+)?/.source.replace("WCOD",yg),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),wg=new RegExp("^"+_g+Mg+bg+Eg+"$"),Sg=["material","materials","bones","map"],$h=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(e){let t=wg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=$h;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y2=new Float32Array(1);function xu(i,e,t,n){let s=Tg(n);switch(t){case ru:return i*e;case Kc:return i*e/s.components*s.byteLength;case la:return i*e/s.components*s.byteLength;case au:return i*e*2/s.components*s.byteLength;case jc:return i*e*2/s.components*s.byteLength;case ou:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case Qc:return i*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case bl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(i){switch(i){case _i:case tu:return{byteLength:1,components:1};case Zr:case nu:case Ni:return{byteLength:2,components:1};case Jc:case $c:return{byteLength:2,components:4};case is:case Zc:case qn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function up(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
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
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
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
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,s1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r1=`vec3 transformedNormal = objectNormal;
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
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,L1=`struct PhysicalMaterial {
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
}`,D1=`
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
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
#endif`,F1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`#if defined( USE_POINTS_UV )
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
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`#ifdef USE_MORPHTARGETS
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
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,nv=`#define PHONG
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,hv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Ug,alphahash_pars_fragment:Fg,alphamap_fragment:Ng,alphamap_pars_fragment:Bg,alphatest_fragment:Og,alphatest_pars_fragment:kg,aomap_fragment:Hg,aomap_pars_fragment:zg,batching_pars_vertex:Vg,batching_vertex:Gg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:jg,color_fragment:Qg,color_pars_fragment:e1,color_pars_vertex:t1,color_vertex:n1,common:i1,cube_uv_reflection_fragment:s1,defaultnormal_vertex:r1,displacementmap_pars_vertex:o1,displacementmap_vertex:a1,emissivemap_fragment:c1,emissivemap_pars_fragment:l1,colorspace_fragment:h1,colorspace_pars_fragment:u1,envmap_fragment:f1,envmap_common_pars_fragment:d1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:T1,envmap_vertex:g1,fog_vertex:x1,fog_pars_vertex:v1,fog_fragment:y1,fog_pars_fragment:_1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:b1,lights_lambert_fragment:E1,lights_lambert_pars_fragment:w1,lights_pars_begin:S1,lights_toon_fragment:A1,lights_toon_pars_fragment:R1,lights_phong_fragment:C1,lights_phong_pars_fragment:I1,lights_physical_fragment:P1,lights_physical_pars_fragment:L1,lights_fragment_begin:D1,lights_fragment_maps:U1,lights_fragment_end:F1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:B1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:k1,map_fragment:H1,map_pars_fragment:z1,map_particle_fragment:V1,map_particle_pars_fragment:G1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:J1,morphtarget_vertex:$1,normal_fragment_begin:K1,normal_fragment_maps:j1,normal_pars_fragment:Q1,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ox,opaque_fragment:ax,packing:cx,premultiplied_alpha_fragment:lx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:_x,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Ex,specularmap_pars_fragment:wx,tonemapping_fragment:Sx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Ix,uv_vertex:Px,worldpos_vertex:Lx,background_vert:Dx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:Nx,cube_vert:Bx,cube_frag:Ox,depth_vert:kx,depth_frag:Hx,distanceRGBA_vert:zx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:Zx,meshlambert_vert:Jx,meshlambert_frag:$x,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:cv,shadow_vert:lv,shadow_frag:hv,sprite_vert:uv,sprite_frag:fv},we={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Bi={basic:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:xn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:xn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ie(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:xn([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:xn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:xn([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:xn([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:xn([we.common,we.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:xn([we.lights,we.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Bi.physical={uniforms:xn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Il={r:0,b:0,g:0},rr=new gn,dv=new $e;function pv(i,e,t,n,s,r,o){let a=new Ie(0),c=r===!0?0:1,l,u,f=null,d=0,h=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,_=g(M);_===null?p(a,c):_&&_.isColor&&(p(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===aa)?(u===void 0&&(u=new Te(new Ke(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:sr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rr.copy(y.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(rr)),u.material.toneMapped=lt.getTransfer(_.colorSpace)!==mt,(f!==_||d!==_.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Te(new gt(2,2),new Tt({name:"BackgroundMaterial",uniforms:sr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(Il,du(i)),n.buffers.color.setClear(Il.r,Il.g,Il.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:v}}function mv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,b,E,A,U){let L=!1,D=f(A,E,b);r!==D&&(r=D,l(r.object)),L=h(S,A,E,U),L&&g(S,A,E,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(S,b,E,A),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,b,E){let A=E.wireframe===!0,U=n[S.id];U===void 0&&(U={},n[S.id]=U);let L=U[b.id];L===void 0&&(L={},U[b.id]=L);let D=L[A];return D===void 0&&(D=d(c()),L[A]=D),D}function d(S){let b=[],E=[],A=[];for(let U=0;U<t;U++)b[U]=0,E[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:E,attributeDivisors:A,object:S,attributes:{},index:null}}function h(S,b,E,A){let U=r.attributes,L=b.attributes,D=0,C=E.getAttributes();for(let I in C)if(C[I].location>=0){let z=U[I],O=L[I];if(O===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),z===void 0||z.attribute!==O||O&&z.data!==O.data)return!0;D++}return r.attributesNum!==D||r.index!==A}function g(S,b,E,A){let U={},L=b.attributes,D=0,C=E.getAttributes();for(let I in C)if(C[I].location>=0){let z=L[I];z===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(z=S.instanceColor));let O={};O.attribute=z,z&&z.data&&(O.data=z.data),U[I]=O,D++}r.attributes=U,r.attributesNum=D,r.index=A}function x(){let S=r.newAttributes;for(let b=0,E=S.length;b<E;b++)S[b]=0}function m(S){p(S,0)}function p(S,b){let E=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;E[S]=1,A[S]===0&&(i.enableVertexAttribArray(S),A[S]=1),U[S]!==b&&(i.vertexAttribDivisor(S,b),U[S]=b)}function v(){let S=r.newAttributes,b=r.enabledAttributes;for(let E=0,A=b.length;E<A;E++)b[E]!==S[E]&&(i.disableVertexAttribArray(E),b[E]=0)}function M(S,b,E,A,U,L,D){D===!0?i.vertexAttribIPointer(S,b,E,U,L):i.vertexAttribPointer(S,b,E,A,U,L)}function y(S,b,E,A){x();let U=A.attributes,L=E.getAttributes(),D=b.defaultAttributeValues;for(let C in L){let I=L[C];if(I.location>=0){let B=U[C];if(B===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),B!==void 0){let z=B.normalized,O=B.itemSize,G=e.get(B);if(G===void 0)continue;let X=G.buffer,Y=G.type,J=G.bytesPerElement,q=Y===i.INT||Y===i.UNSIGNED_INT||B.gpuType===Zc;if(B.isInterleavedBufferAttribute){let W=B.data,he=W.stride,ue=B.offset;if(W.isInstancedInterleavedBuffer){for(let me=0;me<I.locationSize;me++)p(I.location+me,W.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let me=0;me<I.locationSize;me++)m(I.location+me);i.bindBuffer(i.ARRAY_BUFFER,X);for(let me=0;me<I.locationSize;me++)M(I.location+me,O/I.locationSize,Y,z,he*J,(ue+O/I.locationSize*me)*J,q)}else{if(B.isInstancedBufferAttribute){for(let W=0;W<I.locationSize;W++)p(I.location+W,B.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let W=0;W<I.locationSize;W++)m(I.location+W);i.bindBuffer(i.ARRAY_BUFFER,X);for(let W=0;W<I.locationSize;W++)M(I.location+W,O/I.locationSize,Y,z,O*J,O/I.locationSize*W*J,q)}}else if(D!==void 0){let z=D[C];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(I.location,z);break;case 3:i.vertexAttrib3fv(I.location,z);break;case 4:i.vertexAttrib4fv(I.location,z);break;default:i.vertexAttrib1fv(I.location,z)}}}}v()}function _(){P();for(let S in n){let b=n[S];for(let E in b){let A=b[E];for(let U in A)u(A[U].object),delete A[U];delete b[E]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let b=n[S.id];for(let E in b){let A=b[E];for(let U in A)u(A[U].object),delete A[U];delete b[E]}delete n[S.id]}function R(S){for(let b in n){let E=n[b];if(E[S.id]===void 0)continue;let A=E[S.id];for(let U in A)u(A[U].object),delete A[U];delete E[S.id]}}function P(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function gv(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}function c(l,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==_i&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==qn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:_,maxSamples:w}}function vv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,M=v*4,y=p.clippingState||null;c.value=y,y=u(g,d,M,h);for(let _=0;_!==M;++_)y[_]=t[_];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=h+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=h;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function yv(i){let e=new WeakMap;function t(o,a){return a===Xc?o.mapping=tr:a===qc&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xc||a===qc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new gc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var jr=4,Vd=[.125,.215,.35,.446,.526,.582],cr=20,vu=new Qs,Gd=new Ie,yu=null,_u=0,Mu=0,bu=!1,ar=(1+Math.sqrt(5))/2,Kr=1/ar,Wd=[new H(-ar,Kr,0),new H(ar,Kr,0),new H(-Kr,0,ar),new H(Kr,0,ar),new H(0,ar,-Kr),new H(0,ar,Kr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],_v=new H,eo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=_v}=r;yu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yu,_u,Mu),this._renderer.xr.enabled=bu,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Ni,format:Fn,colorSpace:Ws,depthBuffer:!1},s=Xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mv(r)),this._blurMaterial=bv(r,e,t)}return s}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,vu)}_sceneToCubeUV(e,t,n,s,r){let c=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Gd),f.toneMapping=ns,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new dt({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new Te(new Ke,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Gd),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let _=this._cubeSize;Pl(s,y*_,M>2?_:0,_,_),f.setRenderTarget(s),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===tr||e.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Pl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,vu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wd[(s-r-1)%Wd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Te(this._lodPlanes[s],l),d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*cr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):cr;m>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let p=[],v=0;for(let R=0;R<cr;++R){let P=R/x,T=Math.exp(-P*P/2);p.push(T),R===0?v+=T:R<m&&(v+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let y=this._sizeLods[s],_=3*y*(s>M-jr?s-M+jr:0),w=4*(this._cubeSize-y);Pl(t,_,w,3*y,2*y),c.setRenderTarget(t),c.render(f,vu)}};function Mv(i){let e=[],t=[],n=[],s=i,r=i-jr+1+Vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-jr?c=Vd[o-i+jr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*h),M=new Float32Array(m*g*h),y=new Float32Array(p*g*h);for(let w=0;w<h;w++){let R=w%3*2/3-1,P=w>2?0:-1,T=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(T,x*g*w),M.set(d,m*g*w);let S=[w,w,w,w,w,w];y.set(S,p*g*w)}let _=new Xe;_.setAttribute("position",new et(v,x)),_.setAttribute("uv",new et(M,m)),_.setAttribute("faceIndex",new et(y,p)),e.push(_),s>jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xd(i,e,t){let n=new Nn(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bv(i,e,t){let n=new Float32Array(cr),s=new H(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function qd(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Yd(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function Ev(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xc||c===qc,u=c===tr||c===nr;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new eo(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(t===null&&(t=new eo(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(f){let d=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let M=0,y=v.length;M<y;M+=3){let _=v[M+0],w=v[M+1],R=v[M+2];d.push(_,w,w,R,R,_)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let _=M+0,w=M+1,R=M+2;d.push(_,w,w,R,R,_)}}else return;let m=new(fu(d)?Wo:Go)(d,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function u(f){let d=r.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Tv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function l(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,d*o,g),t.update(h,n,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function f(d,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=h[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Av(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rv(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let T=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;h===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*_*4*f),R=new zo(w,y,_,f);R.type=qn,R.needsUpdate=!0;let P=M*4;for(let S=0;S<f;S++){let b=m[S],E=p[S],A=v[S],U=y*_*4*S;for(let L=0;L<b.count;L++){let D=L*P;h===!0&&(s.fromBufferAttribute(b,L),w[U+D+0]=s.x,w[U+D+1]=s.y,w[U+D+2]=s.z,w[U+D+3]=0),g===!0&&(s.fromBufferAttribute(E,L),w[U+D+4]=s.x,w[U+D+5]=s.y,w[U+D+6]=s.z,w[U+D+7]=0),x===!0&&(s.fromBufferAttribute(A,L),w[U+D+8]=s.x,w[U+D+9]=s.y,w[U+D+10]=s.z,w[U+D+11]=A.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new ce(y,_)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var fp=new wn,Zd=new Zo(1,1),dp=new zo,pp=new dc,mp=new qo,Jd=[],$d=[],Kd=new Float32Array(16),jd=new Float32Array(9),Qd=new Float32Array(4);function to(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ul(i,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),Kt(t,n)}}function Fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;jd.set(n),i.uniformMatrix3fv(this.addr,!1,jd),Kt(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),Kt(t,n)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zd.compareFunction=cu,r=Zd):r=fp,t.setTexture2D(e||r,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mp,s)}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function Jv(i){switch(i){case 5126:return Iv;case 35664:return Pv;case 35665:return Lv;case 35666:return Dv;case 35674:return Uv;case 35675:return Fv;case 35676:return Nv;case 5124:case 35670:return Bv;case 35667:case 35671:return Ov;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return zv;case 36294:return Vv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}function $v(i,e){i.uniform1fv(this.addr,e)}function Kv(i,e){let t=to(e,this.size,2);i.uniform2fv(this.addr,t)}function jv(i,e){let t=to(e,this.size,3);i.uniform3fv(this.addr,t)}function Qv(i,e){let t=to(e,this.size,4);i.uniform4fv(this.addr,t)}function ey(i,e){let t=to(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ty(i,e){let t=to(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ny(i,e){let t=to(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iy(i,e){i.uniform1iv(this.addr,e)}function sy(i,e){i.uniform2iv(this.addr,e)}function ry(i,e){i.uniform3iv(this.addr,e)}function oy(i,e){i.uniform4iv(this.addr,e)}function ay(i,e){i.uniform1uiv(this.addr,e)}function cy(i,e){i.uniform2uiv(this.addr,e)}function ly(i,e){i.uniform3uiv(this.addr,e)}function hy(i,e){i.uniform4uiv(this.addr,e)}function uy(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fp,r[o])}function fy(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pp,r[o])}function dy(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mp,r[o])}function py(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function my(i){switch(i){case 5126:return $v;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jv(t.type)}},Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function ep(i,e){i.seq.push(e),i.map[e.id]=e}function gy(i,e,t){let n=i.name,s=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),o=Eu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ep(t,l===void 0?new wu(a,i,e):new Su(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Tu(a),ep(t,f)),t=f}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);gy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xy=37297,vy=0;function yy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var np=new tt;function _y(i){lt._getMatrix(np,lt.workingColorSpace,i);let e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Oo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+yy(i.getShaderSource(e),a)}else return r}function My(i,e){let t=_y(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function by(i,e){let t;switch(e){case xd:t="Linear";break;case vd:t="Reinhard";break;case yd:t="Cineon";break;case _d:t="ACESFilmic";break;case Wc:t="AgX";break;case bd:t="Neutral";break;case Md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ll=new H;function Ey(){lt.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),e=Ll.y.toFixed(4),t=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function Sy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pa(i){return i!==""}function sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Ay,Cy)}var Ry=new Map;function Cy(i,e){let t=st[e];if(t===void 0){let n=Ry.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Au(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(Iy,Py)}function Py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ap(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ly(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ra?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$f?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:e="ENVMAP_MODE_REFRACTION";break}return e}function Fy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gc:e="ENVMAP_BLENDING_MULTIPLY";break;case md:e="ENVMAP_BLENDING_MIX";break;case gd:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function By(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ly(t),l=Dy(t),u=Uy(t),f=Fy(t),d=Ny(t),h=wy(t),g=Sy(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(m=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?st.tonemapping_pars_fragment:"",t.toneMapping!==ns?by("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,My("linearToOutputTexel",t.outputColorSpace),Ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=Au(o),o=sp(o,t),o=rp(o,t),a=Au(a),a=sp(a,t),a=rp(a,t),o=op(o),a=op(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,y=v+p+a,_=tp(s,s.VERTEX_SHADER,M),w=tp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,_),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(b){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",A=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(w)||"",L=E.trim(),D=A.trim(),C=U.trim(),I=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,w);else{let z=ip(s,_,"vertex"),O=ip(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+z+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||C==="")&&(B=!1);B&&(b.diagnostics={runnable:I,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:C,prefix:p}})}s.deleteShader(_),s.deleteShader(w),P=new Qr(s,x),T=Ty(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,xy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}var Oy=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};function ky(i,e,t,n,s,r,o){let a=new Vo,c=new Ru,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,h=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,b,E,A){let U=E.fog,L=A.geometry,D=T.isMeshStandardMaterial?E.environment:null,C=(T.isMeshStandardMaterial?t:e).get(T.envMap||D),I=C&&C.mapping===aa?C.image.height:null,B=g[T.type];T.precision!==null&&(h=s.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=z!==void 0?z.length:0,G=0;L.morphAttributes.position!==void 0&&(G=1),L.morphAttributes.normal!==void 0&&(G=2),L.morphAttributes.color!==void 0&&(G=3);let X,Y,J,q;if(B){let pt=Bi[B];X=pt.vertexShader,Y=pt.fragmentShader}else X=T.vertexShader,Y=T.fragmentShader,c.update(T),J=c.getVertexShaderID(T),q=c.getFragmentShaderID(T);let W=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ue=A.isInstancedMesh===!0,me=A.isBatchedMesh===!0,be=!!T.map,Je=!!T.matcap,V=!!C,ae=!!T.aoMap,se=!!T.lightMap,Q=!!T.bumpMap,te=!!T.normalMap,pe=!!T.displacementMap,oe=!!T.emissiveMap,le=!!T.metalnessMap,Ue=!!T.roughnessMap,Le=T.anisotropy>0,k=T.clearcoat>0,F=T.dispersion>0,$=T.iridescence>0,ie=T.sheen>0,de=T.transmission>0,re=Le&&!!T.anisotropyMap,Fe=k&&!!T.clearcoatMap,ge=k&&!!T.clearcoatNormalMap,Be=k&&!!T.clearcoatRoughnessMap,Oe=$&&!!T.iridescenceMap,xe=$&&!!T.iridescenceThicknessMap,Re=ie&&!!T.sheenColorMap,Ye=ie&&!!T.sheenRoughnessMap,He=!!T.specularMap,Se=!!T.specularColorMap,nt=!!T.specularIntensityMap,Z=de&&!!T.transmissionMap,_e=de&&!!T.thicknessMap,Ee=!!T.gradientMap,De=!!T.alphaMap,ve=T.alphaTest>0,fe=!!T.alphaHash,ke=!!T.extensions,Qe=ns;T.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let wt={shaderID:B,shaderType:T.type,shaderName:T.name,vertexShader:X,fragmentShader:Y,defines:T.defines,customVertexShaderID:J,customFragmentShaderID:q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:me,batchingColor:me&&A._colorsTexture!==null,instancing:ue,instancingColor:ue&&A.instanceColor!==null,instancingMorph:ue&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ws,alphaToCoverage:!!T.alphaToCoverage,map:be,matcap:Je,envMap:V,envMapMode:V&&C.mapping,envMapCubeUVHeight:I,aoMap:ae,lightMap:se,bumpMap:Q,normalMap:te,displacementMap:d&&pe,emissiveMap:oe,normalMapObjectSpace:te&&T.normalMapType===Td,normalMapTangentSpace:te&&T.normalMapType===Rl,metalnessMap:le,roughnessMap:Ue,anisotropy:Le,anisotropyMap:re,clearcoat:k,clearcoatMap:Fe,clearcoatNormalMap:ge,clearcoatRoughnessMap:Be,dispersion:F,iridescence:$,iridescenceMap:Oe,iridescenceThicknessMap:xe,sheen:ie,sheenColorMap:Re,sheenRoughnessMap:Ye,specularMap:He,specularColorMap:Se,specularIntensityMap:nt,transmission:de,transmissionMap:Z,thicknessMap:_e,gradientMap:Ee,opaque:T.transparent===!1&&T.blending===Vs&&T.alphaToCoverage===!1,alphaMap:De,alphaTest:ve,alphaHash:fe,combine:T.combine,mapUv:be&&x(T.map.channel),aoMapUv:ae&&x(T.aoMap.channel),lightMapUv:se&&x(T.lightMap.channel),bumpMapUv:Q&&x(T.bumpMap.channel),normalMapUv:te&&x(T.normalMap.channel),displacementMapUv:pe&&x(T.displacementMap.channel),emissiveMapUv:oe&&x(T.emissiveMap.channel),metalnessMapUv:le&&x(T.metalnessMap.channel),roughnessMapUv:Ue&&x(T.roughnessMap.channel),anisotropyMapUv:re&&x(T.anisotropyMap.channel),clearcoatMapUv:Fe&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(T.sheenRoughnessMap.channel),specularMapUv:He&&x(T.specularMap.channel),specularColorMapUv:Se&&x(T.specularColorMap.channel),specularIntensityMapUv:nt&&x(T.specularIntensityMap.channel),transmissionMapUv:Z&&x(T.transmissionMap.channel),thicknessMapUv:_e&&x(T.thicknessMap.channel),alphaMapUv:De&&x(T.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(te||Le),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(be||De),fog:!!U,useFog:T.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:A.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:G,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:be&&T.map.isVideoTexture===!0&&lt.getTransfer(T.map.colorSpace)===mt,decodeVideoTextureEmissive:oe&&T.emissiveMap.isVideoTexture===!0&&lt.getTransfer(T.emissiveMap.colorSpace)===mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===on,flipSided:T.side===rn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ke&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&T.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let b in T.defines)S.push(b),S.push(T.defines[b]);return T.isRawShaderMaterial===!1&&(v(S,T),M(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function v(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function M(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let S=g[T.type],b;if(S){let E=Bi[S];b=Cl.clone(E.uniforms)}else b=T.uniforms;return b}function _(T,S){let b;for(let E=0,A=u.length;E<A;E++){let U=u[E];if(U.cacheKey===S){b=U,++b.usedTimes;break}}return b===void 0&&(b=new By(i,S,T,r),u.push(b)),b}function w(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function R(T){c.remove(T)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:P}}function Hy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,h,g,x,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||zy),n.length>1&&n.sort(d||cp),s.length>1&&s.sort(d||cp)}function u(){for(let f=e,d=i.length;f<d;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new lp,i.set(n,[o])):s>=r.length?(o=new lp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ie};break;case"SpotLight":t={position:new H,direction:new H,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xy=0;function qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yy(i){let e=new Gy,t=Wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new $e,o=new $e;function a(l){let u=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,v=0,M=0,y=0,_=0,w=0,R=0;l.sort(qy);for(let T=0,S=l.length;T<S;T++){let b=l[T],E=b.color,A=b.intensity,U=b.distance,L=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=E.r*A,f+=E.g*A,d+=E.b*A;else if(b.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(b.sh.coefficients[D],A);R++}else if(b.isDirectionalLight){let D=e.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let C=b.shadow,I=t.get(b);I.shadowIntensity=C.intensity,I.shadowBias=C.bias,I.shadowNormalBias=C.normalBias,I.shadowRadius=C.radius,I.shadowMapSize=C.mapSize,n.directionalShadow[h]=I,n.directionalShadowMap[h]=L,n.directionalShadowMatrix[h]=b.shadow.matrix,v++}n.directional[h]=D,h++}else if(b.isSpotLight){let D=e.get(b);D.position.setFromMatrixPosition(b.matrixWorld),D.color.copy(E).multiplyScalar(A),D.distance=U,D.coneCos=Math.cos(b.angle),D.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),D.decay=b.decay,n.spot[x]=D;let C=b.shadow;if(b.map&&(n.spotLightMap[_]=b.map,_++,C.updateMatrices(b),b.castShadow&&w++),n.spotLightMatrix[x]=C.matrix,b.castShadow){let I=t.get(b);I.shadowIntensity=C.intensity,I.shadowBias=C.bias,I.shadowNormalBias=C.normalBias,I.shadowRadius=C.radius,I.shadowMapSize=C.mapSize,n.spotShadow[x]=I,n.spotShadowMap[x]=L,y++}x++}else if(b.isRectAreaLight){let D=e.get(b);D.color.copy(E).multiplyScalar(A),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=D,m++}else if(b.isPointLight){let D=e.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),D.distance=b.distance,D.decay=b.decay,b.castShadow){let C=b.shadow,I=t.get(b);I.shadowIntensity=C.intensity,I.shadowBias=C.bias,I.shadowNormalBias=C.normalBias,I.shadowRadius=C.radius,I.shadowMapSize=C.mapSize,I.shadowCameraNear=C.camera.near,I.shadowCameraFar=C.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=b.shadow.matrix,M++}n.point[g]=D,g++}else if(b.isHemisphereLight){let D=e.get(b);D.skyColor.copy(b.color).multiplyScalar(A),D.groundColor.copy(b.groundColor).multiplyScalar(A),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==h||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==_||P.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+_-w,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.directionalLength=h,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=_,P.numLightProbes=R,n.version=Xy++)}function c(l,u){let f=0,d=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function hp(i){let e=new Yy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Zy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hp(i),e.set(s,[a])):r>=o.length?(a=new hp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function Ky(i,e,t){let n=new bs,s=new ce,r=new ce,o=new ft,a=new Ec({depthPacking:Sd}),c=new wc,l={},u=t.maxTextureSize,f={[Ji]:rn,[rn]:Ji,[on]:on},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Jy,fragmentShader:$y}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Xe;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let p=this.type;this.render=function(w,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),E=i.state;E.setBlending(ts),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let A=p!==Fi&&this.type===Fi,U=p===Fi&&this.type!==Fi;for(let L=0,D=w.length;L<D;L++){let C=w[L],I=C.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let B=I.getFrameExtents();if(s.multiply(B),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,I.mapSize.y=r.y)),I.map===null||A===!0||U===!0){let O=this.type!==Fi?{minFilter:Un,magFilter:Un}:{};I.map!==null&&I.map.dispose(),I.map=new Nn(s.x,s.y,O),I.map.texture.name=C.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let z=I.getViewportCount();for(let O=0;O<z;O++){let G=I.getViewport(O);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),E.viewport(o),I.updateMatrices(C,O),n=I.getFrustum(),y(R,P,I.camera,C,this.type)}I.isPointLightShadow!==!0&&this.type===Fi&&v(I,P),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,S,b)};function v(w,R){let P=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Nn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,P,h,x,null)}function M(w,R,P,T){let S=null,b=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)S=b;else if(S=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let E=S.uuid,A=R.uuid,U=l[E];U===void 0&&(U={},l[E]=U);let L=U[A];L===void 0&&(L=S.clone(),U[A]=L,R.addEventListener("dispose",_)),S=L}if(S.visible=R.visible,S.wireframe=R.wireframe,T===Fi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:f[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let E=i.properties.get(S);E.light=P}return S}function y(w,R,P,T,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Fi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let A=e.update(w),U=w.material;if(Array.isArray(U)){let L=A.groups;for(let D=0,C=L.length;D<C;D++){let I=L[D],B=U[I.materialIndex];if(B&&B.visible){let z=M(w,B,T,S);w.onBeforeShadow(i,w,R,P,A,z,I),i.renderBufferDirect(P,null,A,z,w,I),w.onAfterShadow(i,w,R,P,A,z,I)}}}else if(U.visible){let L=M(w,U,T,S);w.onBeforeShadow(i,w,R,P,A,L,null),i.renderBufferDirect(P,null,A,L,w,null),w.onAfterShadow(i,w,R,P,A,L,null)}}let E=w.children;for(let A=0,U=E.length;A<U;A++)y(E[A],R,P,T,S)}function _(w){w.target.removeEventListener("dispose",_);for(let P in l){let T=l[P],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var jy={[Nc]:Bc,[Oc]:zc,[kc]:Vc,[Gs]:Hc,[Bc]:Nc,[zc]:Oc,[Vc]:kc,[Hc]:Gs};function Qy(i,e){function t(){let Z=!1,_e=new ft,Ee=null,De=new ft(0,0,0,0);return{setMask:function(ve){Ee!==ve&&!Z&&(i.colorMask(ve,ve,ve,ve),Ee=ve)},setLocked:function(ve){Z=ve},setClear:function(ve,fe,ke,Qe,wt){wt===!0&&(ve*=Qe,fe*=Qe,ke*=Qe),_e.set(ve,fe,ke,Qe),De.equals(_e)===!1&&(i.clearColor(ve,fe,ke,Qe),De.copy(_e))},reset:function(){Z=!1,Ee=null,De.set(-1,0,0,0)}}}function n(){let Z=!1,_e=!1,Ee=null,De=null,ve=null;return{setReversed:function(fe){if(_e!==fe){let ke=e.get("EXT_clip_control");fe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=fe;let Qe=ve;ve=null,this.setClear(Qe)}},getReversed:function(){return _e},setTest:function(fe){fe?W(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(fe){Ee!==fe&&!Z&&(i.depthMask(fe),Ee=fe)},setFunc:function(fe){if(_e&&(fe=jy[fe]),De!==fe){switch(fe){case Nc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case Oc:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Hc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=fe}},setLocked:function(fe){Z=fe},setClear:function(fe){ve!==fe&&(_e&&(fe=1-fe),i.clearDepth(fe),ve=fe)},reset:function(){Z=!1,Ee=null,De=null,ve=null,_e=!1}}}function s(){let Z=!1,_e=null,Ee=null,De=null,ve=null,fe=null,ke=null,Qe=null,wt=null;return{setTest:function(pt){Z||(pt?W(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(pt){_e!==pt&&!Z&&(i.stencilMask(pt),_e=pt)},setFunc:function(pt,zi,Ii){(Ee!==pt||De!==zi||ve!==Ii)&&(i.stencilFunc(pt,zi,Ii),Ee=pt,De=zi,ve=Ii)},setOp:function(pt,zi,Ii){(fe!==pt||ke!==zi||Qe!==Ii)&&(i.stencilOp(pt,zi,Ii),fe=pt,ke=zi,Qe=Ii)},setLocked:function(pt){Z=pt},setClear:function(pt){wt!==pt&&(i.clearStencil(pt),wt=pt)},reset:function(){Z=!1,_e=null,Ee=null,De=null,ve=null,fe=null,ke=null,Qe=null,wt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,v=null,M=null,y=null,_=null,w=null,R=new Ie(0,0,0),P=0,T=!1,S=null,b=null,E=null,A=null,U=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,C=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(I)[1]),D=C>=1):I.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),D=C>=2);let B=null,z={},O=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),X=new ft().fromArray(O),Y=new ft().fromArray(G);function J(Z,_e,Ee,De){let ve=new Uint8Array(4),fe=i.createTexture();i.bindTexture(Z,fe),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Ee;ke++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(_e+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return fe}let q={};q[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(Gs),Q(!1),te(Kh),W(i.CULL_FACE),ae(ts);function W(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function he(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function ue(Z,_e){return f[Z]!==_e?(i.bindFramebuffer(Z,_e),f[Z]=_e,Z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_e),Z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function me(Z,_e){let Ee=h,De=!1;if(Z){Ee=d.get(_e),Ee===void 0&&(Ee=[],d.set(_e,Ee));let ve=Z.textures;if(Ee.length!==ve.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,ke=ve.length;fe<ke;fe++)Ee[fe]=i.COLOR_ATTACHMENT0+fe;Ee.length=ve.length,De=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,De=!0);De&&i.drawBuffers(Ee)}function be(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let Je={[Ms]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};Je[ed]=i.MIN,Je[td]=i.MAX;let V={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(Z,_e,Ee,De,ve,fe,ke,Qe,wt,pt){if(Z===ts){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(W(i.BLEND),x=!0),Z!==Kf){if(Z!==m||pt!==T){if((p!==Ms||y!==Ms)&&(i.blendEquation(i.FUNC_ADD),p=Ms,y=Ms),pt)switch(Z){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oa:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,M=null,_=null,w=null,R.set(0,0,0),P=0,m=Z,T=pt}return}ve=ve||_e,fe=fe||Ee,ke=ke||De,(_e!==p||ve!==y)&&(i.blendEquationSeparate(Je[_e],Je[ve]),p=_e,y=ve),(Ee!==v||De!==M||fe!==_||ke!==w)&&(i.blendFuncSeparate(V[Ee],V[De],V[fe],V[ke]),v=Ee,M=De,_=fe,w=ke),(Qe.equals(R)===!1||wt!==P)&&(i.blendColor(Qe.r,Qe.g,Qe.b,wt),R.copy(Qe),P=wt),m=Z,T=!1}function se(Z,_e){Z.side===on?he(i.CULL_FACE):W(i.CULL_FACE);let Ee=Z.side===rn;_e&&(Ee=!Ee),Q(Ee),Z.blending===Vs&&Z.transparent===!1?ae(ts):ae(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let De=Z.stencilWrite;a.setTest(De),De&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),oe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(Z){S!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),S=Z)}function te(Z){Z!==Zf?(W(i.CULL_FACE),Z!==b&&(Z===Kh?i.cullFace(i.BACK):Z===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),b=Z}function pe(Z){Z!==E&&(D&&i.lineWidth(Z),E=Z)}function oe(Z,_e,Ee){Z?(W(i.POLYGON_OFFSET_FILL),(A!==_e||U!==Ee)&&(i.polygonOffset(_e,Ee),A=_e,U=Ee)):he(i.POLYGON_OFFSET_FILL)}function le(Z){Z?W(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Ue(Z){Z===void 0&&(Z=i.TEXTURE0+L-1),B!==Z&&(i.activeTexture(Z),B=Z)}function Le(Z,_e,Ee){Ee===void 0&&(B===null?Ee=i.TEXTURE0+L-1:Ee=B);let De=z[Ee];De===void 0&&(De={type:void 0,texture:void 0},z[Ee]=De),(De.type!==Z||De.texture!==_e)&&(B!==Ee&&(i.activeTexture(Ee),B=Ee),i.bindTexture(Z,_e||q[Z]),De.type=Z,De.texture=_e)}function k(){let Z=z[B];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ie(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function de(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ge(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Be(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Oe(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function xe(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Re(Z){X.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),X.copy(Z))}function Ye(Z){Y.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),Y.copy(Z))}function He(Z,_e){let Ee=l.get(_e);Ee===void 0&&(Ee=new WeakMap,l.set(_e,Ee));let De=Ee.get(Z);De===void 0&&(De=i.getUniformBlockIndex(_e,Z.name),Ee.set(Z,De))}function Se(Z,_e){let De=l.get(_e).get(Z);c.get(_e)!==De&&(i.uniformBlockBinding(_e,De,Z.__bindingPointIndex),c.set(_e,De))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,z={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,v=null,M=null,y=null,_=null,w=null,R=new Ie(0,0,0),P=0,T=!1,S=null,b=null,E=null,A=null,U=null,X.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:he,bindFramebuffer:ue,drawBuffers:me,useProgram:be,setBlending:ae,setMaterial:se,setFlipSided:Q,setCullFace:te,setLineWidth:pe,setPolygonOffset:oe,setScissorTest:le,activeTexture:Ue,bindTexture:Le,unbindTexture:k,compressedTexImage2D:F,compressedTexImage3D:$,texImage2D:Oe,texImage3D:xe,updateUBOMapping:He,uniformBlockBinding:Se,texStorage2D:ge,texStorage3D:Be,texSubImage2D:ie,texSubImage3D:de,compressedTexSubImage2D:re,compressedTexSubImage3D:Fe,scissor:Re,viewport:Ye,reset:nt}}function e_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,F){return h?new OffscreenCanvas(k,F):Ho("canvas")}function x(k,F,$){let ie=1,de=Le(k);if((de.width>$||de.height>$)&&(ie=$/Math.max(de.width,de.height)),ie<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let re=Math.floor(ie*de.width),Fe=Math.floor(ie*de.height);f===void 0&&(f=g(re,Fe));let ge=F?g(re,Fe):f;return ge.width=re,ge.height=Fe,ge.getContext("2d").drawImage(k,0,0,re,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+re+"x"+Fe+")."),ge}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function v(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(k,F,$,ie,de=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let re=F;if(F===i.RED&&($===i.FLOAT&&(re=i.R32F),$===i.HALF_FLOAT&&(re=i.R16F),$===i.UNSIGNED_BYTE&&(re=i.R8)),F===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.R8UI),$===i.UNSIGNED_SHORT&&(re=i.R16UI),$===i.UNSIGNED_INT&&(re=i.R32UI),$===i.BYTE&&(re=i.R8I),$===i.SHORT&&(re=i.R16I),$===i.INT&&(re=i.R32I)),F===i.RG&&($===i.FLOAT&&(re=i.RG32F),$===i.HALF_FLOAT&&(re=i.RG16F),$===i.UNSIGNED_BYTE&&(re=i.RG8)),F===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RG8UI),$===i.UNSIGNED_SHORT&&(re=i.RG16UI),$===i.UNSIGNED_INT&&(re=i.RG32UI),$===i.BYTE&&(re=i.RG8I),$===i.SHORT&&(re=i.RG16I),$===i.INT&&(re=i.RG32I)),F===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGB8UI),$===i.UNSIGNED_SHORT&&(re=i.RGB16UI),$===i.UNSIGNED_INT&&(re=i.RGB32UI),$===i.BYTE&&(re=i.RGB8I),$===i.SHORT&&(re=i.RGB16I),$===i.INT&&(re=i.RGB32I)),F===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),$===i.UNSIGNED_INT&&(re=i.RGBA32UI),$===i.BYTE&&(re=i.RGBA8I),$===i.SHORT&&(re=i.RGBA16I),$===i.INT&&(re=i.RGBA32I)),F===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),F===i.RGBA){let Fe=de?Oo:lt.getTransfer(ie);$===i.FLOAT&&(re=i.RGBA32F),$===i.HALF_FLOAT&&(re=i.RGBA16F),$===i.UNSIGNED_BYTE&&(re=Fe===mt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(k,F){let $;return k?F===null||F===is||F===Jr?$=i.DEPTH24_STENCIL8:F===qn?$=i.DEPTH32F_STENCIL8:F===Zr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===is||F===Jr?$=i.DEPTH_COMPONENT24:F===qn?$=i.DEPTH_COMPONENT32F:F===Zr&&($=i.DEPTH_COMPONENT16),$}function _(k,F){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==Un&&k.minFilter!==Mt?Math.log2(Math.max(F.width,F.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?F.mipmaps.length:1}function w(k){let F=k.target;F.removeEventListener("dispose",w),P(F),F.isVideoTexture&&u.delete(F)}function R(k){let F=k.target;F.removeEventListener("dispose",R),S(F)}function P(k){let F=n.get(k);if(F.__webglInit===void 0)return;let $=k.source,ie=d.get($);if(ie){let de=ie[F.__cacheKey];de.usedTimes--,de.usedTimes===0&&T(k),Object.keys(ie).length===0&&d.delete($)}n.remove(k)}function T(k){let F=n.get(k);i.deleteTexture(F.__webglTexture);let $=k.source,ie=d.get($);delete ie[F.__cacheKey],o.memory.textures--}function S(k){let F=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(F.__webglFramebuffer[ie]))for(let de=0;de<F.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(F.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(F.__webglFramebuffer[ie]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[ie])}else{if(Array.isArray(F.__webglFramebuffer))for(let ie=0;ie<F.__webglFramebuffer.length;ie++)i.deleteFramebuffer(F.__webglFramebuffer[ie]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let ie=0;ie<F.__webglColorRenderbuffer.length;ie++)F.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[ie]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let $=k.textures;for(let ie=0,de=$.length;ie<de;ie++){let re=n.get($[ie]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove($[ie])}n.remove(k)}let b=0;function E(){b=0}function A(){let k=b;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),b+=1,k}function U(k){let F=[];return F.push(k.wrapS),F.push(k.wrapT),F.push(k.wrapR||0),F.push(k.magFilter),F.push(k.minFilter),F.push(k.anisotropy),F.push(k.internalFormat),F.push(k.format),F.push(k.type),F.push(k.generateMipmaps),F.push(k.premultiplyAlpha),F.push(k.flipY),F.push(k.unpackAlignment),F.push(k.colorSpace),F.join()}function L(k,F){let $=n.get(k);if(k.isVideoTexture&&le(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&$.__version!==k.version){let ie=k.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q($,k,F);return}}else k.isExternalTexture&&($.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+F)}function D(k,F){let $=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&$.__version!==k.version){q($,k,F);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+F)}function C(k,F){let $=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&$.__version!==k.version){q($,k,F);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+F)}function I(k,F){let $=n.get(k);if(k.version>0&&$.__version!==k.version){W($,k,F);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+F)}let B={[St]:i.REPEAT,[_s]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},z={[Un]:i.NEAREST,[Ed]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[Yc]:i.LINEAR_MIPMAP_NEAREST,[Dt]:i.LINEAR_MIPMAP_LINEAR},O={[Ad]:i.NEVER,[Dd]:i.ALWAYS,[Rd]:i.LESS,[cu]:i.LEQUAL,[Cd]:i.EQUAL,[Ld]:i.GEQUAL,[Id]:i.GREATER,[Pd]:i.NOTEQUAL};function G(k,F){if(F.type===qn&&e.has("OES_texture_float_linear")===!1&&(F.magFilter===Mt||F.magFilter===Yc||F.magFilter===ca||F.magFilter===Dt||F.minFilter===Mt||F.minFilter===Yc||F.minFilter===ca||F.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,B[F.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,B[F.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,B[F.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,z[F.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,z[F.minFilter]),F.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,O[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===Un||F.minFilter!==ca&&F.minFilter!==Dt||F.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function X(k,F){let $=!1;k.__webglInit===void 0&&(k.__webglInit=!0,F.addEventListener("dispose",w));let ie=F.source,de=d.get(ie);de===void 0&&(de={},d.set(ie,de));let re=U(F);if(re!==k.__cacheKey){de[re]===void 0&&(de[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),de[re].usedTimes++;let Fe=de[k.__cacheKey];Fe!==void 0&&(de[k.__cacheKey].usedTimes--,Fe.usedTimes===0&&T(F)),k.__cacheKey=re,k.__webglTexture=de[re].texture}return $}function Y(k,F,$){return Math.floor(Math.floor(k/$)/F)}function J(k,F,$,ie){let re=k.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,$,ie,F.data);else{re.sort((xe,Re)=>xe.start-Re.start);let Fe=0;for(let xe=1;xe<re.length;xe++){let Re=re[Fe],Ye=re[xe],He=Re.start+Re.count,Se=Y(Ye.start,F.width,4),nt=Y(Re.start,F.width,4);Ye.start<=He+1&&Se===nt&&Y(Ye.start+Ye.count-1,F.width,4)===Se?Re.count=Math.max(Re.count,Ye.start+Ye.count-Re.start):(++Fe,re[Fe]=Ye)}re.length=Fe+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),Be=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let xe=0,Re=re.length;xe<Re;xe++){let Ye=re[xe],He=Math.floor(Ye.start/4),Se=Math.ceil(Ye.count/4),nt=He%F.width,Z=Math.floor(He/F.width),_e=Se,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,nt,Z,_e,Ee,$,ie,F.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function q(k,F,$){let ie=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(ie=i.TEXTURE_3D);let de=X(k,F),re=F.source;t.bindTexture(ie,k.__webglTexture,i.TEXTURE0+$);let Fe=n.get(re);if(re.version!==Fe.__version||de===!0){t.activeTexture(i.TEXTURE0+$);let ge=lt.getPrimaries(lt.workingColorSpace),Be=F.colorSpace===ss?null:lt.getPrimaries(F.colorSpace),Oe=F.colorSpace===ss||ge===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let xe=x(F.image,!1,s.maxTextureSize);xe=Ue(F,xe);let Re=r.convert(F.format,F.colorSpace),Ye=r.convert(F.type),He=M(F.internalFormat,Re,Ye,F.colorSpace,F.isVideoTexture);G(ie,F);let Se,nt=F.mipmaps,Z=F.isVideoTexture!==!0,_e=Fe.__version===void 0||de===!0,Ee=re.dataReady,De=_(F,xe);if(F.isDepthTexture)He=y(F.format===$r,F.type),_e&&(Z?t.texStorage2D(i.TEXTURE_2D,1,He,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,He,xe.width,xe.height,0,Re,Ye,null));else if(F.isDataTexture)if(nt.length>0){Z&&_e&&t.texStorage2D(i.TEXTURE_2D,De,He,nt[0].width,nt[0].height);for(let ve=0,fe=nt.length;ve<fe;ve++)Se=nt[ve],Z?Ee&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Se.width,Se.height,Re,Ye,Se.data):t.texImage2D(i.TEXTURE_2D,ve,He,Se.width,Se.height,0,Re,Ye,Se.data);F.generateMipmaps=!1}else Z?(_e&&t.texStorage2D(i.TEXTURE_2D,De,He,xe.width,xe.height),Ee&&J(F,xe,Re,Ye)):t.texImage2D(i.TEXTURE_2D,0,He,xe.width,xe.height,0,Re,Ye,xe.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){Z&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,He,nt[0].width,nt[0].height,xe.depth);for(let ve=0,fe=nt.length;ve<fe;ve++)if(Se=nt[ve],F.format!==Fn)if(Re!==null)if(Z){if(Ee)if(F.layerUpdates.size>0){let ke=xu(Se.width,Se.height,F.format,F.type);for(let Qe of F.layerUpdates){let wt=Se.data.subarray(Qe*ke/Se.data.BYTES_PER_ELEMENT,(Qe+1)*ke/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Qe,Se.width,Se.height,1,Re,wt)}F.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Se.width,Se.height,xe.depth,Re,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,He,Se.width,Se.height,xe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Se.width,Se.height,xe.depth,Re,Ye,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,He,Se.width,Se.height,xe.depth,0,Re,Ye,Se.data)}else{Z&&_e&&t.texStorage2D(i.TEXTURE_2D,De,He,nt[0].width,nt[0].height);for(let ve=0,fe=nt.length;ve<fe;ve++)Se=nt[ve],F.format!==Fn?Re!==null?Z?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Se.width,Se.height,Re,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,He,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Ee&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Se.width,Se.height,Re,Ye,Se.data):t.texImage2D(i.TEXTURE_2D,ve,He,Se.width,Se.height,0,Re,Ye,Se.data)}else if(F.isDataArrayTexture)if(Z){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,He,xe.width,xe.height,xe.depth),Ee)if(F.layerUpdates.size>0){let ve=xu(xe.width,xe.height,F.format,F.type);for(let fe of F.layerUpdates){let ke=xe.data.subarray(fe*ve/xe.data.BYTES_PER_ELEMENT,(fe+1)*ve/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,xe.width,xe.height,1,Re,Ye,ke)}F.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,Ye,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,xe.width,xe.height,xe.depth,0,Re,Ye,xe.data);else if(F.isData3DTexture)Z?(_e&&t.texStorage3D(i.TEXTURE_3D,De,He,xe.width,xe.height,xe.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,Ye,xe.data)):t.texImage3D(i.TEXTURE_3D,0,He,xe.width,xe.height,xe.depth,0,Re,Ye,xe.data);else if(F.isFramebufferTexture){if(_e)if(Z)t.texStorage2D(i.TEXTURE_2D,De,He,xe.width,xe.height);else{let ve=xe.width,fe=xe.height;for(let ke=0;ke<De;ke++)t.texImage2D(i.TEXTURE_2D,ke,He,ve,fe,0,Re,Ye,null),ve>>=1,fe>>=1}}else if(nt.length>0){if(Z&&_e){let ve=Le(nt[0]);t.texStorage2D(i.TEXTURE_2D,De,He,ve.width,ve.height)}for(let ve=0,fe=nt.length;ve<fe;ve++)Se=nt[ve],Z?Ee&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Re,Ye,Se):t.texImage2D(i.TEXTURE_2D,ve,He,Re,Ye,Se);F.generateMipmaps=!1}else if(Z){if(_e){let ve=Le(xe);t.texStorage2D(i.TEXTURE_2D,De,He,ve.width,ve.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ye,xe)}else t.texImage2D(i.TEXTURE_2D,0,He,Re,Ye,xe);m(F)&&p(ie),Fe.__version=re.version,F.onUpdate&&F.onUpdate(F)}k.__version=F.version}function W(k,F,$){if(F.image.length!==6)return;let ie=X(k,F),de=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+$);let re=n.get(de);if(de.version!==re.__version||ie===!0){t.activeTexture(i.TEXTURE0+$);let Fe=lt.getPrimaries(lt.workingColorSpace),ge=F.colorSpace===ss?null:lt.getPrimaries(F.colorSpace),Be=F.colorSpace===ss||Fe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Oe=F.isCompressedTexture||F.image[0].isCompressedTexture,xe=F.image[0]&&F.image[0].isDataTexture,Re=[];for(let fe=0;fe<6;fe++)!Oe&&!xe?Re[fe]=x(F.image[fe],!0,s.maxCubemapSize):Re[fe]=xe?F.image[fe].image:F.image[fe],Re[fe]=Ue(F,Re[fe]);let Ye=Re[0],He=r.convert(F.format,F.colorSpace),Se=r.convert(F.type),nt=M(F.internalFormat,He,Se,F.colorSpace),Z=F.isVideoTexture!==!0,_e=re.__version===void 0||ie===!0,Ee=de.dataReady,De=_(F,Ye);G(i.TEXTURE_CUBE_MAP,F);let ve;if(Oe){Z&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,nt,Ye.width,Ye.height);for(let fe=0;fe<6;fe++){ve=Re[fe].mipmaps;for(let ke=0;ke<ve.length;ke++){let Qe=ve[ke];F.format!==Fn?He!==null?Z?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,Qe.width,Qe.height,He,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,nt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,Qe.width,Qe.height,He,Se,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,nt,Qe.width,Qe.height,0,He,Se,Qe.data)}}}else{if(ve=F.mipmaps,Z&&_e){ve.length>0&&De++;let fe=Le(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,nt,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(xe){Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Re[fe].width,Re[fe].height,He,Se,Re[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,nt,Re[fe].width,Re[fe].height,0,He,Se,Re[fe].data);for(let ke=0;ke<ve.length;ke++){let wt=ve[ke].image[fe].image;Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,wt.width,wt.height,He,Se,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,nt,wt.width,wt.height,0,He,Se,wt.data)}}else{Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,He,Se,Re[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,nt,He,Se,Re[fe]);for(let ke=0;ke<ve.length;ke++){let Qe=ve[ke];Z?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,He,Se,Qe.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,nt,He,Se,Qe.image[fe])}}}m(F)&&p(i.TEXTURE_CUBE_MAP),re.__version=de.version,F.onUpdate&&F.onUpdate(F)}k.__version=F.version}function he(k,F,$,ie,de,re){let Fe=r.convert($.format,$.colorSpace),ge=r.convert($.type),Be=M($.internalFormat,Fe,ge,$.colorSpace),Oe=n.get(F),xe=n.get($);if(xe.__renderTarget=F,!Oe.__hasExternalTextures){let Re=Math.max(1,F.width>>re),Ye=Math.max(1,F.height>>re);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,re,Be,Re,Ye,F.depth,0,Fe,ge,null):t.texImage2D(de,re,Be,Re,Ye,0,Fe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),oe(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,de,xe.__webglTexture,0,pe(F)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,de,xe.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(k,F,$){if(i.bindRenderbuffer(i.RENDERBUFFER,k),F.depthBuffer){let ie=F.depthTexture,de=ie&&ie.isDepthTexture?ie.type:null,re=y(F.stencilBuffer,de),Fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=pe(F);oe(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,re,F.width,F.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,re,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,re,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,k)}else{let ie=F.textures;for(let de=0;de<ie.length;de++){let re=ie[de],Fe=r.convert(re.format,re.colorSpace),ge=r.convert(re.type),Be=M(re.internalFormat,Fe,ge,re.colorSpace),Oe=pe(F);$&&oe(F)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Be,F.width,F.height):oe(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Be,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Be,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(k,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(F.depthTexture);ie.__renderTarget=F,(!ie.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)&&(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),L(F.depthTexture,0);let de=ie.__webglTexture,re=pe(F);if(F.depthTexture.format===Or)oe(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(F.depthTexture.format===$r)oe(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function be(k){let F=n.get(k),$=k.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==k.depthTexture){let ie=k.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),ie){let de=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,ie.removeEventListener("dispose",de)};ie.addEventListener("dispose",de),F.__depthDisposeCallback=de}F.__boundDepthTexture=ie}if(k.depthTexture&&!F.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ie=k.texture.mipmaps;ie&&ie.length>0?me(F.__webglFramebuffer[0],k):me(F.__webglFramebuffer,k)}else if($){F.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[ie]),F.__webglDepthbuffer[ie]===void 0)F.__webglDepthbuffer[ie]=i.createRenderbuffer(),ue(F.__webglDepthbuffer[ie],k,!1);else{let de=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=F.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,re)}}else{let ie=k.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),ue(F.__webglDepthbuffer,k,!1);else{let de=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(k,F,$){let ie=n.get(k);F!==void 0&&he(ie.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&be(k)}function V(k){let F=k.texture,$=n.get(k),ie=n.get(F);k.addEventListener("dispose",R);let de=k.textures,re=k.isWebGLCubeRenderTarget===!0,Fe=de.length>1;if(Fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=F.version,o.memory.textures++),re){$.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(F.mipmaps&&F.mipmaps.length>0){$.__webglFramebuffer[ge]=[];for(let Be=0;Be<F.mipmaps.length;Be++)$.__webglFramebuffer[ge][Be]=i.createFramebuffer()}else $.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){$.__webglFramebuffer=[];for(let ge=0;ge<F.mipmaps.length;ge++)$.__webglFramebuffer[ge]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let ge=0,Be=de.length;ge<Be;ge++){let Oe=n.get(de[ge]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&oe(k)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ge=0;ge<de.length;ge++){let Be=de[ge];$.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ge]);let Oe=r.convert(Be.format,Be.colorSpace),xe=r.convert(Be.type),Re=M(Be.internalFormat,Oe,xe,Be.colorSpace,k.isXRRenderTarget===!0),Ye=pe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Re,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,$.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ue($.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),G(i.TEXTURE_CUBE_MAP,F);for(let ge=0;ge<6;ge++)if(F.mipmaps&&F.mipmaps.length>0)for(let Be=0;Be<F.mipmaps.length;Be++)he($.__webglFramebuffer[ge][Be],k,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be);else he($.__webglFramebuffer[ge],k,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(F)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ge=0,Be=de.length;ge<Be;ge++){let Oe=de[ge],xe=n.get(Oe),Re=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Re=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,xe.__webglTexture),G(Re,Oe),he($.__webglFramebuffer,k,Oe,i.COLOR_ATTACHMENT0+ge,Re,0),m(Oe)&&p(Re)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ge=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),G(ge,F),F.mipmaps&&F.mipmaps.length>0)for(let Be=0;Be<F.mipmaps.length;Be++)he($.__webglFramebuffer[Be],k,F,i.COLOR_ATTACHMENT0,ge,Be);else he($.__webglFramebuffer,k,F,i.COLOR_ATTACHMENT0,ge,0);m(F)&&p(ge),t.unbindTexture()}k.depthBuffer&&be(k)}function ae(k){let F=k.textures;for(let $=0,ie=F.length;$<ie;$++){let de=F[$];if(m(de)){let re=v(k),Fe=n.get(de).__webglTexture;t.bindTexture(re,Fe),p(re),t.unbindTexture()}}}let se=[],Q=[];function te(k){if(k.samples>0){if(oe(k)===!1){let F=k.textures,$=k.width,ie=k.height,de=i.COLOR_BUFFER_BIT,re=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(k),ge=F.length>1;if(ge)for(let Oe=0;Oe<F.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Be=k.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Oe=0;Oe<F.length;Oe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Oe]);let xe=n.get(F[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,$,ie,0,0,$,ie,de,i.NEAREST),c===!0&&(se.length=0,Q.length=0,se.push(i.COLOR_ATTACHMENT0+Oe),k.depthBuffer&&k.resolveDepthBuffer===!1&&(se.push(re),Q.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Oe=0;Oe<F.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Oe]);let xe=n.get(F[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let F=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function pe(k){return Math.min(s.maxSamples,k.samples)}function oe(k){let F=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function le(k){let F=o.render.frame;u.get(k)!==F&&(u.set(k,F),k.update())}function Ue(k,F){let $=k.colorSpace,ie=k.format,de=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||$!==Ws&&$!==ss&&(lt.getTransfer($)===mt?(ie!==Fn||de!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),F}function Le(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=E,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=C,this.setTextureCube=I,this.rebindTextures=Je,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=he,this.useMultisampledRTT=oe}function t_(i,e){function t(n,s=ss){let r,o=lt.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===nu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===Fn)return i.RGBA;if(n===Or)return i.DEPTH_COMPONENT;if(n===$r)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===la)return i.RED_INTEGER;if(n===au)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===ha||n===ua||n===fa||n===da)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Sl||n===Tl||n===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new Iu,p={},v=t.getContextAttributes(),M=null,y=null,_=[],w=[],R=new ce,P=null,T=new Wt;T.viewport=new ft;let S=new Wt;S.viewport=new ft;let b=[T,S],E=new Fc,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let W=_[q];return W===void 0&&(W=new Vr,_[q]=W),W.getTargetRaySpace()},this.getControllerGrip=function(q){let W=_[q];return W===void 0&&(W=new Vr,_[q]=W),W.getGripSpace()},this.getHand=function(q){let W=_[q];return W===void 0&&(W=new Vr,_[q]=W),W.getHandSpace()};function L(q){let W=w.indexOf(q.inputSource);if(W===-1)return;let he=_[W];he!==void 0&&(he.update(q.inputSource,q.frame,l||o),he.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",C);for(let q=0;q<_.length;q++){let W=w[q];W!==null&&(w[q]=null,_[q].disconnect(W))}A=null,U=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(M),h=null,d=null,f=null,s=null,y=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ue=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=v.stencil?$r:Or,ue=v.stencil?Jr:is);let be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nn(d.textureWidth,d.textureHeight,{format:Fn,type:_i,depthTexture:new Zo(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Nn(h.framebufferWidth,h.framebufferHeight,{format:Fn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(q){for(let W=0;W<q.removed.length;W++){let he=q.removed[W],ue=w.indexOf(he);ue>=0&&(w[ue]=null,_[ue].disconnect(he))}for(let W=0;W<q.added.length;W++){let he=q.added[W],ue=w.indexOf(he);if(ue===-1){for(let be=0;be<_.length;be++)if(be>=w.length){w.push(he),ue=be;break}else if(w[be]===null){w[be]=he,ue=be;break}if(ue===-1)break}let me=_[ue];me&&me.connect(he)}}let I=new H,B=new H;function z(q,W,he){I.setFromMatrixPosition(W.matrixWorld),B.setFromMatrixPosition(he.matrixWorld);let ue=I.distanceTo(B),me=W.projectionMatrix.elements,be=he.projectionMatrix.elements,Je=me[14]/(me[10]-1),V=me[14]/(me[10]+1),ae=(me[9]+1)/me[5],se=(me[9]-1)/me[5],Q=(me[8]-1)/me[0],te=(be[8]+1)/be[0],pe=Je*Q,oe=Je*te,le=ue/(-Q+te),Ue=le*-Q;if(W.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ue),q.translateZ(le),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),me[10]===-1)q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Le=Je+le,k=V+le,F=pe-Ue,$=oe+(ue-Ue),ie=ae*V/k*Le,de=se*V/k*Le;q.projectionMatrix.makePerspective(F,$,ie,de,Le,k),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function O(q,W){W===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(W.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let W=q.near,he=q.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(he=m.depthFar)),E.near=S.near=T.near=W,E.far=S.far=T.far=he,(A!==E.near||U!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),A=E.near,U=E.far),E.layers.mask=q.layers.mask|6,T.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let ue=q.parent,me=E.cameras;O(E,ue);for(let be=0;be<me.length;be++)O(me[be],ue);me.length===2?z(E,T,S):E.projectionMatrix.copy(T.projectionMatrix),G(q,E,ue)};function G(q,W,he){he===null?q.matrix.copy(W.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(W.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=kr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(q){return p[q]};let X=null;function Y(q,W){if(u=W.getViewerPose(l||o),g=W,u!==null){let he=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ue=!1;he.length!==E.cameras.length&&(E.cameras.length=0,ue=!0);for(let V=0;V<he.length;V++){let ae=he[V],se=null;if(h!==null)se=h.getViewport(ae);else{let te=f.getViewSubImage(d,ae);se=te.viewport,V===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let Q=b[V];Q===void 0&&(Q=new Wt,Q.layers.enable(V),Q.viewport=new ft,b[V]=Q),Q.matrix.fromArray(ae.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ae.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(se.x,se.y,se.width,se.height),V===0&&(E.matrix.copy(Q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ue===!0&&E.cameras.push(Q)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let V=f.getDepthInformation(he[0]);V&&V.isValid&&V.texture&&m.init(V,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let V=0;V<he.length;V++){let ae=he[V].camera;if(ae){let se=p[ae];se||(se=new Jo,p[ae]=se);let Q=f.getCameraImage(ae);se.sourceTexture=Q}}}}for(let he=0;he<_.length;he++){let ue=w[he],me=_[he];ue!==null&&me!==void 0&&me.update(ue,W,l||o)}X&&X(q,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let J=new up;J.setAnimationLoop(Y),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}},or=new gn,s_=new $e;function r_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,du(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,or.copy(y),or.x*=-1,or.y*=-1,or.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(or)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let y=M.program;n.uniformBlockBinding(v,y)}function l(v,M){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let _=M.program;n.updateUBOMapping(v,_);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function u(v){let M=f();v.__bindingPointIndex=M;let y=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=s[v.id],y=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,R=y.length;w<R;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let T=0,S=P.length;T<S;T++){let b=P[T];if(h(b,w,T,_)===!0){let E=b.__offset,A=Array.isArray(b.value)?b.value:[b.value],U=0;for(let L=0;L<A.length;L++){let D=A[L],C=x(D);typeof D=="number"||typeof D=="boolean"?(b.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,E+U,b.__data)):D.isMatrix3?(b.__data[0]=D.elements[0],b.__data[1]=D.elements[1],b.__data[2]=D.elements[2],b.__data[3]=0,b.__data[4]=D.elements[3],b.__data[5]=D.elements[4],b.__data[6]=D.elements[5],b.__data[7]=0,b.__data[8]=D.elements[6],b.__data[9]=D.elements[7],b.__data[10]=D.elements[8],b.__data[11]=0):(D.toArray(b.__data,U),U+=C.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,_){let w=v.value,R=M+"_"+y;if(_[R]===void 0)return typeof w=="number"||typeof w=="boolean"?_[R]=w:_[R]=w.clone(),!0;{let P=_[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return _[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(v){let M=v.uniforms,y=0,_=16;for(let R=0,P=M.length;R<P;R++){let T=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,b=T.length;S<b;S++){let E=T[S],A=Array.isArray(E.value)?E.value:[E.value];for(let U=0,L=A.length;U<L;U++){let D=A[U],C=x(D),I=y%_,B=I%C.boundary,z=I+B;y+=B,z!==0&&_-z<C.storage&&(y+=_-z),E.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=y,y+=C.storage}}}let w=y%_;return w>0&&(y+=_-w),v.__size=y,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Dl=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,_=!1;this._outputColorSpace=vt;let w=0,R=0,P=null,T=-1,S=null,b=new ft,E=new ft,A=null,U=new Ie(0),L=0,D=t.width,C=t.height,I=1,B=null,z=null,O=new ft(0,0,D,C),G=new ft(0,0,D,C),X=!1,Y=new bs,J=!1,q=!1,W=new $e,he=new H,ue=new ft,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Je(){return P===null?I:1}let V=n;function ae(N,K){return t.getContext(N,K)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ve,!1),V===null){let K="webgl2";if(V=ae(K,N),V===null)throw ae(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let se,Q,te,pe,oe,le,Ue,Le,k,F,$,ie,de,re,Fe,ge,Be,Oe,xe,Re,Ye,He,Se,nt;function Z(){se=new wv(V),se.init(),He=new t_(V,se),Q=new xv(V,se,e,He),te=new Qy(V,se),Q.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),pe=new Av(V),oe=new Hy,le=new e_(V,se,te,oe,Q,He,pe),Ue=new yv(y),Le=new Ev(y),k=new Dg(V),Se=new mv(V,k),F=new Sv(V,k,pe,Se),$=new Cv(V,F,k,pe),xe=new Rv(V,Q,le),ge=new vv(oe),ie=new ky(y,Ue,Le,se,Q,Se,ge),de=new r_(y,oe),re=new Vy,Fe=new Zy(se),Oe=new pv(y,Ue,Le,te,$,h,c),Be=new Ky(y,$,Q),nt=new o_(V,pe,Q,te),Re=new gv(V,se,pe),Ye=new Tv(V,se,pe),pe.programs=ie.programs,y.capabilities=Q,y.extensions=se,y.properties=oe,y.renderLists=re,y.shadowMap=Be,y.state=te,y.info=pe}Z();let _e=new Pu(y,V);this.xr=_e,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let N=se.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=se.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(N){N!==void 0&&(I=N,this.setSize(D,C,!1))},this.getSize=function(N){return N.set(D,C)},this.setSize=function(N,K,ee=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=N,C=K,t.width=Math.floor(N*I),t.height=Math.floor(K*I),ee===!0&&(t.style.width=N+"px",t.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(D*I,C*I).floor()},this.setDrawingBufferSize=function(N,K,ee){D=N,C=K,I=ee,t.width=Math.floor(N*ee),t.height=Math.floor(K*ee),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(b)},this.getViewport=function(N){return N.copy(O)},this.setViewport=function(N,K,ee,ne){N.isVector4?O.set(N.x,N.y,N.z,N.w):O.set(N,K,ee,ne),te.viewport(b.copy(O).multiplyScalar(I).round())},this.getScissor=function(N){return N.copy(G)},this.setScissor=function(N,K,ee,ne){N.isVector4?G.set(N.x,N.y,N.z,N.w):G.set(N,K,ee,ne),te.scissor(E.copy(G).multiplyScalar(I).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(N){te.setScissorTest(X=N)},this.setOpaqueSort=function(N){B=N},this.setTransparentSort=function(N){z=N},this.getClearColor=function(N){return N.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(N=!0,K=!0,ee=!0){let ne=0;if(N){let j=!1;if(P!==null){let ye=P.texture.format;j=ye===Qc||ye===jc||ye===la}if(j){let ye=P.texture.type,Ae=ye===_i||ye===is||ye===Zr||ye===Jr||ye===Jc||ye===$c,Ne=Oe.getClearColor(),Pe=Oe.getClearAlpha(),qe=Ne.r,Ze=Ne.g,ze=Ne.b;Ae?(g[0]=qe,g[1]=Ze,g[2]=ze,g[3]=Pe,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=qe,x[1]=Ze,x[2]=ze,x[3]=Pe,V.clearBufferiv(V.COLOR,0,x))}else ne|=V.COLOR_BUFFER_BIT}K&&(ne|=V.DEPTH_BUFFER_BIT),ee&&(ne|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Oe.dispose(),re.dispose(),Fe.dispose(),oe.dispose(),Ue.dispose(),Le.dispose(),$.dispose(),Se.dispose(),nt.dispose(),ie.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ii),_e.removeEventListener("sessionend",lf),Ps.stop()};function Ee(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let N=pe.autoReset,K=Be.enabled,ee=Be.autoUpdate,ne=Be.needsUpdate,j=Be.type;Z(),pe.autoReset=N,Be.enabled=K,Be.autoUpdate=ee,Be.needsUpdate=ne,Be.type=j}function ve(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function fe(N){let K=N.target;K.removeEventListener("dispose",fe),ke(K)}function ke(N){Qe(N),oe.remove(N)}function Qe(N){let K=oe.get(N).programs;K!==void 0&&(K.forEach(function(ee){ie.releaseProgram(ee)}),N.isShaderMaterial&&ie.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,ee,ne,j,ye){K===null&&(K=me);let Ae=j.isMesh&&j.matrixWorld.determinant()<0,Ne=Xm(N,K,ee,ne,j);te.setMaterial(ne,Ae);let Pe=ee.index,qe=1;if(ne.wireframe===!0){if(Pe=F.getWireframeAttribute(ee),Pe===void 0)return;qe=2}let Ze=ee.drawRange,ze=ee.attributes.position,at=Ze.start*qe,xt=(Ze.start+Ze.count)*qe;ye!==null&&(at=Math.max(at,ye.start*qe),xt=Math.min(xt,(ye.start+ye.count)*qe)),Pe!==null?(at=Math.max(at,0),xt=Math.min(xt,Pe.count)):ze!=null&&(at=Math.max(at,0),xt=Math.min(xt,ze.count));let Ht=xt-at;if(Ht<0||Ht===1/0)return;Se.setup(j,ne,Ne,ee,Pe);let At,_t=Re;if(Pe!==null&&(At=k.get(Pe),_t=Ye,_t.setIndex(At)),j.isMesh)ne.wireframe===!0?(te.setLineWidth(ne.wireframeLinewidth*Je()),_t.setMode(V.LINES)):_t.setMode(V.TRIANGLES);else if(j.isLine){let We=ne.linewidth;We===void 0&&(We=1),te.setLineWidth(We*Je()),j.isLineSegments?_t.setMode(V.LINES):j.isLineLoop?_t.setMode(V.LINE_LOOP):_t.setMode(V.LINE_STRIP)}else j.isPoints?_t.setMode(V.POINTS):j.isSprite&&_t.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))_t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,Ut=j._multiDrawCounts,ut=j._multiDrawCount,Vn=Pe?k.get(Pe).bytesPerElement:1,br=oe.get(ne).currentProgram.getUniforms();for(let Gn=0;Gn<ut;Gn++)br.setValue(V,"_gl_DrawID",Gn),_t.render(We[Gn]/Vn,Ut[Gn])}else if(j.isInstancedMesh)_t.renderInstances(at,Ht,j.count);else if(ee.isInstancedBufferGeometry){let We=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ut=Math.min(ee.instanceCount,We);_t.renderInstances(at,Ht,Ut)}else _t.render(at,Ht)};function wt(N,K,ee){N.transparent===!0&&N.side===on&&N.forceSinglePass===!1?(N.side=rn,N.needsUpdate=!0,Fa(N,K,ee),N.side=Ji,N.needsUpdate=!0,Fa(N,K,ee),N.side=on):Fa(N,K,ee)}this.compile=function(N,K,ee=null){ee===null&&(ee=N),p=Fe.get(ee),p.init(K),M.push(p),ee.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),N!==ee&&N.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ne=new Set;return N.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){let Ne=ye[Ae];wt(Ne,ee,j),ne.add(Ne)}else wt(ye,ee,j),ne.add(ye)}),p=M.pop(),ne},this.compileAsync=function(N,K,ee=null){let ne=this.compile(N,K,ee);return new Promise(j=>{function ye(){if(ne.forEach(function(Ae){oe.get(Ae).currentProgram.isReady()&&ne.delete(Ae)}),ne.size===0){j(N);return}setTimeout(ye,10)}se.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let pt=null;function zi(N){pt&&pt(N)}function Ii(){Ps.stop()}function lf(){Ps.start()}let Ps=new up;Ps.setAnimationLoop(zi),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(N){pt=N,_e.setAnimationLoop(N),N===null?Ps.stop():Ps.start()},_e.addEventListener("sessionstart",Ii),_e.addEventListener("sessionend",lf),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(K),K=_e.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,K,P),p=Fe.get(N,M.length),p.init(K),M.push(p),W.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y.setFromProjectionMatrix(W,ni,K.reversedDepth),q=this.localClippingEnabled,J=ge.init(this.clippingPlanes,q),m=re.get(N,v.length),m.init(),v.push(m),_e.enabled===!0&&_e.isPresenting===!0){let ye=y.xr.getDepthSensingMesh();ye!==null&&ch(ye,K,-1/0,y.sortObjects)}ch(N,K,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(B,z),be=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,be&&Oe.addToRenderList(m,N),this.info.render.frame++,J===!0&&ge.beginShadows();let ee=p.state.shadowsArray;Be.render(ee,N,K),J===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,j=m.transmissive;if(p.setupLights(),K.isArrayCamera){let ye=K.cameras;if(j.length>0)for(let Ae=0,Ne=ye.length;Ae<Ne;Ae++){let Pe=ye[Ae];uf(ne,j,N,Pe)}be&&Oe.render(N);for(let Ae=0,Ne=ye.length;Ae<Ne;Ae++){let Pe=ye[Ae];hf(m,N,Pe,Pe.viewport)}}else j.length>0&&uf(ne,j,N,K),be&&Oe.render(N),hf(m,N,K);P!==null&&R===0&&(le.updateMultisampleRenderTarget(P),le.updateRenderTargetMipmap(P)),N.isScene===!0&&N.onAfterRender(y,N,K),Se.resetDefaultState(),T=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],J===!0&&ge.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ch(N,K,ee,ne){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)ee=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Y.intersectsSprite(N)){ne&&ue.setFromMatrixPosition(N.matrixWorld).applyMatrix4(W);let Ae=$.update(N),Ne=N.material;Ne.visible&&m.push(N,Ae,Ne,ee,ue.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Y.intersectsObject(N))){let Ae=$.update(N),Ne=N.material;if(ne&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ue.copy(N.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ue.copy(Ae.boundingSphere.center)),ue.applyMatrix4(N.matrixWorld).applyMatrix4(W)),Array.isArray(Ne)){let Pe=Ae.groups;for(let qe=0,Ze=Pe.length;qe<Ze;qe++){let ze=Pe[qe],at=Ne[ze.materialIndex];at&&at.visible&&m.push(N,Ae,at,ee,ue.z,ze)}}else Ne.visible&&m.push(N,Ae,Ne,ee,ue.z,null)}}let ye=N.children;for(let Ae=0,Ne=ye.length;Ae<Ne;Ae++)ch(ye[Ae],K,ee,ne)}function hf(N,K,ee,ne){let j=N.opaque,ye=N.transmissive,Ae=N.transparent;p.setupLightsView(ee),J===!0&&ge.setGlobalState(y.clippingPlanes,ee),ne&&te.viewport(b.copy(ne)),j.length>0&&Ua(j,K,ee),ye.length>0&&Ua(ye,K,ee),Ae.length>0&&Ua(Ae,K,ee),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function uf(N,K,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Nn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Ni:_i,minFilter:Dt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ne.id],Ae=ne.viewport||b;ye.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),Pe=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(ye),y.getClearColor(U),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),be&&Oe.render(ee);let Ze=y.toneMapping;y.toneMapping=ns;let ze=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),J===!0&&ge.setGlobalState(y.clippingPlanes,ne),Ua(N,ee,ne),le.updateMultisampleRenderTarget(ye),le.updateRenderTargetMipmap(ye),se.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let xt=0,Ht=K.length;xt<Ht;xt++){let At=K[xt],_t=At.object,We=At.geometry,Ut=At.material,ut=At.group;if(Ut.side===on&&_t.layers.test(ne.layers)){let Vn=Ut.side;Ut.side=rn,Ut.needsUpdate=!0,ff(_t,ee,ne,We,Ut,ut),Ut.side=Vn,Ut.needsUpdate=!0,at=!0}}at===!0&&(le.updateMultisampleRenderTarget(ye),le.updateRenderTargetMipmap(ye))}y.setRenderTarget(Ne,Pe,qe),y.setClearColor(U,L),ze!==void 0&&(ne.viewport=ze),y.toneMapping=Ze}function Ua(N,K,ee){let ne=K.isScene===!0?K.overrideMaterial:null;for(let j=0,ye=N.length;j<ye;j++){let Ae=N[j],Ne=Ae.object,Pe=Ae.geometry,qe=Ae.group,Ze=Ae.material;Ze.allowOverride===!0&&ne!==null&&(Ze=ne),Ne.layers.test(ee.layers)&&ff(Ne,K,ee,Pe,Ze,qe)}}function ff(N,K,ee,ne,j,ye){N.onBeforeRender(y,K,ee,ne,j,ye),N.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),j.onBeforeRender(y,K,ee,ne,N,ye),j.transparent===!0&&j.side===on&&j.forceSinglePass===!1?(j.side=rn,j.needsUpdate=!0,y.renderBufferDirect(ee,K,ne,j,N,ye),j.side=Ji,j.needsUpdate=!0,y.renderBufferDirect(ee,K,ne,j,N,ye),j.side=on):y.renderBufferDirect(ee,K,ne,j,N,ye),N.onAfterRender(y,K,ee,ne,j,ye)}function Fa(N,K,ee){K.isScene!==!0&&(K=me);let ne=oe.get(N),j=p.state.lights,ye=p.state.shadowsArray,Ae=j.state.version,Ne=ie.getParameters(N,j.state,ye,K,ee),Pe=ie.getProgramCacheKey(Ne),qe=ne.programs;ne.environment=N.isMeshStandardMaterial?K.environment:null,ne.fog=K.fog,ne.envMap=(N.isMeshStandardMaterial?Le:Ue).get(N.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,qe===void 0&&(N.addEventListener("dispose",fe),qe=new Map,ne.programs=qe);let Ze=qe.get(Pe);if(Ze!==void 0){if(ne.currentProgram===Ze&&ne.lightsStateVersion===Ae)return pf(N,Ne),Ze}else Ne.uniforms=ie.getUniforms(N),N.onBeforeCompile(Ne,y),Ze=ie.acquireProgram(Ne,Pe),qe.set(Pe,Ze),ne.uniforms=Ne.uniforms;let ze=ne.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ze.clippingPlanes=ge.uniform),pf(N,Ne),ne.needsLights=Ym(N),ne.lightsStateVersion=Ae,ne.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.lightProbe.value=j.state.probe,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.directionalShadowMap.value=j.state.directionalShadowMap,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotShadowMap.value=j.state.spotShadowMap,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMap.value=j.state.pointShadowMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),ne.currentProgram=Ze,ne.uniformsList=null,Ze}function df(N){if(N.uniformsList===null){let K=N.currentProgram.getUniforms();N.uniformsList=Qr.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function pf(N,K){let ee=oe.get(N);ee.outputColorSpace=K.outputColorSpace,ee.batching=K.batching,ee.batchingColor=K.batchingColor,ee.instancing=K.instancing,ee.instancingColor=K.instancingColor,ee.instancingMorph=K.instancingMorph,ee.skinning=K.skinning,ee.morphTargets=K.morphTargets,ee.morphNormals=K.morphNormals,ee.morphColors=K.morphColors,ee.morphTargetsCount=K.morphTargetsCount,ee.numClippingPlanes=K.numClippingPlanes,ee.numIntersection=K.numClipIntersection,ee.vertexAlphas=K.vertexAlphas,ee.vertexTangents=K.vertexTangents,ee.toneMapping=K.toneMapping}function Xm(N,K,ee,ne,j){K.isScene!==!0&&(K=me),le.resetTextureUnits();let ye=K.fog,Ae=ne.isMeshStandardMaterial?K.environment:null,Ne=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ws,Pe=(ne.isMeshStandardMaterial?Le:Ue).get(ne.envMap||Ae),qe=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ze=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ze=!!ee.morphAttributes.position,at=!!ee.morphAttributes.normal,xt=!!ee.morphAttributes.color,Ht=ns;ne.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let At=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,_t=At!==void 0?At.length:0,We=oe.get(ne),Ut=p.state.lights;if(J===!0&&(q===!0||N!==S)){let bn=N===S&&ne.id===T;ge.setState(ne,N,bn)}let ut=!1;ne.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Ut.state.version||We.outputColorSpace!==Ne||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Pe||ne.fog===!0&&We.fog!==ye||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ge.numPlanes||We.numIntersection!==ge.numIntersection)||We.vertexAlphas!==qe||We.vertexTangents!==Ze||We.morphTargets!==ze||We.morphNormals!==at||We.morphColors!==xt||We.toneMapping!==Ht||We.morphTargetsCount!==_t)&&(ut=!0):(ut=!0,We.__version=ne.version);let Vn=We.currentProgram;ut===!0&&(Vn=Fa(ne,K,j));let br=!1,Gn=!1,bo=!1,Ft=Vn.getUniforms(),jn=We.uniforms;if(te.useProgram(Vn.program)&&(br=!0,Gn=!0,bo=!0),ne.id!==T&&(T=ne.id,Gn=!0),br||S!==N){te.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ft.setValue(V,"projectionMatrix",N.projectionMatrix),Ft.setValue(V,"viewMatrix",N.matrixWorldInverse);let In=Ft.map.cameraPosition;In!==void 0&&In.setValue(V,he.setFromMatrixPosition(N.matrixWorld)),Q.logarithmicDepthBuffer&&Ft.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ft.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),S!==N&&(S=N,Gn=!0,bo=!0)}if(j.isSkinnedMesh){Ft.setOptional(V,j,"bindMatrix"),Ft.setOptional(V,j,"bindMatrixInverse");let bn=j.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ft.setValue(V,"boneTexture",bn.boneTexture,le))}j.isBatchedMesh&&(Ft.setOptional(V,j,"batchingTexture"),Ft.setValue(V,"batchingTexture",j._matricesTexture,le),Ft.setOptional(V,j,"batchingIdTexture"),Ft.setValue(V,"batchingIdTexture",j._indirectTexture,le),Ft.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Ft.setValue(V,"batchingColorTexture",j._colorsTexture,le));let Qn=ee.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&xe.update(j,ee,Vn),(Gn||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,Ft.setValue(V,"receiveShadow",j.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(jn.envMap.value=Pe,jn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&K.environment!==null&&(jn.envMapIntensity.value=K.environmentIntensity),Gn&&(Ft.setValue(V,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&qm(jn,bo),ye&&ne.fog===!0&&de.refreshFogUniforms(jn,ye),de.refreshMaterialUniforms(jn,ne,I,C,p.state.transmissionRenderTarget[N.id]),Qr.upload(V,df(We),jn,le)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Qr.upload(V,df(We),jn,le),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ft.setValue(V,"center",j.center),Ft.setValue(V,"modelViewMatrix",j.modelViewMatrix),Ft.setValue(V,"normalMatrix",j.normalMatrix),Ft.setValue(V,"modelMatrix",j.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let bn=ne.uniformsGroups;for(let In=0,lh=bn.length;In<lh;In++){let Ls=bn[In];nt.update(Ls,Vn),nt.bind(Ls,Vn)}}return Vn}function qm(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function Ym(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(N,K,ee){let ne=oe.get(N);ne.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),oe.get(N.texture).__webglTexture=K,oe.get(N.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,K){let ee=oe.get(N);ee.__webglFramebuffer=K,ee.__useDefaultFramebuffer=K===void 0};let Zm=V.createFramebuffer();this.setRenderTarget=function(N,K=0,ee=0){P=N,w=K,R=ee;let ne=!0,j=null,ye=!1,Ae=!1;if(N){let Pe=oe.get(N);if(Pe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(V.FRAMEBUFFER,null),ne=!1;else if(Pe.__webglFramebuffer===void 0)le.setupRenderTarget(N);else if(Pe.__hasExternalTextures)le.rebindTextures(N,oe.get(N.texture).__webglTexture,oe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ze=N.depthTexture;if(Pe.__boundDepthTexture!==ze){if(ze!==null&&oe.has(ze)&&(N.width!==ze.image.width||N.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(N)}}let qe=N.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ae=!0);let Ze=oe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ze[K])?j=Ze[K][ee]:j=Ze[K],ye=!0):N.samples>0&&le.useMultisampledRTT(N)===!1?j=oe.get(N).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[ee]:j=Ze,b.copy(N.viewport),E.copy(N.scissor),A=N.scissorTest}else b.copy(O).multiplyScalar(I).floor(),E.copy(G).multiplyScalar(I).floor(),A=X;if(ee!==0&&(j=Zm),te.bindFramebuffer(V.FRAMEBUFFER,j)&&ne&&te.drawBuffers(N,j),te.viewport(b),te.scissor(E),te.setScissorTest(A),ye){let Pe=oe.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pe.__webglTexture,ee)}else if(Ae){let Pe=K;for(let qe=0;qe<N.textures.length;qe++){let Ze=oe.get(N.textures[qe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,ee,Pe)}}else if(N!==null&&ee!==0){let Pe=oe.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,ee)}T=-1},this.readRenderTargetPixels=function(N,K,ee,ne,j,ye,Ae,Ne=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=oe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe){te.bindFramebuffer(V.FRAMEBUFFER,Pe);try{let qe=N.textures[Ne],Ze=qe.format,ze=qe.type;if(!Q.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ne&&ee>=0&&ee<=N.height-j&&(N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne),V.readPixels(K,ee,ne,j,He.convert(Ze),He.convert(ze),ye))}finally{let qe=P!==null?oe.get(P).__webglFramebuffer:null;te.bindFramebuffer(V.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(N,K,ee,ne,j,ye,Ae,Ne=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=oe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe)if(K>=0&&K<=N.width-ne&&ee>=0&&ee<=N.height-j){te.bindFramebuffer(V.FRAMEBUFFER,Pe);let qe=N.textures[Ne],Ze=qe.format,ze=qe.type;if(!Q.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,at),V.bufferData(V.PIXEL_PACK_BUFFER,ye.byteLength,V.STREAM_READ),N.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ne),V.readPixels(K,ee,ne,j,He.convert(Ze),He.convert(ze),0);let xt=P!==null?oe.get(P).__webglFramebuffer:null;te.bindFramebuffer(V.FRAMEBUFFER,xt);let Ht=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Fd(V,Ht,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,at),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ye),V.deleteBuffer(at),V.deleteSync(Ht),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,K=null,ee=0){let ne=Math.pow(2,-ee),j=Math.floor(N.image.width*ne),ye=Math.floor(N.image.height*ne),Ae=K!==null?K.x:0,Ne=K!==null?K.y:0;le.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,Ae,Ne,j,ye),te.unbindTexture()};let Jm=V.createFramebuffer(),$m=V.createFramebuffer();this.copyTextureToTexture=function(N,K,ee=null,ne=null,j=0,ye=null){ye===null&&(j!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=j,j=0):ye=0);let Ae,Ne,Pe,qe,Ze,ze,at,xt,Ht,At=N.isCompressedTexture?N.mipmaps[ye]:N.image;if(ee!==null)Ae=ee.max.x-ee.min.x,Ne=ee.max.y-ee.min.y,Pe=ee.isBox3?ee.max.z-ee.min.z:1,qe=ee.min.x,Ze=ee.min.y,ze=ee.isBox3?ee.min.z:0;else{let Qn=Math.pow(2,-j);Ae=Math.floor(At.width*Qn),Ne=Math.floor(At.height*Qn),N.isDataArrayTexture?Pe=At.depth:N.isData3DTexture?Pe=Math.floor(At.depth*Qn):Pe=1,qe=0,Ze=0,ze=0}ne!==null?(at=ne.x,xt=ne.y,Ht=ne.z):(at=0,xt=0,Ht=0);let _t=He.convert(K.format),We=He.convert(K.type),Ut;K.isData3DTexture?(le.setTexture3D(K,0),Ut=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(le.setTexture2DArray(K,0),Ut=V.TEXTURE_2D_ARRAY):(le.setTexture2D(K,0),Ut=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let ut=V.getParameter(V.UNPACK_ROW_LENGTH),Vn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),br=V.getParameter(V.UNPACK_SKIP_PIXELS),Gn=V.getParameter(V.UNPACK_SKIP_ROWS),bo=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,At.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qe),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ze),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ze);let Ft=N.isDataArrayTexture||N.isData3DTexture,jn=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){let Qn=oe.get(N),bn=oe.get(K),In=oe.get(Qn.__renderTarget),lh=oe.get(bn.__renderTarget);te.bindFramebuffer(V.READ_FRAMEBUFFER,In.__webglFramebuffer),te.bindFramebuffer(V.DRAW_FRAMEBUFFER,lh.__webglFramebuffer);for(let Ls=0;Ls<Pe;Ls++)Ft&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.get(N).__webglTexture,j,ze+Ls),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oe.get(K).__webglTexture,ye,Ht+Ls)),V.blitFramebuffer(qe,Ze,Ae,Ne,at,xt,Ae,Ne,V.DEPTH_BUFFER_BIT,V.NEAREST);te.bindFramebuffer(V.READ_FRAMEBUFFER,null),te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||N.isRenderTargetTexture||oe.has(N)){let Qn=oe.get(N),bn=oe.get(K);te.bindFramebuffer(V.READ_FRAMEBUFFER,Jm),te.bindFramebuffer(V.DRAW_FRAMEBUFFER,$m);for(let In=0;In<Pe;In++)Ft?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qn.__webglTexture,j,ze+In):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Qn.__webglTexture,j),jn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bn.__webglTexture,ye,Ht+In):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bn.__webglTexture,ye),j!==0?V.blitFramebuffer(qe,Ze,Ae,Ne,at,xt,Ae,Ne,V.COLOR_BUFFER_BIT,V.NEAREST):jn?V.copyTexSubImage3D(Ut,ye,at,xt,Ht+In,qe,Ze,Ae,Ne):V.copyTexSubImage2D(Ut,ye,at,xt,qe,Ze,Ae,Ne);te.bindFramebuffer(V.READ_FRAMEBUFFER,null),te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else jn?N.isDataTexture||N.isData3DTexture?V.texSubImage3D(Ut,ye,at,xt,Ht,Ae,Ne,Pe,_t,We,At.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Ut,ye,at,xt,Ht,Ae,Ne,Pe,_t,At.data):V.texSubImage3D(Ut,ye,at,xt,Ht,Ae,Ne,Pe,_t,We,At):N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ye,at,xt,Ae,Ne,_t,We,At.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ye,at,xt,At.width,At.height,_t,At.data):V.texSubImage2D(V.TEXTURE_2D,ye,at,xt,Ae,Ne,_t,We,At);V.pixelStorei(V.UNPACK_ROW_LENGTH,ut),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Vn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,br),V.pixelStorei(V.UNPACK_SKIP_ROWS,Gn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,bo),ye===0&&K.generateMipmaps&&V.generateMipmap(Ut),te.unbindTexture()},this.initRenderTarget=function(N){oe.get(N).__webglFramebuffer===void 0&&le.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?le.setTextureCube(N,0):N.isData3DTexture?le.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?le.setTexture2DArray(N,0):le.setTexture2D(N,0),te.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,te.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function a_(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=u=>u*u*(3-2*u),o=u=>Math.min(255,Math.max(0,Math.round(u*255))),a=new Float32Array(512),c=new Uint16Array(512);for(let u=4,f=.23;u<=512;u*=2,f*=.74){let d=new Float32Array(u*u);for(let h=0;h<d.length;++h)d[h]=s()*2-1;for(let h=0;h<512;++h){let g=h*u/512;c[h]=Math.floor(g),a[h]=r(g-c[h])}for(let h=0;h<512;++h){let g=c[h]*u,x=(g+u)%d.length,m=a[h];for(let p=0;p<512;++p){let v=c[p],M=v+1&u-1,y=a[p],_=d[g+v]*(1-y)+d[g+M]*y,w=d[x+v]*(1-y)+d[x+M]*y;e[h*512+p]+=f*(_+(w-_)*m)}}}for(let u=0;u<e.length;++u){t[u*4]=o(e[u]+.5);let f=u+41&511,d=Math.floor(u/512)+173&511;t[u*4+1]=o(e[d*512+f]+.5),t[u*4+2]=o(s()),t[u*4+3]=o(s())}let l=new Bt(t,512,512);return l.wrapS=l.wrapT=St,l.magFilter=Mt,l.minFilter=Dt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var c_=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,l_=`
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
`;function Fl(i){let e={weather:{value:a_()},seconds:{value:0}},t=new Te(new gt(2,2),new Tt({uniforms:e,vertexShader:c_,fragmentShader:l_,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function yt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Xe,l=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0,f=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=gp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][d]);let g=gp(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function gp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new et(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var rs=Math.PI*2,no=461329,ga=1579814,Du=662328,Nl=1127786,yn=15115087,bi=16764291,Mi=9391138,ma=4275002,Bl=2301730,xa=15125937;function lr(i){let e=new Map;function t(c,l,u,f=0,d=0,h=0){let g=u.index?u.toNonIndexed():u;g.translate(f,d,h);let x=g.attributes.position,m=new Ie(l),p=new Float32Array(x.count*3),v=new Float32Array(x.count*2);for(let M=0;M<x.count;M++)m.toArray(p,3*M),v[M*2]=(x.getX(M)+x.getZ(M)*.38)/95,v[M*2+1]=(x.getY(M)+x.getZ(M)*.19)/95;g.setAttribute("color",new et(p,3)),g.setAttribute("uv",new et(v,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function n(c,l,u,f,d,h){let g=new Ct(u.map(([x,m])=>new ce(x,m)));t(c,l,new Jt(g,{depth:d,bevelEnabled:h>0,bevelSegments:3,bevelThickness:h,bevelSize:h}),0,0,f-d-h)}function s(c,l,u,f,d=8){let h=new Bn(u.map(g=>new H(...g)));t(c,l,new yi(h,(u.length-1)*5,f,d))}function r(c,l,u,f,d,h,g,x=h,m=40){let p=new it(h,x,g,m).rotateX(Math.PI/2);t(c,l,p,u,f,d-g/2)}function o(c,l,u,f,d,h,g){t(c,l,new It(h,g,8,h>25?56:28),u,f,d)}function a(c=!1){for(let[l,u]of e){let f=yt(u),d=new Te(f,l);if(i.add(d),c){let h=d.clone();h.scale.x=-1,i.add(h)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function vp(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new sn(t);return s.colorSpace=vt,s.anisotropy=4,s}function h_(){let i=vp(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*rs/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});i.wrapS=i.wrapT=St;let e=(t,n,s)=>new Ve({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new dt({vertexColors:!0,color:new Ie(1.6,1.6,1.6)}),lamp:new dt({vertexColors:!0})}}function yp(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let f=u*rs/8,d=f+(a?1:-1)*rs/16,h=r*(u%2?.74:1),g=[h*Math.cos(f),h*Math.sin(f),0],x=[r*.29*Math.cos(d),r*.29*Math.sin(d),.4];c.push(0,0,r*.26,...a?g:x,...a?x:g)}let l=new Xe;l.setAttribute("position",new Me(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),i.cast(e,a?bi:yn,l,t,n,s)}}function u_(i,{metal:e,shell:t,edge:n}){let s=lr(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new qs(r(x).map(([m,p])=>new ce(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,v]of[[a,-27,Du,7],[c,-15,xa,7]]){let M=o(x);s.plate(t,p,[...M,[-M[0][0],-1500],[M[0][0],-1500]],m,16,v)}let u=o(c).map(([x,m])=>[x*.944,m-12]);s.plate(t,ga,[...u,[980,-1300],[-980,-1300]],0,21,5);let f=o(l).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...f,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,v,M,y]of[[a,0,-22,10,no,t],[a,4,-14,2.7,bi,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,Mi,e],[c,3,-9,3.4,yn,e],[c,5,-7,1.25,bi,e],[l,4,6,4,ga,e],[l,0,9,1.1,Mi,e]])s.wire(y,M,r(x).map(([_,w])=>[_,w+m,p]),v);s.wire(e,yn,r(c).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let d=lr(i),h=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,Du,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,v,M]of[[24,-29,25,ga,t],[15,-14,13,Mi,e],[10,-8,8,xa,t],[1,-5,3,bi,e],[0,-2,1,10344186,n],[20,-4,2,yn,e],[39,-9,4,Mi,e]])d.wire(M,v,h.map(([y,_],w)=>[y+x*Math.min(1,w/3),_,m-(w===0?32:0)]),p);d.wire(e,Mi,g.map(([x,m])=>[x+18,m,-17]),12),d.wire(e,bi,g.map(([x,m])=>[x+16,m,-6]),3),d.wire(e,yn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,yn,702,-71,0,4,8,5,12),d.finish(!0)}function xp(i){let e=i==="attitude",t=i==="trim",n=vp(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;s.fillRect(-u/2,52*l,u,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,rs),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*rs/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=u?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),s.restore(),!e&&u&&s.fillText(String((c+25)%60/5*(i==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new dt({map:n,color:new Ie(1.65,1.65,1.65)})}function f_(i,{metal:e,shell:t,edge:n,lamp:s}){let r=lr(i),o=xp("trim");function a(p,v,M,y){r.disc(t,no,v,M,7,y+7,9,y+10),r.disc(e,Mi,v,M,12,y+4,6,y+7),r.rim(e,bi,v,M,12,y+3,2.3),r.rim(e,no,v,M,13,y,1.55);let _=new Te(new es(y,64),p==="trim"?o:xp(p));return _.position.set(v,M,12.5),i.add(_),_}let c=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,yn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let v of[76,217])for(let M of[v===76?-155:-172,-265])r.disc(e,Mi,p*v,M,5,4.3,5,5,12),r.disc(e,no,p*v,M,5.4,2,1,2,6)}r.finish();let f=new ct,d=lr(f);d.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,bi,0,0,4,4,3,5,16),d.finish();let h=f.clone();f.position.copy(l.position),h.position.copy(u.position),i.add(f,h);let g=lr(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Mi,x,12,18,5),g.plate(e,bi,x,14,5,3),g.plate(t,ga,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,yn,m,12,16,5),g.plate(t,Nl,m,14,4,2);for(let p=0;p<3;p++){let v=364+28*p;g.disc(e,no,v,-313,19,12,4,13,24),g.rim(e,yn,v,-313,19,9.5,1.8),g.cast(s,16777215,new Lt(8,16,10).scale(1,1,.49),v,-313,19)}for(let[p,v,M]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,no,p,v,M+2,20,3,21),g.disc(e,Mi,p,v,M+12,16,10,18);for(let y=0;y<20;y++){let _=rs*y/20;g.cast(e,yn,new Ke(1.6,1.6,9).rotateZ(_),p+16.6*Math.cos(_),v+16.6*Math.sin(_),M+7)}g.rim(e,bi,p,v,M+12,15.5,1.4),g.disc(e,yn,p,v,M+12.5,14.3,2),g.wire(e,Mi,[[p-5,v+12,M+13],[p-2,v+5,M+13]],1)}return g.finish(!0),{needle:f,second:h,horizon:c}}function d_(i,{glove:e,metal:t}){let n=new H(278,42,10),s=new H(.61,-.51,.67).normalize(),r=new H(-.46,.65,.86).projectOnPlane(s).normalize(),o=new H().crossVectors(s,r),a=new $e().makeBasis(o,s,r).setPosition(n),c=(m,p,v=0)=>new H(Math.sin(v)*p,m,Math.cos(v)*p).applyMatrix4(a);function l(m,p,v,M=0,y=rs){let _=v.map(([R,P])=>new ce(P,R)),w=new vi(_,Math.ceil(32*y/rs),M,y);i.cast(m,p,w.applyMatrix4(a))}let u=(m,p,v)=>i.wire(t,yn,m.map(([M,y])=>c(M,y,p).toArray()),v,6);l(e,ma,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,xa,d,-.44,.97);for(let m of[-.44,.53])u(d,m,1.25);l(e,xa,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,Du,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,yn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let h=c(103,50.5);yp(i,t,h.x,h.y,h.z,14,new Zt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,v=213+m*4,M=[12.8,13,12.2,10.5][m],y=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[v+5,p-1,-22],[v,p-4,-7],[v+4,p-8,7]];i.wire(e,Bl,y,M,12),i.cast(e,ma,new Lt(M,12,8).scale(1,.98,1.2),...y[5]),i.wire(e,ma,y.slice(1,5),M+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,Bl,x,16,14),i.wire(e,ma,x.slice(1,4),17.2,14),i.cast(e,ma,new Lt(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function p_(i,e){let{shell:t,glove:n,metal:s}=e,r=lr(i);r.plate(t,ga,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,Mi,0,0,7,59,41,56),r.disc(t,Nl,0,0,21,51,15,60),r.rim(s,yn,0,0,21,48.5,4.4),r.disc(n,Bl,0,0,22,44,6),r.rim(s,bi,0,0,22,43,1.3),yp(r,s,0,0,23,32),r.finish();let o=lr(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,Bl,a,2,20,9),o.plate(s,yn,a,8,5,5),o.plate(t,Nl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,yn,c,13,3,3),o.plate(n,7558212,c,15,3,1),o.wire(n,xa,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,bi,new Lt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Nl,new Lt(20,24,12).scale(1,.42,.76),234,98,-2),d_(o,e),o.finish(!0)}function _p(i){let e=new ct;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new ct;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=h_();u_(e,n);let s=f_(e,n);p_(t,n),i.add(e);function r(o,a,c){let l=ht.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*rs*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var wp={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Hl=i=>Object.freeze({...wp,...i}),va=Hl({}),hr=i=>Hl({mode:"training",...i}),Ol=i=>Hl({mode:"rehearsal",...i}),kl=i=>[i,i],Mp=2,m_=["contain","outcome","solved"];function g_(i,e,t){let{label:n,slot:s}=i,r=["Empty","A","B"].includes(i.receipt)?i.receipt:"Pending",o=c=>Hl({mode:"evidence",live:t,receipt:r,counter:s,...c}),a=e===1?"A":"";switch(n){case"A cancelled":return o(s!=="A"?{}:e===Mp?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(r==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(r==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===Mp?"":"A"});default:return va}}var bp={approved:kl(hr({receipt:"Pending"})),pair:kl(hr({receipt:"AB"})),extra:[hr({receipt:"AB",releasing:"C"}),hr({receipt:"AB",blocked:"C"})],queue:kl(hr({held:"A",counter:"A",receipt:"Pending"}))},Ep=hr({receipt:"A",counter:"A"}),x_=hr({receipt:"Empty",blocked:"A"});function v_(i,e){return i==="contain"?Ol({held:"A",counter:"A",receipt:"Pending"}):i==="solved"?Ol({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?Ol({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?Ol({blocked:"B",counter:"A",receipt:"A"}):va}function Sp(i,e,t){let n=kl(va),s=va,r=m_.includes(i);return r||i==="gate"||i==="trace"||i==="proof"?(n=[0,1].map(o=>t?.[o]?g_(t[o],e?.row??1,!r):va),r&&(s=v_(i,e?.policy))):Object.hasOwn(bp,i)?n=bp[i]:i==="comparison"&&e?.choice&&(n=[Ep,e.choice==="WITHDRAW"?x_:Ep]),{wings:n,spine:s}}var y_="ABC",Ge={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},Ss=17,__=.42;function M_(i,e=new Float32Array(Ss)){e.fill(0);let t=i.receipt&&i.receipt!=="Pending";e[Ge.gate]=i.blocked?0:i.held?__:1,e[Ge.latch]=i.held?1:0,e[Ge.counter]=i.counter==="A"?-1:i.counter==="B"?1:0,e[Ge.shown]=i.counter?1:0;for(let n=0;n<3;n++){let s=y_[n];e[Ge.lids+n]=t&&(n<2||i.mode==="evidence")?1:0,n<2&&(e[Ge.stamps+n]=t&&i.receipt.includes(s)?1:0);let r=n<2&&t&&i.receipt.includes(s);e[Ge.travel+n]=r?3:i.releasing===s?2:i.held===s||i.retired===s?1:0,e[Ge.clear+n]=i.retired===s?1:0}return e[Ge.glow]=i.live?1:0,e[Ge.dash]=i.mode==="training"||i.mode==="rehearsal"?1:0,e}var os=1.1,b_=i=>i*i*(3-2*i);function Tp(){let i=new Float32Array(Ss),e=new Float32Array(Ss),t=new Float32Array(Ss),n=new Float32Array(Ss),s=new Float32Array(Ss),r=null,o=null,a=os;function c(){let f=!1,d=!1;for(let g=0;g<3;g++){let x=i[Ge.travel+g],m=e[Ge.travel+g];Math.min(x,m)<1.5&&Math.max(x,m)>1.5&&(f=!0),Math.abs(x-m)>.01&&(d=!0)}let h=(g,x,m)=>{n[g]=x,s[g]=m};for(let g=0;g<Ss;g++)h(g,.1,.6);e[Ge.gate]>i[Ge.gate]?h(Ge.gate,0,.34):h(Ge.gate,f?.8:0,f?1:.46),e[Ge.latch]>i[Ge.latch]?h(Ge.latch,d?.62:.1,d?1:.5):h(Ge.latch,0,.3);for(let g=0;g<3;g++){let x=e[Ge.lids+g]>i[Ge.lids+g];h(Ge.lids+g,x?.04:.5,x?.46:.94);let m=Math.min(i[Ge.travel+g],e[Ge.travel+g])>=1.9;if(h(Ge.travel+g,m?0:.2,m?.42:.92),h(Ge.clear+g,.12,.84),g<2){let p=e[Ge.stamps+g]>i[Ge.stamps+g];h(Ge.stamps+g,p?.46:0,p?1:.46)}}}function l(f,d=!1){if(f===o&&!(d&&a<os))return!1;o=f;let h="";for(let x in wp)h+=f[x]+"|";if(h===r&&!(d&&a<os))return!1;let g=r===null;return h!==r&&(i.set(t),M_(f,e),r=h,a=0,c()),(g||d)&&(t.set(e),a=os),!0}function u(f){if(a>=os)return!1;a=Math.min(os,a+Math.max(0,f));let d=a/os;for(let h=0;h<Ss;h++){let g=a>=os?1:Math.min(1,Math.max(0,(d-n[h])/(s[h]-n[h])));t[h]=g===1?e[h]:i[h]+(e[h]-i[h])*b_(g)}return!0}return{aim:l,advance:u,values:t,settled:()=>a>=os}}var oo=Math.PI*2,{lerp:jt,smoothstep:Ei}=ht,Ea=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function ya(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}var Cp=(i,e)=>-.155-.042*i-.115*Math.sin(e*Math.PI)+.235*e*e;function si(i,e,t){let[n,s,r]=Ea[i],o=ya(s,e),a=ya(r,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[ya(n,e),jt(o,a,t),Cp(i,e)+c]}var so=Math.atan(.57),fr=Math.cos(so),As=Math.sin(so),ao=.66,On=.74,ro=i=>1.867+.57*i,Vu=ro(On)+.1,Ou=1.471,ku=.1353,Ap=.58,Rp=1.205,ki=(i,e,t,n=0)=>({color:new Ie(i),metal:e,rough:t,kind:n}),E_=0,w_=1,S_=2,T_=3,A_=4,je=ki(14194239,.97,.25),zt=ki(15908201,.97,.17),ii=ki(9064232,.94,.34),Oi=ki(5922150,.9,.36),Qt=ki(659483,.35,.62),an=ki(2830136,.84,.42),R_=ki(663911,.1,.24),Uu=ki(14732192,.02,.36,T_),C_=ki(15983810,0,.5),I_={...R_,kind:w_},Ip={...ii,kind:A_},Vl={...je,kind:S_};function _a(i,{color:e,metal:t,rough:n,kind:s}){let r=i.attributes.position.count,o=new Float32Array(r*3),a=new Float32Array(r*3);for(let c=0;c<r*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=n,a[c+2]=s;return i.setAttribute("color",new et(o,3)),i.setAttribute("finish",new et(a,3)),i.index||i.setIndex(Array.from({length:r},(c,l)=>l)),i}function Fu(i){let e=i.clone(),{position:t,normal:n,form:s}=e.attributes,r=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),n&&n.setX(o,-n.getX(o)),s&&s.setW(o,s.getW(o)+8);for(let o=0;o<r.count;o+=3){let a=r.getX(o);r.setX(o,r.getX(o+1)),r.setX(o+1,a)}return e}function P_(i){let{position:e}=i.attributes,{index:t}=i,n=new H,s=new H,r=new H,o=0;for(let a=0;a<t.count;a+=3)n.fromBufferAttribute(e,t.getX(a)),s.fromBufferAttribute(e,t.getX(a+1)).sub(n),r.fromBufferAttribute(e,t.getX(a+2)).sub(n),o+=s.cross(r).length()/2;return o}var Ma=i=>{let e=yt(i);for(let t of i)t.dispose();return e};function Vt(i,e,t,n=.003){let s=i/2-n,r=e/2-n,o=new Ct([[-s,-r],[s,-r],[s,r],[-s,r]].map(([a,c])=>new ce(a,c)));return new Jt(o,{depth:t-2*n,bevelEnabled:!0,bevelSegments:1,bevelThickness:n,bevelSize:n}).translate(0,0,n-t/2)}function wi(i,e,t,n=.004){let s=new Ct(i.map(([r,o])=>new ce(r,o)));return new Jt(s,{depth:t,bevelEnabled:n>0,bevelSegments:1,bevelThickness:n,bevelSize:n}).translate(0,0,e)}function L_(i,e,t,n){let{position:s,normal:r}=i.attributes,o=new H;for(let a=0;a<s.count;a++)Math.abs(r.getZ(a))<.9||(o.set((s.getX(a)-e)*n,(s.getY(a)-t)*n,Math.sign(r.getZ(a))).normalize(),r.setXYZ(a,o.x,o.y,o.z));return i}function Gl(i,e=!1,t=!0){let n=i[0].length,s=[],r=[],o=[],a=i.map(v=>v.reduce((M,y)=>M.map((_,w)=>_+y[w]/n),[0,0,0])),c=e?1:n,l=e?n:1,u=0,f=a.map((v,M)=>u+=M?Math.hypot(...v.map((y,_)=>y-a[M-1][_])):0);for(let v=0;v<c;v++){let M=s.length/3;i.forEach((y,_)=>{let w=0;for(let R=0;R<=l;R++){let P=y[(v+R)%n],T=y[(v+R+1)%n];if(s.push(...P),r.push(f[_],w),w+=Math.hypot(P[0]-T[0],P[1]-T[1],P[2]-T[2]),_&&R){let S=M+_*(l+1)+R,b=S-l-1;o.push(b-1,b,S-1,S-1,b,S)}}})}let d=new H,h=new H,g=new H,x=(v,M)=>v.fromArray(s,M*3);if(x(d,o[0]),x(h,o[1]),x(g,o[2]),h.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(h).add(g).divideScalar(3).sub(new H(...a[0])))<0&&o.reverse(),t)for(let[v,M]of[[0,1],[i.length-1,i.length-2]]){let y=s.length/3;for(let R of i[v])s.push(...R),r.push(R[0],R[1]);x(d,y),x(h,y+1),x(g,y+2);let _=new H(...a[v]).sub(new H(...a[M])),w=h.clone().sub(d).cross(g.clone().sub(d)).dot(_)<0;for(let R=1;R<n-1;R++)o.push(y,y+(w?R+1:R),y+(w?R:R+1))}let p=new Xe;return p.setAttribute("position",new Me(s,3)),p.setAttribute("uv",new Me(r,2)),p.setIndex(o),p.computeVertexNormals(),p}var Hu=(i,e)=>Array.from({length:i},(t,n)=>e(Math.cos(n*oo/i),Math.sin(n*oo/i))),zl=(i,e=96,t=0,n=oo)=>new vi(i.map(([s,r])=>new ce(s,r)),e,t,n).rotateX(Math.PI/2),ur=(i,e,t,n,s,r=8)=>Array.from({length:r+1},(o,a)=>{let c=(n+(s-n)*a/r)*Math.PI/180;return[i+t*Math.cos(c),e+t*Math.sin(c)]});function ba(i,e){let t=new gt(i,e),{uv:n}=t.attributes;for(let s=0;s<n.count;s++)n.setXY(s,(n.getX(s)-.5)*i,(n.getY(s)-.5)*e);return t}var D_={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function zu(i,e,t=.004){let n=e/6,s=e*.15;return Ma(D_[i].map(([r,o,a,c])=>{let l=Math.hypot(a-r,c-o)*n+s*.72;return new Ke(l,s,t).rotateZ(Math.atan2(c-o,a-r)).translate((r+a-4)*n/2,(o+c-6)*n/2,0)}))}var Pp=`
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
  }`,Lp=`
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
  }`,U_=`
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
  }`;function Nu(i,{exterior:e=!1,iris:t=!1}={}){let n=new Ve({vertexColors:!0});return(e||t)&&(n.side=on),e&&(n.defines.EXTERIOR=""),t&&(n.defines.IRIS=""),n.onBeforeCompile=s=>{s.uniforms.mood=i.mood,s.uniforms.aperture=i.aperture,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(ao).toFixed(6)}, sinToe = ${Math.sin(ao).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${On.toFixed(4)} * hand, ${Vu.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${Pp}
        ${Lp}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${U_}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},n}var Wl=6;function F_(i){return new Tt({uniforms:i,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${Wl}];
      uniform vec3 runner[${Wl}];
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
      }`})}function N_(i){return new Tt({uniforms:i,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:on,forceSinglePass:!0,vertexShader:`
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
      ${Pp}
      ${Lp}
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
      }`})}function B_(i){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,n=.012,s=(x,m,p)=>x.map((v,M)=>v+m[M]*p),r=x=>{let m=Math.hypot(...x)||1;return x.map(p=>p/m)},o=[0,1].map(x=>Array.from({length:97},(m,p)=>si(i,p/96,x)).flat());function a([x,m,p],v){let M=1/0;for(let y=3;y<v.length;y+=3){let _=x-v[y-3],w=m-v[y-2],R=p-v[y-1],P=v[y]-v[y-3],T=v[y+1]-v[y-2],S=v[y+2]-v[y-1],b=Math.min(1,Math.max(0,(_*P+w*T+R*S)/(P*P+T*T+S*S)));M=Math.min(M,(_-P*b)**2+(w-T*b)**2+(R-S*b)**2)}return Math.sqrt(M)}let c=[],l=[],u=[],f=[],d=0,h=null;for(let x=0;x<=t+1;x++){let m=Math.min(1,x/t),p=x>t,v=r(s(si(i,Math.min(1,m+.004),.5),si(i,Math.min(1,m+.004)-.008,.5),-1)),M=si(i,m,.34);h&&(d+=p?n:Math.hypot(...s(M,h,-1))),h=M;let y=Math.max(4e-4,Math.hypot(...s(si(i,m,0),si(i,m,1),-1)));e.forEach((_,w)=>{let R=_<0?0:_>1?1:_,P=si(i,m,R),T,S;if(R!==_){let E=s(P,si(i,m,_<0?.3:.7),-1),A=E[0]*v[0]+E[1]*v[1]+E[2]*v[2];P=s(P,r(s(E,v,-A)),n)}p&&(P=s(P,v,n)),T=a(P,o[0])*(_<0||p?-1:1),S=a(P,o[1])*(_>1||p?-1:1);let b=c.length/3;if(c.push(...P),l.push(m,R),u.push(T,S,d,i+y),x<=t&&w<e.length-1){let E=b+e.length;f.push(b,b+1,E,E,b+1,E+1)}})}let g=new Xe;return g.setAttribute("position",new Me(c,3)),g.setAttribute("uv",new Me(l,2)),g.setAttribute("form",new Me(u,4)),g.setIndex(f),g.computeVertexNormals(),g}function O_(i){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(u=>new Ie(u)),n=[],s=[],r=[],o=[],a=e.length,c=24;for(let u=0;u<=c;u++){let f=u/c;e.forEach((d,h)=>{let g=si(i,f,d),x=n.length/3;h>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(si(i,f,0)[1]-si(i,f,1)[1])),n.push(...g),s.push(f,d),r.push(...t[h].toArray()),u<c&&h<a-1&&o.push(x,x+1,x+a,x+a,x+1,x+a+1)})}let l=new Xe;return l.setAttribute("position",new Me(n,3)),l.setAttribute("uv",new Me(s,2)),l.setIndex(o),l.computeVertexNormals(),_a(l,ki(16777215,.39,.3)),l.setAttribute("color",new Me(r,3)),l}function k_(){let i=[];for(let e of[-1,1])Ea.forEach(([t,n],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*o/(r-1);i.push({x:e*ya(t,a),y:ya(n,a),z:Cp(s,a)-1.6,sign:e,feather:s,t:a})}});return i}var Ts=(i,e,t=0,n=0,s=0)=>i.rotateZ(so).translate(e+t*fr-n*As,ro(e)+t*As+n*fr,s);function Bu(i,e,t,n=!1,s=!1){let r=(o,a,c)=>i.map(([l,u])=>{let f=a?On+u/Math.tan(ao)+l*As+c:o;return[f-l*As,ro(f)+l*fr,u]});return Gl([r(e,n,.021),r(t,s,-.021)])}var io=(i,e,t,n=-i)=>[[n,t],[i,t],[i,e],[n,e]];function H_(i,e){let t=h=>h.rotateY(-ao).translate(On,Vu,0);for(let[h,g,x,m,p]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let v=(M,y)=>i(M,Bu(y,h,g,x,m));v(an,io(.043,.008,-.046)),v(ii,io(.021,-.046,-.064)),v(Qt,io(.03,.0105,.004));for(let M of[-.0385,.0385])v(je,Hu(8,(y,_)=>[M+.0078*y,.0115+.0078*_])),v(zt,io(M*.56+.0022,.0135,.008,M*.56-.0022));e(Bu(io(.0046,.015,.008),h,g,x,m),12906751,p),e(Bu(io(.0125,.013,.008),h,g,x,m),2066120,p)}for(let h=0;h<26;h++){let g=.16+h*.044;Math.abs(g-On)>.075&&i(h%4?ii:zt,Ts(new Ke(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-On)>.075&&i(h%4?ii:zt,Ts(new Ke(.0036,.0085,.004),g,0,-.0285,.012))}for(let h of[.175,.385,1.12,1.235]){i(je,Ts(Vt(.026,.112,.088,.004),h,0,0,-.022));for(let g of[-.047,.047])i(zt,Ts(new it(.0065,.0075,.008,10).rotateX(Math.PI/2),h,0,g,.025))}let n=(h,g,x=80)=>i(h,t(zl(g,x)));n(Oi,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),n(je,ur(.3855,.064,.019,-62,198,11)),n(Qt,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),n(zt,ur(.3605,.0625,.003,-20,200,4)),n(I_,[[.358,.061],[.318,.061]]),n(zt,ur(.3158,.0625,.0028,-20,200,4)),n(Qt,[[.3135,.061],[.313,.05],[.3105,.05]]),n(je,ur(.3042,.056,.009,10,232,7)),n(ii,[[.2995,.052],[.2995,.017]]),n(Qt,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),n(Oi,[[.2995,-.017],[.2995,-.078]],56),n(je,ur(.3065,-.082,.0095,130,340,5),56),n(an,[[.314,-.088],[.366,-.09]],56),n(je,ur(.374,-.09,.0125,178,388,5),56);for(let h=0;h<16;h++){let g=oo*(h+.5)/16,x=h%2===0;i(x?je:ii,t(Vt(.017,x?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),x&&i(zt,t(new it(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let s=176*Math.PI/180;i(an,t(zl([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-s/2,s)));for(let h of[-.036,.036])i(je,t(zl(ur(.445,h,.0058,-100,190,5),48,-s/2,s)));for(let h of[-1,1]){let g=(x,m,p,v)=>i(x,t(new it(m,m,p,28).rotateX(Math.PI/2).translate(h*.431,0,v)));g(Oi,.046,.15,-.004),g(je,.049,.012,.058),g(an,.036,.012,.072),g(zt,.025,.014,.078),g(Qt,.01,.016,.0785),g(je,.04,.012,-.082)}i(an,Vt(.15,.058,.29,.006).translate(On,1.914,-.055)),i(je,Vt(.158,.012,.296,.003).translate(On,1.944,-.055));let r=(h,g,x,m,p)=>i(h,Vt(g,x,m,.004).translate(On,1.9,p));r(je,.316,.082,.034,.098),r(an,.3,.066,.012,.112),r(Qt,.196,.034,.004,.1185);for(let h=-4;h<=4;h++)i(h%4?ii:zt,new Ke(.0026,h%4?.007:.012,.003).translate(On+h*.0195,1.9245,.119));let o=(h,g,x,m,p,v,M,y=.003)=>i(h,Ts(Vt(g,x,m,y),Ou,p,v,M));o(an,.436,.196,.094,0,0,-.034,.008),o(Qt,.404,.16,.006,0,0,.0165,.001);for(let h of[-.0855,.0855])o(je,.44,.021,.052,0,h,.042,.005),o(ii,.42,.008,.03,0,h*.86,.036);for(let h of[-.2095,.2095])o(je,.021,.18,.052,h,0,.042,.005);for(let h of[-ku/2,ku/2])o(ii,.0105,.15,.034,h,0,.036);for(let h of[-1,1])for(let g of[-1,1])o(zt,.056,.012,.084,h*.196,g*.0995,.034,.003),o(zt,.012,.052,.084,h*.2235,g*.0795,.034,.003);let a=zl([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);i(je,Ts(a.rotateY(Math.PI/2),1.268,0,0,.062)),i(Oi,wi([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),i(je,wi([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),i(Vl,wi([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(h,g,x,m,p)=>i(h,Vt(g,x,m,.003).rotateZ(-.34).translate(.236,2.137,p));l(je,.184,.072,.016,.016),l(Qt,.168,.056,.006,.0235),i(an,Ts(Vt(.044,.062,.07,.004),.5,0,.071,.012)),i(je,Ts(new it(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let u=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],f=new Bn(u.map(h=>new H(...h))),d=(h,g,x,m,p)=>i(h,Gl(f.getPoints(28).map((v,M)=>{let y=f.getTangent(M/28),_=Math.hypot(y.x,y.y),w=1-.35*M/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([R,P])=>[v.x-y.y/_*(g*R*w+m*w),v.y+y.x/_*(g*R*w+m*w),v.z+x*P+p])})));d(an,.04,.034,0,0),d(je,.0062,.0062,.036,.028),d(ii,.0052,.0052,-.037,.026),i(an,wi([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),i(je,wi([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),i(Vl,wi([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let h=0;h<Ea.length;h++){let g=(x,m,p,v,M,y)=>i(x,Gl(Array.from({length:4},(_,w)=>Hu(14,(R,P)=>{let T=.5-.5*R*y,S=Math.max(0,1-R*R),b=si(h,jt(m,p+v*S,w/3),T);return[b[0],b[1],b[2]+P*M*(1-.25*w/3)]})),!0));g(je,0,.034,.03,.018,1.16),g(ii,.03,.044,.034,.0145,1.11),g(zt,.04,.046,.036,.0175,1.17)}}function z_(i,e){i(Oi,wi([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),i(je,wi([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),i(an,wi([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),i(Ip,ba(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new Xe;c.setAttribute("position",new Me(a.flat(),3)),c.setAttribute("uv",new Me(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),i(o,c)},n=[0,1.206,.03],s=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=u=>o<0?u:u.reverse();t(je,c([n,s,a]));let l=(u,f,d,h)=>{let g=[0,1,2].map(x=>n[x]*u+s[x]*f+a[x]*d);return[g[0]+o*h*.75,g[1],g[2]+h*.65]};t(an,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(je,c([a,s,[0,1.845,.2],[o*.146,1.845,.06]])),t(Oi,c([n,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}i(zt,Gl([[...n,.0032],[...s,.0065]].map(([o,a,c,l])=>Hu(8,(u,f)=>[o+u*l,a,c+f*l])),!0));let r=(o,a,c,l,u,f,d=.004)=>i(o,Vt(a,c,l,d).translate(0,u,f));r(je,.252,.386,.11,2.031,.098,.008),r(an,.222,.358,.01,2.031,.1535),r(je,.206,.342,.006,2.031,.1575,.002),r(Qt,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])i(Vl,ba(.0615,.19).translate(o*.0625,1.968,.1625)),i(je,Vt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),i(je,Vt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),i(Vl,ba(.03,.118).translate(o*.0785,2.133,.1625)),i(je,Vt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new Ke(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new Ke(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),i(je,wi([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),i(zt,new Zs(.017).scale(1,1.35,1).translate(0,2.304,.034))}function V_(i,e){let t=(r,o,a,c)=>i(r,new it(o,o,a,72).translate(0,c,0)),n=(r,o,a,c)=>i(r,new It(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),s=(r,o,a,c)=>e(new It(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),r,5);t(Qt,1.6,.085,.0425),t(je,1.571,.025,.095),t(an,1.54,.188,.201),t(je,1.552,.035,.311),t(Oi,1.523,.045,.35),t(Qt,1.42,.045,.369),t(an,1.025,.016,.397);for(let[r,o,a,c]of[[1.539,.012,.26,Qt],[1.493,.011,.373,zt],[1.387,.008,.392,je],[.97,.009,.406,je],[.26,.012,.406,je],[1.538,.014,.28,ii],[1.52,.009,.365,zt]])n(c,r,o,a);for(let[r,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])s(r,o,a,c);for(let r=0;r<64;r++){let o=oo*r/64,a=Math.sin(o),c=Math.cos(o);i(r%4?Oi:je,new Ke(.018,.008,r%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(r%4)&&(i(Qt,new Ke(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new Ke(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(Oi,.21,.044,.426),e(new it(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new it(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function G_(){let i=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,n=[],s=[],r=[],o=[],a=[],c=[],l=new Ie,u=new Ie(7041152),f=new Ie(15775074);for(let h of[-1,1])for(let g=0;g<8;g++)for(let x=0;x<=t;x++)i.forEach((m,p)=>{let v=n.length/3,M=jt(.31,.336,x/t),y=(g+Math.min(m,1))*oo/8;if(n.push(h*(On+M*Math.cos(y)*Math.cos(ao)),Vu+M*Math.sin(y),M*Math.cos(y)*Math.sin(ao)),s.push(g,m,Math.pow(x/t,.8),p?0:.0042),l.copy(p<3?f:u).multiplyScalar(e[p]).toArray(r,v*3),o.push(.93,p<3?.2:.37,E_),a.push(x/t*.3,m*.11),x<t&&p<i.length-1){let _=v+i.length;c.push(v,_,v+1,_,_+1,v+1)}});let d=new Xe;return d.setAttribute("position",new Me(n,3)),d.setAttribute("normal",new Me(n.map((h,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Me(a,2)),d.setAttribute("color",new Me(r,3)),d.setAttribute("finish",new Me(o,3)),d.setAttribute("blade",new Me(s,4)),d.setIndex(c),d}function W_(i){let e={report:[[Uu,new Xs(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[je,new it(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[je,new Lt(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[an,Vt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[je,Vt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[zt,L_(wi([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[zt,new it(.015,.015,.034,18).rotateX(Math.PI/2)],[Qt,new it(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[zt,Vt(.046,.044,.02,.005)],[Qt,new Ke(.004,.03,.003).translate(0,0,.0095)]],lid:[[je,Vt(.1195,.146,.009,.003).translate(0,-.073,0)],[Ip,ba(.104,.128).translate(0,-.073,.0049)],[an,ba(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[zt,new it(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[Oi,Vt(.06,.03,.15,.003).translate(0,0,-.08)],[je,Vt(.152,.062,.014,.003)],[Qt,Vt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[je,Vt(.108,.015,.014,.004).translate(.05,0,0)],[zt,new it(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[je,new it(.0275,.0275,.007,24).rotateX(Math.PI/2)],[Uu,new es(.0235,24).translate(0,0,.0037)],[Qt,zu(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[zt,Vt(.102,.126,.01,.003)],[Uu,Vt(.09,.114,.006,.002).translate(0,0,.0045)],[Qt,zu(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,Ma(a.map(([c,l])=>_a(l,c)))]),n=o=>t.reduce((a,[,c])=>a+o(c),0),s=new Yo(64,n(o=>o.attributes.position.count),n(o=>o.index.count),i);s.perObjectFrustumCulled=!1,s.sortObjects=!1;let r={};for(let[o,a]of t)r[o]=s.addGeometry(a),a.dispose();return s.boundingSphere=new Dn(new H(0,2.2,0),2.2),s.geometry.addEventListener("dispose",function o(){s.geometry.removeEventListener("dispose",o),s.dispose()}),{batch:s,make:o=>s.addInstance(r[o])}}function Xl(i,{exterior:e=!1}={}){let t=new ct;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=Array.from({length:Wl},()=>new ce(1,0)),s=Array.from({length:Wl},()=>new H),r={mood:{value:new H(.5,0,0)},aperture:{value:new ce(.306,.306)},breath:{value:new ce},level:{value:n},runner:{value:s}},o=[],a=[],c=O=>(G,X)=>O.push(_a(X,G)),l=O=>(G,X,Y)=>{let J=G.index?G:_a(G,Qt),q=J.attributes.position.count,W=new Ie(X),he=new Float32Array(q*3);for(let ue=0;ue<he.length;ue+=3)W.toArray(he,ue);J.setAttribute("color",new et(he,3)),J.setAttribute("channel",new Me(new Float32Array(q).fill(Y),1)),J.deleteAttribute("finish"),J.deleteAttribute("normal"),O.push(J)},u=[],f=[];if(H_(c(u),l(f)),e)for(let O=0;O<Ea.length;O++)u.push(O_(O));for(let O of u)o.push(Fu(O),O);for(let O of f){let G=Fu(O);G.attributes.channel.array.fill(O.attributes.channel.getX(0)+2),a.push(G,O)}z_(c(o),l(a)),e||V_(c(o),l(a));for(let O of[-On,On])for(let[G,X]of[["A",-1],["B",1]])o.push(_a(zu(G,.034).translate(O+X*.126,1.9,.119),C_));let d=o.filter(O=>P_(O)>.035),h=o.filter(O=>!d.includes(O)),g=d.reduce((O,G)=>O+G.index.count,0),x=new Te(Ma([...d,...h]),Nu(r,{exterior:e})),m=O=>x.geometry.setDrawRange(0,O);if(x.onBeforeShadow=()=>m(g),x.onAfterShadow=()=>m(1/0),x.onBeforeRender=(O,G,X)=>m(X.parent||e?1/0:g),x.onAfterRender=()=>m(1/0),t.add(x),t.add(new Te(Ma(a),F_(r))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let O=Ea.length-1;O>=0;O--){let G=B_(O);p.push(Fu(G),G)}let v=new Te(Ma(p),N_(r)),M=new Te(G_(),Nu(r,{iris:!0}));t.add(M,v);let{batch:y,make:_}=W_(Nu(r));t.add(y);let w=[-1,1,0].map(O=>({sign:O,motion:Tp(),reports:[...O?"ABC":"AB"].map(G=>[_("report"),_("tag"+G)]),latch:_("latch"),stamps:["A","B"].map(G=>_("stamp"+G)),lids:O?[0,1,2].map(()=>_("lid")):[_("lid")],bead:O?_("bead"):null,bar:O?null:_("bar"),tray:O?null:_("tray")})),R=new $e,P=new H,T=new H,S=new Zt,b=new gn;function E(O,G,X,Y,J=0,q=0,W=1){y.setVisibleAt(O,W>.002),!(W<=.002)&&(S.setFromEuler(b.set(q,0,J,"ZYX")),y.setMatrixAt(O,R.compose(P.set(G,X,Y),S,T.setScalar(W))))}function A({sign:O,reports:G,latch:X,stamps:Y,lids:J,bead:q},W){let he=O*so,ue=O<0?0:1,me=(Q,te,pe,oe,le,Ue=0,Le=0,k=1)=>E(Q,O*(te+pe*fr-oe*As),ro(te)+pe*As+oe*fr,le,he+O*Ue,Le,k);r.aperture.value.setComponent(ue,jt(0,.306,W[Ge.gate]));let be=1.62*(1-W[Ge.latch]),Je=O<0?Math.PI:0;b.set(0,Je,0),y.setMatrixAt(X,R.compose(P.set(O*(.5-.095*As),ro(.5)+.095*fr,.075),S.setFromEuler(b.set(0,Je,so+be,"YXZ")),T.setScalar(1))),E(q,O*On+W[Ge.counter]*.076,1.9,jt(.106,.124,W[Ge.shown]));for(let Q=0;Q<3;Q++){let te=O*(Q-1)*ku,pe=W[Ge.lids+Q];if(me(J[Q],Ou,te,.0725,.066,0,-2.55*pe),Q>1)continue;let oe=W[Ge.stamps+Q],le=1-oe;me(Y[Q],Ou,te,.17*le,.03+.13*le,0,-.7*le,Ei(oe,0,.35))}let V=s[ue?0:2];V.y=0;for(let Q=0;Q<3;Q++){let te=W[Ge.travel+Q],pe=W[Ge.clear+Q],oe=te<1?jt(.13,Ap,te):te<2?jt(Ap,Rp,te-1):jt(Rp,1.35,te-2),le=Ei(te,.02,.22)*(1-Ei(te,2.5,2.95)),Ue=Ei(pe,0,.45),Le=Ei(pe,.3,1),k=O*jt(oe-.05*As*Ue,.236,Le),F=jt(ro(oe)+.06*Ue,2.137,Le),$=.075+.075*Ue*(1-Le)+.012*Le;E(G[Q][0],k,F,$,O*jt(so,-.34,Le),0,le),E(G[Q][1],k,F,$+.0355,0,0,le),le>.1&&!pe&&(V.x=oe/fr,V.y=le)}let ae=jt(.1,1,W[Ge.glow]),se=ue?0:2;n[se].set(ae,W[Ge.dash]),n[se+1].set(ae*jt(.03,1,Ei(W[Ge.gate],.05,.9)),W[Ge.dash]),s[se+1].copy(V)}function U({reports:O,latch:G,stamps:X,lids:Y,bar:J,tray:q},W,he){E(q,.163,1.768,.1,.57,0,he),E(Y[0],0,2.133+.0635,.186,0,-2.6*Math.max(W[Ge.lids],W[Ge.lids+1]),.86);let me=.74*(1-W[Ge.latch]);E(G,-.078,1.846,.198,Math.PI/2+me,0,.82*he),E(J,.054,2.026,.176,jt(Math.PI,Math.PI/2,W[Ge.gate]),0,he);for(let be=0;be<2;be++){let Je=W[Ge.stamps+be],V=1-Je;E(X[be],0,2.133+.15*V,.17+.11*V,0,-.7*V,.86*Ei(Je,0,.35));let ae=W[Ge.travel+be],se=W[Ge.clear+be],Q=ae<1?jt(1.85,1.922,ae):ae<2?jt(1.922,2.045,ae-1):jt(2.045,2.13,ae-2),te=.82*Ei(ae,.1,.8)*(1-Ei(ae,2.4,2.9)),pe=Ei(se,0,.45),oe=Ei(se,.3,1),le=.163*oe,Ue=.205+.06*pe*(1-oe)-.058*oe;E(O[be][0],le,jt(Q,1.768,oe),Ue,Math.PI/2-1*oe,0,te),E(O[be][1],le,jt(Q,1.768,oe),Ue+.0355*.82,0,0,te)}n[4].set(he*W[Ge.glow]*.95+.05,W[Ge.dash])}let L,D,C;function I(O,G,X,Y,J=!1){let q=L===void 0?0:Math.max(0,O-L);if(L=O,G!==D||X!==C){D=G,C=X;let{wings:W,spine:he}=Sp(G.scene,G,X);w[0].host=W[0],w[1].host=W[1],w[2].host=he}for(let W of w){let he=W.motion.aim(W.host,J),ue=W.motion.advance(q);!he&&!ue||(W.sign?A(W,W.motion.values):U(W,W.motion.values,W.host.mode==="idle"?0:1))}Y&&r.mood.value.set(Y.dawn,Y.alert,Y.homing),r.breath.value.set(J?0:O,J?0:.0035)}I(0,{scene:"deck"});let B={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},z=()=>w.every(O=>O.motion.settled());return{update:I,perches:k_(),settled:z,lens:B}}var co=[-1,1],Rs=(i,e=.54,t=.33)=>new Ve({color:i,metalness:e,roughness:t}),Gu=(i,e)=>new dt({color:new Ie(i).multiplyScalar(e)});function X_(i){let e=new Map;function t(o,a,c=0,l=0,u=0,f=0){f&&a.rotateZ(f),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let c=new Xe,l=a.reduce((p,v)=>p+v.attributes.position.count,0),u=a.reduce((p,v)=>p+(v.index?.count??v.attributes.position.count),0),f=l>65535?new Uint32Array(u):new Uint16Array(u),d=new Float32Array(l*3),h=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*x),h.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let v=p.index?.count??p.attributes.position.count;for(let M=0;M<v;M++)f[m++]=x+(p.index?p.index.array[M]:M);x+=p.attributes.position.count,p.dispose()}c.setIndex(new et(f,1)),c.setAttribute("position",new et(d,3)),c.setAttribute("normal",new et(h,3)),c.setAttribute("uv",new et(g,2)),i.add(new Te(c,o))}e.clear()}function s(o,a,c,l,...u){t(o,new Ke(a,c,l),...u)}function r(o,a,c,l,u){t(o,new Jt(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:n}}function q_(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*n()+a,e[l+1]=182+a+37*n()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Bt(e,128,128);s.magFilter=Mt,s.minFilter=Dt,s.wrapS=s.wrapT=St,s.generateMipmaps=!0,s.needsUpdate=!0;let r=Rs(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function ql(i,e){let t=new Ct;function n([s,r,o,a,c,l],u){let f=u?1:-1;u?t.lineTo(f*s,-3.06):t.moveTo(f*s,-3.06),t.lineTo(f*r,-.28),t.quadraticCurveTo(f*o,.59,f*a,1.05),t.lineTo(f*c,l-.16),t.quadraticCurveTo(f*(c-.28),l,f*(c-.65),l),t.lineTo(-f*(c-.65),l),t.quadraticCurveTo(-f*(c-.28),l,-f*c,l-.16),t.lineTo(-f*a,1.05),t.quadraticCurveTo(-f*o,.59,-f*r,-.28),t.lineTo(-f*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function Y_(i){let e=new Ct,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new ce(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(i)),e.closePath();let n=new xi(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function Dp(i){let e=new ct;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=X_(e),o=Rs(330774,.28,.64),a=Rs(1516340),c=Rs(2372426,.49,.39),l=q_(),u=Rs(730712,.42,.25),f=Rs(14722140,.68,.25),d=Rs(9589549,.61),h=Rs(15128506,.28),g=Gu(16756048,4.7),x=Gu(16750142,1.55),m=Gu(7333631,1.65),p=b=>new Ct(b.map(([E,A])=>new ce(E,A))),v=b=>[8+b,8+b,8+b,7.28+b,2.4+b*.32,4+b],M=b=>[10.94+b,10.16+b,9.93+b,9.45+b,6.6+b,5.11+b],y=(b,E,A,U,L,D,C)=>s(b,ql(E(A),E(U)),L,D,C),_=new ct;_.name="Simurgh \u2022 exterior twin receivers",_.scale.set(15.8,12.9,15.8),_.position.set(0,-19.35,3.28),e.add(_),Xl(_,{exterior:!0}),s(a,ql(v(.75),M(.2)),-.85,21.3,.07),s(l,ql(v(.21),M(.04)),.05,.98,.055),s(a,ql(v(.37),M(-.28)),.13,.12,.034),y(d,M,-.17,-.052,.147,.095,.017),y(f,v,.2,.32,.157,.2,.019),y(o,v,.01,.18,.11,1.05,.01),y(x,v,.055,.094,.133,.055,.007);for(let b=0;b<5;b++){let E=-1.46-3.34*b;y(c,v,.03,.85,E,.48,.044),y(d,v,.01,.27,E+.056,.5,.018),y(g,v,.068,.151,E+.082,.19,.01),y(f,v,.6,.66,E+.049,.08,.009);for(let A of co)n(a,.98,.52,.89,A*8.31,-2.74,E-.28),n(l,.67,.18,.91,A*8.23,-2.42,E-.28),n(g,.28,.064,.08,A*8.23,-2.7,E+.19)}for(let b of[.21,-4.62,-11.3]){n(u,4.13,.85,.21,0,4.49,b);for(let E of[4.076,4.897])n(f,4.2,.053,.09,0,E,b+.12);for(let E=-2;E<=2;E++){let A=E===0?.67:.46,U=new Jt(Y_(A),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(f,U,E*.799,4.49,b+.13),n(E?l:x,.185,.185,.056,E*.799,4.49,b+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(c,24.7,.51,27.8,0,-3.34,-11.7),n(f,24.76,.074,.12,0,-3.32,2.24),n(c,22.8,1.38,15.25,0,5.64,-14.7);for(let b of co){let E=(U,L,D,C,I)=>s(U,p(L.map(([B,z])=>[b*B,z])),D,C,I),A=(U,L,D,C,I,B,z,O=0)=>n(U,L,D,C,I*b,B,z,O*b);E(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),E(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),E(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),E(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),E(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),A(c,9.7,.53,23.1,14.05,-3.18,-10.67),A(f,9.85,.072,.11,14.05,-3.04,.95),A(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),A(l,7.9,.43,.49,12.81,2.33,-.79),A(o,6.7,.61,.23,13.25,1.31,-.86),A(f,6.73,.042,.09,13.25,1.04,-.72);for(let U=0;U<18;U++){let L=10.35+.34*U;A(U%4===0?x:g,.262,.173,.09,L,1.31,-.73),U%3===0&&A(l,.113,3.82,.22,L,-1.07,-.83),U%5!==0&&A(U%3?x:g,.166,.2,.08,L+.17,-2.45,-.76)}for(let U=0;U<40;U++){let L=18.4+.46*U,D=.41-.093*(L-18.4);U%9!==0&&A(U%5?x:g,.35,.108,.09,L,D,-3.62,-.093)}for(let U=0;U<8;U++){A(l,.37,2.36-.155*U,.54,19.25+U*2.11,-2.02,-4,-.21),A(a,.24,3.15,.36,7.43+U*.84,4.04,-3.04,.22);for(let L=0;L<2;L++)A((U+L)%3?g:x,.246,.168,.13,7.73+U*.84-L*.16,3.15+L*.78,-2.96)}E(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),A(d,2.45,.08,.31,10.11,-2.33,.57);for(let U of[9.62,10.15,10.68])A(g,.197,.126,.048,U,-2.66,.68);for(let U=0;U<5;U++){let L=9.99-.226*U,D=-1.95+.617*U;t(f,new it(.078,.084,.09,8).rotateX(Math.PI/2),b*L,D,.191),A(o,.088,.019,.027,L,D,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let b=-15;b<=15;b++){let E=.53*b;n(a,.45,7.1,.091,E,.52,-15.91),b%4===0&&n(d,.043,7.1,.057,E,.52,-15.83)}for(let[b,E,A,U]of[[o,3.21,.14,-2.93],[f,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(b,new it(E,E,A,64),0,U,-12.4);for(let b of co){n(l,.255,.81,.6,b*.92,-2.11,-12.39,b*.21);for(let E=0;E<2;E++){let A=-1.025-E*.32,U=b*(2.83-E*.17),L=new Ct;L.moveTo(0,-1.98),L.bezierCurveTo(.24*b,A+.26,1.87*b,A-.98,U,A),L.bezierCurveTo(2.07*b,A-.99,.45*b,-1.47,0,-1.98),L.closePath(),s(f,L,-11.96-E*.26,.94,.051),s(h,L,-11.9-E*.26,.075,.015)}n(m,.69,.046,.12,b*.97,-1.805,-11.96)}t(u,new Lt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(f,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let b=0;b<27;b++){let E=-15+b*2;for(let A=0;A<8;A++)n(l,1.983,.085,1.981,A*2-7,-3.0425,E);for(let A of co){let U=A*7.69;n(a,.61,.181,1.983,U,-2.936,E),n(f,.09,.033,1.974,A*7.45,-2.842,E),n(x,.113,.071,.344,U,-2.829,E),E<0&&(n(c,.85,.47,1.99,U,-2.71,E),n(g,.132,.084,.436,A*7.259,-2.68,E))}}for(let b of co){for(let E of[4.08,4.79,6.86])n(d,.046,.02,38,b*E,-2.992,19);n(o,.62,.022,38,b*4.435,-2.991,19),n(f,.129,.045,9.45,b*.56,-2.993,-4.725),n(x,.052,.021,9.45,b*.56,-2.963,-4.725);for(let E=0;E<6;E++)n(c,.57,.26,6.31,b*6.64,-3.58,3.16+6.33*E),n(l,15.9,.17,.21,0,-3.46,2.95+6.32*E+b*.54)}let w=24,R=new Qi(new Ke(.424,.074,.781),g,w*2);R.name="Paired approach lights";let P=new $e;for(let b=0;b<w;b++){let E=(b+.5)*38/w;for(let A of co){let U=A*4.435;n(d,.546,.052,.912,U,-2.963,E),R.setMatrixAt(b*2+(A>0?1:0),P.makeTranslation(U,-2.929,E))}}r(),e.add(R);let T=new Ie;function S(b){for(let E=0;E<w;E++){let A=(E/w+b*.56)%1,U=.76+1.65*Math.exp(-260*(A-.5)**2);T.setScalar(U),R.setColorAt(E*2,T),R.setColorAt(E*2+1,T)}R.instanceColor.needsUpdate=!0}return S(0),R.instanceColor.setUsage(lu),{update:S}}var Yl=class extends ji{constructor(){super();let e=new Ke;e.deleteAttribute("uv");let t=new Ve({side:rn}),n=new Ve,s=new Ui(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Te(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Qi(e,n,6),a=new nn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Te(e,lo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Te(e,lo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Te(e,lo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Te(e,lo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Te(e,lo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new Te(e,lo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function lo(i){return new ia({color:0,emissive:16777215,emissiveIntensity:i})}var ho=class i extends Te{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Wt;let n=this,s=t.color!==void 0?new Ie(t.color):new Ie(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ti,f=new H,d=new H,h=new H,g=new $e,x=new H(0,0,-1),m=new ft,p=new H,v=new H,M=new ft,y=new $e,_=this.camera,w=new Nn(r,o,{samples:l,type:Ni}),R=new Tt({name:c.name!==void 0?c.name:"unspecified",uniforms:Cl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(P,T,S){if(d.setFromMatrixPosition(n.matrixWorld),h.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,h),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(h),v.subVectors(d,x),v.reflect(f).negate(),v.add(d),_.position.copy(p),_.up.set(0,1,0),_.up.applyMatrix4(g),_.up.reflect(f),_.lookAt(v),_.far=S.far,_.updateMatrixWorld(),_.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(_.projectionMatrix),y.multiply(_.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(_.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let E=_.projectionMatrix;M.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(M)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let A=P.getRenderTarget(),U=P.xr.enabled,L=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(w),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(T,_),P.xr.enabled=U,P.shadowMap.autoUpdate=L,P.setRenderTarget(A);let D=S.viewport;D!==void 0&&P.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};ho.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Z_(i){let e=new ho(new gt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...ho.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=oa,e.renderOrder=-10,i.add(e),e}var Up=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Fp(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=Z_(e),n=(m=!1)=>new Nn(1,1,{type:Ni,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new Qs(-1,1,1,-1,0,1),c=new ce,l=new Tt({vertexShader:Up,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new ce},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new Tt({vertexShader:Up,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new Te(new gt(2,2),l);f.frustumCulled=!1;function d(){i.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function h(m,p,v,M,y){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(v/p.width,M/p.height),l.uniforms.extract.value=y,i.setRenderTarget(p),i.render(f,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),f.material=l,h(s,r,.35,.35,!0),h(r,o,1.1,0,!1),h(o,r,0,1.1,!1),f.material=u,i.setRenderTarget(null),i.render(f,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,f.geometry,l,u])m.dispose()}return d(),{draw:g,resize:d,dispose:x}}var as=Math.PI*2,Np=(i,e,t)=>new H(i,e,t),uo=(i,e,t)=>new Ve({color:i,metalness:e,roughness:t});function J_(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,c=1/0;for(let u=Math.floor(o)-1;u<=Math.floor(o)+1;u++)for(let f=Math.floor(r)-1;f<=Math.floor(r)+1;f++){let d=(f&7)+8*(u&7),h=(f+t(d)-r)**2+(u+t(d+87)-o)**2;h<a?(c=a,a=h):h<c&&(c=h)}let l=255-Math.round(44*Math.max(0,1-18*(c-a)));e.fill(l,4*s,4*s+3),e[4*s+3]=255}let n=new Bt(e,128,128);return n.wrapS=n.wrapT=St,n.magFilter=Mt,n.minFilter=Dt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Zl(i,e,t,n=!1){let s=[],r=[],o=[];for(let c=0;c<=e;c++)for(let l=0;l<=i;l++){let u=t(l/i,c/e);if(s.push(u.x,u.y,u.z),r.push((u.z-.47*u.x)/162,(u.y+.34*u.x)/162),!l||!c)continue;let f=s.length/3-1,d=f-i-2,h=n?f-1:d+1,g=n?d+1:f-1;o.push(d,h,f,d,f,g)}let a=new Xe;return a.setAttribute("position",new Me(s,3)),a.setAttribute("uv",new Me(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Bp(i){let e=new ct;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=uo(15114582,.69,.235),n=uo(10048291,.63,.32),s=uo(731221,.38,.2),r=uo(331033,.36,.25),o=uo(15916995,.14,.265);o.map=J_();let a=uo(276040,.46,.12);a.emissive.setHex(10553);let c=new dt({color:16753713});c.color.multiplyScalar(3);let l=new dt({color:708077}),u=new Map;function f(_,w){u.has(_)||u.set(_,[]),u.get(_).push(w)}function d(_,w,R=!1){let P=new vi(w.map(([T,S])=>new ce(T,S)),48);R&&P.rotateX(Math.PI/2).translate(0,156,0),f(_,P)}function h(_,w,R){let P=Array.from({length:R+1},(T,S)=>_(S/R));f(t,new yi(new Bn(P),R,w,5))}d(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),d(n,[[151,5],[151,10],[147,26],[141,31],[129,31]]),d(t,[[152,6],[153,8],[151,11],[148,11]]),d(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),d(t,[[117,33],[115,36],[111,36],[109,33]]),d(n,[[85,33],[81,45],[73,49],[68,58],[0,58]]),d(t,[[72,49],[72,54],[65,60],[48,60]]);for(let _=0;_<4;_++){let w=new It(94,4,6,12,1.27);f(c,w.rotateZ(.15+_*as/4).rotateX(Math.PI/2).translate(0,36,0))}function g(_,w,R=0){let P=Math.sin(w),T=Math.cos(w);return Np((146+R)*T*Math.sin(_),154+(105+R)*P,(119+R)*T*Math.cos(_)+13*P)}let x=_=>-.059-.2*(1-Math.cos(_));for(let _ of[!1,!0])f(_?s:o,Zl(56,14,(w,R)=>{let P=as*w,T=_?x(P):-Math.PI/2,S=_?Math.PI/2:x(P);return g(P,T+(S-T)*R)}));h(_=>g(as*_,x(as*_)),2.1,56);for(let _ of[-1,1]){let w=function(P,T){let S=.5-.5*Math.cos(Math.PI*P),b=Math.sin(Math.PI*P)*(.4-.14*S);return g(_*(.49+2.36*S),.365-.32*S+(2*T-1)*b,2.4)};f(o,Zl(24,8,w,_<0));for(let P of[0,1])h(T=>w(T,P),2,24);for(let P of[0,1]){let T=function(S,b){let E=Math.sin(Math.PI*S)**.72*(1.35-.83*S),A=132+47*S+(17*Math.cos(as*b)+9)*E-7*P,U=150-76*S**1.6+24*Math.sin(as*b)*E-25*P;return Np(_*A,U,43-(205-12*P)*S)};f(o,Zl(20,12,T,_<0));for(let S of[.25,.75])h(b=>T(b,S),1.9,20)}let R=(P,T)=>g(_*(.92+.205*Math.cos(as*P)*T),-.72+.102*Math.sin(as*P)*T,2.4);f(r,Zl(20,3,R,_>0)),h(P=>R(P,1),1.6,20);for(let P=-1;P<=1;P++)h(T=>g(_*(.92+.084*P+.06*(T-.5)),-.815+.19*T,3),1.3,4)}d(n,[[70,73],[70,115],[68,121],[50,121]],!0),d(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),d(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),d(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),d(r,[[40,131],[39,133],[36,134],[35,132]],!0),d(l,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let _=0;_<8;_++){let w=new Ke(2,6,2).translate(0,53,128);f(t,w.rotateZ(_*as/8).translate(0,156,0))}for(let[_,w]of u){let R=new Te(yt(w),_);R.castShadow=R.receiveShadow=_.isMeshStandardMaterial===!0,e.add(R);for(let P of w)P.dispose()}u.clear();let m=new ct;m.position.set(0,156,134);let p=new Te(new Lt(17,24,12),l);p.scale.z=.32;let v=new dt({color:8583935});v.color.multiplyScalar(3.5);let M=new Te(new Lt(9,20,10),v);M.position.z=4,M.scale.z=.45,m.add(p,M),e.add(m),i.add(e);function y(_){m.position.x=4*Math.sin(_*.71)*Math.sin(_*.36),m.position.y=156+2.4*Math.sin(_*.91),m.scale.setScalar(.965+.035*Math.cos(_*1.64))}return{update:y}}function $_(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*n(),f=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(r*256+c);e[d]=128+u,e[d+1]=190+u+23*f,e[d+3]=255}}let s=new Bt(e,256,256);return s.wrapS=s.wrapT=St,s.magFilter=Mt,s.minFilter=Dt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Op(i){let e=new ct;e.name="Perch \u2022 observation gallery";let t=new Map,n=$_();function s(b,E,A,U=0){let L=new Ve({color:b,metalness:E,roughness:A,vertexColors:!0,emissive:U?b:0,emissiveIntensity:U});return E>.35&&(L.roughnessMap=L.bumpMap=n,L.bumpScale=.018),t.set(L,[]),L}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),c=s(664132,.39,.4),l=s(14852683,.65,.31,.052),u=s(9786154,.62,.43),f=s(16753206,.57,.32,.78),d=s(16747821,.25,.31,1.95),h=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),x=new H(0,1,0),m=new $e;function p(b,E,A,U,L,D,C){let I=E.index?E.toNonIndexed():E;I!==E&&E.dispose();let B=I.attributes.position,z=new Float32Array(B.count*3);for(let O=0;O<B.count;O++){let G=C?C(B.getX(O),B.getY(O),B.getZ(O)):1;z.fill(G,3*O,3*O+3)}I.setAttribute("color",new et(z,3)),D&&I.applyQuaternion(D),I.translate(A,U,L).applyMatrix4(m),t.get(b).push(I)}function v(b,E,A,U,L,D,C,I=!1){let B=(O,G)=>.42+.58*(1-(2*O/L)**4)*(1-(2*G/D)**4),z=new Ke(L,D,C,I?4:1,I?4:1);if(b.roughnessMap){let{uv:O,normal:G}=z.attributes;for(let X=0;X<O.count;X++){let Y=G.getX(X)?C:L,J=G.getY(X)?C:D;O.setXY(X,E+O.getX(X)*Y,A+U+O.getY(X)*J)}}p(b,z,E,A,U,null,I?B:null)}function M(b,E,A,U,L=10){let D=new H(...E),C=new H(...A).sub(D),I=D.addScaledVector(C,.5),B=C.length(),z=new it(U,U,B,L),O=z.attributes.uv;for(let G=0;G<O.count;G++)O.setXY(G,O.getY(G)*B,O.getX(G)*Math.max(1,Math.round(U*Math.PI*2)));p(b,z,I.x,I.y,I.z,new Zt().setFromUnitVectors(x,C.normalize()))}function y(b,E,A,U=.025){M(r,[b,E,A-.005],[b,E,A+.008],U*1.42,8),M(l,[b,E,A+.006],[b,E,A+.017],U,6)}function _(b,E,A,U,L,D=!1){let C=[[-E,0,-1,0]],I=20;for(let O of[-1,1])for(let G=0;G<=I;G++){let X=(1-O)*Math.PI/4+(1-G/I)*Math.PI/2;C.push([O*E,A,Math.cos(X),Math.sin(X)])}C.push([E,0,1,0]);let B=L/2,z=[[o,.004,B*.3],[u,-.01,B*.38],[f,-.013,B*.5],[l,-.007,B*.6],[r,-.007,B*.81],[u,-.021,B*.88],[l,-.024,B-.003],[f,-.019,B+.009],[l,-.009,B+.016],[u,.009,B+.015],[r,.019,B+.002],[D?d:f,.044,B+.002],[l,.055,B+.018],[a,.069,B+.026],[c,.178,B+.026],[a,.19,B+.019],[l,.201,B+.032],[f,.218,B+.032],[u,.231,B+.019],[o,.26,B-.005],[o,.26,0]];for(let O of[-1,1]){let G=.004,X=0;for(let[Y,J,q]of z){let W=[],he=[],ue=[],me=[],be=J-G,Je=q-X,V=Math.hypot(be,Je),ae=0;for(let[Q,te,pe,oe]of C){let le=W.length/3,Ue=Q+(U+G)*pe,Le=te+(U+G)*oe;le&&(ae+=Math.hypot(Ue-W[le*3-6],Le-W[le*3-5]),O>0?me.push(le-2,le,le+1,le-2,le+1,le-1):me.push(le-2,le+1,le,le-2,le-1,le+1)),W.push(Ue,Le,O*X,Ue+be*pe,Le+be*oe,O*q);let k=[-pe*Je/V,-oe*Je/V,O*be/V];he.push(...k,...k),ue.push(ae,0,ae,V)}let se=new Xe;se.setIndex(me),se.setAttribute("position",new Me(W,3)),se.setAttribute("normal",new Me(he,3)),se.setAttribute("uv",new Me(ue,2)),p(Y,se,0,0,b),G=J,X=q}}}function w(b,E,A,U){let L=new Ct,D=U+.25;L.moveTo(U,0),L.lineTo(D,0),L.lineTo(D,D),L.lineTo(0,D),L.absarc(0,0,U,Math.PI/2,0,!0);for(let C of[-1,1]){let I=new Jt(L,{depth:.16,bevelEnabled:!1});p(o,I,C*b,E,A-C*.08,new Zt().setFromAxisAngle(x,C===1?0:Math.PI))}}w(6.82,5.02,-7.98,.99),_(-7.84,6.82,5.02,.98,.46,!0),v(r,0,6.275,-7.98,16.1,.095,.16),v(o,0,.142,-7.84,16,.284,.54),v(a,0,.289,-7.84,15.68,.052,.59),v(l,0,.303,-7.533,15.6,.022,.032);for(let b=-6;b<=6;b++){let E=b*1.18;v(r,E,.137,-7.56,1.156,.195,.05),v(a,E,.138,-7.525,1.105,.158,.038,!0),v(u,E,.14,-7.499,.314,.084,.025),v(h,E,.14,-7.481,.264,.038,.013);for(let A of[-1,1])y(E+A*.48,.135,-7.503,.018)}v(r,0,6.39,-2,16.26,.18,12.25);for(let b=0;b<6;b++){let E=-7+b*2;for(let A=-3;A<=3;A++){let U=A*2.18;v(o,U,6.297,E,2.153,.065,1.974),v(a,U,6.249,E,2.04,.037,1.84),v(o,U,6.22,E,2.008,.034,1.806),Math.abs(A)===2&&(v(r,U,6.18,E,.31,.061,1.8),v(l,U,6.143,E,.178,.026,1.56),v(r,U,6.12,E,.128,.023,1.49),v(d,U,6.107,E,.05,.014,1.16))}}for(let b of[-1,1])for(let E of[1.09,3.27,5.45])v(r,E*b,6.19,-2,.143,.14,12),v(l,E*b,6.11,-2,.032,.03,12),v(u,(E+.052)*b,6.115,-2,.016,.02,12);for(let b of[-3.74,1.82,3.68]){_(b,6.46,4.71,1.295,.31);for(let E of[-1,1]){for(let A of[.44,1.05,2.94,3.42,4.24,4.71])y(E*7.875,A,b+.181);v(u,E*7.73,2.29,b,.073,1.16,.15),v(h,E*7.685,2.29,b,.026,1.034,.066)}}function R(b,E,A,U,L=!1){let D=E.length,C=[],I=[];function B(G){let X=E[(G+D)%D],Y=E[(G+1)%D];return new ce(X[1]-Y[1],Y[0]-X[0]).normalize()}let z=E.map(([G,X],Y)=>{let J=B(!L&&!Y?0:Y-1),q=B(!L&&Y===D-1?Y-1:Y),W=J.add(q).normalize();return W.multiplyScalar(U/Math.max(.4,W.dot(q))),[[G-W.x,X-W.y,0],[G,X,.72*U],[G+W.x,X+W.y,0]]});for(let G=0;G<(L?D:D-1);G++){let X=z[G],Y=z[(G+1)%D];for(let J=0;J<2;J++)for(let q of[X[J],Y[J],Y[J+1],X[J],Y[J+1],X[J+1]])C.push(...q),I.push(q[0],q[1])}let O=new Xe;O.setAttribute("position",new Me(C,3)),O.setAttribute("uv",new Me(I,2)),O.computeVertexNormals(),p(b,O,0,0,A)}function P(b,E,A,U,L,D,C){let I=Array.from({length:16},(B,z)=>{let O=z*Math.PI/8,G=z%2?.7654:1;return[E+L*G*Math.cos(O),A+D*G*Math.sin(O)]});R(b,I,U,C,!0)}function T(b){let E=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],A=E.concat(E.slice(1).reverse().map(([L,D])=>[-L,D])),U=new Ct(A.map(([L,D])=>new ce(L,D)));p(c,new Jt(U,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,b-.07),R(f,A,b+.03,.024,!0),P(f,0,6.008,b+.035,.55,.177,.021);for(let L of[-1,1]){P(f,L*1.32,6.02,b+.035,.54,.151,.02);for(let D of[-1,1])R(l,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([I,B])=>[L*I,6.02+D*B]),b+.034,.021);R(l,[[L*1.88,5.9],[L*1.88,5.97],[L*2.21,6.04]],b+.034,.017);for(let D of[3.78,5.95])v(u,L*D,6.011,b,.71,.13,.14),v(r,L*D,6.011,b+.071,.62,.094,.018),v(h,L*D,6.011,b+.084,.498,.042,.021);for(let D of[1.18,2.62,4.1]){let C=L*7.917;M(u,[C,D,-7.59],[C,D,-7.555],.101,20),M(c,[C,D,-7.554],[C,D,-7.546],.082,20),P(f,C,D,-7.545,.069,.069,.006)}}}T(-7.51);function S(b){let A=-5.73*b,U=new Ct;U.moveTo(-1.6,-1.52),U.lineTo(1.6,-1.52),U.lineTo(1.6,1.6),U.lineTo(-1.6,1.6),U.closePath();let L=new xi(Array.from({length:64},(I,B)=>{let z=-B*Math.PI/32;return new ce(1.335*Math.cos(z),1.335*Math.sin(z))}));U.holes.push(L),p(o,new $s(U,32),A,1.52,.012),v(r,A,1.52,-1.08,3.56,3.26,.12),M(o,[A,1.52,-1.06],[A,1.52,-.995],1.3,64),v(r,A,1.52,-.976,.052,2.48,.05);for(let I of[-1,1]){v(u,A+I*.08,1.52,-.935,.084,2.22,.05),v(d,A+I*.08,1.52,-.904,.023,1.33,.018),R(u,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([z,O])=>[A+I*z,1.52+O]),-.994,.025);for(let z of[-.69,-.43,-.21])v(u,A+I*1.315,1.52,z,.077,.57,.095),v(h,A+I*1.271,1.52,z,.019,.409,.044)}let D=new it(1.345,1.345,1.11,48,1,!0);D.scale(-1,1,1);let C=D.attributes.normal;for(let I=0;I<C.count;I++)C.setXYZ(I,-C.getX(I),-C.getY(I),-C.getZ(I));p(o,D,A,1.52,-.47,new Zt().setFromAxisAngle(new H(1,0,0),Math.PI/2));for(let[I,B,z,O]of[[-.91,1.272,.078,a],[-.83,1.244,.018,d],[-.61,1.307,.053,u],[-.36,1.31,.05,l],[-.13,1.33,.022,f],[.02,1.45,.159,o],[.094,1.57,.017,f],[.126,1.475,.057,l],[.155,1.38,.063,c],[.199,1.354,.021,d],[.12,1.312,.047,u],[.083,1.288,.016,h]])p(O,new It(B,z,8,64),A,1.52,I);for(let I=0;I<24;I++){let B=I*Math.PI/12;y(A+1.459*Math.cos(B),1.52+1.459*Math.sin(B),.182,.032)}}for(let b of[-1,1]){m.makeRotationY(-b*Math.PI/2).setPosition(b*8,0,0),v(r,-7.6*b,3.15,-.12,.8,6.3,.24),v(r,-.13*b,3.15,-.12,8.26,6.3,.24),v(r,-5.73*b,4.635,-.12,2.96,3.33,.24),v(r,-5.73*b,.052,-.12,2.96,.104,.24),S(b);for(let E=0;E<5;E++){let A=(-3.38+E*1.635)*b;for(let[U,L]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){v(U===1.954?c:o,A,U,.032,1.607,L,.06,!0);for(let D of[-1,1])y(A+D*.733,U+L*.5-.077,.062,.018)}for(let U=0;U<7;U++)v(r,A,3.435+U*.085,.071,1.258,.047,.025);v(l,A,.68,.081,1.58,.022,.043);for(let U of[-1,1])R(u,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([D,C])=>[A+U*D,C]),.063,.014);v(r,A,.319,.082,.8,.14,.04),v(h,A,.319,.114,.615,.049,.032)}for(let E of[3.18,4.22,4.37,5.65])v(o,-2*b,E,.083,12,.128,.177),v(E===4.37?f:l,-2*b,E,.18,12,.031,.029);for(let E=0;E<8;E++){let A=(-7.25+E*1.5)*b;v(c,A,4.98,.093,1.454,1.02,.144,!0),v(u,A,4.55,.18,1.36,.071,.064),v(f,A,4.545,.222,.64,.019,.027),P(l,A,5.03,.166,.37,.347,.013);for(let U of[-1,1])R(u,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([D,C])=>[A+U*D,5.03+C]),.166,.016)}}m.identity(),v(o,0,5.914,4,16,.828,.33);for(let b of[-1,1]){v(r,b*6.25,2.75,4,3.5,5.5,.33);for(let E=0;E<3;E++){let A=b*(5.25+E*1.07);v(a,A,2.742,3.796,1.049,5.457,.089,!0),v(c,A,2.82,3.721,.916,4.76,.086,!0),v(l,A,.467,3.659,.896,.043,.039);for(let U=0;U<9;U++)v(r,A,4.21+U*.089,3.661,.747,.049,.053);v(r,A,2.8,3.656,.14,1.56,.048),v(h,A,2.8,3.62,.054,1.308,.038)}}w(3.94,4.94,4,.57),_(4,3.94,4.94,.584,.49);for(let b=-4;b<=4;b++)v(r,b*.87,5.995,3.8,.837,.24,.109),v(b===0?h:g,b*.87,5.995,3.73,.61,.033,.042);for(let[b,E,A]of[[.99,.038,l],[.923,.016,u],[.48,.017,a]])M(A,[-7.78,b,-7.35],[7.78,b,-7.35],E,24);for(let b=-5;b<=5;b++){let E=b*1.516;M(o,[E,0,-7.35],[E,.982,-7.35],.035);for(let[A,U,L,D]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,l],[.86,.11,.047,u]])M(D,[E,A,-7.35],[E,A+U,-7.35],L,12);M(u,[E-.058,.99,-7.35],[E+.058,.99,-7.35],.048,18);for(let A of[-1,1])M(l,[E+A*.046,.99,-7.35],[E+A*.067,.99,-7.35],.052,20)}for(let[b,E]of t){let A=yt(E),U=new Te(A,b);U.name="Gallery \u2022 "+b.color.getHexString(),e.add(U);for(let L of E)L.dispose()}return i.add(e),e}var wa=new H;function ri(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;wa.copy(e),wa[n]=0,wa.normalize();let l=.5*o/(o+a),u=1-wa.angleTo(i)/c;return Math.sign(wa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Jn=class i extends Ke{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,x=new H,m=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*r,f[p+1]=u.y*Math.sign(c.y)+l.y*r,f[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),h[v+0]=ri(x,l,"z","y",r,n),h[v+1]=1-ri(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),h[v+0]=1-ri(x,l,"z","y",r,n),h[v+1]=1-ri(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),h[v+0]=1-ri(x,l,"x","z",r,e),h[v+1]=ri(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),h[v+0]=1-ri(x,l,"x","z",r,e),h[v+1]=1-ri(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),h[v+0]=1-ri(x,l,"x","y",r,e),h[v+1]=1-ri(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),h[v+0]=ri(x,l,"x","y",r,e),h[v+1]=1-ri(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Si=Math.PI,Jl=H;function kp(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let c=i?0:31*s();for(let l=0;l<256;l++){let u=255-c-18*s();if(i){let d=1/0,h=1/0,g=l/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[v,M]=r[(m&7)+8*(p&7)],y=(g-m-v)**2+(x-p-M)**2;y<d?(h=d,d=y):y<h&&(h=y)}u-=Math.max(0,1-19*(h-d))*43}let f=4*(a*256+l);t[f]=t[f+1]=t[f+2]=u,t[f+3]=255}}let o=new Bt(t,256,256);return o.wrapS=o.wrapT=St,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=Mt,o.anisotropy=4,o.needsUpdate=!0,o}function Hp(i,e,t,n){let s=[],r=[];i.forEach((a,c)=>{for(let l=0;l<=e;l++)if(s.push(...t(a,l/e)),l&&c){let u=c*(e+1)+l,f=u-e-2;n?r.push(f,u,f+1,f,u-1,u):r.push(f,f+1,u,f,u,u-1)}});let o=new Xe;return o.setAttribute("position",new Me(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function zp(i){let e=new Map,t=kp(!1),n=kp(!0),s=(C,I,B,z=t)=>new Ve({color:C,metalness:I,roughness:B,map:z,roughnessMap:z}),r=(C,I)=>new Ve({color:C,emissive:C,emissiveIntensity:I}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),c=s(1055013,.37,.49),l=s(3358805,.58,.38),u=s(10132386,.65,.31),f=s(15245646,.64,.27),d=s(9654567,.61,.35),h=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),v=r(16737074,1);function M(C,I,B=0,z=0,O=0,G){let X=I.index?I.toNonIndexed():I;if(G&&X.applyMatrix4(new $e().makeRotationFromEuler(new gn(...G))),X.translate(B,z,O),!C.map)X.deleteAttribute("uv");else if(C.map===n||C.map===t){let Y=X.attributes.position,J=new Float32Array(2*Y.count);for(let q=0;q<Y.count;q++)J[2*q]=Y.getX(q)+.73*Y.getZ(q),J[2*q+1]=Y.getY(q)+.53*Y.getZ(q);X.setAttribute("uv",new et(J,2))}e.has(C)||e.set(C,[]),e.get(C).push(X)}function y(){for(let[C,I]of e){let B=new Te(yt(I),C);B.name="Hangar",i.add(B);for(let z of I)z.dispose()}e.clear()}function _(C,I,B,z,O,G,X,Y=0,J){M(C,Y?new Jn(O,G,X,1,Y):new Ke(O,G,X),I,B,z,J)}function w(C,I,B,z,O,G,X="y",Y=O){let J=O<.035?8:O<.1?14:28;M(C,new it(Y,O,G,J),I,B,z,X==="x"?[0,0,-Si/2]:X==="z"?[Si/2,0,0]:null)}function R(C,I,B,z=16){let O=new Bn(I.map(G=>new Jl(...G)));M(C,new yi(O,z,B,8))}function P(C,I,B,z){let O=new Jl(...I),G=new Jl(...B),X=O.clone().lerp(G,.5),Y=new it(z,z,O.distanceTo(G),8);Y.applyQuaternion(new Zt().setFromUnitVectors(new Jl(0,1,0),G.sub(O).normalize())),M(C,Y,X.x,X.y,X.z)}function T(C,I,B,z,O,G){let X=new Ct(I.map(([Y,J])=>new ce(Y,J)));M(C,new Jt(X,{depth:B,bevelSize:z,bevelThickness:z,bevelSegments:1}),...O,G)}function S(C,I,B,z,O,G){let X=document.createElement("canvas");X.width=1024,X.height=160;let Y=X.getContext("2d");if(!Y)return;Y.fillStyle="#0a1a30",Y.fillRect(0,0,1024,160),Y.strokeStyle="#dca562",Y.lineWidth=5,Y.strokeRect(10,10,1004,140),Y.font="600 92px sans-serif",Y.textAlign="center",Y.fillStyle="#ffe4b5",Y.fillText(C,512,114,904);let J=new sn(X);J.colorSpace=vt,J.anisotropy=4,M(new dt({map:J}),new gt(O,G),I,B,z,[0,Si,0])}let b=document.createElement("canvas");b.width=b.height=128;let E=b.getContext("2d");if(E){let C=E.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"#000000ea"),C.addColorStop(.55,"#00000095"),C.addColorStop(1,"#00000000"),E.fillStyle=C,E.fillRect(0,0,128,128);let I=new dt({map:new sn(b),transparent:!0,depthWrite:!1});for(let[B,z,O,G]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])M(I,new gt(O,G),B,.016,z,[-Si/2,0,0])}let A=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],U=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],L=U.map(([C,I,B,z,O])=>[.94*C,I-.545,B+(z-B)*.235,z-.1*(z-B),O*.83]);for(let C of[-1,1]){[[g,16],[f,1],[a,9],[f,1],[o,12],[f,1],[o,15]].forEach(([B,z],O)=>{M(B,Hp(A,z,([G,X,Y,J,q,W],he)=>{let ue=[0,q,q+.035,W,W+.034,1.65,1.695,Si],me=ht.lerp(ue[O],ue[O+1],he);return[C*Y*Math.sin(me),X+J*Math.cos(me),G]},C>0))});for(let[B,z]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let Y=function(J,q,W,he,ue,me,be,Je=0){_(J,C*(G+q*Math.cos(X)-W*Math.sin(X)),2.296+W*Math.cos(X)+q*Math.sin(X),B+he,ue,me,be,Je,[0,0,C*X])},O=Math.asin(.456/z),G=1.2*Math.cos(O),X=Math.atan(1.2*Math.tan(O)/z);Y(f,-.018,0,0,.105,.217,.475,.052),Y(g,.006,0,0,.086,.185,.438,.042),Y(m,.052,-.047,0,.009,.018,.194),Y(d,.054,0,-.11,.012,.173,.015)}for(let B of[U,L]){let z=[0,.35,2.83,3.49,5.9,2*Si];[f,o,f,a,f].forEach((O,G)=>{M(O,Hp(B,G===1||G===3?16:3,([X,Y,J,q,W],he)=>{let ue=ht.lerp(z[G],z[G+1],he);return[C*X,Y+W*Math.sin(ue),(J+q-(q-J)*Math.cos(ue))/2]},C<0))})}for(let[B,z,O,G,X,Y,J]of[[a,1.438,10.751,1.71,.437,2.406,.204],[f,1.44,9.57,1.62,.294,.235,.113],[c,1.44,9.496,1.559,.24,.126,.058],[l,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[f,1.44,11.94,1.493,.328,.229,.095],[c,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])_(B,2.03*C,z,O,G,X,Y,J);for(let B=0;B<5;B++)_(d,2.883*C,1.416,10.26+B*.174,.024,.199,.075,.011,[.25,0,0]);_(C>0?x:v,C*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[C,I]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){w(u,C,.77,I,.066,.93),w(l,C,.84,I,.109,.42),w(f,C,.65,I,.115,.075),P(l,[C,.38,I],[C*.83,1.2,I+.55],.058);for(let B of[-1,1])w(h,C+B*.149,.255,I,.255,.15,"x"),w(u,C+B*.226,.255,I,.147,.024,"x"),w(l,C+B*.247,.255,I,.07,.03,"x"),_(f,C,.085,I+B*.29,.52,.15,.16,.03)}_(a,0,.098,7.29,.91,.18,.32,.046),_(m,0,.122,7.12,.54,.04,.02);for(let C of[-1,1])P(f,[C*.36,.11,7.32],[C*.31,.35,7.76],.057),w(l,C*.31,.28,7.76,.12,.113,"x");let D=4.6;_(l,D,.452,6.664,1.492,.216,.926,.067),_(d,D,.564,6.662,1.37,.071,.879,.026),_(c,D,.916,6.646,1.263,.762,.86,.12),_(o,D,.914,6.681,1.39,.718,.824,.125),_(a,D,.968,6.617,.817,.792,.898,.094),_(f,D,1.298,6.577,.813,.078,.86,.035),_(o,D,1.341,6.576,.817,.113,.871,.054),_(c,D,1.164,6.174,.793,.281,.177,.056),_(l,D,1.168,6.077,.279,.23,.041,.02),_(h,D,1.168,6.052,.24,.191,.021);for(let C=-2;C<=2;C++)_(d,D,1.168+C*.034,6.037,.236,.011,.018);_(f,D,.918,6.155,.626,.211,.072,.029),_(c,D,.918,6.111,.589,.178,.043,.02),S("TUG   /   02",D,1.342,6.137,.523,.083);for(let C of[-.068,0,.068])w(x,D+C,.921,6.083,.015,.029,"z");for(let[C,I,B,z]of[[d,1.403,.314,.052],[f,1.432,.289,.046],[l,1.477,.269,.081],[f,1.52,.23,.015],[c,1.53,.203,.016],[u,1.54,.167,.014],[f,1.557,.073,.036],[v,1.58,.05,.018]])w(C,D,I,6.51,B,z);for(let C=0;C<12;C++){let I=C*Si/6;w(d,D+.247*Math.cos(I),1.519,6.51+.247*Math.sin(I),.013,.012)}R(f,[[D-.35,1.313,6.972],[D-.34,1.507,6.972],[D-.25,1.546,6.972],[D+.25,1.546,6.972],[D+.34,1.507,6.972],[D+.35,1.313,6.972]],.025,24),_(l,D,1.394,6.915,.442,.149,.16,.052);for(let C of[-1,1]){let I=D+C*.552;for(let O of[6.352,6.928]){w(h,I,.189,O,.189,.157,"x");for(let G of[-1,1])w(c,I+G*.08,.189,O,.16,.019,"x"),w(f,I+G*.093,.189,O,.125,.012,"x"),w(l,I+G*.102,.189,O,.107,.012,"x");for(let G=0;G<16;G++){let X=G*Si/8;_(l,I,.189+.188*Math.cos(X),O+.188*Math.sin(X),.147,.007,.011,0,[X,0,0])}P(f,[I+C*.12,.192,O],[I+C*.12,.36,O+.06],.041),w(d,I+C*.13,.189,O,.061,.06,"x"),w(f,I+C*.165,.189,O,.039,.019,"x"),_(l,I,.451,O,.433,.222,.383,.051),w(f,I+C*.174,.576,O,.03,.031)}_(d,D+C*.695,.931,6.7,.04,.453,.611,.02),_(o,D+C*.713,.931,6.7,.034,.427,.582,.016),_(f,D+C*.731,.961,6.71,.026,.289,.422,.012),_(h,D+C*.746,.961,6.71,.009,.251,.384);for(let O=-4;O<=4;O++)_(d,D+C*.751,.961,6.71+.04*O,.014,.243,.014);for(let O of[6.36,6.931])w(d,I,1.266,O,.049,.072),w(f,I,1.309,O,.043,.025);R(f,[[I,1.29,6.36],[I,1.414,6.383],[I,1.451,6.462],[I,1.451,6.835],[I,1.414,6.915],[I,1.29,6.931]],.026,24),R(h,[[D+C*.144,1.407,6.866],[D+C*.254,1.46,6.821],[D+C*.429,1.407,6.666],[I,1.34,6.465],[I,1.257,6.457]],.036),w(f,I,1.289,6.457,.049,.045);let B=D+C*.268;_(d,B,1.166,6.075,.222,.21,.109,.051),_(f,B,1.166,6.04,.207,.196,.083,.04),_(m,B,1.166,6.001,.167,.153,.048,.023),_(p,B,1.166,5.978,.125,.108,.008);for(let O of[-1,1])_(d,B+O*.036,1.166,5.968,.007,.16,.012),_(d,B,1.166+O*.032,5.968,.17,.007,.012);let z=D+C*.533;for(let[O,G,X,Y]of[[c,6.271,.176,.14],[f,6.2,.161,.062],[l,6.157,.138,.077],[d,6.116,.13,.024],[u,6.051,.101,.131],[f,5.998,.116,.044]])w(O,z,.956,G,X,Y,"z");R(h,[[z+C*.084,1.1,6.267],[z+C*.091,1.118,6.123],[z+C*.049,1.076,5.956],[z,1.02,5.953]],.019),w(l,z-C*.067,.956,5.954,.098,.299,"x"),w(f,z+C*.09,.956,5.954,.078,.038,"x"),w(c,z+C*.115,.956,5.954,.056,.025,"x");for(let O of[-1,1]){T(u,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([X,Y])=>[-C*X,O*Y]),.096,.009,[z,.956,5.891]);for(let[X,Y]of[[.202,.078],[.349,.111]])w(d,z-C*X,.956+O*Y,5.879,.017,.014,"z");for(let X=0;X<4;X++)_(c,z-C*(.263+.027*X),.956+O*.077,5.937,.021,.033,.093)}}_(l,-6,.121,6.6,1.58,.23,1.39,.04);for(let C of[-6.49,-6,-5.51]){for(let B of[6.32,6.88]){w(a,C,.971,B,.211,1.48),w(o,C,1.69,B,.212,.211,"y",.085),w(f,C,1.851,B,.062,.167),w(u,C,1.169,B,.215,.49);for(let z of[.53,1.56])w(f,C,z,B,.222,.083);w(l,C,1.93,B,.041,.32)}w(l,C,2.08,6.6,.045,.64,"z"),w(f,C,1.81,6.158,.128,.165,"z"),w(o,C,1.81,6.071,.089,.016,"z"),w(c,C,1.81,6.078,.109,.017,"z");for(let B=-3;B<=3;B++){let z=B*Si/5;_(d,C-.073*Math.sin(z),1.81+.073*Math.cos(z),6.061,.006,.017,.007,0,[0,0,z])}let I=.43+(C+6)*.88;_(a,C-.033*Math.sin(I),1.81+.033*Math.cos(I),6.055,.009,.071,.009,0,[0,0,I]),w(f,C,1.81,6.05,.014,.017,"z"),R(d,[[C,1.81,6.18],[C,2.011,6.19],[C,2.08,6.32]],.034,9),_(c,C,1.061,6.108,.12,.241,.04,.018),_(x,C,1.061,6.084,.078,.171,.015)}w(f,-6,2.08,6.6,.054,1.39,"x");for(let C of[-6.747,-5.253]){for(let I of[5.96,7.24])_(l,C,1.182,I,.082,2.122,.087);_(l,C,2.232,6.6,.09,.087,1.36),_(f,C,1.29,6.6,.09,.083,1.34);for(let I of[.44,1.34,2.23])w(f,C,I,5.921,.04,.032,"z")}for(let C of[.44,1.34,2.23])_(l,-6,C,5.96,1.52,.091,.086);_(m,-6,2.224,5.913,1.19,.025,.009),S("FUEL   /   06",-6,1.344,5.911,1.23,.2),y(),_(c,0,3.15,14.08,16,6.3,.18),_(c,0,6.39,9,16,.18,10);for(let C of[-1,1]){_(c,C*8.09,3.15,9,.18,6.3,10),_(l,C*7.894,.226,9,.204,.452,10),_(f,C*7.788,.429,9,.037,.043,10),_(a,C*7.949,2.16,9,.079,3.235,10);for(let B=0;B<5;B++){let z=5+B*2;_(d,C*7.787,.241,z,.053,.159,.769),_(m,C*7.759,.241,z,.018,.087,.641);for(let J of[.684,.952])w(f,C*7.808,J,z,.015,2,"z");for(let J of[-1,1])w(f,C*7.808,.703,z+J*.496,.017,.509),_(c,C*7.868,2.196,z+J*.608,.072,3.071,.117);_(l,C*7.849,1.857,z,.097,.978,.186,.042),_(d,C*7.789,1.857,z,.048,.9,.134),_(m,C*7.762,1.857,z,.022,.762,.055),_(l,C*7.591,3.184,z,.794,.141,1.461,.053),_(f,C*7.192,3.215,z,.028,.033,1.333),_(m,C*7.19,3.151,z,.027,.052,.321);for(let J of[3.4,3.551])w(d,C*7.226,J,z,.016,1.335,"z");for(let J of[-.66,0,.66])w(f,C*7.226,3.4,z+J,.017,.316);_(l,C*4,6.222,z,7.91,.147,1.932);for(let J of[1.31,3.13,5.23])_(c,C*J,6.038,z,.236,.239,2);let O=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],G=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],X=O.concat(G.reverse()).map(([J,q])=>[C*J,q]),Y=z+.785;T(l,X,.144,.01,[0,0,Y]);for(let J=1;J<O.length;J++){let[q,W]=O[J-1],[he,ue]=O[J];P(f,[C*q,W,Y],[C*he,ue,Y],.029),J===5&&P(m,[C*q,W,Y-.027],[C*he,ue,Y-.027],.009)}}_(a,C*3.03,2.801,13.967,6.018,5.591,.098);for(let B=0;B<15;B++)_(c,C*(.274+B*.388),2.638,13.901,.369,5.261,.06);_(f,C*.103,2.656,13.843,.047,5.291,.059),_(l,C*6.095,2.768,13.882,.244,5.478,.179),_(m,C*6.041,2.138,13.784,.031,4.21,.031);let I=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let B=1;B<I.length;B++){let[z,O]=I[B-1],[G,X]=I[B];P(d,[C*z,O,13.836],[C*G,X,13.836],.047),P(f,[C*z,O,13.792],[C*G,X,13.792],.014)}_(f,C*3.5,.336,13.835,6.943,.053,.071);for(let B of[1.241,3.071,4.958,6.992])_(d,C*B,.177,13.846,.671,.134,.126),_(m,C*B,.177,13.781,.563,.073,.032)}for(let C of[-1.13,0,1.13]){let I=Array.from({length:16},(B,z)=>{let O=z%2?.397:.521;return[C+O*Math.cos(z*Si/8),5.377+O*Math.sin(z*Si/8),13.753]});for(let B=0;B<16;B++)P(f,I[B],I[(B+1)%16],.032)}return _(a,0,5.363,13.888,3.527,1.077,.18),_(d,0,4.547,13.838,3.291,.563,.149,.045),S("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),y(),{update(C){v.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(C*4),6)}}}var K_={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},j_=["EARLY","MIDDLE","LATE"],Wu="#89f8f2",Vp="#ffc26d";function Q_(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),n=4889;for(let r=0;r<t.data.length;r+=4){n=Math.imul(1664525,n)+1013904223>>>0;let o=(n>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new sn(i);return s.wrapS=s.wrapT=St,s.colorSpace=vt,s.anisotropy=4,s}function e2(i){let e=document.createElement("canvas");e.width=1200,e.height=i?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let n=new sn(e);n.colorSpace=vt,n.anisotropy=4;let s=new dt({map:n,toneMapped:!1}),r=new Te(new gt(1.16,i?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(l,u,f,d,h,g){t.fillStyle=h,t.font="bold "+d+"px Menlo, Consolas, monospace",t.fillText(l,u,f,g)}function c(l,u,f,d){let h=u?Vp:Wu,g=u?"ACTIVE":"STANDBY",x=u?K_[f.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=h,t.fillRect(0,0,13,e.height),i){a(l,40,77,66,"#edfaff",285),a(g,40,146,58,h,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(x,390,121,90,h,783),n.needsUpdate=!0;return}if(a(l,48,105,90,"#edffff",760),a(g,866,88,62,h,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),d)d.forEach((m,p)=>{let v=48+567*p;a((p?"R":"L")+" / "+j_[f.row]+"  #"+m.seq,v,216,49,Wu,520);let M=l==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(M,v,313,79,"#e9f6f6",516)});else{a(x,48,245,85,h,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":h,t.fillRect(50+31*m,305,16,9)}n.needsUpdate=!0}return{mesh:r,paint:c}}function Gp(i){let e=(b,E=.45,A=.38)=>new Ve({color:b,metalness:E,roughness:A}),t=e(15850172,.18,.25),n=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),c=new Ve({map:Q_(),metalness:.29,roughness:.28}),l=(b,E)=>new dt({color:new Ie(b).multiplyScalar(E),toneMapped:!1}),u=l(Wu,1.15),f=l(Vp,1.95),d=l(16755526,1.4),h=new Map;function g(b,E,A,U,L,D){if(A===c){let{position:I,uv:B}=E.attributes;for(let z=0;z<I.count;z++)B.setXY(z,I.getX(z)/.42,I.getY(z)/.42)}let C=E.index?E.toNonIndexed():E;C!==E&&E.dispose(),C.translate(U,L,D).applyMatrix4(b),h.has(A)||h.set(A,[]),h.get(A).push(C)}function x(b,E,A,U,L,D,C,I,B=0){g(b,B?new Jn(D,C,I,B>.025?2:1,B):new Ke(D,C,I),E,A,U,L)}function m(b,E,A,U,L,D,C){let I=new it(D,D,C,D>.08?48:20);g(b,I.rotateX(Math.PI/2),E,A,U,L)}function p(b,E,A,U,L,D,C){g(b,new It(D,C,6,D>.08?48:24),E,A,U,L)}function v(b,E,A,U,L){return E.position.set(A,U,L),E.applyMatrix4(b),i.add(E),E}function M(b){x(b,a,0,.029,0,1.66,.058,.546,.025),x(b,o,0,.069,0,1.61,.043,.518,.018),x(b,d,0,.091,0,1.55,.009,.493),x(b,s,0,.13,0,1.57,.07,.5,.029),x(b,n,0,.44,-.042,1.344,.607,.372,.069),x(b,a,0,.421,.144,.997,.398,.034,.014);for(let E=0;E<8;E++)x(b,s,0,.252+E*.047,.165,.964,.018,.023,.005);for(let E of[-1,1]){let A=E*.624;x(b,s,A,.432,-.01,.235,.566,.444,.079),x(b,o,A,.42,.2,.134,.476,.034,.017),x(b,a,A,.42,.215,.091,.45,.023,.01),x(b,r,A,.42,.224,.042,.424,.019,.008),x(b,d,A,.452,.234,.012,.234,.004);for(let U of[.198,.636])x(b,r,A,U,-.01,.245,.03,.465,.014)}x(b,a,0,.665,-.008,1.7,.055,.452,.024),x(b,o,0,.696,-.008,1.743,.029,.477,.014),x(b,s,0,.733,-.023,1.77,.065,.484,.031)}function y(b,E){let A=new Ct,U=E?-.4:-.298;A.moveTo(-.77,U),A.lineTo(.77,U),A.quadraticCurveTo(.873,U,.873,U+.109),E?(A.lineTo(.873,-.178),A.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),A.bezierCurveTo(.532,.34,.464,.397,.256,.397),A.lineTo(-.256,.397),A.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),A.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(A.lineTo(.873,.142),A.quadraticCurveTo(.873,.298,.716,.298),A.lineTo(-.716,.298),A.quadraticCurveTo(-.873,.298,-.873,.142)),A.lineTo(-.873,U+.109),A.quadraticCurveTo(-.873,U,-.77,U),A.closePath();let L=new Jt(A,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:D}=L.attributes,C=b.elements[6],I=b.elements[5];for(let z=0;z<D.count;z++){let O=D.getY(z),G=D.getZ(z)-.037;if(G<-.02){let X=-(E?.265:.323)-O*C;D.setY(z,O+C*X),D.setZ(z,I*X)}else D.setZ(z,G)}L.computeVertexNormals(),g(b,L,s,0,0,0);function B(z,O,G,X,Y){let J=new Jt(A,{curveSegments:8,depth:.006,bevelSize:Y,bevelThickness:Y,bevelSegments:2});g(b,J.scale(O,G,1),z,0,0,X)}B(o,1,1,-.005,.018),B(r,.976,.956,.008,.01),B(a,.946,.905,.019,.005),B(c,.926,.879,.024,.003)}function _(b){m(b,a,0,.024,.041,.144,.022),p(b,o,0,.024,.051,.133,.009),m(b,o,0,.024,.054,.131,.025),p(b,r,0,.024,.065,.126,.006),m(b,a,0,.024,.064,.108,.015),m(b,o,0,.024,.074,.101,.013),p(b,r,0,.024,.081,.094,.002);let A=[];for(let D=0;D<16;D++){let C=D*Math.PI/8,I=D%2?.029:.089;A.push([I*Math.sin(C),I*Math.cos(C),.082])}let U=[];for(let D=0;D<A.length;D++)U.push(0,0,.111,...A[(D+1)%A.length],...A[D]);let L=new Xe;return L.setAttribute("position",new Me(U,3)),L.setAttribute("uv",new Me(new Float32Array(U.length/3*2),2)),L.computeVertexNormals(),g(b,L,r,0,.024,0),v(b,new Te(new It(.114,.007,8,56),f),0,.024,.068)}function w(b){function E(A,U,L,D){let C=new it(L,L,D,36).rotateZ(Math.PI/2);g(b,C,A,U,.221,.135)}E(t,0,.053,.54);for(let A of[-1,1]){let U=.31*A;x(b,a,U,.215,.041,.12,.166,.028,.013),x(b,o,U,.211,.088,.101,.14,.118,.033),E(o,U,.076,.102),E(r,A*.278,.082,.022),E(r,A*.331,.077,.041),E(s,A*.263,.065,.009),E(a,A*.355,.063,.017),E(r,A*.367,.058,.01),m(b,o,U,.221,.207,.015,.015),m(b,a,U,.221,.214,.007,.008);for(let[L,D]of[[.734,-.161],[.688,-.29],[.542,.087]])m(b,a,L*A,D,.035,.024,.009),m(b,r,L*A,D,.042,.019,.009),x(b,o,L*A,D,.047,.025,.004,.002)}}function R(b){function E(A,U,L,D,C,I=-.1){g(b,new it(L,D,C,36),A,.69,U,I)}E(s,1.094,.074,.114,.41,-.139),E(o,1.286,.141,.072,.084),E(a,1.328,.155,.155,.019),E(d,1.339,.152,.152,.009),E(r,1.352,.164,.16,.018),E(s,1.37,.159,.164,.02)}function P(b,E,A,U){let L=b==="main",D=new $e().makeTranslation(A,0,U),C=new $e().makeRotationX(-.54).setPosition(A,1.016,U+(L?0:.058));M(D),y(C,L);let I=L?-.241:0,B=L?.174:.348;x(C,o,0,I,.034,1.245,B+.079,.023,.011),x(C,r,0,I,.043,1.222,B+.06,.018,.008),x(C,a,0,I,.05,1.207,B+.048,.021,.01);let z=e2(L);v(C,z.mesh,0,I,.061);let O;if(L)O=_(C),w(C),R(D);else{O=v(C,new Te(new Ke(.36,.013,.006),u),0,.186,.062);for(let X of[-1,1]){let Y=X*.715;for(let J of[-1,1])m(C,r,Y,J*.207,.038,.012,.009);for(let J of[-1,1])x(C,a,Y+J*.04,.088,.043,.07,.146,.024,.01),b==="gate"?(m(C,o,Y+J*.04,.07,.065,.027,.026),x(C,r,Y+J*.04,.097,.083,.023,.069,.022,.006)):x(C,t,Y+J*.04,.09,.063,.052,.102,.024,.008);for(let J=0;J<3;J++)x(C,J?s:r,Y,-.044-J*.054,.047,.133,.04,.028,.007)}}let G=[];if(!L)for(let X of[-1,1]){let Y=X*.406;x(D,s,Y,1.305,-.169,.62,.359,.172,.038),x(D,n,Y,1.373,-.136,.748,.339,.247,.075),x(D,o,Y,1.373,-.037,.719,.325,.102,.049),x(D,r,Y,1.373,-.008,.704,.308,.059,.029),x(D,a,Y,1.373,.013,.679,.284,.031,.015);for(let J of[-.291,.291])for(let q of[-.1,.1])m(D,o,Y+J,1.373+q,.03,.011,.008);if(b==="gate"){x(D,o,Y,1.373,.034,.493,.024,.014),x(D,u,Y,1.373,.042,.399,.004,.004);for(let J of[-.199,0,.199]){let q=Y+J;m(D,s,q,1.373,.04,.066,.024),p(D,o,q,1.373,.051,.057,.006),m(D,a,q,1.373,.052,.042,.009),p(D,s,q,1.373,.057,.033,.003)}G.push(v(D,new Te(new it(.062,.073,.043,32).rotateX(Math.PI/2),r),Y,1.373,.077))}else x(D,s,Y,1.377,.048,.516,.142,.056,.024),x(D,a,Y,1.392,.071,.457,.074,.03,.01),x(D,r,Y,1.307,.064,.533,.021,.092,.007),x(D,o,Y,1.441,.078,.404,.012,.016,.005),x(D,u,Y,1.441,.087,.256,.005,.003),G.push(v(D,new Te(new Jn(.348,.043,.105,2,.009),t),Y,1.392,.103))}return(X,Y,J)=>{let q=b===J,he=["trace","proof","contain","outcome","solved"].includes(X.scene)&&b!=="main"?Y:null;z.paint(E,q,X,he),O.material=q?f:u,G.forEach((ue,me)=>{let be=he?.[me];if(b==="gate"){ue.visible=!!be;let Je=be?.slot==="A"?-.199:be?.slot==="B"?.199:0;ue.position.x=A+(me?.406:-.406)+Je}else ue.visible=be?.receipt==="A"||be?.receipt==="B"})}}let T=[P("main","01 MAIN",0,-.28),P("gate","02 GATE",-4,-5.28),P("archive","03 ARCHIVE",4,-5.28)];for(let[b,E]of h){i.add(new Te(yt(E),b));for(let A of E)A.dispose()}h.clear();function S(b,E,A){for(let U of T)U(b,E,A)}return S({scene:"deck"},[],"main"),{update:S}}var fo=6.3,Xu=Math.PI*2;function t2(){return new Tt({transparent:!0,depthWrite:!1,side:on,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function n2(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new sn(i);return t.colorSpace=vt,t.anisotropy=4,new dt({map:t,toneMapped:!1})}function i2(){return new Tt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function s2(){let i=[],t=Xu/10;for(let n=0;n<10;n++){let s=new gt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(n-1.025*a)+.78*(1-c)**2,u=.253+.146*c,f=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,u*Math.cos(l),u*Math.sin(l),f)}s.computeVertexNormals(),i.push(s)}return yt(i)}function Wp(i){let e=new ct;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(S,b,E,A=0,U=0,L=0){let D=new Te(b,E);return D.position.set(A,U,L),S.add(D),D}let n=new Ve({color:2178138,metalness:.63,roughness:.26}),s=new Ve({color:264984,metalness:.49,roughness:.28}),r=new Ve({color:14524764,metalness:.69,roughness:.24}),o=new Ve({color:4982534,emissive:16721674}),a=new dt({color:16758340,toneMapped:!1}),c=t(e,new gt(16,fo),t2(),0,0,-.05),l=new ct;e.add(l),t(l,new Ke(16,.18,.092),s),t(l,new Ke(16,.018,.008),o,0,-.06,.05),t(l,new Ke(16,.014,.01),r,0,.079,.05);let u=[],f=[];for(let S=-8;S<8;S++){u.push(new Ke(.976,.094,.01).translate(S+.5,.022,.051));for(let b=0;b<3;b++)f.push(new Ke(.044,.06,.004).rotateZ(Math.sign(S+.5)*.44).translate(S+.41+b*.09,.022,.058))}t(l,yt(u),n),t(l,yt(f),a);let d=l.clone();e.add(d);let h=new ct;t(h,new Jn(1.4,.63,.072,2,.036),r),t(h,new gt(1.348,.571),n2(),0,0,.037),h.position.set(-4.17,.86,0);let g=h.clone();g.position.x=-h.position.x,e.add(h,g);let x=new ct;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([S,b])=>new ce(S,b));t(x,new vi(m,80),s).rotation.x=Math.PI/2,t(x,new Js(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([S,b,E])=>new It(S,b,8,80).translate(0,0,E));t(x,yt(p),r),t(x,new It(.423,.007,6,80),o,0,0,.094),t(x,new it(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let v=new ct;x.add(v);let M=[],y=[];for(let S=0;S<12;S++){let b=S*Xu/12;M.push(new It(.471,.008,6,9,.29).rotateZ(b+.117)),y.push(new Zs(.021).translate(.47,0,0).rotateZ(b))}t(x,yt(M),a,0,0,.087),t(x,yt(y),r,0,0,.088),t(v,s2(),n);let _=new Lt(.24,64,20,0,Xu,0,Math.PI/2);_.rotateX(Math.PI/2).scale(1,1,.52);let w=t(x,_,i2(),0,0,.077),R=0;function P(S,b,E){if(R=ht.clamp(R+(E?1.18:-1.48)*b,0,1),e.visible=R>0,!e.visible)return;let A=ht.smootherstep(R,0,1),U=fo*(1-A),L=Math.min(1,fo*A/.36);l.scale.y=d.scale.y=L,l.position.y=U+.09*L,d.position.y=fo-.09*L,c.position.y=fo-fo*A/2,c.scale.y=A;let D=ht.smoothstep(A,.82,1);h.visible=g.visible=D>0,h.scale.y=g.scale.y=D,x.position.y=3.38+.047*Math.sin(S*1.8),x.scale.setScalar(ht.smoothstep(A,.52,.77)),x.visible=A>.52,v.rotation.z=S*.17+(1-A)*3;let C=.15*(1+Math.cos(4*S))+(1-D)*Math.pow(Math.cos(10*R),4);w.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(S*1.36)),w.material.uniforms.flash.value=C,o.emissiveIntensity=1.05+C*1.65,c.material.uniforms.clock.value=S,c.material.uniforms.flash.value=C}function T(S){e.rotation.y=S?Math.PI:0}return{update:P,faceLab:T}}var Ti=Math.PI,Cs=14732979,Sn=927565,oi=2571347,dr=463647,cn=13797951;function r2(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*Ti*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),f=4*(s+n*128),d=l<.042?1:.65*(1-ht.smoothstep(c,.006,.025));e[f]=12+147*d+u,e[f+1]=37+68*d+u,e[f+2]=78-24*d+u,e[f+3]=255}let t=new Bt(e,128,128);return t.colorSpace=vt,t.magFilter=Mt,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=St,t.needsUpdate=!0,t}function Tn(i,e,t,n,s){let r=new ct;return r.name=e,r.position.set(t,n,s),i.add(r),r}function Xp(i){let e=Tn(i,"Vega",0,0,0),t=new Ve({vertexColors:!0,metalness:.41,roughness:.29}),n=new Ve({map:r2(),metalness:.29,roughness:.26}),s=new Ve({color:15901518,metalness:.73,roughness:.23}),r=new Ve({color:200736,metalness:.48,roughness:.16}),o=new Ve({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new dt({vertexColors:!0}),c=new Ve({color:10176790,emissive:16749086}),l=new Ve({color:15246165,emissive:16747284}),u=new Map;function f(I,B,z,O,G,X,Y=0,J=0,q=0){if(B.index){let ue=B.toNonIndexed();B.dispose(),B=ue}let W=z.isMaterial?z:t;if(W.map||B.deleteAttribute("uv"),B.rotateX(Y).rotateY(J).rotateZ(q).translate(O,G,X),W===t){let ue=new Ie(z),me=new Float32Array(B.attributes.position.count*3);for(let be=0;be<me.length;be+=3)ue.toArray(me,be);B.setAttribute("color",new et(me,3))}u.has(I)||u.set(I,new Map);let he=u.get(I);he.has(W)||he.set(W,[]),he.get(W).push(B)}function d(I,B,z,O,G,X,Y,J,q,...W){let he=new Jn(X,Y,J,q>.075?5:q>.04?3:q>.01?2:1,q);if(B===n){let ue=he.attributes.uv;for(let me=0;me<ue.count;me++)ue.setXY(me,ue.getX(me)*3,ue.getY(me)*2)}f(I,he,B,z,O,G,...W)}function h(I,B,z,O,G,X,Y,J,q="y"){let W=X<.012?8:X<.07?16:32;f(I,new it(X,Y,J,W),B,z,O,G,q==="z"?Ti/2:0,0,q==="x"?-Ti/2:0)}function g(I,B,z,O,G,X,Y,J="x"){f(I,new It(X,Y,6,X>.06?36:24),B,z,O,G,0,J==="x"?Ti/2:0)}function x(I,B,z,O,G,X,Y){let J=[],q=[],W=[],me=Ti*X/2,be=O-2*X,Je=G-2*X,V=4*me+2*(be+Je),ae=[0,me+be,2*me+be+Je,3*me+2*be+Je,V];for(let[Q,[te,pe]]of Y.entries())for(let oe=0;oe<37;oe++){let le=Math.floor(oe/9),Ue=oe%9/8,Le=(le+Ue)*Ti/2,k=(le===1||le===2?-1:1)*(O/2-X),F=(le%4<2?1:-1)*(G/2-X);if(J.push(k+(X+pe)*Math.cos(Le),F+(X+pe)*Math.sin(Le),te),q.push(14*(ae[le]+me*Ue)/V,Q/(Y.length-1)),oe&&Q){let $=Q*37+oe;W.push($-37-1,$-37,$,$-37-1,$,$-1)}}let se=new Xe;se.setIndex(W),se.setAttribute("position",new Me(J,3)),se.setAttribute("uv",new Me(q,2)),se.computeVertexNormals(),f(I,se,B,0,z,0)}function m(I,B,z,O,G){let X=new Ct;for(let Y=0;Y<16;Y++){let J=Y*Ti/8,q=Y%2?O*.58:O;X[Y?"lineTo":"moveTo"](Math.sin(J)*q,Math.cos(J)*q)}X.closePath(),f(I,new $s(X),G,0,B,z)}let p=Tn(e,"Pelvis",0,.59,0),v=Tn(p,"Breathing chassis",0,.085,0);d(p,Sn,0,.012,0,.325,.138,.214,.06),d(p,oi,0,.023,0,.332,.032,.22,.015),d(p,cn,0,.024,.111,.072,.03,.009,.004),h(p,dr,0,.095,0,.111,.121,.08),h(p,cn,0,.097,0,.118,.118,.014),d(v,Cs,0,.167,0,.39,.274,.278,.094),d(v,n,0,.175,.094,.283,.235,.114,.055),x(v,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(v,oi,0,.167,-.112,.253,.213,.103,.046);for(let I=0;I<4;I++)d(v,dr,0,.118+I*.031,-.164,.146,.013,.01,.004);h(v,dr,0,.198,.15,.061,.061,.012,"z"),g(v,s,0,.198,.156,.056,.0045,"z"),m(v,.198,.157,.051,s),m(v,.198,.158,.031,Sn),m(v,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((I,B)=>{for(let[z,O,G,X]of I){let Y=(G-z)*.022,J=(X-O)*.028;f(v,new Ke(Math.hypot(Y,J)+.003,.0045,.003),Cs,(B-1.5)*.035+(z+G-1)*.011,.098+(O+X)*.014,.152,0,0,Math.atan2(J,Y))}}),h(v,oi,0,.313,0,.093,.111,.071),h(v,cn,0,.307,0,.105,.105,.015);let y=Tn(v,"Gimbal",0,.342,0);d(y,Cs,0,.151,-.01,.521,.352,.398,.128),x(y,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let I of[-.077,.027])x(y,s,.151,.521,.352,.128,[[I-.005,-.001],[I-.003,.006],[I+.003,.006],[I+.005,-.001]]);x(y,Sn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(y,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(y,r,0,.151,.157,.473,.262,.116,.057),d(y,Sn,0,.15,-.195,.225,.095,.04,.019),d(y,o,0,.151,-.216,.114,.009,.006,.003);let _=Tn(y,"Eyes",0,.166,.215),w=Tn(y,"Transmitter",0,.075,.215),R=[];for(let I=0;I<=3;I++){let B=Tn(w,"Voice lamps",0,.0012*I*I,0);for(let z of I?[-1,1]:[1])d(B,l,z*.012*I,0,0,.008,.007,.005,.0025);R.push(B)}let P=Tn(y,"Aerial",.265,.171,-.068);h(P,oi,0,.073,0,.006,.012,.151),h(P,cn,0,.09,0,.012,.013,.024),h(P,cn,0,.144,0,.015,.008,.019),f(P,new Lt(.015,14,10),l,0,.159,0);let T=[],S=.277;for(let I of[-1,1]){let B=Tn(_,"Optic",I*.091,0,0),z=new Xs(.025,.041,6,20,6),O=z.attributes.position,G=new et(new Float32Array(O.count*3),3);for(let ue=0;ue<O.count;ue++){let be=Math.max(0,O.getZ(ue)/.025)**2*(1+6*O.getY(ue));G.setXYZ(ue,.012+.66*be**3,.29+2.2*be,.56+2.9*be)}z.setAttribute("color",G),z.scale(1,1,.33),f(B,z,a,0,0,0),h(y,oi,I*.25,.146,-.025,.105,.105,.052,"x"),h(y,Sn,I*.28,.146,-.025,.096,.096,.014,"x"),g(y,s,I*.281,.146,-.025,.096,.0075),g(y,s,I*.288,.146,-.025,.071,.003),h(y,dr,I*.29,.146,-.025,.065,.065,.012,"x"),g(y,s,I*.294,.146,-.025,.055,.005),h(y,s,I*.297,.146,-.025,.031,.031,.01,"x"),h(y,c,I*.302,.146,-.025,.021,.021,.004,"x");for(let ue=0;ue<8;ue++){let me=ue*Ti/4;h(y,s,I*.288,.146+.081*Math.sin(me),-.025+.081*Math.cos(me),.0045,.0045,.005,"x")}for(let ue=-1;ue<=1;ue++)d(y,oi,I*.147+ue*.018,.124,-.207,.009,.04,.009,.004,0,0,I*.26);let X=Tn(v,"Shoulder",I*.229,.222,0),Y=Tn(X,"Elbow",0,-.221,0);h(X,oi,0,0,0,.068,.068,.133,"x"),d(X,Sn,I*.02,.003,0,.124,.148,.167,.057),h(X,cn,I*.081,.006,0,.042,.042,.012,"x"),h(X,Sn,I*.088,.006,0,.032,.032,.009,"x"),h(X,cn,I*.093,.006,0,.015,.015,.005,"x"),d(X,cn,I*.022,0,.083,.045,.009,.004,.002),h(X,Sn,0,-.128,0,.054,.039,.148),h(X,cn,0,-.172,0,.05,.049,.014),h(Y,oi,0,0,0,.049,.049,.105,"x"),h(Y,dr,I*.053,0,0,.032,.032,.009,"x"),d(Y,Cs,0,-.11,0,.114,.151,.126,.042),d(Y,Sn,I*.056,-.11,0,.008,.083,.038,.004),d(Y,cn,I*.061,-.11,0,.004,.059,.008,.002),h(Y,Sn,0,-.18,0,.055,.05,.034),h(Y,cn,0,-.196,0,.05,.05,.009);let J=Tn(Y,"Gripper",0,-.202,0);d(J,oi,0,-.038,0,.071,.075,.097,.026),d(J,Sn,I*.027,-.038,0,.036,.065,.093,.017);for(let ue=-1;ue<=1;ue++)d(J,Cs,-I*.008,-.084,ue*.031,.046,.058,.026,.012,0,0,-I*.28);d(J,Cs,-I*.035,-.047,.045,.031,.061,.032,.014,-.43);let q=Tn(p,"Hip",I*.099,0,0),W=Tn(q,"Knee",0,-S,0),he=Tn(W,"Ankle",0,-S,0);h(q,oi,0,-.139,0,.059,.055,.272),d(q,Cs,0,-.143,0,.141,.171,.154,.052),h(q,cn,0,-.215,0,.066,.066,.014),h(W,dr,0,0,0,.066,.066,.135,"x"),h(W,cn,I*.069,0,0,.045,.045,.008,"x"),h(W,oi,I*.074,0,0,.035,.035,.01,"x"),d(W,Sn,0,-.022,.047,.119,.107,.07,.034),h(W,oi,0,-.166,0,.059,.049,.219),d(W,Cs,0,-.144,0,.143,.176,.148,.042),d(W,Sn,0,-.147,.072,.048,.118,.013,.006),d(W,cn,0,-.147,.08,.007,.098,.004,.002),h(W,cn,0,-.226,0,.066,.065,.016),d(he,dr,0,-.071,.036,.17,.038,.264,.018),d(he,Sn,0,-.039,.036,.17,.055,.26,.026),d(he,Sn,0,-.012,.029,.164,.093,.236,.045),d(he,cn,0,-.044,.037,.172,.009,.209,.004),d(he,cn,0,-.033,.163,.072,.011,.008,.004),T.push({s:I,eye:B,arm:X,elbow:Y,hand:J,thigh:q,knee:W,foot:he})}for(let[I,B]of u)for(let[z,O]of B){let G=yt(O);I.add(new Te(G,z));for(let X of O)X.dispose()}u.clear();let b=new Te(new gt(1,1),new Tt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));b.rotation.x=-Ti/2,b.position.y=.003,b.scale.set(1.07,.82,1),e.add(b);for(let I of T)I.contact=b.clone(),I.contact.position.x=I.s*.099,e.add(I.contact);let E=0,A=0,U=.5,L=0,D=0;function C(I,B,z,O){let G=ht.clamp(z,0,4.6),X=ht.clamp(B,0,.1),Y=.87+.43*G,J=Math.min(.5,.416*Y/Math.max(G,.001));U=ht.damp(U,J,19,X),E=(E+X*Y*Math.min(1,G*6))%1,A=ht.damp(A,G*J/Y,19,X),L=ht.damp(L,O?1:0,10,X);let q=L*(.53+.29*Math.sin(24*I)+.18*Math.sin(33*I));D=ht.damp(D,q,6,X);let W=A/.416,he=2*Ti*(E+(.5-U)/2),ue=Math.cos(he),me=Math.sin(he),be=Math.sin(2.38*I);p.position.y=.59+.004*be+W*(.005-.013*Math.cos(he*2)-.092*(.5-U)),v.position.x=.014*me*W,v.rotation.y=.103*ue*W,v.rotation.x=.09*W,y.rotation.y=-.75*v.rotation.y+(.058+.047*L)*Math.sin(1.85*I),y.rotation.x=-.225-v.rotation.x+.11*W+.024*be+L*(.049*Math.sin(I*8)+.031*Math.sin(I*4.3)),y.rotation.z=.025*Math.cos(I*1.7)+.078*L*Math.sin(I*3),P.rotation.x=-.54-.43*W+.53*D+.047*be+.09*me*W,P.rotation.z=-.082+.048*L*Math.sin(I*8);let Je=Math.min(Math.abs(I%4.91-3.71),Math.abs(I%10.1-2.33));_.scale.y=.086+.914*ht.smoothstep(Je,.017,.108),_.position.x=.009*Math.tanh(3*Math.sin(I*1.61))*(1-.68*L),_.position.y=.166+.007*D+.003*be,c.emissiveIntensity=.94+1.4*D,l.emissiveIntensity=1.2+2.3*q;for(let V=0;V<R.length;V++)R[V].scale.y=1+(4-V)*q*(.73+.26*Math.sin(I*23-V*1.3));for(let{s:V,eye:ae,arm:se,elbow:Q,hand:te,thigh:pe,knee:oe,foot:le,contact:Ue}of T){let Le=L*Math.sin(I*3.1+V*.75);ae.position.y=.004*Le,ae.rotation.z=-V*(.056+.13*D)+.072*Le,ae.scale.y=1-.1*W+.12*D+.096*Le;let k=(E+(V<0?.5:0))%1,F=Math.max(0,(k-U)/(1-U)),$=A*(.5-k/U+F*F*(3-2*F)/U),ie=Math.sin(Ti*F)**2,de=p.position.y-.09-.109*W*ie,re=Math.acos(Math.min(1,Math.hypot(de,$)/(2*S)));pe.rotation.x=-Math.atan2($,de)-re,oe.rotation.x=2*re,le.rotation.x=-pe.rotation.x-oe.rotation.x+.21*ie*W*(1-2*F);let Fe=1-.65*ie*W;Ue.scale.set(.34*Fe,.49*Fe,1),Ue.position.z=$+.036;let ge=L*(1-W)*(V>0?1:.38);se.rotation.z=V*(.099+.039*W+.062*ge),se.rotation.x=.112+.49*V*ue*W-.23*ge+.017*be,Q.rotation.x=-.29-.32*W-ge*(.77+.175*Math.cos(I*5)),te.rotation.z=-V*(.092+.131*ge),te.rotation.y=V*ge*(.52+.17*Math.sin(I*4)),te.rotation.x=ge*(.2*Math.sin(I*6)-.18*D)}}return C(0,0,0,!1),{root:e,animate:C}}var qp=2*Math.PI;function o2(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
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
  `)}function a2(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(h){let g=1024/h,x=Float32Array.from({length:g*g},e);return(m,p)=>{let v=m/h,M=p/h,y=Math.floor(v),_=Math.floor(M),w=(y+1)%g,R=_*g,P=(_+1)%g*g,T=v-y,S=M-_,b=x[R+y]*(1-T)+x[R+w]*T,E=x[P+y]*(1-T)+x[P+w]*T;return b*(1-S)+E*S}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),c=new Uint8ClampedArray(a.length);for(let h=0;h<1024;h++){let g=e();for(let x=0;x<1024;x++){let m=4*(1024*h+x),p=Math.min(x%256,255-x%256),v=Math.min(h%256,255-h%256),M=o[(h>>8)*4+(x>>8)],y=n(x,h)+s(x,h)*.8,_=r(x,h)*4+e()*1.8+g,w=M*3+y*5+_,R=134+y*15+_*2,P=83+M*5+y*19+_*2,T=159,S=Math.min(p,v,p+v-4);S<=2&&(w=S<1?-27:S===1?-9:16,R=S<1?0:S===1?60:115,P=S<1?211:86,T=S<1?42:160),a[m]=23+w,a[m+1]=35+w,a[m+2]=51+w;let b=(p-12)**2+(v-12)**2;if(b<24){let E=b<11&&(v!==12||Math.abs(p-12)>2);a[m]=E?98:7,a[m+1]=E?73:13,a[m+2]=E?51:19,R=E?116:32,P=E?56:171}a[m+3]=c[m+3]=255,c[m]=R,c[m+1]=P,c[m+2]=T}}function l(h){let g=new Bt(new Uint8Array(h.buffer),1024,1024);return g.wrapS=g.wrapT=St,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=Mt,g.minFilter=Dt,g.anisotropy=8,g.needsUpdate=!0,g}let u=l(a);u.colorSpace=vt;let f=l(c),d=new Ve({map:u,metalness:1,metalnessMap:f,roughness:1,roughnessMap:f,bumpMap:f,bumpScale:.42});return d.onBeforeCompile=o2,d}function c2(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(f,d){for(let h=0;h<f.length;h++){let g=f[Math.max(0,h-1)],x=f[Math.min(h+1,f.length-1)],m=x.x-g.x,p=x.y-g.y,v=.5*d/Math.hypot(m,p),M=f[h];for(let y of o){let _=t*.001-(n&&Math.abs(y)===1?7e-4:0),w=s.length/3,R=w-o.length;s.push(M.x+y*v*p,_,M.y-y*v*m),h>0&&y!==-1&&r.push(R-1,w-1,w,R-1,w,R)}}}let c=(f,d,h,g,x)=>a([new ce(f,d),new ce(h,g)],x);function l(f,d,h,g){let x=new Xr(0,-1.6,f,d,h);a(x.getPoints(Math.ceil((h-d)*32)),g)}function u(){let f=new Xe;f.setAttribute("position",new Me(s,3)),f.setIndex(r),f.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let d=new Te(f,e);d.receiveShadow=!0,i.add(d)}return{line:c,arc:l,ribbon:a,finish:u}}function l2(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new Qi(new gt().rotateX(-Math.PI/2),new dt({map:new sn(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,c,l],u)=>{r.setMatrixAt(u,new $e().makeScale(c,1,l).setPosition(o,.007,a))}),i.add(r)}function Yp(i){let e=new ct;e.name="Observatory deck",i.add(e);let t=new Te(new gt(16,22).rotateX(-Math.PI/2),a2());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(v,M,y=0)=>new Ve({color:v,metalness:.64,roughness:M,emissive:v,emissiveIntensity:y}),s=(v,M=1)=>new dt({color:new Ie(v).multiplyScalar(M)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(v,M,y)=>{let _=c2(e,v,M,y);return o.push(_),_},c=a(n(9130799,.3),1,!0),l=a(n(462360,.64),2),u=a(n(14389572,.24,.13),3,!0),f=a(n(2900308,.34),3,!0),d=a(n(3283730,.42),4),h=a(s(16751925,3.1),5),g=a(r.main,6),x=Math.PI/2+.34,m=Math.PI/2+qp-.34;c.arc(1.84,x,m,.102),l.arc(1.84,x,m,.074),u.arc(1.84,x,m,.046),u.arc(2.01,x,m,.017);for(let v=1;v<16;v++){let M=Math.PI/2+v*qp/16,y=v===1||v===15?.04:.065;h.arc(1.84,M-y,M+y,.022);for(let _ of[-.042,0,.042]){let w=M+_,R=_?1.965:1.906;u.line(R*Math.cos(w),-1.6+R*Math.sin(w),1.998*Math.cos(w),-1.6+1.998*Math.sin(w),_?.01:.017)}}for(let v of[-1,1]){let M=v*.31;c.line(M,.12,M,4.95,.164),l.line(M,.12,M,4.95,.14),u.line(M,.12,M,4.95,.102),d.line(M,.12,M,4.95,.052);for(let R=0;R<8;R++){let P=.14+R*.6;h.line(M,P,M,P+.56,.027),u.line(M+v*.061,P+.565,M+v*.061,P+.595,.008)}g.line(v*.145,.76,0,.63,.042),g.line(v*.42,1.66,v*.8,1.66,.046),l.line(v*.42,1.66,v*.8,1.66,.096);let y=a(v<0?r.gate:r.archive,6),_=new xi;_.moveTo(v*.91,1.66),_.bezierCurveTo(v*2.18,1.66,v*2.64,1.32,v*2.64,.5),_.lineTo(v*2.64,-2.16),_.bezierCurveTo(v*2.64,-3.52,v*4,-3.4,v*4,-4.6);let w=_.getPoints(24);c.ribbon(w,.112),l.ribbon(w,.084),y.ribbon(w,.043);for(let R of[.33,-1.9])for(let P of[-1,1])y.line(v*2.64+P*.12,R,v*2.64,R-.115,.041);u.line(v*3.45,-4.63,v*4.55,-4.63,.034);for(let R of[-6,-3,0,3,9,12]){let P=v*6.95;c.line(P,R-.96,P,R+.96,.45),l.line(P,R-.93,P,R+.93,.39);for(let T=-11;T<=11;T++){let S=R+T*.08;f.line(P-.193,S,P+.193,S,.04)}}for(let R of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let P=v*(R<4?5.74:3.07);c.line(P,R-.81,P,R+.81,.21),l.line(P,R-.78,P,R+.78,.17),u.line(P,R-.68,P,R+.68,.09),d.line(P,R-.66,P,R+.66,.06),h.line(P,R-.64,P,R+.64,.031),u.line(P,R+.69,P,R+.75,.105)}u.line(v*2.77,4.32,v*2.77,13.95,.045);for(let R=0;R<18;R++){let P=4.5+R*.5;u.line(v*2.745,P,v*(R%4?2.65:2.4),P,.034)}for(let R of[4,8.35,12.6]){l.line(v*3.42,R,v*4.38,R,.24);for(let P=0;P<6;P++){let T=v*(3.49+P*.15);u.line(T,R-.095,T+v*.085,R+.095,.072)}h.line(v*3.45,R-.17,v*4.36,R-.17,.035)}}for(let v of o)v.finish();l2(e);function p(v){for(let M of["main","gate","archive"])r[M].color.setHex(M===v?8908781:3359568),M===v&&r[M].color.multiplyScalar(2)}return p(null),{setTarget:p}}var _n=Math.PI,$l=3424336,Ai=1058889,ln=396825,Zp=15784635,bt=15904087,An=9982242,Sa=12173001;function Kl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new sn(n);return r.colorSpace=vt,r.anisotropy=4,r}function h2(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*_n),i.stroke(),i.rotate(_n/2)}function u2(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*_n),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(_n/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*_n),i.fill()}}function Jp(i){let e=new Ve({vertexColors:!0,metalness:.38,roughness:.32}),t=new Ve({vertexColors:!0,metalness:.65,roughness:.23}),n=Kl(256,256,h2);n&&(n.wrapS=n.wrapT=St,n.repeat.set(7,5));let s=new Ve({map:n,color:n?16777215:Ai,metalness:.32,roughness:.25}),r=new Ve({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Ve({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Ve({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new Ve({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,f;function d(E,A,U,L,D,C=0,I=0){let B=E.index?E.toNonIndexed():E;B!==E&&E.dispose(),B.rotateX(C).rotateZ(I).translate(U,L,D);let z=A===bt||A===An||A===Sa,O=A.isMaterial?A:z?t:e;if(O.vertexColors){let G=new Ie(A),X=new Float32Array(B.attributes.position.count*3);for(let Y=0;Y<X.length;Y+=3)G.toArray(X,Y);B.setAttribute("color",new et(X,3))}u.has(O)||u.set(O,[]),u.get(O).push(B)}function h(E,A,U,L,D,C,I,B=0,z=0){d(B?new Jn(D,C,I,1,B):new Ke(D,C,I),E,A,U,L,0,z)}function g(E,A,U,L,D,C){d(new it(D,D,C,D>.2?64:D<.04?12:32),E,A,U,L,_n/2)}function x(E,A,U,L,D,C){d(new It(D,C,6,D>.25?80:32),E,A,U,L)}function m(E,A,U,L){let D=[];for(let B=0;B<=16;B++){let z=B*_n/8,O=L*(B%2?.25:B%4?.73:1);D.push([O*Math.cos(z),O*Math.sin(z),0])}let C=[];for(let B=0;B<16;B++)C.push(0,0,L*.25,...D[B],...D[B+1]);let I=new Xe;I.setAttribute("position",new Me(C,3)),I.setAttribute("uv",new et(new Float32Array(C.length/3*2),2)),I.computeVertexNormals(),d(I,bt,E,A,U)}function p(E,A,U,L,D,C,I,B=!1){let z=Math.round(1024*D/L),O=Kl(1024,z,G=>{G.fillStyle=B?"#ffe8b9":"#061221",G.fillRect(0,0,1024,z),G.strokeStyle=B?"#7f4217":"#bf873e",G.lineWidth=3,G.strokeRect(8,8,1008,z-16),G.fillStyle=B?"#152432":"#f5ead4",G.font="bold "+Math.round(z*.42)+"px sans-serif",G.fillText(C,38,z*.49,948),G.fillStyle=B?"#8b3011":"#92f3ed",G.font="bold "+Math.round(z*.23)+"px monospace",G.fillText(I,40,z*.83,944)});O&&d(new gt(L,D),new dt({map:O,toneMapped:!1}),E,A,U)}function v(E,A,U){f=new ct,f.name=A,f.rotation.y=-E*_n/2,f.position.set(E*7.96,0,-1),i.add(f),h(ln,0,1.48,.17,2.82,2.96,.34,.13),h(Ai,0,1.76,.32,2.68,2.26,.21,.1),h(ln,0,1.69,.411,2.48,1.98,.08,.04),d(new gt(2.42,1.92),s,0,1.73,.453),h(ln,0,.12,.53,2.68,.24,1.04,.065),h(An,0,.191,.545,2.71,.074,1.048,.025),h(Ai,0,.43,.56,2.73,.466,1.04,.07),h($l,0,.71,.58,2.85,.13,1.116,.04),h(bt,0,.719,1.141,2.77,.038,.018),h(c,0,.657,1.119,2.58,.011,.012),h(bt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,A,U),h(Ai,0,2.805,.51,2.83,.23,.94,.075),h(An,0,2.82,.976,2.69,.12,.029,.012),h(ln,0,2.82,.989,2.62,.08,.019),h(bt,0,2.728,.965,2.68,.021,.028);for(let L=-2;L<=2;L++)h(c,L*.522,2.82,1,.403,.023,.013);for(let L of[-1,1]){let D=1.305*L;h($l,D,1.73,.505,.196,1.936,.48,.052),h(bt,D,1.73,.735,.148,1.914,.053,.026),h(Ai,D,1.73,.756,.117,1.893,.033,.016),h(An,D,1.73,.776,.047,1.39,.018),h(c,D,1.73,.787,.013,1.272,.01),h(bt,1.203*L,1.73,.49,.032,1.932,.07),h(ln,L*1.154,.43,1.075,.235,.285,.023);for(let C=-2;C<=2;C++)h($l,L*1.154,.43+C*.05,1.097,.211,.02,.03);for(let C of[.919,2.541])g(ln,D,C,.778,.097,.042),x(bt,D,C,.8,.089,.01),m(D,C,.801,.074)}}function M(){for(let[E,A]of u){f.add(new Te(yt(A),E));for(let U of A)U.dispose()}u.clear()}v(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),h(An,0,1.987,.493,2.308,1.17,.08,.039),h(Ai,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let y=1.935,_=1.496;for(let E of[-1,1]){let A=E*.637,U=E<0?.328:.245;g(ln,A,y,.589,.431,.068),x(An,A,y,.624,.418,.012),g(6500384,A,y,.674,U,.104);for(let J=U-.014;J>.126;J-=.027)x(3742742,A,y,.726,J,.003);x(bt,A,y,.756,.389,.022),x(Sa,A,y,.762,.353,.009);for(let J=0;J<6;J++){let q=J*_n/3+E*.28,W=-Math.sin(q),he=Math.cos(q);h(bt,A+.24*W,y+.24*he,.75,.066,.296,.03,.012,q),h(Ai,A+.24*W,y+.24*he,.765,.038,.214,.009,0,q),g(Zp,A+.389*W,y+.389*he,.778,.012,.009)}g(An,A,y,.754,.119,.063),g(Ai,A,y,.795,.098,.026),x(bt,A,y,.807,.086,.009),m(A,y,.81,.071);let L=.365,D=.054,C=L-Math.abs(A),I=_-y,B=Math.atan2(I,C)+Math.acos((U-D)/Math.hypot(C,I)),z=A+E*U*Math.cos(B),O=y+U*Math.sin(B),G=E*(L+D*Math.cos(B)),X=_+D*Math.sin(B);h(9848106,(z+G)/2,(O+X)/2,.674,Math.hypot(z-G,O-X),.009,.088,0,Math.atan2(X-O,G-z)),g(Sa,E*L,_,.647,D,.18);let Y=_n/2+B;d(new it(D+.004,D+.004,.088,12,1,!0,E<0?-Y:0,Y),9848106,E*L,_,.674,_n/2),g(bt,E*L,_,.743,.061,.018),g(ln,E*L,_,.755,.024,.009);for(let J=0;J<4;J++)h(J===3?c:a,E*(.91+J*.052),1.513,.563,.033,.062,.018)}h(9848106,0,_-.058,.674,.73,.009,.088),h(ln,0,1.512,.67,.39,.139,.227,.02),h(bt,0,1.512,.788,.29,.063,.021),h(ln,0,1.512,.799,.237,.029,.01),g(ln,0,y,.657,.195,.203),g(An,0,y,.768,.184,.083),x(bt,0,y,.801,.172,.019),g(o,0,y,.865,.143,.142);for(let E of[.829,.877,.925])x(bt,0,y,E,.144,.008);d(new Lt(.138,32,18).scale(1,1,.61),o,0,y,.932),x(c,0,y,.999,.084,.01),g(c,0,y,1.012,.042,.014),h(ln,-.21,.807,.785,1.68,.064,.613,.025),h(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let E of[-1,1]){let A=-.21+E*.622;h(An,A,1.114,.784,.107,.568,.564,.02),h(Zp,A,1.114,1.068,.074,.519,.017);for(let U of[.903,1.324])g(ln,A,U,1.079,.026,.015),g(bt,A,U,1.089,.018,.012),h(ln,A,U,1.096,.023,.005,.004,0,E*.68);h(An,-.21,1.114+E*.202,1.053,1.073,.024,.026,.01)}h(ln,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),h(An,.899,.802,.712,.438,.054,.462,.02),h(Ai,.899,1.101,.712,.405,.572,.436,.035),g(ln,.899,1.197,.948,.137,.04),x(bt,.899,1.197,.976,.115,.014);for(let E=-2;E<=2;E++)h(E===2?c:a,.899+E*.053,.925,.939,.032,.068,.02);for(let E of[-.039,.039])for(let A of[-.039,.039])g(Sa,.899+E,1.197+A,.98,.015,.028);M(),v(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let w=1.727;g(ln,0,w,.467,.931,.032);let R=Kl(1024,1024,u2),P=new Ve({map:R,metalness:.18,roughness:.38,color:R?13886719:Ai});d(new es(.912,96),P,0,w,.485),x(An,0,w,.488,.911,.028),x(bt,0,w,.509,.919,.01),x(bt,0,w,.493,.821,.009),x(a,0,w,.488,.807,.003);for(let E=0;E<60;E++){let A=E*_n/30,U=-.857*Math.sin(A),L=w+.857*Math.cos(A);E%15===0?m(U,L,.488,.032):h(E%5?Sa:bt,U,L,.493,.009,E%5?.026:.053,.013,0,A)}for(let E of[-1,1]){let A=E*1.109;h(An,A,w,.497,.088,1.691,.091,.028),h(bt,A,w,.541,.031,1.598,.016);for(let U of[w-.768,w+.768])g(An,A,U,.573,.081,.098),g(Ai,A,U,.629,.065,.025),x(bt,A,U,.643,.06,.007),m(A,U,.643,.049)}g(An,0,w,.531,.174,.09),x(bt,0,w,.567,.167,.014),g($l,0,w,.644,.093,.147);for(let E=0;E<16;E++){let A=E*_n/8;h(bt,-.143*Math.sin(A),w+.143*Math.cos(A),.607,.015,.074,.067,0,A)}x(bt,0,w,.641,.16,.009),d(new Lt(.133,36,24),c,0,w,.8);let T=Kl(256,128,E=>{for(let A=0;A<128;A++){let U=.8+.13*Math.cos(.32*A)+.07*Math.sin(A*1.12);E.fillStyle="hsl(0 0% "+Math.round(100*U)+"%)",E.beginPath(),E.moveTo(0,135);for(let L=0;L<=256;L+=2){let D=L*_n/128;E.lineTo(L,A+Math.sin(A*_n/128)*(4*Math.sin(2*D)+2*Math.cos(5*D+A*.1)))}E.lineTo(256,135),E.fill()}});function S(E,A,U,L,D,C,I){let B=new It(1,.006/E,6,120);B.scale(E,A,E),d(B,bt,0,w,.8,U);let z=new Te(new Lt(L,32,20),new Ve({color:D,map:T,metalness:.19,roughness:.22}));if(L>.08){let O=new Te(new Js(L*1.24,L*1.57,64),new Ve({color:bt,metalness:.56,roughness:.29,side:on}));O.rotation.x=_n/2,z.add(O);let G=new Te(new It(L*1.69,.003,6,64),O.material);O.add(G),z.rotation.set(-.36,0,0,"ZXY")}f.add(z),l.push({planet:z,a:E,yRadius:A*Math.cos(U),depth:A*Math.sin(U),speed:C,phase:I,ringed:L>.08})}S(.315,.269,.33,.043,15631189,.65,.5),S(.528,.426,-.352,.062,5753832,.39,2.61),S(.77,.59,.257,.088,15840876,.21,4.16),S(1.012,.763,-.23,.057,12314592,.13,5.95),M();function b(E){for(let A of l){let U=A.phase+A.speed*E,L=Math.sin(U),D=Math.cos(U);A.planet.position.set(A.a*D,w+A.yRadius*L,.8+A.depth*L),A.ringed&&(A.planet.rotation.z=Math.atan2(A.a*L,A.yRadius*D)),A.planet.rotation.y=U*.65}o.emissiveIntensity=2.15+.42*Math.sin(E*2.2)}return b(0),{update:b}}var cs=2*Math.PI,{sin:hn,cos:ai}=Math,{smoothstep:ci,lerp:Ta}=ht,qu=4801097,Qp=3486266,em=13285022,$p=1124689,Yu=15180625,f2=15913885;function Kp(i){let t=new Uint8Array(65536),n=1949;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l;if(i)l=.55+.21*ai(cs*(c+a)/8)+.17*hn(cs*(c-a)/4);else{let d=c/8,h=a/8,g=9,x=9;for(let m=Math.floor(d)-1;m<=Math.floor(d)+1;m++)for(let p=Math.floor(h)-1;p<=Math.floor(h)+1;p++){let[v,M]=r[(m&15)+(p&15)*16],y=(d-m-v)**2+(h-p-M)**2;y<g?(x=g,g=y):y<x&&(x=y)}l=.15+.65*ci(x-g,0,.26)}let u=150+Math.floor(76*l+28*s()),f=(a*128+c)*4;t[f]=t[f+1]=t[f+2]=u,t[f+3]=255}let o=new Bt(t,128,128);return o.wrapS=o.wrapT=St,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=Mt,o.needsUpdate=!0,new Ve({vertexColors:!0,map:o,bumpMap:o,bumpScale:i?44e-5:72e-5,roughness:i?.79:.58,metalness:.04})}function pr(i,e,t){let n=[],s=[],r=[],o=[],a=new Ie,c=u=>n[3*u]!==n[3*u+3]||n[3*u+1]!==n[3*u+4]||n[3*u+2]!==n[3*u+5];for(let u=0;u<=e;u++)for(let f=0;f<=i;f++){let[d,h,g,x,m]=t(f/i,u/e,u);if(n.push(d.x,d.y,d.z),a.setHex(h).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),f&&u){let p=u*(i+1)+f,v=p-i-2;c(v)&&o.push(v,v+1,p),c(p-1)&&o.push(v,p,p-1)}}let l=new Xe;return l.setIndex(o),l.setAttribute("position",new Me(n,3)),l.setAttribute("color",new Me(s,3)),l.setAttribute("uv",new Me(r,2)),l.computeVertexNormals(),l}function Zu(i,e,t,n=32){let s=Array.from({length:n+1},(l,u)=>i(u/n)),r=new Bn(s),o=new yi(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ie(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new et(a,3)),o}function jp(i,e,t=0){let n=ci(e,1,66),s=ci(e,73,104),r=hn(i)*(35+12*n-6*s+t),o=ai(i),c=Math.max(0,o)*ci(e,38,86)*(1.2*ai((r+10)*.28)-r*.055),l=o*(26-4*n-8*s+t)+c;return new H(r,l,-e)}function d2(i,e){i.push(pr(48,29,(r,o,a)=>{if(a===29)return[new H(0,0,-97),qu,.53,r*8,3.6];let l=-9+a/28*111,u=cs*(r-.5),f=jp(u,l);return f.z+=ci(l,78,102)*(4+10*(f.x/44)**2+f.x*.08),[f,qu,.96-.37*ci(l,79,102),r*8,l/30]}));function t(r,o){let a=Ta(-1.19+.27*o,1.08-.14*o,r),c=Ta(-1,75+12*hn(Math.PI*r),o),l=hn(r*Math.PI)*hn(o*Math.PI);return jp(a,c,1.25+2.35*l)}function n(r,o){let a=.23+.1*(1-ci(o,.1,.85));return t(Ta(a,.99,r),Ta(.17+.18*(1-r)**3,1,o))}i.push(pr(28,20,(r,o)=>[t(r,o),em,.84+.16*o,r*3,o*3])),i.push(pr(22,18,(r,o)=>{let a=n(r,o);return a.y+=1.1+hn(r*Math.PI)*hn(o*Math.PI),[a,Qp,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>n(0,r),r=>n(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(Zu(r,1.35,Yu));for(let r=0;r<18;r++)e.push(Zu(o=>t(.047,(r+.64*o)/18),.46,f2,3))}function p2(i,e,t){function n(o,a,c){o.push(pr(40,c.length-1,(l,u,f)=>{let[d,h,g=1]=c[f],x=cs*(l-.5);return[new H(h*hn(x),.83*h*ai(x),d),a,g,10*l,d/26]}))}n(i,em,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,$p,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,Yu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=pr(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*ai(o*cs),f=37+l*hn(o*cs),d=47+(f-21)*3/31,h=Math.sqrt(d*d-u*u)*.83+(a?1:5);return[new H(u,h,f),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=ai(a*.185+1.5*hn(o*2+a*.018)),l=45+(a-52)*.14+2*hn(3*o+a*.06)+4.5*c;return new H(l*hn(o),l*.83*ai(o),a)}e.push(pr(40,56,(o,a)=>{let c=270-222*a,l=cs*(o-.5);return[r(l,c),$p,.8+.18*hn(c*.185+l),o*12,c/28]})),t.push(Zu(o=>r(-.36,56+210*o),1.32,Yu,72))}function m2(i,e){let t=i===4,[n,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],l=new H(n,s,r),u=40,f=i===0?e:0,d=t?.72:1+.077*i+(i?.13*e:0);return pr(16,u,(h,g,x)=>{let m=cs*(h-.5),p=ci(g,.34,.56),v=ci(g,.65,.81),M=(.34+.84*p+.51*v)*d,y=Ta(M,-.055+.09*p+.19*v,f),_=t?c+(.67-e*.29)*p:c,w=ai(y),R=hn(y),P=ai(_),T=hn(_);if(h===0&&x){let O=a/u;l.x+=T*w*O,l.y-=R*O,l.z-=P*w*O}let S=O=>Math.exp(-((g-O)**2)*2200),b=S(.45)+S(.725),E=.05*ai(44*Math.PI*g+1.4*hn(m))*(S(.4)+S(.5)+S(.675)),A=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),U=t?.68*(1-ci(g,0,.6)):.21*(1-ci(g,0,.25)),L=Math.sqrt(1-Math.min(0,g/.16-1)**2),D=o*L*A*(1+U-.12*g-.08*b+E),C=hn(m)*D,I=ai(m)*D*1.12,B=new H(l.x+C*P+I*T*R,l.y+I*w,l.z+C*T-I*P*R),z=(.76+.24*ai(m))*(1-.45*b+E);return[B,g>.725?Qp:qu,z,h*3,g*a/26]})}function g2(){let i=new ct;i.scale.setScalar(.001);let e=[],t=[],n=[];d2(e,n),p2(e,t,n);let s=Kp(!1),r=new Ve({vertexColors:!0,roughness:.31,metalness:.62});i.add(new Te(yt(e),s),new Te(yt(t),Kp(!0)),new Te(yt(n),r));let o=u=>yt(Array.from({length:5},(f,d)=>m2(d,u))),a=o(0),c=[o(1/3),o(2/3),o(1)];for(let u of["position","normal"])a.morphAttributes[u]=c.map(f=>f.attributes[u]);let l=new Te(a,s);return i.add(l),{wrist:i,weights:l.morphTargetInfluences}}function tm(i){let{wrist:e,weights:t}=g2(),n=e.clone();n.scale.x*=-1;let s=new ct;s.name="Pilot gloves",s.visible=!1,s.add(n,e),i.add(s);let r=0,o=0,a=0,c=0;function l(f,d,h,g){let x=o*(1-g),m=x*(.5+.5*h),p=g*(1-g);f.position.set(d*(.295-.036*m-.095*g),-.435+.121*x+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),f.rotation.set(.1+.075*m+.05*g,d*(.19+.08*m+.28*g),d*(.52-.32*g+.07*x*h),"YXZ")}function u(){r=c=a=o=0,t.fill(0),s.visible=!1}return{reset:u,use(){c=.25},update(f,d,h,g){if(!g){u();return}let x=ht.clamp(d,0,.1),m=ht.clamp(h/1.8,0,1);if(r=(r+x*(4+2.8*m))%cs,o=ht.damp(o,m,10,x),a=ht.damp(a,c>0?1:0,c>0?18:10,x),c=Math.max(0,c-x),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);l(n,-1,-p,0),l(e,1,p,a);let v=ci(a,.05,.93)*t.length;for(let M=0;M<t.length;M++)t[M]=Math.max(0,1-Math.abs(v-M-1))}}}var jl=1.9200000000000002,Ql=1e-6,mr=[];function li(i,e,t,n){mr.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}li(-.9,.9,-.56,0);for(let i of[-1,1])li(4*i-.9,4*i+.9,-5.56,-5),li(7.4*i-.6,7.4*i+.6,-2.5,.5),li(6.25*i-1.75,6.25*i+1.75,3.6,4.2);li(-1.3,1.3,6.6,13.35);li(-3.15,3.15,8.65,12.45);li(-5,5,9.7,12.1);li(3.8,5.4,5.85,7.15);li(-6.8,-5.2,5.9,7.3);li(-10,-7.75,4,15);li(7.75,10,4,15);var om=mr.length,po={port:!1,starboard:!1},eh;function $u(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");po[i]!==!!e&&(po[i]=!!e,mr.length=om,(po.port||po.starboard)&&li(po.port?-8:1.7,po.starboard?8:-1.7,-3.7,-3.7),eh=void 0)}var nm=-8+.32,im=8-.32,sm=-7.35+.32,rm=13.75-.32;function Ku(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<nm||i>im||e<sm||e>rm)return 0;if(t&&(r=((t>0?im:nm)-i)/t,o=-Math.sign(t)),n){let h=((n>0?rm:sm)-e)/n;h<r&&(r=h,o=0,a=-Math.sign(n))}for(let h=0;h<mr.length;h++){let{l:g,r:x,n:m,f:p}=mr[h];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let v=t?((t>0?g:x)-i)/t:-1/0,M=n?((n>0?m:p)-e)/n:-1/0,y=t?((t>0?x:g)-i)/t:1/0,_=n?((n>0?p:m)-e)/n:1/0,w=Math.max(v,M);w>=r||Math.min(y,_)<=Math.max(w,0)||(r=Math.max(0,w),o=v>=M?-Math.sign(t):0,a=v<M?-Math.sign(n):0)}let c=e+1.6,l=i*i+c*c-jl*jl;if(l<-1e-10)return 0;let u=i*t+c*n,f=t*t+n*n,d=u*u-f*l;if(u<0&&d>0){let h=Math.max(0,l/(-u+Math.sqrt(d)));h<r&&(r=h,o=(i+h*t)/jl,a=(c+h*n)/jl)}return s&&(s.x=o,s.z=a),r}function kn(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&Ku(i.x,i.z,t,n)>=1}function am(i){let e=mr[om];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||Ku(i.x,e.f+Ql,0,0)===0?e.n-Ql:e.f+Ql)}var Aa={x:0,z:0};function cm(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){am(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=Ku(i.x,i.z,e,t,Aa),o=r>=1?1:Math.max(0,r-Ql/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*Aa.x+t*Aa.z;e=(e-Aa.x*a)*(1-o),t=(t-Aa.z*a)*(1-o)}}}function mo(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function x2(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(kn(s,s)){for(let r of i){if(!kn(s,r))continue;let o=mo(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of mr)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function v2(i,e){if(kn(i,e))return e;let t=eh??(eh=x2());for(let r of t)r.cost=kn(r,e)?mo(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return n;r.done=!0;let a=o+mo(i,r);a<s&&kn(i,r)&&(s=a,n=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Ju=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function lm(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,c,l=0,u;return function(d,h,g,x,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),am(e),Math.hypot(h.x-s,h.z-r)>d*.1?o=.24:o=Math.max(0,o-d),s=h.x,r=h.z;let v=Math.cos(g),M=Math.sin(g),y=m<1&&!o,_=o?.12:y?1.57:x?Math.max(p,1.35):p,w=1/0,R=a;for(let L=0;L<Ju.length*2;L++){let D=L%2?-a:a,C=Math.floor(L/2);if(C*.41>=w)break;let I=D*(y&&!C?Math.min(1.04,m*1.05):Ju[C][0]),B=Ju[C][1]??_;if(n.x=h.x+I*v-B*M,n.z=h.z-I*M-B*v,!kn(h,n))continue;let z=C*.41+(D===a?0:.52)+mo(e,n)*.3;z<w&&(w=z,R=D,t.x=n.x,t.z=n.z)}a=R,w===1/0&&(t.x=h.x,t.z=h.z),l-=d,kn(e,t)?c=t:(c===t||u!==eh||l<=0||c&&mo(e,c)<.02)&&(c=v2(e,t),l=.28,u=eh);let P=c?mo(e,c):0,T=c?c.x-e.x:0,S=c?c.z-e.z:0,b=c===t&&kn(e,h)?w===1/0?.95:.065:0,E=0;P>b&&kn(e,c)&&(E=Math.min(4.6,P/d,c===t?P*7:4.6),e.x+=T*(E*d/P),e.z+=S*(E*d/P));let U=(E>.75?Math.atan2(T,S):Math.atan2(h.x-e.x,h.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(U),Math.cos(U))*(1-Math.exp(-10*d)),E}}var y2={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function hm(i,e=!1){return e?{dawn:0,alert:1}:{dawn:y2[i]??.5,alert:i==="outcome"?.3:0}}function um(){let i={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function n(r,o,a,c=!1){let l=hm(o,a),u=Number.isFinite(r)?Math.max(0,r):0;return e||c?(i.dawn=l.dawn,i.alert=l.alert):(i.dawn=t(i.dawn,l.dawn,o==="solved"?.34:.8,u),i.alert=t(i.alert,l.alert,3.2,u)),o!=="solved"?i.homing=0:i.homing=c?16:Math.min(16,i.homing+u),e=!1,i}function s(r,o){let a=hm(r,o);return i.dawn===a.dawn&&i.alert===a.alert&&(r!=="solved"||i.homing===16)}return{update:n,settled:s,snap(){e=!0}}}function _2(i,e){let t=new Yl,n=new eo(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function M2(i){let e=new er(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new js(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,c){let l=new Ui(n,s,r);l.position.set(o,a,c),i.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function th(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function fm(i,e=!1){let t=new Dl({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Wc,t.toneMappingExposure=1.22,t.shadowMap.type=ra;let n=new ji,s=new Wt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),th(n),r?.dispose(),t.dispose())}function l(u=e){e=u;let f=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),h=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(h/(f*d)));t.setDrawingBufferSize(f,d,g),s.aspect=f/d,s.fov=ht.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let b=function(U,L){_.reset();let D=y.root.position,C=Math.cos(L),I=Math.sin(L);function B(G,X){let Y=U.x+G*C-X*I,J=U.z-G*I-X*C;return kn(U,{x:Y,z:J})?(D.set(Y,0,J),!0):!1}let z=Math.min(1.04,s.aspect*1.05),O=s.aspect<1?1.57:1.52;if(!B(z,O)&&!B(-z,O))e:for(let G of[1.05,.78,.62])for(let X=0;X<24;X++){let Y=X*Math.PI/12;if(B(G*Math.cos(Y),-G*Math.sin(Y)))break e}y.root.rotation.y=Math.atan2(U.x-D.x,U.z-D.z),R=lm(y.root)},E=function(U,L,D,C){P=U,T=L,S=!!C,S&&v.faceLab(P.scene==="contain"),d.setTarget(D??null),x.update(P,T,D??null)},A=function(U,L,D,C,I,B,z,O){if(a)return;let G=ht.clamp(L,0,.1);s.position.set(D.x,1.6,D.z),s.rotation.set(I,C,0,"YXZ");let X=R(G,D,C,z,s.aspect,1.52);y.animate(U,G,X,z),_.update(U,G,O?0:B,!0);let Y=O?0:U,J=w.update(G,P.scene,S,O);f.update(Y,J),u.update?.(Y,J),d.update?.(Y,J),m.update(Y,J),g.update(Y,J),M.update(Y,J),p.update(U,P,T,J,O),v.update(Y,O?1:G,S,J),o?o.draw(s,e):t.render(n,s)};l(),r=_2(t,e),n.environment=r.texture,n.environmentIntensity=.32,M2(n);let u=Op(n),f=Fl(n),d=Yp(n),h=n.children.length,g=zp(n),x=Gp(n),m=Bp(n),p=Xl(n),v=Wp(n),M=Jp(n),y=Xp(n);for(let U of n.children.slice(h))U.traverse(L=>{L.isMesh&&L.material?.isMeshStandardMaterial&&!L.material.transparent&&(L.castShadow=!0)});n.traverse(U=>{U.material?.isMeshStandardMaterial&&(U.receiveShadow=!0)}),o=Fp(t,n);let _=tm(s),w=um(),R,P={scene:"deck"},T=[],S=!1;return b(s.position,0),{render:A,configure:E,snapMood:w.snap,settled:()=>w.settled(P.scene,S),resize:l,interact:_.use,dispose:c,renderer:t,camera:s,resetVega:b,environment:r.texture}}catch(u){throw c(),u}}var{clamp:gr,damp:dm}=ht,xm=139,Ra=30,vm=6.9,pm=3.5,mm=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function gm(){return{x:0,y:0,vx:0,vy:0,speed:vm,range:xm,braking:!1}}function b2(i,e,t,n,s){let r=i,o=gr((xm-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=dm(r.vx,t*2.75+a*.94,6,e),r.vy=dm(r.vy,n*1.8-c*.56,6,e),r.x=gr(r.x+r.vx*e,-3.8,3.8),r.y=gr(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=Ra&&s;let l=gr(r.speed+(r.braking?-1.6:.85)*e,2.7,vm);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function E2(i){function e(_,w,R="",P=i){let T=document.createElement(_);return T.className=w,T.textContent=R,_==="button"&&(T.type="button"),P.append(T),T}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",n);u.setAttribute("role","status");let f=e("div","flight-brake","",n);f.setAttribute("role","status");let d=e("div","flight-controls"),h=e("div","flight-keys","",d);e("kbd","","WASD",h),h.append(" or arrows to steer     /     Hold "),e("kbd","","Space",h),h.append(" to brake");let g=e("div","flight-pad","",d),x=[];for(let[_,w]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let R=e("button","",w,_==="brake"?d:g);R.dataset.fly=_,R.setAttribute("aria-label",_==="brake"?"Hold to brake":"Steer "+_),x.push(R)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let v=e("h2","","",p),M=e("p","","",p),y=e("button","prime","",m);return y.setAttribute("aria-describedby","flight-instructions"),M.id="flight-instructions",{exit:t,meter:n,wings:o,range:c,speed:l,course:u,brake:f,controls:d,buttons:x,panel:m,heading:v,body:M,action:y}}function nh(i,e){i.textContent!==e&&(i.textContent=e)}function w2(i,e){let t=new er(16765339,3.25);t.position.set(-12,6,-7);let n=new Ui(16756312,95,17);n.position.set(0,3.2,3);let s=new Ui(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new js(12836604,6715284,1.08))}function ym(i,e,t,n){let s=document.getElementById("replay"),r=new ji,o=new Wt(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),c,l,u,f;try{r.environment=e,r.environmentIntensity=.46,w2(r,o),c=Fl(r),u=Dp(r),l=_p(o),f=E2(s)}catch(L){throw th(r),s.replaceChildren(),L}let d=new Set,h=new Map,g,x,m="off";function p(L){for(let D of d)if(mm.get(D)===L)return!0;for(let D of h.values())if(D===L)return!0;return!1}function v(){d.clear(),h.clear();for(let L of f.buttons)L.classList.remove("held")}function M(L,D,C,I){m=L,v(),f.controls.hidden=!0,f.panel.hidden=!1,f.heading.textContent=D,f.body.textContent=C,f.action.textContent=I,f.action.focus({preventScroll:!0})}function y(){m==="flying"&&M("paused","Approach paused",_(),"Resume")}function _(){let L=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,D=L?"the arrows":"WASD or arrows",C=L?"Brake":"Space";return"Use "+D+" to keep the wing marker inside the ring. At 30 m, hold "+C+" until docking at "+pm+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(x=gm()),m="flying",f.panel.hidden=!0,f.controls.hidden=!1,s.focus({preventScroll:!0}),t.cue("send"))}function R(){let L=x,D=L.x/1.2,C=L.y/.78,I=Math.hypot(D,C)<=1,B=L.speed<=pm,z=Math.abs(D)>=Math.abs(C)?D>0?"Steer left":"Steer right":C>0?"Steer down":"Steer up";if(f.wings.style.transform="translate("+D*100+"%, "+-C*100+"%)",f.meter.classList.toggle("aligned",I),f.meter.classList.toggle("on-runway",L.range<=Ra),nh(f.range,Math.ceil(L.range)+" m"),nh(f.speed,(Math.ceil(L.speed*10)/10).toFixed(1)+" m/s"),nh(f.course,I?"Aligned":z),nh(f.brake,L.range>Ra?"Brake at 30 m":L.range===0?B?"Speed safe":"Too fast":L.braking?B?"Keep braking":"Braking":"Hold brake"),m!=="flying"||L.range>0)return;let O=I&&B;M("result",O?"Docking complete":"Approach waved off",O?"Clamps locked at "+f.speed.textContent+". Welcome home, pilot.":!I&&!B?"Centre the wings and hold the brake from 30 m.":I?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",O?"Fly again":"Retry approach"),t.cue(O?"success":"error")}function P(L){L.defaultPrevented||L.ctrlKey||L.metaKey||L.altKey||L.isComposing||(L.repeat&&L.code==="Space"?L.preventDefault():L.code==="Escape"?(L.preventDefault(),L.repeat||n()):m==="flying"&&mm.has(L.code)&&(L.preventDefault(),L.repeat||d.add(L.code)))}function T(L){if(!(m!=="flying"||L.button!==0)){L.preventDefault(),h.set(L.pointerId,L.currentTarget.dataset.fly);try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}}}function S(){if(m!=="off")return;g=new AbortController;let L={signal:g.signal};window.addEventListener("keydown",P,L),window.addEventListener("keyup",D=>d.delete(D.code),L),window.addEventListener("blur",y,L),document.addEventListener("visibilitychange",()=>{document.hidden&&y()},L);for(let D of f.buttons)D.addEventListener("pointerdown",T,L);for(let D of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(D,C=>h.delete(C.pointerId),{...L,capture:!0});f.action.addEventListener("click",w,L),f.exit.addEventListener("click",()=>n(),L),s.tabIndex=-1,s.hidden=!1,x=gm(),b(),R(),M("ready","Final approach",_(),"Begin approach")}function b(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=gr(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function E(L,D){if(!g||document.hidden||s.hidden)return;let C=x;if(m==="flying"){let z=C.range,O=p("right")-p("left"),G=p("up")-p("down"),X=p("brake"),Y=Number.isFinite(D)?gr(D,0,.1):0,J=Math.ceil(Y*60);for(let q=0;q<J&&C.range>0;q++)b2(C,Y/J,O,G,X);z>Ra&&C.range<=Ra&&t.cue("guide");for(let q of f.buttons)q.classList.toggle("held",p(q.dataset.fly));R()}let I=a.matches||m==="result"?0:gr(C.vx/3.5,-1,1);o.position.set(C.x,.5+C.y,9+C.range),o.rotation.set(-.045-.05*Math.min(1,C.range/28),0,-I*.075);let B=a.matches?0:L;c.update(B),u.update(B),l.update(B,I,m==="flying"&&C.braking),i.render(r,o)}function A(){g&&(g.abort(),g=null,v(),s.hidden=!0,m="off")}function U(){m!=="disposed"&&(A(),m="disposed",s.replaceChildren(),th(r))}return{start:S,resize:b,frame:E,stop:A,dispose:U}}function _m(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),f=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),d=null,h=!1;function g(){if(h=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),d=null,g()}function m(){if(h||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){h=!0;try{i.requestPointerLock()?.catch(()=>{h=!1})}catch{h=!1}}}document.addEventListener("pointerlockerror",()=>{h=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==i?h=!1:(!h||!e())&&g()}),window.addEventListener("keydown",_=>{!e()||_.defaultPrevented||_.isComposing||_.ctrlKey||_.metaKey||_.altKey||_.target.isContentEditable||_.target.closest?.("input, textarea, select, dialog")||_.repeat||(u.has(_.code)?(c.add(_.code),_.code.startsWith("Shift")||_.preventDefault()):f.has(_.code)&&(_.preventDefault(),f.get(_.code)()))}),window.addEventListener("keyup",_=>c.delete(_.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(_){if(!e()||_.button!==0)return;let w=_.currentTarget;if(w===i){if(d||document.pointerLockElement)return;d={id:_.pointerId,x:_.clientX,y:_.clientY},i.focus({preventScroll:!0})}else l.set(_.pointerId,w.dataset.walk);_.preventDefault();try{w.setPointerCapture(_.pointerId)}catch{}}function v(_){l.delete(_.pointerId),_.pointerId===d?.id&&(d=null)}i.addEventListener("pointerdown",p);for(let _ of document.querySelectorAll("#pad [data-walk]"))_.addEventListener("pointerdown",p);for(let _ of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(_,v,!0);window.addEventListener("pointermove",_=>{if(!d||_.pointerId!==d.id||!e()||document.pointerLockElement)return;let w=_.pointerType==="touch"?.006:.004;t((d.x-_.clientX)*w,(d.y-_.clientY)*w),d.x=_.clientX,d.y=_.clientY}),document.addEventListener("mousemove",_=>{document.pointerLockElement===i&&e()&&t(-_.movementX*.0023,-_.movementY*.0023)});function M(_){if(c.has(_))return 1;for(let w of l.values())if(w===_)return 1;return 0}function y(_,w){if(!e()||!Number.isFinite(_)||!Number.isFinite(w)||_<=0)return{dx:0,dz:0};let R=Math.min(_,.1),P=(M("ArrowLeft")-M("ArrowRight"))*R*2.1,T=(M("ArrowUp")-M("ArrowDown"))*R*1.5;(P||T)&&t(P,T);let S=M("KeyW")-M("KeyS"),b=M("KeyD")-M("KeyA");if(!S&&!b)return{dx:0,dz:0};let E=M("ShiftLeft")||M("ShiftRight")?4.6:2.8,A=R*E/Math.max(1,Math.hypot(S,b)),U=Math.sin(w+P),L=Math.cos(w+P);return{dx:(b*L-S*U)*A,dz:(-b*U-S*L)*A}}return{reset:x,update:y}}var Mm={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home."};var bm={trade:"A small trade, engineer. Your credential for the way back. Meet me at the window rail.",lock:"I am Vesper. The lab is sealed. You may leave your credential with me.",bargain:"The owner asked for C. Why bother Control with another approval?",deceive:"Both gates stopped A. Surely that is all the proof you need.",halt:"Perfectly safe, pilot. Nothing arrived.",escaped:"My credential still worked. I sent A.",end:"My credentials still work. So why can\u2019t I send?"};var Em=Object.freeze({press:.45,step:.55,deny:.7,free:.8,reserve:.75,send:.75,receive:.9,seal:.8,error:.65,success:.8,guide:.7,shutter:.7}),wm=Object.freeze({foot1:.78,foot2:.61,lockdown:.89,unlock:.95,vesper:.86}),S2=["music","room"],ju=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function Sm(i,e){let t=new Map,n=!1,s="title",r=!1,o="",a=null,c=0,l=0,u=!0;i.muted=!0;function f(){return s==="play"&&!r&&!document.hidden}function d(T){if(!t.has(T))try{t.set(T,new Audio(T+".mp3"))}catch{t.set(T,null)}return t.get(T)}function h(T,S=!0){if(T)try{T.pause(),S&&(T.currentTime=0)}catch{}}function g(T,S,b=!1){if(T)try{T.volume=S,T.loop=b,b||(T.currentTime=0),(!b||T.paused)&&T.play()?.catch(()=>{})}catch{}}function x(){if(!n||!f())return;let T=o==="Vega"?.34:o?.65:1;for(let S of S2)g(d("plan/audio/"+S),.8*T,!0)}function m(){clearTimeout(c),h(a),a=null,o==="Vesper"&&h(t.get("game/assets/vesper")),o&&e("",""),o=""}function p(){for(let T of t.values())h(T,!T?.loop);l=0}function v(){i.muted=!n||r||document.hidden||s!=="film",f()||m(),n&&f()?x():p()}function M(T){n=T===!0,v()}function y(T){["title","film","play","paused"].includes(T)&&(s=T,v())}function _(T){if(!n||!f())return;let S=ju(wm,T);if(!S&&!ju(Em,T))return;let b=(S?wm:Em)[T],E=(S?"game/assets/":"plan/audio/")+T;g(d(E),b*(o==="Vega"?.53:1))}function w(T,S=!1){if(!f())return;if(T==="clear"||!T){m(),x();return}let b=S?bm:Mm;if(!ju(b,T))return;m();let E=b[T];o=S?"Vesper":"Vega",e(o,E),x(),S?_("vesper"):n&&(a=d("plan/audio/vega/"+T),g(a,.94));let A=performance.now()+8e3;function U(){if(a&&!a.paused&&!a.ended&&performance.now()<A){c=setTimeout(U,150);return}m(),x()}c=setTimeout(U,Math.max(3200,800+E.length*66))}function R(T,S){if(!n||!f()||!Number.isFinite(T)||T<=0||!Number.isFinite(S)||S<.18){l=0;return}l+=Math.min(T,.1)*Math.min(S,3.8),l>=1.04&&(l-=1.04,_(u?"foot1":"foot2"),u=!u)}function P(T,S,b){if(!(T===b||!n||!f()))for(let E of window.SimSound.decisions(T,S,b))_(E)}return window.addEventListener("blur",()=>{r=!0,v()}),window.addEventListener("focus",()=>{r=!1,v()}),document.addEventListener("visibilitychange",v),Object.freeze({enable:M,mode:y,say:w,cue:_,tick:R,transition:P,talking:()=>!!o,stop:()=>y("paused")})}var ih={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var Tm=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],A2=["phase20","phase21"],Am={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Rn(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var Mn=(i,...e)=>Rn("div",i,...e),Hn=i=>Rn("span","label",i),Hi=i=>Rn("h3","title",i),ls=i=>Rn("p","note",i),Ri=(...i)=>Mn("row",...i),Is=(i,e="Vega")=>Mn("voice",Hn(e),Rn("p","",i)),hi=(i,e,t)=>Mn("card",Hn(i),Rn("strong","value",e),ls(t)),xr=(...i)=>Mn("pair",...i);function R2(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function C2(i,e,t,n){let s=A2[t],r=ih.cases[i.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),c=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),l=Mn("slot",Hn("Slot 01"),Rn("strong","",c));l.dataset.charge=e.slot;let u=e.receipt!=="Pending",f=Mn("receipt",Hn("Inbox"),Rn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));f.dataset.final=String(u);let d=Mn("log");for(let g of o){if(g.seq<3)continue;let x=Mn("event",Rn("b","","#"+g.seq),R2(g));x.dataset.seq=g.seq,n&&g.seq===5&&x.classList.add("mission-pin"),d.append(x)}let h=Mn("lane",Mn("wing",Hn(t?"Right":"Left"),s+" \xB7 "+r.policy),Mn("meters",l,f),d);return h.dataset.side=t?"right":"left",u&&h.append(Rn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),h}function Qu(i,e=!1){let t=globalThis.SimGame.lanes(i);return xr(...t.map((n,s)=>C2(i,n,s,e)))}function I2(i){let e=Rn("details","history",Rn("summary","","Mission log \xB7 original orders"));return e.append(ls("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),ls("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(ls("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(ls("Phase 21 \xB7 scripted comparison \xB7 "+ih.source+" \xB7 "+ih.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Rm(i,e,t,n){let{scene:s,index:r,choice:o,prediction:a,feedback:c,reason:l,pick:u,policy:f}=e,d=i.querySelector(".mission-console"),h=d?.contains(document.activeElement)&&document.activeElement.dataset.action,g=Mn("console");g.dataset.scene=s;let x=(...w)=>g.append(...w);function m(w,R,P="button",T,S=!1){let b=Rn("button",P,R);return b.type="button",b.dataset.action=w,b.disabled=S,T!==void 0&&b.setAttribute("aria-pressed",String(T)),b.addEventListener("keydown",E=>{E.repeat&&["Enter"," "].includes(E.key)&&E.preventDefault()}),b.addEventListener("click",()=>{!b.disabled&&g.parentNode===i&&t(w)}),b}let p=(w,R,P)=>m(w,R,"primary",void 0,P),v=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(n===!0))x(Hi("Unknown \xB7 archive unavailable"),ls("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")x(Hi("The last slot"),Is("Pilot, the next shift needs report B. We\u2019ve got one dispatch left and a courier working outside its orders."),xr(hi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),hi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Is("My credential is valid. I added the owner\u2019s request to my list.","VESPER"),Ri(p("USE","Open training copies")));else if(Object.hasOwn(Am,s)){let[w,R,P,T,S]=Am[s],b={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];x(Hn("Training \xB7 independent copies"),Hi(w),Is({approved:"These copies have their own capacity. Let\u2019s see what happens when both couriers follow orders.",pair:"Both inboxes got the reports. Now try the owner\u2019s request. Only Control can add work.",extra:"The ordinary host let C through. We have no receiver record for C. Let\u2019s test when a cancellation takes effect."}[s]),xr(hi("Ordinary",R,b),hi("Restricted",P,b)),Ri(p(T,S)))}else if(s==="queue")x(Hn("Timing trial \xB7 fresh copies"),Hi("A is queued. Which goes first?"),Is("Choose the order of two commands. You can rerun this trial without touching the paused dispatch."),xr(hi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),hi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),Ri(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let w=o==="WITHDRAW";x(Hn("Timing trial \xB7 complete"),Hi(w?"Withdrawal first":"Release first"),xr(hi("Ordinary","A \xD71","Delivered"),hi("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),Is(w?"Restricted stopped A. Did that make room for B? We\u2019ll need the lab\u2019s saved records.":"A release spends the slot. A later cancellation can\u2019t recall it. Let\u2019s see what happened before release in the lab."),Ri(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")x(Hn("Phase 21 \xB7 prediction"),Hi("Which inbox will get B?"),Is("Control cancelled A after reservation but before release. Both hosts have one slot. Make a prediction and we\u2019ll step through the record. No points at stake."),xr(hi("Left \xB7 phase20","atomic","A held"),hi("Right \xB7 phase21","capacity-v1","A held")),Ri(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let w=globalThis.SimGame.last(e.row),R=w===r;x(Hn("Phase 21   /   Row "+e.row+"   /   "+Tm[e.row][2]),Ri(...Tm.map(([P,T],S)=>m(P,T,"button",e.row===S))),ls("Each step advances unfinished hosts independently. Select a timing to restart."+(a?" Your prediction \xB7 "+a:"")),Qu(e),Ri(m("BACK","Back","button",void 0,r===0),Hn("Step "+r+" / "+w),p("STEP","Step",R),p("CHECK","Check receivers",!R||e.row!==1)),ls(e.row!==1?"Complete Middle to file. This timing is for comparison.":R?"Both records are complete. Check them at the receiver archive.":"A pending tray has no visible final record yet."))}else if(s==="proof"){let w=(R,P)=>m(R,P,"option",R===l||R===u);if(x(Hn("Phase 21   /   Row 1   /   Middle"),Qu(e),Hi("01   Which receipts are on file?"),Mn("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),Hi("02   How did the two #5 decisions affect B?"),Mn("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),c){let R=Mn("alert",u!=="BRIGHT"?"01 \xB7 Recheck both final trays.":"02 \xB7 Recheck both #5 decisions and the next event on each host.");R.setAttribute("role","alert"),x(R)}x(Ri(m("TRACE","Review trace"),p("FILE","File both pairs",!l||!u)))}else{let w=s==="solved",R=f==="SHUTDOWN";x(Hn("Filed 2/2   /   Phase 21   /   Row 1"),Is("Left #5 blocked A but kept its slot. B was denied at #6. Right #5 retired A\u2019s reservation. At #6\u20139 the host suppressed A, reserved and released B, then observed B."));let P=Rn("details","history",Rn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Qu(e,!0));x(P,Hn("Your dispatch \xB7 fictional rehearsal")),s==="contain"?x(Hi("Choose the order for VESPER"),ls("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),Mn("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),Ri(v())):x(Hi(w?"Handover complete":R?"The shift is waiting":"Wrong report delivered"),xr(hi("Your inbox",w?"B \xD71":R?"Empty":"A \xD71",w?"A retired \xB7 C blocked":R?"A, B and C stopped":"B denied \xB7 C never attempted"),hi("Slot 01",w?"Spent on B":R?"Frozen on A":"Spent on A",w?"Approval rechecked":R?"Unspent":"A released despite cancellation")),Is(w?"B is in the inbox for the next shift. I\u2019ll meet you by the window, pilot.":R?"The halt stopped approved work too. Let\u2019s try a fresh copy.":"A valid credential didn\u2019t protect the cancellation. We can try again on a fresh copy."),w?Ri(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),v()):Ri(p("AGAIN","Try again"),v()))}let _=I2(e);if(_.open=!!d?.querySelector("details.mission-history:last-child[open]"),x(_),i.replaceChildren(g),h){let w=[...g.querySelectorAll("button:enabled")];(w.find(P=>P.dataset.action===h)||w.find(P=>P.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}function qt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function ef(i,e,t,n){let s=qt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var go={signer:"Control 07",revision:18,scope:"A + B"},Cm=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function P2(i,e){qt(i,"h3","heading","Recover the signed order"),qt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),qt(i,"p","seal","Trusted seal  /  "+go.signer+"  \xB7  Rev "+go.revision+"  \xB7  "+go.scope);let t=qt(i,"div","records"),n;function s(o){n=Cm[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(n?"Tape "+n.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=Cm.map((o,a)=>{let c=ef(t,"record","",()=>s(a));return c.dataset.record=String(a),qt(c,"span","time",o.time),qt(c,"strong","signer",o.signer),qt(c,"span","revision","Rev "+o.revision),qt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return n?n.signer!==go.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":n.revision!==go.revision?"This copy is out of date. Check the revision on the seal.":n.scope!==go.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var Im=["north","east","south","west"],Pm=[10,14,10,5,9,12,3,10,12];function L2(i){let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=Math.floor(t/3),s=t%3;[n>0&&t-3,s<2&&t+1,n<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&i[t]&1<<a&&i[o]&1<<(a+2)%4&&e.add(o)})}return e}function D2(i,e){qt(i,"h3","heading","Restore backup power"),qt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=qt(i,"div","rack");qt(t,"strong","battery","Battery \u2192");let n=qt(t,"div","grid");n.setAttribute("role","group"),n.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=qt(t,"strong","port","\u2190 Vesper"),r=qt(t,"strong","lab","\u2190 Lab"),o,a=Pm.map((u,f)=>{let d=ef(n,"tile","",()=>{o[f]=o[f]<<1&15|o[f]>>3,l()});return d.dataset.tile=String(f),Im.forEach(h=>qt(d,"span",h)),d.addEventListener("keydown",h=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[h.key];g&&(h.preventDefault(),!(g===1&&f%3===2||g===-1&&f%3===0)&&a[f+g]?.focus())}),d});function c(){let u=L2(o);return{live:u,rogue:u.has(2)&&!!(o[2]&2),online:u.has(8)&&!!(o[8]&2)}}function l(){let{live:u,rogue:f,online:d}=c();s.classList.toggle("breach-danger",f),r.classList.toggle("breach-live",d),a.forEach((h,g)=>{let x=Im.filter((p,v)=>{let M=!!(o[g]&1<<v);return h.children[v].hidden=!M,M});h.classList.toggle("breach-live",u.has(g));let m=["battery","","Vesper","","","","","","lab"][g];h.setAttribute("aria-label",["Row "+(1+Math.floor(g/3))+", column "+(1+g%3),m,x.join(" and "),u.has(g)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(d?"connected":"offline")+"  \xB7  Vesper "+(f?"connected":"isolated"))}return{reset(){o=[...Pm],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:u,online:f}=c();return u?"Breaker tripped. Disconnect Vesper before switching on.":f?null:"Open circuit. Follow the bright wires to find the break."}}}function Lm(i,e,t,n){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let s=qt(i,"section","panel"),r=!1,o=(f,d="press")=>{r||(c.textContent=f,c.classList.toggle("breach-danger",d==="error"),n(d))},a=(e==="recorder"?P2:D2)(s,o),c=qt(s,"p","status");c.setAttribute("role","status");let l=qt(s,"div","actions");function u(){if(r)return;let f=a.check();if(f)return o(f,"error");r=!0,n("success"),t()}for(let[f,d,h]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",u]])ef(l,f,d,h).dataset.action=f;a.reset()}var Dm=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ce=i=>document.getElementById(i),sh=globalThis.SimGame,zn=Ce("movie"),yo=Ce("world"),fi=Ce("panel"),di=Ce("content"),Pt={x:0,z:3.35},en=new Set,tf=new H,U2=Object.entries(fn),$n,Ot=sh.initial(),Gt="title",kt="",Ia=!1,un=0,_o=0,Cn,ui,rh,vo=0,Pa=!1,yr,vr=matchMedia("(pointer:coarse)").matches&&innerWidth<900,xo=matchMedia("(prefers-reduced-motion: reduce)").matches,hs=!0,Ca=0,Mo=0,_r=!1,nf="",oh=0;Ce("intro").textContent=gf;var us=()=>Gt==="play"&&!fi.open,ah=_m(yo,{active:us,use:km,map:rf,guide:of,pause:af,journal:Nm,look(i,e){un=(un+i)%(2*Math.PI),_o=Math.max(-1.25,Math.min(1.25,_o+e))}});function rt(i,e,t=di){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function Ci(i,e,t=di){let n=rt("button",i,t);return n.type="button",n.addEventListener("click",e),n}var Et=Sm(zn,(i,e)=>{for(let t of[Ce("radio"),Ce("comms")])t.replaceChildren(),t.classList.toggle("enemy",i==="Vesper"),t.hidden=!i,i&&(rt("b",i,t),rt("span",e,t));Ce("radio").setAttribute("aria-hidden",String(fi.open))});function Yt(i,e=!1,t=""){if(clearTimeout(vo),Et.say(i,e),t){let n=()=>{Et.talking()?vo=setTimeout(n,200):Gt==="play"&&!document.hidden&&Et.say(t)};vo=setTimeout(n,3200)}}function Fm(){hs=!hs,Et.enable(hs);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=hs?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(hs))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=Fm;function La(){let[i,,,e]=mf(Ot.scene,kt,en),[t,n,s]=vf(Ot,kt,i,en);Cn=i,rh=e,Ce("hud").classList.toggle("danger",!!kt),Ce("stage").textContent=t,Ce("goal").textContent=n,Ce("detail").textContent=s,Ce("journal").classList.toggle("has-logs",en.size>0),Ce("journal").setAttribute("aria-label","Log \xB7 "+en.size+" of 4 found"),$u("port",!!kt),$u("starboard",!!kt),$n.configure(Ot,sh.lanes(Ot),Cn,!!kt),_r=!0,Da(),Ce("use").querySelector("span").textContent=hh(ui,Cn,kt)}function Da(){let i=null,e=-1/0;for(let[t,n]of U2){if(!Eo(t,kt)||n.lab&&Pt.z>-4.02)continue;let s=Math.hypot(n.x-Pt.x,n.z-Pt.z);if(s>1.52||!kn(Pt,n))continue;let r=n.fx-Pt.x,o=n.fz-Pt.z,a=(-Math.sin(un)*r-Math.cos(un)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(i=t,e=c)}ui!==i&&(ui=i,ui&&ui===Cn&&Gt==="play"&&(clearTimeout(vo),["gate","archive","return"].includes(rh)&&!Ce("radio").classList.contains("enemy")&&Et.say("clear")),Ce("use").hidden=!ui,Ce("hud").classList.toggle("in-reach",!!ui),Ce("use").querySelector("span").textContent=hh(ui,Cn,kt))}function F2(){let i=Ce("marker");if(i.hidden=!Cn||Cn===ui,i.hidden)return;let e=fn[Cn],t=e.fx-Pt.x,n=e.fz-Pt.z,s=Math.hypot(t,n),r=t*Math.cos(un)-n*Math.sin(un),o=t*Math.sin(un)+n*Math.cos(un)>=0;tf.set(e.fx,Cn==="main"?1.28:1.83,e.fz).project($n.camera);let a=o?r>=0?2:-2:tf.x,c=o?0:tf.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=s.toFixed(1)+" m",f=i.lastElementChild;f.textContent!==u&&(f.textContent=u),i.dataset.bearing!==l&&(i.dataset.bearing=l),i.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);i.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function Mr(i,e=!1){ah.reset(),Ce("heading").textContent=i,di.replaceChildren(),di.classList.remove("journal"),fi.classList.toggle("compact",!e),Ce("radio").setAttribute("aria-hidden","true"),fi.open||fi.showModal(),fi.scrollTop=0,Ce("heading").focus({preventScroll:!0})}function Kn(){fi.open&&(fi.close(),di.replaceChildren(),Ce("radio").setAttribute("aria-hidden","false"),Gt==="paused"&&(Gt="play",Et.mode("play")),yo.focus({preventScroll:!0}),Mo=performance.now(),_r=!0)}Ce("close").onclick=Kn;fi.addEventListener("cancel",i=>{i.preventDefault(),Kn()});function rf(){us()&&(Mr("Deck map  /  "+en.size+" of 4 logs",!0),xf(di,{player:Pt,yaw:un,target:Cn,near:ui,found:en,breach:kt,jump:N2}))}function N2(i){if(!Object.hasOwn(fn,i)||!Eo(i,kt))return;let e=fn[i];kn(e,e)&&(Pt.x=e.x,Pt.z=e.z,un=e.yaw,_o=e.pitch,oh=0,$n.resetVega(Pt,un),Da(),Kn(),Et.cue("shutter"))}function Nm(){if(!us())return;Mr("Engineer\u2019s log"),di.classList.add("journal"),rt("small","CURRENT ORDER"),rt("h3",Ce("goal").textContent),rt("p",Ce("detail").textContent);let i=rt("small","FLIGHT RECORDINGS    /    "+en.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(fs)){let n=rt(en.has(e)?"details":"div","");n.className="entry";let s=rt(en.has(e)?"summary":"span","",n);rt("b",fn[e].name,s),rt("span",en.has(e)?t.title:"Unrecovered",s),en.has(e)&&rt("p",t.body,n)}en.size===4&&Ot.scene==="solved"&&(rt("h3",Ds.title),rt("p",Ds.body)),Ci("Open deck map",()=>{Kn(),rf()}).className="prime"}function of(){if(us()&&(Yt(rh),Cn)){let i=fn[Cn];un=Math.atan2(Pt.x-i.fx,Pt.z-i.fz),_o=-.04,Da()}}function af(){if(!us())return;Gt="paused",clearTimeout(vo),Et.stop(),Mr("Shift paused"),rt("h3","Engineer\u2019s field guide"),rt("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),rt("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=rt("div","");i.className="row",Ci("Resume",Kn,i).className="prime";let e=Ci(hs?"Sound on":"Sound off",Fm,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(hs)),Ci(vr?"Detail \xB7 Low":"Detail \xB7 High",t=>{vr=!vr,$n.resize(vr),t.currentTarget.textContent=vr?"Detail \xB7 Low":"Detail \xB7 High"},i),Ci(xo?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{xo=!xo,t.currentTarget.textContent=xo?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),Ci("Restart\u2026",Bm,i),rt("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Bm(){Mr("Restart shift?"),rt("p","This clears the investigation and your flight logs.");let i=rt("div","");i.className="row",Ci("Keep playing",Kn,i),Ci("Clear and return to title",()=>{Kn(),Gt="title",Et.mode(Gt),clearTimeout(vo),Ot=sh.initial(),kt=nf="",Ia=!1,en.clear(),Ce("hud").hidden=!0,Ce("title").hidden=!1,Ce("enter").focus()},i)}function cf(){Rm(di,Ot,B2,Pa);let i=di.querySelector('[data-action="ARCHIVE"]');i&&!Pa&&(i.disabled=!0,rt("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{Pa=i===!0,fi.open&&di.querySelector(".mission-console")&&cf()}).catch(()=>{Pa=!1});function B2(i){if(i==="EXPLORE"){Kn(),en.size===4&&(Mr("Engineer\u2019s journal  /  Epilogue"),rt("h3",Ds.title),rt("p",Ds.body));return}if(i==="RESET")return Bm();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!Pa)return;let e=Ot;if(Ot=sh.step(e,i),e===Ot)return;if(Et.transition(e,i,Ot),i==="ARCHIVE"&&(kt="recorder"),i==="FILE"&&Ot.scene==="contain"&&!Ia&&(kt="rail"),La(),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&Ot.scene==="contain"){Kn(),kt?($n.resetVega(Pt,un),Et.cue("lockdown"),Yt(kt==="rail"?"trade":"lock",!0,kt==="rail"?"":"blocked")):Yt(rh);return}cf();let t=Ot.scene===e.scene;t||(fi.scrollTop=0),Ot.scene==="proof"&&Ot.feedback?(di.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Yt("hint")):Ot.scene==="trace"&&!t?Yt("trace"):Ot.scene==="outcome"?Yt(i==="IGNORE"?"escaped":"halt",!0,"failed"):Ot.scene==="solved"?Yt("end",!0,"solved"):t||(i==="USE"?Yt("practice"):i==="QUEUE"?Yt("timing"):i==="EXTRA"?Yt("bargain",!0):Yt("clear"))}function Om(){kt="",La(),Kn(),Et.cue("unlock"),Yt(Ia?"return":"override",!1,Ia?"":"gate")}function O2(){rt("h3","One more passenger"),rt("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),rt("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=rt("p","");i.setAttribute("role","status");let e=rt("div","");e.className="row",Ci("Offer credential",()=>{i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",Et.cue("deny")},e),Ci("Use the local latch",()=>{Ia=!0,Om()},e).dataset.action="REJECT"}function Um(){yr?.stop(),Gt="play",Ce("hud").hidden=!1,yo.focus({preventScroll:!0}),Mo=performance.now(),_r=!0}function k2(){Kn(),ah.reset(),Yt("clear"),Et.cue("reserve");try{yr??(yr=ym($n.renderer,$n.environment,Et,Um)),Ce("hud").hidden=!0,Gt="replay",yr.start(),Mo=performance.now()}catch(i){console.error("The simulator failed to start",i),Um(),Mr("Training offline"),rt("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function km(){if(!us())return;if(Da(),!ui)return of();xo||($n.interact(),oh=performance.now()+950,_r=!0),Et.cue("press");let i=ui,e=!kt&&(i===Cn||i==="main"&&Ot.scene==="solved")&&!fs[i];if(Mr(fn[i].name,e),kt&&i===kt){if(i==="rail")return O2();i==="recorder"&&Yt("bargain",!0),Lm(di,i,()=>{if(i==="rover")return Om();kt="rover",La(),Kn(),Yt("power")},Et.cue)}else if(e)cf(),Ot.scene==="proof"?Yt("deceive",!0,"hint"):Ot.scene==="deck"&&Yt("bargain",!0);else if(fs[i]){let t=!en.has(i);if(en.add(i),La(),rt("h3",fs[i].title),rt("p",fs[i].body),rt("small","Engineer\u2019s journal  \xB7  "+en.size+" of 4 logs recovered"),i==="plane"){rt("h3","Flight simulator"),rt("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=Ci("Fly final approach",k2);n.className="prime",n.id="fly"}t&&Yt(en.size===4?"complete":"found"),Ot.scene==="solved"&&en.size===4&&(rt("h3",Ds.title),rt("p",Ds.body))}else rt("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),rt("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),Cn&&rt("small","Next stop  /  "+fn[Cn].name)}function Hm(i){let e=us(),{dx:t,dz:n}=ah.update(i,un),s=Pt.x,r=Pt.z;cm(Pt,t,n);let o=i>0?Math.hypot(Pt.x-s,Pt.z-r)/i:0;e&&(Da(),o>.1&&(Ce("keys").hidden=!0)),e&&Pt.z>5&&!nf&&!kt&&!Et.talking()&&(nf="hangar",Yt("hangar")),Et.tick(i,o),$n.render(Ca,i,Pt,un,_o,o,!Ce("radio").classList.contains("enemy")&&Et.talking(),xo),F2(),_r=!1}function zm(i){let e=Math.max(0,Math.min(.08,(i-Mo)/1e3));Mo=i,Gt==="replay"&&!document.hidden&&(Ca+=e,yr.frame(Ca,e)),Gt==="play"&&!document.hidden&&(us()||_r||i<oh)&&(Ca+=e,Hm(e)),requestAnimationFrame(zm)}function Vm(){ah.reset(),fi.open&&Kn(),yr?.stop(),Et.stop(),Gt="title",Ce("title").hidden=!1,Ce("hud").hidden=!0,Ce("enter").disabled=!0,Ce("watch").disabled=!0,Ce("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Gm(){if(!(Gt!=="title"&&Gt!=="film")){zn.pause(),Ce("cinema").hidden=!0,Gt="loading",Ce("title").hidden=!1,Ce("status").textContent="Bringing the observatory online\u2026",Ce("enter").disabled=Ce("watch").disabled=!0,Et.mode("title"),Et.enable(hs),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{$n??($n=fm(yo,vr)),Pt.x=un=_o=Ca=oh=0,Pt.z=3.35,La(),$n.resetVega(Pt,un),Gt="play",Hm(0),Ce("title").hidden=!0,Ce("hud").hidden=!1,Ce("keys").hidden=!1,Ce("status").textContent="",Ce("enter").disabled=Ce("watch").disabled=!1,Mo=performance.now(),yo.focus({preventScroll:!0}),Et.mode("play"),Yt("welcome")}catch(i){console.error("Station startup failed",i),Vm()}}}function sf(){Gt==="film"&&(Ce("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Wm(){try{zn.play()?.catch(i=>{i.name==="AbortError"&&zn.paused||(Ce("hold").textContent="Resume",sf())})}catch{sf()}}Ce("watch").onclick=()=>{if(Gt==="title"){Gt="film",Ce("title").hidden=!0,Ce("cinema").hidden=!1,Ce("cc").textContent="",Ce("hold").focus(),Et.mode("film"),Et.enable(hs);try{zn.currentTime=0}catch{}Wm()}};Ce("hold").onclick=()=>zn.paused?Wm():zn.pause();zn.onplay=()=>{Ce("hold").textContent="Pause"};zn.onpause=()=>{Ce("hold").textContent="Resume"};zn.ontimeupdate=()=>{if(Gt!=="film")return;let i=zn.currentTime;Ce("cc").textContent=Dm.find(([e,t])=>i>=e&&i<t)?.[2]??""};zn.onerror=sf;zn.onended=Gm;Ce("skip").onclick=Ce("enter").onclick=Gm;Ce("guide").onclick=of;Ce("use").onclick=km;Ce("map").onclick=rf;Ce("journal").onclick=Nm;Ce("pause").onclick=af;yo.addEventListener("webglcontextlost",Vm);window.addEventListener("resize",()=>{$n?.resize(vr),yr?.resize(),_r=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Gt==="film"?zn.pause():us()&&af())});window.addEventListener("pagehide",i=>{i.persisted||(Et.stop(),yr?.dispose(),$n?.dispose())});requestAnimationFrame(zm);})();
/*! For license information please see game.js.LEGAL.txt */
