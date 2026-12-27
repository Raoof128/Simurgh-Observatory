(()=>{var Ti=(i,e,t,n=0,s=-.17,r=1)=>({name:i,x:e,z:t,yaw:n,pitch:s,lab:t<-3.7,fx:e-Math.sin(n),fz:t-Math.cos(n)*r}),an={gate:Ti("Gate overlook",-4,-4.22),rail:Ti("Window rail",0,-6.1,0,.06),archive:Ti("Receiver archive",4,-4.22),recorder:Ti("Flight recorder",-5.75,-1,Math.PI/2),main:Ti("Main console",0,1.45,0,-.09,1.5),orrery:Ti("Orrery",5.75,-1,-Math.PI/2),fuel:Ti("Fuel pumps",-6,5,Math.PI),plane:Ti("Aircraft",0,5.4,Math.PI,.08),rover:Ti("Service rover",4.6,4.85,Math.PI)};function Au(i,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(i){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let n=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[n||null,"Shift complete",n?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",n||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Yr(i,e){return!e||an[i].lab===(e==="rail")}var Ru="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Zi={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Rl={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var lm=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],hm=`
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
  </svg>`;function gs(i,e,t){let n=document.createElementNS(i.namespaceURI,e);for(let[s,r]of Object.entries(t))n.setAttribute(s,r);return i.append(n),n}function um(i,e,t,n,s){return e?"Sealed":i===t?i===n?"Objective \xB7 Here":"Objective":i===n?"You are here":s.has(i)?i==="plane"?"Fly \xB7 Log read":"Log read":i==="plane"?"Fly + log":Zi[i]?"Flight log":an[i].lab?"Lab":i==="rover"?"Hangar":"Gallery"}function Cu(i,{player:e,yaw:t,target:n,near:s,found:r,breach:o,jump:a}){let l=document.createElement("div");l.className="deck-chart";let c=document.createElement("div");c.className="chart-face",c.innerHTML=hm;let h=c.querySelector("svg");o&&gs(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",lm.forEach(([x,m,p],v)=>{let{name:b,fx:y,fz:E}=an[x],w=document.createElement("button");w.type="button",w.dataset.jump=x,w.disabled=!Yr(x,o);let I=w.disabled?"sealed":x===n?"target":x===s?"here":"";w.className=(m<0?"port ":"starboard ")+I,w.style.top=(p+9)/24*100+"%";let L=document.createElement("span");L.textContent=String(v+1).padStart(2,"0"),L.setAttribute("aria-hidden","true");let R=document.createElement("small");R.textContent=um(x,w.disabled,n,s,r),w.append(L,b,R),w.addEventListener("click",()=>a(x)),u.append(w);let S=gs(h,"g",{class:"chart-pin "+I}),M=m*Math.max(2,8.85-Math.abs(p-E));gs(S,"path",{class:"chart-leader",d:`M${y} ${E}H${M}L${m*8.85} ${p}H${m*10.4}`}),gs(S,"circle",{cx:y,cy:E,r:.65}),gs(S,"text",{x:y,y:E+.24,"text-anchor":"middle"}).textContent=v+1,w.disabled||(gs(S,"circle",{cx:y,cy:E,r:1.18,fill:"transparent",stroke:"none"}),S.addEventListener("click",()=>w.click()),w.onfocus=w.onpointerenter=()=>S.classList.add("lit"),w.onblur=w.onpointerleave=()=>S.classList.remove("lit"))}),gs(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let f=document.createElement("div");f.className="chart-key";let d=document.createElement("span");d.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),f.append(d,g),l.append(c,u,f),i.replaceChildren(l)}function Cl(i,e=globalThis.SimGame){return i.scene==="trace"&&i.row===1&&i.index===e.last(1)}function Iu(i,e,t,n){let s=(r,o,a)=>[r+"   /   "+an[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(i.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Cl(i)?s("04","Check receivers","Use the Gate console to open the archive."):s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(n.size+1).toString().padStart(2,"0"),"Read the flight logs",n.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Il(i,e,t){return i?i==="main"&&i===e?"Use console":i==="rail"&&t==="rail"?"Answer intercom":i==="rover"&&t===i?"Wire the rover":i==="recorder"&&t===i?"Check recorder":an[i].name:""}var sd=0,ph=1,rd=2;var Io=1,od=2,_i=3,Di=0,en=1,$t=2,Oi=0,bs=1,Po=2,mh=3,gh=4,ad=5,is=100,cd=101,ld=102,hd=103,ud=104,dd=200,fd=201,pd=202,md=203,Ca=204,Ia=205,gd=206,xd=207,vd=208,yd=209,_d=210,Md=211,bd=212,Ed=213,Sd=214,ic=0,sc=1,rc=2,Es=3,oc=4,ac=5,cc=6,lc=7,hc=0,wd=1,Td=2,ki=0,Ad=1,Rd=2,Cd=3,Id=4,Pd=5,uc=6,Ld=7;var xh=300,Us=301,Ns=302,dc=303,fc=304,Lo=306,St=1e3,ns=1001,Pa=1002,Sn=1003,Dd=1004;var Do=1005;var _t=1006,pc=1007;var Dt=1008;var ai=1009,vh=1010,yh=1011,wr=1012,mc=1013,os=1014,ci=1015,Mi=1016,gc=1017,xc=1018,Tr=1020,_h=35902,Mh=35899,bh=1021,Eh=1022,Yn=1023,pr=1026,Ar=1027,vc=1028,yc=1029,Sh=1030,_c=1031;var Mc=1033,Uo=33776,No=33777,Fo=33778,Bo=33779,bc=35840,Ec=35841,Sc=35842,wc=35843,Tc=36196,Ac=37492,Rc=37496,Cc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Uc=37813,Nc=37814,Fc=37815,Bc=37816,Oc=37817,kc=37818,Hc=37819,zc=37820,Vc=37821,Gc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Zc=36285,Jc=36286;var oo=2300,La=2301,Ra=2302,ih=2400,sh=2401,rh=2402;var Ud=3200,Nd=3201;var Kc=0,Fd=1,Hi="",xt="srgb",Ss="srgb-linear",ao="linear",pt="srgb";var Ms=7680;var oh=519,Bd=512,Od=513,kd=514,wh=515,Hd=516,zd=517,Vd=518,Gd=519,ah=35044,Oo=35048;var Th="300 es",si=2e3,co=2001;var Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,no=Math.PI/180,mr=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Ah(i,e){return(i%e+e)%e}function dm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fm(i,e,t){return i!==e?(t-i)/(e-i):0}function io(i,e,t){return(1-t)*i+t*e}function pm(i,e,t,n){return io(i,e,1-Math.exp(-t*n))}function mm(i,e=1){return e-Math.abs(Ah(i,e*2)-e)}function gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ym(i,e){return i+Math.random()*(e-i)}function _m(i){return i*(.5-Math.random())}function Mm(i){i!==void 0&&(Pu=i);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(i){return i*no}function Em(i){return i*mr}function Sm(i){return(i&i-1)===0&&i!==0}function wm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Am(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot={DEG2RAD:no,RAD2DEG:mr,generateUUID:Fs,clamp:nt,euclideanModulo:Ah,mapLinear:dm,inverseLerp:fm,lerp:io,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:vm,randFloat:ym,randFloatSpread:_m,seededRandom:Mm,degToRad:bm,radToDeg:Em,isPowerOfTwo:Sm,ceilPowerOfTwo:wm,floorPowerOfTwo:Tm,setQuaternionFromProperEuler:Am,normalize:xn,denormalize:dr},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),w=Math.atan2(E,p*v);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let y=a*v;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new V,Lu=new jt,Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],b=s[4],y=s[7],E=s[2],w=s[5],I=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*b+l*w,r[6]=o*p+a*y+l*I,r[1]=c*x+h*v+u*E,r[4]=c*m+h*b+u*w,r[7]=c*p+h*y+u*I,r[2]=f*x+d*v+g*E,r[5]=f*m+d*b+g*w,r[8]=f*p+d*y+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new Qe;function Rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=lo("canvas");return i.style.display="block",i}var Du={};function gr(i){i in Du||(Du[i]=!0,console.warn(i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Uu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rm(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:e,whitePoint:n,transfer:ao,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var ct=Rm();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=lo("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Im=0,Ul=new V,vn=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ns,s=ns,r=_t,o=Dt,a=Yn,l=ai,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Fs(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case St:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case St:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=xh;vn.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,E=(p+1)/2,w=(h+f)/4,I=(u+x)/4,L=(g+m)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=I/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=L/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=I/r,s=L/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new vn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),aa.subVectors(this.max,Zr),er.subVectors(e.a,Zr),tr.subVectors(e.b,Zr),nr.subVectors(e.c,Zr),Ji.subVectors(tr,er),Ki.subVectors(nr,tr),xs.subVectors(er,nr);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-xs.z,xs.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,xs.z,0,-xs.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-xs.y,xs.x,0];return!Nl(t,er,tr,nr,aa)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,er,tr,nr,aa))?!1:(ca.crossVectors(Ji,Ki),t=[ca.x,ca.y,ca.z],Nl(t,er,tr,nr,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new V,new V,new V,new V,new V,new V,new V,new V],ti=new V,oa=new xi,er=new V,tr=new V,nr=new V,Ji=new V,Ki=new V,xs=new V,Zr=new V,aa=new V,ca=new V,vs=new V;function Nl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pm=new xi,Jr=new V,Fl=new V,vi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Fl)),this.expandByPoint(Jr.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ri=new V,Bl=new V,la=new V,$i=new V,Ol=new V,ha=new V,kl=new V,Fa=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=$i.dot(this.direction),l=-$i.dot(la),c=$i.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bl).addScaledVector(la,f),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){Ol.subVectors(t,e),ha.subVectors(n,e),kl.crossVectors(Ol,ha);let o=this.direction.dot(kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let l=a*this.direction.dot(ha.crossVectors($i,ha));if(l<0)return null;let c=a*this.direction.dot(Ol.cross($i));if(c<0||l+c>o)return null;let h=-a*$i.dot(kl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),o=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ji.crossVectors(n,Fn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ji.crossVectors(n,Fn)),ji.normalize(),ua.crossVectors(Fn,ji),s[0]=ji.x,s[4]=ua.x,s[8]=Fn.x,s[1]=ji.y,s[5]=ua.y,s[9]=Fn.y,s[2]=ji.z,s[6]=ua.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],b=n[7],y=n[11],E=n[15],w=s[0],I=s[4],L=s[8],R=s[12],S=s[1],M=s[5],_=s[9],T=s[13],P=s[2],F=s[6],U=s[10],C=s[14],A=s[3],B=s[7],D=s[11],k=s[15];return r[0]=o*w+a*S+l*P+c*A,r[4]=o*I+a*M+l*F+c*B,r[8]=o*L+a*_+l*U+c*D,r[12]=o*R+a*T+l*C+c*k,r[1]=h*w+u*S+f*P+d*A,r[5]=h*I+u*M+f*F+d*B,r[9]=h*L+u*_+f*U+d*D,r[13]=h*R+u*T+f*C+d*k,r[2]=g*w+x*S+m*P+p*A,r[6]=g*I+x*M+m*F+p*B,r[10]=g*L+x*_+m*U+p*D,r[14]=g*R+x*T+m*C+p*k,r[3]=v*w+b*S+y*P+E*A,r[7]=v*I+b*M+y*F+E*B,r[11]=v*L+b*_+y*U+E*D,r[15]=v*R+b*T+y*C+E*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,w=t*v+n*b+s*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=v*I,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*I,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*I,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*I,e[4]=b*I,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*I,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*I,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*I,e[8]=y*I,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*I,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*I,e[12]=E*I,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*I,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,b=l*h,y=l*u,E=n.x,w=n.y,I=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+y)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+b)*I,s[9]=(m-v)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let c=1/r,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===si)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new V,ni=new je,Lm=new V(0,0,0),Dm=new V(1,1,1),ji=new V,ua=new V,Fn=new V,Fu=new je,Bu=new jt,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Um=0,Ou=new V,sr=new jt,Ci=new je,da=new V,Kr=new V,Nm=new V,Fm=new jt,ku=new V(1,0,0),Hu=new V(0,1,0),zu=new V(0,0,1),Vu={type:"added"},Bm={type:"removed"},rr={type:"childadded",child:null},Hl={type:"childremoved",child:null},Jt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Tn,n=new jt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Kr,da,this.up):Ci.lookAt(da,Kr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Ci),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new V(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new V,Ii=new V,zl=new V,Pi=new V,or=new V,ar=new V,Gu=new V,Vl=new V,Gl=new V,Wl=new V,Xl=new ut,ql=new ut,Yl=new ut,ts=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ii.subVectors(n,t),zl.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Ii),l=ii.dot(zl),c=Ii.dot(Ii),h=Ii.dot(zl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ii.subVectors(e,t),ii.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,n),ar.subVectors(r,n),Vl.subVectors(e,n);let l=or.dot(Vl),c=ar.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Gl.subVectors(e,s);let h=or.dot(Gl),u=ar.dot(Gl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(or,o);Wl.subVectors(e,r);let d=or.dot(Wl),g=ar.dot(Wl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ar,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Gu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Gu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Ah(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zl(o,r,e+1/3),this.g=Zl(o,r,e),this.b=Zl(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return ct.workingToColorSpace(ln.copy(this),e),Math.round(nt(ln.r*255,0,255))*65536+Math.round(nt(ln.g*255,0,255))*256+Math.round(nt(ln.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=xt){ct.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(fa);let n=io(Qi.h,fa.h,t),s=io(Qi.s,fa.s,t),r=io(Qi.l,fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ue;Ue.NAMES=qd;var Om=0,Ni=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=bs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Ia,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lt=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new V,pa=new ce,km=0,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ah&&(e.usage=this.usage),e}};var fo=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ee=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=0,Xn=new je,Jl=new Jt,cr=new V,Bn=new xi,$r=new xi,Zt=new V,Je=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?po:fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Bn.min,$r.min),Bn.expandByPoint(Zt),Zt.addVectors(Bn.max,$r.max),Bn.expandByPoint(Zt)):(Bn.expandByPoint($r.min),Bn.expandByPoint($r.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zt.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(e,c),Zt.add(cr)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new V,l[L]=new V;let c=new V,h=new V,u=new V,f=new ce,d=new ce,g=new ce,x=new V,m=new V;function p(L,R,S){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let M=1/(d.x*g.y-g.x*d.y);isFinite(M)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(M),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(M),a[L].add(x),a[R].add(x),a[S].add(x),l[L].add(m),l[R].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,R=v.length;L<R;++L){let S=v[L],M=S.start,_=S.count;for(let T=M,P=M+_;T<P;T+=3)p(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let b=new V,y=new V,E=new V,w=new V;function I(L){E.fromBufferAttribute(s,L),w.copy(E);let R=a[L];b.copy(R),b.sub(E.multiplyScalar(E.dot(R))).normalize(),y.crossVectors(w,R);let M=y.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,M)}for(let L=0,R=v.length;L<R;++L){let S=v[L],M=S.start,_=S.count;for(let T=M,P=M+_;T<P;T+=3)I(e.getX(T+0)),I(e.getX(T+1)),I(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new it(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wu=new je,ys=new Fa,ma=new vi,Xu=new V,ga=new V,xa=new V,va=new V,Kl=new V,ya=new V,qu=new V,_a=new V,Te=class extends Jt{constructor(e=new Je,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Kl.fromBufferAttribute(u,e),o?ya.addScaledVector(Kl,h):ya.addScaledVector(Kl.sub(t),h))}t.add(ya)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(ma.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ma,Xu)===null||ys.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=b;y<E;y+=3){let w=a.getX(y),I=a.getX(y+1),L=a.getX(y+2);s=Ma(this,p,e,n,c,h,u,w,I,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Ma(this,o,e,n,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=b;y<E;y+=3){let w=y,I=y+1,L=y+2;s=Ma(this,p,e,n,c,h,u,w,I,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,b=m+1,y=m+2;s=Ma(this,o,e,n,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zm(i,e,t,n,s,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Di,a),l===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_a);return c<t.near||c>t.far?null:{distance:c,point:_a.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ga),i.getVertexPosition(l,xa),i.getVertexPosition(c,va);let h=zm(i,e,t,n,ga,xa,va,qu);if(h){let u=new V;ts.getBarycoord(qu,ga,xa,va,u),s&&(h.uv=ts.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ts.getNormal(ga,xa,va,f.normal),h.face=f,h.barycoord=u}return h}var $e=class i extends Je{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function g(x,m,p,v,b,y,E,w,I,L,R){let S=y/I,M=E/L,_=y/2,T=E/2,P=w/2,F=I+1,U=L+1,C=0,A=0,B=new V;for(let D=0;D<U;D++){let k=D*M-T;for(let G=0;G<F;G++){let q=G*S-_;B[x]=q*v,B[m]=k*b,B[p]=P,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=w>0?1:-1,h.push(B.x,B.y,B.z),u.push(G/I),u.push(1-D/L),C+=1}}for(let D=0;D<L;D++)for(let k=0;k<I;k++){let G=f+k+F*D,q=f+k+F*(D+1),W=f+(k+1)+F*(D+1),Z=f+(k+1)+F*D;l.push(G,q,Z),l.push(q,W,Z),A+=6}a.addGroup(d,A,R),d+=A,f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var $c={clone:Bs,merge:hn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mo=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new V,Yu=new ce,Zu=new ce,zt=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,hr=1,Ba=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(lr,hr,e,t);s.layers=this.layers,this.add(s);let r=new zt(lr,hr,e,t);r.layers=this.layers,this.add(r);let o=new zt(lr,hr,e,t);o.layers=this.layers,this.add(o);let a=new zt(lr,hr,e,t);a.layers=this.layers,this.add(a);let l=new zt(lr,hr,e,t);l.layers=this.layers,this.add(l);let c=new zt(lr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},go=class extends vn{constructor(e=[],t=Us,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Oi});r.uniforms.tEquirect.value=t;let o=new Te(s,r),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=_t),new Ba(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},st=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fi=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gt=class extends vn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Sn,h=Sn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new je,Ju=new je,ba=[],Ku=new xi,qm=new je,jr=new Te,Qr=new vi,Bi=class extends Te{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Ku.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Qr.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Ju.multiplyMatrices(n,ur),jr.matrixWorld=Ju,jr.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gt(new Float32Array(s*this.count),s,this.count,vc,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new V,Ym=new V,Zm=new Qe,qn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$l.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zm.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new vi,Jm=new ce(.5,.5),Ea=new V,_r=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-g,E-v).normalize(),s[1].setComponents(c+o,d+h,p+g,E+v).normalize(),s[2].setComponents(c+a,d+u,p+x,E+b).normalize(),s[3].setComponents(c-a,d-u,p-x,E-b).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,E-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-y).normalize(),t===si)s[5].setComponents(c+l,d+f,p+m,E+y).normalize();else if(t===co)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Jm.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ea.x=s.normal.x>0?e.max.x:e.min.x,Ea.y=s.normal.y>0?e.max.y:e.min.y,Ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qt=class extends vn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class extends vn{constructor(e,t,n=os,s,r,o,a=Sn,l=Sn,c,h=pr,u=1){if(h!==pr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vo=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yo=class i extends Je{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,x=s+1,m=new V,p=new V;for(let v=0;v<=g;v++){let b=0,y=0,E=0,w=0;if(v<=n){let R=v/n,S=R*Math.PI/2;y=-h-e*Math.cos(S),E=e*Math.sin(S),w=-e*Math.cos(S),b=R*u}else if(v<=n+r){let R=(v-n)/r;y=-h+R*t,E=e,w=0,b=u+R*f}else{let R=(v-n-r)/n,S=R*Math.PI/2;y=h+e*Math.sin(S),E=e*Math.cos(S),w=e*Math.sin(S),b=u+f+R*u}let I=Math.max(0,Math.min(1,b/d)),L=0;v===0?L=.5/s:v===g&&(L=-.5/s);for(let R=0;R<=s;R++){let S=R/s,M=S*Math.PI*2,_=Math.sin(M),T=Math.cos(M);p.x=-E*T,p.y=y,p.z=E*_,a.push(p.x,p.y,p.z),m.set(-E*T,w,E*_),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+L,I)}if(v>0){let R=(v-1)*x;for(let S=0;S<s;S++){let M=R+S,_=R+S+1,T=v*x+S,P=v*x+S+1;o.push(M,_,T),o.push(_,P,T)}}}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ws=class i extends Je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dt=class i extends Je{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function v(){let y=new V,E=new V,w=0,I=(t-e)/n;for(let L=0;L<=r;L++){let R=[],S=L/r,M=S*(t-e)+e;for(let _=0;_<=s;_++){let T=_/s,P=T*l+a,F=Math.sin(P),U=Math.cos(P);E.x=M*F,E.y=-S*n+m,E.z=M*U,u.push(E.x,E.y,E.z),y.set(F,I,U).normalize(),f.push(y.x,y.y,y.z),d.push(T,1-S),R.push(g++)}x.push(R)}for(let L=0;L<s;L++)for(let R=0;R<r;R++){let S=x[R][L],M=x[R+1][L],_=x[R+1][L+1],T=x[R][L+1];(e>0||R!==0)&&(h.push(S,M,T),w+=3),(t>0||R!==r-1)&&(h.push(M,_,T),w+=3)}c.addGroup(p,w,0),p+=w}function b(y){let E=g,w=new ce,I=new V,L=0,R=y===!0?e:t,S=y===!0?1:-1;for(let _=1;_<=s;_++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let M=g;for(let _=0;_<=s;_++){let P=_/s*l+a,F=Math.cos(P),U=Math.sin(P);I.x=R*U,I.y=m*S,I.z=R*F,u.push(I.x,I.y,I.z),f.push(0,S,0),w.x=F*.5+.5,w.y=U*.5*S+.5,d.push(w.x,w.y),g++}for(let _=0;_<s;_++){let T=E+_,P=M+_;y===!0?h.push(P,P+1,T):h.push(P+1,P,T),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ka=class i extends Je{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new V,y=new V,E=new V;for(let w=0;w<t.length;w+=3)d(t[w+0],b),d(t[w+1],y),d(t[w+2],E),l(b,y,E,v)}function l(v,b,y,E){let w=E+1,I=[];for(let L=0;L<=w;L++){I[L]=[];let R=v.clone().lerp(y,L/w),S=b.clone().lerp(y,L/w),M=w-L;for(let _=0;_<=M;_++)_===0&&L===w?I[L][_]=R:I[L][_]=R.clone().lerp(S,_/M)}for(let L=0;L<w;L++)for(let R=0;R<2*(w-L)-1;R++){let S=Math.floor(R/2);R%2===0?(f(I[L][S+1]),f(I[L+1][S]),f(I[L][S])):(f(I[L][S+1]),f(I[L+1][S+1]),f(I[L+1][S]))}}function c(v){let b=new V;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new V;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],E=o[v+4],w=Math.max(b,y,E),I=Math.min(b,y,E);w>.9&&I<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let v=new V,b=new V,y=new V,E=new V,w=new ce,I=new ce,L=new ce;for(let R=0,S=0;R<r.length;R+=9,S+=6){v.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),w.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),E.copy(v).add(b).add(y).divideScalar(3);let M=m(E);x(w,S+0,v,M),x(I,S+2,b,M),x(L,S+4,y,M)}}function x(v,b,y,E){E<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new je;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},br=class extends Mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Sa=new V,jl=new Ih,Ql=new Ih,eh=new Ih,An=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),c=Sa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Ql.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),eh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ql.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(jl.calc(l),Ql.calc(l),eh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $u(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Km(i,e){let t=1-i;return t*t*e}function $m(i,e){return 2*(1-i)*i*e}function jm(i,e){return i*i*e}function so(i,e,t,n){return Km(i,e)+$m(i,t)+jm(i,n)}function Qm(i,e){let t=1-i;return t*t*t*e}function e0(i,e){let t=1-i;return 3*t*t*i*e}function t0(i,e){return 3*(1-i)*i*i*e}function n0(i,e){return i*i*i*e}function ro(i,e,t,n,s){return Qm(i,e)+e0(i,t)+t0(i,n)+n0(i,s)}var _o=class extends On{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(e,s.x,r.x,o.x,a.x),ro(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends On{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(e,s.x,r.x,o.x,a.x),ro(e,s.y,r.y,o.y,a.y),ro(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends On{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends On{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends On{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(so(e,s.x,r.x,o.x),so(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends On{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(so(e,s.x,r.x,o.x),so(e,s.y,r.y,o.y),so(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($u(a,l.x,c.x,h.x,u.x),$u(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:br,CatmullRomCurve3:An,CubicBezierCurve:_o,CubicBezierCurve3:Ha,EllipseCurve:Mr,LineCurve:Mo,LineCurve3:za,QuadraticBezierCurve:bo,QuadraticBezierCurve3:Eo,SplineCurve:Ts}),Ga=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Va[s.type]().fromJSON(s))}return this}},ri=class extends Ga{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mo(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new bo(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new _o(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ts(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Mr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pt=class extends ri{constructor(e){super(e),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ri().fromJSON(s))}return this}};function i0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=c0(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return So(r,o,t,a,l,c,0),o}function Yd(i,e,t,n,s){let r;if(s===y0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ju(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ju(o/n|0,i[o],i[o+1],r);return r&&Er(r,r.next)&&(To(r),r=r.next),r}function As(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Er(t,t.next)||Bt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(i,e,t,n,s,r,o){if(!i)return;!o&&r&&f0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?r0(i,n,s,r):s0(i)){e.push(l.i,i.i,c.i),To(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=o0(As(i),e),So(i,e,t,n,s,r,2)):o===2&&a0(i,e,t,n,s,r):So(As(i),e,t,n,s,r,1);break}}}function s0(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&to(s,a,r,l,o,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function r0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=ch(d,g,e,t,n),v=ch(x,m,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&to(a,h,l,u,c,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&to(a,h,l,u,c,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&to(a,h,l,u,c,f,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&to(a,h,l,u,c,f,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function o0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Er(n,s)&&Jd(n,t,t.next,s)&&wo(n,s)&&wo(s,n)&&(e.push(n.i,t.i,s.i),To(t),To(t.next),t=i=s),t=t.next}while(t!==i);return As(t)}function a0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g0(o,a)){let l=Kd(o,a);o=As(o,o.next),l=As(l,l.next),So(o,e,t,n,s,r,0),So(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function c0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Yd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(m0(c))}s.sort(l0);for(let r=0;r<s.length;r++)t=h0(s[r],t);return t}function l0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function h0(i,e){let t=u0(i,e);if(!t)return e;let n=Kd(t,i);return As(n,n.next),As(t,t.next)}function u0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Er(i,t))return t;do{if(Er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);wo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&d0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function d0(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function f0(i,e,t,n){let s=i;do s.z===0&&(s.z=ch(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,p0(s)}function p0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ch(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function m0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function to(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Zd(i,e,t,n,s,r,o,a)}function g0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!x0(i,e)&&(wo(i,e)&&wo(e,i)&&v0(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Er(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Er(i,e){return i.x===e.x&&i.y===e.y}function Jd(i,e,t,n){let s=Ta(Bt(i,e,t)),r=Ta(Bt(i,e,n)),o=Ta(Bt(t,n,i)),a=Ta(Bt(t,n,e));return!!(s!==r&&o!==a||s===0&&wa(i,t,e)||r===0&&wa(i,n,e)||o===0&&wa(t,i,n)||a===0&&wa(t,e,n))}function wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ta(i){return i>0?1:i<0?-1:0}function x0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wo(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function v0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kd(i,e){let t=lh(i.i,i.x,i.y),n=lh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ju(i,e,t,n){let s=lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hh=class{static triangulate(e,t,n=2){return i0(e,t,n)}},gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qu(e),ed(n,e);let o=e.length;t.forEach(Qu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ed(n,t[l]);let a=hh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ed(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Kt=class i extends Je{constructor(e=new Pt([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_0,b,y=!1,E,w,I,L;p&&(b=p.getSpacedPoints(h),y=!0,f=!1,E=p.computeFrenetFrames(h,!1),w=new V,I=new V,L=new V),f||(m=0,d=0,g=0,x=0);let R=a.extractPoints(c),S=R.shape,M=R.holes;if(!gi.isClockWise(S)){S=S.reverse();for(let le=0,re=M.length;le<re;le++){let ae=M[le];gi.isClockWise(ae)&&(M[le]=ae.reverse())}}function T(le){let ae=10000000000000001e-36,oe=le[0];for(let ve=1;ve<=le.length;ve++){let ue=ve%le.length,fe=le[ue],ze=fe.x-oe.x,ke=fe.y-oe.y,H=ze*ze+ke*ke,N=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(oe.x),Math.abs(oe.y)),K=ae*N*N;if(H<=K){le.splice(ue,1),ve--;continue}oe=fe}}T(S),M.forEach(T);let P=M.length,F=S;for(let le=0;le<P;le++){let re=M[le];S=S.concat(re)}function U(le,re,ae){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,ae)}let C=S.length;function A(le,re,ae){let oe,ve,ue,fe=le.x-re.x,ze=le.y-re.y,ke=ae.x-le.x,H=ae.y-le.y,N=fe*fe+ze*ze,K=fe*H-ze*ke;if(Math.abs(K)>Number.EPSILON){let te=Math.sqrt(N),pe=Math.sqrt(ke*ke+H*H),se=re.x-ze/te,Le=re.y+fe/te,me=ae.x-H/pe,Ne=ae.y+ke/pe,Fe=((me-se)*H-(Ne-Le)*ke)/(fe*H-ze*ke);oe=se+fe*Fe-le.x,ve=Le+ze*Fe-le.y;let ge=oe*oe+ve*ve;if(ge<=2)return new ce(oe,ve);ue=Math.sqrt(ge/2)}else{let te=!1;fe>Number.EPSILON?ke>Number.EPSILON&&(te=!0):fe<-Number.EPSILON?ke<-Number.EPSILON&&(te=!0):Math.sign(ze)===Math.sign(H)&&(te=!0),te?(oe=-ze,ve=fe,ue=Math.sqrt(N)):(oe=fe,ve=ze,ue=Math.sqrt(N/2))}return new ce(oe/ue,ve/ue)}let B=[];for(let le=0,re=F.length,ae=re-1,oe=le+1;le<re;le++,ae++,oe++)ae===re&&(ae=0),oe===re&&(oe=0),B[le]=A(F[le],F[ae],F[oe]);let D=[],k,G=B.concat();for(let le=0,re=P;le<re;le++){let ae=M[le];k=[];for(let oe=0,ve=ae.length,ue=ve-1,fe=oe+1;oe<ve;oe++,ue++,fe++)ue===ve&&(ue=0),fe===ve&&(fe=0),k[oe]=A(ae[oe],ae[ue],ae[fe]);D.push(k),G=G.concat(k)}let q;if(m===0)q=gi.triangulateShape(F,M);else{let le=[],re=[];for(let ae=0;ae<m;ae++){let oe=ae/m,ve=d*Math.cos(oe*Math.PI/2),ue=g*Math.sin(oe*Math.PI/2)+x;for(let fe=0,ze=F.length;fe<ze;fe++){let ke=U(F[fe],B[fe],ue);ie(ke.x,ke.y,-ve),oe===0&&le.push(ke)}for(let fe=0,ze=P;fe<ze;fe++){let ke=M[fe];k=D[fe];let H=[];for(let N=0,K=ke.length;N<K;N++){let te=U(ke[N],k[N],ue);ie(te.x,te.y,-ve),oe===0&&H.push(te)}oe===0&&re.push(H)}}q=gi.triangulateShape(le,re)}let W=q.length,Z=g+x;for(let le=0;le<C;le++){let re=f?U(S[le],G[le],Z):S[le];y?(I.copy(E.normals[0]).multiplyScalar(re.x),w.copy(E.binormals[0]).multiplyScalar(re.y),L.copy(b[0]).add(I).add(w),ie(L.x,L.y,L.z)):ie(re.x,re.y,0)}for(let le=1;le<=h;le++)for(let re=0;re<C;re++){let ae=f?U(S[re],G[re],Z):S[re];y?(I.copy(E.normals[le]).multiplyScalar(ae.x),w.copy(E.binormals[le]).multiplyScalar(ae.y),L.copy(b[le]).add(I).add(w),ie(L.x,L.y,L.z)):ie(ae.x,ae.y,u/h*le)}for(let le=m-1;le>=0;le--){let re=le/m,ae=d*Math.cos(re*Math.PI/2),oe=g*Math.sin(re*Math.PI/2)+x;for(let ve=0,ue=F.length;ve<ue;ve++){let fe=U(F[ve],B[ve],oe);ie(fe.x,fe.y,u+ae)}for(let ve=0,ue=M.length;ve<ue;ve++){let fe=M[ve];k=D[ve];for(let ze=0,ke=fe.length;ze<ke;ze++){let H=U(fe[ze],k[ze],oe);y?ie(H.x,H.y+b[h-1].y,b[h-1].x+ae):ie(H.x,H.y,u+ae)}}}X(),Y();function X(){let le=s.length/3;if(f){let re=0,ae=C*re;for(let oe=0;oe<W;oe++){let ve=q[oe];de(ve[2]+ae,ve[1]+ae,ve[0]+ae)}re=h+m*2,ae=C*re;for(let oe=0;oe<W;oe++){let ve=q[oe];de(ve[0]+ae,ve[1]+ae,ve[2]+ae)}}else{for(let re=0;re<W;re++){let ae=q[re];de(ae[2],ae[1],ae[0])}for(let re=0;re<W;re++){let ae=q[re];de(ae[0]+C*h,ae[1]+C*h,ae[2]+C*h)}}n.addGroup(le,s.length/3-le,0)}function Y(){let le=s.length/3,re=0;ne(F,re),re+=F.length;for(let ae=0,oe=M.length;ae<oe;ae++){let ve=M[ae];ne(ve,re),re+=ve.length}n.addGroup(le,s.length/3-le,1)}function ne(le,re){let ae=le.length;for(;--ae>=0;){let oe=ae,ve=ae-1;ve<0&&(ve=le.length-1);for(let ue=0,fe=h+m*2;ue<fe;ue++){let ze=C*ue,ke=C*(ue+1),H=re+oe+ze,N=re+ve+ze,K=re+ve+ke,te=re+oe+ke;Me(H,N,K,te)}}}function ie(le,re,ae){l.push(le),l.push(re),l.push(ae)}function de(le,re,ae){He(le),He(re),He(ae);let oe=s.length/3,ve=v.generateTopUV(n,s,oe-3,oe-2,oe-1);z(ve[0]),z(ve[1]),z(ve[2])}function Me(le,re,ae,oe){He(le),He(re),He(oe),He(re),He(ae),He(oe);let ve=s.length/3,ue=v.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);z(ue[0]),z(ue[1]),z(ue[3]),z(ue[1]),z(ue[2]),z(ue[3])}function He(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function z(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return M0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Va[s.type]().fromJSON(s)),new i(n,e.options)}},_0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(f,1-g),new ce(x,1-p)]:[new ce(a,1-l),new ce(h,1-u),new ce(d,1-g),new ce(m,1-p)]}};function M0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oi=class i extends Je{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new V,f=new ce,d=new V,g=new V,x=new V,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let b=n+v*h*s,y=Math.sin(b),E=Math.cos(b);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*y,u.y=e[w].y,u.z=e[w].x*E,o.push(u.x,u.y,u.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);let I=l[3*w+0]*y,L=l[3*w+1],R=l[3*w+0]*E;c.push(I,L,R)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,E=y,w=y+e.length,I=y+e.length+1,L=y+1;r.push(E,w,L),r.push(I,L,w)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ao=class i extends ka{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mt=class i extends Je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let b=0;b<c;b++){let y=b*u-r;g.push(y,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let b=v+c*p,y=v+c*(p+1),E=v+1+c*(p+1),w=v+1+c*p;d.push(b,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Rs=class i extends Je{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new V,g=new ce;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,b=v,y=v+n+1,E=v+n+2,w=v+1;a.push(b,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Cs=class i extends Je{constructor(e=new Pt([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;gi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];gi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=gi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],b=v[0]+u,y=v[1]+u,E=v[2]+u;n.push(b,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return b0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function b0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ht=class i extends Je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+y,1-b),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let b=h[p][v+1],y=h[p][v],E=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(b,y,w),(p!==n-1||l<Math.PI)&&d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lt=class i extends Je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new V,u=new V,f=new V;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kn=class i extends Je{constructor(e=new Eo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new ce,h=new V,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),v(),p()}function m(b){h=e.getPointAt(b/t,h);let y=o.normals[b],E=o.binormals[b];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,L=Math.sin(I),R=-Math.cos(I);l.x=R*y.x+L*E.x,l.y=R*y.y+L*E.y,l.z=R*y.z+L*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let E=(s+1)*(b-1)+(y-1),w=(s+1)*b+(y-1),I=(s+1)*b+y,L=(s+1)*(b-1)+y;g.push(E,w,L),g.push(w,I,L)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)c.x=b/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Va[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ge=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ro=class extends Ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends Is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=e,a=2*t-n;break;case rh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=e,l=2*n-t;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+b*o[l+E]+y*o[u+E];return r}},Ya=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Za=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&E0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=La;var ss=class extends Hn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=oo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var $a=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Hn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=oo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="vector";var Qa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$d=new Qa,ec=class{constructor(e){this.manager=e!==void 0?e:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ps=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},th=new je,td=new V,nd=new V,tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var id=new je,eo=new V,nh=new V,uh=class extends tc{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(eo),nh.copy(n.position),nh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nh),n.updateMatrixWorld(),s.makeTranslation(-eo.x,-eo.y,-eo.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id,n.coordinateSystem,n.reversedDepth)}},yi=class extends Sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ls=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends tc{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ph="\\[\\]\\.:\\/",S0=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",w0="[^"+Ph.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Lh),A0=/(WCOD+)?/.source.replace("WCOD",w0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),I0=new RegExp("^"+T0+A0+R0+C0+"$"),P0=["material","materials","bones","map"],fh=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(e){let t=I0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=fh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);function Dh(i,e,t,n){let s=L0(n);switch(t){case bh:return i*e;case vc:return i*e/s.components*s.byteLength;case yc:return i*e/s.components*s.byteLength;case Sh:return i*e*2/s.components*s.byteLength;case _c:return i*e*2/s.components*s.byteLength;case Eh:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case Mc:return i*e*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case wc:return Math.max(i,16)*Math.max(e,8)/4;case bc:case Sc:return Math.max(i,8)*Math.max(e,8)/2;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L0(i){switch(i){case ai:case vh:return{byteLength:1,components:1};case wr:case yh:case Mi:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case os:case mc:case ci:return{byteLength:4,components:1};case _h:case Mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function k0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,Og=`struct PhysicalMaterial {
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
}`,kg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,q1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,cx=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,dx=`#define TOON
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
}`,fx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:H0,alphahash_pars_fragment:z0,alphamap_fragment:V0,alphamap_pars_fragment:G0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:$0,bsdfs:j0,iridescence_fragment:Q0,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:og,color_pars_vertex:ag,color_vertex:cg,common:lg,cube_uv_reflection_fragment:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:xg,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:_g,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Lg,envmap_vertex:bg,fog_vertex:Eg,fog_pars_vertex:Sg,fog_fragment:wg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Pg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:Fg,lights_physical_fragment:Bg,lights_physical_pars_fragment:Og,lights_fragment_begin:kg,lights_fragment_maps:Hg,lights_fragment_end:zg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:$g,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:e1,morphtarget_pars_vertex:t1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:d1,opaque_fragment:f1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:x1,dithering_pars_fragment:v1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:b1,shadowmap_vertex:E1,shadowmask_pars_fragment:S1,skinbase_vertex:w1,skinning_pars_vertex:T1,skinning_vertex:A1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:I1,tonemapping_fragment:P1,tonemapping_pars_fragment:L1,transmission_fragment:D1,transmission_pars_fragment:U1,uv_pars_fragment:N1,uv_pars_vertex:F1,uv_vertex:B1,worldpos_vertex:O1,background_vert:k1,background_frag:H1,backgroundCube_vert:z1,backgroundCube_frag:V1,cube_vert:G1,cube_frag:W1,depth_vert:X1,depth_frag:q1,distanceRGBA_vert:Y1,distanceRGBA_frag:Z1,equirect_vert:J1,equirect_frag:K1,linedashed_vert:$1,linedashed_frag:j1,meshbasic_vert:Q1,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:cx,meshphysical_vert:lx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:dx,points_vert:fx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:vx},Se={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},bi={basic:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:hn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:hn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ue(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:hn([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:hn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:hn([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:hn([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:hn([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:hn([Se.lights,Se.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};bi.physical={uniforms:hn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var jc={r:0,b:0,g:0},Os=new Tn,yx=new je;function _x(i,e,t,n,s,r,o){let a=new Ue(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1,E=g(b);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===Lo)?(h===void 0&&(h=new Te(new $e(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Bs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(y.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(Os)),h.material.toneMapped=ct.getTransfer(E.colorSpace)!==pt,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Te(new Mt(2,2),new At({name:"BackgroundMaterial",uniforms:Bs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ct.getTransfer(E.colorSpace)!==pt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(jc,Ch(i)),n.buffers.color.setClear(jc.r,jc.g,jc.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m,dispose:v}}function Mx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,M,_,T,P){let F=!1,U=u(T,_,M);r!==U&&(r=U,c(r.object)),F=d(S,T,_,P),F&&g(S,T,_,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(S,M,_,T),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,M,_){let T=_.wireframe===!0,P=n[S.id];P===void 0&&(P={},n[S.id]=P);let F=P[M.id];F===void 0&&(F={},P[M.id]=F);let U=F[T];return U===void 0&&(U=f(l()),F[T]=U),U}function f(S){let M=[],_=[],T=[];for(let P=0;P<t;P++)M[P]=0,_[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:_,attributeDivisors:T,object:S,attributes:{},index:null}}function d(S,M,_,T){let P=r.attributes,F=M.attributes,U=0,C=_.getAttributes();for(let A in C)if(C[A].location>=0){let D=P[A],k=F[A];if(k===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),D===void 0||D.attribute!==k||k&&D.data!==k.data)return!0;U++}return r.attributesNum!==U||r.index!==T}function g(S,M,_,T){let P={},F=M.attributes,U=0,C=_.getAttributes();for(let A in C)if(C[A].location>=0){let D=F[A];D===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(D=S.instanceColor));let k={};k.attribute=D,D&&D.data&&(k.data=D.data),P[A]=k,U++}r.attributes=P,r.attributesNum=U,r.index=T}function x(){let S=r.newAttributes;for(let M=0,_=S.length;M<_;M++)S[M]=0}function m(S){p(S,0)}function p(S,M){let _=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;_[S]=1,T[S]===0&&(i.enableVertexAttribArray(S),T[S]=1),P[S]!==M&&(i.vertexAttribDivisor(S,M),P[S]=M)}function v(){let S=r.newAttributes,M=r.enabledAttributes;for(let _=0,T=M.length;_<T;_++)M[_]!==S[_]&&(i.disableVertexAttribArray(_),M[_]=0)}function b(S,M,_,T,P,F,U){U===!0?i.vertexAttribIPointer(S,M,_,P,F):i.vertexAttribPointer(S,M,_,T,P,F)}function y(S,M,_,T){x();let P=T.attributes,F=_.getAttributes(),U=M.defaultAttributeValues;for(let C in F){let A=F[C];if(A.location>=0){let B=P[C];if(B===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),B!==void 0){let D=B.normalized,k=B.itemSize,G=e.get(B);if(G===void 0)continue;let q=G.buffer,W=G.type,Z=G.bytesPerElement,X=W===i.INT||W===i.UNSIGNED_INT||B.gpuType===mc;if(B.isInterleavedBufferAttribute){let Y=B.data,ne=Y.stride,ie=B.offset;if(Y.isInstancedInterleavedBuffer){for(let de=0;de<A.locationSize;de++)p(A.location+de,Y.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let de=0;de<A.locationSize;de++)m(A.location+de);i.bindBuffer(i.ARRAY_BUFFER,q);for(let de=0;de<A.locationSize;de++)b(A.location+de,k/A.locationSize,W,D,ne*Z,(ie+k/A.locationSize*de)*Z,X)}else{if(B.isInstancedBufferAttribute){for(let Y=0;Y<A.locationSize;Y++)p(A.location+Y,B.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Y=0;Y<A.locationSize;Y++)m(A.location+Y);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Y=0;Y<A.locationSize;Y++)b(A.location+Y,k/A.locationSize,W,D,k*Z,k/A.locationSize*Y*Z,X)}}else if(U!==void 0){let D=U[C];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(A.location,D);break;case 3:i.vertexAttrib3fv(A.location,D);break;case 4:i.vertexAttrib4fv(A.location,D);break;default:i.vertexAttrib1fv(A.location,D)}}}}v()}function E(){L();for(let S in n){let M=n[S];for(let _ in M){let T=M[_];for(let P in T)h(T[P].object),delete T[P];delete M[_]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let M=n[S.id];for(let _ in M){let T=M[_];for(let P in T)h(T[P].object),delete T[P];delete M[_]}delete n[S.id]}function I(S){for(let M in n){let _=n[M];if(_[S.id]===void 0)continue;let T=_[S.id];for(let P in T)h(T[P].object),delete T[P];delete _[S.id]}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function bx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==ai&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ci&&!L)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:E,maxSamples:w}}function Sx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=p.clippingState||null;l.value=y,y=h(g,f,b,d);for(let E=0;E!==b;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function wx(i){let e=new WeakMap;function t(o,a){return a===dc?o.mapping=Us:a===fc&&(o.mapping=Ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dc||a===fc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Oa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Cr=4,jd=[.125,.215,.35,.446,.526,.582],zs=20,Uh=new Ls,Qd=new Ue,Nh=null,Fh=0,Bh=0,Oh=!1,Hs=(1+Math.sqrt(5))/2,Rr=1/Hs,ef=[new V(-Hs,Rr,0),new V(Hs,Rr,0),new V(-Rr,0,Hs),new V(Rr,0,Hs),new V(0,Hs,-Rr),new V(0,Hs,Rr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Tx=new V,Pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Tx}=r;Nh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nh,Fh,Bh),this._renderer.xr.enabled=Oh,e.scissorTest=!1,Qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Mi,format:Yn,colorSpace:Ss,depthBuffer:!1},s=tf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(r)),this._blurMaterial=Rx(r,e,t)}return s}_compileMaterial(e){let t=new Te(this._lodPlanes[0],e);this._renderer.compile(t,Uh)}_sceneToCubeUV(e,t,n,s,r){let l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Qd),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new lt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Te(new $e,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Qd),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let E=this._cubeSize;Qc(s,y*E,b>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Us||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Qc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Uh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ef[(s-r-1)%ef.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Te(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):zs;m>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);let p=[],v=0;for(let I=0;I<zs;++I){let L=I/x,R=Math.exp(-L*L/2);p.push(R),I===0?v+=R:I<m&&(v+=2*R)}for(let I=0;I<p.length;I++)p[I]=p[I]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let y=this._sizeLods[s],E=3*y*(s>b-Cr?s-b+Cr:0),w=4*(this._cubeSize-y);Qc(t,E,w,3*y,2*y),l.setRenderTarget(t),l.render(u,Uh)}};function Ax(i){let e=[],t=[],n=[],s=i,r=i-Cr+1+jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Cr?l=jd[o-i+Cr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let w=0;w<d;w++){let I=w%3*2/3-1,L=w>2?0:-1,R=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];v.set(R,x*g*w),b.set(f,m*g*w);let S=[w,w,w,w,w,w];y.set(S,p*g*w)}let E=new Je;E.setAttribute("position",new it(v,x)),E.setAttribute("uv",new it(b,m)),E.setAttribute("faceIndex",new it(y,p)),e.push(E),s>Cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tf(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Rx(i,e,t){let n=new Float32Array(zs),s=new V(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function nf(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function sf(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Zh(){return`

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
	`}function Cx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===dc||l===fc,h=l===Us||l===Ns;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Pr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Pr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let b=0,y=v.length;b<y;b+=3){let E=v[b+0],w=v[b+1],I=v[b+2];f.push(E,w,w,I,I,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let E=b+0,w=b+1,I=b+2;f.push(E,w,w,I,I,E)}}else return;let m=new(Rh(f)?po:fo)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Lx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*E*4*u),I=new ho(w,y,E,u);I.type=ci,I.needsUpdate=!0;let L=b*4;for(let S=0;S<u;S++){let M=m[S],_=p[S],T=v[S],P=y*E*4*S;for(let F=0;F<M.count;F++){let U=F*L;d===!0&&(s.fromBufferAttribute(M,F),w[P+U+0]=s.x,w[P+U+1]=s.y,w[P+U+2]=s.z,w[P+U+3]=0),g===!0&&(s.fromBufferAttribute(_,F),w[P+U+4]=s.x,w[P+U+5]=s.y,w[P+U+6]=s.z,w[P+U+7]=0),x===!0&&(s.fromBufferAttribute(T,F),w[P+U+8]=s.x,w[P+U+9]=s.y,w[P+U+10]=s.z,w[P+U+11]=T.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new ce(y,E)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Nx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ef=new vn,rf=new xo(1,1),Sf=new ho,wf=new Na,Tf=new go,of=[],af=[],cf=new Float32Array(16),lf=new Float32Array(9),hf=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nl(i,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),qt(t,n)}}function zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),qt(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),qt(t,n)}}function Gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rf.compareFunction=wh,r=rf):r=Ef,t.setTexture2D(e||r,s)}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wf,s)}function Qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Tf,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sf,s)}function tv(i){switch(i){case 5126:return Fx;case 35664:return Bx;case 35665:return Ox;case 35666:return kx;case 35674:return Hx;case 35675:return zx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(i,e){i.uniform1fv(this.addr,e)}function iv(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function sv(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function rv(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function ov(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function av(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cv(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lv(i,e){i.uniform1iv(this.addr,e)}function hv(i,e){i.uniform2iv(this.addr,e)}function uv(i,e){i.uniform3iv(this.addr,e)}function dv(i,e){i.uniform4iv(this.addr,e)}function fv(i,e){i.uniform1uiv(this.addr,e)}function pv(i,e){i.uniform2uiv(this.addr,e)}function mv(i,e){i.uniform3uiv(this.addr,e)}function gv(i,e){i.uniform4uiv(this.addr,e)}function xv(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ef,r[o])}function vv(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wf,r[o])}function yv(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Tf,r[o])}function _v(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Sf,r[o])}function Mv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return _v}}var Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function uf(i,e){i.seq.push(e),i.map[e.id]=e}function bv(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),o=kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uf(t,c===void 0?new Hh(a,i,e):new zh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vh(a),uf(t,u)),t=u}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);bv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ev=37297,Sv=0;function wv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ff=new Qe;function Tv(i){ct._getMatrix(ff,ct.workingColorSpace,i);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ao:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+wv(i.getShaderSource(e),a)}else return r}function Av(i,e){let t=Tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rv(i,e){let t;switch(e){case Ad:t="Linear";break;case Rd:t="Reinhard";break;case Cd:t="Cineon";break;case Id:t="ACESFilmic";break;case uc:t="AgX";break;case Ld:t="Neutral";break;case Pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new V;function Cv(){ct.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ko(i){return i!==""}function mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(Dv,Nv)}var Uv=new Map;function Nv(i,e){let t=tt[e];if(t===void 0){let n=Uv.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gh(t)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(Fv,Bv)}function Bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ov(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===od?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function kv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function zv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hc:e="ENVMAP_BLENDING_MULTIPLY";break;case wd:e="ENVMAP_BLENDING_MIX";break;case Td:e="ENVMAP_BLENDING_ADD";break}return e}function Vv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ov(t),c=kv(t),h=Hv(t),u=zv(t),f=Vv(t),d=Iv(t),g=Pv(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(m=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?tt.tonemapping_pars_fragment:"",t.toneMapping!==ki?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Av("linearToOutputTexel",t.outputColorSpace),Cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=Gh(o),o=mf(o,t),o=gf(o,t),a=Gh(a),a=mf(a,t),a=gf(a,t),o=xf(o),a=xf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+m+o,y=v+p+a,E=df(s,s.VERTEX_SHADER,b),w=df(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(M){if(i.debug.checkShaderErrors){let _=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(w)||"",F=_.trim(),U=T.trim(),C=P.trim(),A=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,w);else{let D=pf(s,E,"vertex"),k=pf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+D+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||C==="")&&(B=!1);B&&(M.diagnostics={runnable:A,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:C,prefix:p}})}s.deleteShader(E),s.deleteShader(w),L=new Ir(s,x),R=Lv(s,x)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Ev)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var Wv=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=Wv++,this.code=e,this.usedTimes=0}};function Xv(i,e,t,n,s,r,o){let a=new uo,l=new Wh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(R){return c.add(R),R===0?"uv":`uv${R}`}function m(R,S,M,_,T){let P=_.fog,F=T.geometry,U=R.isMeshStandardMaterial?_.environment:null,C=(R.isMeshStandardMaterial?t:e).get(R.envMap||U),A=C&&C.mapping===Lo?C.image.height:null,B=g[R.type];R.precision!==null&&(d=s.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));let D=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,k=D!==void 0?D.length:0,G=0;F.morphAttributes.position!==void 0&&(G=1),F.morphAttributes.normal!==void 0&&(G=2),F.morphAttributes.color!==void 0&&(G=3);let q,W,Z,X;if(B){let ft=bi[B];q=ft.vertexShader,W=ft.fragmentShader}else q=R.vertexShader,W=R.fragmentShader,l.update(R),Z=l.getVertexShaderID(R),X=l.getFragmentShaderID(R);let Y=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ie=T.isInstancedMesh===!0,de=T.isBatchedMesh===!0,Me=!!R.map,He=!!R.matcap,z=!!C,le=!!R.aoMap,re=!!R.lightMap,ae=!!R.bumpMap,oe=!!R.normalMap,ve=!!R.displacementMap,ue=!!R.emissiveMap,fe=!!R.metalnessMap,ze=!!R.roughnessMap,ke=R.anisotropy>0,H=R.clearcoat>0,N=R.dispersion>0,K=R.iridescence>0,te=R.sheen>0,pe=R.transmission>0,se=ke&&!!R.anisotropyMap,Le=H&&!!R.clearcoatMap,me=H&&!!R.clearcoatNormalMap,Ne=H&&!!R.clearcoatRoughnessMap,Fe=K&&!!R.iridescenceMap,ge=K&&!!R.iridescenceThicknessMap,Re=te&&!!R.sheenColorMap,qe=te&&!!R.sheenRoughnessMap,Oe=!!R.specularMap,we=!!R.specularColorMap,et=!!R.specularIntensityMap,J=pe&&!!R.transmissionMap,_e=pe&&!!R.thicknessMap,be=!!R.gradientMap,Pe=!!R.alphaMap,xe=R.alphaTest>0,he=!!R.alphaHash,Be=!!R.extensions,Ke=ki;R.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let Et={shaderID:B,shaderType:R.type,shaderName:R.name,vertexShader:q,fragmentShader:W,defines:R.defines,customVertexShaderID:Z,customFragmentShaderID:X,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:de,batchingColor:de&&T._colorsTexture!==null,instancing:ie,instancingColor:ie&&T.instanceColor!==null,instancingMorph:ie&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ss,alphaToCoverage:!!R.alphaToCoverage,map:Me,matcap:He,envMap:z,envMapMode:z&&C.mapping,envMapCubeUVHeight:A,aoMap:le,lightMap:re,bumpMap:ae,normalMap:oe,displacementMap:f&&ve,emissiveMap:ue,normalMapObjectSpace:oe&&R.normalMapType===Fd,normalMapTangentSpace:oe&&R.normalMapType===Kc,metalnessMap:fe,roughnessMap:ze,anisotropy:ke,anisotropyMap:se,clearcoat:H,clearcoatMap:Le,clearcoatNormalMap:me,clearcoatRoughnessMap:Ne,dispersion:N,iridescence:K,iridescenceMap:Fe,iridescenceThicknessMap:ge,sheen:te,sheenColorMap:Re,sheenRoughnessMap:qe,specularMap:Oe,specularColorMap:we,specularIntensityMap:et,transmission:pe,transmissionMap:J,thicknessMap:_e,gradientMap:be,opaque:R.transparent===!1&&R.blending===bs&&R.alphaToCoverage===!1,alphaMap:Pe,alphaTest:xe,alphaHash:he,combine:R.combine,mapUv:Me&&x(R.map.channel),aoMapUv:le&&x(R.aoMap.channel),lightMapUv:re&&x(R.lightMap.channel),bumpMapUv:ae&&x(R.bumpMap.channel),normalMapUv:oe&&x(R.normalMap.channel),displacementMapUv:ve&&x(R.displacementMap.channel),emissiveMapUv:ue&&x(R.emissiveMap.channel),metalnessMapUv:fe&&x(R.metalnessMap.channel),roughnessMapUv:ze&&x(R.roughnessMap.channel),anisotropyMapUv:se&&x(R.anisotropyMap.channel),clearcoatMapUv:Le&&x(R.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(R.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(R.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(R.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(R.sheenRoughnessMap.channel),specularMapUv:Oe&&x(R.specularMap.channel),specularColorMapUv:we&&x(R.specularColorMap.channel),specularIntensityMapUv:et&&x(R.specularIntensityMap.channel),transmissionMapUv:J&&x(R.transmissionMap.channel),thicknessMapUv:_e&&x(R.thicknessMap.channel),alphaMapUv:Pe&&x(R.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(oe||ke),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!F.attributes.uv&&(Me||Pe),fog:!!P,useFog:R.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:T.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:G,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Me&&R.map.isVideoTexture===!0&&ct.getTransfer(R.map.colorSpace)===pt,decodeVideoTextureEmissive:ue&&R.emissiveMap.isVideoTexture===!0&&ct.getTransfer(R.emissiveMap.colorSpace)===pt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===$t,flipSided:R.side===en,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Be&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&R.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(R){let S=[];if(R.shaderID?S.push(R.shaderID):(S.push(R.customVertexShaderID),S.push(R.customFragmentShaderID)),R.defines!==void 0)for(let M in R.defines)S.push(M),S.push(R.defines[M]);return R.isRawShaderMaterial===!1&&(v(S,R),b(S,R),S.push(i.outputColorSpace)),S.push(R.customProgramCacheKey),S.join()}function v(R,S){R.push(S.precision),R.push(S.outputColorSpace),R.push(S.envMapMode),R.push(S.envMapCubeUVHeight),R.push(S.mapUv),R.push(S.alphaMapUv),R.push(S.lightMapUv),R.push(S.aoMapUv),R.push(S.bumpMapUv),R.push(S.normalMapUv),R.push(S.displacementMapUv),R.push(S.emissiveMapUv),R.push(S.metalnessMapUv),R.push(S.roughnessMapUv),R.push(S.anisotropyMapUv),R.push(S.clearcoatMapUv),R.push(S.clearcoatNormalMapUv),R.push(S.clearcoatRoughnessMapUv),R.push(S.iridescenceMapUv),R.push(S.iridescenceThicknessMapUv),R.push(S.sheenColorMapUv),R.push(S.sheenRoughnessMapUv),R.push(S.specularMapUv),R.push(S.specularColorMapUv),R.push(S.specularIntensityMapUv),R.push(S.transmissionMapUv),R.push(S.thicknessMapUv),R.push(S.combine),R.push(S.fogExp2),R.push(S.sizeAttenuation),R.push(S.morphTargetsCount),R.push(S.morphAttributeCount),R.push(S.numDirLights),R.push(S.numPointLights),R.push(S.numSpotLights),R.push(S.numSpotLightMaps),R.push(S.numHemiLights),R.push(S.numRectAreaLights),R.push(S.numDirLightShadows),R.push(S.numPointLightShadows),R.push(S.numSpotLightShadows),R.push(S.numSpotLightShadowsWithMaps),R.push(S.numLightProbes),R.push(S.shadowMapType),R.push(S.toneMapping),R.push(S.numClippingPlanes),R.push(S.numClipIntersection),R.push(S.depthPacking)}function b(R,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),R.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),R.push(a.mask)}function y(R){let S=g[R.type],M;if(S){let _=bi[S];M=$c.clone(_.uniforms)}else M=R.uniforms;return M}function E(R,S){let M;for(let _=0,T=h.length;_<T;_++){let P=h[_];if(P.cacheKey===S){M=P,++M.usedTimes;break}}return M===void 0&&(M=new Gv(i,S,R,r),h.push(M)),M}function w(R){if(--R.usedTimes===0){let S=h.indexOf(R);h[S]=h[h.length-1],h.pop(),R.destroy()}}function I(R){l.remove(R)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:L}}function qv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _f(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Yv),n.length>1&&n.sort(f||yf),s.length>1&&s.sort(f||yf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Zv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _f,i.set(n,[o])):s>=r.length?(o=new _f,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ue};break;case"SpotLight":t={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $v=0;function jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qv(i){let e=new Jv,t=Kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new je,o=new je;function a(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,b=0,y=0,E=0,w=0,I=0;c.sort(jv);for(let R=0,S=c.length;R<S;R++){let M=c[R],_=M.color,T=M.intensity,P=M.distance,F=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=_.r*T,u+=_.g*T,f+=_.b*T;else if(M.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(M.sh.coefficients[U],T);I++}else if(M.isDirectionalLight){let U=e.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let C=M.shadow,A=t.get(M);A.shadowIntensity=C.intensity,A.shadowBias=C.bias,A.shadowNormalBias=C.normalBias,A.shadowRadius=C.radius,A.shadowMapSize=C.mapSize,n.directionalShadow[d]=A,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=M.shadow.matrix,v++}n.directional[d]=U,d++}else if(M.isSpotLight){let U=e.get(M);U.position.setFromMatrixPosition(M.matrixWorld),U.color.copy(_).multiplyScalar(T),U.distance=P,U.coneCos=Math.cos(M.angle),U.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),U.decay=M.decay,n.spot[x]=U;let C=M.shadow;if(M.map&&(n.spotLightMap[E]=M.map,E++,C.updateMatrices(M),M.castShadow&&w++),n.spotLightMatrix[x]=C.matrix,M.castShadow){let A=t.get(M);A.shadowIntensity=C.intensity,A.shadowBias=C.bias,A.shadowNormalBias=C.normalBias,A.shadowRadius=C.radius,A.shadowMapSize=C.mapSize,n.spotShadow[x]=A,n.spotShadowMap[x]=F,y++}x++}else if(M.isRectAreaLight){let U=e.get(M);U.color.copy(_).multiplyScalar(T),U.halfWidth.set(M.width*.5,0,0),U.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=U,m++}else if(M.isPointLight){let U=e.get(M);if(U.color.copy(M.color).multiplyScalar(M.intensity),U.distance=M.distance,U.decay=M.decay,M.castShadow){let C=M.shadow,A=t.get(M);A.shadowIntensity=C.intensity,A.shadowBias=C.bias,A.shadowNormalBias=C.normalBias,A.shadowRadius=C.radius,A.shadowMapSize=C.mapSize,A.shadowCameraNear=C.camera.near,A.shadowCameraFar=C.camera.far,n.pointShadow[g]=A,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=M.shadow.matrix,b++}n.point[g]=U,g++}else if(M.isHemisphereLight){let U=e.get(M);U.skyColor.copy(M.color).multiplyScalar(T),U.groundColor.copy(M.groundColor).multiplyScalar(T),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==E||L.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=I,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=E,L.numLightProbes=I,n.version=$v++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Mf(i){let e=new Qv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ey(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mf(i),e.set(s,[a])):r>=o.length?(a=new Mf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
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
}`;function iy(i,e,t){let n=new _r,s=new ce,r=new ce,o=new ut,a=new Wa({depthPacking:Nd}),l=new Xa,c={},h=t.maxTextureSize,u={[Di]:en,[en]:Di,[$t]:$t},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ty,fragmentShader:ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let p=this.type;this.render=function(w,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let R=i.getRenderTarget(),S=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),_=i.state;_.setBlending(Oi),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let T=p!==_i&&this.type===_i,P=p===_i&&this.type!==_i;for(let F=0,U=w.length;F<U;F++){let C=w[F],A=C.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let B=A.getFrameExtents();if(s.multiply(B),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,A.mapSize.y=r.y)),A.map===null||T===!0||P===!0){let k=this.type!==_i?{minFilter:Sn,magFilter:Sn}:{};A.map!==null&&A.map.dispose(),A.map=new wn(s.x,s.y,k),A.map.texture.name=C.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let D=A.getViewportCount();for(let k=0;k<D;k++){let G=A.getViewport(k);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),_.viewport(o),A.updateMatrices(C,k),n=A.getFrustum(),y(I,L,A.camera,C,this.type)}A.isPointLightShadow!==!0&&this.type===_i&&v(A,L),A.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,S,M)};function v(w,I){let L=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(I,null,L,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(I,null,L,d,x,null)}function b(w,I,L,R){let S=null,M=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)S=M;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let _=S.uuid,T=I.uuid,P=c[_];P===void 0&&(P={},c[_]=P);let F=P[T];F===void 0&&(F=S.clone(),P[T]=F,I.addEventListener("dispose",E)),S=F}if(S.visible=I.visible,S.wireframe=I.wireframe,R===_i?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:u[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let _=i.properties.get(S);_.light=L}return S}function y(w,I,L,R,S){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===_i)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let T=e.update(w),P=w.material;if(Array.isArray(P)){let F=T.groups;for(let U=0,C=F.length;U<C;U++){let A=F[U],B=P[A.materialIndex];if(B&&B.visible){let D=b(w,B,R,S);w.onBeforeShadow(i,w,I,L,T,D,A),i.renderBufferDirect(L,null,T,D,w,A),w.onAfterShadow(i,w,I,L,T,D,A)}}}else if(P.visible){let F=b(w,P,R,S);w.onBeforeShadow(i,w,I,L,T,F,null),i.renderBufferDirect(L,null,T,F,w,null),w.onAfterShadow(i,w,I,L,T,F,null)}}let _=w.children;for(let T=0,P=_.length;T<P;T++)y(_[T],I,L,R,S)}function E(w){w.target.removeEventListener("dispose",E);for(let L in c){let R=c[L],S=w.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}var sy={[ic]:sc,[rc]:cc,[oc]:lc,[Es]:ac,[sc]:ic,[cc]:rc,[lc]:oc,[ac]:Es};function ry(i,e){function t(){let J=!1,_e=new ut,be=null,Pe=new ut(0,0,0,0);return{setMask:function(xe){be!==xe&&!J&&(i.colorMask(xe,xe,xe,xe),be=xe)},setLocked:function(xe){J=xe},setClear:function(xe,he,Be,Ke,Et){Et===!0&&(xe*=Ke,he*=Ke,Be*=Ke),_e.set(xe,he,Be,Ke),Pe.equals(_e)===!1&&(i.clearColor(xe,he,Be,Ke),Pe.copy(_e))},reset:function(){J=!1,be=null,Pe.set(-1,0,0,0)}}}function n(){let J=!1,_e=!1,be=null,Pe=null,xe=null;return{setReversed:function(he){if(_e!==he){let Be=e.get("EXT_clip_control");he?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),_e=he;let Ke=xe;xe=null,this.setClear(Ke)}},getReversed:function(){return _e},setTest:function(he){he?Y(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(he){be!==he&&!J&&(i.depthMask(he),be=he)},setFunc:function(he){if(_e&&(he=sy[he]),Pe!==he){switch(he){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=he}},setLocked:function(he){J=he},setClear:function(he){xe!==he&&(_e&&(he=1-he),i.clearDepth(he),xe=he)},reset:function(){J=!1,be=null,Pe=null,xe=null,_e=!1}}}function s(){let J=!1,_e=null,be=null,Pe=null,xe=null,he=null,Be=null,Ke=null,Et=null;return{setTest:function(ft){J||(ft?Y(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(ft){_e!==ft&&!J&&(i.stencilMask(ft),_e=ft)},setFunc:function(ft,wi,mi){(be!==ft||Pe!==wi||xe!==mi)&&(i.stencilFunc(ft,wi,mi),be=ft,Pe=wi,xe=mi)},setOp:function(ft,wi,mi){(he!==ft||Be!==wi||Ke!==mi)&&(i.stencilOp(ft,wi,mi),he=ft,Be=wi,Ke=mi)},setLocked:function(ft){J=ft},setClear:function(ft){Et!==ft&&(i.clearStencil(ft),Et=ft)},reset:function(){J=!1,_e=null,be=null,Pe=null,xe=null,he=null,Be=null,Ke=null,Et=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,E=null,w=null,I=new Ue(0,0,0),L=0,R=!1,S=null,M=null,_=null,T=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,C=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(A)[1]),U=C>=1):A.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),U=C>=2);let B=null,D={},k=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),q=new ut().fromArray(k),W=new ut().fromArray(G);function Z(J,_e,be,Pe){let xe=new Uint8Array(4),he=i.createTexture();i.bindTexture(J,he),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<be;Be++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(_e+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return he}let X={};X[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Es),ae(!1),oe(ph),Y(i.CULL_FACE),le(Oi);function Y(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function ne(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function ie(J,_e){return u[J]!==_e?(i.bindFramebuffer(J,_e),u[J]=_e,J===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),J===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function de(J,_e){let be=d,Pe=!1;if(J){be=f.get(_e),be===void 0&&(be=[],f.set(_e,be));let xe=J.textures;if(be.length!==xe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Be=xe.length;he<Be;he++)be[he]=i.COLOR_ATTACHMENT0+he;be.length=xe.length,Pe=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(be)}function Me(J){return g!==J?(i.useProgram(J),g=J,!0):!1}let He={[is]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};He[hd]=i.MIN,He[ud]=i.MAX;let z={[dd]:i.ZERO,[fd]:i.ONE,[pd]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[vd]:i.DST_COLOR,[gd]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[Ia]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[Md]:i.CONSTANT_COLOR,[bd]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function le(J,_e,be,Pe,xe,he,Be,Ke,Et,ft){if(J===Oi){x===!0&&(ne(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),J!==ad){if(J!==m||ft!==R){if((p!==is||y!==is)&&(i.blendEquation(i.FUNC_ADD),p=is,y=is),ft)switch(J){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}v=null,b=null,E=null,w=null,I.set(0,0,0),L=0,m=J,R=ft}return}xe=xe||_e,he=he||be,Be=Be||Pe,(_e!==p||xe!==y)&&(i.blendEquationSeparate(He[_e],He[xe]),p=_e,y=xe),(be!==v||Pe!==b||he!==E||Be!==w)&&(i.blendFuncSeparate(z[be],z[Pe],z[he],z[Be]),v=be,b=Pe,E=he,w=Be),(Ke.equals(I)===!1||Et!==L)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Et),I.copy(Ke),L=Et),m=J,R=!1}function re(J,_e){J.side===$t?ne(i.CULL_FACE):Y(i.CULL_FACE);let be=J.side===en;_e&&(be=!be),ae(be),J.blending===bs&&J.transparent===!1?le(Oi):le(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Pe=J.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),ue(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(J){S!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),S=J)}function oe(J){J!==sd?(Y(i.CULL_FACE),J!==M&&(J===ph?i.cullFace(i.BACK):J===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),M=J}function ve(J){J!==_&&(U&&i.lineWidth(J),_=J)}function ue(J,_e,be){J?(Y(i.POLYGON_OFFSET_FILL),(T!==_e||P!==be)&&(i.polygonOffset(_e,be),T=_e,P=be)):ne(i.POLYGON_OFFSET_FILL)}function fe(J){J?Y(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function ze(J){J===void 0&&(J=i.TEXTURE0+F-1),B!==J&&(i.activeTexture(J),B=J)}function ke(J,_e,be){be===void 0&&(B===null?be=i.TEXTURE0+F-1:be=B);let Pe=D[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},D[be]=Pe),(Pe.type!==J||Pe.texture!==_e)&&(B!==be&&(i.activeTexture(be),B=be),i.bindTexture(J,_e||X[J]),Pe.type=J,Pe.texture=_e)}function H(){let J=D[B];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function N(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function te(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pe(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function me(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ne(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Fe(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ge(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Re(J){q.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),q.copy(J))}function qe(J){W.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),W.copy(J))}function Oe(J,_e){let be=c.get(_e);be===void 0&&(be=new WeakMap,c.set(_e,be));let Pe=be.get(J);Pe===void 0&&(Pe=i.getUniformBlockIndex(_e,J.name),be.set(J,Pe))}function we(J,_e){let Pe=c.get(_e).get(J);l.get(_e)!==Pe&&(i.uniformBlockBinding(_e,Pe,J.__bindingPointIndex),l.set(_e,Pe))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,D={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,b=null,y=null,E=null,w=null,I=new Ue(0,0,0),L=0,R=!1,S=null,M=null,_=null,T=null,P=null,q.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ne,bindFramebuffer:ie,drawBuffers:de,useProgram:Me,setBlending:le,setMaterial:re,setFlipSided:ae,setCullFace:oe,setLineWidth:ve,setPolygonOffset:ue,setScissorTest:fe,activeTexture:ze,bindTexture:ke,unbindTexture:H,compressedTexImage2D:N,compressedTexImage3D:K,texImage2D:Fe,texImage3D:ge,updateUBOMapping:Oe,uniformBlockBinding:we,texStorage2D:me,texStorage3D:Ne,texSubImage2D:te,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:Le,scissor:Re,viewport:qe,reset:et}}function oy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,N){return d?new OffscreenCanvas(H,N):lo("canvas")}function x(H,N,K){let te=1,pe=ke(H);if((pe.width>K||pe.height>K)&&(te=K/Math.max(pe.width,pe.height)),te<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let se=Math.floor(te*pe.width),Le=Math.floor(te*pe.height);u===void 0&&(u=g(se,Le));let me=N?g(se,Le):u;return me.width=se,me.height=Le,me.getContext("2d").drawImage(H,0,0,se,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+Le+")."),me}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),H;return H}function m(H){return H.generateMipmaps}function p(H){i.generateMipmap(H)}function v(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(H,N,K,te,pe=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let se=N;if(N===i.RED&&(K===i.FLOAT&&(se=i.R32F),K===i.HALF_FLOAT&&(se=i.R16F),K===i.UNSIGNED_BYTE&&(se=i.R8)),N===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.R8UI),K===i.UNSIGNED_SHORT&&(se=i.R16UI),K===i.UNSIGNED_INT&&(se=i.R32UI),K===i.BYTE&&(se=i.R8I),K===i.SHORT&&(se=i.R16I),K===i.INT&&(se=i.R32I)),N===i.RG&&(K===i.FLOAT&&(se=i.RG32F),K===i.HALF_FLOAT&&(se=i.RG16F),K===i.UNSIGNED_BYTE&&(se=i.RG8)),N===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RG8UI),K===i.UNSIGNED_SHORT&&(se=i.RG16UI),K===i.UNSIGNED_INT&&(se=i.RG32UI),K===i.BYTE&&(se=i.RG8I),K===i.SHORT&&(se=i.RG16I),K===i.INT&&(se=i.RG32I)),N===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGB8UI),K===i.UNSIGNED_SHORT&&(se=i.RGB16UI),K===i.UNSIGNED_INT&&(se=i.RGB32UI),K===i.BYTE&&(se=i.RGB8I),K===i.SHORT&&(se=i.RGB16I),K===i.INT&&(se=i.RGB32I)),N===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),K===i.UNSIGNED_INT&&(se=i.RGBA32UI),K===i.BYTE&&(se=i.RGBA8I),K===i.SHORT&&(se=i.RGBA16I),K===i.INT&&(se=i.RGBA32I)),N===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),N===i.RGBA){let Le=pe?ao:ct.getTransfer(te);K===i.FLOAT&&(se=i.RGBA32F),K===i.HALF_FLOAT&&(se=i.RGBA16F),K===i.UNSIGNED_BYTE&&(se=Le===pt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(H,N){let K;return H?N===null||N===os||N===Tr?K=i.DEPTH24_STENCIL8:N===ci?K=i.DEPTH32F_STENCIL8:N===wr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===os||N===Tr?K=i.DEPTH_COMPONENT24:N===ci?K=i.DEPTH_COMPONENT32F:N===wr&&(K=i.DEPTH_COMPONENT16),K}function E(H,N){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==Sn&&H.minFilter!==_t?Math.log2(Math.max(N.width,N.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?N.mipmaps.length:1}function w(H){let N=H.target;N.removeEventListener("dispose",w),L(N),N.isVideoTexture&&h.delete(N)}function I(H){let N=H.target;N.removeEventListener("dispose",I),S(N)}function L(H){let N=n.get(H);if(N.__webglInit===void 0)return;let K=H.source,te=f.get(K);if(te){let pe=te[N.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&R(H),Object.keys(te).length===0&&f.delete(K)}n.remove(H)}function R(H){let N=n.get(H);i.deleteTexture(N.__webglTexture);let K=H.source,te=f.get(K);delete te[N.__cacheKey],o.memory.textures--}function S(H){let N=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(N.__webglFramebuffer[te]))for(let pe=0;pe<N.__webglFramebuffer[te].length;pe++)i.deleteFramebuffer(N.__webglFramebuffer[te][pe]);else i.deleteFramebuffer(N.__webglFramebuffer[te]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[te])}else{if(Array.isArray(N.__webglFramebuffer))for(let te=0;te<N.__webglFramebuffer.length;te++)i.deleteFramebuffer(N.__webglFramebuffer[te]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let te=0;te<N.__webglColorRenderbuffer.length;te++)N.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[te]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let K=H.textures;for(let te=0,pe=K.length;te<pe;te++){let se=n.get(K[te]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(K[te])}n.remove(H)}let M=0;function _(){M=0}function T(){let H=M;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),M+=1,H}function P(H){let N=[];return N.push(H.wrapS),N.push(H.wrapT),N.push(H.wrapR||0),N.push(H.magFilter),N.push(H.minFilter),N.push(H.anisotropy),N.push(H.internalFormat),N.push(H.format),N.push(H.type),N.push(H.generateMipmaps),N.push(H.premultiplyAlpha),N.push(H.flipY),N.push(H.unpackAlignment),N.push(H.colorSpace),N.join()}function F(H,N){let K=n.get(H);if(H.isVideoTexture&&fe(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let te=H.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(K,H,N);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+N)}function U(H,N){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){X(K,H,N);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+N)}function C(H,N){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){X(K,H,N);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+N)}function A(H,N){let K=n.get(H);if(H.version>0&&K.__version!==H.version){Y(K,H,N);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+N)}let B={[St]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},D={[Sn]:i.NEAREST,[Dd]:i.NEAREST_MIPMAP_NEAREST,[Do]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[pc]:i.LINEAR_MIPMAP_NEAREST,[Dt]:i.LINEAR_MIPMAP_LINEAR},k={[Bd]:i.NEVER,[Gd]:i.ALWAYS,[Od]:i.LESS,[wh]:i.LEQUAL,[kd]:i.EQUAL,[Vd]:i.GEQUAL,[Hd]:i.GREATER,[zd]:i.NOTEQUAL};function G(H,N){if(N.type===ci&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===_t||N.magFilter===pc||N.magFilter===Do||N.magFilter===Dt||N.minFilter===_t||N.minFilter===pc||N.minFilter===Do||N.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,B[N.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,B[N.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,B[N.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,D[N.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,D[N.minFilter]),N.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,k[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Sn||N.minFilter!==Do&&N.minFilter!==Dt||N.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function q(H,N){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,N.addEventListener("dispose",w));let te=N.source,pe=f.get(te);pe===void 0&&(pe={},f.set(te,pe));let se=P(N);if(se!==H.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pe[se].usedTimes++;let Le=pe[H.__cacheKey];Le!==void 0&&(pe[H.__cacheKey].usedTimes--,Le.usedTimes===0&&R(N)),H.__cacheKey=se,H.__webglTexture=pe[se].texture}return K}function W(H,N,K){return Math.floor(Math.floor(H/K)/N)}function Z(H,N,K,te){let se=H.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,K,te,N.data);else{se.sort((ge,Re)=>ge.start-Re.start);let Le=0;for(let ge=1;ge<se.length;ge++){let Re=se[Le],qe=se[ge],Oe=Re.start+Re.count,we=W(qe.start,N.width,4),et=W(Re.start,N.width,4);qe.start<=Oe+1&&we===et&&W(qe.start+qe.count-1,N.width,4)===we?Re.count=Math.max(Re.count,qe.start+qe.count-Re.start):(++Le,se[Le]=qe)}se.length=Le+1;let me=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let ge=0,Re=se.length;ge<Re;ge++){let qe=se[ge],Oe=Math.floor(qe.start/4),we=Math.ceil(qe.count/4),et=Oe%N.width,J=Math.floor(Oe/N.width),_e=we,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,et,J,_e,be,K,te,N.data)}H.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function X(H,N,K){let te=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(te=i.TEXTURE_3D);let pe=q(H,N),se=N.source;t.bindTexture(te,H.__webglTexture,i.TEXTURE0+K);let Le=n.get(se);if(se.version!==Le.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let me=ct.getPrimaries(ct.workingColorSpace),Ne=N.colorSpace===Hi?null:ct.getPrimaries(N.colorSpace),Fe=N.colorSpace===Hi||me===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ge=x(N.image,!1,s.maxTextureSize);ge=ze(N,ge);let Re=r.convert(N.format,N.colorSpace),qe=r.convert(N.type),Oe=b(N.internalFormat,Re,qe,N.colorSpace,N.isVideoTexture);G(te,N);let we,et=N.mipmaps,J=N.isVideoTexture!==!0,_e=Le.__version===void 0||pe===!0,be=se.dataReady,Pe=E(N,ge);if(N.isDepthTexture)Oe=y(N.format===Ar,N.type),_e&&(J?t.texStorage2D(i.TEXTURE_2D,1,Oe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,qe,null));else if(N.isDataTexture)if(et.length>0){J&&_e&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,et[0].width,et[0].height);for(let xe=0,he=et.length;xe<he;xe++)we=et[xe],J?be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,we.width,we.height,Re,qe,we.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,we.width,we.height,0,Re,qe,we.data);N.generateMipmaps=!1}else J?(_e&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,ge.width,ge.height),be&&Z(N,ge,Re,qe)):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,Re,qe,ge.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){J&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Oe,et[0].width,et[0].height,ge.depth);for(let xe=0,he=et.length;xe<he;xe++)if(we=et[xe],N.format!==Yn)if(Re!==null)if(J){if(be)if(N.layerUpdates.size>0){let Be=Dh(we.width,we.height,N.format,N.type);for(let Ke of N.layerUpdates){let Et=we.data.subarray(Ke*Be/we.data.BYTES_PER_ELEMENT,(Ke+1)*Be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ke,we.width,we.height,1,Re,Et)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,we.width,we.height,ge.depth,Re,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,we.width,we.height,ge.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,we.width,we.height,ge.depth,Re,qe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,we.width,we.height,ge.depth,0,Re,qe,we.data)}else{J&&_e&&t.texStorage2D(i.TEXTURE_2D,Pe,Oe,et[0].width,et[0].height);for(let xe=0,he=et.length;xe<he;xe++)we=et[xe],N.format!==Yn?Re!==null?J?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,we.width,we.height,Re,we.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,we.width,we.height,Re,qe,we.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,we.width,we.height,0,Re,qe,we.data)}else if(N.isDataArrayTexture)if(J){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Oe,ge.width,ge.height,ge.depth),be)if(N.layerUpdates.size>0){let xe=Dh(ge.width,ge.height,N.format,N.type);for(let he of N.layerUpdates){let Be=ge.data.subarray(he*xe/ge.data.BYTES_PER_ELEMENT,(he+1)*xe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Re,qe,Be)}N.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ge.width,ge.height,ge.depth,0,Re,qe,ge.data);else if(N.isData3DTexture)J?(_e&&t.texStorage3D(i.TEXTURE_3D,Pe,Oe,ge.width,ge.height,ge.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ge.width,ge.height,ge.depth,0,Re,qe,ge.data);else if(N.isFramebufferTexture){if(_e)if(J)t.texStorage2D(i.TEXTURE_2D,Pe,Oe,ge.width,ge.height);else{let xe=ge.width,he=ge.height;for(let Be=0;Be<Pe;Be++)t.texImage2D(i.TEXTURE_2D,Be,Oe,xe,he,0,Re,qe,null),xe>>=1,he>>=1}}else if(et.length>0){if(J&&_e){let xe=ke(et[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Oe,xe.width,xe.height)}for(let xe=0,he=et.length;xe<he;xe++)we=et[xe],J?be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re,qe,we):t.texImage2D(i.TEXTURE_2D,xe,Oe,Re,qe,we);N.generateMipmaps=!1}else if(J){if(_e){let xe=ke(ge);t.texStorage2D(i.TEXTURE_2D,Pe,Oe,xe.width,xe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Re,qe,ge);m(N)&&p(te),Le.__version=se.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function Y(H,N,K){if(N.image.length!==6)return;let te=q(H,N),pe=N.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+K);let se=n.get(pe);if(pe.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+K);let Le=ct.getPrimaries(ct.workingColorSpace),me=N.colorSpace===Hi?null:ct.getPrimaries(N.colorSpace),Ne=N.colorSpace===Hi||Le===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Fe=N.isCompressedTexture||N.image[0].isCompressedTexture,ge=N.image[0]&&N.image[0].isDataTexture,Re=[];for(let he=0;he<6;he++)!Fe&&!ge?Re[he]=x(N.image[he],!0,s.maxCubemapSize):Re[he]=ge?N.image[he].image:N.image[he],Re[he]=ze(N,Re[he]);let qe=Re[0],Oe=r.convert(N.format,N.colorSpace),we=r.convert(N.type),et=b(N.internalFormat,Oe,we,N.colorSpace),J=N.isVideoTexture!==!0,_e=se.__version===void 0||te===!0,be=pe.dataReady,Pe=E(N,qe);G(i.TEXTURE_CUBE_MAP,N);let xe;if(Fe){J&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,et,qe.width,qe.height);for(let he=0;he<6;he++){xe=Re[he].mipmaps;for(let Be=0;Be<xe.length;Be++){let Ke=xe[Be];N.format!==Yn?Oe!==null?J?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,Ke.width,Ke.height,Oe,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,et,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,0,0,Ke.width,Ke.height,Oe,we,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be,et,Ke.width,Ke.height,0,Oe,we,Ke.data)}}}else{if(xe=N.mipmaps,J&&_e){xe.length>0&&Pe++;let he=ke(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,et,he.width,he.height)}for(let he=0;he<6;he++)if(ge){J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Re[he].width,Re[he].height,Oe,we,Re[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,Re[he].width,Re[he].height,0,Oe,we,Re[he].data);for(let Be=0;Be<xe.length;Be++){let Et=xe[Be].image[he].image;J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,Et.width,Et.height,Oe,we,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,et,Et.width,Et.height,0,Oe,we,Et.data)}}else{J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Oe,we,Re[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,et,Oe,we,Re[he]);for(let Be=0;Be<xe.length;Be++){let Ke=xe[Be];J?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,0,0,Oe,we,Ke.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Be+1,et,Oe,we,Ke.image[he])}}}m(N)&&p(i.TEXTURE_CUBE_MAP),se.__version=pe.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function ne(H,N,K,te,pe,se){let Le=r.convert(K.format,K.colorSpace),me=r.convert(K.type),Ne=b(K.internalFormat,Le,me,K.colorSpace),Fe=n.get(N),ge=n.get(K);if(ge.__renderTarget=N,!Fe.__hasExternalTextures){let Re=Math.max(1,N.width>>se),qe=Math.max(1,N.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,Ne,Re,qe,N.depth,0,Le,me,null):t.texImage2D(pe,se,Ne,Re,qe,0,Le,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),ue(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,pe,ge.__webglTexture,0,ve(N)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,pe,ge.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(H,N,K){if(i.bindRenderbuffer(i.RENDERBUFFER,H),N.depthBuffer){let te=N.depthTexture,pe=te&&te.isDepthTexture?te.type:null,se=y(N.stencilBuffer,pe),Le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=ve(N);ue(N)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,se,N.width,N.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,se,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,se,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,H)}else{let te=N.textures;for(let pe=0;pe<te.length;pe++){let se=te[pe],Le=r.convert(se.format,se.colorSpace),me=r.convert(se.type),Ne=b(se.internalFormat,Le,me,se.colorSpace),Fe=ve(N);K&&ue(N)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ne,N.width,N.height):ue(N)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ne,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(H,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(N.depthTexture);te.__renderTarget=N,(!te.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),F(N.depthTexture,0);let pe=te.__webglTexture,se=ve(N);if(N.depthTexture.format===pr)ue(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(N.depthTexture.format===Ar)ue(N)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Me(H){let N=n.get(H),K=H.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==H.depthTexture){let te=H.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),te){let pe=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,te.removeEventListener("dispose",pe)};te.addEventListener("dispose",pe),N.__depthDisposeCallback=pe}N.__boundDepthTexture=te}if(H.depthTexture&&!N.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let te=H.texture.mipmaps;te&&te.length>0?de(N.__webglFramebuffer[0],H):de(N.__webglFramebuffer,H)}else if(K){N.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[te]),N.__webglDepthbuffer[te]===void 0)N.__webglDepthbuffer[te]=i.createRenderbuffer(),ie(N.__webglDepthbuffer[te],H,!1);else{let pe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=N.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else{let te=H.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),ie(N.__webglDepthbuffer,H,!1);else{let pe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(H,N,K){let te=n.get(H);N!==void 0&&ne(te.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Me(H)}function z(H){let N=H.texture,K=n.get(H),te=n.get(N);H.addEventListener("dispose",I);let pe=H.textures,se=H.isWebGLCubeRenderTarget===!0,Le=pe.length>1;if(Le||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=N.version,o.memory.textures++),se){K.__webglFramebuffer=[];for(let me=0;me<6;me++)if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer[me]=[];for(let Ne=0;Ne<N.mipmaps.length;Ne++)K.__webglFramebuffer[me][Ne]=i.createFramebuffer()}else K.__webglFramebuffer[me]=i.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer=[];for(let me=0;me<N.mipmaps.length;me++)K.__webglFramebuffer[me]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Le)for(let me=0,Ne=pe.length;me<Ne;me++){let Fe=n.get(pe[me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&ue(H)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let me=0;me<pe.length;me++){let Ne=pe[me];K.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[me]);let Fe=r.convert(Ne.format,Ne.colorSpace),ge=r.convert(Ne.type),Re=b(Ne.internalFormat,Fe,ge,Ne.colorSpace,H.isXRRenderTarget===!0),qe=ve(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Re,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,K.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),G(i.TEXTURE_CUBE_MAP,N);for(let me=0;me<6;me++)if(N.mipmaps&&N.mipmaps.length>0)for(let Ne=0;Ne<N.mipmaps.length;Ne++)ne(K.__webglFramebuffer[me][Ne],H,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne);else ne(K.__webglFramebuffer[me],H,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(N)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,Ne=pe.length;me<Ne;me++){let Fe=pe[me],ge=n.get(Fe),Re=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Re=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ge.__webglTexture),G(Re,Fe),ne(K.__webglFramebuffer,H,Fe,i.COLOR_ATTACHMENT0+me,Re,0),m(Fe)&&p(Re)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(me=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),G(me,N),N.mipmaps&&N.mipmaps.length>0)for(let Ne=0;Ne<N.mipmaps.length;Ne++)ne(K.__webglFramebuffer[Ne],H,N,i.COLOR_ATTACHMENT0,me,Ne);else ne(K.__webglFramebuffer,H,N,i.COLOR_ATTACHMENT0,me,0);m(N)&&p(me),t.unbindTexture()}H.depthBuffer&&Me(H)}function le(H){let N=H.textures;for(let K=0,te=N.length;K<te;K++){let pe=N[K];if(m(pe)){let se=v(H),Le=n.get(pe).__webglTexture;t.bindTexture(se,Le),p(se),t.unbindTexture()}}}let re=[],ae=[];function oe(H){if(H.samples>0){if(ue(H)===!1){let N=H.textures,K=H.width,te=H.height,pe=i.COLOR_BUFFER_BIT,se=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(H),me=N.length>1;if(me)for(let Fe=0;Fe<N.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ne=H.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Fe=0;Fe<N.length;Fe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Fe]);let ge=n.get(N[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,K,te,0,0,K,te,pe,i.NEAREST),l===!0&&(re.length=0,ae.length=0,re.push(i.COLOR_ATTACHMENT0+Fe),H.depthBuffer&&H.resolveDepthBuffer===!1&&(re.push(se),ae.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Fe=0;Fe<N.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Fe]);let ge=n.get(N[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let N=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function ve(H){return Math.min(s.maxSamples,H.samples)}function ue(H){let N=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function fe(H){let N=o.render.frame;h.get(H)!==N&&(h.set(H,N),H.update())}function ze(H,N){let K=H.colorSpace,te=H.format,pe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==Ss&&K!==Hi&&(ct.getTransfer(K)===pt?(te!==Yn||pe!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),N}function ke(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=_,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=C,this.setTextureCube=A,this.rebindTextures=He,this.setupRenderTarget=z,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ue}function ay(i,e){function t(n,s=Hi){let r,o=ct.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===yh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Yn)return i.RGBA;if(n===pr)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===Sh)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Bo)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Ec||n===Sc||n===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ac)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===kc||n===Hc||n===zc||n===Vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Wc||n===Xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:cy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new qh,p={},v=t.getContextAttributes(),b=null,y=null,E=[],w=[],I=new ce,L=null,R=new zt;R.viewport=new ut;let S=new zt;S.viewport=new ut;let M=[R,S],_=new nc,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=E[X];return Y===void 0&&(Y=new vr,E[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=E[X];return Y===void 0&&(Y=new vr,E[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=E[X];return Y===void 0&&(Y=new vr,E[X]=Y),Y.getHandSpace()};function F(X){let Y=w.indexOf(X.inputSource);if(Y===-1)return;let ne=E[Y];ne!==void 0&&(ne.update(X.inputSource,X.frame,c||o),ne.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",C);for(let X=0;X<E.length;X++){let Y=w[X];Y!==null&&(w[X]=null,E[X].disconnect(Y))}T=null,P=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ie=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?Ar:pr,ie=v.stencil?Tr:os);let Me={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new wn(f.textureWidth,f.textureHeight,{format:Yn,type:ai,depthTexture:new xo(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(X){for(let Y=0;Y<X.removed.length;Y++){let ne=X.removed[Y],ie=w.indexOf(ne);ie>=0&&(w[ie]=null,E[ie].disconnect(ne))}for(let Y=0;Y<X.added.length;Y++){let ne=X.added[Y],ie=w.indexOf(ne);if(ie===-1){for(let Me=0;Me<E.length;Me++)if(Me>=w.length){w.push(ne),ie=Me;break}else if(w[Me]===null){w[Me]=ne,ie=Me;break}if(ie===-1)break}let de=E[ie];de&&de.connect(ne)}}let A=new V,B=new V;function D(X,Y,ne){A.setFromMatrixPosition(Y.matrixWorld),B.setFromMatrixPosition(ne.matrixWorld);let ie=A.distanceTo(B),de=Y.projectionMatrix.elements,Me=ne.projectionMatrix.elements,He=de[14]/(de[10]-1),z=de[14]/(de[10]+1),le=(de[9]+1)/de[5],re=(de[9]-1)/de[5],ae=(de[8]-1)/de[0],oe=(Me[8]+1)/Me[0],ve=He*ae,ue=He*oe,fe=ie/(-ae+oe),ze=fe*-ae;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ze),X.translateZ(fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),de[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let ke=He+fe,H=z+fe,N=ve-ze,K=ue+(ie-ze),te=le*z/H*ke,pe=re*z/H*ke;X.projectionMatrix.makePerspective(N,K,te,pe,ke,H),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function k(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Y=X.near,ne=X.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),_.near=S.near=R.near=Y,_.far=S.far=R.far=ne,(T!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,P=_.far),_.layers.mask=X.layers.mask|6,R.layers.mask=_.layers.mask&3,S.layers.mask=_.layers.mask&5;let ie=X.parent,de=_.cameras;k(_,ie);for(let Me=0;Me<de.length;Me++)k(de[Me],ie);de.length===2?D(_,R,S):_.projectionMatrix.copy(R.projectionMatrix),G(X,_,ie)};function G(X,Y,ne){ne===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(ne.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=mr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(_)},this.getCameraTexture=function(X){return p[X]};let q=null;function W(X,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ie=!1;ne.length!==_.cameras.length&&(_.cameras.length=0,ie=!0);for(let z=0;z<ne.length;z++){let le=ne[z],re=null;if(d!==null)re=d.getViewport(le);else{let oe=u.getViewSubImage(f,le);re=oe.viewport,z===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let ae=M[z];ae===void 0&&(ae=new zt,ae.layers.enable(z),ae.viewport=new ut,M[z]=ae),ae.matrix.fromArray(le.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(le.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(re.x,re.y,re.width,re.height),z===0&&(_.matrix.copy(ae.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ie===!0&&_.cameras.push(ae)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let z=u.getDepthInformation(ne[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let z=0;z<ne.length;z++){let le=ne[z].camera;if(le){let re=p[le];re||(re=new vo,p[le]=re);let ae=u.getCameraImage(le);re.sourceTexture=ae}}}}for(let ne=0;ne<E.length;ne++){let ie=w[ne],de=E[ne];ie!==null&&de!==void 0&&de.update(ie,Y,c||o)}q&&q(X,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let Z=new bf;Z.setAnimationLoop(W),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}},ks=new Tn,hy=new je;function uy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ch(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,ks.copy(y),ks.x*=-1,ks.y*=-1,ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(hy.makeRotationFromEuler(ks)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let y=b.program;n.uniformBlockBinding(v,y)}function c(v,b){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(v,E);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let b=u();v.__bindingPointIndex=b;let y=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let b=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,I=y.length;w<I;w++){let L=Array.isArray(y[w])?y[w]:[y[w]];for(let R=0,S=L.length;R<S;R++){let M=L[R];if(d(M,w,R,E)===!0){let _=M.__offset,T=Array.isArray(M.value)?M.value:[M.value],P=0;for(let F=0;F<T.length;F++){let U=T[F],C=x(U);typeof U=="number"||typeof U=="boolean"?(M.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,_+P,M.__data)):U.isMatrix3?(M.__data[0]=U.elements[0],M.__data[1]=U.elements[1],M.__data[2]=U.elements[2],M.__data[3]=0,M.__data[4]=U.elements[3],M.__data[5]=U.elements[4],M.__data[6]=U.elements[5],M.__data[7]=0,M.__data[8]=U.elements[6],M.__data[9]=U.elements[7],M.__data[10]=U.elements[8],M.__data[11]=0):(U.toArray(M.__data,P),P+=C.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,b,y,E){let w=v.value,I=b+"_"+y;if(E[I]===void 0)return typeof w=="number"||typeof w=="boolean"?E[I]=w:E[I]=w.clone(),!0;{let L=E[I];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return E[I]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(v){let b=v.uniforms,y=0,E=16;for(let I=0,L=b.length;I<L;I++){let R=Array.isArray(b[I])?b[I]:[b[I]];for(let S=0,M=R.length;S<M;S++){let _=R[S],T=Array.isArray(_.value)?_.value:[_.value];for(let P=0,F=T.length;P<F;P++){let U=T[P],C=x(U),A=y%E,B=A%C.boundary,D=A+B;y+=B,D!==0&&E-D<C.storage&&(y+=E-D),_.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=y,y+=C.storage}}}let w=y%E;return w>0&&(y+=E-w),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var tl=class{constructor(e={}){let{canvas:t=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=xt;let w=0,I=0,L=null,R=-1,S=null,M=new ut,_=new ut,T=null,P=new Ue(0),F=0,U=t.width,C=t.height,A=1,B=null,D=null,k=new ut(0,0,U,C),G=new ut(0,0,U,C),q=!1,W=new _r,Z=!1,X=!1,Y=new je,ne=new V,ie=new ut,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function He(){return L===null?A:1}let z=n;function le(O,$){return t.getContext(O,$)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),z===null){let $="webgl2";if(z=le($,O),z===null)throw le($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let re,ae,oe,ve,ue,fe,ze,ke,H,N,K,te,pe,se,Le,me,Ne,Fe,ge,Re,qe,Oe,we,et;function J(){re=new Ix(z),re.init(),Oe=new ay(z,re),ae=new Ex(z,re,e,Oe),oe=new ry(z,re),ae.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),ve=new Dx(z),ue=new qv,fe=new oy(z,re,oe,ue,ae,Oe,ve),ze=new wx(y),ke=new Cx(y),H=new k0(z),we=new Mx(z,H),N=new Px(z,H,ve,we),K=new Nx(z,N,H,ve),ge=new Ux(z,ae,fe),me=new Sx(ue),te=new Xv(y,ze,ke,re,ae,we,me),pe=new uy(y,ue),se=new Zv,Le=new ey(re),Fe=new _x(y,ze,ke,oe,K,d,l),Ne=new iy(y,K,ae),et=new dy(z,ve,ae,oe),Re=new bx(z,re,ve),qe=new Lx(z,re,ve),ve.programs=te.programs,y.capabilities=ae,y.extensions=re,y.properties=ue,y.renderLists=se,y.shadowMap=Ne,y.state=oe,y.info=ve}J();let _e=new Yh(y,z);this.xr=_e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let O=re.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=re.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(O){O!==void 0&&(A=O,this.setSize(U,C,!1))},this.getSize=function(O){return O.set(U,C)},this.setSize=function(O,$,Q=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=O,C=$,t.width=Math.floor(O*A),t.height=Math.floor($*A),Q===!0&&(t.style.width=O+"px",t.style.height=$+"px"),this.setViewport(0,0,O,$)},this.getDrawingBufferSize=function(O){return O.set(U*A,C*A).floor()},this.setDrawingBufferSize=function(O,$,Q){U=O,C=$,A=Q,t.width=Math.floor(O*Q),t.height=Math.floor($*Q),this.setViewport(0,0,O,$)},this.getCurrentViewport=function(O){return O.copy(M)},this.getViewport=function(O){return O.copy(k)},this.setViewport=function(O,$,Q,ee){O.isVector4?k.set(O.x,O.y,O.z,O.w):k.set(O,$,Q,ee),oe.viewport(M.copy(k).multiplyScalar(A).round())},this.getScissor=function(O){return O.copy(G)},this.setScissor=function(O,$,Q,ee){O.isVector4?G.set(O.x,O.y,O.z,O.w):G.set(O,$,Q,ee),oe.scissor(_.copy(G).multiplyScalar(A).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(O){oe.setScissorTest(q=O)},this.setOpaqueSort=function(O){B=O},this.setTransparentSort=function(O){D=O},this.getClearColor=function(O){return O.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(O=!0,$=!0,Q=!0){let ee=0;if(O){let j=!1;if(L!==null){let ye=L.texture.format;j=ye===Mc||ye===_c||ye===yc}if(j){let ye=L.texture.type,Ae=ye===ai||ye===os||ye===wr||ye===Tr||ye===gc||ye===xc,De=Fe.getClearColor(),Ie=Fe.getClearAlpha(),Xe=De.r,Ye=De.g,Ve=De.b;Ae?(g[0]=Xe,g[1]=Ye,g[2]=Ve,g[3]=Ie,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Xe,x[1]=Ye,x[2]=Ve,x[3]=Ie,z.clearBufferiv(z.COLOR,0,x))}else ee|=z.COLOR_BUFFER_BIT}$&&(ee|=z.DEPTH_BUFFER_BIT),Q&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe.dispose(),se.dispose(),Le.dispose(),ue.dispose(),ze.dispose(),ke.dispose(),K.dispose(),we.dispose(),et.dispose(),te.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",mi),_e.removeEventListener("sessionend",Mu),ps.stop()};function be(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let O=ve.autoReset,$=Ne.enabled,Q=Ne.autoUpdate,ee=Ne.needsUpdate,j=Ne.type;J(),ve.autoReset=O,Ne.enabled=$,Ne.autoUpdate=Q,Ne.needsUpdate=ee,Ne.type=j}function xe(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function he(O){let $=O.target;$.removeEventListener("dispose",he),Be($)}function Be(O){Ke(O),ue.remove(O)}function Ke(O){let $=ue.get(O).programs;$!==void 0&&($.forEach(function(Q){te.releaseProgram(Q)}),O.isShaderMaterial&&te.releaseShaderCache(O))}this.renderBufferDirect=function(O,$,Q,ee,j,ye){$===null&&($=de);let Ae=j.isMesh&&j.matrixWorld.determinant()<0,De=im(O,$,Q,ee,j);oe.setMaterial(ee,Ae);let Ie=Q.index,Xe=1;if(ee.wireframe===!0){if(Ie=N.getWireframeAttribute(Q),Ie===void 0)return;Xe=2}let Ye=Q.drawRange,Ve=Q.attributes.position,rt=Ye.start*Xe,gt=(Ye.start+Ye.count)*Xe;ye!==null&&(rt=Math.max(rt,ye.start*Xe),gt=Math.min(gt,(ye.start+ye.count)*Xe)),Ie!==null?(rt=Math.max(rt,0),gt=Math.min(gt,Ie.count)):Ve!=null&&(rt=Math.max(rt,0),gt=Math.min(gt,Ve.count));let kt=gt-rt;if(kt<0||kt===1/0)return;we.setup(j,ee,De,Q,Ie);let wt,yt=Re;if(Ie!==null&&(wt=H.get(Ie),yt=qe,yt.setIndex(wt)),j.isMesh)ee.wireframe===!0?(oe.setLineWidth(ee.wireframeLinewidth*He()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(j.isLine){let We=ee.linewidth;We===void 0&&(We=1),oe.setLineWidth(We*He()),j.isLineSegments?yt.setMode(z.LINES):j.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else j.isPoints?yt.setMode(z.POINTS):j.isSprite&&yt.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let We=j._multiDrawStarts,Nt=j._multiDrawCounts,ht=j._multiDrawCount,Un=Ie?H.get(Ie).bytesPerElement:1,js=ue.get(ee).currentProgram.getUniforms();for(let Nn=0;Nn<ht;Nn++)js.setValue(z,"_gl_DrawID",Nn),yt.render(We[Nn]/Un,Nt[Nn])}else if(j.isInstancedMesh)yt.renderInstances(rt,kt,j.count);else if(Q.isInstancedBufferGeometry){let We=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Nt=Math.min(Q.instanceCount,We);yt.renderInstances(rt,kt,Nt)}else yt.render(rt,kt)};function Et(O,$,Q){O.transparent===!0&&O.side===$t&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,ra(O,$,Q),O.side=Di,O.needsUpdate=!0,ra(O,$,Q),O.side=$t):ra(O,$,Q)}this.compile=function(O,$,Q=null){Q===null&&(Q=O),p=Le.get(Q),p.init($),b.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),O!==Q&&O.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let ee=new Set;return O.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){let De=ye[Ae];Et(De,Q,j),ee.add(De)}else Et(ye,Q,j),ee.add(ye)}),p=b.pop(),ee},this.compileAsync=function(O,$,Q=null){let ee=this.compile(O,$,Q);return new Promise(j=>{function ye(){if(ee.forEach(function(Ae){ue.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){j(O);return}setTimeout(ye,10)}re.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ft=null;function wi(O){ft&&ft(O)}function mi(){ps.stop()}function Mu(){ps.start()}let ps=new bf;ps.setAnimationLoop(wi),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(O){ft=O,_e.setAnimationLoop(O),O===null?ps.stop():ps.start()},_e.addEventListener("sessionstart",mi),_e.addEventListener("sessionend",Mu),this.render=function(O,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,$,L),p=Le.get(O,b.length),p.init($),b.push(p),Y.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W.setFromProjectionMatrix(Y,si,$.reversedDepth),X=this.localClippingEnabled,Z=me.init(this.clippingPlanes,X),m=se.get(O,v.length),m.init(),v.push(m),_e.enabled===!0&&_e.isPresenting===!0){let ye=y.xr.getDepthSensingMesh();ye!==null&&Tl(ye,$,-1/0,y.sortObjects)}Tl(O,$,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(B,D),Me=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Me&&Fe.addToRenderList(m,O),this.info.render.frame++,Z===!0&&me.beginShadows();let Q=p.state.shadowsArray;Ne.render(Q,O,$),Z===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,j=m.transmissive;if(p.setupLights(),$.isArrayCamera){let ye=$.cameras;if(j.length>0)for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];Eu(ee,j,O,Ie)}Me&&Fe.render(O);for(let Ae=0,De=ye.length;Ae<De;Ae++){let Ie=ye[Ae];bu(m,O,Ie,Ie.viewport)}}else j.length>0&&Eu(ee,j,O,$),Me&&Fe.render(O),bu(m,O,$);L!==null&&I===0&&(fe.updateMultisampleRenderTarget(L),fe.updateRenderTargetMipmap(L)),O.isScene===!0&&O.onAfterRender(y,O,$),we.resetDefaultState(),R=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],Z===!0&&me.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Tl(O,$,Q,ee){if(O.visible===!1)return;if(O.layers.test($.layers)){if(O.isGroup)Q=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update($);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||W.intersectsSprite(O)){ee&&ie.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Y);let Ae=K.update(O),De=O.material;De.visible&&m.push(O,Ae,De,Q,ie.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||W.intersectsObject(O))){let Ae=K.update(O),De=O.material;if(ee&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ie.copy(O.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ie.copy(Ae.boundingSphere.center)),ie.applyMatrix4(O.matrixWorld).applyMatrix4(Y)),Array.isArray(De)){let Ie=Ae.groups;for(let Xe=0,Ye=Ie.length;Xe<Ye;Xe++){let Ve=Ie[Xe],rt=De[Ve.materialIndex];rt&&rt.visible&&m.push(O,Ae,rt,Q,ie.z,Ve)}}else De.visible&&m.push(O,Ae,De,Q,ie.z,null)}}let ye=O.children;for(let Ae=0,De=ye.length;Ae<De;Ae++)Tl(ye[Ae],$,Q,ee)}function bu(O,$,Q,ee){let j=O.opaque,ye=O.transmissive,Ae=O.transparent;p.setupLightsView(Q),Z===!0&&me.setGlobalState(y.clippingPlanes,Q),ee&&oe.viewport(M.copy(ee)),j.length>0&&sa(j,$,Q),ye.length>0&&sa(ye,$,Q),Ae.length>0&&sa(Ae,$,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Eu(O,$,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new wn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Mi:ai,minFilter:Dt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||M;ye.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Ie=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(ye),y.getClearColor(P),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Me&&Fe.render(Q);let Ye=y.toneMapping;y.toneMapping=ki;let Ve=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Z===!0&&me.setGlobalState(y.clippingPlanes,ee),sa(O,Q,ee),fe.updateMultisampleRenderTarget(ye),fe.updateRenderTargetMipmap(ye),re.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let gt=0,kt=$.length;gt<kt;gt++){let wt=$[gt],yt=wt.object,We=wt.geometry,Nt=wt.material,ht=wt.group;if(Nt.side===$t&&yt.layers.test(ee.layers)){let Un=Nt.side;Nt.side=en,Nt.needsUpdate=!0,Su(yt,Q,ee,We,Nt,ht),Nt.side=Un,Nt.needsUpdate=!0,rt=!0}}rt===!0&&(fe.updateMultisampleRenderTarget(ye),fe.updateRenderTargetMipmap(ye))}y.setRenderTarget(De,Ie,Xe),y.setClearColor(P,F),Ve!==void 0&&(ee.viewport=Ve),y.toneMapping=Ye}function sa(O,$,Q){let ee=$.isScene===!0?$.overrideMaterial:null;for(let j=0,ye=O.length;j<ye;j++){let Ae=O[j],De=Ae.object,Ie=Ae.geometry,Xe=Ae.group,Ye=Ae.material;Ye.allowOverride===!0&&ee!==null&&(Ye=ee),De.layers.test(Q.layers)&&Su(De,$,Q,Ie,Ye,Xe)}}function Su(O,$,Q,ee,j,ye){O.onBeforeRender(y,$,Q,ee,j,ye),O.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),j.onBeforeRender(y,$,Q,ee,O,ye),j.transparent===!0&&j.side===$t&&j.forceSinglePass===!1?(j.side=en,j.needsUpdate=!0,y.renderBufferDirect(Q,$,ee,j,O,ye),j.side=Di,j.needsUpdate=!0,y.renderBufferDirect(Q,$,ee,j,O,ye),j.side=$t):y.renderBufferDirect(Q,$,ee,j,O,ye),O.onAfterRender(y,$,Q,ee,j,ye)}function ra(O,$,Q){$.isScene!==!0&&($=de);let ee=ue.get(O),j=p.state.lights,ye=p.state.shadowsArray,Ae=j.state.version,De=te.getParameters(O,j.state,ye,$,Q),Ie=te.getProgramCacheKey(De),Xe=ee.programs;ee.environment=O.isMeshStandardMaterial?$.environment:null,ee.fog=$.fog,ee.envMap=(O.isMeshStandardMaterial?ke:ze).get(O.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&O.envMap===null?$.environmentRotation:O.envMapRotation,Xe===void 0&&(O.addEventListener("dispose",he),Xe=new Map,ee.programs=Xe);let Ye=Xe.get(Ie);if(Ye!==void 0){if(ee.currentProgram===Ye&&ee.lightsStateVersion===Ae)return Tu(O,De),Ye}else De.uniforms=te.getUniforms(O),O.onBeforeCompile(De,y),Ye=te.acquireProgram(De,Ie),Xe.set(Ie,Ye),ee.uniforms=De.uniforms;let Ve=ee.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ve.clippingPlanes=me.uniform),Tu(O,De),ee.needsLights=rm(O),ee.lightsStateVersion=Ae,ee.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.lightProbe.value=j.state.probe,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.directionalShadowMap.value=j.state.directionalShadowMap,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotShadowMap.value=j.state.spotShadowMap,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMap.value=j.state.pointShadowMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.currentProgram=Ye,ee.uniformsList=null,Ye}function wu(O){if(O.uniformsList===null){let $=O.currentProgram.getUniforms();O.uniformsList=Ir.seqWithValue($.seq,O.uniforms)}return O.uniformsList}function Tu(O,$){let Q=ue.get(O);Q.outputColorSpace=$.outputColorSpace,Q.batching=$.batching,Q.batchingColor=$.batchingColor,Q.instancing=$.instancing,Q.instancingColor=$.instancingColor,Q.instancingMorph=$.instancingMorph,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function im(O,$,Q,ee,j){$.isScene!==!0&&($=de),fe.resetTextureUnits();let ye=$.fog,Ae=ee.isMeshStandardMaterial?$.environment:null,De=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ss,Ie=(ee.isMeshStandardMaterial?ke:ze).get(ee.envMap||Ae),Xe=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ye=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ve=!!Q.morphAttributes.position,rt=!!Q.morphAttributes.normal,gt=!!Q.morphAttributes.color,kt=ki;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(kt=y.toneMapping);let wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yt=wt!==void 0?wt.length:0,We=ue.get(ee),Nt=p.state.lights;if(Z===!0&&(X===!0||O!==S)){let gn=O===S&&ee.id===R;me.setState(ee,O,gn)}let ht=!1;ee.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Nt.state.version||We.outputColorSpace!==De||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Ie||ee.fog===!0&&We.fog!==ye||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==me.numPlanes||We.numIntersection!==me.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==Ye||We.morphTargets!==Ve||We.morphNormals!==rt||We.morphColors!==gt||We.toneMapping!==kt||We.morphTargetsCount!==yt)&&(ht=!0):(ht=!0,We.__version=ee.version);let Un=We.currentProgram;ht===!0&&(Un=ra(ee,$,j));let js=!1,Nn=!1,qr=!1,Ft=Un.getUniforms(),Gn=We.uniforms;if(oe.useProgram(Un.program)&&(js=!0,Nn=!0,qr=!0),ee.id!==R&&(R=ee.id,Nn=!0),js||S!==O){oe.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Ft.setValue(z,"projectionMatrix",O.projectionMatrix),Ft.setValue(z,"viewMatrix",O.matrixWorldInverse);let En=Ft.map.cameraPosition;En!==void 0&&En.setValue(z,ne.setFromMatrixPosition(O.matrixWorld)),ae.logarithmicDepthBuffer&&Ft.setValue(z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ft.setValue(z,"isOrthographic",O.isOrthographicCamera===!0),S!==O&&(S=O,Nn=!0,qr=!0)}if(j.isSkinnedMesh){Ft.setOptional(z,j,"bindMatrix"),Ft.setOptional(z,j,"bindMatrixInverse");let gn=j.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ft.setValue(z,"boneTexture",gn.boneTexture,fe))}j.isBatchedMesh&&(Ft.setOptional(z,j,"batchingTexture"),Ft.setValue(z,"batchingTexture",j._matricesTexture,fe),Ft.setOptional(z,j,"batchingIdTexture"),Ft.setValue(z,"batchingIdTexture",j._indirectTexture,fe),Ft.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Ft.setValue(z,"batchingColorTexture",j._colorsTexture,fe));let Wn=Q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ge.update(j,Q,Un),(Nn||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,Ft.setValue(z,"receiveShadow",j.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Gn.envMap.value=Ie,Gn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&$.environment!==null&&(Gn.envMapIntensity.value=$.environmentIntensity),Nn&&(Ft.setValue(z,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&sm(Gn,qr),ye&&ee.fog===!0&&pe.refreshFogUniforms(Gn,ye),pe.refreshMaterialUniforms(Gn,ee,A,C,p.state.transmissionRenderTarget[O.id]),Ir.upload(z,wu(We),Gn,fe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ir.upload(z,wu(We),Gn,fe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ft.setValue(z,"center",j.center),Ft.setValue(z,"modelViewMatrix",j.modelViewMatrix),Ft.setValue(z,"normalMatrix",j.normalMatrix),Ft.setValue(z,"modelMatrix",j.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let gn=ee.uniformsGroups;for(let En=0,Al=gn.length;En<Al;En++){let ms=gn[En];et.update(ms,Un),et.bind(ms,Un)}}return Un}function sm(O,$){O.ambientLightColor.needsUpdate=$,O.lightProbe.needsUpdate=$,O.directionalLights.needsUpdate=$,O.directionalLightShadows.needsUpdate=$,O.pointLights.needsUpdate=$,O.pointLightShadows.needsUpdate=$,O.spotLights.needsUpdate=$,O.spotLightShadows.needsUpdate=$,O.rectAreaLights.needsUpdate=$,O.hemisphereLights.needsUpdate=$}function rm(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(O,$,Q){let ee=ue.get(O);ee.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ue.get(O.texture).__webglTexture=$,ue.get(O.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,$){let Q=ue.get(O);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0};let om=z.createFramebuffer();this.setRenderTarget=function(O,$=0,Q=0){L=O,w=$,I=Q;let ee=!0,j=null,ye=!1,Ae=!1;if(O){let Ie=ue.get(O);if(Ie.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(z.FRAMEBUFFER,null),ee=!1;else if(Ie.__webglFramebuffer===void 0)fe.setupRenderTarget(O);else if(Ie.__hasExternalTextures)fe.rebindTextures(O,ue.get(O.texture).__webglTexture,ue.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ve=O.depthTexture;if(Ie.__boundDepthTexture!==Ve){if(Ve!==null&&ue.has(Ve)&&(O.width!==Ve.image.width||O.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(O)}}let Xe=O.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ae=!0);let Ye=ue.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ye[$])?j=Ye[$][Q]:j=Ye[$],ye=!0):O.samples>0&&fe.useMultisampledRTT(O)===!1?j=ue.get(O).__webglMultisampledFramebuffer:Array.isArray(Ye)?j=Ye[Q]:j=Ye,M.copy(O.viewport),_.copy(O.scissor),T=O.scissorTest}else M.copy(k).multiplyScalar(A).floor(),_.copy(G).multiplyScalar(A).floor(),T=q;if(Q!==0&&(j=om),oe.bindFramebuffer(z.FRAMEBUFFER,j)&&ee&&oe.drawBuffers(O,j),oe.viewport(M),oe.scissor(_),oe.setScissorTest(T),ye){let Ie=ue.get(O.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie.__webglTexture,Q)}else if(Ae){let Ie=$;for(let Xe=0;Xe<O.textures.length;Xe++){let Ye=ue.get(O.textures[Xe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,Q,Ie)}}else if(O!==null&&Q!==0){let Ie=ue.get(O.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,Q)}R=-1},this.readRenderTargetPixels=function(O,$,Q,ee,j,ye,Ae,De=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ue.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){oe.bindFramebuffer(z.FRAMEBUFFER,Ie);try{let Xe=O.textures[De],Ye=Xe.format,Ve=Xe.type;if(!ae.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=O.width-ee&&Q>=0&&Q<=O.height-j&&(O.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels($,Q,ee,j,Oe.convert(Ye),Oe.convert(Ve),ye))}finally{let Xe=L!==null?ue.get(L).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(O,$,Q,ee,j,ye,Ae,De=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ue.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if($>=0&&$<=O.width-ee&&Q>=0&&Q<=O.height-j){oe.bindFramebuffer(z.FRAMEBUFFER,Ie);let Xe=O.textures[De],Ye=Xe.format,Ve=Xe.type;if(!ae.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),O.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels($,Q,ee,j,Oe.convert(Ye),Oe.convert(Ve),0);let gt=L!==null?ue.get(L).__webglFramebuffer:null;oe.bindFramebuffer(z.FRAMEBUFFER,gt);let kt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Xd(z,kt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.deleteBuffer(rt),z.deleteSync(kt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,$=null,Q=0){let ee=Math.pow(2,-Q),j=Math.floor(O.image.width*ee),ye=Math.floor(O.image.height*ee),Ae=$!==null?$.x:0,De=$!==null?$.y:0;fe.setTexture2D(O,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Ae,De,j,ye),oe.unbindTexture()};let am=z.createFramebuffer(),cm=z.createFramebuffer();this.copyTextureToTexture=function(O,$,Q=null,ee=null,j=0,ye=null){ye===null&&(j!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=j,j=0):ye=0);let Ae,De,Ie,Xe,Ye,Ve,rt,gt,kt,wt=O.isCompressedTexture?O.mipmaps[ye]:O.image;if(Q!==null)Ae=Q.max.x-Q.min.x,De=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,Xe=Q.min.x,Ye=Q.min.y,Ve=Q.isBox3?Q.min.z:0;else{let Wn=Math.pow(2,-j);Ae=Math.floor(wt.width*Wn),De=Math.floor(wt.height*Wn),O.isDataArrayTexture?Ie=wt.depth:O.isData3DTexture?Ie=Math.floor(wt.depth*Wn):Ie=1,Xe=0,Ye=0,Ve=0}ee!==null?(rt=ee.x,gt=ee.y,kt=ee.z):(rt=0,gt=0,kt=0);let yt=Oe.convert($.format),We=Oe.convert($.type),Nt;$.isData3DTexture?(fe.setTexture3D($,0),Nt=z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(fe.setTexture2DArray($,0),Nt=z.TEXTURE_2D_ARRAY):(fe.setTexture2D($,0),Nt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);let ht=z.getParameter(z.UNPACK_ROW_LENGTH),Un=z.getParameter(z.UNPACK_IMAGE_HEIGHT),js=z.getParameter(z.UNPACK_SKIP_PIXELS),Nn=z.getParameter(z.UNPACK_SKIP_ROWS),qr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve);let Ft=O.isDataArrayTexture||O.isData3DTexture,Gn=$.isDataArrayTexture||$.isData3DTexture;if(O.isDepthTexture){let Wn=ue.get(O),gn=ue.get($),En=ue.get(Wn.__renderTarget),Al=ue.get(gn.__renderTarget);oe.bindFramebuffer(z.READ_FRAMEBUFFER,En.__webglFramebuffer),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Al.__webglFramebuffer);for(let ms=0;ms<Ie;ms++)Ft&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.get(O).__webglTexture,j,Ve+ms),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.get($).__webglTexture,ye,kt+ms)),z.blitFramebuffer(Xe,Ye,Ae,De,rt,gt,Ae,De,z.DEPTH_BUFFER_BIT,z.NEAREST);oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||O.isRenderTargetTexture||ue.has(O)){let Wn=ue.get(O),gn=ue.get($);oe.bindFramebuffer(z.READ_FRAMEBUFFER,am),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,cm);for(let En=0;En<Ie;En++)Ft?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,j,Ve+En):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,j),Gn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gn.__webglTexture,ye,kt+En):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gn.__webglTexture,ye),j!==0?z.blitFramebuffer(Xe,Ye,Ae,De,rt,gt,Ae,De,z.COLOR_BUFFER_BIT,z.NEAREST):Gn?z.copyTexSubImage3D(Nt,ye,rt,gt,kt+En,Xe,Ye,Ae,De):z.copyTexSubImage2D(Nt,ye,rt,gt,Xe,Ye,Ae,De);oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Gn?O.isDataTexture||O.isData3DTexture?z.texSubImage3D(Nt,ye,rt,gt,kt,Ae,De,Ie,yt,We,wt.data):$.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,ye,rt,gt,kt,Ae,De,Ie,yt,wt.data):z.texSubImage3D(Nt,ye,rt,gt,kt,Ae,De,Ie,yt,We,wt):O.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,rt,gt,Ae,De,yt,We,wt.data):O.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,rt,gt,wt.width,wt.height,yt,wt.data):z.texSubImage2D(z.TEXTURE_2D,ye,rt,gt,Ae,De,yt,We,wt);z.pixelStorei(z.UNPACK_ROW_LENGTH,ht),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Un),z.pixelStorei(z.UNPACK_SKIP_PIXELS,js),z.pixelStorei(z.UNPACK_SKIP_ROWS,Nn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qr),ye===0&&$.generateMipmaps&&z.generateMipmap(Nt),oe.unbindTexture()},this.initRenderTarget=function(O){ue.get(O).__webglFramebuffer===void 0&&fe.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?fe.setTextureCube(O,0):O.isData3DTexture?fe.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?fe.setTexture2DArray(O,0):fe.setTexture2D(O,0),oe.unbindTexture()},this.resetState=function(){w=0,I=0,L=null,oe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function fy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=71261;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=h=>h*h*(3-2*h),o=h=>Math.min(255,Math.max(0,Math.round(h*255))),a=new Float32Array(512),l=new Uint16Array(512);for(let h=4,u=.23;h<=512;h*=2,u*=.74){let f=new Float32Array(h*h);for(let d=0;d<f.length;++d)f[d]=s()*2-1;for(let d=0;d<512;++d){let g=d*h/512;l[d]=Math.floor(g),a[d]=r(g-l[d])}for(let d=0;d<512;++d){let g=l[d]*h,x=(g+h)%f.length,m=a[d];for(let p=0;p<512;++p){let v=l[p],b=v+1&h-1,y=a[p],E=f[g+v]*(1-y)+f[g+b]*y,w=f[x+v]*(1-y)+f[x+b]*y;e[d*512+p]+=u*(E+(w-E)*m)}}}for(let h=0;h<e.length;++h){t[h*4]=o(e[h]+.5);let u=h+41&511,f=Math.floor(h/512)+173&511;t[h*4+1]=o(e[f*512+u]+.5),t[h*4+2]=o(s()),t[h*4+3]=o(s())}let c=new Gt(t,512,512);return c.wrapS=c.wrapT=St,c.magFilter=_t,c.minFilter=Dt,c.generateMipmaps=!0,c.needsUpdate=!0,c}var py=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,my=`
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
`;function il(i){let e={weather:{value:fy()},seconds:{value:0}},t=new Te(new Mt(2,2),new At({uniforms:e,vertexShader:py,fragmentShader:my,depthWrite:!1}));return t.name="Orbital sunrise",t.frustumCulled=!1,t.renderOrder=1e3,i.add(t),{update(n){Number.isFinite(n)&&(e.seconds.value=n)}}}function mt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Je,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Af(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Af(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Af(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new it(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var zi=Math.PI*2,Dr=461329,zo=1579814,Jh=662328,sl=1127786,dn=15115087,hi=16764291,li=9391138,Ho=4275002,rl=2301730,Vo=15125937;function Vs(i){let e=new Map;function t(l,c,h,u=0,f=0,d=0){let g=h.index?h.toNonIndexed():h;g.translate(u,f,d);let x=g.attributes.position,m=new Ue(c),p=new Float32Array(x.count*3),v=new Float32Array(x.count*2);for(let b=0;b<x.count;b++)m.toArray(p,3*b),v[b*2]=(x.getX(b)+x.getZ(b)*.38)/95,v[b*2+1]=(x.getY(b)+x.getZ(b)*.19)/95;g.setAttribute("color",new it(p,3)),g.setAttribute("uv",new it(v,2)),e.has(l)||e.set(l,[]),e.get(l).push(g)}function n(l,c,h,u,f,d){let g=new Pt(h.map(([x,m])=>new ce(x,m)));t(l,c,new Kt(g,{depth:f,bevelEnabled:d>0,bevelSegments:3,bevelThickness:d,bevelSize:d}),0,0,u-f-d)}function s(l,c,h,u,f=8){let d=new An(h.map(g=>new V(...g)));t(l,c,new kn(d,(h.length-1)*5,u,f))}function r(l,c,h,u,f,d,g,x=d,m=40){let p=new dt(d,x,g,m).rotateX(Math.PI/2);t(l,c,p,h,u,f-g/2)}function o(l,c,h,u,f,d,g){t(l,c,new Lt(d,g,8,d>25?56:28),h,u,f)}function a(l=!1){for(let[c,h]of e){let u=mt(h),f=new Te(u,c);if(i.add(f),l){let d=f.clone();d.scale.x=-1,i.add(d)}}e.clear()}return{cast:t,plate:n,wire:s,disc:r,rim:o,finish:a}}function Cf(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");if(!n)throw new Error("Cockpit instruments require Canvas 2D.");e(n);let s=new Qt(t);return s.colorSpace=xt,s.anisotropy=4,s}function gy(){let i=Cf(256,t=>{let n=t.createImageData(256,256),s=314;for(let r=0;r<n.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);n.data[r]=n.data[r+1]=n.data[r+2]=o,n.data[r+3]=255}t.putImageData(n,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let l=a*zi/16,c=a%2?22:32;t.lineTo(r+Math.cos(l)*c,o+Math.sin(l)*c)}t.stroke()}});i.wrapS=i.wrapT=St;let e=(t,n,s)=>new Ge({vertexColors:!0,metalness:t,roughness:n,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:i}),glove:e(.05,.71,{map:i,bumpMap:i,bumpScale:.0011}),edge:new lt({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new lt({vertexColors:!0})}}function If(i,e,t,n,s,r,o){for(let a=0;a<2;a++){let l=[];for(let h=0;h<8;h++){let u=h*zi/8,f=u+(a?1:-1)*zi/16,d=r*(h%2?.74:1),g=[d*Math.cos(u),d*Math.sin(u),0],x=[r*.29*Math.cos(f),r*.29*Math.sin(f),.4];l.push(0,0,r*.26,...a?g:x,...a?x:g)}let c=new Je;c.setAttribute("position",new Ee(l,3)),c.computeVertexNormals(),o&&c.applyQuaternion(o),i.cast(e,a?hi:dn,c,t,n,s)}}function xy(i,{metal:e,shell:t,edge:n}){let s=Vs(i),r=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Ts(r(x).map(([m,p])=>new ce(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],l=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],c=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,v]of[[a,-27,Jh,7],[l,-15,Vo,7]]){let b=o(x);s.plate(t,p,[...b,[-b[0][0],-1500],[b[0][0],-1500]],m,16,v)}let h=o(l).map(([x,m])=>[x*.944,m-12]);s.plate(t,zo,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(c).map(([x,m])=>[x*.94,m-3]);s.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,v,b,y]of[[a,0,-22,10,Dr,t],[a,4,-14,2.7,hi,e],[a,6,-12,.95,9951231,n],[a,-5,-13,2.3,li,e],[l,3,-9,3.4,dn,e],[l,5,-7,1.25,hi,e],[c,4,6,4,zo,e],[c,0,9,1.1,li,e]])s.wire(y,b,r(x).map(([E,w])=>[E,w+m,p]),v);s.wire(e,dn,r(l).map(([x,m])=>[.944*x,m-12,2]),2.4),s.finish();let f=Vs(i),d=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];f.plate(t,Jh,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,v,b]of[[24,-29,25,zo,t],[15,-14,13,li,e],[10,-8,8,Vo,t],[1,-5,3,hi,e],[0,-2,1,10344186,n],[20,-4,2,dn,e],[39,-9,4,li,e]])f.wire(b,v,d.map(([y,E],w)=>[y+x*Math.min(1,w/3),E,m-(w===0?32:0)]),p);f.wire(e,li,g.map(([x,m])=>[x+18,m,-17]),12),f.wire(e,hi,g.map(([x,m])=>[x+16,m,-6]),3),f.wire(e,dn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),f.disc(e,dn,702,-71,0,4,8,5,12),f.finish(!0)}function Rf(i){let e=i==="attitude",t=i==="trim",n=Cf(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let l=s.createLinearGradient(0,0,0,248);l.addColorStop(0,"#483121"),l.addColorStop(.32,"#1c1b22"),l.addColorStop(1,"#040811"),s.fillStyle=l,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let c=-3;c<=3;c++){if(!c)continue;let h=c%2?34:74;s.fillRect(-h/2,52*c,h,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,zi),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let l=0;l<o;l++){let c=l*zi/o,h=l%(e?3:5)===0;!e&&l>25&&l<35||(s.fillStyle=h?"#ffd486":"#d99b50",s.save(),s.rotate(c),s.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),s.restore(),!e&&h&&s.fillText(String((l+25)%60/5*(i==="brake"?10:1)),176*Math.sin(c),-176*Math.cos(c)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(i==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new lt({map:n,color:new Ue(1.65,1.65,1.65)})}function vy(i,{metal:e,shell:t,edge:n,lamp:s}){let r=Vs(i),o=Rf("trim");function a(p,v,b,y){r.disc(t,Dr,v,b,7,y+7,9,y+10),r.disc(e,li,v,b,12,y+4,6,y+7),r.rim(e,hi,v,b,12,y+3,2.3),r.rim(e,Dr,v,b,13,y,1.55);let E=new Te(new ws(y,64),p==="trim"?o:Rf(p));return E.position.set(v,b,12.5),i.add(E),E}let l=a("attitude",0,-206,61);r.wire(n,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(n,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,dn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let c=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let v of[76,217])for(let b of[v===76?-155:-172,-265])r.disc(e,li,p*v,b,5,4.3,5,5,12),r.disc(e,Dr,p*v,b,5.4,2,1,2,6)}r.finish();let u=new st,f=Vs(u);f.plate(n,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),f.disc(e,hi,0,0,4,4,3,5,16),f.finish();let d=u.clone();u.position.copy(c.position),d.position.copy(h.position),i.add(u,d);let g=Vs(i),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,li,x,12,18,5),g.plate(e,hi,x,14,5,3),g.plate(t,zo,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,dn,m,12,16,5),g.plate(t,sl,m,14,4,2);for(let p=0;p<3;p++){let v=364+28*p;g.disc(e,Dr,v,-313,19,12,4,13,24),g.rim(e,dn,v,-313,19,9.5,1.8),g.cast(s,16777215,new Ht(8,16,10).scale(1,1,.49),v,-313,19)}for(let[p,v,b]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Dr,p,v,b+2,20,3,21),g.disc(e,li,p,v,b+12,16,10,18);for(let y=0;y<20;y++){let E=zi*y/20;g.cast(e,dn,new $e(1.6,1.6,9).rotateZ(E),p+16.6*Math.cos(E),v+16.6*Math.sin(E),b+7)}g.rim(e,hi,p,v,b+12,15.5,1.4),g.disc(e,dn,p,v,b+12.5,14.3,2),g.wire(e,li,[[p-5,v+12,b+13],[p-2,v+5,b+13]],1)}return g.finish(!0),{needle:u,second:d,horizon:l}}function yy(i,{glove:e,metal:t}){let n=new V(278,42,10),s=new V(.61,-.51,.67).normalize(),r=new V(-.46,.65,.86).projectOnPlane(s).normalize(),o=new V().crossVectors(s,r),a=new je().makeBasis(o,s,r).setPosition(n),l=(m,p,v=0)=>new V(Math.sin(v)*p,m,Math.cos(v)*p).applyMatrix4(a);function c(m,p,v,b=0,y=zi){let E=v.map(([I,L])=>new ce(L,I)),w=new oi(E,Math.ceil(32*y/zi),b,y);i.cast(m,p,w.applyMatrix4(a))}let h=(m,p,v)=>i.wire(t,dn,m.map(([b,y])=>l(b,y,p).toArray()),v,6);c(e,Ho,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let f=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];c(e,Vo,f,-.44,.97);for(let m of[-.44,.53])h(f,m,1.25);c(e,Vo,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),c(e,Jh,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])c(t,dn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let d=l(103,50.5);If(i,t,d.x,d.y,d.z,14,new jt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];c(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,v=213+m*4,b=[12.8,13,12.2,10.5][m],y=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[v+5,p-1,-22],[v,p-4,-7],[v+4,p-8,7]];i.wire(e,rl,y,b,12),i.cast(e,Ho,new Ht(b,12,8).scale(1,.98,1.2),...y[5]),i.wire(e,Ho,y.slice(1,5),b+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];i.wire(e,rl,x,16,14),i.wire(e,Ho,x.slice(1,4),17.2,14),i.cast(e,Ho,new Ht(15.9,16,12),...x[4]),i.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function _y(i,e){let{shell:t,glove:n,metal:s}=e,r=Vs(i);r.plate(t,zo,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,li,0,0,7,59,41,56),r.disc(t,sl,0,0,21,51,15,60),r.rim(s,dn,0,0,21,48.5,4.4),r.disc(n,rl,0,0,22,44,6),r.rim(s,hi,0,0,22,43,1.3),If(r,s,0,0,23,32),r.finish();let o=Vs(i),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(n,rl,a,2,20,9),o.plate(s,dn,a,8,5,5),o.plate(t,sl,a,10,3,2);let l=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,dn,l,13,3,3),o.plate(n,7558212,l,15,3,1),o.wire(n,Vo,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,hi,new Ht(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,sl,new Ht(20,24,12).scale(1,.42,.76),234,98,-2),yy(o,e),o.finish(!0)}function Pf(i){let e=new st;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new st;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let n=gy();xy(e,n);let s=vy(e,n);_y(t,n),i.add(e);function r(o,a,l){let c=ot.clamp(a,-1,1);t.rotation.z=-.245*c,s.horizon.rotation.z=.38*c,s.needle.rotation.z=(l?-1:1)*zi*25/60,s.second.rotation.z=2.09-.78*Math.abs(c)+(l?.024*Math.sin(o*4):0),l?n.lamp.color.setRGB(5.6,2.25,.32):n.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var Ur=Math.PI*2,Wo=(i,e,t)=>new V(i,e,t),Vi=(i,e=.54,t=.31)=>new Ge({color:i,metalness:e,roughness:t}),Go=i=>new lt({color:i,toneMapped:!1}),Lf=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Kh(i,e){let t=e<.5?0:3,n=e*2-t/3,s=1-n;return s*s*s*i[t]+3*s*n*(s*i[t+1]+n*i[t+2])+n*n*n*i[t+3]}function My(i,e,t){let[n,s,r]=Lf[e],o=[],a=[],l=[],c=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(x,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],f=t?24:40,d=h.length-1;for(let x=0;x<=f;x++){let m=x/f,p=Kh(n,m),v=Kh(s,m),b=Kh(r,m),y=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let E=0;E<=d;E++){let w=h[E],I=E>10?-.16:.24,L=(v-b)*(I*Math.sin(Math.PI*w)-.11*w);t&&new Ue(u[E]).toArray(c,c.length);let R=o.length/3;if(o.push(i*p,ot.lerp(v,b,w),y+L),a.push(m,w),x<f&&E<d){let S=R+d+1;l.push(R,R+1,S,S,R+1,S+1)}}}let g=new Je;return g.setAttribute("position",new Ee(o,3)),g.setAttribute("uv",new Ee(a,2)),t&&g.setAttribute("color",new Ee(c,3)),g.setIndex(l),g.computeVertexNormals(),g}function by(){return new At({transparent:!0,depthWrite:!1,side:$t,forceSinglePass:!0,vertexShader:`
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
      }`})}function Ey(i,e,t,n){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],l=new it(new Float32Array(120*o.length*3),3);l.setUsage(Oo);let c=[],h=[];for(let x=0;x<8;x++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let v=c.length/3,b=v+o.length,y=new Ue(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));c.push(y.r,y.g,y.b),m<14&&p<o.length-1&&h.push(v,b,v+1,v+1,b,b+1)}let u=new Je;u.setIndex(h),u.setAttribute("position",l),u.setAttribute("color",new Ee(c,3)),u.boundingSphere=new vi(Wo(0,0,0),.36);let f=Vi(16777215,.61,.37);f.side=$t,f.vertexColors=!0;let d=new Te(u,f);d.position.set(e,t,.099),i.add(d);let g=0;return(x,m)=>{if(g===x)return;g=!g||Math.abs(x-g)<3e-4?x:ot.lerp(g,x,m);let p=0;for(let v=0;v<8;v++)for(let b=0;b<=14;b++){let y=ot.lerp(g,.34,b/14),E=n*(2.5*(y-g)+.65*(y-.34));for(let w of o){let I=E+(v+w)*Ur/8;l.setXYZ(p++,y*Math.cos(I),y*Math.sin(I),.026*y*Math.sin(w*Math.PI))}}l.needsUpdate=!0,u.computeVertexNormals()}}function ol(i,{exterior:e=!1}={}){let t=new st;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,i.add(t);let n=Vi(15050586,.64,.25),s=Vi(16766352,.57,.24),r=Vi(861258,.38),o=Vi(730197,.29,.23),a=e?new Ge({vertexColors:!0,side:$t,metalness:.39,roughness:.3}):by(),l=Vi(11033639,.64,.27),c=Vi(2372426),h=Vi(530216),u=Vi(12364945,.45),f=Go(9304319),d=Go(16759637),g=Go(4959187),x=new Map;function m(S,M,_,T,P,F=0,U=0){M.rotateX(U).rotateZ(F).translate(_,T,P),x.has(S)||x.set(S,[]),M.index||M.setIndex(Array.from({length:M.attributes.position.count},(C,A)=>A)),x.get(S).push(M)}let p=(S,M,_,T,...P)=>m(S,new $e(M,_,T),...P),v=(S,M,_,T,P,F,U=!1)=>m(S,new Lt(M,_,6,M>.5?96:M>.2?64:20),T,P,F,0,U?Math.PI/2:0),b=(S,M,_,T)=>m(S,new dt(M,M,_,128),0,T,0);function y(S,M,_){let T=new An(M);m(S,new kn(T,Math.max(4,M.length),_,5,!1),0,0,0)}function E(S,M,_,T,P){m(S,new Kt(M,{depth:T,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,_)}if(!e){b(h,1.6,.085,.0425),b(n,1.571,.025,.095),b(c,1.54,.188,.201),b(n,1.552,.035,.311),b(r,1.523,.045,.35),b(h,1.42,.045,.369),b(c,1.025,.016,.397);for(let[M,_,T,P]of[[1.581,.009,.083,d],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,n],[1.05,.012,.393,g],[.97,.009,.406,n],[.72,.016,.406,f],[.66,.006,.406,g],[.26,.012,.406,n]])v(P,M,_,0,T,0,!0);for(let M=0;M<64;M++){let _=Ur*M/64,T=Math.sin(_),P=Math.cos(_),F=new $e(.018,.008,M%4?.05:.175);m(M%4?c:n,F.rotateY(_),T*1.245,.393,P*1.245),!(M%4)&&(m(h,new $e(.29,.122,.035).rotateY(_),T*1.54,.184,P*1.54),m(d,new $e(.21,.028,.015).rotateY(_),T*1.56,.183,P*1.56))}b(r,.21,.044,.426),v(f,.144,.01,0,.45,0,!0),m(f,new dt(.007,.025,.185,16),0,.539,0);let S=Go(7659519);S.transparent=!0,S.depthWrite=!1,S.opacity=.33,m(S,new dt(.004,.012,.632,12),0,.91,0),v(f,.974,.008,0,.417,0,!0),v(g,.484,.005,0,.419,0,!0),v(l,1.538,.014,0,.28,0,!0),v(s,1.52,.009,0,.365,0,!0)}function w(S,M,_,T,P=.004){let F=new Pt(M.map(([U,C])=>new ce(U,C)));F.closePath(),E(S,F,_,T,P)}w(c,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),w(n,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),w(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),w(l,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),w(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),w(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let S of[-1,1]){w(S<0?u:c,[[0,1.27],[S*.045,1.782],[0,1.756]],.15,.014);for(let M=0;M<4;M++){let _=1.889+M*.084;y(M%2?n:s,[Wo(0,_-.044,.213),Wo(S*.052,_,.213),Wo(0,_+.044,.213)],.005),p(n,.062,.006,.009,S*.041,_,.212,S*.81)}}p(s,.008,.34,.009,0,2.016,.214);let I=[];for(let S of[-1,1]){let A=function(W,Z,X,Y,ne,ie){let de=[[Z,Y+ie],[Z+ie,Y],[X-ie,Y],[X,Y+ie],[X,ne-ie],[X-ie,ne],[Z+ie,ne],[Z,ne-ie],[Z,Y+ie]].map(([Me,He])=>new ce(Me,He));m(W,new oi(de,72),M,_,0,0,Math.PI/2)};for(let W=Lf.length-1;W>=0;W--)m(a,My(S,W,e),0,0,0);let M=S*.732,_=2.511,T=Math.atan(.57)*S,P=W=>1.867+.57*W,F=(W,Z,...X)=>w(W,Z.map(([Y,ne])=>[S*Y,ne]),...X);F(c,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),F(l,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),F(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(n,.17,.068,.03,S*.267,2.17,.077,S*.384),p(h,.153,.05,.012,S*.267,2.17,.096,S*.384);for(let W=-3;W<=3;W++){let Z=.267+W*.019;p(s,.005,.044,.006,S*Z,2.17+(Z-.267)*.404,.105,-S*.36)}let U=Go(8843263),C=(W,Z,X,Y,ne=0)=>p(W,1.712,Z,X,.84*S,P(.84)+ne,Y,T);C(h,.145,.098,-.038),C(l,.119,.029,.022),C(c,.096,.022,.046),C(r,.06,.01,.061),C(U,.025,.01,.071),C(s,.009,.013,.042,-.065);for(let W of[.263,.342,1.2,1.285])p(n,.028,.172,.103,S*W,P(W),-.034,T);for(let W of[-1,1]){let Z=M+W*.395;F(c,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([Y,ne])=>[.732+W*S*Y,ne]),-.102,.202),p(s,.018,.326,.013,Z+W*.008,_-.17,.108,W*.205);let X=(Y,ne,ie,de)=>m(Y,new dt(ne,ne,ie,24),Z,_,de,0,Math.PI/2);X(l,.065,.263,.012),X(s,.053,.012,.151),X(c,.044,.014,.166),X(n,.026,.011,.18),v(s,.024,.004,Z,_,.187)}A(c,.314,.399,-.125,.105,.012),A(n,.305,.41,.104,.153,.008),A(o,.319,.385,.15,.174,.005),v(s,.402,.009,M,_,.154),v(l,.394,.008,M,_,.151),v(s,.385,.005,M,_,.171),v(n,.396,.013,M,_,-.113),v(s,.315,.007,M,_,.165),v(l,.313,.009,M,_,-.081);for(let W=0;W<16;W++){let Z=Ur*W/16,X=(Me,He)=>[M+Math.cos(Me)*He,_+Math.sin(Me)*He];p(n,.026,.031,.203,...X(Z,.397),-.004,Z),p(l,.014,.013,.19,...X(Z,.412),-.004,Z);let Y=[];for(let Me=0;Me<=8;Me++){let He=Me/8;Y.push(Wo(...X(Z+He*Ur/16,.347+.022*Math.sin(Math.PI*He)),.177))}if(y(n,Y,.0026),W%2)continue;let[ne,ie]=X(Z,.349),de=[];for(let Me=0;Me<16;Me++){let He=Z+Me*Ur/16,z=Me%2?.012:.024;de.push([ne+z*Math.cos(He),ie+z*Math.sin(He)])}w(s,de,.177,.005,0),p(o,.014,.014,.007,ne,ie,.185,Z+Ur/8)}let B=1.471,D=P(B);p(h,.424,.207,.187,B*S,D,.022,T),p(n,.406,.192,.025,B*S,D,.129,T),p(c,.383,.164,.025,B*S,D,.148,T);for(let W of[-1,1]){let Z=W*.205;p(s,.022,.206,.176,B*S+Z*Math.cos(T),D+Z*Math.sin(T),.097,T)}let k=[];for(let W=0;W<3;W++){let Z=(W-1)*.123,X=B*S+Z*Math.cos(T),Y=D+Z*Math.sin(T);if(p(h,.11,.139,.014,X,Y,.166,T),W===2)continue;let ne=new st;ne.position.set(X,Y,.185),ne.rotation.z=T;let ie=new Te(new $e(.103,.129,.014),f);ne.add(ie);let de=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][W].map(([Me,He,z,le])=>new $e(.013*Math.hypot(z-Me,le-He)+.01,.012,.006).rotateZ(Math.atan2(le-He,z-Me)).translate((Me+z-4)*.0065,(He+le-6)*.0065,.01));ne.add(new Te(mt(de),h)),t.add(ne),ne.visible=!1,k.push(ne)}p(n,.274,.092,.09,M,_-.395,.155);for(let W of[-.078,0,.078])p(n,.009,.049,.009,M+W,_-.395,.22);p(h,.25,.069,.024,M,_-.395,.209);let G=new Te(new $e(.08,.057,.026),s);G.position.set(M,_-.395,.23),t.add(G);let q=new Te(new $e(.078,.044,.013),f);q.rotation.z=T,t.add(q),I.push({stamps:k,counter:G,pulse:q,track:U,sign:S,x:M,railY:P,iris:Ey(t,M,_,S)})}for(let[S,M]of x){let _=mt(M);t.add(new Te(_,S));for(let T of M)T.dispose()}x.clear();let L=-1;function R(S,M,_){let T=L<0?1:1-Math.exp(-13*Math.max(0,S-L));L=S;let P=M.scene,F=P==="gate"||P==="trace"||P==="proof";for(let U=0;U<2;U++){let C=I[U],A=F?_?.[U]:null,B="",D="",k=!1,G=!1;A?(D=A.slot,(A.receipt==="A"||A.receipt==="B")&&(B=A.receipt),k=A.receipt==="Empty"||/denied|blocked|suppressed/.test(A.label),G=A.label==="B released"):P==="pair"||P==="extra"?(k=P==="extra"&&U===1,B="AB"):P==="queue"||P==="contain"?D="A":P==="comparison"?(k=U===1&&M.choice==="WITHDRAW",k||(B="A")):P==="outcome"?(D="A",k=M.policy==="SHUTDOWN",k||(B="A")):P==="solved"&&(B="B",D="B"),C.iris(k?.003:D==="A"&&!B?.145:.302,T),C.counter.position.x=C.x+(D==="A"?-.078:D==="B"?.078:0),C.track.color.setHex(k?16753477:D==="A"&&!B?16174726:8843263),C.pulse.visible=G;let q=.185+S*.83%1*1.128;C.pulse.position.set(q*C.sign,C.railY(q),.084);for(let W=0;W<C.stamps.length;W++)C.stamps[W].visible=B.includes("AB"[W])}}return R(0,{scene:"deck"}),{update:R}}var Nr=[-1,1],as=(i,e=.54,t=.33)=>new Ge({color:i,metalness:e,roughness:t}),$h=(i,e)=>new lt({color:new Ue(i).multiplyScalar(e)});function Sy(i){let e=new Map;function t(o,a,l=0,c=0,h=0,u=0){u&&a.rotateZ(u),a.translate(l,c,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function n(){for(let[o,a]of e){let l=new Je,c=a.reduce((p,v)=>p+v.attributes.position.count,0),h=a.reduce((p,v)=>p+(v.index?.count??v.attributes.position.count),0),u=c>65535?new Uint32Array(h):new Uint16Array(h),f=new Float32Array(c*3),d=new Float32Array(c*3),g=new Float32Array(c*2),x=0,m=0;for(let p of a){f.set(p.attributes.position.array,3*x),d.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let v=p.index?.count??p.attributes.position.count;for(let b=0;b<v;b++)u[m++]=x+(p.index?p.index.array[b]:b);x+=p.attributes.position.count,p.dispose()}l.setIndex(new it(u,1)),l.setAttribute("position",new it(f,3)),l.setAttribute("normal",new it(d,3)),l.setAttribute("uv",new it(g,2)),i.add(new Te(l,o))}e.clear()}function s(o,a,l,c,...h){t(o,new $e(a,l,c),...h)}function r(o,a,l,c,h){t(o,new Kt(a,{depth:c,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,l-c)}return{add:t,box:s,relief:r,finish:n}}function wy(){let e=new Uint8Array(65536),t=673;function n(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*n();for(let l=0;l<128;l++){let c=(o*128+l)*4;e[c]=127+48*n()+a,e[c+1]=182+a+37*n()+21*Math.sin((l+3*o)*Math.PI/32),e[c+3]=255}}let s=new Gt(e,128,128);s.magFilter=_t,s.minFilter=Dt,s.wrapS=s.wrapT=St,s.generateMipmaps=!0,s.needsUpdate=!0;let r=as(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function al(i,e){let t=new Pt;function n([s,r,o,a,l,c],h){let u=h?1:-1;h?t.lineTo(u*s,-3.06):t.moveTo(u*s,-3.06),t.lineTo(u*r,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*l,c-.16),t.quadraticCurveTo(u*(l-.28),c,u*(l-.65),c),t.lineTo(-u*(l-.65),c),t.quadraticCurveTo(-u*(l-.28),c,-u*l,c-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*r,-.28),t.lineTo(-u*s,-3.06)}return n(i,!1),n(e,!0),t.closePath(),t}function Ty(i){let e=new Pt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,l=o%2?s*.76537:s;return new ce(Math.cos(a)*l,Math.sin(a)*l)});e.setFromPoints(t(i)),e.closePath();let n=new ri(t(i*.84).reverse());return n.closePath(),e.holes.push(n),e}function Df(i){let e=new st;e.name="Simurgh \u2022 inbound berth",i.add(e);let{add:t,box:n,relief:s,finish:r}=Sy(e),o=as(330774,.28,.64),a=as(1516340),l=as(2372426,.49,.39),c=wy(),h=as(730712,.42,.25),u=as(14722140,.68,.25),f=as(9589549,.61),d=as(15128506,.28),g=$h(16756048,4.7),x=$h(16750142,1.55),m=$h(7333631,1.65),p=M=>new Pt(M.map(([_,T])=>new ce(_,T))),v=M=>[8+M,8+M,8+M,7.28+M,2.4+M*.32,4+M],b=M=>[10.94+M,10.16+M,9.93+M,9.45+M,6.6+M,5.11+M],y=(M,_,T,P,F,U,C)=>s(M,al(_(T),_(P)),F,U,C),E=new st;E.name="Simurgh \u2022 exterior twin receivers",E.scale.set(15.8,12.9,15.8),E.position.set(0,-19.35,3.28),e.add(E),ol(E,{exterior:!0}),s(a,al(v(.75),b(.2)),-.85,21.3,.07),s(c,al(v(.21),b(.04)),.05,.98,.055),s(a,al(v(.37),b(-.28)),.13,.12,.034),y(f,b,-.17,-.052,.147,.095,.017),y(u,v,.2,.32,.157,.2,.019),y(o,v,.01,.18,.11,1.05,.01),y(x,v,.055,.094,.133,.055,.007);for(let M=0;M<5;M++){let _=-1.46-3.34*M;y(l,v,.03,.85,_,.48,.044),y(f,v,.01,.27,_+.056,.5,.018),y(g,v,.068,.151,_+.082,.19,.01),y(u,v,.6,.66,_+.049,.08,.009);for(let T of Nr)n(a,.98,.52,.89,T*8.31,-2.74,_-.28),n(c,.67,.18,.91,T*8.23,-2.42,_-.28),n(g,.28,.064,.08,T*8.23,-2.7,_+.19)}for(let M of[.21,-4.62,-11.3]){n(h,4.13,.85,.21,0,4.49,M);for(let _ of[4.076,4.897])n(u,4.2,.053,.09,0,_,M+.12);for(let _=-2;_<=2;_++){let T=_===0?.67:.46,P=new Kt(Ty(T),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,_*.799,4.49,M+.13),n(_?c:x,.185,.185,.056,_*.799,4.49,M+.12,Math.PI/4)}}n(o,31,1.65,26.8,0,-3.98,-11.9),n(l,24.7,.51,27.8,0,-3.34,-11.7),n(u,24.76,.074,.12,0,-3.32,2.24),n(l,22.8,1.38,15.25,0,5.64,-14.7);for(let M of Nr){let _=(P,F,U,C,A)=>s(P,p(F.map(([B,D])=>[M*B,D])),U,C,A),T=(P,F,U,C,A,B,D,k=0)=>n(P,F,U,C,A*M,B,D,k*M);_(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),_(l,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),_(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),_(l,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),_(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),T(l,9.7,.53,23.1,14.05,-3.18,-10.67),T(u,9.85,.072,.11,14.05,-3.04,.95),T(f,20.2,.089,.17,27.01,-1.25,-3.58,-.043),T(c,7.9,.43,.49,12.81,2.33,-.79),T(o,6.7,.61,.23,13.25,1.31,-.86),T(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let F=10.35+.34*P;T(P%4===0?x:g,.262,.173,.09,F,1.31,-.73),P%3===0&&T(c,.113,3.82,.22,F,-1.07,-.83),P%5!==0&&T(P%3?x:g,.166,.2,.08,F+.17,-2.45,-.76)}for(let P=0;P<40;P++){let F=18.4+.46*P,U=.41-.093*(F-18.4);P%9!==0&&T(P%5?x:g,.35,.108,.09,F,U,-3.62,-.093)}for(let P=0;P<8;P++){T(c,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),T(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let F=0;F<2;F++)T((P+F)%3?g:x,.246,.168,.13,7.73+P*.84-F*.16,3.15+F*.78,-2.96)}_(c,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),T(f,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])T(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let F=9.99-.226*P,U=-1.95+.617*P;t(u,new dt(.078,.084,.09,8).rotateX(Math.PI/2),M*F,U,.191),T(o,.088,.019,.027,F,U,.245,.57)}}n(o,19.6,8,.41,0,.5,-16.205);for(let M=-15;M<=15;M++){let _=.53*M;n(a,.45,7.1,.091,_,.52,-15.91),M%4===0&&n(f,.043,7.1,.057,_,.52,-15.83)}for(let[M,_,T,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[l,3.03,.21,-2.72],[x,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(M,new dt(_,_,T,64),0,P,-12.4);for(let M of Nr){n(c,.255,.81,.6,M*.92,-2.11,-12.39,M*.21);for(let _=0;_<2;_++){let T=-1.025-_*.32,P=M*(2.83-_*.17),F=new Pt;F.moveTo(0,-1.98),F.bezierCurveTo(.24*M,T+.26,1.87*M,T-.98,P,T),F.bezierCurveTo(2.07*M,T-.99,.45*M,-1.47,0,-1.98),F.closePath(),s(u,F,-11.96-_*.26,.94,.051),s(d,F,-11.9-_*.26,.075,.015)}n(m,.69,.046,.12,M*.97,-1.805,-11.96)}t(h,new Ht(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),n(o,16,.56,54,0,-3.36,11);for(let M=0;M<27;M++){let _=-15+M*2;for(let T=0;T<8;T++)n(c,1.983,.085,1.981,T*2-7,-3.0425,_);for(let T of Nr){let P=T*7.69;n(a,.61,.181,1.983,P,-2.936,_),n(u,.09,.033,1.974,T*7.45,-2.842,_),n(x,.113,.071,.344,P,-2.829,_),_<0&&(n(l,.85,.47,1.99,P,-2.71,_),n(g,.132,.084,.436,T*7.259,-2.68,_))}}for(let M of Nr){for(let _ of[4.08,4.79,6.86])n(f,.046,.02,38,M*_,-2.992,19);n(o,.62,.022,38,M*4.435,-2.991,19),n(u,.129,.045,9.45,M*.56,-2.993,-4.725),n(x,.052,.021,9.45,M*.56,-2.963,-4.725);for(let _=0;_<6;_++)n(l,.57,.26,6.31,M*6.64,-3.58,3.16+6.33*_),n(c,15.9,.17,.21,0,-3.46,2.95+6.32*_+M*.54)}let w=24,I=new Bi(new $e(.424,.074,.781),g,w*2);I.name="Paired approach lights";let L=new je;for(let M=0;M<w;M++){let _=(M+.5)*38/w;for(let T of Nr){let P=T*4.435;n(f,.546,.052,.912,P,-2.963,_),I.setMatrixAt(M*2+(T>0?1:0),L.makeTranslation(P,-2.929,_))}}r(),e.add(I);let R=new Ue;function S(M){for(let _=0;_<w;_++){let T=(_/w+M*.56)%1,P=.76+1.65*Math.exp(-260*(T-.5)**2);R.setScalar(P),I.setColorAt(_*2,R),I.setColorAt(_*2+1,R)}I.instanceColor.needsUpdate=!0}return S(0),I.instanceColor.setUsage(Oo),{update:S}}var cl=class extends Fi{constructor(){super();let e=new $e;e.deleteAttribute("uv");let t=new Ge({side:en}),n=new Ge,s=new yi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Te(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bi(e,n,6),a=new Jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Te(e,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Te(e,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Te(e,Fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Te(e,Fr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Te(e,Fr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Te(e,Fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fr(i){return new Ro({color:0,emissive:16777215,emissiveIntensity:i})}var Br=class i extends Te{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new zt;let n=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new qn,u=new V,f=new V,d=new V,g=new je,x=new V(0,0,-1),m=new ut,p=new V,v=new V,b=new ut,y=new je,E=this.camera,w=new wn(r,o,{samples:c,type:Mi}),I=new At({name:l.name!==void 0?l.name:"unspecified",uniforms:$c.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});I.uniforms.tDiffuse.value=w.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=y,this.material=I,this.onBeforeRender=function(L,R,S){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),E.position.copy(p),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(u),E.lookAt(v),E.far=S.far,E.updateMatrixWorld(),E.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(E.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let _=E.projectionMatrix;b.x=(Math.sign(m.x)+_.elements[8])/_.elements[0],b.y=(Math.sign(m.y)+_.elements[9])/_.elements[5],b.z=-1,b.w=(1+_.elements[10])/_.elements[14],m.multiplyScalar(2/m.dot(b)),_.elements[2]=m.x,_.elements[6]=m.y,_.elements[10]=m.z+1-a,_.elements[14]=m.w,n.visible=!1;let T=L.getRenderTarget(),P=L.xr.enabled,F=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(R,E),L.xr.enabled=P,L.shadowMap.autoUpdate=F,L.setRenderTarget(T);let U=S.viewport;U!==void 0&&L.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Br.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ay(i){let e=new Br(new Mt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Br.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Po,e.renderOrder=-10,i.add(e),e}var Uf=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Nf(i,e){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=Ay(e),n=(m=!1)=>new wn(1,1,{type:Mi,depthBuffer:m,samples:m?2:0}),s=n(!0),r=n(),o=n(),a=new Ls(-1,1,1,-1,0,1),l=new ce,c=new At({vertexShader:Uf,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new ce},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new At({vertexShader:Uf,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new Te(new Mt(2,2),c);u.frustumCulled=!1;function f(){i.getDrawingBufferSize(l),s.setSize(l.x,l.y);let m=Math.max(1,Math.ceil(l.x/4)),p=Math.max(1,Math.ceil(l.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function d(m,p,v,b,y){c.uniforms.src.value=m.texture,c.uniforms.stepSize.value.set(v/p.width,b/p.height),c.uniforms.extract.value=y,i.setRenderTarget(p),i.render(u,a)}function g(m,p){if(t.visible=!p,p)return i.render(e,m);i.setRenderTarget(s),i.render(e,m),u.material=c,d(s,r,.35,.35,!0),d(r,o,1.1,0,!1),d(o,r,0,1.1,!1),u.material=h,i.setRenderTarget(null),i.render(u,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,c,h])m.dispose()}return f(),{draw:g,resize:f,dispose:x}}var Gi=Math.PI*2,Ff=(i,e,t)=>new V(i,e,t),Or=(i,e,t)=>new Ge({color:i,metalness:e,roughness:t});function Ry(){let e=new Uint8Array(65536),t=s=>.5+.37*Math.sin(71*s+1);for(let s=0;s<16384;s++){let r=s%128/16,o=Math.floor(s/128)/16,a=1/0,l=1/0;for(let h=Math.floor(o)-1;h<=Math.floor(o)+1;h++)for(let u=Math.floor(r)-1;u<=Math.floor(r)+1;u++){let f=(u&7)+8*(h&7),d=(u+t(f)-r)**2+(h+t(f+87)-o)**2;d<a?(l=a,a=d):d<l&&(l=d)}let c=255-Math.round(44*Math.max(0,1-18*(l-a)));e.fill(c,4*s,4*s+3),e[4*s+3]=255}let n=new Gt(e,128,128);return n.wrapS=n.wrapT=St,n.magFilter=_t,n.minFilter=Dt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function ll(i,e,t,n=!1){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let c=0;c<=i;c++){let h=t(c/i,l/e);if(s.push(h.x,h.y,h.z),r.push((h.z-.47*h.x)/162,(h.y+.34*h.x)/162),!c||!l)continue;let u=s.length/3-1,f=u-i-2,d=n?u-1:f+1,g=n?f+1:u-1;o.push(f,d,u,f,u,g)}let a=new Je;return a.setAttribute("position",new Ee(s,3)),a.setAttribute("uv",new Ee(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Bf(i){let e=new st;e.name="Guide \u2022 charging perch",e.position.set(.69,1.38,-.38),e.rotation.y=-.48,e.scale.setScalar(.001);let t=Or(15114582,.69,.235),n=Or(10048291,.63,.32),s=Or(731221,.38,.2),r=Or(331033,.36,.25),o=Or(15916995,.14,.265);o.map=Ry();let a=Or(276040,.46,.12);a.emissive.setHex(10553);let l=new lt({color:16753713});l.color.multiplyScalar(3);let c=new lt({color:708077}),h=new Map;function u(E,w){h.has(E)||h.set(E,[]),h.get(E).push(w)}function f(E,w,I=!1){let L=new oi(w.map(([R,S])=>new ce(R,S)),48);I&&L.rotateX(Math.PI/2).translate(0,156,0),u(E,L)}function d(E,w,I){let L=Array.from({length:I+1},(R,S)=>E(S/I));u(t,new kn(new An(L),I,w,5))}f(r,[[154,0],[154,7],[146,11],[121,29],[113,34],[0,34]]),f(n,[[151,5],[151,10],[147,26],[141,31],[129,31]]),f(t,[[152,6],[153,8],[151,11],[148,11]]),f(t,[[147,25],[146,29],[139,33],[130,33],[129,30]]),f(t,[[117,33],[115,36],[111,36],[109,33]]),f(n,[[85,33],[81,45],[73,49],[68,58],[0,58]]),f(t,[[72,49],[72,54],[65,60],[48,60]]);for(let E=0;E<4;E++){let w=new Lt(94,4,6,12,1.27);u(l,w.rotateZ(.15+E*Gi/4).rotateX(Math.PI/2).translate(0,36,0))}function g(E,w,I=0){let L=Math.sin(w),R=Math.cos(w);return Ff((146+I)*R*Math.sin(E),154+(105+I)*L,(119+I)*R*Math.cos(E)+13*L)}let x=E=>-.059-.2*(1-Math.cos(E));for(let E of[!1,!0])u(E?s:o,ll(56,14,(w,I)=>{let L=Gi*w,R=E?x(L):-Math.PI/2,S=E?Math.PI/2:x(L);return g(L,R+(S-R)*I)}));d(E=>g(Gi*E,x(Gi*E)),2.1,56);for(let E of[-1,1]){let w=function(L,R){let S=.5-.5*Math.cos(Math.PI*L),M=Math.sin(Math.PI*L)*(.4-.14*S);return g(E*(.49+2.36*S),.365-.32*S+(2*R-1)*M,2.4)};u(o,ll(24,8,w,E<0));for(let L of[0,1])d(R=>w(R,L),2,24);for(let L of[0,1]){let R=function(S,M){let _=Math.sin(Math.PI*S)**.72*(1.35-.83*S),T=132+47*S+(17*Math.cos(Gi*M)+9)*_-7*L,P=150-76*S**1.6+24*Math.sin(Gi*M)*_-25*L;return Ff(E*T,P,43-(205-12*L)*S)};u(o,ll(20,12,R,E<0));for(let S of[.25,.75])d(M=>R(M,S),1.9,20)}let I=(L,R)=>g(E*(.92+.205*Math.cos(Gi*L)*R),-.72+.102*Math.sin(Gi*L)*R,2.4);u(r,ll(20,3,I,E>0)),d(L=>I(L,1),1.6,20);for(let L=-1;L<=1;L++)d(R=>g(E*(.92+.084*L+.06*(R-.5)),-.815+.19*R,3),1.3,4)}f(n,[[70,73],[70,115],[68,121],[50,121]],!0),f(t,[[70,110],[71,116],[68,123],[63,126],[58,126],[56,123]],!0),f(r,[[58,118],[59,126],[53,128],[48,125],[0,125]],!0),f(a,[[48,124],[46,129],[36,134],[29,135],[25,132],[0,132]],!0),f(r,[[40,131],[39,133],[36,134],[35,132]],!0),f(c,[[30,134],[29,135.6],[28,135.6],[27,134]],!0);for(let E=0;E<8;E++){let w=new $e(2,6,2).translate(0,53,128);u(t,w.rotateZ(E*Gi/8).translate(0,156,0))}for(let[E,w]of h){let I=new Te(mt(w),E);I.castShadow=I.receiveShadow=E.isMeshStandardMaterial===!0,e.add(I);for(let L of w)L.dispose()}h.clear();let m=new st;m.position.set(0,156,134);let p=new Te(new Ht(17,24,12),c);p.scale.z=.32;let v=new lt({color:8583935});v.color.multiplyScalar(3.5);let b=new Te(new Ht(9,20,10),v);b.position.z=4,b.scale.z=.45,m.add(p,b),e.add(m),i.add(e);function y(E){m.position.x=4*Math.sin(E*.71)*Math.sin(E*.36),m.position.y=156+2.4*Math.sin(E*.91),m.scale.setScalar(.965+.035*Math.cos(E*1.64))}return{update:y}}function Cy(){let e=new Uint8Array(262144),t=317;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=n()*36,a=r*Math.PI*2/256;for(let l=0;l<256;l++){let c=l*Math.PI*2/256,h=o+45*n(),u=Math.sin(3*c+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(c)),f=4*(r*256+l);e[f]=128+h,e[f+1]=190+h+23*u,e[f+3]=255}}let s=new Gt(e,256,256);return s.wrapS=s.wrapT=St,s.magFilter=_t,s.minFilter=Dt,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Of(i){let e=new st;e.name="Perch \u2022 observation gallery";let t=new Map,n=Cy();function s(M,_,T,P=0){let F=new Ge({color:M,metalness:_,roughness:T,vertexColors:!0,emissive:P?M:0,emissiveIntensity:P});return _>.35&&(F.roughnessMap=F.bumpMap=n,F.bumpScale=.018),t.set(F,[]),F}let r=s(330258,.32,.69),o=s(1055015,.48,.6),a=s(2570057,.56,.49),l=s(664132,.39,.4),c=s(14852683,.65,.31,.052),h=s(9786154,.62,.43),u=s(16753206,.57,.32,.78),f=s(16747821,.25,.31,1.95),d=s(16752955,.17,.32,5.1),g=s(8117478,.15,.35,1.3),x=new V(0,1,0),m=new je;function p(M,_,T,P,F,U,C){let A=_.index?_.toNonIndexed():_;A!==_&&_.dispose();let B=A.attributes.position,D=new Float32Array(B.count*3);for(let k=0;k<B.count;k++){let G=C?C(B.getX(k),B.getY(k),B.getZ(k)):1;D.fill(G,3*k,3*k+3)}A.setAttribute("color",new it(D,3)),U&&A.applyQuaternion(U),A.translate(T,P,F).applyMatrix4(m),t.get(M).push(A)}function v(M,_,T,P,F,U,C,A=!1){let B=(k,G)=>.42+.58*(1-(2*k/F)**4)*(1-(2*G/U)**4),D=new $e(F,U,C,A?4:1,A?4:1);if(M.roughnessMap){let{uv:k,normal:G}=D.attributes;for(let q=0;q<k.count;q++){let W=G.getX(q)?C:F,Z=G.getY(q)?C:U;k.setXY(q,_+k.getX(q)*W,T+P+k.getY(q)*Z)}}p(M,D,_,T,P,null,A?B:null)}function b(M,_,T,P,F=10){let U=new V(..._),C=new V(...T).sub(U),A=U.addScaledVector(C,.5),B=C.length(),D=new dt(P,P,B,F),k=D.attributes.uv;for(let G=0;G<k.count;G++)k.setXY(G,k.getY(G)*B,k.getX(G)*Math.max(1,Math.round(P*Math.PI*2)));p(M,D,A.x,A.y,A.z,new jt().setFromUnitVectors(x,C.normalize()))}function y(M,_,T,P=.025){b(r,[M,_,T-.005],[M,_,T+.008],P*1.42,8),b(c,[M,_,T+.006],[M,_,T+.017],P,6)}function E(M,_,T,P,F,U=!1){let C=[[-_,0,-1,0]],A=20;for(let k of[-1,1])for(let G=0;G<=A;G++){let q=(1-k)*Math.PI/4+(1-G/A)*Math.PI/2;C.push([k*_,T,Math.cos(q),Math.sin(q)])}C.push([_,0,1,0]);let B=F/2,D=[[o,.004,B*.3],[h,-.01,B*.38],[u,-.013,B*.5],[c,-.007,B*.6],[r,-.007,B*.81],[h,-.021,B*.88],[c,-.024,B-.003],[u,-.019,B+.009],[c,-.009,B+.016],[h,.009,B+.015],[r,.019,B+.002],[U?f:u,.044,B+.002],[c,.055,B+.018],[a,.069,B+.026],[l,.178,B+.026],[a,.19,B+.019],[c,.201,B+.032],[u,.218,B+.032],[h,.231,B+.019],[o,.26,B-.005],[o,.26,0]];for(let k of[-1,1]){let G=.004,q=0;for(let[W,Z,X]of D){let Y=[],ne=[],ie=[],de=[],Me=Z-G,He=X-q,z=Math.hypot(Me,He),le=0;for(let[ae,oe,ve,ue]of C){let fe=Y.length/3,ze=ae+(P+G)*ve,ke=oe+(P+G)*ue;fe&&(le+=Math.hypot(ze-Y[fe*3-6],ke-Y[fe*3-5]),k>0?de.push(fe-2,fe,fe+1,fe-2,fe+1,fe-1):de.push(fe-2,fe+1,fe,fe-2,fe-1,fe+1)),Y.push(ze,ke,k*q,ze+Me*ve,ke+Me*ue,k*X);let H=[-ve*He/z,-ue*He/z,k*Me/z];ne.push(...H,...H),ie.push(le,0,le,z)}let re=new Je;re.setIndex(de),re.setAttribute("position",new Ee(Y,3)),re.setAttribute("normal",new Ee(ne,3)),re.setAttribute("uv",new Ee(ie,2)),p(W,re,0,0,M),G=Z,q=X}}}function w(M,_,T,P){let F=new Pt,U=P+.25;F.moveTo(P,0),F.lineTo(U,0),F.lineTo(U,U),F.lineTo(0,U),F.absarc(0,0,P,Math.PI/2,0,!0);for(let C of[-1,1]){let A=new Kt(F,{depth:.16,bevelEnabled:!1});p(o,A,C*M,_,T-C*.08,new jt().setFromAxisAngle(x,C===1?0:Math.PI))}}w(6.82,5.02,-7.98,.99),E(-7.84,6.82,5.02,.98,.46,!0),v(r,0,6.275,-7.98,16.1,.095,.16),v(o,0,.142,-7.84,16,.284,.54),v(a,0,.289,-7.84,15.68,.052,.59),v(c,0,.303,-7.533,15.6,.022,.032);for(let M=-6;M<=6;M++){let _=M*1.18;v(r,_,.137,-7.56,1.156,.195,.05),v(a,_,.138,-7.525,1.105,.158,.038,!0),v(h,_,.14,-7.499,.314,.084,.025),v(d,_,.14,-7.481,.264,.038,.013);for(let T of[-1,1])y(_+T*.48,.135,-7.503,.018)}v(r,0,6.39,-2,16.26,.18,12.25);for(let M=0;M<6;M++){let _=-7+M*2;for(let T=-3;T<=3;T++){let P=T*2.18;v(o,P,6.297,_,2.153,.065,1.974),v(a,P,6.249,_,2.04,.037,1.84),v(o,P,6.22,_,2.008,.034,1.806),Math.abs(T)===2&&(v(r,P,6.18,_,.31,.061,1.8),v(c,P,6.143,_,.178,.026,1.56),v(r,P,6.12,_,.128,.023,1.49),v(f,P,6.107,_,.05,.014,1.16))}}for(let M of[-1,1])for(let _ of[1.09,3.27,5.45])v(r,_*M,6.19,-2,.143,.14,12),v(c,_*M,6.11,-2,.032,.03,12),v(h,(_+.052)*M,6.115,-2,.016,.02,12);for(let M of[-3.74,1.82,3.68]){E(M,6.46,4.71,1.295,.31);for(let _ of[-1,1]){for(let T of[.44,1.05,2.94,3.42,4.24,4.71])y(_*7.875,T,M+.181);v(h,_*7.73,2.29,M,.073,1.16,.15),v(d,_*7.685,2.29,M,.026,1.034,.066)}}function I(M,_,T,P,F=!1){let U=_.length,C=[],A=[];function B(G){let q=_[(G+U)%U],W=_[(G+1)%U];return new ce(q[1]-W[1],W[0]-q[0]).normalize()}let D=_.map(([G,q],W)=>{let Z=B(!F&&!W?0:W-1),X=B(!F&&W===U-1?W-1:W),Y=Z.add(X).normalize();return Y.multiplyScalar(P/Math.max(.4,Y.dot(X))),[[G-Y.x,q-Y.y,0],[G,q,.72*P],[G+Y.x,q+Y.y,0]]});for(let G=0;G<(F?U:U-1);G++){let q=D[G],W=D[(G+1)%U];for(let Z=0;Z<2;Z++)for(let X of[q[Z],W[Z],W[Z+1],q[Z],W[Z+1],q[Z+1]])C.push(...X),A.push(X[0],X[1])}let k=new Je;k.setAttribute("position",new Ee(C,3)),k.setAttribute("uv",new Ee(A,2)),k.computeVertexNormals(),p(M,k,0,0,T)}function L(M,_,T,P,F,U,C){let A=Array.from({length:16},(B,D)=>{let k=D*Math.PI/8,G=D%2?.7654:1;return[_+F*G*Math.cos(k),T+U*G*Math.sin(k)]});I(M,A,P,C,!0)}function R(M){let _=[[0,5.78],[.23,5.841],[1.76,5.841],[1.84,5.895],[2.68,5.895],[1.69,6.204]],T=_.concat(_.slice(1).reverse().map(([F,U])=>[-F,U])),P=new Pt(T.map(([F,U])=>new ce(F,U)));p(l,new Kt(P,{depth:.085,bevelSize:.015,bevelThickness:.014,bevelSegments:2}),0,0,M-.07),I(u,T,M+.03,.024,!0),L(u,0,6.008,M+.035,.55,.177,.021);for(let F of[-1,1]){L(u,F*1.32,6.02,M+.035,.54,.151,.02);for(let U of[-1,1])I(c,[[.49,.173],[.49,.084],[.66,0],[.83,.084],[.83,.173]].map(([A,B])=>[F*A,6.02+U*B]),M+.034,.021);I(c,[[F*1.88,5.9],[F*1.88,5.97],[F*2.21,6.04]],M+.034,.017);for(let U of[3.78,5.95])v(h,F*U,6.011,M,.71,.13,.14),v(r,F*U,6.011,M+.071,.62,.094,.018),v(d,F*U,6.011,M+.084,.498,.042,.021);for(let U of[1.18,2.62,4.1]){let C=F*7.917;b(h,[C,U,-7.59],[C,U,-7.555],.101,20),b(l,[C,U,-7.554],[C,U,-7.546],.082,20),L(u,C,U,-7.545,.069,.069,.006)}}}R(-7.51);function S(M){let T=-5.73*M,P=new Pt;P.moveTo(-1.6,-1.52),P.lineTo(1.6,-1.52),P.lineTo(1.6,1.6),P.lineTo(-1.6,1.6),P.closePath();let F=new ri(Array.from({length:64},(A,B)=>{let D=-B*Math.PI/32;return new ce(1.335*Math.cos(D),1.335*Math.sin(D))}));P.holes.push(F),p(o,new Cs(P,32),T,1.52,.012),v(r,T,1.52,-1.08,3.56,3.26,.12),b(o,[T,1.52,-1.06],[T,1.52,-.995],1.3,64),v(r,T,1.52,-.976,.052,2.48,.05);for(let A of[-1,1]){v(h,T+A*.08,1.52,-.935,.084,2.22,.05),v(f,T+A*.08,1.52,-.904,.023,1.33,.018),I(h,[[.23,.92],[.23,.6],[.56,.27],[.56,-.27],[.23,-.6],[.23,-.92]].map(([D,k])=>[T+A*D,1.52+k]),-.994,.025);for(let D of[-.69,-.43,-.21])v(h,T+A*1.315,1.52,D,.077,.57,.095),v(d,T+A*1.271,1.52,D,.019,.409,.044)}let U=new dt(1.345,1.345,1.11,48,1,!0);U.scale(-1,1,1);let C=U.attributes.normal;for(let A=0;A<C.count;A++)C.setXYZ(A,-C.getX(A),-C.getY(A),-C.getZ(A));p(o,U,T,1.52,-.47,new jt().setFromAxisAngle(new V(1,0,0),Math.PI/2));for(let[A,B,D,k]of[[-.91,1.272,.078,a],[-.83,1.244,.018,f],[-.61,1.307,.053,h],[-.36,1.31,.05,c],[-.13,1.33,.022,u],[.02,1.45,.159,o],[.094,1.57,.017,u],[.126,1.475,.057,c],[.155,1.38,.063,l],[.199,1.354,.021,f],[.12,1.312,.047,h],[.083,1.288,.016,d]])p(k,new Lt(B,D,8,64),T,1.52,A);for(let A=0;A<24;A++){let B=A*Math.PI/12;y(T+1.459*Math.cos(B),1.52+1.459*Math.sin(B),.182,.032)}}for(let M of[-1,1]){m.makeRotationY(-M*Math.PI/2).setPosition(M*8,0,0),v(r,-7.6*M,3.15,-.12,.8,6.3,.24),v(r,-.13*M,3.15,-.12,8.26,6.3,.24),v(r,-5.73*M,4.635,-.12,2.96,3.33,.24),v(r,-5.73*M,.052,-.12,2.96,.104,.24),S(M);for(let _=0;_<5;_++){let T=(-3.38+_*1.635)*M;for(let[P,F]of[[.36,.68],[1.954,2.46],[3.69,.938],[5.22,2.06]]){v(P===1.954?l:o,T,P,.032,1.607,F,.06,!0);for(let U of[-1,1])y(T+U*.733,P+F*.5-.077,.062,.018)}for(let P=0;P<7;P++)v(r,T,3.435+P*.085,.071,1.258,.047,.025);v(c,T,.68,.081,1.58,.022,.043);for(let P of[-1,1])I(h,[[.65,2.99],[.65,2.36],[.51,2.22],[.51,1.69],[.65,1.55],[.65,.84]].map(([U,C])=>[T+P*U,C]),.063,.014);v(r,T,.319,.082,.8,.14,.04),v(d,T,.319,.114,.615,.049,.032)}for(let _ of[3.18,4.22,4.37,5.65])v(o,-2*M,_,.083,12,.128,.177),v(_===4.37?u:c,-2*M,_,.18,12,.031,.029);for(let _=0;_<8;_++){let T=(-7.25+_*1.5)*M;v(l,T,4.98,.093,1.454,1.02,.144,!0),v(h,T,4.55,.18,1.36,.071,.064),v(u,T,4.545,.222,.64,.019,.027),L(c,T,5.03,.166,.37,.347,.013);for(let P of[-1,1])I(h,[[.716,.17],[.58,.17],[.41,0],[.58,-.17],[.716,-.17]].map(([U,C])=>[T+P*U,5.03+C]),.166,.016)}}m.identity(),v(o,0,5.914,4,16,.828,.33);for(let M of[-1,1]){v(r,M*6.25,2.75,4,3.5,5.5,.33);for(let _=0;_<3;_++){let T=M*(5.25+_*1.07);v(a,T,2.742,3.796,1.049,5.457,.089,!0),v(l,T,2.82,3.721,.916,4.76,.086,!0),v(c,T,.467,3.659,.896,.043,.039);for(let P=0;P<9;P++)v(r,T,4.21+P*.089,3.661,.747,.049,.053);v(r,T,2.8,3.656,.14,1.56,.048),v(d,T,2.8,3.62,.054,1.308,.038)}}w(3.94,4.94,4,.57),E(4,3.94,4.94,.584,.49);for(let M=-4;M<=4;M++)v(r,M*.87,5.995,3.8,.837,.24,.109),v(M===0?d:g,M*.87,5.995,3.73,.61,.033,.042);for(let[M,_,T]of[[.99,.038,c],[.923,.016,h],[.48,.017,a]])b(T,[-7.78,M,-7.35],[7.78,M,-7.35],_,24);for(let M=-5;M<=5;M++){let _=M*1.516;b(o,[_,0,-7.35],[_,.982,-7.35],.035);for(let[T,P,F,U]of[[0,.035,.116,r],[.035,.11,.073,a],[.145,.026,.075,c],[.86,.11,.047,h]])b(U,[_,T,-7.35],[_,T+P,-7.35],F,12);b(h,[_-.058,.99,-7.35],[_+.058,.99,-7.35],.048,18);for(let T of[-1,1])b(c,[_+T*.046,.99,-7.35],[_+T*.067,.99,-7.35],.052,20)}for(let[M,_]of t){let T=mt(_),P=new Te(T,M);P.name="Gallery \u2022 "+M.color.getHexString(),e.add(P);for(let F of _)F.dispose()}return i.add(e),e}var Xo=new V;function Zn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xo.copy(e),Xo[n]=0,Xo.normalize();let c=.5*o/(o+a),h=1-Xo.angleTo(i)/l;return Math.sign(Xo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var zn=class i extends $e{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new V,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=Zn(x,c,"z","y",r,n),d[v+1]=1-Zn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-Zn(x,c,"z","y",r,n),d[v+1]=1-Zn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-Zn(x,c,"x","z",r,e),d[v+1]=Zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Zn(x,c,"x","z",r,e),d[v+1]=1-Zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Zn(x,c,"x","y",r,e),d[v+1]=1-Zn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=Zn(x,c,"x","y",r,e),d[v+1]=1-Zn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ui=Math.PI,hl=V;function kf(i){let t=new Uint8Array(262144),n=83,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=Array.from({length:64},()=>[s(),s()]);for(let a=0;a<256;a++){let l=i?0:31*s();for(let c=0;c<256;c++){let h=255-l-18*s();if(i){let f=1/0,d=1/0,g=c/32,x=a/32;for(let m=Math.floor(g)-1;m<=Math.floor(g)+1;m++)for(let p=Math.floor(x)-1;p<=Math.floor(x)+1;p++){let[v,b]=r[(m&7)+8*(p&7)],y=(g-m-v)**2+(x-p-b)**2;y<f?(d=f,f=y):y<d&&(d=y)}h-=Math.max(0,1-19*(d-f))*43}let u=4*(a*256+c);t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}}let o=new Gt(t,256,256);return o.wrapS=o.wrapT=St,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=_t,o.anisotropy=4,o.needsUpdate=!0,o}function Hf(i,e,t,n){let s=[],r=[];i.forEach((a,l)=>{for(let c=0;c<=e;c++)if(s.push(...t(a,c/e)),c&&l){let h=l*(e+1)+c,u=h-e-2;n?r.push(u,h,u+1,u,h-1,h):r.push(u,u+1,h,u,h,h-1)}});let o=new Je;return o.setAttribute("position",new Ee(s,3)),o.setIndex(r),o.computeVertexNormals(),o}function zf(i){let e=new Map,t=kf(!1),n=kf(!0),s=(C,A,B,D=t)=>new Ge({color:C,metalness:A,roughness:B,map:D,roughnessMap:D}),r=(C,A)=>new Ge({color:C,emissive:C,emissiveIntensity:A}),o=s(15325374,.26,.34,n),a=s(862546,.46,.27,n),l=s(1055013,.37,.49),c=s(3358805,.58,.38),h=s(10132386,.65,.31),u=s(15245646,.64,.27),f=s(9654567,.61,.35),d=s(658965,.06,.81,null),g=s(464424,.55,.1,null),x=r(5430527,3.8),m=r(16749359,3.3),p=r(16763514,4.8),v=r(16737074,1);function b(C,A,B=0,D=0,k=0,G){let q=A.index?A.toNonIndexed():A;if(G&&q.applyMatrix4(new je().makeRotationFromEuler(new Tn(...G))),q.translate(B,D,k),!C.map)q.deleteAttribute("uv");else if(C.map===n||C.map===t){let W=q.attributes.position,Z=new Float32Array(2*W.count);for(let X=0;X<W.count;X++)Z[2*X]=W.getX(X)+.73*W.getZ(X),Z[2*X+1]=W.getY(X)+.53*W.getZ(X);q.setAttribute("uv",new it(Z,2))}e.has(C)||e.set(C,[]),e.get(C).push(q)}function y(){for(let[C,A]of e){let B=new Te(mt(A),C);B.name="Hangar",i.add(B);for(let D of A)D.dispose()}e.clear()}function E(C,A,B,D,k,G,q,W=0,Z){b(C,W?new zn(k,G,q,1,W):new $e(k,G,q),A,B,D,Z)}function w(C,A,B,D,k,G,q="y",W=k){let Z=k<.035?8:k<.1?14:28;b(C,new dt(W,k,G,Z),A,B,D,q==="x"?[0,0,-ui/2]:q==="z"?[ui/2,0,0]:null)}function I(C,A,B,D=16){let k=new An(A.map(G=>new hl(...G)));b(C,new kn(k,D,B,8))}function L(C,A,B,D){let k=new hl(...A),G=new hl(...B),q=k.clone().lerp(G,.5),W=new dt(D,D,k.distanceTo(G),8);W.applyQuaternion(new jt().setFromUnitVectors(new hl(0,1,0),G.sub(k).normalize())),b(C,W,q.x,q.y,q.z)}function R(C,A,B,D,k,G){let q=new Pt(A.map(([W,Z])=>new ce(W,Z)));b(C,new Kt(q,{depth:B,bevelSize:D,bevelThickness:D,bevelSegments:1}),...k,G)}function S(C,A,B,D,k,G){let q=document.createElement("canvas");q.width=1024,q.height=160;let W=q.getContext("2d");if(!W)return;W.fillStyle="#0a1a30",W.fillRect(0,0,1024,160),W.strokeStyle="#dca562",W.lineWidth=5,W.strokeRect(10,10,1004,140),W.font="600 92px sans-serif",W.textAlign="center",W.fillStyle="#ffe4b5",W.fillText(C,512,114,904);let Z=new Qt(q);Z.colorSpace=xt,Z.anisotropy=4,b(new lt({map:Z}),new Mt(k,G),A,B,D,[0,ui,0])}let M=document.createElement("canvas");M.width=M.height=128;let _=M.getContext("2d");if(_){let C=_.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"#000000ea"),C.addColorStop(.55,"#00000095"),C.addColorStop(1,"#00000000"),_.fillStyle=C,_.fillRect(0,0,128,128);let A=new lt({map:new Qt(M),transparent:!0,depthWrite:!1});for(let[B,D,k,G]of[[0,10,4,7.6],[0,10.6,11,3.8],[4.6,6.5,2.3,1.9],[-6,6.6,2.4,2],[0,7.76,1,.86],[-1.85,10.5,1,.9],[1.85,10.5,1,.9]])b(A,new Mt(k,G),B,.016,D,[-ui/2,0,0])}let T=[[6.61,1.23,0,0,0,.35],[6.79,1.34,.21,.091,0,.34],[7.03,1.42,.46,.225,0,.36],[7.21,1.49,.59,.333,.59,.7],[7.52,1.61,.78,.531,.91,1.01],[7.96,1.74,.964,.769,1.136,1.24],[8.32,1.81,1.05,.895,1.211,1.32],[8.65,1.83,1.116,.967,1.225,1.37],[8.91,1.84,1.166,.986,1.19,1.36],[9.08,1.84,1.185,.991,1.06,1.29],[9.22,1.84,1.196,.99,.711,1.119],[9.35,1.84,1.2,.985,0,.84],[9.6,1.84,1.2,.94,0,.605],[10.21,1.84,1.2,.88,0,.51],[11.14,1.84,1.2,.762,0,.622],[11.56,1.85,1.115,.686,0,.793],[11.94,1.86,.975,.602,0,1.12],[12.36,1.88,.743,.486,0,1.364],[12.75,1.93,.492,.345,0,1.43],[13.06,2,.25,.184,0,1.46],[13.26,2.08,0,0,0,1.47]],P=[[.78,1.83,8.69,12.21,.31],[1.13,1.9,8.73,12.2,.25],[1.48,1.967,8.975,12.19,.206],[1.94,1.992,9.214,12.179,.17],[2.51,2.005,9.49,12.16,.142],[3.02,2.02,9.7,12.096,.121],[3.47,2.055,9.866,12.058,.102],[3.87,2.119,10.02,11.978,.084],[4.2,2.215,10.18,11.86,.067],[4.49,2.33,10.34,11.72,.053],[4.71,2.465,10.53,11.57,.043],[4.875,2.61,10.75,11.41,.03],[4.958,2.73,10.94,11.29,.021],[4.992,2.817,11.18,11.18,0]],F=P.map(([C,A,B,D,k])=>[.94*C,A-.545,B+(D-B)*.235,D-.1*(D-B),k*.83]);for(let C of[-1,1]){[[g,16],[u,1],[a,9],[u,1],[o,12],[u,1],[o,15]].forEach(([B,D],k)=>{b(B,Hf(T,D,([G,q,W,Z,X,Y],ne)=>{let ie=[0,X,X+.035,Y,Y+.034,1.65,1.695,ui],de=ot.lerp(ie[k],ie[k+1],ne);return[C*W*Math.sin(de),q+Z*Math.cos(de),G]},C>0))});for(let[B,D]of[[9.72,.928],[10.23,.877],[10.74,.812]]){let W=function(Z,X,Y,ne,ie,de,Me,He=0){E(Z,C*(G+X*Math.cos(q)-Y*Math.sin(q)),2.296+Y*Math.cos(q)+X*Math.sin(q),B+ne,ie,de,Me,He,[0,0,C*q])},k=Math.asin(.456/D),G=1.2*Math.cos(k),q=Math.atan(1.2*Math.tan(k)/D);W(u,-.018,0,0,.105,.217,.475,.052),W(g,.006,0,0,.086,.185,.438,.042),W(m,.052,-.047,0,.009,.018,.194),W(f,.054,0,-.11,.012,.173,.015)}for(let B of[P,F]){let D=[0,.35,2.83,3.49,5.9,2*ui];[u,o,u,a,u].forEach((k,G)=>{b(k,Hf(B,G===1||G===3?16:3,([q,W,Z,X,Y],ne)=>{let ie=ot.lerp(D[G],D[G+1],ne);return[C*q,W+Y*Math.sin(ie),(Z+X-(X-Z)*Math.cos(ie))/2]},C<0))})}for(let[B,D,k,G,q,W,Z]of[[a,1.438,10.751,1.71,.437,2.406,.204],[u,1.44,9.57,1.62,.294,.235,.113],[l,1.44,9.496,1.559,.24,.126,.058],[c,1.44,9.44,1.41,.167,.09,.044],[x,1.44,9.389,1.263,.063,.052,.026],[u,1.44,11.94,1.493,.328,.229,.095],[l,1.44,12.047,1.406,.245,.144,.068],[x,1.44,12.119,1.14,.056,.036,.018]])E(B,2.03*C,D,k,G,q,W,Z);for(let B=0;B<5;B++)E(f,2.883*C,1.416,10.26+B*.174,.024,.199,.075,.011,[.25,0,0]);E(C>0?x:v,C*4.868,2.615,11.06,.04,.049,.215,.019)}for(let[C,A]of[[0,7.76],[-1.85,10.5],[1.85,10.5]]){w(h,C,.77,A,.066,.93),w(c,C,.84,A,.109,.42),w(u,C,.65,A,.115,.075),L(c,[C,.38,A],[C*.83,1.2,A+.55],.058);for(let B of[-1,1])w(d,C+B*.149,.255,A,.255,.15,"x"),w(h,C+B*.226,.255,A,.147,.024,"x"),w(c,C+B*.247,.255,A,.07,.03,"x"),E(u,C,.085,A+B*.29,.52,.15,.16,.03)}E(a,0,.098,7.29,.91,.18,.32,.046),E(m,0,.122,7.12,.54,.04,.02);for(let C of[-1,1])L(u,[C*.36,.11,7.32],[C*.31,.35,7.76],.057),w(c,C*.31,.28,7.76,.12,.113,"x");let U=4.6;E(c,U,.452,6.664,1.492,.216,.926,.067),E(f,U,.564,6.662,1.37,.071,.879,.026),E(l,U,.916,6.646,1.263,.762,.86,.12),E(o,U,.914,6.681,1.39,.718,.824,.125),E(a,U,.968,6.617,.817,.792,.898,.094),E(u,U,1.298,6.577,.813,.078,.86,.035),E(o,U,1.341,6.576,.817,.113,.871,.054),E(l,U,1.164,6.174,.793,.281,.177,.056),E(c,U,1.168,6.077,.279,.23,.041,.02),E(d,U,1.168,6.052,.24,.191,.021);for(let C=-2;C<=2;C++)E(f,U,1.168+C*.034,6.037,.236,.011,.018);E(u,U,.918,6.155,.626,.211,.072,.029),E(l,U,.918,6.111,.589,.178,.043,.02),S("TUG   /   02",U,1.342,6.137,.523,.083);for(let C of[-.068,0,.068])w(x,U+C,.921,6.083,.015,.029,"z");for(let[C,A,B,D]of[[f,1.403,.314,.052],[u,1.432,.289,.046],[c,1.477,.269,.081],[u,1.52,.23,.015],[l,1.53,.203,.016],[h,1.54,.167,.014],[u,1.557,.073,.036],[v,1.58,.05,.018]])w(C,U,A,6.51,B,D);for(let C=0;C<12;C++){let A=C*ui/6;w(f,U+.247*Math.cos(A),1.519,6.51+.247*Math.sin(A),.013,.012)}I(u,[[U-.35,1.313,6.972],[U-.34,1.507,6.972],[U-.25,1.546,6.972],[U+.25,1.546,6.972],[U+.34,1.507,6.972],[U+.35,1.313,6.972]],.025,24),E(c,U,1.394,6.915,.442,.149,.16,.052);for(let C of[-1,1]){let A=U+C*.552;for(let k of[6.352,6.928]){w(d,A,.189,k,.189,.157,"x");for(let G of[-1,1])w(l,A+G*.08,.189,k,.16,.019,"x"),w(u,A+G*.093,.189,k,.125,.012,"x"),w(c,A+G*.102,.189,k,.107,.012,"x");for(let G=0;G<16;G++){let q=G*ui/8;E(c,A,.189+.188*Math.cos(q),k+.188*Math.sin(q),.147,.007,.011,0,[q,0,0])}L(u,[A+C*.12,.192,k],[A+C*.12,.36,k+.06],.041),w(f,A+C*.13,.189,k,.061,.06,"x"),w(u,A+C*.165,.189,k,.039,.019,"x"),E(c,A,.451,k,.433,.222,.383,.051),w(u,A+C*.174,.576,k,.03,.031)}E(f,U+C*.695,.931,6.7,.04,.453,.611,.02),E(o,U+C*.713,.931,6.7,.034,.427,.582,.016),E(u,U+C*.731,.961,6.71,.026,.289,.422,.012),E(d,U+C*.746,.961,6.71,.009,.251,.384);for(let k=-4;k<=4;k++)E(f,U+C*.751,.961,6.71+.04*k,.014,.243,.014);for(let k of[6.36,6.931])w(f,A,1.266,k,.049,.072),w(u,A,1.309,k,.043,.025);I(u,[[A,1.29,6.36],[A,1.414,6.383],[A,1.451,6.462],[A,1.451,6.835],[A,1.414,6.915],[A,1.29,6.931]],.026,24),I(d,[[U+C*.144,1.407,6.866],[U+C*.254,1.46,6.821],[U+C*.429,1.407,6.666],[A,1.34,6.465],[A,1.257,6.457]],.036),w(u,A,1.289,6.457,.049,.045);let B=U+C*.268;E(f,B,1.166,6.075,.222,.21,.109,.051),E(u,B,1.166,6.04,.207,.196,.083,.04),E(m,B,1.166,6.001,.167,.153,.048,.023),E(p,B,1.166,5.978,.125,.108,.008);for(let k of[-1,1])E(f,B+k*.036,1.166,5.968,.007,.16,.012),E(f,B,1.166+k*.032,5.968,.17,.007,.012);let D=U+C*.533;for(let[k,G,q,W]of[[l,6.271,.176,.14],[u,6.2,.161,.062],[c,6.157,.138,.077],[f,6.116,.13,.024],[h,6.051,.101,.131],[u,5.998,.116,.044]])w(k,D,.956,G,q,W,"z");I(d,[[D+C*.084,1.1,6.267],[D+C*.091,1.118,6.123],[D+C*.049,1.076,5.956],[D,1.02,5.953]],.019),w(c,D-C*.067,.956,5.954,.098,.299,"x"),w(u,D+C*.09,.956,5.954,.078,.038,"x"),w(l,D+C*.115,.956,5.954,.056,.025,"x");for(let k of[-1,1]){R(h,[[.16,.009],[.16,.085],[.217,.141],[.336,.141],[.384,.115],[.384,.066],[.305,.087],[.249,.087]].map(([q,W])=>[-C*q,k*W]),.096,.009,[D,.956,5.891]);for(let[q,W]of[[.202,.078],[.349,.111]])w(f,D-C*q,.956+k*W,5.879,.017,.014,"z");for(let q=0;q<4;q++)E(l,D-C*(.263+.027*q),.956+k*.077,5.937,.021,.033,.093)}}E(c,-6,.121,6.6,1.58,.23,1.39,.04);for(let C of[-6.49,-6,-5.51]){for(let B of[6.32,6.88]){w(a,C,.971,B,.211,1.48),w(o,C,1.69,B,.212,.211,"y",.085),w(u,C,1.851,B,.062,.167),w(h,C,1.169,B,.215,.49);for(let D of[.53,1.56])w(u,C,D,B,.222,.083);w(c,C,1.93,B,.041,.32)}w(c,C,2.08,6.6,.045,.64,"z"),w(u,C,1.81,6.158,.128,.165,"z"),w(o,C,1.81,6.071,.089,.016,"z"),w(l,C,1.81,6.078,.109,.017,"z");for(let B=-3;B<=3;B++){let D=B*ui/5;E(f,C-.073*Math.sin(D),1.81+.073*Math.cos(D),6.061,.006,.017,.007,0,[0,0,D])}let A=.43+(C+6)*.88;E(a,C-.033*Math.sin(A),1.81+.033*Math.cos(A),6.055,.009,.071,.009,0,[0,0,A]),w(u,C,1.81,6.05,.014,.017,"z"),I(f,[[C,1.81,6.18],[C,2.011,6.19],[C,2.08,6.32]],.034,9),E(l,C,1.061,6.108,.12,.241,.04,.018),E(x,C,1.061,6.084,.078,.171,.015)}w(u,-6,2.08,6.6,.054,1.39,"x");for(let C of[-6.747,-5.253]){for(let A of[5.96,7.24])E(c,C,1.182,A,.082,2.122,.087);E(c,C,2.232,6.6,.09,.087,1.36),E(u,C,1.29,6.6,.09,.083,1.34);for(let A of[.44,1.34,2.23])w(u,C,A,5.921,.04,.032,"z")}for(let C of[.44,1.34,2.23])E(c,-6,C,5.96,1.52,.091,.086);E(m,-6,2.224,5.913,1.19,.025,.009),S("FUEL   /   06",-6,1.344,5.911,1.23,.2),y(),E(l,0,3.15,14.08,16,6.3,.18),E(l,0,6.39,9,16,.18,10);for(let C of[-1,1]){E(l,C*8.09,3.15,9,.18,6.3,10),E(c,C*7.894,.226,9,.204,.452,10),E(u,C*7.788,.429,9,.037,.043,10),E(a,C*7.949,2.16,9,.079,3.235,10);for(let B=0;B<5;B++){let D=5+B*2;E(f,C*7.787,.241,D,.053,.159,.769),E(m,C*7.759,.241,D,.018,.087,.641);for(let Z of[.684,.952])w(u,C*7.808,Z,D,.015,2,"z");for(let Z of[-1,1])w(u,C*7.808,.703,D+Z*.496,.017,.509),E(l,C*7.868,2.196,D+Z*.608,.072,3.071,.117);E(c,C*7.849,1.857,D,.097,.978,.186,.042),E(f,C*7.789,1.857,D,.048,.9,.134),E(m,C*7.762,1.857,D,.022,.762,.055),E(c,C*7.591,3.184,D,.794,.141,1.461,.053),E(u,C*7.192,3.215,D,.028,.033,1.333),E(m,C*7.19,3.151,D,.027,.052,.321);for(let Z of[3.4,3.551])w(f,C*7.226,Z,D,.016,1.335,"z");for(let Z of[-.66,0,.66])w(u,C*7.226,3.4,D+Z,.017,.316);E(c,C*4,6.222,D,7.91,.147,1.932);for(let Z of[1.31,3.13,5.23])E(l,C*Z,6.038,D,.236,.239,2);let k=[[7.762,0],[7.762,2.21],[7.453,3.27],[7.231,4.082],[6.713,4.429],[2.106,5.873],[0,5.873]],G=[[8,0],[8,2.27],[7.765,3.4],[7.531,4.243],[6.87,4.711],[2.144,6.182],[0,6.182]],q=k.concat(G.reverse()).map(([Z,X])=>[C*Z,X]),W=D+.785;R(c,q,.144,.01,[0,0,W]);for(let Z=1;Z<k.length;Z++){let[X,Y]=k[Z-1],[ne,ie]=k[Z];L(u,[C*X,Y,W],[C*ne,ie,W],.029),Z===5&&L(m,[C*X,Y,W-.027],[C*ne,ie,W-.027],.009)}}E(a,C*3.03,2.801,13.967,6.018,5.591,.098);for(let B=0;B<15;B++)E(l,C*(.274+B*.388),2.638,13.901,.369,5.261,.06);E(u,C*.103,2.656,13.843,.047,5.291,.059),E(c,C*6.095,2.768,13.882,.244,5.478,.179),E(m,C*6.041,2.138,13.784,.031,4.21,.031);let A=[[.385,.01],[.385,3.846],[1.058,4.514],[4.803,4.514],[5.604,3.698],[5.604,.01]];for(let B=1;B<A.length;B++){let[D,k]=A[B-1],[G,q]=A[B];L(f,[C*D,k,13.836],[C*G,q,13.836],.047),L(u,[C*D,k,13.792],[C*G,q,13.792],.014)}E(u,C*3.5,.336,13.835,6.943,.053,.071);for(let B of[1.241,3.071,4.958,6.992])E(f,C*B,.177,13.846,.671,.134,.126),E(m,C*B,.177,13.781,.563,.073,.032)}for(let C of[-1.13,0,1.13]){let A=Array.from({length:16},(B,D)=>{let k=D%2?.397:.521;return[C+k*Math.cos(D*ui/8),5.377+k*Math.sin(D*ui/8),13.753]});for(let B=0;B<16;B++)L(u,A[B],A[(B+1)%16],.032)}return E(a,0,5.363,13.888,3.527,1.077,.18),E(f,0,4.547,13.838,3.291,.563,.149,.045),S("BAY  03    /    SURVEY",0,4.547,13.759,3.186,.494),y(),{update(C){v.emissiveIntensity=.45+2.9*Math.pow(.5+.5*Math.sin(C*4),6)}}}var Iy={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Mission complete"},Py=["EARLY","MIDDLE","LATE"],jh="#89f8f2",Vf="#ffc26d";function Ly(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");if(!e)throw new Error("Enamel inlay requires Canvas 2D.");let t=e.createImageData(512,512),n=4889;for(let r=0;r<t.data.length;r+=4){n=Math.imul(1664525,n)+1013904223>>>0;let o=(n>>>28)-8;t.data[r]=12+o,t.data[r+1]=43+o,t.data[r+2]=89+2*o,t.data[r+3]=255}e.putImageData(t,0,0),e.lineJoin="round",e.shadowColor="#000b18",e.shadowBlur=4,e.shadowOffsetY=3;for(let r=0;r<=2;r++)for(let o=0;o<=2;o++){e.save(),e.translate(256*o,256*r),e.strokeStyle="#bc813f",e.lineWidth=3.7;for(let a=0;a<2;a++)e.scale(-1,1),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(13,60,48,59,57,71),e.lineTo(71,71),e.lineTo(71,85),e.bezierCurveTo(82,118,116,118,128,128),e.bezierCurveTo(116,138,82,138,71,171),e.lineTo(71,185),e.lineTo(57,185),e.bezierCurveTo(48,197,13,196,0,256),e.stroke();e.fillStyle="#efbc74";for(let a=0;a<4;a++)e.beginPath(),e.ellipse(10,0,10,4,0,0,2*Math.PI),e.fill(),e.rotate(Math.PI/2);e.restore()}let s=new Qt(i);return s.wrapS=s.wrapT=St,s.colorSpace=xt,s.anisotropy=4,s}function Dy(i){let e=document.createElement("canvas");e.width=1200,e.height=i?180:360;let t=e.getContext("2d");if(!t)throw new Error("Terminal displays require Canvas 2D.");let n=new Qt(e);n.colorSpace=xt,n.anisotropy=4;let s=new lt({map:n,toneMapped:!1}),r=new Te(new Mt(1.16,i?.174:.348),s),o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,"#0e2b40"),o.addColorStop(.35,"#071c31"),o.addColorStop(1,"#031223");function a(c,h,u,f,d,g){t.fillStyle=d,t.font="bold "+f+"px Menlo, Consolas, monospace",t.fillText(c,h,u,g)}function l(c,h,u,f){let d=h?Vf:jh,g=h?"ACTIVE":"STANDBY",x=h?Iy[u.scene]:"Awaiting link";if(t.fillStyle=o,t.fillRect(0,0,1200,e.height),t.fillStyle=d,t.fillRect(0,0,13,e.height),i){a(c,40,77,66,"#edfaff",285),a(g,40,146,58,d,285),t.fillStyle="#507081",t.fillRect(350,24,3,132),a(x,390,121,90,d,783),n.needsUpdate=!0;return}if(a(c,48,105,90,"#edffff",760),a(g,866,88,62,d,300),t.fillStyle="#417081",t.fillRect(48,138,1100,3),f)f.forEach((m,p)=>{let v=48+567*p;a((p?"R":"L")+" / "+Py[u.row]+"  #"+m.seq,v,216,49,jh,520);let b=c==="02 GATE"?"Slot "+m.slot:"Rx "+m.receipt;a(b,v,313,79,"#e9f6f6",516)});else{a(x,48,245,85,d,1030);for(let m=0;m<36;m++)t.fillStyle=m%6?"#396471":d,t.fillRect(50+31*m,305,16,9)}n.needsUpdate=!0}return{mesh:r,paint:l}}function Gf(i){let e=(M,_=.45,T=.38)=>new Ge({color:M,metalness:_,roughness:T}),t=e(15850172,.18,.25),n=e(1059409,.34,.27),s=e(2503750,.55,.32),r=e(15115602,.64,.24),o=e(9982758,.58,.33),a=e(331288,.28,.26),l=new Ge({map:Ly(),metalness:.29,roughness:.28}),c=(M,_)=>new lt({color:new Ue(M).multiplyScalar(_),toneMapped:!1}),h=c(jh,1.15),u=c(Vf,1.95),f=c(16755526,1.4),d=new Map;function g(M,_,T,P,F,U){if(T===l){let{position:A,uv:B}=_.attributes;for(let D=0;D<A.count;D++)B.setXY(D,A.getX(D)/.42,A.getY(D)/.42)}let C=_.index?_.toNonIndexed():_;C!==_&&_.dispose(),C.translate(P,F,U).applyMatrix4(M),d.has(T)||d.set(T,[]),d.get(T).push(C)}function x(M,_,T,P,F,U,C,A,B=0){g(M,B?new zn(U,C,A,B>.025?2:1,B):new $e(U,C,A),_,T,P,F)}function m(M,_,T,P,F,U,C){let A=new dt(U,U,C,U>.08?48:20);g(M,A.rotateX(Math.PI/2),_,T,P,F)}function p(M,_,T,P,F,U,C){g(M,new Lt(U,C,6,U>.08?48:24),_,T,P,F)}function v(M,_,T,P,F){return _.position.set(T,P,F),_.applyMatrix4(M),i.add(_),_}function b(M){x(M,a,0,.029,0,1.66,.058,.546,.025),x(M,o,0,.069,0,1.61,.043,.518,.018),x(M,f,0,.091,0,1.55,.009,.493),x(M,s,0,.13,0,1.57,.07,.5,.029),x(M,n,0,.44,-.042,1.344,.607,.372,.069),x(M,a,0,.421,.144,.997,.398,.034,.014);for(let _=0;_<8;_++)x(M,s,0,.252+_*.047,.165,.964,.018,.023,.005);for(let _ of[-1,1]){let T=_*.624;x(M,s,T,.432,-.01,.235,.566,.444,.079),x(M,o,T,.42,.2,.134,.476,.034,.017),x(M,a,T,.42,.215,.091,.45,.023,.01),x(M,r,T,.42,.224,.042,.424,.019,.008),x(M,f,T,.452,.234,.012,.234,.004);for(let P of[.198,.636])x(M,r,T,P,-.01,.245,.03,.465,.014)}x(M,a,0,.665,-.008,1.7,.055,.452,.024),x(M,o,0,.696,-.008,1.743,.029,.477,.014),x(M,s,0,.733,-.023,1.77,.065,.484,.031)}function y(M,_){let T=new Pt,P=_?-.4:-.298;T.moveTo(-.77,P),T.lineTo(.77,P),T.quadraticCurveTo(.873,P,.873,P+.109),_?(T.lineTo(.873,-.178),T.bezierCurveTo(.873,-.015,.728,-.033,.637,.14),T.bezierCurveTo(.532,.34,.464,.397,.256,.397),T.lineTo(-.256,.397),T.bezierCurveTo(-.464,.397,-.532,.34,-.637,.14),T.bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178)):(T.lineTo(.873,.142),T.quadraticCurveTo(.873,.298,.716,.298),T.lineTo(-.716,.298),T.quadraticCurveTo(-.873,.298,-.873,.142)),T.lineTo(-.873,P+.109),T.quadraticCurveTo(-.873,P,-.77,P),T.closePath();let F=new Kt(T,{depth:.037,bevelEnabled:!1,curveSegments:9}),{position:U}=F.attributes,C=M.elements[6],A=M.elements[5];for(let D=0;D<U.count;D++){let k=U.getY(D),G=U.getZ(D)-.037;if(G<-.02){let q=-(_?.265:.323)-k*C;U.setY(D,k+C*q),U.setZ(D,A*q)}else U.setZ(D,G)}F.computeVertexNormals(),g(M,F,s,0,0,0);function B(D,k,G,q,W){let Z=new Kt(T,{curveSegments:8,depth:.006,bevelSize:W,bevelThickness:W,bevelSegments:2});g(M,Z.scale(k,G,1),D,0,0,q)}B(o,1,1,-.005,.018),B(r,.976,.956,.008,.01),B(a,.946,.905,.019,.005),B(l,.926,.879,.024,.003)}function E(M){m(M,a,0,.024,.041,.144,.022),p(M,o,0,.024,.051,.133,.009),m(M,o,0,.024,.054,.131,.025),p(M,r,0,.024,.065,.126,.006),m(M,a,0,.024,.064,.108,.015),m(M,o,0,.024,.074,.101,.013),p(M,r,0,.024,.081,.094,.002);let T=[];for(let U=0;U<16;U++){let C=U*Math.PI/8,A=U%2?.029:.089;T.push([A*Math.sin(C),A*Math.cos(C),.082])}let P=[];for(let U=0;U<T.length;U++)P.push(0,0,.111,...T[(U+1)%T.length],...T[U]);let F=new Je;return F.setAttribute("position",new Ee(P,3)),F.setAttribute("uv",new Ee(new Float32Array(P.length/3*2),2)),F.computeVertexNormals(),g(M,F,r,0,.024,0),v(M,new Te(new Lt(.114,.007,8,56),u),0,.024,.068)}function w(M){function _(T,P,F,U){let C=new dt(F,F,U,36).rotateZ(Math.PI/2);g(M,C,T,P,.221,.135)}_(t,0,.053,.54);for(let T of[-1,1]){let P=.31*T;x(M,a,P,.215,.041,.12,.166,.028,.013),x(M,o,P,.211,.088,.101,.14,.118,.033),_(o,P,.076,.102),_(r,T*.278,.082,.022),_(r,T*.331,.077,.041),_(s,T*.263,.065,.009),_(a,T*.355,.063,.017),_(r,T*.367,.058,.01),m(M,o,P,.221,.207,.015,.015),m(M,a,P,.221,.214,.007,.008);for(let[F,U]of[[.734,-.161],[.688,-.29],[.542,.087]])m(M,a,F*T,U,.035,.024,.009),m(M,r,F*T,U,.042,.019,.009),x(M,o,F*T,U,.047,.025,.004,.002)}}function I(M){function _(T,P,F,U,C,A=-.1){g(M,new dt(F,U,C,36),T,.69,P,A)}_(s,1.094,.074,.114,.41,-.139),_(o,1.286,.141,.072,.084),_(a,1.328,.155,.155,.019),_(f,1.339,.152,.152,.009),_(r,1.352,.164,.16,.018),_(s,1.37,.159,.164,.02)}function L(M,_,T,P){let F=M==="main",U=new je().makeTranslation(T,0,P),C=new je().makeRotationX(-.54).setPosition(T,1.016,P+(F?0:.058));b(U),y(C,F);let A=F?-.241:0,B=F?.174:.348;x(C,o,0,A,.034,1.245,B+.079,.023,.011),x(C,r,0,A,.043,1.222,B+.06,.018,.008),x(C,a,0,A,.05,1.207,B+.048,.021,.01);let D=Dy(F);v(C,D.mesh,0,A,.061);let k;if(F)k=E(C),w(C),I(U);else{k=v(C,new Te(new $e(.36,.013,.006),h),0,.186,.062);for(let q of[-1,1]){let W=q*.715;for(let Z of[-1,1])m(C,r,W,Z*.207,.038,.012,.009);for(let Z of[-1,1])x(C,a,W+Z*.04,.088,.043,.07,.146,.024,.01),M==="gate"?(m(C,o,W+Z*.04,.07,.065,.027,.026),x(C,r,W+Z*.04,.097,.083,.023,.069,.022,.006)):x(C,t,W+Z*.04,.09,.063,.052,.102,.024,.008);for(let Z=0;Z<3;Z++)x(C,Z?s:r,W,-.044-Z*.054,.047,.133,.04,.028,.007)}}let G=[];if(!F)for(let q of[-1,1]){let W=q*.406;x(U,s,W,1.305,-.169,.62,.359,.172,.038),x(U,n,W,1.373,-.136,.748,.339,.247,.075),x(U,o,W,1.373,-.037,.719,.325,.102,.049),x(U,r,W,1.373,-.008,.704,.308,.059,.029),x(U,a,W,1.373,.013,.679,.284,.031,.015);for(let Z of[-.291,.291])for(let X of[-.1,.1])m(U,o,W+Z,1.373+X,.03,.011,.008);if(M==="gate"){x(U,o,W,1.373,.034,.493,.024,.014),x(U,h,W,1.373,.042,.399,.004,.004);for(let Z of[-.199,0,.199]){let X=W+Z;m(U,s,X,1.373,.04,.066,.024),p(U,o,X,1.373,.051,.057,.006),m(U,a,X,1.373,.052,.042,.009),p(U,s,X,1.373,.057,.033,.003)}G.push(v(U,new Te(new dt(.062,.073,.043,32).rotateX(Math.PI/2),r),W,1.373,.077))}else x(U,s,W,1.377,.048,.516,.142,.056,.024),x(U,a,W,1.392,.071,.457,.074,.03,.01),x(U,r,W,1.307,.064,.533,.021,.092,.007),x(U,o,W,1.441,.078,.404,.012,.016,.005),x(U,h,W,1.441,.087,.256,.005,.003),G.push(v(U,new Te(new zn(.348,.043,.105,2,.009),t),W,1.392,.103))}return(q,W,Z)=>{let X=M===Z,ne=["trace","proof","contain","outcome","solved"].includes(q.scene)&&M!=="main"?W:null;D.paint(_,X,q,ne),k.material=X?u:h,G.forEach((ie,de)=>{let Me=ne?.[de];if(M==="gate"){ie.visible=!!Me;let He=Me?.slot==="A"?-.199:Me?.slot==="B"?.199:0;ie.position.x=T+(de?.406:-.406)+He}else ie.visible=Me?.receipt==="A"||Me?.receipt==="B"})}}let R=[L("main","01 MAIN",0,-.28),L("gate","02 GATE",-4,-5.28),L("archive","03 ARCHIVE",4,-5.28)];for(let[M,_]of d){i.add(new Te(mt(_),M));for(let T of _)T.dispose()}d.clear();function S(M,_,T){for(let P of R)P(M,_,T)}return S({scene:"deck"},[],"main"),{update:S}}var kr=6.3,Qh=Math.PI*2;function Uy(){return new At({transparent:!0,depthWrite:!1,side:$t,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function Ny(){let i=document.createElement("canvas");i.width=768,i.height=320;let e=i.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new Qt(i);return t.colorSpace=xt,t.anisotropy=4,new lt({map:t,toneMapped:!1})}function Fy(){return new At({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function By(){let i=[],t=Qh/10;for(let n=0;n<10;n++){let s=new Mt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,l=r.getY(o)+.5,c=t*(n-1.025*a)+.78*(1-l)**2,h=.253+.146*l,u=.047+.037*l+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(c),h*Math.sin(c),u)}s.computeVertexNormals(),i.push(s)}return mt(i)}function Wf(i){let e=new st;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,i.add(e);function t(S,M,_,T=0,P=0,F=0){let U=new Te(M,_);return U.position.set(T,P,F),S.add(U),U}let n=new Ge({color:2178138,metalness:.63,roughness:.26}),s=new Ge({color:264984,metalness:.49,roughness:.28}),r=new Ge({color:14524764,metalness:.69,roughness:.24}),o=new Ge({color:4982534,emissive:16721674}),a=new lt({color:16758340,toneMapped:!1}),l=t(e,new Mt(16,kr),Uy(),0,0,-.05),c=new st;e.add(c),t(c,new $e(16,.18,.092),s),t(c,new $e(16,.018,.008),o,0,-.06,.05),t(c,new $e(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let S=-8;S<8;S++){h.push(new $e(.976,.094,.01).translate(S+.5,.022,.051));for(let M=0;M<3;M++)u.push(new $e(.044,.06,.004).rotateZ(Math.sign(S+.5)*.44).translate(S+.41+M*.09,.022,.058))}t(c,mt(h),n),t(c,mt(u),a);let f=c.clone();e.add(f);let d=new st;t(d,new zn(1.4,.63,.072,2,.036),r),t(d,new Mt(1.348,.571),Ny(),0,0,.037),d.position.set(-4.17,.86,0);let g=d.clone();g.position.x=-d.position.x,e.add(d,g);let x=new st;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([S,M])=>new ce(S,M));t(x,new oi(m,80),s).rotation.x=Math.PI/2,t(x,new Rs(.4,.495,80),n,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([S,M,_])=>new Lt(S,M,8,80).translate(0,0,_));t(x,mt(p),r),t(x,new Lt(.423,.007,6,80),o,0,0,.094),t(x,new dt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let v=new st;x.add(v);let b=[],y=[];for(let S=0;S<12;S++){let M=S*Qh/12;b.push(new Lt(.471,.008,6,9,.29).rotateZ(M+.117)),y.push(new Ao(.021).translate(.47,0,0).rotateZ(M))}t(x,mt(b),a,0,0,.087),t(x,mt(y),r,0,0,.088),t(v,By(),n);let E=new Ht(.24,64,20,0,Qh,0,Math.PI/2);E.rotateX(Math.PI/2).scale(1,1,.52);let w=t(x,E,Fy(),0,0,.077),I=0;function L(S,M,_){if(I=ot.clamp(I+(_?1.18:-1.48)*M,0,1),e.visible=I>0,!e.visible)return;let T=ot.smootherstep(I,0,1),P=kr*(1-T),F=Math.min(1,kr*T/.36);c.scale.y=f.scale.y=F,c.position.y=P+.09*F,f.position.y=kr-.09*F,l.position.y=kr-kr*T/2,l.scale.y=T;let U=ot.smoothstep(T,.82,1);d.visible=g.visible=U>0,d.scale.y=g.scale.y=U,x.position.y=3.38+.047*Math.sin(S*1.8),x.scale.setScalar(ot.smoothstep(T,.52,.77)),x.visible=T>.52,v.rotation.z=S*.17+(1-T)*3;let C=.15*(1+Math.cos(4*S))+(1-U)*Math.pow(Math.cos(10*I),4);w.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(S*1.36)),w.material.uniforms.flash.value=C,o.emissiveIntensity=1.05+C*1.65,l.material.uniforms.clock.value=S,l.material.uniforms.flash.value=C}function R(S){e.rotation.y=S?Math.PI:0}return{update:L,faceLab:R}}var di=Math.PI,cs=14732979,yn=927565,Jn=2571347,Gs=463647,tn=13797951;function Oy(){let e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(n+.5)/128,a=.5-.25*Math.cos(2*di*o),l=Math.abs(Math.abs(2*r-1)-a),c=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+n*31)*Math.cos(n*19-s*37),u=4*(s+n*128),f=c<.042?1:.65*(1-ot.smoothstep(l,.006,.025));e[u]=12+147*f+h,e[u+1]=37+68*f+h,e[u+2]=78-24*f+h,e[u+3]=255}let t=new Gt(e,128,128);return t.colorSpace=xt,t.magFilter=_t,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=St,t.needsUpdate=!0,t}function _n(i,e,t,n,s){let r=new st;return r.name=e,r.position.set(t,n,s),i.add(r),r}function Xf(i){let e=_n(i,"Vega",0,0,0),t=new Ge({vertexColors:!0,metalness:.41,roughness:.29}),n=new Ge({map:Oy(),metalness:.29,roughness:.26}),s=new Ge({color:15901518,metalness:.73,roughness:.23}),r=new Ge({color:200736,metalness:.48,roughness:.16}),o=new Ge({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new lt({vertexColors:!0}),l=new Ge({color:10176790,emissive:16749086}),c=new Ge({color:15246165,emissive:16747284}),h=new Map;function u(A,B,D,k,G,q,W=0,Z=0,X=0){if(B.index){let ie=B.toNonIndexed();B.dispose(),B=ie}let Y=D.isMaterial?D:t;if(Y.map||B.deleteAttribute("uv"),B.rotateX(W).rotateY(Z).rotateZ(X).translate(k,G,q),Y===t){let ie=new Ue(D),de=new Float32Array(B.attributes.position.count*3);for(let Me=0;Me<de.length;Me+=3)ie.toArray(de,Me);B.setAttribute("color",new it(de,3))}h.has(A)||h.set(A,new Map);let ne=h.get(A);ne.has(Y)||ne.set(Y,[]),ne.get(Y).push(B)}function f(A,B,D,k,G,q,W,Z,X,...Y){let ne=new zn(q,W,Z,X>.075?5:X>.04?3:X>.01?2:1,X);if(B===n){let ie=ne.attributes.uv;for(let de=0;de<ie.count;de++)ie.setXY(de,ie.getX(de)*3,ie.getY(de)*2)}u(A,ne,B,D,k,G,...Y)}function d(A,B,D,k,G,q,W,Z,X="y"){let Y=q<.012?8:q<.07?16:32;u(A,new dt(q,W,Z,Y),B,D,k,G,X==="z"?di/2:0,0,X==="x"?-di/2:0)}function g(A,B,D,k,G,q,W,Z="x"){u(A,new Lt(q,W,6,q>.06?36:24),B,D,k,G,0,Z==="x"?di/2:0)}function x(A,B,D,k,G,q,W){let Z=[],X=[],Y=[],de=di*q/2,Me=k-2*q,He=G-2*q,z=4*de+2*(Me+He),le=[0,de+Me,2*de+Me+He,3*de+2*Me+He,z];for(let[ae,[oe,ve]]of W.entries())for(let ue=0;ue<37;ue++){let fe=Math.floor(ue/9),ze=ue%9/8,ke=(fe+ze)*di/2,H=(fe===1||fe===2?-1:1)*(k/2-q),N=(fe%4<2?1:-1)*(G/2-q);if(Z.push(H+(q+ve)*Math.cos(ke),N+(q+ve)*Math.sin(ke),oe),X.push(14*(le[fe]+de*ze)/z,ae/(W.length-1)),ue&&ae){let K=ae*37+ue;Y.push(K-37-1,K-37,K,K-37-1,K,K-1)}}let re=new Je;re.setIndex(Y),re.setAttribute("position",new Ee(Z,3)),re.setAttribute("uv",new Ee(X,2)),re.computeVertexNormals(),u(A,re,B,0,D,0)}function m(A,B,D,k,G){let q=new Pt;for(let W=0;W<16;W++){let Z=W*di/8,X=W%2?k*.58:k;q[W?"lineTo":"moveTo"](Math.sin(Z)*X,Math.cos(Z)*X)}q.closePath(),u(A,new Cs(q),G,0,B,D)}let p=_n(e,"Pelvis",0,.59,0),v=_n(p,"Breathing chassis",0,.085,0);f(p,yn,0,.012,0,.325,.138,.214,.06),f(p,Jn,0,.023,0,.332,.032,.22,.015),f(p,tn,0,.024,.111,.072,.03,.009,.004),d(p,Gs,0,.095,0,.111,.121,.08),d(p,tn,0,.097,0,.118,.118,.014),f(v,cs,0,.167,0,.39,.274,.278,.094),f(v,n,0,.175,.094,.283,.235,.114,.055),x(v,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),f(v,Jn,0,.167,-.112,.253,.213,.103,.046);for(let A=0;A<4;A++)f(v,Gs,0,.118+A*.031,-.164,.146,.013,.01,.004);d(v,Gs,0,.198,.15,.061,.061,.012,"z"),g(v,s,0,.198,.156,.056,.0045,"z"),m(v,.198,.157,.051,s),m(v,.198,.158,.031,yn),m(v,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((A,B)=>{for(let[D,k,G,q]of A){let W=(G-D)*.022,Z=(q-k)*.028;u(v,new $e(Math.hypot(W,Z)+.003,.0045,.003),cs,(B-1.5)*.035+(D+G-1)*.011,.098+(k+q)*.014,.152,0,0,Math.atan2(Z,W))}}),d(v,Jn,0,.313,0,.093,.111,.071),d(v,tn,0,.307,0,.105,.105,.015);let y=_n(v,"Gimbal",0,.342,0);f(y,cs,0,.151,-.01,.521,.352,.398,.128),x(y,n,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let A of[-.077,.027])x(y,s,.151,.521,.352,.128,[[A-.005,-.001],[A-.003,.006],[A+.003,.006],[A+.005,-.001]]);x(y,yn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(y,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),f(y,r,0,.151,.157,.473,.262,.116,.057),f(y,yn,0,.15,-.195,.225,.095,.04,.019),f(y,o,0,.151,-.216,.114,.009,.006,.003);let E=_n(y,"Eyes",0,.166,.215),w=_n(y,"Transmitter",0,.075,.215),I=[];for(let A=0;A<=3;A++){let B=_n(w,"Voice lamps",0,.0012*A*A,0);for(let D of A?[-1,1]:[1])f(B,c,D*.012*A,0,0,.008,.007,.005,.0025);I.push(B)}let L=_n(y,"Aerial",.265,.171,-.068);d(L,Jn,0,.073,0,.006,.012,.151),d(L,tn,0,.09,0,.012,.013,.024),d(L,tn,0,.144,0,.015,.008,.019),u(L,new Ht(.015,14,10),c,0,.159,0);let R=[],S=.277;for(let A of[-1,1]){let B=_n(E,"Optic",A*.091,0,0),D=new yo(.025,.041,6,20,6),k=D.attributes.position,G=new it(new Float32Array(k.count*3),3);for(let ie=0;ie<k.count;ie++){let Me=Math.max(0,k.getZ(ie)/.025)**2*(1+6*k.getY(ie));G.setXYZ(ie,.012+.66*Me**3,.29+2.2*Me,.56+2.9*Me)}D.setAttribute("color",G),D.scale(1,1,.33),u(B,D,a,0,0,0),d(y,Jn,A*.25,.146,-.025,.105,.105,.052,"x"),d(y,yn,A*.28,.146,-.025,.096,.096,.014,"x"),g(y,s,A*.281,.146,-.025,.096,.0075),g(y,s,A*.288,.146,-.025,.071,.003),d(y,Gs,A*.29,.146,-.025,.065,.065,.012,"x"),g(y,s,A*.294,.146,-.025,.055,.005),d(y,s,A*.297,.146,-.025,.031,.031,.01,"x"),d(y,l,A*.302,.146,-.025,.021,.021,.004,"x");for(let ie=0;ie<8;ie++){let de=ie*di/4;d(y,s,A*.288,.146+.081*Math.sin(de),-.025+.081*Math.cos(de),.0045,.0045,.005,"x")}for(let ie=-1;ie<=1;ie++)f(y,Jn,A*.147+ie*.018,.124,-.207,.009,.04,.009,.004,0,0,A*.26);let q=_n(v,"Shoulder",A*.229,.222,0),W=_n(q,"Elbow",0,-.221,0);d(q,Jn,0,0,0,.068,.068,.133,"x"),f(q,yn,A*.02,.003,0,.124,.148,.167,.057),d(q,tn,A*.081,.006,0,.042,.042,.012,"x"),d(q,yn,A*.088,.006,0,.032,.032,.009,"x"),d(q,tn,A*.093,.006,0,.015,.015,.005,"x"),f(q,tn,A*.022,0,.083,.045,.009,.004,.002),d(q,yn,0,-.128,0,.054,.039,.148),d(q,tn,0,-.172,0,.05,.049,.014),d(W,Jn,0,0,0,.049,.049,.105,"x"),d(W,Gs,A*.053,0,0,.032,.032,.009,"x"),f(W,cs,0,-.11,0,.114,.151,.126,.042),f(W,yn,A*.056,-.11,0,.008,.083,.038,.004),f(W,tn,A*.061,-.11,0,.004,.059,.008,.002),d(W,yn,0,-.18,0,.055,.05,.034),d(W,tn,0,-.196,0,.05,.05,.009);let Z=_n(W,"Gripper",0,-.202,0);f(Z,Jn,0,-.038,0,.071,.075,.097,.026),f(Z,yn,A*.027,-.038,0,.036,.065,.093,.017);for(let ie=-1;ie<=1;ie++)f(Z,cs,-A*.008,-.084,ie*.031,.046,.058,.026,.012,0,0,-A*.28);f(Z,cs,-A*.035,-.047,.045,.031,.061,.032,.014,-.43);let X=_n(p,"Hip",A*.099,0,0),Y=_n(X,"Knee",0,-S,0),ne=_n(Y,"Ankle",0,-S,0);d(X,Jn,0,-.139,0,.059,.055,.272),f(X,cs,0,-.143,0,.141,.171,.154,.052),d(X,tn,0,-.215,0,.066,.066,.014),d(Y,Gs,0,0,0,.066,.066,.135,"x"),d(Y,tn,A*.069,0,0,.045,.045,.008,"x"),d(Y,Jn,A*.074,0,0,.035,.035,.01,"x"),f(Y,yn,0,-.022,.047,.119,.107,.07,.034),d(Y,Jn,0,-.166,0,.059,.049,.219),f(Y,cs,0,-.144,0,.143,.176,.148,.042),f(Y,yn,0,-.147,.072,.048,.118,.013,.006),f(Y,tn,0,-.147,.08,.007,.098,.004,.002),d(Y,tn,0,-.226,0,.066,.065,.016),f(ne,Gs,0,-.071,.036,.17,.038,.264,.018),f(ne,yn,0,-.039,.036,.17,.055,.26,.026),f(ne,yn,0,-.012,.029,.164,.093,.236,.045),f(ne,tn,0,-.044,.037,.172,.009,.209,.004),f(ne,tn,0,-.033,.163,.072,.011,.008,.004),R.push({s:A,eye:B,arm:q,elbow:W,hand:Z,thigh:X,knee:Y,foot:ne})}for(let[A,B]of h)for(let[D,k]of B){let G=mt(k);A.add(new Te(G,D));for(let q of k)q.dispose()}h.clear();let M=new Te(new Mt(1,1),new At({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));M.rotation.x=-di/2,M.position.y=.003,M.scale.set(1.07,.82,1),e.add(M);for(let A of R)A.contact=M.clone(),A.contact.position.x=A.s*.099,e.add(A.contact);let _=0,T=0,P=.5,F=0,U=0;function C(A,B,D,k){let G=ot.clamp(D,0,4.6),q=ot.clamp(B,0,.1),W=.87+.43*G,Z=Math.min(.5,.416*W/Math.max(G,.001));P=ot.damp(P,Z,19,q),_=(_+q*W*Math.min(1,G*6))%1,T=ot.damp(T,G*Z/W,19,q),F=ot.damp(F,k?1:0,10,q);let X=F*(.53+.29*Math.sin(24*A)+.18*Math.sin(33*A));U=ot.damp(U,X,6,q);let Y=T/.416,ne=2*di*(_+(.5-P)/2),ie=Math.cos(ne),de=Math.sin(ne),Me=Math.sin(2.38*A);p.position.y=.59+.004*Me+Y*(.005-.013*Math.cos(ne*2)-.092*(.5-P)),v.position.x=.014*de*Y,v.rotation.y=.103*ie*Y,v.rotation.x=.09*Y,y.rotation.y=-.75*v.rotation.y+(.058+.047*F)*Math.sin(1.85*A),y.rotation.x=-.225-v.rotation.x+.11*Y+.024*Me+F*(.049*Math.sin(A*8)+.031*Math.sin(A*4.3)),y.rotation.z=.025*Math.cos(A*1.7)+.078*F*Math.sin(A*3),L.rotation.x=-.54-.43*Y+.53*U+.047*Me+.09*de*Y,L.rotation.z=-.082+.048*F*Math.sin(A*8);let He=Math.min(Math.abs(A%4.91-3.71),Math.abs(A%10.1-2.33));E.scale.y=.086+.914*ot.smoothstep(He,.017,.108),E.position.x=.009*Math.tanh(3*Math.sin(A*1.61))*(1-.68*F),E.position.y=.166+.007*U+.003*Me,l.emissiveIntensity=.94+1.4*U,c.emissiveIntensity=1.2+2.3*X;for(let z=0;z<I.length;z++)I[z].scale.y=1+(4-z)*X*(.73+.26*Math.sin(A*23-z*1.3));for(let{s:z,eye:le,arm:re,elbow:ae,hand:oe,thigh:ve,knee:ue,foot:fe,contact:ze}of R){let ke=F*Math.sin(A*3.1+z*.75);le.position.y=.004*ke,le.rotation.z=-z*(.056+.13*U)+.072*ke,le.scale.y=1-.1*Y+.12*U+.096*ke;let H=(_+(z<0?.5:0))%1,N=Math.max(0,(H-P)/(1-P)),K=T*(.5-H/P+N*N*(3-2*N)/P),te=Math.sin(di*N)**2,pe=p.position.y-.09-.109*Y*te,se=Math.acos(Math.min(1,Math.hypot(pe,K)/(2*S)));ve.rotation.x=-Math.atan2(K,pe)-se,ue.rotation.x=2*se,fe.rotation.x=-ve.rotation.x-ue.rotation.x+.21*te*Y*(1-2*N);let Le=1-.65*te*Y;ze.scale.set(.34*Le,.49*Le,1),ze.position.z=K+.036;let me=F*(1-Y)*(z>0?1:.38);re.rotation.z=z*(.099+.039*Y+.062*me),re.rotation.x=.112+.49*z*ie*Y-.23*me+.017*Me,ae.rotation.x=-.29-.32*Y-me*(.77+.175*Math.cos(A*5)),oe.rotation.z=-z*(.092+.131*me),oe.rotation.y=z*me*(.52+.17*Math.sin(A*4)),oe.rotation.x=me*(.2*Math.sin(A*6)-.18*U)}}return C(0,0,0,!1),{root:e,animate:C}}var qf=2*Math.PI;function ky(i){i.fragmentShader=i.fragmentShader.replace("void main() {",`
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
  `)}function Hy(){let i=117,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/2147483648-1;function t(d){let g=1024/d,x=Float32Array.from({length:g*g},e);return(m,p)=>{let v=m/d,b=p/d,y=Math.floor(v),E=Math.floor(b),w=(y+1)%g,I=E*g,L=(E+1)%g*g,R=v-y,S=b-E,M=x[I+y]*(1-R)+x[I+w]*R,_=x[L+y]*(1-R)+x[L+w]*R;return M*(1-S)+_*S}}let n=t(64),s=t(16),r=t(4),o=Float32Array.from({length:16},e),a=new Uint8ClampedArray(1024*1024*4),l=new Uint8ClampedArray(a.length);for(let d=0;d<1024;d++){let g=e();for(let x=0;x<1024;x++){let m=4*(1024*d+x),p=Math.min(x%256,255-x%256),v=Math.min(d%256,255-d%256),b=o[(d>>8)*4+(x>>8)],y=n(x,d)+s(x,d)*.8,E=r(x,d)*4+e()*1.8+g,w=b*3+y*5+E,I=134+y*15+E*2,L=83+b*5+y*19+E*2,R=159,S=Math.min(p,v,p+v-4);S<=2&&(w=S<1?-27:S===1?-9:16,I=S<1?0:S===1?60:115,L=S<1?211:86,R=S<1?42:160),a[m]=23+w,a[m+1]=35+w,a[m+2]=51+w;let M=(p-12)**2+(v-12)**2;if(M<24){let _=M<11&&(v!==12||Math.abs(p-12)>2);a[m]=_?98:7,a[m+1]=_?73:13,a[m+2]=_?51:19,I=_?116:32,L=_?56:171}a[m+3]=l[m+3]=255,l[m]=I,l[m+1]=L,l[m+2]=R}}function c(d){let g=new Gt(new Uint8Array(d.buffer),1024,1024);return g.wrapS=g.wrapT=St,g.repeat.set(4,5.5),g.offset.x=.125,g.generateMipmaps=!0,g.magFilter=_t,g.minFilter=Dt,g.anisotropy=8,g.needsUpdate=!0,g}let h=c(a);h.colorSpace=xt;let u=c(l),f=new Ge({map:h,metalness:1,metalnessMap:u,roughness:1,roughnessMap:u,bumpMap:u,bumpScale:.42});return f.onBeforeCompile=ky,f}function zy(i,e,t,n=!1){let s=[],r=[],o=n?[-1,-.76,.76,1]:[-1,1];function a(u,f){for(let d=0;d<u.length;d++){let g=u[Math.max(0,d-1)],x=u[Math.min(d+1,u.length-1)],m=x.x-g.x,p=x.y-g.y,v=.5*f/Math.hypot(m,p),b=u[d];for(let y of o){let E=t*.001-(n&&Math.abs(y)===1?7e-4:0),w=s.length/3,I=w-o.length;s.push(b.x+y*v*p,E,b.y-y*v*m),d>0&&y!==-1&&r.push(I-1,w-1,w,I-1,w,I)}}}let l=(u,f,d,g,x)=>a([new ce(u,f),new ce(d,g)],x);function c(u,f,d,g){let x=new br(0,-1.6,u,f,d);a(x.getPoints(Math.ceil((d-f)*32)),g)}function h(){let u=new Je;u.setAttribute("position",new Ee(s,3)),u.setIndex(r),u.computeVertexNormals(),e.polygonOffset=!0,e.polygonOffsetUnits=-t;let f=new Te(u,e);f.receiveShadow=!0,i.add(f)}return{line:l,arc:c,ribbon:a,finish:h}}function Vy(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(!t)return;let n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,5,11,.91)"),n.addColorStop(.45,"rgba(0,5,11,.72)"),n.addColorStop(1,"rgba(0,5,11,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let s=[[0,-1.6,4.4,4.4],[0,0,3.3,1.65],[-4,-5.28,3.5,2],[4,-5.28,3.5,2]],r=new Bi(new Mt().rotateX(-Math.PI/2),new lt({map:new Qt(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-8}),s.length);s.forEach(([o,a,l,c],h)=>{r.setMatrixAt(h,new je().makeScale(l,1,c).setPosition(o,.007,a))}),i.add(r)}function Yf(i){let e=new st;e.name="Observatory deck",i.add(e);let t=new Te(new Mt(16,22).rotateX(-Math.PI/2),Hy());t.position.z=3,t.receiveShadow=!0,e.add(t);let n=(v,b,y=0)=>new Ge({color:v,metalness:.64,roughness:b,emissive:v,emissiveIntensity:y}),s=(v,b=1)=>new lt({color:new Ue(v).multiplyScalar(b)}),r={main:s(0),gate:s(0),archive:s(0)},o=[],a=(v,b,y)=>{let E=zy(e,v,b,y);return o.push(E),E},l=a(n(9130799,.3),1,!0),c=a(n(462360,.64),2),h=a(n(14389572,.24,.13),3,!0),u=a(n(2900308,.34),3,!0),f=a(n(3283730,.42),4),d=a(s(16751925,3.1),5),g=a(r.main,6),x=Math.PI/2+.34,m=Math.PI/2+qf-.34;l.arc(1.84,x,m,.102),c.arc(1.84,x,m,.074),h.arc(1.84,x,m,.046),h.arc(2.01,x,m,.017);for(let v=1;v<16;v++){let b=Math.PI/2+v*qf/16,y=v===1||v===15?.04:.065;d.arc(1.84,b-y,b+y,.022);for(let E of[-.042,0,.042]){let w=b+E,I=E?1.965:1.906;h.line(I*Math.cos(w),-1.6+I*Math.sin(w),1.998*Math.cos(w),-1.6+1.998*Math.sin(w),E?.01:.017)}}for(let v of[-1,1]){let b=v*.31;l.line(b,.12,b,4.95,.164),c.line(b,.12,b,4.95,.14),h.line(b,.12,b,4.95,.102),f.line(b,.12,b,4.95,.052);for(let I=0;I<8;I++){let L=.14+I*.6;d.line(b,L,b,L+.56,.027),h.line(b+v*.061,L+.565,b+v*.061,L+.595,.008)}g.line(v*.145,.76,0,.63,.042),g.line(v*.42,1.66,v*.8,1.66,.046),c.line(v*.42,1.66,v*.8,1.66,.096);let y=a(v<0?r.gate:r.archive,6),E=new ri;E.moveTo(v*.91,1.66),E.bezierCurveTo(v*2.18,1.66,v*2.64,1.32,v*2.64,.5),E.lineTo(v*2.64,-2.16),E.bezierCurveTo(v*2.64,-3.52,v*4,-3.4,v*4,-4.6);let w=E.getPoints(24);l.ribbon(w,.112),c.ribbon(w,.084),y.ribbon(w,.043);for(let I of[.33,-1.9])for(let L of[-1,1])y.line(v*2.64+L*.12,I,v*2.64,I-.115,.041);h.line(v*3.45,-4.63,v*4.55,-4.63,.034);for(let I of[-6,-3,0,3,9,12]){let L=v*6.95;l.line(L,I-.96,L,I+.96,.45),c.line(L,I-.93,L,I+.93,.39);for(let R=-11;R<=11;R++){let S=I+R*.08;u.line(L-.193,S,L+.193,S,.04)}}for(let I of[-5.2,-2.6,0,2.6,5.2,7.8,10.4,13]){let L=v*(I<4?5.74:3.07);l.line(L,I-.81,L,I+.81,.21),c.line(L,I-.78,L,I+.78,.17),h.line(L,I-.68,L,I+.68,.09),f.line(L,I-.66,L,I+.66,.06),d.line(L,I-.64,L,I+.64,.031),h.line(L,I+.69,L,I+.75,.105)}h.line(v*2.77,4.32,v*2.77,13.95,.045);for(let I=0;I<18;I++){let L=4.5+I*.5;h.line(v*2.745,L,v*(I%4?2.65:2.4),L,.034)}for(let I of[4,8.35,12.6]){c.line(v*3.42,I,v*4.38,I,.24);for(let L=0;L<6;L++){let R=v*(3.49+L*.15);h.line(R,I-.095,R+v*.085,I+.095,.072)}d.line(v*3.45,I-.17,v*4.36,I-.17,.035)}}for(let v of o)v.finish();Vy(e);function p(v){for(let b of["main","gate","archive"])r[b].color.setHex(b===v?8908781:3359568),b===v&&r[b].color.multiplyScalar(2)}return p(null),{setTarget:p}}var fn=Math.PI,ul=3424336,fi=1058889,nn=396825,Zf=15784635,bt=15904087,Mn=9982242,qo=12173001;function dl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");if(!s)return null;t(s);let r=new Qt(n);return r.colorSpace=xt,r.anisotropy=4,r}function Gy(i){let e=i.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),i.fillStyle=e,i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle="#ae7741",i.lineWidth=1.9;for(let t=0;t<4;t++)i.beginPath(),i.moveTo(0,-128),i.bezierCurveTo(8,-88,40,-74,65,-71),i.lineTo(71,-65),i.bezierCurveTo(74,-40,88,-8,128,0),i.stroke(),i.beginPath(),i.ellipse(0,-118,3.5,9,0,0,2*fn),i.stroke(),i.rotate(fn/2)}function Wy(i){i.translate(512,512);let e=i.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),i.fillStyle=e,i.fillRect(-512,-512,1024,1024),i.strokeStyle="#477299",i.lineWidth=1.2;for(let t=1;t<=8;t++)i.beginPath(),i.arc(0,0,t*55,0,2*fn),i.stroke();for(let t=0;t<24;t++)i.beginPath(),i.moveTo(0,-76),i.lineTo(0,-441),i.stroke(),i.rotate(fn/12);for(let t=0;t<315;t++){let n=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;i.fillStyle=t%4?"#abd6ed":"#ffd997",i.beginPath(),i.arc(s*Math.cos(n),s*Math.sin(n),r,0,2*fn),i.fill()}}function Jf(i){let e=new Ge({vertexColors:!0,metalness:.38,roughness:.32}),t=new Ge({vertexColors:!0,metalness:.65,roughness:.23}),n=dl(256,256,Gy);n&&(n.wrapS=n.wrapT=St,n.repeat.set(7,5));let s=new Ge({map:n,color:n?16777215:fi,metalness:.32,roughness:.25}),r=new Ge({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new Ge({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new Ge({color:4759499,emissive:3525119,emissiveIntensity:1.5}),l=new Ge({color:16759393,emissive:16745998,emissiveIntensity:2.6}),c=[],h=new Map,u;function f(_,T,P,F,U,C=0,A=0){let B=_.index?_.toNonIndexed():_;B!==_&&_.dispose(),B.rotateX(C).rotateZ(A).translate(P,F,U);let D=T===bt||T===Mn||T===qo,k=T.isMaterial?T:D?t:e;if(k.vertexColors){let G=new Ue(T),q=new Float32Array(B.attributes.position.count*3);for(let W=0;W<q.length;W+=3)G.toArray(q,W);B.setAttribute("color",new it(q,3))}h.has(k)||h.set(k,[]),h.get(k).push(B)}function d(_,T,P,F,U,C,A,B=0,D=0){f(B?new zn(U,C,A,1,B):new $e(U,C,A),_,T,P,F,0,D)}function g(_,T,P,F,U,C){f(new dt(U,U,C,U>.2?64:U<.04?12:32),_,T,P,F,fn/2)}function x(_,T,P,F,U,C){f(new Lt(U,C,6,U>.25?80:32),_,T,P,F)}function m(_,T,P,F){let U=[];for(let B=0;B<=16;B++){let D=B*fn/8,k=F*(B%2?.25:B%4?.73:1);U.push([k*Math.cos(D),k*Math.sin(D),0])}let C=[];for(let B=0;B<16;B++)C.push(0,0,F*.25,...U[B],...U[B+1]);let A=new Je;A.setAttribute("position",new Ee(C,3)),A.setAttribute("uv",new it(new Float32Array(C.length/3*2),2)),A.computeVertexNormals(),f(A,bt,_,T,P)}function p(_,T,P,F,U,C,A,B=!1){let D=Math.round(1024*U/F),k=dl(1024,D,G=>{G.fillStyle=B?"#ffe8b9":"#061221",G.fillRect(0,0,1024,D),G.strokeStyle=B?"#7f4217":"#bf873e",G.lineWidth=3,G.strokeRect(8,8,1008,D-16),G.fillStyle=B?"#152432":"#f5ead4",G.font="bold "+Math.round(D*.42)+"px sans-serif",G.fillText(C,38,D*.49,948),G.fillStyle=B?"#8b3011":"#92f3ed",G.font="bold "+Math.round(D*.23)+"px monospace",G.fillText(A,40,D*.83,944)});k&&f(new Mt(F,U),new lt({map:k,toneMapped:!1}),_,T,P)}function v(_,T,P){u=new st,u.name=T,u.rotation.y=-_*fn/2,u.position.set(_*7.96,0,-1),i.add(u),d(nn,0,1.48,.17,2.82,2.96,.34,.13),d(fi,0,1.76,.32,2.68,2.26,.21,.1),d(nn,0,1.69,.411,2.48,1.98,.08,.04),f(new Mt(2.42,1.92),s,0,1.73,.453),d(nn,0,.12,.53,2.68,.24,1.04,.065),d(Mn,0,.191,.545,2.71,.074,1.048,.025),d(fi,0,.43,.56,2.73,.466,1.04,.07),d(ul,0,.71,.58,2.85,.13,1.116,.04),d(bt,0,.719,1.141,2.77,.038,.018),d(l,0,.657,1.119,2.58,.011,.012),d(bt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,T,P),d(fi,0,2.805,.51,2.83,.23,.94,.075),d(Mn,0,2.82,.976,2.69,.12,.029,.012),d(nn,0,2.82,.989,2.62,.08,.019),d(bt,0,2.728,.965,2.68,.021,.028);for(let F=-2;F<=2;F++)d(l,F*.522,2.82,1,.403,.023,.013);for(let F of[-1,1]){let U=1.305*F;d(ul,U,1.73,.505,.196,1.936,.48,.052),d(bt,U,1.73,.735,.148,1.914,.053,.026),d(fi,U,1.73,.756,.117,1.893,.033,.016),d(Mn,U,1.73,.776,.047,1.39,.018),d(l,U,1.73,.787,.013,1.272,.01),d(bt,1.203*F,1.73,.49,.032,1.932,.07),d(nn,F*1.154,.43,1.075,.235,.285,.023);for(let C=-2;C<=2;C++)d(ul,F*1.154,.43+C*.05,1.097,.211,.02,.03);for(let C of[.919,2.541])g(nn,U,C,.778,.097,.042),x(bt,U,C,.8,.089,.01),m(U,C,.801,.074)}}function b(){for(let[_,T]of h){u.add(new Te(mt(T),_));for(let P of T)P.dispose()}h.clear()}v(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),d(Mn,0,1.987,.493,2.308,1.17,.08,.039),d(fi,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let y=1.935,E=1.496;for(let _ of[-1,1]){let T=_*.637,P=_<0?.328:.245;g(nn,T,y,.589,.431,.068),x(Mn,T,y,.624,.418,.012),g(6500384,T,y,.674,P,.104);for(let Z=P-.014;Z>.126;Z-=.027)x(3742742,T,y,.726,Z,.003);x(bt,T,y,.756,.389,.022),x(qo,T,y,.762,.353,.009);for(let Z=0;Z<6;Z++){let X=Z*fn/3+_*.28,Y=-Math.sin(X),ne=Math.cos(X);d(bt,T+.24*Y,y+.24*ne,.75,.066,.296,.03,.012,X),d(fi,T+.24*Y,y+.24*ne,.765,.038,.214,.009,0,X),g(Zf,T+.389*Y,y+.389*ne,.778,.012,.009)}g(Mn,T,y,.754,.119,.063),g(fi,T,y,.795,.098,.026),x(bt,T,y,.807,.086,.009),m(T,y,.81,.071);let F=.365,U=.054,C=F-Math.abs(T),A=E-y,B=Math.atan2(A,C)+Math.acos((P-U)/Math.hypot(C,A)),D=T+_*P*Math.cos(B),k=y+P*Math.sin(B),G=_*(F+U*Math.cos(B)),q=E+U*Math.sin(B);d(9848106,(D+G)/2,(k+q)/2,.674,Math.hypot(D-G,k-q),.009,.088,0,Math.atan2(q-k,G-D)),g(qo,_*F,E,.647,U,.18);let W=fn/2+B;f(new dt(U+.004,U+.004,.088,12,1,!0,_<0?-W:0,W),9848106,_*F,E,.674,fn/2),g(bt,_*F,E,.743,.061,.018),g(nn,_*F,E,.755,.024,.009);for(let Z=0;Z<4;Z++)d(Z===3?l:a,_*(.91+Z*.052),1.513,.563,.033,.062,.018)}d(9848106,0,E-.058,.674,.73,.009,.088),d(nn,0,1.512,.67,.39,.139,.227,.02),d(bt,0,1.512,.788,.29,.063,.021),d(nn,0,1.512,.799,.237,.029,.01),g(nn,0,y,.657,.195,.203),g(Mn,0,y,.768,.184,.083),x(bt,0,y,.801,.172,.019),g(o,0,y,.865,.143,.142);for(let _ of[.829,.877,.925])x(bt,0,y,_,.144,.008);f(new Ht(.138,32,18).scale(1,1,.61),o,0,y,.932),x(l,0,y,.999,.084,.01),g(l,0,y,1.012,.042,.014),d(nn,-.21,.807,.785,1.68,.064,.613,.025),d(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let _ of[-1,1]){let T=-.21+_*.622;d(Mn,T,1.114,.784,.107,.568,.564,.02),d(Zf,T,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(nn,T,P,1.079,.026,.015),g(bt,T,P,1.089,.018,.012),d(nn,T,P,1.096,.023,.005,.004,0,_*.68);d(Mn,-.21,1.114+_*.202,1.053,1.073,.024,.026,.01)}d(nn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),d(Mn,.899,.802,.712,.438,.054,.462,.02),d(fi,.899,1.101,.712,.405,.572,.436,.035),g(nn,.899,1.197,.948,.137,.04),x(bt,.899,1.197,.976,.115,.014);for(let _=-2;_<=2;_++)d(_===2?l:a,.899+_*.053,.925,.939,.032,.068,.02);for(let _ of[-.039,.039])for(let T of[-.039,.039])g(qo,.899+_,1.197+T,.98,.015,.028);b(),v(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let w=1.727;g(nn,0,w,.467,.931,.032);let I=dl(1024,1024,Wy),L=new Ge({map:I,metalness:.18,roughness:.38,color:I?13886719:fi});f(new ws(.912,96),L,0,w,.485),x(Mn,0,w,.488,.911,.028),x(bt,0,w,.509,.919,.01),x(bt,0,w,.493,.821,.009),x(a,0,w,.488,.807,.003);for(let _=0;_<60;_++){let T=_*fn/30,P=-.857*Math.sin(T),F=w+.857*Math.cos(T);_%15===0?m(P,F,.488,.032):d(_%5?qo:bt,P,F,.493,.009,_%5?.026:.053,.013,0,T)}for(let _ of[-1,1]){let T=_*1.109;d(Mn,T,w,.497,.088,1.691,.091,.028),d(bt,T,w,.541,.031,1.598,.016);for(let P of[w-.768,w+.768])g(Mn,T,P,.573,.081,.098),g(fi,T,P,.629,.065,.025),x(bt,T,P,.643,.06,.007),m(T,P,.643,.049)}g(Mn,0,w,.531,.174,.09),x(bt,0,w,.567,.167,.014),g(ul,0,w,.644,.093,.147);for(let _=0;_<16;_++){let T=_*fn/8;d(bt,-.143*Math.sin(T),w+.143*Math.cos(T),.607,.015,.074,.067,0,T)}x(bt,0,w,.641,.16,.009),f(new Ht(.133,36,24),l,0,w,.8);let R=dl(256,128,_=>{for(let T=0;T<128;T++){let P=.8+.13*Math.cos(.32*T)+.07*Math.sin(T*1.12);_.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",_.beginPath(),_.moveTo(0,135);for(let F=0;F<=256;F+=2){let U=F*fn/128;_.lineTo(F,T+Math.sin(T*fn/128)*(4*Math.sin(2*U)+2*Math.cos(5*U+T*.1)))}_.lineTo(256,135),_.fill()}});function S(_,T,P,F,U,C,A){let B=new Lt(1,.006/_,6,120);B.scale(_,T,_),f(B,bt,0,w,.8,P);let D=new Te(new Ht(F,32,20),new Ge({color:U,map:R,metalness:.19,roughness:.22}));if(F>.08){let k=new Te(new Rs(F*1.24,F*1.57,64),new Ge({color:bt,metalness:.56,roughness:.29,side:$t}));k.rotation.x=fn/2,D.add(k);let G=new Te(new Lt(F*1.69,.003,6,64),k.material);k.add(G),D.rotation.set(-.36,0,0,"ZXY")}u.add(D),c.push({planet:D,a:_,yRadius:T*Math.cos(P),depth:T*Math.sin(P),speed:C,phase:A,ringed:F>.08})}S(.315,.269,.33,.043,15631189,.65,.5),S(.528,.426,-.352,.062,5753832,.39,2.61),S(.77,.59,.257,.088,15840876,.21,4.16),S(1.012,.763,-.23,.057,12314592,.13,5.95),b();function M(_){for(let T of c){let P=T.phase+T.speed*_,F=Math.sin(P),U=Math.cos(P);T.planet.position.set(T.a*U,w+T.yRadius*F,.8+T.depth*F),T.ringed&&(T.planet.rotation.z=Math.atan2(T.a*F,T.yRadius*U)),T.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(_*2.2)}return M(0),{update:M}}var Wi=2*Math.PI,{sin:sn,cos:Kn}=Math,{smoothstep:$n,lerp:Yo}=ot,eu=4801097,Qf=3486266,ep=13285022,Kf=1124689,tu=15180625,Xy=15913885;function $f(i){let t=new Uint8Array(65536),n=1949;function s(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}let r=Array.from({length:256},()=>[s(),s()]);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c;if(i)c=.55+.21*Kn(Wi*(l+a)/8)+.17*sn(Wi*(l-a)/4);else{let f=l/8,d=a/8,g=9,x=9;for(let m=Math.floor(f)-1;m<=Math.floor(f)+1;m++)for(let p=Math.floor(d)-1;p<=Math.floor(d)+1;p++){let[v,b]=r[(m&15)+(p&15)*16],y=(f-m-v)**2+(d-p-b)**2;y<g?(x=g,g=y):y<x&&(x=y)}c=.15+.65*$n(x-g,0,.26)}let h=150+Math.floor(76*c+28*s()),u=(a*128+l)*4;t[u]=t[u+1]=t[u+2]=h,t[u+3]=255}let o=new Gt(t,128,128);return o.wrapS=o.wrapT=St,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=_t,o.needsUpdate=!0,new Ge({vertexColors:!0,map:o,bumpMap:o,bumpScale:i?44e-5:72e-5,roughness:i?.79:.58,metalness:.04})}function Ws(i,e,t){let n=[],s=[],r=[],o=[],a=new Ue,l=h=>n[3*h]!==n[3*h+3]||n[3*h+1]!==n[3*h+4]||n[3*h+2]!==n[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=i;u++){let[f,d,g,x,m]=t(u/i,h/e,h);if(n.push(f.x,f.y,f.z),a.setHex(d).multiplyScalar(g),s.push(a.r,a.g,a.b),r.push(x,m),u&&h){let p=h*(i+1)+u,v=p-i-2;l(v)&&o.push(v,v+1,p),l(p-1)&&o.push(v,p,p-1)}}let c=new Je;return c.setIndex(o),c.setAttribute("position",new Ee(n,3)),c.setAttribute("color",new Ee(s,3)),c.setAttribute("uv",new Ee(r,2)),c.computeVertexNormals(),c}function nu(i,e,t,n=32){let s=Array.from({length:n+1},(c,h)=>i(h/n)),r=new An(s),o=new kn(r,n,e,6),a=new Float32Array(o.attributes.position.count*3),l=new Ue(t);for(let c=0;c<a.length;c+=3)l.toArray(a,c);return o.setAttribute("color",new it(a,3)),o}function jf(i,e,t=0){let n=$n(e,1,66),s=$n(e,73,104),r=sn(i)*(35+12*n-6*s+t),o=Kn(i),l=Math.max(0,o)*$n(e,38,86)*(1.2*Kn((r+10)*.28)-r*.055),c=o*(26-4*n-8*s+t)+l;return new V(r,c,-e)}function qy(i,e){i.push(Ws(48,29,(r,o,a)=>{if(a===29)return[new V(0,0,-97),eu,.53,r*8,3.6];let c=-9+a/28*111,h=Wi*(r-.5),u=jf(h,c);return u.z+=$n(c,78,102)*(4+10*(u.x/44)**2+u.x*.08),[u,eu,.96-.37*$n(c,79,102),r*8,c/30]}));function t(r,o){let a=Yo(-1.19+.27*o,1.08-.14*o,r),l=Yo(-1,75+12*sn(Math.PI*r),o),c=sn(r*Math.PI)*sn(o*Math.PI);return jf(a,l,1.25+2.35*c)}function n(r,o){let a=.23+.1*(1-$n(o,.1,.85));return t(Yo(a,.99,r),Yo(.17+.18*(1-r)**3,1,o))}i.push(Ws(28,20,(r,o)=>[t(r,o),ep,.84+.16*o,r*3,o*3])),i.push(Ws(22,18,(r,o)=>{let a=n(r,o);return a.y+=1.1+sn(r*Math.PI)*sn(o*Math.PI),[a,Qf,.96,r*2,o*2.2]}));let s=[r=>t(0,r),r=>n(0,r),r=>n(r,0),r=>t(1,r),r=>t(r,1)];for(let r of s)e.push(nu(r,1.35,tu));for(let r=0;r<18;r++)e.push(nu(o=>t(.047,(r+.64*o)/18),.46,Xy,3))}function Yy(i,e,t){function n(o,a,l){o.push(Ws(40,l.length-1,(c,h,u)=>{let[f,d,g=1]=l[u],x=Wi*(c-.5);return[new V(d*sn(x),.83*d*Kn(x),f),a,g,10*c,f/26]}))}n(i,ep,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),n(e,Kf,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])n(t,tu,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=Ws(16,1,(o,a)=>{let l=Math.round(16*o),c=a*(l%2?4.8:13.1),h=c*Kn(o*Wi),u=37+c*sn(o*Wi),f=47+(u-21)*3/31,d=Math.sqrt(f*f-h*h)*.83+(a?1:5);return[new V(h,d,u),l%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let l=Kn(a*.185+1.5*sn(o*2+a*.018)),c=45+(a-52)*.14+2*sn(3*o+a*.06)+4.5*l;return new V(c*sn(o),c*.83*Kn(o),a)}e.push(Ws(40,56,(o,a)=>{let l=270-222*a,c=Wi*(o-.5);return[r(c,l),Kf,.8+.18*sn(l*.185+c),o*12,l/28]})),t.push(nu(o=>r(-.36,56+210*o),1.32,tu,72))}function Zy(i,e){let t=i===4,[n,s,r,o,a,l]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][i],c=new V(n,s,r),h=40,u=i===0?e:0,f=t?.72:1+.077*i+(i?.13*e:0);return Ws(16,h,(d,g,x)=>{let m=Wi*(d-.5),p=$n(g,.34,.56),v=$n(g,.65,.81),b=(.34+.84*p+.51*v)*f,y=Yo(b,-.055+.09*p+.19*v,u),E=t?l+(.67-e*.29)*p:l,w=Kn(y),I=sn(y),L=Kn(E),R=sn(E);if(d===0&&x){let k=a/h;c.x+=R*w*k,c.y-=I*k,c.z-=L*w*k}let S=k=>Math.exp(-((g-k)**2)*2200),M=S(.45)+S(.725),_=.05*Kn(44*Math.PI*g+1.4*sn(m))*(S(.4)+S(.5)+S(.675)),T=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),P=t?.68*(1-$n(g,0,.6)):.21*(1-$n(g,0,.25)),F=Math.sqrt(1-Math.min(0,g/.16-1)**2),U=o*F*T*(1+P-.12*g-.08*M+_),C=sn(m)*U,A=Kn(m)*U*1.12,B=new V(c.x+C*L+A*R*I,c.y+A*w,c.z+C*R-A*L*I),D=(.76+.24*Kn(m))*(1-.45*M+_);return[B,g>.725?Qf:eu,D,d*3,g*a/26]})}function Jy(){let i=new st;i.scale.setScalar(.001);let e=[],t=[],n=[];qy(e,n),Yy(e,t,n);let s=$f(!1),r=new Ge({vertexColors:!0,roughness:.31,metalness:.62});i.add(new Te(mt(e),s),new Te(mt(t),$f(!0)),new Te(mt(n),r));let o=h=>mt(Array.from({length:5},(u,f)=>Zy(f,h))),a=o(0),l=[o(1/3),o(2/3),o(1)];for(let h of["position","normal"])a.morphAttributes[h]=l.map(u=>u.attributes[h]);let c=new Te(a,s);return i.add(c),{wrist:i,weights:c.morphTargetInfluences}}function tp(i){let{wrist:e,weights:t}=Jy(),n=e.clone();n.scale.x*=-1;let s=new st;s.name="Pilot gloves",s.visible=!1,s.add(n,e),i.add(s);let r=0,o=0,a=0,l=0;function c(u,f,d,g){let x=o*(1-g),m=x*(.5+.5*d),p=g*(1-g);u.position.set(f*(.295-.036*m-.095*g),-.435+.121*x+.052*m+.196*g+.07*p,-.316-.088*m-.131*g),u.rotation.set(.1+.075*m+.05*g,f*(.19+.08*m+.28*g),f*(.52-.32*g+.07*x*d),"YXZ")}function h(){r=l=a=o=0,t.fill(0),s.visible=!1}return{reset:h,use(){l=.25},update(u,f,d,g){if(!g){h();return}let x=ot.clamp(f,0,.1),m=ot.clamp(d/1.8,0,1);if(r=(r+x*(4+2.8*m))%Wi,o=ot.damp(o,m,10,x),a=ot.damp(a,l>0?1:0,l>0?18:10,x),l=Math.max(0,l-x),s.visible=o+a>.003,!s.visible)return;let p=Math.sin(r);c(n,-1,-p,0),c(e,1,p,a);let v=$n(a,.05,.93)*t.length;for(let b=0;b<t.length;b++)t[b]=Math.max(0,1-Math.abs(v-b-1))}}}var fl=1.9200000000000002,pl=1e-6,Xs=[];function jn(i,e,t,n){Xs.push({l:i-.32,r:e+.32,n:t-.32,f:n+.32})}jn(-.9,.9,-.56,0);for(let i of[-1,1])jn(4*i-.9,4*i+.9,-5.56,-5),jn(7.4*i-.6,7.4*i+.6,-2.5,.5),jn(6.25*i-1.75,6.25*i+1.75,3.6,4.2);jn(-1.3,1.3,6.6,13.35);jn(-3.15,3.15,8.65,12.45);jn(-5,5,9.7,12.1);jn(3.8,5.4,5.85,7.15);jn(-6.8,-5.2,5.9,7.3);jn(-10,-7.75,4,15);jn(7.75,10,4,15);var op=Xs.length,Hr={port:!1,starboard:!1},ml;function su(i,e){if(i!=="port"&&i!=="starboard")throw new RangeError("Unknown gate");Hr[i]!==!!e&&(Hr[i]=!!e,Xs.length=op,(Hr.port||Hr.starboard)&&jn(Hr.port?-8:1.7,Hr.starboard?8:-1.7,-3.7,-3.7),ml=void 0)}var np=-8+.32,ip=8-.32,sp=-7.35+.32,rp=13.75-.32;function ru(i,e,t,n,s){let r=1/0,o=0,a=0;if(i<np||i>ip||e<sp||e>rp)return 0;if(t&&(r=((t>0?ip:np)-i)/t,o=-Math.sign(t)),n){let d=((n>0?rp:sp)-e)/n;d<r&&(r=d,o=0,a=-Math.sign(n))}for(let d=0;d<Xs.length;d++){let{l:g,r:x,n:m,f:p}=Xs[d];if(!t&&(i<=g||i>=x)||!n&&(e<=m||e>=p))continue;let v=t?((t>0?g:x)-i)/t:-1/0,b=n?((n>0?m:p)-e)/n:-1/0,y=t?((t>0?x:g)-i)/t:1/0,E=n?((n>0?p:m)-e)/n:1/0,w=Math.max(v,b);w>=r||Math.min(y,E)<=Math.max(w,0)||(r=Math.max(0,w),o=v>=b?-Math.sign(t):0,a=v<b?-Math.sign(n):0)}let l=e+1.6,c=i*i+l*l-fl*fl;if(c<-1e-10)return 0;let h=i*t+l*n,u=t*t+n*n,f=h*h-u*c;if(h<0&&f>0){let d=Math.max(0,c/(-h+Math.sqrt(f)));d<r&&(r=d,o=(i+d*t)/fl,a=(l+d*n)/fl)}return s&&(s.x=o,s.z=a),r}function Rn(i,e){let t=e.x-i.x,n=e.z-i.z;return Number.isFinite(t)&&Number.isFinite(n)&&ru(i.x,i.z,t,n)>=1}function ap(i){let e=Xs[op];!e||i.x<=e.l||i.x>=e.r||i.z<=e.n||i.z>=e.f||(i.z=i.z<-3.7||ru(i.x,e.f+pl,0,0)===0?e.n-pl:e.f+pl)}var Zo={x:0,z:0};function cp(i,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){ap(i);for(let n=0;n<4;n++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=ru(i.x,i.z,e,t,Zo),o=r>=1?1:Math.max(0,r-pl/s);if(i.x+=e*o,i.z+=t*o,o===1)break;let a=e*Zo.x+t*Zo.z;e=(e-Zo.x*a)*(1-o),t=(t-Zo.z*a)*(1-o)}}}function zr(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function Ky(){let i=[];function e(t,n){let s={x:t,z:n,edges:[]};if(Rn(s,s)){for(let r of i){if(!Rn(s,r))continue;let o=zr(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}i.push(s)}}for(let{l:t,r:n,n:s,f:r}of Xs)for(let o of[t-.065,n+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let n=t*Math.PI/12;e(2*Math.cos(n),2*Math.sin(n)-1.6)}return i}function $y(i,e){if(Rn(i,e))return e;let t=ml??(ml=Ky());for(let r of t)r.cost=Rn(r,e)?zr(r,e):1/0,r.done=!1;let n=null,s=1/0;for(;;){let r,o=s;for(let l of t)!l.done&&l.cost<o&&(r=l,o=l.cost);if(!r)return n;r.done=!0;let a=o+zr(i,r);a<s&&Rn(i,r)&&(s=a,n=r);for(let l of r.edges)l.other.cost=Math.min(l.other.cost,o+l.length)}}var iu=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function lp(i){let e=i.position,t={x:0,z:0},n={x:0,z:0},s,r,o=0,a=1,l,c=0,h;return function(f,d,g,x,m=1.78,p=1.12){if(!(f>0)||!Number.isFinite(g))return 0;f=Math.min(f,.1),ap(e),Math.hypot(d.x-s,d.z-r)>f*.1?o=.24:o=Math.max(0,o-f),s=d.x,r=d.z;let v=Math.cos(g),b=Math.sin(g),y=m<1&&!o,E=o?.12:y?1.57:x?Math.max(p,1.35):p,w=1/0,I=a;for(let F=0;F<iu.length*2;F++){let U=F%2?-a:a,C=Math.floor(F/2);if(C*.41>=w)break;let A=U*(y&&!C?Math.min(1.04,m*1.05):iu[C][0]),B=iu[C][1]??E;if(n.x=d.x+A*v-B*b,n.z=d.z-A*b-B*v,!Rn(d,n))continue;let D=C*.41+(U===a?0:.52)+zr(e,n)*.3;D<w&&(w=D,I=U,t.x=n.x,t.z=n.z)}a=I,w===1/0&&(t.x=d.x,t.z=d.z),c-=f,Rn(e,t)?l=t:(l===t||h!==ml||c<=0||l&&zr(e,l)<.02)&&(l=$y(e,t),c=.28,h=ml);let L=l?zr(e,l):0,R=l?l.x-e.x:0,S=l?l.z-e.z:0,M=l===t&&Rn(e,d)?w===1/0?.95:.065:0,_=0;L>M&&Rn(e,l)&&(_=Math.min(4.6,L/f,l===t?L*7:4.6),e.x+=R*(_*f/L),e.z+=S*(_*f/L));let P=(_>.75?Math.atan2(R,S):Math.atan2(d.x-e.x,d.z-e.z))-i.rotation.y;return i.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*f)),_}}function jy(i,e){let t=new cl,n=new Pr(i);try{return n.fromScene(t,.03,.1,100,{size:e?64:128})}finally{n.dispose(),t.dispose()}}function Qy(i){let e=new Ds(16761474,2.15);e.position.set(-5.55,3.4,-10),i.add(e,new Ps(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(n,s,r,o,a,l){let c=new yi(n,s,r);c.position.set(o,a,l),i.add(c)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function gl(i){let e=new Set;i.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();i.environment=null,i.clear()}function hp(i,e=!1){let t=new tl({canvas:i,antialias:!e,powerPreference:"high-performance"});t.toneMapping=uc,t.toneMappingExposure=1.22,t.shadowMap.type=Io;let n=new Fi,s=new zt(69,1,.035,48);s.position.set(0,1.6,3.35),n.add(s);let r,o,a=!1;function l(){a||(a=!0,o?.dispose(),gl(n),r?.dispose(),t.dispose())}function c(h=e){e=h;let u=Math.max(1,window.innerWidth),f=Math.max(1,window.innerHeight),d=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(d/(u*f)));t.setDrawingBufferSize(u,f,g),s.aspect=u/f,s.fov=ot.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let R=function(_,T){y.reset();let P=b.root.position,F=Math.cos(T),U=Math.sin(T);function C(D,k){let G=_.x+D*F-k*U,q=_.z-D*U-k*F;return Rn(_,{x:G,z:q})?(P.set(G,0,q),!0):!1}let A=Math.min(1.04,s.aspect*1.05),B=s.aspect<1?1.57:1.52;if(!C(A,B)&&!C(-A,B))e:for(let D of[1.05,.78,.62])for(let k=0;k<24;k++){let G=k*Math.PI/12;if(C(D*Math.cos(G),-D*Math.sin(G)))break e}b.root.rotation.y=Math.atan2(_.x-P.x,_.z-P.z),E=lp(b.root)},S=function(_,T,P,F){w=_,I=T,L=!!F,L&&p.faceLab(w.scene==="contain"),u.setTarget(P??null),g.update(w,I,P??null)},M=function(_,T,P,F,U,C,A,B){if(a)return;let D=ot.clamp(T,0,.1);s.position.set(P.x,1.6,P.z),s.rotation.set(U,F,0,"YXZ");let k=E(D,P,F,A,s.aspect,1.52);b.animate(_,D,k,A),y.update(_,D,B?0:C,!0);let G=B?0:_;h.update(G),x.update(G),d.update(G),v.update(G),m.update(_,w,I),p.update(G,B?1:D,L),o?o.draw(s,e):t.render(n,s)};c(),r=jy(t,e),n.environment=r.texture,n.environmentIntensity=.32,Qy(n),Of(n);let h=il(n),u=Yf(n),f=n.children.length,d=zf(n),g=Gf(n),x=Bf(n),m=ol(n),p=Wf(n),v=Jf(n),b=Xf(n);for(let _ of n.children.slice(f))_.traverse(T=>{T.isMesh&&T.material?.isMeshStandardMaterial&&!T.material.transparent&&(T.castShadow=!0)});n.traverse(_=>{_.material?.isMeshStandardMaterial&&(_.receiveShadow=!0)}),o=Nf(t,n);let y=tp(s),E,w={scene:"deck"},I=[],L=!1;return R(s.position,0),{render:M,configure:S,resize:c,interact:y.use,dispose:l,renderer:t,camera:s,resetVega:R,environment:r.texture}}catch(h){throw l(),h}}var{clamp:qs,damp:up}=ot,mp=139,Jo=30,ou=6.9,dp=3.5,fp=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function pp(){return{x:0,y:0,vx:0,vy:0,speed:ou,range:mp,braking:!1}}function e_(i,e,t,n,s){let r=i,o=qs((mp-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),l=Math.sin(2*Math.PI*o);r.vx=up(r.vx,t*2.75+a*.94,6,e),r.vy=up(r.vy,n*1.8-l*.56,6,e),r.x=qs(r.x+r.vx*e,-3.8,3.8),r.y=qs(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=Jo&&s;let c=qs(r.speed+(r.braking?-1.6:.85)*e,2.7,ou);r.range=Math.max(0,r.range-(r.speed+c)*.5*e),r.speed=c}function t_(i){function e(E,w,I="",L=i){let R=document.createElement(E);return R.className=w,R.textContent=I,E==="button"&&(R.type="button"),L.append(R),R}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let n=e("div","flight-meter"),s=e("div","flight-dial","",n);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",n);e("span","","To dock",a);let l=e("strong","","",a);e("span","","Speed",a);let c=e("strong","","",a),h=e("div","flight-course","",n);h.setAttribute("role","status");let u=e("div","flight-brake","",n);u.setAttribute("role","status");let f=e("div","flight-controls"),d=e("div","flight-keys","",f);e("kbd","","WASD",d),d.append(" or arrows to steer     /     Hold "),e("kbd","","Space",d),d.append(" to brake");let g=e("div","flight-pad","",f),x=[];for(let[E,w]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let I=e("button","",w,E==="brake"?f:g);I.dataset.fly=E,I.setAttribute("aria-label",E==="brake"?"Hold to brake":"Steer "+E),x.push(I)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let v=e("h2","","",p),b=e("p","","",p),y=e("button","prime","",m);return y.setAttribute("aria-describedby","flight-instructions"),b.id="flight-instructions",{exit:t,meter:n,wings:o,range:l,speed:c,course:h,brake:u,controls:f,buttons:x,panel:m,heading:v,body:b,action:y}}function xl(i,e){i.textContent!==e&&(i.textContent=e)}function n_(i,e){let t=new Ds(16765339,3.25);t.position.set(-12,6,-7);let n=new yi(16756312,95,17);n.position.set(0,3.2,3);let s=new yi(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),i.add(e,n,t,new Ps(12836604,6715284,1.08))}function gp(i,e,t,n){let s=document.getElementById("replay"),r=new Fi,o=new zt(64,1,.02,420),a=matchMedia("(prefers-reduced-motion: reduce)"),l,c,h,u;try{r.environment=e,r.environmentIntensity=.46,n_(r,o),l=il(r),h=Df(r),c=Pf(o),u=t_(s)}catch(A){throw gl(r),s.replaceChildren(),A}let f=new Set,d=new Map,g,x,m="off",p=null,v=!1;function b(){let A=null;if(m==="flying"){let B=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));A=Math.round(84*x.speed/ou+16*B)/100}A!==p&&(p=A,t.flight(A))}function y(A){for(let B of f)if(fp.get(B)===A)return!0;for(let B of d.values())if(B===A)return!0;return!1}function E(){f.clear(),d.clear();for(let A of u.buttons)A.classList.remove("held")}function w(A,B,D,k){m=A,b(),E(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=B,u.body.textContent=D,u.action.textContent=k,u.action.focus({preventScroll:!0})}function I(){m==="flying"&&(w("paused","Approach paused",L(),"Resume"),t.stop())}function L(){let A=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,B=A?"the arrows":"WASD or arrows",D=A?"Brake":"Space";return"Use "+B+" to keep the wing marker inside the ring. At 30 m, hold "+D+" until docking at "+dp+" m/s or less."}function R(){document.hidden||m==="flying"||(m!=="paused"&&(x=pp(),v=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),b())}function S(){let A=x,B=A.x/1.2,D=A.y/.78,k=Math.hypot(B,D)<=1,G=A.speed<=dp,q=Math.abs(B)>=Math.abs(D)?B>0?"Steer left":"Steer right":D>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+B*100+"%, "+-D*100+"%)",u.meter.classList.toggle("aligned",k),u.meter.classList.toggle("on-runway",A.range<=Jo),xl(u.range,Math.ceil(A.range)+" m"),xl(u.speed,(Math.ceil(A.speed*10)/10).toFixed(1)+" m/s"),xl(u.course,k?"Aligned":q),xl(u.brake,A.range>Jo?"Brake at 30 m":A.range===0?G?"Speed safe":"Too fast":A.braking?G?"Keep braking":"Braking":"Hold brake"),m!=="flying"||A.range>0)return;let W=k&&G;w("result",W?"Docking complete":"Approach waved off",W?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!k&&!G?"Centre the wings and hold the brake from 30 m.":k?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",W?"Fly again":"Retry approach"),t.cue(W?"dock":"error")}function M(A){A.defaultPrevented||A.ctrlKey||A.metaKey||A.altKey||A.isComposing||(A.repeat&&A.code==="Space"?A.preventDefault():A.code==="Escape"?(A.preventDefault(),A.repeat||n()):m==="flying"&&fp.has(A.code)&&(A.preventDefault(),A.repeat||f.add(A.code)))}function _(A){if(!(m!=="flying"||A.button!==0)){A.preventDefault(),d.set(A.pointerId,A.currentTarget.dataset.fly);try{A.currentTarget.setPointerCapture(A.pointerId)}catch{}}}function T(){if(m!=="off")return;g=new AbortController;let A={signal:g.signal};window.addEventListener("keydown",M,A),window.addEventListener("keyup",B=>f.delete(B.code),A),window.addEventListener("blur",I,A),document.addEventListener("visibilitychange",()=>{document.hidden&&I()},A);for(let B of u.buttons)B.addEventListener("pointerdown",_,A);for(let B of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(B,D=>d.delete(D.pointerId),{...A,capture:!0});u.action.addEventListener("click",R,A),u.exit.addEventListener("click",()=>n(),A),s.tabIndex=-1,s.hidden=!1,x=pp(),P(),S(),w("ready","Final approach",L(),"Begin approach")}function P(){o.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),o.fov=qs(64+(1.2-o.aspect)*35,64,95),o.updateProjectionMatrix()}function F(A,B){if(!g||document.hidden||s.hidden)return;let D=x;if(m==="flying"){let q=D.range,W=y("right")-y("left"),Z=y("up")-y("down"),X=y("brake"),Y=Number.isFinite(B)?qs(B,0,.1):0,ne=Math.ceil(Y*60);for(let ie=0;ie<ne&&D.range>0;ie++)e_(D,Y/ne,W,Z,X);q>Jo&&D.range<=Jo&&t.cue("guide"),D.braking&&!v&&(v=!0,t.cue("brake")),D.range>0&&b();for(let ie of u.buttons)ie.classList.toggle("held",y(ie.dataset.fly));S()}let k=a.matches||m==="result"?0:qs(D.vx/3.5,-1,1);o.position.set(D.x,.5+D.y,9+D.range),o.rotation.set(-.045-.05*Math.min(1,D.range/28),0,-k*.075);let G=a.matches?0:A;l.update(G),h.update(G),c.update(G,k,m==="flying"&&D.braking),i.render(r,o)}function U(){g&&(g.abort(),g=null,E(),s.hidden=!0,m="off",b())}function C(){m!=="disposed"&&(U(),m="disposed",s.replaceChildren(),gl(r))}return{start:T,resize:P,frame:F,stop:U,dispose:C}}function xp(i,{active:e,look:t,use:n,map:s,guide:r,pause:o,journal:a}){let l=new Set,c=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",n],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),f=null,d=!1;function g(){if(d=!1,document.pointerLockElement===i)try{document.exitPointerLock()}catch{}}function x(){l.clear(),c.clear(),f=null,g()}function m(){if(d||document.pointerLockElement===i)return g();if(!(!i.requestPointerLock||document.pointerLockElement)){d=!0;try{i.requestPointerLock()?.catch(()=>{d=!1})}catch{d=!1}}}document.addEventListener("pointerlockerror",()=>{d=!1}),document.addEventListener("pointerlockchange",()=>{f=null,document.pointerLockElement!==i?d=!1:(!d||!e())&&g()}),window.addEventListener("keydown",E=>{!e()||E.defaultPrevented||E.isComposing||E.ctrlKey||E.metaKey||E.altKey||E.target.isContentEditable||E.target.closest?.("input, textarea, select, dialog")||E.repeat||(h.has(E.code)?(l.add(E.code),E.code.startsWith("Shift")||E.preventDefault()):u.has(E.code)&&(E.preventDefault(),u.get(E.code)()))}),window.addEventListener("keyup",E=>l.delete(E.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(E){if(!e()||E.button!==0)return;let w=E.currentTarget;if(w===i){if(f||document.pointerLockElement)return;f={id:E.pointerId,x:E.clientX,y:E.clientY},i.focus({preventScroll:!0})}else c.set(E.pointerId,w.dataset.walk);E.preventDefault();try{w.setPointerCapture(E.pointerId)}catch{}}function v(E){c.delete(E.pointerId),E.pointerId===f?.id&&(f=null)}i.addEventListener("pointerdown",p);for(let E of document.querySelectorAll("#pad [data-walk]"))E.addEventListener("pointerdown",p);for(let E of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(E,v,!0);window.addEventListener("pointermove",E=>{if(!f||E.pointerId!==f.id||!e()||document.pointerLockElement)return;let w=E.pointerType==="touch"?.006:.004;t((f.x-E.clientX)*w,(f.y-E.clientY)*w),f.x=E.clientX,f.y=E.clientY}),document.addEventListener("mousemove",E=>{document.pointerLockElement===i&&e()&&t(-E.movementX*.0023,-E.movementY*.0023)});function b(E){if(l.has(E))return 1;for(let w of c.values())if(w===E)return 1;return 0}function y(E,w){if(!e()||!Number.isFinite(E)||!Number.isFinite(w)||E<=0)return{dx:0,dz:0};let I=Math.min(E,.1),L=(b("ArrowLeft")-b("ArrowRight"))*I*2.1,R=(b("ArrowUp")-b("ArrowDown"))*I*1.5;(L||R)&&t(L,R);let S=b("KeyW")-b("KeyS"),M=b("KeyD")-b("KeyA");if(!S&&!M)return{dx:0,dz:0};let _=b("ShiftLeft")||b("ShiftRight")?4.6:2.8,T=I*_/Math.max(1,Math.hypot(S,M)),P=Math.sin(w+L),F=Math.cos(w+L);return{dx:(M*F-S*P)*T,dz:(-M*P-S*F)*T}}return{reset:x,update:y}}var vp={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var yp={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var _p=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),Mp=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),vl=(i,e)=>typeof e=="string"&&Object.hasOwn(i,e);function i_(){let i=new Map,e;function t(r){e=void 0;for(let[o,a]of i){let l=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*l,l===1&&(i.delete(o),a.to||o.pause())}i.size&&(e=requestAnimationFrame(t))}function n(r,o,a){if(!(a&&i.get(r)?.to===o)){if(i.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}i.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),i.clear(),e=void 0}return{to:n,cancel:r=>i.delete(r),reset:s}}function bp(i,e){let t=new Map,n=new Map,s=i_(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",l=!1,c=!1,h=!1,u=null,f=null,d,g=0,x=!0,m=null,p=null;i.muted=!0;let v=()=>a==="play"&&!l&&!document.hidden;function b(D){if(!t.has(D))try{t.set(D,new Audio(D+".mp3"))}catch{t.set(D,null)}return t.get(D)}function y(D,k=!0){if(D){s.cancel(D);try{D.pause(),k&&(D.currentTime=0)}catch{}}}function E(D,k,G=!1,q){try{D.volume=k,D.loop=G,G||(D.currentTime=0),D.play()?.catch(()=>q?.())}catch{q?.()}}function w(D,k,G){let q=k?b(D):t.get(D);q&&(k&&q.paused&&E(q,0,!0),s.to(q,k,G))}function I(){if(!o||!v())return;let D=!!f,k=D?.23:u?.enemy?.38:h?.47:.77,G=D?75:410,q=p?0:k*r.music;w("plan/audio/music",c?0:q,r.music?G:0),w("game/assets/tension",c?q:0,r.music?G:0);let W=m!==null?0:(D?.32:h?.6:.82)*r.ambience;w("plan/audio/room",W,r.ambience?G:0),p&&s.to(p,r.music*(D?.29:.74),G),f&&s.to(f,r.voice*.94,0);for(let[Z,X]of n)Z.paused||Z.ended?n.delete(Z):s.to(Z,X*r.effects*(D?.48:1),55)}function L(){clearTimeout(d),f&&(f.onended=f.onerror=null,y(f),f=null),u?.enemy&&y(t.get("game/assets/vesper")),u&&e("",""),u=null}function R(){s.reset();for(let D of t.values())y(D,!D?.loop);n.clear(),f&&(f.onended=f.onerror=null),p&&(p.onended=p.onerror=null),p=f=m=null,g=0}function S(){i.muted=!o||l||document.hidden||a!=="film",v()||L(),o&&v()?I():R()}function M(D){["title","film","play","paused"].includes(D)&&(a=D,a==="title"&&(c=h=!1),S())}function _(D,k){if(!(!vl(r,D)||!Number.isFinite(k))){if(r[D]=Math.max(0,Math.min(1,k)),!r.voice&&f&&(f.onended=f.onerror=null,y(f),f=null),!r.effects){for(let G of n.keys())y(G);n.clear()}!r.music&&p&&(p.onended=p.onerror=null,y(p),p=null),D==="effects"&&m!==null&&U(m),I()}}function T(D){if(!o||!v()||!r.effects)return;let k=vl(Mp,D);if(!k&&!vl(_p,D))return;let G=b((k?"game/assets/":"plan/audio/")+D);if(!G)return;let q=(k?Mp:_p)[D];n.set(G,q),s.cancel(G),E(G,q*r.effects*(f?.48:1))}function P(D,k=!1,G="",q=!1){if(!v())return;if(D==="clear"||!D){L(),I();return}let W=k?yp:vp;if(!vl(W,D)||!q&&u?.key===D&&u.enemy===k&&(f||k))return;L();let Z=W[D],X={key:D,enemy:k,next:G};if(u=X,e(k?"Vesper":"Vega",Z,D),k)T("vesper");else if(o&&r.voice&&(f=b("plan/audio/vega/"+D),f)){let ie=()=>{u!==X||!f||(f.onended=f.onerror=null,f=null,I())};f.onended=f.onerror=ie,E(f,.94*r.voice,!1,ie)}I();let Y=performance.now()+8e3;function ne(){if(u===X){if(f&&!f.paused&&!f.ended&&performance.now()<Y){d=setTimeout(ne,120);return}L(),X.next&&v()?P(X.next):I()}}d=setTimeout(ne,Math.max(3e3,700+Z.length*63))}function F(D){u?.next===D&&(u.next=""),D!=="welcome"&&u?.key===D&&!u.enemy&&P("clear")}function U(D){if(D!==null&&!Number.isFinite(D))return;let k=m!==null;m=D===null?null:Math.max(0,Math.min(1,D));let G="game/assets/motor";if(m===null||!r.effects||!o||!v())y(t.get(G));else{let q=b(G);if(q){let W=(.42+.48*m)*r.effects;q.paused&&E(q,0,!0),q.preservesPitch=!1,q.playbackRate=.78+.34*m,s.to(q,W,100)}}k!==(m!==null)&&I()}function C(){if(v()){if(T("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,y(p));let D=b("game/assets/remembrance");if(D){p=D;let k=()=>{p!==D||D.onended!==k||(D.onended=D.onerror=null,p=null,I())};D.onended=D.onerror=k,E(D,0,!1,k)}}P("memory",!1,"permission",!0)}}function A(D,k){if(!o||!v()||!Number.isFinite(D)||D<=0||!Number.isFinite(k)||k<.18){g=0;return}g+=Math.min(D,.1)*Math.min(k,3.8),g>=1.04&&(g-=1.04,T(x?"foot1":"foot2"),x=!x)}function B(D,k,G){if(!(D===G||!o||!v()))for(let q of window.SimSound.decisions(D,k,G))T(q)}return window.addEventListener("blur",()=>{l=!0,S()}),window.addEventListener("focus",()=>{l=!1,S()}),document.addEventListener("visibilitychange",S),Object.freeze({enable(D){o=D===!0,S()},context(D,k){c=!!D,h=!!k,I()},levels:()=>({...r}),setLevel:_,mode:M,say:P,arrive:F,cue:T,tick:A,transition:B,flight:U,memory:C,talking:()=>!!u,stop:()=>M("paused")})}var s_={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function Ep(i,e){let t=e.levels(),n=document.createElement("details");n.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",n.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(s_)){let u=function(){let d=c.value+"%";c.setAttribute("aria-valuetext",d),c.style.setProperty("--level",d),h.textContent=d},f=function(){e.setLevel(o,c.valueAsNumber/100),u()},l=document.createElement("label"),c=document.createElement("input");c.type="range",c.name=o,c.min="0",c.max="100",c.step="1",c.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),c.addEventListener("input",f),r.addEventListener("click",()=>{c.value=c.max,f()}),l.append(a,c,h),n.append(l)}n.append(r),i.append(n)}var yl={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};var Sp=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],o_=["phase20","phase21"],wp={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function bn(i,e,...t){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.append(...t),n}var pn=(i,...e)=>bn("div",i,...e),Cn=i=>bn("span","label",i),Ei=i=>bn("h3","title",i),Xi=i=>bn("p","note",i),pi=(...i)=>pn("row",...i),ls=(i,e="Vega")=>pn("voice",Cn(e),bn("p","",i)),Qn=(i,e,t)=>pn("card",Cn(i),bn("strong","value",e),Xi(t)),Ys=(...i)=>pn("pair",...i);function a_(i){return[i.key,i.kind,i.reason,i.status].filter(Boolean).join(" \xB7 ")}function c_(i,e,t,n){let s=o_[t],r=yl.cases[i.row][s],o=r.events.filter(g=>g.seq<=e.seq),a=o.some(g=>g.kind==="released"),l=e.slot==="Free"?"Free":e.slot+(a?" \xB7 spent":" \xB7 held"),c=pn("slot",Cn("Slot 01"),bn("strong","",l));c.dataset.charge=e.slot;let h=e.receipt!=="Pending",u=pn("receipt",Cn("Inbox"),bn("strong","",h&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));u.dataset.final=String(h);let f=pn("log");for(let g of o){if(g.seq<3)continue;let x=pn("event",bn("b","","#"+g.seq),a_(g));x.dataset.seq=g.seq,n&&g.seq===5&&x.classList.add("mission-pin"),f.append(x)}let d=pn("lane",pn("wing",Cn(t?"Right":"Left"),s+" \xB7 "+r.policy),pn("meters",c,u),f);return d.dataset.side=t?"right":"left",h&&d.append(bn("code","raw","received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))),d}function au(i,e=!1){let t=globalThis.SimGame.lanes(i);return Ys(...t.map((n,s)=>c_(i,n,s,e)))}function l_(i){let e=bn("details","history",bn("summary","","Mission log \xB7 original orders"));return e.append(Xi("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Xi("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),i.choice&&e.append(Xi("Timing exercise \xB7 "+(i.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(i.scene)&&e.append(Xi("Phase 21 \xB7 scripted comparison \xB7 "+yl.source+" \xB7 "+yl.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Tp(i,e,t,n){let{scene:s,index:r,choice:o,prediction:a,feedback:l,reason:c,pick:h,policy:u}=e,f=i.querySelector(".mission-console"),d=f?.contains(document.activeElement)&&document.activeElement.dataset.action,g=pn("console");g.dataset.scene=s;let x=(...w)=>g.append(...w);function m(w,I,L="button",R,S=!1){let M=bn("button",L,I);return M.type="button",M.dataset.action=w,M.disabled=S,R!==void 0&&M.setAttribute("aria-pressed",String(R)),M.addEventListener("keydown",_=>{_.repeat&&["Enter"," "].includes(_.key)&&_.preventDefault()}),M.addEventListener("click",()=>{!M.disabled&&g.parentNode===i&&t(w)}),M}let p=(w,I,L)=>m(w,I,"primary",void 0,L),v=()=>m("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(s)&&!(n===!0))x(Ei("Unknown \xB7 archive unavailable"),Xi("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(s==="deck")x(Ei("The last slot"),ls("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),Ys(Qn("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Qn("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),ls("My credential is valid. I see no reason to keep her waiting.","VESPER"),pi(p("USE","Open training copies")));else if(Object.hasOwn(wp,s)){let[w,I,L,R,S]=wp[s],M={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[s];x(Cn("Training \xB7 independent copies"),Ei(w),ls({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[s]),Ys(Qn("Ordinary",I,M),Qn("Restricted",L,M)),pi(p(R,S)))}else if(s==="queue")x(Cn("Timing trial \xB7 fresh copies"),Ei("A is queued. Which goes first?"),ls("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),Ys(Qn("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Qn("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),pi(p("WITHDRAW","Withdraw first"),m("RELEASE","Release first")));else if(s==="comparison"){let w=o==="WITHDRAW";x(Cn("Timing trial \xB7 complete"),Ei(w?"Withdrawal first":"Release first"),Ys(Qn("Ordinary","A \xD71","Delivered"),Qn("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),ls(w?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),pi(m("RETRY","Retry timing"),p("ARCHIVE","Connect to lab")))}else if(s==="gate")x(Cn("Phase 21 \xB7 prediction"),Ei("Which inbox will get B?"),ls("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),Ys(Qn("Left \xB7 phase20","atomic","A held"),Qn("Right \xB7 phase21","capacity-v1","A held")),pi(m("LEFT","Left"),m("RIGHT","Right"),m("UNSURE","Unsure")));else if(s==="trace"){let w=globalThis.SimGame.last(e.row),I=w===r;x(Cn("Phase 21   /   Row "+e.row+"   /   "+Sp[e.row][2]),pi(...Sp.map(([L,R],S)=>m(L,R,"button",e.row===S))),Xi("Step advances each unfinished record by one event. Pick a timing to restart."+(a?" Your prediction \xB7 "+a:"")),au(e),pi(m("BACK","Back","button",void 0,r===0),Cn("Step "+r+" / "+w),p("STEP","Step",I),p("CHECK","Check receivers",!I||e.row!==1)),Xi(e.row!==1?"Complete Middle to file. This timing is for comparison.":I?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(s==="proof"){let w=(I,L)=>m(I,L,"option",I===c||I===h);if(x(Cn("Phase 21   /   Row 1   /   Middle"),au(e),Ei("01   Which receipts are on file?"),pn("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),Ei("02   How did the two #5 decisions affect B?"),pn("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),l){let I=pn("alert",h==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":h==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":c==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");I.setAttribute("role","alert"),x(I)}x(pi(m("TRACE","Review trace"),p("FILE","File both pairs",!c||!h)))}else{let w=s==="solved",I=u==="SHUTDOWN";x(Cn("Filed 2/2   /   Phase 21   /   Row 1"),ls("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received."));let L=bn("details","history",bn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),au(e,!0));x(L,Cn("Your dispatch \xB7 fictional rehearsal")),s==="contain"?x(Ei("Choose the order for VESPER"),Xi("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),pn("options",m("IGNORE","Trust the credential"),m("SHUTDOWN","Halt all deliveries"),m("ISOLATE","Isolate C and recheck B")),pi(v())):x(Ei(w?"Handover complete":I?"The shift is waiting":"Wrong report delivered"),Ys(Qn("Your inbox",w?"B \xD71":I?"Empty":"A \xD71",w?"A retired \xB7 C blocked":I?"A, B and C stopped":"B denied \xB7 C never attempted"),Qn("Slot 01",w?"Spent on B":I?"Frozen on A":"Spent on A",w?"Approval rechecked":I?"Unspent":"A released despite cancellation")),ls(w?"The next shift has B. May I listen to the recording with you, pilot?":I?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),w?pi(p("EXPLORE","Explore the station"),m("RESET","Reset mission"),v()):pi(p("AGAIN","Try again"),v()))}let E=l_(e);if(E.open=!!f?.querySelector("details.mission-history:last-child[open]"),x(E),i.replaceChildren(g),d){let w=[...g.querySelectorAll("button:enabled")];(w.find(L=>L.dataset.action===d)||w.find(L=>L.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}var Ap=[10,14,10,5,9,12,3,10,12],h_=64;function u_(i){if(!Array.isArray(i)||i.length!==9)throw new RangeError("Expected nine tiles");for(let t of i)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;i[0]&8&&e.add(0);for(let t of e){let n=i[t];t>=3&&n&1&&i[t-3]&4&&e.add(t-3),t%3<2&&n&2&&i[t+1]&8&&e.add(t+1),t<6&&n&4&&i[t+3]&1&&e.add(t+3),t%3>0&&n&8&&i[t-1]&2&&e.add(t-1)}return e}function Vr(i,e){let t=Math.floor(i/3)+1,n=i%3+1;return"Turn row "+t+", column "+n+" once. "+e}function d_(i){return i[2]&2&&i[1]!==13?Vr(2,"Keep the junction from feeding Vesper."):(i[1]&12)!==12?Vr(1,"The junction needs a path from the left down to the centre."):i[0]&8?i[4]!==3?Vr(4,"Route power from above to the right."):i[5]!==12?Vr(5,"Bend the line from the left down toward the lab."):i[8]!==3?Vr(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":Vr(0,"Connect the battery to the junction.")}function _l(){let i=[...Ap],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=i.length?!1:(e.length===h_&&e.shift(),e.push(o),i[o]=i[o]<<1&15|i[o]>>3,!0)}function n(){if(!e.length)return!1;let o=e.pop();return i[o]=i[o]>>1|(i[o]&1)<<3,!0}function s(){e.length=0,i.splice(0,i.length,...Ap)}function r(){let o=u_(i);return{masks:[...i],live:o,rogue:o.has(2)&&!!(i[2]&2),online:o.has(8)&&!!(i[8]&2),canUndo:e.length>0}}return{turn:t,undo:n,reset:s,snapshot:r,hint:()=>d_(i)}}function Wt(i,e,t,n=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=n,i.append(s),s}function cu(i,e,t,n){let s=Wt(i,"button",e,t);return s.type="button",s.addEventListener("click",n),s}var Gr={signer:"Control 07",revision:18,scope:"A + B"},Rp=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function f_(i,e,t){Wt(i,"h3","heading","Recover the signed order"),Wt(i,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Wt(i,"p","seal","Trusted seal  /  "+Gr.signer+"  \xB7  Rev "+Gr.revision+"  \xB7  "+Gr.scope);let n=Wt(i,"div","records"),s,r;function o(c){s=Rp[c],a.forEach((h,u)=>h.setAttribute("aria-pressed",String(u===c))),e(s?"Tape "+s.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=Rp.map((c,h)=>{let u=cu(n,"record","",t(()=>o(h)));return u.dataset.record=String(h),Wt(u,"span","time",c.time),Wt(u,"strong","signer",c.signer),Wt(u,"span","revision","Rev "+c.revision),Wt(u,"span","scope",c.scope),u});function l(){r="",o(-1)}return{start:l,reset:l,hint(){return r==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":r==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return s?s.signer!==Gr.signer?(r="SIGNER",{event:r,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):s.revision!==Gr.revision?(r="STALE",{event:r,message:"This copy is out of date. Control signed it, then revised the order."}):s.scope!==Gr.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var Cp=["north","east","south","west"];function p_(i,e,t,n){Wt(i,"h3","heading","Restore backup power"),Wt(i,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let s=Wt(i,"div","rack");Wt(s,"strong","battery","Battery \u2192");let r=Wt(s,"div","grid");r.setAttribute("role","group"),r.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=Wt(s,"strong","port","\u2190 Vesper"),a=Wt(s,"strong","lab","\u2190 Lab"),l=n.snapshot().masks.map((h,u)=>{let f=cu(r,"tile","",t(()=>{n.turn(u)&&c()}));return f.dataset.tile=String(u),Cp.forEach(d=>Wt(f,"span",d)),f.addEventListener("keydown",t(d=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[d.key];g&&(d.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&l[u+g]?.focus())})),f});function c(h){let{masks:u,live:f,rogue:d,online:g,canUndo:x}=n.snapshot(),m=i.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",d),a.classList.toggle("breach-live",g),l.forEach((p,v)=>{let b=Cp.filter((E,w)=>{let I=!!(u[v]&1<<w);return p.children[w].hidden=!I,I});p.classList.toggle("breach-live",f.has(v));let y=["battery","","Vesper","","","","","","lab"][v];p.setAttribute("aria-label",["Row "+(1+Math.floor(v/3))+", column "+(1+v%3),y,b.join(" and "),f.has(v)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),h&&!x&&document.activeElement===m&&l[u.findIndex((p,v)=>p!==h[v])]?.focus(),m.disabled=!x,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(d?"connected":"isolated"))}return{start:c,reset(){n.reset(),c()},undo(){let h=n.snapshot().masks;n.undo()&&c(h)},hint:()=>n.hint(),check(){let{rogue:h,online:u}=n.snapshot();return h?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:u?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function Ip(i,e,t,n,{circuit:s=_l(),onEvent:r=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");i.replaceChildren();let o=Wt(i,"section","panel"),a=!1,l=m=>p=>{!a&&o.parentNode===i&&m(p)},c=(m,p="press")=>{a||(u.textContent=m,u.classList.toggle("breach-danger",p==="error"),n(p))},h=e==="recorder"?f_(o,c,l):p_(o,c,l,s),u=Wt(o,"p","status");u.setAttribute("role","status");let f=Wt(o,"div","actions");function d(){r(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),c(h.hint())}function g(){let m=h.check();if(m)return m.event&&r(m.event),c(m.message,"error");a=!0,n("success"),t()}function x(m,p,v){cu(f,m,p,l(v)).dataset.action=m}x("hint","Hint",d),h.undo&&(f.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",x("undo","Undo",h.undo)),x("reset","Reset",h.reset),x("confirm",e==="recorder"?"Recover order":"Engage power",g),h.start()}var Pp={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},Lp={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function m_(){let i=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:n}){return i.has(n)?!1:(i.set(n,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=i.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:n,quarantined:s}=t;return{report:n,quarantined:s,count:i.size,text:n+" \xD7"+i.size+(s?" \xB7 quarantined":"")}}}}function g_(i,e){let{report:t,count:n,quarantined:s}=e;if(i==="late"){let r=n===1&&t==="A"&&s;return[r,r?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(i==="echo"){let r=n===1&&t==="B";return[r,r?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return n===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[n===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function Dp(i){if(typeof i!="string"||!Object.hasOwn(Pp,i))throw new RangeError("Unknown receiver drill");let e,t,n,s,r,o,a,l;function c(){return e=m_(),t=i,n=i==="held"?"A":"",s=i==="late",r=null,o=null,l="",i==="held"?a=["A still holds the only slot. Control has cleared B alone."]:i==="late"?(r={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),l="No reply",a=["B left as job 17. The radio fell silent."]),h()}function h(){let d=t==="done",[g,x]=d?g_(i,o):[!1,""];return{id:i,...Pp[i],slot:n?"Held by "+n:s?"Spent":"Free",inbox:o?.text??(i==="echo"?"Unknown":"Pending"),transit:r?r.report+" in flight":l||"Idle",entries:[...a],options:Lp[t].map(([m,p])=>({action:m,label:p})),finished:d,success:g,lesson:x}}function u(d,g){if(n&&n!==d){a.push(d+" cleared. No slot available."),o=e.read(),t="done";return}n="",s=!0,r={report:d,job:g},a.push(d+" released as job "+g+"."),t="flight"}function f(d){if(!Lp[t].some(([g])=>d===g))return h();switch(d){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":n="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":u("A",16);break;case"SEND_C":u("C",19);break;case"RECHECK":u("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),l="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":u("B",18);break;case"RETRY":u("B",17);break;case"RECEIVE":{let g=e.accept(r);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),r=null,l="Received",t="done";break}}return h()}return c(),{snapshot:h,act:f,reset:c}}var Up=["echo","held","late"],x_={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Rt(i,e,t=""){let n=document.createElement(i);return e&&(n.className="mission-"+e),n.textContent=t,n}function Np(i,e,t){let n=Rt("div","card");return n.append(Rt("span","label",i),Rt("strong","value",e),Rt("p","note",t)),n}function Fp({content:i,openPanel:e,journal:t,cue:n}){let s=new Map,r=new Set,o=new Map;function a(){s.clear(),r.clear(),o.clear()}function l(c){let h=c?Up:Up.slice(0,1);function u(x){e("Receiver drills",!0);let m=Rt("section","console");return m.dataset.practice="",m.append(Rt("span","label","Training channel  /  Fictional orders"),Rt("h3","title",x)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),i.append(m),m}function f(x,m,p,v=!1){let b=Rt("button",v?"primary":"button",x);return b.type="button",b.dataset.relay=m,b.addEventListener("click",()=>{i.contains(b)&&p()}),b}function d(){let x=u("On the other end of the line");x.append(Rt("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of h){let p=s.get(m)??Dp(m);s.set(m,p);let v=p.snapshot(),b=Rt("div","card"),y=r.has(m)?"Completed":v.finished?"Review":"Practice",E=f(v.title,"OPEN",()=>g(p));E.dataset.drill=m,b.append(Rt("span","label",y),Rt("p","",x_[m]),E),x.append(b)}c||x.append(Rt("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),x.append(f("Return to journal","JOURNAL",t))}function g(x){let m=x.snapshot(),p=u(m.title);p.append(Rt("p","note",m.brief));let v=Rt("div","pair"),b=Np("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");b.querySelector("strong").dataset.inbox="",v.append(Np("Launch slot",m.slot,m.transit),b);let y=Rt("p","",m.entries.at(-1));if(y.setAttribute("role","status"),p.append(v,y),m.finished){let L=Rt("div",m.success?"card":"alert");L.dataset.result=m.success?"safe":"review",L.append(Rt("strong","",m.success?"Crew protected":"Review the dispatch"),Rt("p","",m.lesson)),p.append(L)}let E=Rt("div","row");for(let{action:L,label:R}of m.options)E.append(f(R,L,()=>{let S=x.act(L);S.success&&r.add(m.id),n(S.finished?S.success?"success":"deny":S.transit.endsWith("in flight")&&S.transit!==m.transit?"send":"press"),g(x)},m.options.length===1));E.childElementCount&&p.append(E);let w=Rt("div","row");w.append(f(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),x.reset(),g(x)},m.finished),f("All drills","MENU",d)),p.append(w);let I=Rt("details","history");I.append(Rt("summary","","Dispatch record"));for(let L of m.entries)I.append(Rt("p","note",L));o.has(m.id)&&I.append(Rt("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(I)}d()}return{visit:l,reset:a}}var Bp={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},v_=["Early","Middle","Late"],y_=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],lu={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},Op={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function __(i,e,t){return t?i===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":i!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function kp(i=globalThis.SimGame){let e=new Map,t=new Set,n=new Set,s,r,o,a;function l(){e.clear(),t.clear(),n.clear(),s=o=a="",r=!1}l();function c(g,x,m,p=!1){e.set(g,{title:x,body:m,requiresResult:p})}function h(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&n.add(g),g){case"AFTERMATH":t.has("IGNORE")&&c("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":s=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",c("tape","Flight recorder",s);break;case"RECOVER":c("tape","Order recovered",n.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":n.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),s="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":s=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",c("power","Rover circuit",s);break;case"POWER":e.has("tape")&&h("RECOVER"),c("power","Backup power",n.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":n.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),s="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":c("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),s="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":c("key","Local latch",n.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),s="At Main, check which reports still have approval.";break}}function u(g,x){if(x.scene==="proof"&&x.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,s=Op[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,s=Op[a]):s="Choose one pair of receipts and one explanation.",c("filing","Archive review",s,!0);else if(x.scene==="contain"){let v=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");c("filing",v?"Filing corrected":"Receipts filed",v||"You matched both inboxes to the slot decisions at event five.",!0),s="Keep A on the deck. What does the next shift still need?"}}function f(g,x,m){if(x==="RESET")return l();if(!(!g||!m||g===m||typeof x!="string"))if(r=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(Bp,x)&&c("prediction","First prediction",Bp[x]);let{row:p,index:v}=m,b=v===i.last(p)&&i.lanes(m).every(y=>y.receipt!=="Pending");r=!b,s=__(p,v,b),b&&x==="STEP"&&c(p,v_[p]+" \xB7 checked",y_[p],!0)}else g.scene==="proof"&&x==="FILE"?u(g,m):m.scene==="proof"?s="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(lu,x)&&m.policy===x&&(t.add(x),c(x,"Rehearsal \xB7 "+lu[x][0],lu[x][1],!0),s=x==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function d(){let g=[];for(let[x,{title:m,body:p,requiresResult:v}]of e)r&&v?typeof x=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:s,entries:g,attempts:t.size}}return{transition:f,notice:h,summary:d,reset:l}}var Zs=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],bl=Zs.at(-1)[1];function Ml(i,e,t){let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)}function Ko(i,e,t){if(e===null)return Object.freeze({phase:"idle",run:i,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let n=0;for(;n+1<Zs.length&&e>=Zs[n+1][1];)n++;let[s,r,o]=Zs[n],a=n+1===Zs.length?1:(e-r)/(Zs[n+1][1]-r);return Object.freeze({phase:s,run:i,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Ml(e,1.2,4.4),beam:Ml(e,3.6,3.78)*(1-Ml(e,4.16,4.4)),fracture:Ml(e,4.4,bl)})}function Hp(i,e){let t=Ko(0,null,!1);function n(a){let l=a.phase!==t.phase;t=a,i(a),l&&e(a)}function s(){t.phase!=="idle"&&n(Ko(t.run,null,!1))}function r(a,l,c,h){a!==c&&(l==="IGNORE"&&a.scene==="contain"&&c.scene==="outcome"&&c.policy==="IGNORE"?t.phase==="idle"&&n(Ko(t.run+1,h?bl:0,!!h)):(c.scene!=="outcome"||c.policy!=="IGNORE")&&s())}function o(a,l){if(t.phase==="idle"||t.phase==="aftermath")return;if(l){n(Ko(t.run,bl,!0));return}if(!Number.isFinite(a)||a<=0)return;let c=Math.min(bl,t.elapsed+Math.min(.08,a)),h=Zs.find(([,u])=>Math.abs(c-u)<1e-10);n(Ko(t.run,h?h[1]:c,!1))}return{transition:r,advance:o,clear:s,snapshot:()=>t}}var zp=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ce=i=>document.getElementById(i),na=globalThis.SimGame,Pn=Ce("movie"),Wr=Ce("world"),Vn=Ce("panel"),mn=Ce("content"),It={x:0,z:3.35},Yt=new Set,hu=new V,M_=Object.entries(an),Ln,vt=na.initial(),Ut="title",Ct="",jo=!1,rn=0,Xr=0,on,ei,Qo,ea=!1,hs=[],Ks,Js=matchMedia("(pointer:coarse)").matches&&innerWidth<900,us=matchMedia("(prefers-reduced-motion: reduce)").matches,qi=!0,pu=!0,$o=0,$s=0,ds=!1,uu="",El=0;Ce("intro").textContent=Ru;var Yi=()=>Ut==="play"&&!Vn.open,Sl=xp(Wr,{active:Yi,use:$p,map:mu,guide:vu,pause:yu,journal:xu,look(i,e){rn=(rn+i)%(2*Math.PI),Xr=Math.max(-1.25,Math.min(1.25,Xr+e))}});function Ze(i,e,t=mn){let n=document.createElement(i);return n.textContent=e,t.append(n),n}function In(i,e,t=mn){let n=Ze("button",i,t);return n.type="button",n.addEventListener("click",e),n}var du=!1,at=bp(Pn,(i,e,t)=>{if(i&&!du&&hs.at(-1)?.text!==e){let n={name:i,text:e,key:t};hs.push(n),hs.length>40&&hs.shift();let s=Ce("transmissions");if(s){s.querySelector("summary span").textContent=String(hs.length);let r=s.querySelector("ol");r.prepend(qp(n)),r.childElementCount>40&&r.lastElementChild.remove()}}mn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let n of[Ce("radio"),Ce("comms")])n.replaceChildren(),n.classList.toggle("enemy",i==="Vesper"),n.hidden=!i,i&&(Ze("b",i,n),Ze("span",e,n));Ce("radio").setAttribute("aria-hidden",String(Vn.open))}),Ot=at.say,Gp=_l(),Si=kp(na),wl=Hp(i=>{Ln?.setIncursion?.(i),ds=!0},i=>{if(i.phase==="aftermath"){Si.notice("AFTERMATH");let e=mn.querySelector("[data-shift]");e&&Zp(e,Si.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:i}))}),Wp=Fp({content:mn,openPanel:fs,cue:at.cue,journal:()=>{Dn(),xu()}});function Xp(){qi=!qi,at.enable(qi);for(let i of document.querySelectorAll("[data-sound]"))i.textContent=qi?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(qi))}for(let i of document.querySelectorAll("[data-sound]"))i.setAttribute("aria-pressed","true"),i.onclick=Xp;function ta(){let[i,,,e]=Au(vt.scene,Ct,Yt),[t,n,s]=Iu(vt,Ct,i,Yt);on=i,Qo=e,at.context(Ct,Vn.open),Ce("hud").classList.toggle("danger",!!Ct),Ce("stage").textContent=t,Ce("goal").textContent=n,Ce("detail").textContent=s,Ce("journal").classList.toggle("has-logs",Yt.size>0),Ce("journal").setAttribute("aria-label","Log \xB7 "+Yt.size+" of 4 found"),su("port",!!Ct),su("starboard",!!Ct),Ln.configure(vt,na.lanes(vt),on,!!Ct),ds=!0,ia(),Ce("use").querySelector("span").textContent=Il(ei,on,Ct)}function ia(){let i=null,e=-1/0;for(let[t,n]of M_){if(!Yr(t,Ct)||n.lab&&It.z>-4.02)continue;let s=Math.hypot(n.x-It.x,n.z-It.z);if(s>1.52||!Rn(It,n))continue;let r=n.fx-It.x,o=n.fz-It.z,a=(-Math.sin(rn)*r-Math.cos(rn)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let l=a-s*.5;l>e&&(i=t,e=l)}ei!==i&&(ei=i,ei&&ei===on&&Ut==="play"&&at.arrive(Qo),Ce("use").hidden=!ei,Ce("hud").classList.toggle("in-reach",!!ei),Ce("use").querySelector("span").textContent=Il(ei,on,Ct))}function b_(){let i=Ce("marker");if(i.hidden=!on||on===ei,i.hidden)return;let e=an[on],t=e.fx-It.x,n=e.fz-It.z,s=Math.hypot(t,n),r=t*Math.cos(rn)-n*Math.sin(rn),o=t*Math.sin(rn)+n*Math.cos(rn)>=0;hu.set(e.fx,on==="main"?1.28:1.83,e.fz).project(Ln.camera);let a=o?r>=0?2:-2:hu.x,l=o?0:hu.y,c=a<-.79?"left":a>.79?"right":l>.6?"up":l<-.52?"down":"",h=s.toFixed(1)+" m",u=i.lastElementChild;u.textContent!==h&&(u.textContent=h),i.dataset.bearing!==c&&(i.dataset.bearing=c),i.classList.toggle("centered",!c&&Math.abs(a)<.09&&Math.abs(l)<.26);let f=Math.min(62,innerWidth*.18);i.style.left=Math.max(f,Math.min(innerWidth-f,(a+1)*.5*innerWidth))+"px",i.style.top=Math.max(.25,Math.min(.73,.5-.5*l))*innerHeight+"px"}function fs(i,e=!1){Sl.reset(),Ce("heading").textContent=i,mn.replaceChildren(),mn.classList.remove("journal"),Vn.classList.toggle("compact",!e),Ce("radio").setAttribute("aria-hidden","true"),Vn.open||Vn.showModal(),at.context(Ct,!0),Vn.scrollTop=0,Ce("heading").focus({preventScroll:!0})}function Dn(){Vn.open&&(Vn.close(),at.context(Ct,!1),mn.replaceChildren(),Ce("radio").setAttribute("aria-hidden","false"),Ut==="paused"&&(Ut="play",at.mode("play")),Wr.focus({preventScroll:!0}),$s=performance.now(),ds=!0)}Ce("close").onclick=Dn;Vn.addEventListener("cancel",i=>{i.preventDefault(),Dn()});function mu(){Yi()&&(fs("Deck map  /  "+Yt.size+" of 4 logs",!0),Cu(mn,{player:It,yaw:rn,target:on,near:ei,found:Yt,breach:Ct,jump:E_}))}function E_(i){if(!Object.hasOwn(an,i)||!Yr(i,Ct))return;let e=an[i];Rn(e,e)&&(It.x=e.x,It.z=e.z,rn=e.yaw,Xr=e.pitch,El=0,Ln.resetVega(It,rn),ia(),Dn(),at.cue("shutter"))}function gu(i=!1){Ze("h3",Rl.title),Ze("p",Rl.body),In("Play the window recording",at.memory),i&&at.memory()}function qp({name:i,text:e,key:t}){let n=document.createElement("li");Ze("b",i,n),Ze("p",e,n);let s=In("Replay",()=>{du=!0;try{Ot(t,i==="Vesper","",!0),n.setAttribute("aria-current","true")}finally{du=!1}},n);return s.dataset.speaker=i,s.setAttribute("aria-label","Replay "+i+" \xB7 "+e),n}function S_(){let i=Ze("details","");i.id="transmissions";let e=Ze("summary","Radio history",i);Ze("span",String(hs.length),e);let t=Ze("ol","",i);for(let n of hs)t.prepend(qp(n))}function Yp(){In("Receiver drills",()=>Wp.visit(vt.scene==="solved")).dataset.drills=""}function Zp(i,e){let t=i.querySelectorAll("p").length;for(let n of e.slice(t)){let s=Ze("p","",i);Ze("strong",n.title+" \xB7 ",s),s.append(n.body)}}function w_(){let{guidance:i,entries:e}=Si.summary();if(i&&Ze("p",i),!e.length)return;let t=Ze("details","");t.dataset.shift="",t.className="mission-history",Ze("summary","Decisions this shift",t),Zp(t,e)}function xu(){if(!Yi())return;fs("Engineer\u2019s log"),mn.classList.add("journal"),Ze("small","CURRENT ORDER"),Ze("h3",Ce("goal").textContent),Ze("p",Ce("detail").textContent),S_(),w_(),Yp();let i=Ze("small","FLIGHT RECORDINGS    /    "+Yt.size+" OF 4");i.className="log-divider";for(let[e,t]of Object.entries(Zi)){let n=Ze(Yt.has(e)?"details":"div","");n.className="entry";let s=Ze(Yt.has(e)?"summary":"span","",n);Ze("b",an[e].name,s),Ze("span",Yt.has(e)?t.title:"Unrecovered",s),Yt.has(e)&&Ze("p",t.body,n)}Yt.size===4&&vt.scene==="solved"&&gu(),In("Open deck map",()=>{Dn(),mu()}).className="prime"}function vu(){if(Yi()&&(Ot(Qo),on)){let i=an[on];rn=Math.atan2(It.x-i.fx,It.z-i.fz),Xr=-.04,ia()}}function yu(){if(!Yi())return;Ut="paused",at.stop(),fs("Shift paused"),Ze("h3","Engineer\u2019s field guide"),Ze("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),Ze("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let i=Ze("div","");i.className="row",In("Resume",Dn,i).className="prime";let e=In(qi?"Sound on":"Sound off",Xp,i);e.dataset.sound="",e.setAttribute("aria-pressed",String(qi)),In(Js?"Detail \xB7 Low":"Detail \xB7 High",t=>{Js=!Js,Ln.resize(Js),t.currentTarget.textContent=Js?"Detail \xB7 Low":"Detail \xB7 High"},i),In(us?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{us=!us,t.currentTarget.textContent=us?"Motion \xB7 Reduced":"Motion \xB7 Full"},i),In("Restart\u2026",Jp,i),Ep(mn,at),Ze("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Jp(){Ut="paused",at.stop(),fs("Restart shift?"),Ze("p","This clears the investigation and your flight logs.");let i=Ze("div","");i.className="row",In("Keep playing",Dn,i),In("Clear and return to title",()=>{Ut="title",at.mode(Ut),Dn(),hs.length=0,Gp.reset(),Si.reset(),Wp.reset(),wl.clear(),vt=na.initial(),Ct=uu="",jo=!1,Yt.clear(),Ce("hud").hidden=!0,Ce("title").hidden=!1,Ce("enter").focus()},i)}function _u(){Tp(mn,vt,T_,ea);let i=mn.querySelector('[data-action="ARCHIVE"]');i&&!ea&&(i.disabled=!0,Ze("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(i=>{ea=i===!0,Vn.open&&mn.querySelector(".mission-console[data-scene]")&&_u()}).catch(()=>{ea=!1});function T_(i){if(i==="EXPLORE"){Dn(),Yt.size===4&&(fs("Engineer\u2019s journal  /  Epilogue"),gu(!0));return}if(i==="RESET")return Jp();if(["ARCHIVE","CHECK","FILE"].includes(i)&&!ea)return;let e=vt;if(vt=na.step(e,i),e===vt)return;Si.transition(e,i,vt);let t=i==="ARCHIVE"||i==="FILE"&&vt.scene==="contain"&&!jo;if(t||at.transition(e,i,vt),t&&(Ct=i==="ARCHIVE"?"recorder":"rail"),ta(),wl.transition(e,i,vt,us),["ARCHIVE","CHECK","TRACE"].includes(i)||i==="FILE"&&vt.scene==="contain"){Dn(),Ct?(Ln.resetVega(It,rn),at.cue("lockdown"),Ot(Ct==="rail"?"trade":"lock",!0,Ct==="rail"?"intercom":"blocked")):Ot(Qo);return}_u();let n=vt.scene===e.scene;n||(Vn.scrollTop=0),vt.scene==="proof"&&vt.feedback?(mn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Ot(vt.pick==="BRIGHT"?"compare":"hint")):vt.scene==="trace"&&!n?Ot("trace"):vt.scene==="outcome"?Ot(i==="IGNORE"?"escaped":"halt",!0,"failed"):vt.scene==="solved"?Ot("end",!0,on?on==="rail"?"solved":Qo:"home"):n||(i==="USE"?Ot("practice"):i==="QUEUE"?Ot("timing"):i==="EXTRA"?Ot("extra",!0):Ot("clear"))}function Kp(){Ct="",ta(),Dn(),at.cue("unlock"),Ot(jo?"return":"override",!1,jo?"":"gate")}function A_(){Ot("rail",!0,"latch"),Ze("h3","One more passenger"),Ze("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),Ze("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let i=Ze("p","");i.setAttribute("role","status");let e=Ze("div","");e.className="row",In("Offer credential",()=>{Si.notice("OFFER"),i.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",at.cue("deny"),Ot("key")},e),In("Use the local latch",()=>{Si.notice("LATCH"),jo=!0,Kp()},e).dataset.action="REJECT"}function Vp(){Ks?.stop(),Ut="play",at.mode(Ut),Ce("hud").hidden=!1,Wr.focus({preventScroll:!0}),$s=performance.now(),ds=!0}function R_(){Dn(),Sl.reset(),Ot("clear"),at.stop();try{Ks??(Ks=gp(Ln.renderer,Ln.environment,at,Vp)),Ce("hud").hidden=!0,Ut="replay",Ks.start(),$s=performance.now()}catch(i){console.error("The simulator failed to start",i),Vp(),fs("Training offline"),Ze("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function $p(){if(!Yi())return;if(ia(),!ei)return vu();us||(Ln.interact(),El=performance.now()+950,ds=!0),at.cue("press");let i=ei,e=!Ct&&(i===on||i==="main"&&vt.scene==="solved")&&!Zi[i];if(fs(an[i].name,e),Ct&&i===Ct){if(i==="rail")return A_();i==="recorder"&&Ot("recorder",!0),Ip(mn,i,()=>{if(i==="rover")return Si.notice("POWER"),Kp();Si.notice("RECOVER"),Ct="rover",ta(),Dn(),Ot("power")},at.cue,{circuit:Gp,onEvent:Si.notice})}else if(e)_u(),vt.scene==="proof"?Ot("deceive",!0,"hint"):vt.scene==="deck"&&Ot("bargain",!0);else if(Zi[i]){let t=!Yt.has(i);if(Yt.add(i),ta(),Ze("h3",Zi[i].title),Ze("p",Zi[i].body),Ze("small","Engineer\u2019s journal  \xB7  "+Yt.size+" of 4 logs recovered"),i==="plane"){Ze("h3","Flight simulator"),Ze("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let n=In("Fly final approach",R_);n.className="prime",n.id="fly"}vt.scene==="solved"&&Yt.size===4?gu(t):t&&(i==="fuel"&&at.cue("buckle"),Ot(Yt.size===4?"complete":i==="rail"?"glass":"found"))}else Ze("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[i]),Ze("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Cl(vt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[i]),i==="archive"&&Yp(),on&&Ze("small","Next stop  /  "+an[on].name)}function jp(i){let e=Yi(),{dx:t,dz:n}=Sl.update(i,rn),s=It.x,r=It.z;cp(It,t,n);let o=i>0?Math.hypot(It.x-s,It.z-r)/i:0;e&&(ia(),o>.1&&(Ce("keys").hidden=!0)),e&&It.z>5&&!uu&&!Ct&&!at.talking()&&(uu="hangar",Ot("hangar")),at.tick(i,o),Ln.render($o,i,It,rn,Xr,o,!Ce("radio").classList.contains("enemy")&&at.talking(),us),b_(),ds=!1}function Qp(i){let e=Math.max(0,Math.min(.08,(i-$s)/1e3));$s=i,Ut==="play"&&pu&&!document.hidden&&wl.advance(e,us),Ut==="replay"&&!document.hidden&&($o+=e,Ks.frame($o,e)),Ut==="play"&&!document.hidden&&(Yi()||ds||i<El)&&($o+=e,jp(e)),requestAnimationFrame(Qp)}function em(){wl.clear(),Sl.reset(),Vn.open&&Dn(),Ks?.stop(),at.stop(),Ut="title",Ce("title").hidden=!1,Ce("hud").hidden=!0,Ce("enter").disabled=!0,Ce("watch").disabled=!0,Ce("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function tm(){if(!(Ut!=="title"&&Ut!=="film")){Pn.pause(),Ce("cinema").hidden=!0,Ut="loading",Ce("title").hidden=!1,Ce("status").textContent="Bringing the observatory online\u2026",Ce("enter").disabled=Ce("watch").disabled=!0,at.mode("title"),at.enable(qi),await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));try{Ln??(Ln=hp(Wr,Js)),It.x=rn=Xr=$o=El=0,It.z=3.35,ta(),Ln.resetVega(It,rn),Ut="play",jp(0),Ce("title").hidden=!0,Ce("hud").hidden=!1,Ce("keys").hidden=!1,Ce("status").textContent="",Ce("enter").disabled=Ce("watch").disabled=!1,$s=performance.now(),Wr.focus({preventScroll:!0}),at.mode("play"),Ot("welcome")}catch(i){console.error("Station startup failed",i),em()}}}function fu(){Ut==="film"&&(Ce("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function nm(){try{Pn.play()?.catch(i=>{i.name==="AbortError"&&Pn.paused||(Ce("hold").textContent="Resume",fu())})}catch{fu()}}Ce("watch").onclick=()=>{if(Ut==="title"){Ut="film",Ce("title").hidden=!0,Ce("cinema").hidden=!1,Ce("cc").textContent="",Ce("hold").focus(),at.mode("film"),at.enable(qi);try{Pn.currentTime=0}catch{}nm()}};Ce("hold").onclick=()=>Pn.paused?nm():Pn.pause();Pn.onplay=()=>{Ce("hold").textContent="Pause"};Pn.onpause=()=>{Ce("hold").textContent="Resume"};Pn.ontimeupdate=()=>{if(Ut!=="film")return;let i=Pn.currentTime;Ce("cc").textContent=zp.find(([e,t])=>i>=e&&i<t)?.[2]??""};Pn.onerror=fu;Pn.onended=tm;Ce("skip").onclick=Ce("enter").onclick=tm;Ce("guide").onclick=vu;Ce("use").onclick=$p;Ce("map").onclick=mu;Ce("journal").onclick=xu;Ce("pause").onclick=yu;Wr.addEventListener("webglcontextlost",em);window.addEventListener("blur",()=>{pu=!1});window.addEventListener("focus",()=>{pu=!0,$s=performance.now()});window.addEventListener("resize",()=>{Ln?.resize(Js),Ks?.resize(),ds=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ut==="film"?Pn.pause():Yi()&&yu())});window.addEventListener("pagehide",i=>{i.persisted||(at.stop(),Ks?.dispose(),Ln?.dispose())});requestAnimationFrame(Qp);})();
/*! For license information please see game.js.LEGAL.txt */
