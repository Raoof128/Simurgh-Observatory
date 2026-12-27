(()=>{var Vi=(n,e,t,i=0,s=-.17,r=1)=>({name:n,x:e,z:t,yaw:i,pitch:s,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*r}),mn={gate:Vi("Gate overlook",-4,-4.22),rail:Vi("Window rail",0,-6.1,0,.06),archive:Vi("Receiver archive",4,-4.22),recorder:Vi("Flight recorder",-5.75,-1,Math.PI/2),main:Vi("Main console",0,1.45,0,-.09,1.5),orrery:Vi("Orrery",5.75,-1,-Math.PI/2),fuel:Vi("Fuel pumps",-6,5,Math.PI),plane:Vi("Aircraft",0,5.4,Math.PI,.08),rover:Vi("Service rover",4.6,4.85,Math.PI)};function Ff(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(s=>!t.has(s));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function wo(n,e){return!e||mn[n].lab===(e==="rail")}var Nf="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",fs={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Sh={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Pm=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Lm=`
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
  </svg>`;function Os(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n.append(i),i}function Dm(n,e,t,i,s){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":s.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":fs[n]?"Flight log":mn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function Bf(n,{player:e,yaw:t,target:i,near:s,found:r,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Lm;let h=l.querySelector("svg");o&&Os(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",Pm.forEach(([v,m,p],M)=>{let{name:y,fx:g,fz:b}=mn[v],E=document.createElement("button");E.type="button",E.dataset.jump=v,E.disabled=!wo(v,o);let C=E.disabled?"sealed":v===i?"target":v===s?"here":"";E.className=(m<0?"port ":"starboard ")+C,E.style.top=(p+9)/24*100+"%";let A=document.createElement("span");A.textContent=String(M+1).padStart(2,"0"),A.setAttribute("aria-hidden","true");let S=document.createElement("small");S.textContent=Dm(v,E.disabled,i,s,r),E.append(A,y,S),E.addEventListener("click",()=>a(v)),u.append(E);let _=Os(h,"g",{class:"chart-pin "+C}),w=m*Math.max(2,8.85-Math.abs(p-b));Os(_,"path",{class:"chart-leader",d:`M${g} ${b}H${w}L${m*8.85} ${p}H${m*10.4}`}),Os(_,"circle",{cx:g,cy:b,r:.65}),Os(_,"text",{x:g,y:b+.24,"text-anchor":"middle"}).textContent=M+1,E.disabled||(Os(_,"circle",{cx:g,cy:b,r:1.18,fill:"transparent",stroke:"none"}),_.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>_.classList.add("lit"),E.onblur=E.onpointerleave=()=>_.classList.remove("lit"))}),Os(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let f=document.createElement("span");f.textContent="You";let x=document.createElement("span");x.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(x.className="sealed"),d.append(f,x),c.append(l,u,d),n.replaceChildren(c)}function Of(n,e,t,i){let s=(r,o,a)=>[r+"   /   "+mn[t].name,o,a];if(e==="recorder")return s("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return s("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return s("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return s("04","Predict the delivery","Which gate will make room for report B?");case"trace":return s("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return s("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return s("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?s("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return s("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return s("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return s("01","Check the timing","Try cancelling A before and after release.")}}function Th(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":mn[n].name:""}var fd=0,hu=1,dd=2;var ca=1,pd=2,Ui=3,$i=0,ln=1,sn=2,Qi=0,Ws=1,la=2,uu=3,fu=4,Oc=5,Ms=100,md=101,gd=102,xd=103,vd=104,yd=200,_d=201,zc=202,Md=203,fc=204,dc=205,bd=206,Ed=207,Hc=208,wd=209,Sd=210,Td=211,Ad=212,Rd=213,Cd=214,kc=0,Vc=1,Gc=2,Xs=3,Wc=4,Xc=5,qc=6,Yc=7,Zc=0,Id=1,Pd=2,es=0,Ld=1,Dd=2,Ud=3,Fd=4,Nd=5,$c=6,Bd=7;var du=300,nr=301,ir=302,Jc=303,Kc=304,ha=306,Ut=1e3,_s=1001,pc=1002,zn=1003,Od=1004;var ua=1005;var Mt=1006,jc=1007;var Pt=1008;var jn=1009,pu=1010,mu=1011,Jr=1012,Qc=1013,ws=1014,wi=1015,Fi=1016,el=1017,tl=1018,Kr=1020,gu=35902,xu=35899,vu=1021,yu=1022,ci=1023,zr=1026,jr=1027,nl=1028,il=1029,Ss=1030,sl=1031;var rl=1033,fa=33776,da=33777,pa=33778,ma=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,vl=37813,yl=37814,_l=37815,Ml=37816,bl=37817,El=37818,wl=37819,Sl=37820,Tl=37821,Al=36492,Rl=36494,Cl=36495,Il=36283,Pl=36284,Ll=36285,Dl=36286;var Bo=2300,mc=2301,uc=2302,Qh=2400,eu=2401,tu=2402;var zd=3200,_u=3201;var Ul=0,Hd=1,ts="",It="srgb",qs="srgb-linear",Oo="linear",vt="srgb";var Gs=7680;var nu=519,kd=512,Vd=513,Gd=514,Mu=515,Wd=516,Xd=517,qd=518,Yd=519,iu=35044,ga=35048;var bu="300 es",_i=2e3,zo=2001;var Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,Do=Math.PI/180,Hr=180/Math.PI;function sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Eu(n,e){return(n%e+e)%e}function Um(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Fm(n,e,t){return n!==e?(t-n)/(e-n):0}function Uo(n,e,t){return(1-t)*n+t*e}function Nm(n,e,t,i){return Uo(n,e,1-Math.exp(-t*i))}function Bm(n,e=1){return e-Math.abs(Eu(n,e*2)-e)}function Om(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function zm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function km(n,e){return n+Math.random()*(e-n)}function Vm(n){return n*(.5-Math.random())}function Gm(n){n!==void 0&&(zf=n);let e=zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wm(n){return n*Do}function Xm(n){return n*Hr}function qm(n){return(n&n-1)===0&&n!==0}function Ym(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $m(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Br(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Qe={DEG2RAD:Do,RAD2DEG:Hr,generateUUID:sr,clamp:ht,euclideanModulo:Eu,mapLinear:Um,inverseLerp:Fm,lerp:Uo,damp:Nm,pingpong:Bm,smoothstep:Om,smootherstep:zm,randInt:Hm,randFloat:km,randFloatSpread:Vm,seededRandom:Gm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Zm,setQuaternionFromProperEuler:$m,normalize:Rn,denormalize:Br},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==x){let m=1-a,p=c*d+l*f+h*x+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,p*M);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let g=a*M;if(c=c*m+d*g,l=l*m+f*g,h=h*m+x*g,u=u*m+v*g,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new V,Hf=new an,rt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],g=s[7],b=s[2],E=s[5],C=s[8];return r[0]=o*v+a*M+c*b,r[3]=o*m+a*y+c*E,r[6]=o*p+a*g+c*C,r[1]=l*v+h*M+u*b,r[4]=l*m+h*y+u*E,r[7]=l*p+h*g+u*C,r[2]=d*v+f*M+x*b,r[5]=d*m+f*y+x*E,r[8]=d*p+f*g+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rh.makeScale(e,t)),this}rotate(e){return this.premultiply(Rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rh=new rt;function wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zd(){let n=Ho("canvas");return n.style.display="block",n}var kf={};function kr(n){n in kf||(kf[n]=!0,console.warn(n))}function $d(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jm(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:e,whitePoint:i,transfer:Oo,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var pt=Jm();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=Ho("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Km=0,Vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ch(s[o].image)):r.push(Ch(s[o]))}else r=Ch(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jm=0,Ih=new V,Cn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_s,s=_s,r=Mt,o=Pt,a=ci,c=jn,l=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=sr(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ut:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ut:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=du;Cn.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,g=(f+1)/2,b=(p+1)/2,E=(h+d)/4,C=(u+v)/4,A=(x+m)/4;return y>g&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=C/i):g>b?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=E/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=C/r,s=A/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Cn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Go=class extends $t{constructor(e=1,t=1,i=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Vo(null,e,t,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Pi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Wa.subVectors(this.max,So),Sr.subVectors(e.a,So),Tr.subVectors(e.b,So),Ar.subVectors(e.c,So),ds.subVectors(Tr,Sr),ps.subVectors(Ar,Tr),zs.subVectors(Sr,Ar);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-zs.z,zs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,zs.z,0,-zs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-zs.y,zs.x,0];return!Ph(t,Sr,Tr,Ar,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Ph(t,Sr,Tr,Ar,Wa))?!1:(Xa.crossVectors(ds,ps),t=[Xa.x,Xa.y,Xa.z],Ph(t,Sr,Tr,Ar,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new V,new V,new V,new V,new V,new V,new V,new V],xi=new V,Ga=new Pi,Sr=new V,Tr=new V,Ar=new V,ds=new V,ps=new V,zs=new V,So=new V,Wa=new V,Xa=new V,Hs=new V;function Ph(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hs.fromArray(n,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=e.dot(Hs),l=t.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qm=new Pi,To=new V,Lh=new V,Li=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Lh)),this.expandByPoint(To.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wi=new V,Dh=new V,qa=new V,ms=new V,Uh=new V,Ya=new V,Fh=new V,vc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dh.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(Dh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=ms.dot(this.direction),c=-ms.dot(qa),l=ms.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dh).addScaledVector(qa,d),f}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,s,r){Uh.subVectors(t,e),Ya.subVectors(i,e),Fh.crossVectors(Uh,Ya);let o=this.direction.dot(Fh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,e);let c=a*this.direction.dot(Ya.crossVectors(ms,Ya));if(c<0)return null;let l=a*this.direction.dot(Uh.cross(ms));if(l<0||c+l>o)return null;let h=-a*ms.dot(Fh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,x,v,m)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,x,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,v=l*u;t[0]=d+v*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e1,e,t1)}lookAt(e,t,i){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),gs.crossVectors(i,Yn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),gs.crossVectors(i,Yn)),gs.normalize(),Za.crossVectors(Yn,gs),s[0]=gs.x,s[4]=Za.x,s[8]=Yn.x,s[1]=gs.y,s[5]=Za.y,s[9]=Yn.y,s[2]=gs.z,s[6]=Za.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],v=i[6],m=i[10],p=i[14],M=i[3],y=i[7],g=i[11],b=i[15],E=s[0],C=s[4],A=s[8],S=s[12],_=s[1],w=s[5],T=s[9],R=s[13],P=s[2],D=s[6],B=s[10],H=s[14],L=s[3],z=s[7],U=s[11],k=s[15];return r[0]=o*E+a*_+c*P+l*L,r[4]=o*C+a*w+c*D+l*z,r[8]=o*A+a*T+c*B+l*U,r[12]=o*S+a*R+c*H+l*k,r[1]=h*E+u*_+d*P+f*L,r[5]=h*C+u*w+d*D+f*z,r[9]=h*A+u*T+d*B+f*U,r[13]=h*S+u*R+d*H+f*k,r[2]=x*E+v*_+m*P+p*L,r[6]=x*C+v*w+m*D+p*z,r[10]=x*A+v*T+m*B+p*U,r[14]=x*S+v*R+m*H+p*k,r[3]=M*E+y*_+g*P+b*L,r[7]=M*C+y*w+g*D+b*z,r[11]=M*A+y*T+g*B+b*U,r[15]=M*S+y*R+g*H+b*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],v=e[7],m=e[11],p=e[15];return x*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+v*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],v=e[13],m=e[14],p=e[15],M=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,y=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,g=h*v*l-x*u*l+x*a*f-o*v*f-h*a*p+o*u*p,b=x*u*c-h*v*c-x*a*d+o*v*d+h*a*m-o*u*m,E=t*M+i*y+s*g+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=M*C,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*C,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*C,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*C,e[4]=y*C,e[5]=(h*m*r-x*d*r+x*s*f-t*m*f-h*s*p+t*d*p)*C,e[6]=(x*c*r-o*m*r-x*s*l+t*m*l+o*s*p-t*c*p)*C,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*C,e[8]=g*C,e[9]=(x*u*r-h*v*r-x*i*f+t*v*f+h*i*p-t*u*p)*C,e[10]=(o*v*r-x*a*r+x*i*l-t*v*l-o*i*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*C,e[12]=b*C,e[13]=(h*v*s-x*u*s+x*i*d-t*v*d-h*i*m+t*u*m)*C,e[14]=(x*a*s-o*v*s-x*i*c+t*v*c+o*i*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,v=o*h,m=o*u,p=a*u,M=c*l,y=c*h,g=c*u,b=i.x,E=i.y,C=i.z;return s[0]=(1-(v+p))*b,s[1]=(f+g)*b,s[2]=(x-y)*b,s[3]=0,s[4]=(f-g)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(x+y)*C,s[9]=(m-M)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],vi.copy(this);let l=1/r,h=1/o,u=1/a;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=_i,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),x,v;if(c)x=r/(o-r),v=o*r/(o-r);else if(a===_i)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===zo)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=_i,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),x,v;if(c)x=1/(o-r),v=o/(o-r);else if(a===_i)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===zo)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rr=new V,vi=new Ge,e1=new V(0,0,0),t1=new V(1,1,1),gs=new V,Za=new V,Yn=new V,Wf=new Ge,Xf=new an,vn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},n1=0,qf=new V,Cr=new an,Xi=new Ge,$a=new V,Ao=new V,i1=new V,s1=new an,Yf=new V(1,0,0),Zf=new V(0,1,0),$f=new V(0,0,1),Jf={type:"added"},r1={type:"removed"},Ir={type:"childadded",child:null},Nh={type:"childremoved",child:null},nn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new vn,i=new an,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new rt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return qf.copy(e).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$a.copy(e):$a.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ao,$a,this.up):Xi.lookAt($a,Ao,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r1),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,i1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,s1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};nn.DEFAULT_UP=new V(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new V,qi=new V,Bh=new V,Yi=new V,Pr=new V,Lr=new V,Kf=new V,Oh=new V,zh=new V,Hh=new V,kh=new lt,Vh=new lt,Gh=new lt,ys=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yi.subVectors(s,t),qi.subVectors(i,t),Bh.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(qi),c=yi.dot(Bh),l=qi.dot(qi),h=qi.dot(Bh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return kh.setScalar(0),Vh.setScalar(0),Gh.setScalar(0),kh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,i),Gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Gh,r.z),o}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),qi.subVectors(e,t),yi.cross(qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),yi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,i),Lr.subVectors(r,i),Oh.subVectors(e,i);let c=Pr.dot(Oh),l=Lr.dot(Oh);if(c<=0&&l<=0)return t.copy(i);zh.subVectors(e,s);let h=Pr.dot(zh),u=Lr.dot(zh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Pr,o);Hh.subVectors(e,r);let f=Pr.dot(Hh),x=Lr.dot(Hh);if(x>=0&&f<=x)return t.copy(r);let v=f*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(Lr,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Kf.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(Kf,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=Eu(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Wh(o,r,e+1/3),this.g=Wh(o,r,e),this.b=Wh(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=Jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return pt.workingToColorSpace(xn.copy(this),e),Math.round(ht(xn.r*255,0,255))*65536+Math.round(ht(xn.g*255,0,255))*256+Math.round(ht(xn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=It){pt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Ja);let i=Uo(xs.h,Ja.h,t),s=Uo(xs.s,Ja.s,t),r=Uo(xs.l,Ja.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ue;Ue.NAMES=Jd;var o1=0,Ki=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=Ws,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==dc&&(i.blendDst=this.blendDst),this.blendEquation!==Ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new V,Ka=new _e,a1=0,nt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Br(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Br(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Br(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Br(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),s=Rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),i=Rn(i,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==iu&&(e.usage=this.usage),e}};var Xo=class extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qo=class extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},c1=0,ri=new Ge,Xh=new nn,Dr=new V,Zn=new Pi,Ro=new Pi,tn=new V,it=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wu(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Xh.lookAt(e),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Zn.min,Ro.min),Zn.expandByPoint(tn),tn.addVectors(Zn.max,Ro.max),Zn.expandByPoint(tn)):(Zn.expandByPoint(Ro.min),Zn.expandByPoint(Ro.max))}Zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(e,l),tn.add(Dr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new V,c[A]=new V;let l=new V,h=new V,u=new V,d=new _e,f=new _e,x=new _e,v=new V,m=new V;function p(A,S,_){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),x.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(w),a[A].add(v),a[S].add(v),a[_].add(v),c[A].add(m),c[S].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,S=M.length;A<S;++A){let _=M[A],w=_.start,T=_.count;for(let R=w,P=w+T;R<P;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new V,g=new V,b=new V,E=new V;function C(A){b.fromBufferAttribute(s,A),E.copy(b);let S=a[A];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),g.crossVectors(E,S);let w=g.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,w)}for(let A=0,S=M.length;A<S;++A){let _=M[A],w=_.start,T=_.count;for(let R=w,P=w+T;R<P;R+=3)C(e.getX(R+0)),C(e.getX(R+1)),C(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jf=new Ge,ks=new vc,ja=new Li,Qf=new V,Qa=new V,ec=new V,tc=new V,qh=new V,nc=new V,ed=new V,ic=new V,ke=class extends nn{constructor(e=new it,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(qh.fromBufferAttribute(u,e),o?nc.addScaledVector(qh,h):nc.addScaledVector(qh.sub(t),h))}t.add(nc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(ja.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ja,Qf)===null||ks.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&(jf.copy(r).invert(),ks.copy(e.ray).applyMatrix4(jf),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let g=M,b=y;g<b;g+=3){let E=a.getX(g),C=a.getX(g+1),A=a.getX(g+2);s=sc(this,p,e,i,l,h,u,E,C,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),g=a.getX(m+2);s=sc(this,o,e,i,l,h,u,M,y,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let g=M,b=y;g<b;g+=3){let E=g,C=g+1,A=g+2;s=sc(this,p,e,i,l,h,u,E,C,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let M=m,y=m+1,g=m+2;s=sc(this,o,e,i,l,h,u,M,y,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function l1(n,e,t,i,s,r,o,a){let c;if(e.side===ln?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===$i,a),c===null)return null;ic.copy(a),ic.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ic);return l<t.near||l>t.far?null:{distance:l,point:ic.clone(),object:n}}function sc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Qa),n.getVertexPosition(c,ec),n.getVertexPosition(l,tc);let h=l1(n,e,t,i,Qa,ec,tc,ed);if(h){let u=new V;ys.getBarycoord(ed,Qa,ec,tc,u),s&&(h.uv=ys.getInterpolatedAttribute(s,a,c,l,u,new _e)),r&&(h.uv1=ys.getInterpolatedAttribute(r,a,c,l,u,new _e)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};ys.getNormal(Qa,ec,tc,d.normal),h.face=d,h.barycoord=u}return h}var ct=class n extends it{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function x(v,m,p,M,y,g,b,E,C,A,S){let _=g/C,w=b/A,T=g/2,R=b/2,P=E/2,D=C+1,B=A+1,H=0,L=0,z=new V;for(let U=0;U<B;U++){let k=U*w-R;for(let j=0;j<D;j++){let $=j*_-T;z[v]=$*M,z[m]=k*y,z[p]=P,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[p]=E>0?1:-1,h.push(z.x,z.y,z.z),u.push(j/C),u.push(1-U/A),H+=1}}for(let U=0;U<A;U++)for(let k=0;k<C;k++){let j=d+k+D*U,$=d+k+D*(U+1),ie=d+(k+1)+D*(U+1),ce=d+(k+1)+D*U;c.push(j,$,ce),c.push($,ie,ce),L+=6}a.addGroup(f,L,S),f+=L,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=rr(n[t]);for(let s in i)e[s]=i[s]}return e}function h1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Su(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Fl={clone:rr,merge:Mn},u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=f1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=h1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ys=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new V,td=new _e,nd=new _e,Gt=class extends Ys{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Fr=1,yc=class extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let o=new Gt(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let c=new Gt(Ur,Fr,e,t);c.layers=this.layers,this.add(c);let l=new Gt(Ur,Fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Yo=class extends Cn{constructor(e=[],t=nr,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Qi});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===Pt&&(t.minFilter=Mt),new yc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ft=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},d1={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Mi=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jt=class extends Cn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=zn,h=zn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Ge,id=new Ge,rc=[],sd=new Pi,p1=new Ge,Co=new ke,Io=new Li,Zs=class extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,p1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),sd.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),Io.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(i),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),id.multiplyMatrices(i,Nr),Co.matrixWorld=id,Co.raycast(e,rc);for(let o=0,a=rc.length;o<a;o++){let c=rc[o];c.instanceId=r,c.object=this,t.push(c)}rc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jt(new Float32Array(s*this.count),s,this.count,nl,wi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yh=new V,m1=new V,g1=new rt,oi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yh.subVectors(i,t).cross(m1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||g1.getNormalMatrix(e),s=this.coplanarPoint(Yh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Li,x1=new _e(.5,.5),oc=new V,Xr=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],v=r[9],m=r[10],p=r[11],M=r[12],y=r[13],g=r[14],b=r[15];if(s[0].setComponents(l-o,f-h,p-x,b-M).normalize(),s[1].setComponents(l+o,f+h,p+x,b+M).normalize(),s[2].setComponents(l+a,f+u,p+v,b+y).normalize(),s[3].setComponents(l-a,f-u,p-v,b-y).normalize(),i)s[4].setComponents(c,d,m,g).normalize(),s[5].setComponents(l-c,f-d,p-m,b-g).normalize();else if(s[4].setComponents(l-c,f-d,p-m,b-g).normalize(),t===_i)s[5].setComponents(l+c,f+d,p+m,b+g).normalize();else if(t===zo)s[5].setComponents(c,d,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=x1.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(oc.x=s.normal.x>0?e.max.x:e.min.x,oc.y=s.normal.y>0?e.max.y:e.min.y,oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $n=class extends Cn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zo=class extends Cn{constructor(e,t,i=ws,s,r,o,a=zn,c=zn,l,h=zr,u=1){if(h!==zr&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$o=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jo=class n extends it{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,x=i*2+r,v=s+1,m=new V,p=new V;for(let M=0;M<=x;M++){let y=0,g=0,b=0,E=0;if(M<=i){let S=M/i,_=S*Math.PI/2;g=-h-e*Math.cos(_),b=e*Math.sin(_),E=-e*Math.cos(_),y=S*u}else if(M<=i+r){let S=(M-i)/r;g=-h+S*t,b=e,E=0,y=u+S*d}else{let S=(M-i-r)/i,_=S*Math.PI/2;g=h+e*Math.sin(_),b=e*Math.cos(_),E=e*Math.sin(_),y=u+d+S*u}let C=Math.max(0,Math.min(1,y/f)),A=0;M===0?A=.5/s:M===x&&(A=-.5/s);for(let S=0;S<=s;S++){let _=S/s,w=_*Math.PI*2,T=Math.sin(w),R=Math.cos(w);p.x=-b*R,p.y=g,p.z=b*T,a.push(p.x,p.y,p.z),m.set(-b*R,E,b*T),m.normalize(),c.push(m.x,m.y,m.z),l.push(_+A,C)}if(M>0){let S=(M-1)*v;for(let _=0;_<s;_++){let w=S+_,T=S+_+1,R=M*v+_,P=M*v+_+1;o.push(w,T,R),o.push(T,P,R)}}}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ji=class n extends it{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,h=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class n extends it{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,v=[],m=i/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function M(){let g=new V,b=new V,E=0,C=(t-e)/i;for(let A=0;A<=r;A++){let S=[],_=A/r,w=_*(t-e)+e;for(let T=0;T<=s;T++){let R=T/s,P=R*c+a,D=Math.sin(P),B=Math.cos(P);b.x=w*D,b.y=-_*i+m,b.z=w*B,u.push(b.x,b.y,b.z),g.set(D,C,B).normalize(),d.push(g.x,g.y,g.z),f.push(R,1-_),S.push(x++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let _=v[S][A],w=v[S+1][A],T=v[S+1][A+1],R=v[S][A+1];(e>0||S!==0)&&(h.push(_,w,R),E+=3),(t>0||S!==r-1)&&(h.push(w,T,R),E+=3)}l.addGroup(p,E,0),p+=E}function y(g){let b=x,E=new _e,C=new V,A=0,S=g===!0?e:t,_=g===!0?1:-1;for(let T=1;T<=s;T++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),x++;let w=x;for(let T=0;T<=s;T++){let P=T/s*c+a,D=Math.cos(P),B=Math.sin(P);C.x=S*B,C.y=m*_,C.z=S*D,u.push(C.x,C.y,C.z),d.push(0,_,0),E.x=D*.5+.5,E.y=B*.5*_+.5,f.push(E.x,E.y),x++}for(let T=0;T<s;T++){let R=b+T,P=w+T;g===!0?h.push(P,P+1,R):h.push(P+1,P,R),A+=3}l.addGroup(p,A,g===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mc=class n extends it{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new V,g=new V,b=new V;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],g),f(t[E+2],b),c(y,g,b,M)}function c(M,y,g,b){let E=b+1,C=[];for(let A=0;A<=E;A++){C[A]=[];let S=M.clone().lerp(g,A/E),_=y.clone().lerp(g,A/E),w=E-A;for(let T=0;T<=w;T++)T===0&&A===E?C[A][T]=S:C[A][T]=S.clone().lerp(_,T/w)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){let _=Math.floor(S/2);S%2===0?(d(C[A][_+1]),d(C[A+1][_]),d(C[A][_])):(d(C[A][_+1]),d(C[A+1][_+1]),d(C[A+1][_]))}}function l(M){let y=new V;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(M),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let M=new V;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let g=m(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;o.push(g,1-b)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],g=o[M+2],b=o[M+4],E=Math.max(y,g,b),C=Math.min(y,g,b);E>.9&&C<.1&&(y<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){let g=M*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function x(){let M=new V,y=new V,g=new V,b=new V,E=new _e,C=new _e,A=new _e;for(let S=0,_=0;S<r.length;S+=9,_+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),E.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),b.copy(M).add(y).add(g).divideScalar(3);let w=m(b);v(E,_+0,M,w),v(C,_+2,y,w),v(A,_+4,g,w)}}function v(M,y,g,b){b<0&&M.x===1&&(o[y]=M.x-1),g.x===0&&g.z===0&&(o[y]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new _e:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],r=[],o=[],a=new V,c=new Ge;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qr=class extends In{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yr=class extends qr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ac=new V,Zh=new Tu,$h=new Tu,Jh=new Tu,Hn=class extends In{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ac.subVectors(s[0],s[1]).add(s[0]),l=ac);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ac),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Zh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,v,m),$h.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,v,m),Jh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),$h.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Zh.calc(c),$h.calc(c),Jh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function v1(n,e){let t=1-n;return t*t*e}function y1(n,e){return 2*(1-n)*n*e}function _1(n,e){return n*n*e}function Fo(n,e,t,i){return v1(n,e)+y1(n,t)+_1(n,i)}function M1(n,e){let t=1-n;return t*t*t*e}function b1(n,e){let t=1-n;return 3*t*t*n*e}function E1(n,e){return 3*(1-n)*n*n*e}function w1(n,e){return n*n*n*e}function No(n,e,t,i,s){return M1(n,e)+b1(n,t)+E1(n,i)+w1(n,s)}var Ko=class extends In{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends In{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends In{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends In{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends In{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends In{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y),Fo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(rd(a,c.x,l.x,h.x,u.x),rd(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:Yr,CatmullRomCurve3:Hn,CubicBezierCurve:Ko,CubicBezierCurve3:bc,EllipseCurve:qr,LineCurve:jo,LineCurve3:Ec,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:ea,SplineCurve:$s}),Sc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new wc[s.type]().fromJSON(s))}return this}},yn=class extends Sc{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new jo(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Qo(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ko(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $s(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new qr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gt=class extends yn{constructor(e){super(e),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new yn().fromJSON(s))}return this}};function S1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Kd(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=I1(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],x=n[d+1];f<a&&(a=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ta(r,o,t,a,c,l,0),o}function Kd(n,e,t,i,s){let r;if(s===k1(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=od(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=od(o/i|0,n[o],n[o+1],r);return r&&Zr(r,r.next)&&(ia(r),r=r.next),r}function Js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Zr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ta(n,e,t,i,s,r,o){if(!n)return;!o&&r&&F1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?A1(n,i,s,r):T1(n)){e.push(c.i,n.i,l.i),ia(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=R1(Js(n),e),ta(n,e,t,i,s,r,2)):o===2&&C1(n,e,t,i,s,r):ta(Js(n),e,t,i,s,r,1);break}}}function T1(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Lo(s,a,r,c,o,l,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function A1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),x=Math.min(h,u,d),v=Math.max(a,c,l),m=Math.max(h,u,d),p=su(f,x,e,t,i),M=su(v,m,e,t,i),y=n.prevZ,g=n.nextZ;for(;y&&y.z>=p&&g&&g.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Lo(a,h,c,u,l,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=f&&g.x<=v&&g.y>=x&&g.y<=m&&g!==s&&g!==o&&Lo(a,h,c,u,l,d,g.x,g.y)&&Ot(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Lo(a,h,c,u,l,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=M;){if(g.x>=f&&g.x<=v&&g.y>=x&&g.y<=m&&g!==s&&g!==o&&Lo(a,h,c,u,l,d,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function R1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Zr(i,s)&&Qd(i,t,t.next,s)&&na(i,s)&&na(s,i)&&(e.push(i.i,t.i,s.i),ia(t),ia(t.next),t=n=s),t=t.next}while(t!==n);return Js(t)}function C1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O1(o,a)){let c=ep(o,a);o=Js(o,o.next),c=Js(c,c.next),ta(o,e,t,i,s,r,0),ta(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function I1(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Kd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(B1(l))}s.sort(P1);for(let r=0;r<s.length;r++)t=L1(s[r],t);return t}function P1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function L1(n,e){let t=D1(n,e);if(!t)return e;let i=ep(t,n);return Js(i,i.next),Js(t,t.next)}function D1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Zr(n,t))return t;do{if(Zr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&jd(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);na(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&U1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function U1(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function F1(n,e,t,i){let s=n;do s.z===0&&(s.z=su(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,N1(s)}function N1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function su(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function B1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jd(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Lo(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&jd(n,e,t,i,s,r,o,a)}function O1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!z1(n,e)&&(na(n,e)&&na(e,n)&&H1(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Zr(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Zr(n,e){return n.x===e.x&&n.y===e.y}function Qd(n,e,t,i){let s=lc(Ot(n,e,t)),r=lc(Ot(n,e,i)),o=lc(Ot(t,i,n)),a=lc(Ot(t,i,e));return!!(s!==r&&o!==a||s===0&&cc(n,t,e)||r===0&&cc(n,i,e)||o===0&&cc(t,n,i)||a===0&&cc(t,e,i))}function cc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lc(n){return n>0?1:n<0?-1:0}function z1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function na(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function H1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ep(n,e){let t=ru(n.i,n.x,n.y),i=ru(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function od(n,e,t,i){let s=ru(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ia(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ru(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function k1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ou=class{static triangulate(e,t,i=2){return S1(e,t,i)}},ai=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ad(e),cd(i,e);let o=e.length;t.forEach(ad);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,cd(i,t[c]);let a=ou.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ad(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _n=class n extends it{constructor(e=new gt([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:V1,y,g=!1,b,E,C,A;p&&(y=p.getSpacedPoints(h),g=!0,d=!1,b=p.computeFrenetFrames(h,!1),E=new V,C=new V,A=new V),d||(m=0,f=0,x=0,v=0);let S=a.extractPoints(l),_=S.shape,w=S.holes;if(!ai.isClockWise(_)){_=_.reverse();for(let W=0,Z=w.length;W<Z;W++){let se=w[W];ai.isClockWise(se)&&(w[W]=se.reverse())}}function R(W){let se=10000000000000001e-36,K=W[0];for(let oe=1;oe<=W.length;oe++){let he=oe%W.length,fe=W[he],ye=fe.x-K.x,Ae=fe.y-K.y,F=ye*ye+Ae*Ae,I=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(K.x),Math.abs(K.y)),G=se*I*I;if(F<=G){W.splice(he,1),oe--;continue}K=fe}}R(_),w.forEach(R);let P=w.length,D=_;for(let W=0;W<P;W++){let Z=w[W];_=_.concat(Z)}function B(W,Z,se){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Z,se)}let H=_.length;function L(W,Z,se){let K,oe,he,fe=W.x-Z.x,ye=W.y-Z.y,Ae=se.x-W.x,F=se.y-W.y,I=fe*fe+ye*ye,G=fe*F-ye*Ae;if(Math.abs(G)>Number.EPSILON){let J=Math.sqrt(I),le=Math.sqrt(Ae*Ae+F*F),X=Z.x-ye/J,me=Z.y+fe/J,ue=se.x-F/le,ne=se.y+Ae/le,te=((ue-X)*F-(ne-me)*Ae)/(fe*F-ye*Ae);K=X+fe*te-W.x,oe=me+ye*te-W.y;let ee=K*K+oe*oe;if(ee<=2)return new _e(K,oe);he=Math.sqrt(ee/2)}else{let J=!1;fe>Number.EPSILON?Ae>Number.EPSILON&&(J=!0):fe<-Number.EPSILON?Ae<-Number.EPSILON&&(J=!0):Math.sign(ye)===Math.sign(F)&&(J=!0),J?(K=-ye,oe=fe,he=Math.sqrt(I)):(K=fe,oe=ye,he=Math.sqrt(I/2))}return new _e(K/he,oe/he)}let z=[];for(let W=0,Z=D.length,se=Z-1,K=W+1;W<Z;W++,se++,K++)se===Z&&(se=0),K===Z&&(K=0),z[W]=L(D[W],D[se],D[K]);let U=[],k,j=z.concat();for(let W=0,Z=P;W<Z;W++){let se=w[W];k=[];for(let K=0,oe=se.length,he=oe-1,fe=K+1;K<oe;K++,he++,fe++)he===oe&&(he=0),fe===oe&&(fe=0),k[K]=L(se[K],se[he],se[fe]);U.push(k),j=j.concat(k)}let $;if(m===0)$=ai.triangulateShape(D,w);else{let W=[],Z=[];for(let se=0;se<m;se++){let K=se/m,oe=f*Math.cos(K*Math.PI/2),he=x*Math.sin(K*Math.PI/2)+v;for(let fe=0,ye=D.length;fe<ye;fe++){let Ae=B(D[fe],z[fe],he);Ee(Ae.x,Ae.y,-oe),K===0&&W.push(Ae)}for(let fe=0,ye=P;fe<ye;fe++){let Ae=w[fe];k=U[fe];let F=[];for(let I=0,G=Ae.length;I<G;I++){let J=B(Ae[I],k[I],he);Ee(J.x,J.y,-oe),K===0&&F.push(J)}K===0&&Z.push(F)}}$=ai.triangulateShape(W,Z)}let ie=$.length,ce=x+v;for(let W=0;W<H;W++){let Z=d?B(_[W],j[W],ce):_[W];g?(C.copy(b.normals[0]).multiplyScalar(Z.x),E.copy(b.binormals[0]).multiplyScalar(Z.y),A.copy(y[0]).add(C).add(E),Ee(A.x,A.y,A.z)):Ee(Z.x,Z.y,0)}for(let W=1;W<=h;W++)for(let Z=0;Z<H;Z++){let se=d?B(_[Z],j[Z],ce):_[Z];g?(C.copy(b.normals[W]).multiplyScalar(se.x),E.copy(b.binormals[W]).multiplyScalar(se.y),A.copy(y[W]).add(C).add(E),Ee(A.x,A.y,A.z)):Ee(se.x,se.y,u/h*W)}for(let W=m-1;W>=0;W--){let Z=W/m,se=f*Math.cos(Z*Math.PI/2),K=x*Math.sin(Z*Math.PI/2)+v;for(let oe=0,he=D.length;oe<he;oe++){let fe=B(D[oe],z[oe],K);Ee(fe.x,fe.y,u+se)}for(let oe=0,he=w.length;oe<he;oe++){let fe=w[oe];k=U[oe];for(let ye=0,Ae=fe.length;ye<Ae;ye++){let F=B(fe[ye],k[ye],K);g?Ee(F.x,F.y+y[h-1].y,y[h-1].x+se):Ee(F.x,F.y,u+se)}}}q(),Q();function q(){let W=s.length/3;if(d){let Z=0,se=H*Z;for(let K=0;K<ie;K++){let oe=$[K];Te(oe[2]+se,oe[1]+se,oe[0]+se)}Z=h+m*2,se=H*Z;for(let K=0;K<ie;K++){let oe=$[K];Te(oe[0]+se,oe[1]+se,oe[2]+se)}}else{for(let Z=0;Z<ie;Z++){let se=$[Z];Te(se[2],se[1],se[0])}for(let Z=0;Z<ie;Z++){let se=$[Z];Te(se[0]+H*h,se[1]+H*h,se[2]+H*h)}}i.addGroup(W,s.length/3-W,0)}function Q(){let W=s.length/3,Z=0;pe(D,Z),Z+=D.length;for(let se=0,K=w.length;se<K;se++){let oe=w[se];pe(oe,Z),Z+=oe.length}i.addGroup(W,s.length/3-W,1)}function pe(W,Z){let se=W.length;for(;--se>=0;){let K=se,oe=se-1;oe<0&&(oe=W.length-1);for(let he=0,fe=h+m*2;he<fe;he++){let ye=H*he,Ae=H*(he+1),F=Z+K+ye,I=Z+oe+ye,G=Z+oe+Ae,J=Z+K+Ae;Le(F,I,G,J)}}}function Ee(W,Z,se){c.push(W),c.push(Z),c.push(se)}function Te(W,Z,se){Xe(W),Xe(Z),Xe(se);let K=s.length/3,oe=M.generateTopUV(i,s,K-3,K-2,K-1);N(oe[0]),N(oe[1]),N(oe[2])}function Le(W,Z,se,K){Xe(W),Xe(Z),Xe(K),Xe(Z),Xe(se),Xe(K);let oe=s.length/3,he=M.generateSideWallUV(i,s,oe-6,oe-3,oe-2,oe-1);N(he[0]),N(he[1]),N(he[3]),N(he[1]),N(he[2]),N(he[3])}function Xe(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function N(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return G1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wc[s.type]().fromJSON(s)),new n(i,e.options)}},V1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new _e(r,o),new _e(a,c),new _e(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-u),new _e(d,1-x),new _e(v,1-p)]:[new _e(a,1-c),new _e(h,1-u),new _e(f,1-x),new _e(m,1-p)]}};function G1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bi=class n extends it{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new V,d=new _e,f=new V,x=new V,v=new V,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(x)}for(let M=0;M<=t;M++){let y=i+M*h*s,g=Math.sin(y),b=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*g,u.y=e[E].y,u.z=e[E].x*b,o.push(u.x,u.y,u.z),d.x=M/t,d.y=E/(e.length-1),a.push(d.x,d.y);let C=c[3*E+0]*g,A=c[3*E+1],S=c[3*E+0]*b;l.push(C,A,S)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let g=y+M*e.length,b=g,E=g+e.length,C=g+e.length+1,A=g+1;r.push(b,E,A),r.push(C,A,E)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},sa=class n extends Mc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xt=class n extends it{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let y=0;y<l;y++){let g=y*u-r;x.push(g,-M,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let y=M+l*p,g=M+l*(p+1),b=M+1+l*(p+1),E=M+1+l*p;f.push(y,g,E),f.push(g,b,E)}this.setIndex(f),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ks=class n extends it{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new V,x=new _e;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let M=p+m,y=M,g=M+i+1,b=M+i+2,E=M+1;a.push(y,g,E),a.push(g,b,E)}}this.setIndex(a),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ei=class n extends it{constructor(e=new gt([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(o,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,x=d.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=x.length;m<p;m++){let M=x[m];ai.isClockWise(M)===!0&&(x[m]=M.reverse())}let v=ai.triangulateShape(f,x);for(let m=0,p=x.length;m<p;m++){let M=x[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){let M=v[m],y=M[0]+u,g=M[1]+u,b=M[2]+u;i.push(y,g,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return W1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function W1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Kt=class n extends it{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,d=new V,f=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let M=[],y=p/i,g=0;p===0&&o===0?g=.5/t:p===i&&c===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let E=b/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+g,1-y),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let y=h[p][M+1],g=h[p][M],b=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(y,g,E),(p!==i-1||c<Math.PI)&&f.push(g,b,E)}this.setIndex(f),this.setAttribute("position",new Be(x,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cn=class n extends it{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,u=new V,d=new V;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let v=x/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let v=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,M=(s+1)*f+x;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Jn=class n extends it{constructor(e=new ea(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new _e,h=new V,u=[],d=[],f=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),M(),p()}function m(y){h=e.getPointAt(y/t,h);let g=o.normals[y],b=o.binormals[y];for(let E=0;E<=s;E++){let C=E/s*Math.PI*2,A=Math.sin(C),S=-Math.cos(C);c.x=S*g.x+A*b.x,c.y=S*g.y+A*b.y,c.z=S*g.z+A*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let g=1;g<=s;g++){let b=(s+1)*(y-1)+(g-1),E=(s+1)*y+(g-1),C=(s+1)*y+g,A=(s+1)*(y-1)+g;x.push(b,E,A),x.push(E,C,A)}}function M(){for(let y=0;y<=t;y++)for(let g=0;g<=s;g++)l.x=y/t,l.y=g/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new wc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var et=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ra=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function X1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ac=class extends js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eu:r=e,a=2*t-i;break;case tu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case eu:o=e,c=2*i-t;break;case tu:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,p=-d*m+2*d*v-d*x,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*v+.5*x,g=f*m-f*v;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+M*o[l+b]+y*o[c+b]+g*o[u+b];return r}},Rc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Cc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case mc:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&X1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let v=t[u+x];if(v!==t[d+x]||v!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=mc;var bs=class extends Kn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Bo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="color";var Pc=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Pc.prototype.ValueTypeName="number";var Lc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},aa=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Kn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Bo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Kn{constructor(e,t,i,s){super(e,t,i,s)}};Dc.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},tp=new Uc,Fc=class{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qs=class extends $r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kh=new Ge,ld=new V,hd=new V,Nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ud=new Ge,Po=new V,jh=new V,au=class extends Nc{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),jh.copy(i.position),jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jh),i.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud,i.coordinateSystem,i.reversedDepth)}},Di=class extends $r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},er=class extends Ys{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=class extends Nc{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new cu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bc=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Au="\\[\\]\\.:\\/",q1=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",Y1="[^"+Au.replace("\\.","")+"]",Z1=/((?:WC+[\/:])*)/.source.replace("WC",Ru),$1=/(WCOD+)?/.source.replace("WCOD",Y1),J1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),K1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),j1=new RegExp("^"+Z1+$1+J1+K1+"$"),Q1=["material","materials","bones","map"],lu=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q1,"")}static parseTrackName(e){let t=j1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Q1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=lu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OM=new Float32Array(1);function Cu(n,e,t,i){let s=eg(i);switch(t){case vu:return n*e;case nl:return n*e/s.components*s.byteLength;case il:return n*e/s.components*s.byteLength;case Ss:return n*e*2/s.components*s.byteLength;case sl:return n*e*2/s.components*s.byteLength;case yu:return n*e*3/s.components*s.byteLength;case ci:return n*e*4/s.components*s.byteLength;case rl:return n*e*4/s.components*s.byteLength;case fa:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(n,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(n,8)*Math.max(e,8)/2;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Il:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eg(n){switch(n){case jn:case pu:return{byteLength:1,components:1};case Jr:case mu:case Fi:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case ws:case Qc:case wi:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ag(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],v=u[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rx=`PhysicalMaterial material;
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
#endif`,ox=`struct PhysicalMaterial {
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
}`,ax=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,$x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c2=`uniform sampler2D t2D;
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`#include <common>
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
}`,p2=`#if DEPTH_PACKING == 3200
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
}`,m2=`#define DISTANCE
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
}`,g2=`#define DISTANCE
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
}`,x2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`uniform float scale;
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
}`,_2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,b2=`uniform vec3 diffuse;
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
}`,E2=`#define LAMBERT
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
}`,w2=`#define LAMBERT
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
}`,S2=`#define MATCAP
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
}`,T2=`#define MATCAP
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
}`,A2=`#define NORMAL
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
}`,R2=`#define NORMAL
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
}`,C2=`#define PHONG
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
}`,I2=`#define PHONG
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
}`,P2=`#define STANDARD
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
}`,L2=`#define STANDARD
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
}`,D2=`#define TOON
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
}`,U2=`#define TOON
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
}`,F2=`uniform float size;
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
}`,N2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,O2=`uniform vec3 color;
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
}`,z2=`uniform float rotation;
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
}`,H2=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:cg,alphahash_pars_fragment:lg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:vg,beginnormal_vertex:yg,bsdfs:_g,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Ig,common:Pg,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Bg,colorspace_fragment:Og,colorspace_pars_fragment:zg,envmap_fragment:Hg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Vg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:ex,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Jg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:tx,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ox,lights_fragment_begin:ax,lights_fragment_maps:cx,lights_fragment_end:lx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:yx,morphinstance_vertex:_x,morphcolor_vertex:Mx,morphnormal_vertex:bx,morphtarget_pars_vertex:Ex,morphtarget_vertex:wx,normal_fragment_begin:Sx,normal_fragment_maps:Tx,normal_pars_fragment:Ax,normal_pars_vertex:Rx,normal_vertex:Cx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Ux,opaque_fragment:Fx,packing:Nx,premultiplied_alpha_fragment:Bx,project_vertex:Ox,dithering_fragment:zx,dithering_pars_fragment:Hx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:Yx,skinning_pars_vertex:Zx,skinning_vertex:$x,skinnormal_vertex:Jx,specularmap_fragment:Kx,specularmap_pars_fragment:jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:e2,transmission_fragment:t2,transmission_pars_fragment:n2,uv_pars_fragment:i2,uv_pars_vertex:s2,uv_vertex:r2,worldpos_vertex:o2,background_vert:a2,background_frag:c2,backgroundCube_vert:l2,backgroundCube_frag:h2,cube_vert:u2,cube_frag:f2,depth_vert:d2,depth_frag:p2,distanceRGBA_vert:m2,distanceRGBA_frag:g2,equirect_vert:x2,equirect_frag:v2,linedashed_vert:y2,linedashed_frag:_2,meshbasic_vert:M2,meshbasic_frag:b2,meshlambert_vert:E2,meshlambert_frag:w2,meshmatcap_vert:S2,meshmatcap_frag:T2,meshnormal_vert:A2,meshnormal_frag:R2,meshphong_vert:C2,meshphong_frag:I2,meshphysical_vert:P2,meshphysical_frag:L2,meshtoon_vert:D2,meshtoon_frag:U2,points_vert:F2,points_frag:N2,shadow_vert:B2,shadow_frag:O2,sprite_vert:z2,sprite_frag:H2},Oe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ni={basic:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Mn([Oe.points,Oe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Mn([Oe.common,Oe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Mn([Oe.sprite,Oe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Mn([Oe.lights,Oe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Ni.physical={uniforms:Mn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Nl={r:0,b:0,g:0},or=new vn,k2=new Ge;function V2(n,e,t,i,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?t:e).get(g)),g}function v(y){let g=!1,b=x(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),g=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,g){let b=x(g);b&&(b.isCubeTexture||b.mapping===ha)?(h===void 0&&(h=new ke(new ct(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:rr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),or.copy(g.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k2.makeRotationFromEuler(or)),h.material.toneMapped=pt.getTransfer(b.colorSpace)!==vt,(u!==b||d!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ke(new xt(2,2),new bt({name:"BackgroundMaterial",uniforms:rr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=pt.getTransfer(b.colorSpace)!==vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,g){y.getRGB(Nl,Su(n)),i.buffers.color.setClear(Nl.r,Nl.g,Nl.b,g,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:M}}function G2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,w,T,R,P){let D=!1,B=u(R,T,w);r!==B&&(r=B,l(r.object)),D=f(_,R,T,P),D&&x(_,R,T,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,g(_,w,T,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,w,T){let R=T.wireframe===!0,P=i[_.id];P===void 0&&(P={},i[_.id]=P);let D=P[w.id];D===void 0&&(D={},P[w.id]=D);let B=D[R];return B===void 0&&(B=d(c()),D[R]=B),B}function d(_){let w=[],T=[],R=[];for(let P=0;P<t;P++)w[P]=0,T[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:T,attributeDivisors:R,object:_,attributes:{},index:null}}function f(_,w,T,R){let P=r.attributes,D=w.attributes,B=0,H=T.getAttributes();for(let L in H)if(H[L].location>=0){let U=P[L],k=D[L];if(k===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),U===void 0||U.attribute!==k||k&&U.data!==k.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function x(_,w,T,R){let P={},D=w.attributes,B=0,H=T.getAttributes();for(let L in H)if(H[L].location>=0){let U=D[L];U===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(U=_.instanceColor));let k={};k.attribute=U,U&&U.data&&(k.data=U.data),P[L]=k,B++}r.attributes=P,r.attributesNum=B,r.index=R}function v(){let _=r.newAttributes;for(let w=0,T=_.length;w<T;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){let T=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;T[_]=1,R[_]===0&&(n.enableVertexAttribArray(_),R[_]=1),P[_]!==w&&(n.vertexAttribDivisor(_,w),P[_]=w)}function M(){let _=r.newAttributes,w=r.enabledAttributes;for(let T=0,R=w.length;T<R;T++)w[T]!==_[T]&&(n.disableVertexAttribArray(T),w[T]=0)}function y(_,w,T,R,P,D,B){B===!0?n.vertexAttribIPointer(_,w,T,P,D):n.vertexAttribPointer(_,w,T,R,P,D)}function g(_,w,T,R){v();let P=R.attributes,D=T.getAttributes(),B=w.defaultAttributeValues;for(let H in D){let L=D[H];if(L.location>=0){let z=P[H];if(z===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let U=z.normalized,k=z.itemSize,j=e.get(z);if(j===void 0)continue;let $=j.buffer,ie=j.type,ce=j.bytesPerElement,q=ie===n.INT||ie===n.UNSIGNED_INT||z.gpuType===Qc;if(z.isInterleavedBufferAttribute){let Q=z.data,pe=Q.stride,Ee=z.offset;if(Q.isInstancedInterleavedBuffer){for(let Te=0;Te<L.locationSize;Te++)p(L.location+Te,Q.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Te=0;Te<L.locationSize;Te++)m(L.location+Te);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Te=0;Te<L.locationSize;Te++)y(L.location+Te,k/L.locationSize,ie,U,pe*ce,(Ee+k/L.locationSize*Te)*ce,q)}else{if(z.isInstancedBufferAttribute){for(let Q=0;Q<L.locationSize;Q++)p(L.location+Q,z.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Q=0;Q<L.locationSize;Q++)m(L.location+Q);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Q=0;Q<L.locationSize;Q++)y(L.location+Q,k/L.locationSize,ie,U,k*ce,k/L.locationSize*Q*ce,q)}}else if(B!==void 0){let U=B[H];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(L.location,U);break;case 3:n.vertexAttrib3fv(L.location,U);break;case 4:n.vertexAttrib4fv(L.location,U);break;default:n.vertexAttrib1fv(L.location,U)}}}}M()}function b(){A();for(let _ in i){let w=i[_];for(let T in w){let R=w[T];for(let P in R)h(R[P].object),delete R[P];delete w[T]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let T in w){let R=w[T];for(let P in R)h(R[P].object),delete R[P];delete w[T]}delete i[_.id]}function C(_){for(let w in i){let T=i[w];if(T[_.id]===void 0)continue;let R=T[_.id];for(let P in R)h(R[P].object),delete R[P];delete T[_.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function W2(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*d[v];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function X2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ci&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==jn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wi&&!A)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:b,maxSamples:E}}function q2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new oi,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,y=M*4,g=p.clippingState||null;c.value=g,g=h(x,d,y,f);for(let b=0;b!==y;++b)g[b]=t[b];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,g=f;y!==v;++y,g+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Y2(n){let e=new WeakMap;function t(o,a){return a===Jc?o.mapping=nr:a===Kc&&(o.mapping=ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===Kc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _c(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var eo=4,np=[.125,.215,.35,.446,.526,.582],lr=20,Iu=new er,ip=new Ue,Pu=null,Lu=0,Du=0,Uu=!1,cr=(1+Math.sqrt(5))/2,Qr=1/cr,sp=[new V(-cr,Qr,0),new V(cr,Qr,0),new V(-Qr,0,cr),new V(Qr,0,cr),new V(0,cr,-Qr),new V(0,cr,Qr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Z2=new V,no=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Z2}=r;Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pu,Lu,Du),this._renderer.xr.enabled=Uu,e.scissorTest=!1,Bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Fi,format:ci,colorSpace:qs,depthBuffer:!1},s=rp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$2(r)),this._blurMaterial=J2(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Iu)}_sceneToCubeUV(e,t,i,s,r){let c=new Gt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ip),u.toneMapping=es,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Wt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new ke(new ct,v),p=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(ip),p=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):g===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;Bl(s,g*b,y>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Bl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Iu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sp[(s-r-1)%sp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*lr-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let p=[],M=0;for(let C=0;C<lr;++C){let A=C/v,S=Math.exp(-A*A/2);p.push(S),C===0?M+=S:C<m&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-i;let g=this._sizeLods[s],b=3*g*(s>y-eo?s-y+eo:0),E=4*(this._cubeSize-g);Bl(t,b,E,3*g,2*g),c.setRenderTarget(t),c.render(u,Iu)}};function $2(n){let e=[],t=[],i=[],s=n,r=n-eo+1+np.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-eo?c=np[o-n+eo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,v=3,m=2,p=1,M=new Float32Array(v*x*f),y=new Float32Array(m*x*f),g=new Float32Array(p*x*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,A=E>2?0:-1,S=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];M.set(S,v*x*E),y.set(d,m*x*E);let _=[E,E,E,E,E,E];g.set(_,p*x*E)}let b=new it;b.setAttribute("position",new nt(M,v)),b.setAttribute("uv",new nt(y,m)),b.setAttribute("faceIndex",new nt(g,p)),e.push(b),s>eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function rp(n,e,t){let i=new $t(n,e,t);return i.texture.mapping=ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function J2(n,e,t){let i=new Float32Array(lr),s=new V(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function op(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wu(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function ap(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Wu(){return`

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
	`}function K2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jc||c===Kc,h=c===nr||c===ir;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new no(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new no(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function j2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Q2(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,x=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let y=0,g=M.length;y<g;y+=3){let b=M[y+0],E=M[y+1],C=M[y+2];d.push(b,E,E,C,C,b)}}else if(x!==void 0){let M=x.array;v=x.version;for(let y=0,g=M.length/3-1;y<g;y+=3){let b=y+0,E=y+1,C=y+2;d.push(b,E,E,C,C,b)}}else return;let m=new(wu(d)?qo:Xo)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ev(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*o,x),t.update(f,i,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,i,1)}function u(d,f,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,x);let p=0;for(let M=0;M<x;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nv(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let g=a.attributes.position.count*y,b=1;g>e.maxTextureSize&&(b=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*b*4*u),C=new ko(E,g,b,u);C.type=wi,C.needsUpdate=!0;let A=y*4;for(let _=0;_<u;_++){let w=m[_],T=p[_],R=M[_],P=g*b*4*_;for(let D=0;D<w.count;D++){let B=D*A;f===!0&&(s.fromBufferAttribute(w,D),E[P+B+0]=s.x,E[P+B+1]=s.y,E[P+B+2]=s.z,E[P+B+3]=0),x===!0&&(s.fromBufferAttribute(T,D),E[P+B+4]=s.x,E[P+B+5]=s.y,E[P+B+6]=s.z,E[P+B+7]=0),v===!0&&(s.fromBufferAttribute(R,D),E[P+B+8]=s.x,E[P+B+9]=s.y,E[P+B+10]=s.z,E[P+B+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new _e(g,b)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function iv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Tp=new Cn,cp=new Zo(1,1),Ap=new ko,Rp=new Vo,Cp=new Yo,lp=[],hp=[],up=new Float32Array(16),fp=new Float32Array(9),dp=new Float32Array(4);function io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=hp[e];t===void 0&&(t=new Int32Array(e),hp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;dp.set(i),n.uniformMatrix2fv(this.addr,!1,dp),Qt(t,i)}}function lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;fp.set(i),n.uniformMatrix3fv(this.addr,!1,fp),Qt(t,i)}}function hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;up.set(i),n.uniformMatrix4fv(this.addr,!1,up),Qt(t,i)}}function uv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cp.compareFunction=Mu,r=cp):r=Tp,t.setTexture2D(e||r,s)}function _v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rp,s)}function Mv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Cp,s)}function bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ap,s)}function Ev(n){switch(n){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return cv;case 35675:return lv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}function wv(n,e){n.uniform1fv(this.addr,e)}function Sv(n,e){let t=io(e,this.size,2);n.uniform2fv(this.addr,t)}function Tv(n,e){let t=io(e,this.size,3);n.uniform3fv(this.addr,t)}function Av(n,e){let t=io(e,this.size,4);n.uniform4fv(this.addr,t)}function Rv(n,e){let t=io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cv(n,e){let t=io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Iv(n,e){let t=io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Pv(n,e){n.uniform1iv(this.addr,e)}function Lv(n,e){n.uniform2iv(this.addr,e)}function Dv(n,e){n.uniform3iv(this.addr,e)}function Uv(n,e){n.uniform4iv(this.addr,e)}function Fv(n,e){n.uniform1uiv(this.addr,e)}function Nv(n,e){n.uniform2uiv(this.addr,e)}function Bv(n,e){n.uniform3uiv(this.addr,e)}function Ov(n,e){n.uniform4uiv(this.addr,e)}function zv(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tp,r[o])}function Hv(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rp,r[o])}function kv(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cp,r[o])}function Vv(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ap,r[o])}function Gv(n){switch(n){case 5126:return wv;case 35664:return Sv;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Nv;case 36295:return Bv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Vv}}var Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},Bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gv(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function pp(n,e){n.seq.push(e),n.map[e.id]=e}function Wv(n,e,t){let i=n.name,s=i.length;for(Fu.lastIndex=0;;){let r=Fu.exec(i),o=Fu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pp(t,l===void 0?new Nu(a,n,e):new Bu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ou(a),pp(t,u)),t=u}}}var to=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Wv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function mp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Xv=37297,qv=0;function Yv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var gp=new rt;function Zv(n){pt._getMatrix(gp,pt.workingColorSpace,n);let e=`mat3( ${gp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Oo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yv(n.getShaderSource(e),a)}else return r}function $v(n,e){let t=Zv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jv(n,e){let t;switch(e){case Ld:t="Linear";break;case Dd:t="Reinhard";break;case Ud:t="Cineon";break;case Fd:t="ACESFilmic";break;case $c:t="AgX";break;case Bd:t="Neutral";break;case Nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new V;function Kv(){pt.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Qv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ey(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xa(n){return n!==""}function vp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(n){return n.replace(ty,iy)}var ny=new Map;function iy(n,e){let t=st[e];if(t===void 0){let i=ny.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zu(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(n){return n.replace(sy,ry)}function ry(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function oy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ca?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===pd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function ly(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zc:e="ENVMAP_BLENDING_MULTIPLY";break;case Id:e="ENVMAP_BLENDING_MIX";break;case Pd:e="ENVMAP_BLENDING_ADD";break}return e}function hy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=oy(t),l=ay(t),h=cy(t),u=ly(t),d=hy(t),f=jv(t),x=Qv(r),v=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(m=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[Mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?st.tonemapping_pars_fragment:"",t.toneMapping!==es?Jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,$v("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=zu(o),o=vp(o,t),o=yp(o,t),a=zu(a),a=vp(a,t),a=yp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+o,g=M+p+a,b=mp(s,s.VERTEX_SHADER,y),E=mp(s,s.FRAGMENT_SHADER,g);s.attachShader(v,b),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(w){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(E)||"",D=T.trim(),B=R.trim(),H=P.trim(),L=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,E);else{let U=xp(s,b,"vertex"),k=xp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+U+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||H==="")&&(z=!1);z&&(w.diagnostics={runnable:L,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(E),A=new to(s,v),S=ey(s,v)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Xv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var fy=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ku(e),t.set(e,i)),i}},ku=class{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}};function dy(n,e,t,i,s,r,o){let a=new Wo,c=new Hu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,w,T,R){let P=T.fog,D=R.geometry,B=S.isMeshStandardMaterial?T.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),L=H&&H.mapping===ha?H.image.height:null,z=x[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let U=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,k=U!==void 0?U.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let $,ie,ce,q;if(z){let $e=Ni[z];$=$e.vertexShader,ie=$e.fragmentShader}else $=S.vertexShader,ie=S.fragmentShader,c.update(S),ce=c.getVertexShaderID(S),q=c.getFragmentShaderID(S);let Q=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Ee=R.isInstancedMesh===!0,Te=R.isBatchedMesh===!0,Le=!!S.map,Xe=!!S.matcap,N=!!H,W=!!S.aoMap,Z=!!S.lightMap,se=!!S.bumpMap,K=!!S.normalMap,oe=!!S.displacementMap,he=!!S.emissiveMap,fe=!!S.metalnessMap,ye=!!S.roughnessMap,Ae=S.anisotropy>0,F=S.clearcoat>0,I=S.dispersion>0,G=S.iridescence>0,J=S.sheen>0,le=S.transmission>0,X=Ae&&!!S.anisotropyMap,me=F&&!!S.clearcoatMap,ue=F&&!!S.clearcoatNormalMap,ne=F&&!!S.clearcoatRoughnessMap,te=G&&!!S.iridescenceMap,ee=G&&!!S.iridescenceThicknessMap,de=J&&!!S.sheenColorMap,xe=J&&!!S.sheenRoughnessMap,Re=!!S.specularMap,Se=!!S.specularColorMap,Fe=!!S.specularIntensityMap,Y=le&&!!S.transmissionMap,Me=le&&!!S.thicknessMap,Ce=!!S.gradientMap,Ne=!!S.alphaMap,we=S.alphaTest>0,be=!!S.alphaHash,Ie=!!S.extensions,De=es;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(De=n.toneMapping);let qe={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:$,fragmentShader:ie,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Te,batchingColor:Te&&R._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&R.instanceColor!==null,instancingMorph:Ee&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qs,alphaToCoverage:!!S.alphaToCoverage,map:Le,matcap:Xe,envMap:N,envMapMode:N&&H.mapping,envMapCubeUVHeight:L,aoMap:W,lightMap:Z,bumpMap:se,normalMap:K,displacementMap:d&&oe,emissiveMap:he,normalMapObjectSpace:K&&S.normalMapType===Hd,normalMapTangentSpace:K&&S.normalMapType===Ul,metalnessMap:fe,roughnessMap:ye,anisotropy:Ae,anisotropyMap:X,clearcoat:F,clearcoatMap:me,clearcoatNormalMap:ue,clearcoatRoughnessMap:ne,dispersion:I,iridescence:G,iridescenceMap:te,iridescenceThicknessMap:ee,sheen:J,sheenColorMap:de,sheenRoughnessMap:xe,specularMap:Re,specularColorMap:Se,specularIntensityMap:Fe,transmission:le,transmissionMap:Y,thicknessMap:Me,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===Ws&&S.alphaToCoverage===!1,alphaMap:Ne,alphaTest:we,alphaHash:be,combine:S.combine,mapUv:Le&&v(S.map.channel),aoMapUv:W&&v(S.aoMap.channel),lightMapUv:Z&&v(S.lightMap.channel),bumpMapUv:se&&v(S.bumpMap.channel),normalMapUv:K&&v(S.normalMap.channel),displacementMapUv:oe&&v(S.displacementMap.channel),emissiveMapUv:he&&v(S.emissiveMap.channel),metalnessMapUv:fe&&v(S.metalnessMap.channel),roughnessMapUv:ye&&v(S.roughnessMap.channel),anisotropyMapUv:X&&v(S.anisotropyMap.channel),clearcoatMapUv:me&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(S.sheenRoughnessMap.channel),specularMapUv:Re&&v(S.specularMap.channel),specularColorMapUv:Se&&v(S.specularColorMap.channel),specularIntensityMapUv:Fe&&v(S.specularIntensityMap.channel),transmissionMapUv:Y&&v(S.transmissionMap.channel),thicknessMapUv:Me&&v(S.thicknessMap.channel),alphaMapUv:Ne&&v(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(K||Ae),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Le||Ne),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:Le&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ie&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&S.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let w in S.defines)_.push(w),_.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(M(_,S),y(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function g(S){let _=x[S.type],w;if(_){let T=Ni[_];w=Fl.clone(T.uniforms)}else w=S.uniforms;return w}function b(S,_){let w;for(let T=0,R=h.length;T<R;T++){let P=h[T];if(P.cacheKey===_){w=P,++w.usedTimes;break}}return w===void 0&&(w=new uy(n,_,S,r),h.push(w)),w}function E(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:b,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:A}}function py(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function my(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function bp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ep(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,x,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,x,v,m){let p=o(u,d,f,x,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,x,v,m){let p=o(u,d,f,x,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||my),i.length>1&&i.sort(d||bp),s.length>1&&s.sort(d||bp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function gy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ep,n.set(i,[o])):s>=r.length?(o=new Ep,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ue};break;case"SpotLight":t={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yy=0;function _y(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function My(n){let e=new xy,t=vy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new Ge,o=new Ge;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,M=0,y=0,g=0,b=0,E=0,C=0;l.sort(_y);for(let S=0,_=l.length;S<_;S++){let w=l[S],T=w.color,R=w.intensity,P=w.distance,D=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=T.r*R,u+=T.g*R,d+=T.b*R;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],R);C++}else if(w.isDirectionalLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let H=w.shadow,L=t.get(w);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,i.directionalShadow[f]=L,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=w.shadow.matrix,M++}i.directional[f]=B,f++}else if(w.isSpotLight){let B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(T).multiplyScalar(R),B.distance=P,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[v]=B;let H=w.shadow;if(w.map&&(i.spotLightMap[b]=w.map,b++,H.updateMatrices(w),w.castShadow&&E++),i.spotLightMatrix[v]=H.matrix,w.castShadow){let L=t.get(w);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=D,g++}v++}else if(w.isRectAreaLight){let B=e.get(w);B.color.copy(T).multiplyScalar(R),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=B,m++}else if(w.isPointLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let H=w.shadow,L=t.get(w);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,L.shadowCameraNear=H.camera.near,L.shadowCameraFar=H.camera.far,i.pointShadow[x]=L,i.pointShadowMap[x]=D,i.pointShadowMatrix[x]=w.shadow.matrix,y++}i.point[x]=B,x++}else if(w.isHemisphereLight){let B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(R),B.groundColor.copy(w.groundColor).multiplyScalar(R),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==y||A.numSpotShadows!==g||A.numSpotMaps!==b||A.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,A.directionalLength=f,A.pointLength=x,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=y,A.numSpotShadows=g,A.numSpotMaps=b,A.numLightProbes=C,i.version=yy++)}function c(l,h){let u=0,d=0,f=0,x=0,v=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let g=i.directional[u];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),u++}else if(y.isSpotLight){let g=i.spot[f];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let g=i.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let g=i.point[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let g=i.hemi[v];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function wp(n){let e=new My(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function by(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wp(n),e.set(s,[a])):r>=o.length?(a=new wp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;function Sy(n,e,t){let i=new Xr,s=new _e,r=new _e,o=new lt,a=new oa({depthPacking:_u}),c=new Tc,l={},h=t.maxTextureSize,u={[$i]:ln,[ln]:$i,[sn]:sn},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Ey,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new it;x.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let p=this.type;this.render=function(E,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Qi),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let R=p!==Ui&&this.type===Ui,P=p===Ui&&this.type!==Ui;for(let D=0,B=E.length;D<B;D++){let H=E[D],L=H.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let z=L.getFrameExtents();if(s.multiply(z),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,L.mapSize.y=r.y)),L.map===null||R===!0||P===!0){let k=this.type!==Ui?{minFilter:zn,magFilter:zn}:{};L.map!==null&&L.map.dispose(),L.map=new $t(s.x,s.y,k),L.map.texture.name=H.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let U=L.getViewportCount();for(let k=0;k<U;k++){let j=L.getViewport(k);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),T.viewport(o),L.updateMatrices(H,k),i=L.getFrustum(),g(C,A,L.camera,H,this.type)}L.isPointLightShadow!==!0&&this.type===Ui&&M(L,A),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,_,w)};function M(E,C){let A=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $t(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,A,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,A,f,v,null)}function y(E,C,A,S){let _=null,w=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)_=w;else if(_=A.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let T=_.uuid,R=C.uuid,P=l[T];P===void 0&&(P={},l[T]=P);let D=P[R];D===void 0&&(D=_.clone(),P[R]=D,C.addEventListener("dispose",b)),_=D}if(_.visible=C.visible,_.wireframe=C.wireframe,S===Ui?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let T=n.properties.get(_);T.light=A}return _}function g(E,C,A,S,_){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Ui)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let R=e.update(E),P=E.material;if(Array.isArray(P)){let D=R.groups;for(let B=0,H=D.length;B<H;B++){let L=D[B],z=P[L.materialIndex];if(z&&z.visible){let U=y(E,z,S,_);E.onBeforeShadow(n,E,C,A,R,U,L),n.renderBufferDirect(A,null,R,U,E,L),E.onAfterShadow(n,E,C,A,R,U,L)}}}else if(P.visible){let D=y(E,P,S,_);E.onBeforeShadow(n,E,C,A,R,D,null),n.renderBufferDirect(A,null,R,D,E,null),E.onAfterShadow(n,E,C,A,R,D,null)}}let T=E.children;for(let R=0,P=T.length;R<P;R++)g(T[R],C,A,S,_)}function b(E){E.target.removeEventListener("dispose",b);for(let A in l){let S=l[A],_=E.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var Ty={[kc]:Vc,[Gc]:qc,[Wc]:Yc,[Xs]:Xc,[Vc]:kc,[qc]:Gc,[Yc]:Wc,[Xc]:Xs};function Ay(n,e){function t(){let Y=!1,Me=new lt,Ce=null,Ne=new lt(0,0,0,0);return{setMask:function(we){Ce!==we&&!Y&&(n.colorMask(we,we,we,we),Ce=we)},setLocked:function(we){Y=we},setClear:function(we,be,Ie,De,qe){qe===!0&&(we*=De,be*=De,Ie*=De),Me.set(we,be,Ie,De),Ne.equals(Me)===!1&&(n.clearColor(we,be,Ie,De),Ne.copy(Me))},reset:function(){Y=!1,Ce=null,Ne.set(-1,0,0,0)}}}function i(){let Y=!1,Me=!1,Ce=null,Ne=null,we=null;return{setReversed:function(be){if(Me!==be){let Ie=e.get("EXT_clip_control");be?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Me=be;let De=we;we=null,this.setClear(De)}},getReversed:function(){return Me},setTest:function(be){be?Q(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(be){Ce!==be&&!Y&&(n.depthMask(be),Ce=be)},setFunc:function(be){if(Me&&(be=Ty[be]),Ne!==be){switch(be){case kc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case qc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=be}},setLocked:function(be){Y=be},setClear:function(be){we!==be&&(Me&&(be=1-be),n.clearDepth(be),we=be)},reset:function(){Y=!1,Ce=null,Ne=null,we=null,Me=!1}}}function s(){let Y=!1,Me=null,Ce=null,Ne=null,we=null,be=null,Ie=null,De=null,qe=null;return{setTest:function($e){Y||($e?Q(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function($e){Me!==$e&&!Y&&(n.stencilMask($e),Me=$e)},setFunc:function($e,St,Ft){(Ce!==$e||Ne!==St||we!==Ft)&&(n.stencilFunc($e,St,Ft),Ce=$e,Ne=St,we=Ft)},setOp:function($e,St,Ft){(be!==$e||Ie!==St||De!==Ft)&&(n.stencilOp($e,St,Ft),be=$e,Ie=St,De=Ft)},setLocked:function($e){Y=$e},setClear:function($e){qe!==$e&&(n.clearStencil($e),qe=$e)},reset:function(){Y=!1,Me=null,Ce=null,Ne=null,we=null,be=null,Ie=null,De=null,qe=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,v=!1,m=null,p=null,M=null,y=null,g=null,b=null,E=null,C=new Ue(0,0,0),A=0,S=!1,_=null,w=null,T=null,R=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=H>=2);let z=null,U={},k=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),$=new lt().fromArray(k),ie=new lt().fromArray(j);function ce(Y,Me,Ce,Ne){let we=new Uint8Array(4),be=n.createTexture();n.bindTexture(Y,be),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Ce;Ie++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Me+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return be}let q={};q[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Xs),se(!1),K(hu),Q(n.CULL_FACE),W(Qi);function Q(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function pe(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function Ee(Y,Me){return u[Y]!==Me?(n.bindFramebuffer(Y,Me),u[Y]=Me,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Me),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Te(Y,Me){let Ce=f,Ne=!1;if(Y){Ce=d.get(Me),Ce===void 0&&(Ce=[],d.set(Me,Ce));let we=Y.textures;if(Ce.length!==we.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ie=we.length;be<Ie;be++)Ce[be]=n.COLOR_ATTACHMENT0+be;Ce.length=we.length,Ne=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(Ce)}function Le(Y){return x!==Y?(n.useProgram(Y),x=Y,!0):!1}let Xe={[Ms]:n.FUNC_ADD,[md]:n.FUNC_SUBTRACT,[gd]:n.FUNC_REVERSE_SUBTRACT};Xe[xd]=n.MIN,Xe[vd]=n.MAX;let N={[yd]:n.ZERO,[_d]:n.ONE,[zc]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[Sd]:n.SRC_ALPHA_SATURATE,[Hc]:n.DST_COLOR,[bd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[wd]:n.ONE_MINUS_DST_COLOR,[Ed]:n.ONE_MINUS_DST_ALPHA,[Td]:n.CONSTANT_COLOR,[Ad]:n.ONE_MINUS_CONSTANT_COLOR,[Rd]:n.CONSTANT_ALPHA,[Cd]:n.ONE_MINUS_CONSTANT_ALPHA};function W(Y,Me,Ce,Ne,we,be,Ie,De,qe,$e){if(Y===Qi){v===!0&&(pe(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),Y!==Oc){if(Y!==m||$e!==S){if((p!==Ms||g!==Ms)&&(n.blendEquation(n.FUNC_ADD),p=Ms,g=Ms),$e)switch(Y){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFunc(n.ONE,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,y=null,b=null,E=null,C.set(0,0,0),A=0,m=Y,S=$e}return}we=we||Me,be=be||Ce,Ie=Ie||Ne,(Me!==p||we!==g)&&(n.blendEquationSeparate(Xe[Me],Xe[we]),p=Me,g=we),(Ce!==M||Ne!==y||be!==b||Ie!==E)&&(n.blendFuncSeparate(N[Ce],N[Ne],N[be],N[Ie]),M=Ce,y=Ne,b=be,E=Ie),(De.equals(C)===!1||qe!==A)&&(n.blendColor(De.r,De.g,De.b,qe),C.copy(De),A=qe),m=Y,S=!1}function Z(Y,Me){Y.side===sn?pe(n.CULL_FACE):Q(n.CULL_FACE);let Ce=Y.side===ln;Me&&(Ce=!Ce),se(Ce),Y.blending===Ws&&Y.transparent===!1?W(Qi):W(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ne=Y.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),he(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(Y){_!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),_=Y)}function K(Y){Y!==fd?(Q(n.CULL_FACE),Y!==w&&(Y===hu?n.cullFace(n.BACK):Y===dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),w=Y}function oe(Y){Y!==T&&(B&&n.lineWidth(Y),T=Y)}function he(Y,Me,Ce){Y?(Q(n.POLYGON_OFFSET_FILL),(R!==Me||P!==Ce)&&(n.polygonOffset(Me,Ce),R=Me,P=Ce)):pe(n.POLYGON_OFFSET_FILL)}function fe(Y){Y?Q(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function ye(Y){Y===void 0&&(Y=n.TEXTURE0+D-1),z!==Y&&(n.activeTexture(Y),z=Y)}function Ae(Y,Me,Ce){Ce===void 0&&(z===null?Ce=n.TEXTURE0+D-1:Ce=z);let Ne=U[Ce];Ne===void 0&&(Ne={type:void 0,texture:void 0},U[Ce]=Ne),(Ne.type!==Y||Ne.texture!==Me)&&(z!==Ce&&(n.activeTexture(Ce),z=Ce),n.bindTexture(Y,Me||q[Y]),Ne.type=Y,Ne.texture=Me)}function F(){let Y=U[z];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function J(){try{n.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(){try{n.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{n.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{n.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function te(){try{n.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{n.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(Y){$.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),$.copy(Y))}function xe(Y){ie.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),ie.copy(Y))}function Re(Y,Me){let Ce=l.get(Me);Ce===void 0&&(Ce=new WeakMap,l.set(Me,Ce));let Ne=Ce.get(Y);Ne===void 0&&(Ne=n.getUniformBlockIndex(Me,Y.name),Ce.set(Y,Ne))}function Se(Y,Me){let Ne=l.get(Me).get(Y);c.get(Me)!==Ne&&(n.uniformBlockBinding(Me,Ne,Y.__bindingPointIndex),c.set(Me,Ne))}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,U={},u={},d=new WeakMap,f=[],x=null,v=!1,m=null,p=null,M=null,y=null,g=null,b=null,E=null,C=new Ue(0,0,0),A=0,S=!1,_=null,w=null,T=null,R=null,P=null,$.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:pe,bindFramebuffer:Ee,drawBuffers:Te,useProgram:Le,setBlending:W,setMaterial:Z,setFlipSided:se,setCullFace:K,setLineWidth:oe,setPolygonOffset:he,setScissorTest:fe,activeTexture:ye,bindTexture:Ae,unbindTexture:F,compressedTexImage2D:I,compressedTexImage3D:G,texImage2D:te,texImage3D:ee,updateUBOMapping:Re,uniformBlockBinding:Se,texStorage2D:ue,texStorage3D:ne,texSubImage2D:J,texSubImage3D:le,compressedTexSubImage2D:X,compressedTexSubImage3D:me,scissor:de,viewport:xe,reset:Fe}}function Ry(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,I){return f?new OffscreenCanvas(F,I):Ho("canvas")}function v(F,I,G){let J=1,le=Ae(F);if((le.width>G||le.height>G)&&(J=G/Math.max(le.width,le.height)),J<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let X=Math.floor(J*le.width),me=Math.floor(J*le.height);u===void 0&&(u=x(X,me));let ue=I?x(X,me):u;return ue.width=X,ue.height=me,ue.getContext("2d").drawImage(F,0,0,X,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+X+"x"+me+")."),ue}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(F,I,G,J,le=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let X=I;if(I===n.RED&&(G===n.FLOAT&&(X=n.R32F),G===n.HALF_FLOAT&&(X=n.R16F),G===n.UNSIGNED_BYTE&&(X=n.R8)),I===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.R8UI),G===n.UNSIGNED_SHORT&&(X=n.R16UI),G===n.UNSIGNED_INT&&(X=n.R32UI),G===n.BYTE&&(X=n.R8I),G===n.SHORT&&(X=n.R16I),G===n.INT&&(X=n.R32I)),I===n.RG&&(G===n.FLOAT&&(X=n.RG32F),G===n.HALF_FLOAT&&(X=n.RG16F),G===n.UNSIGNED_BYTE&&(X=n.RG8)),I===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RG8UI),G===n.UNSIGNED_SHORT&&(X=n.RG16UI),G===n.UNSIGNED_INT&&(X=n.RG32UI),G===n.BYTE&&(X=n.RG8I),G===n.SHORT&&(X=n.RG16I),G===n.INT&&(X=n.RG32I)),I===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGB8UI),G===n.UNSIGNED_SHORT&&(X=n.RGB16UI),G===n.UNSIGNED_INT&&(X=n.RGB32UI),G===n.BYTE&&(X=n.RGB8I),G===n.SHORT&&(X=n.RGB16I),G===n.INT&&(X=n.RGB32I)),I===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),G===n.UNSIGNED_INT&&(X=n.RGBA32UI),G===n.BYTE&&(X=n.RGBA8I),G===n.SHORT&&(X=n.RGBA16I),G===n.INT&&(X=n.RGBA32I)),I===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),I===n.RGBA){let me=le?Oo:pt.getTransfer(J);G===n.FLOAT&&(X=n.RGBA32F),G===n.HALF_FLOAT&&(X=n.RGBA16F),G===n.UNSIGNED_BYTE&&(X=me===vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function g(F,I){let G;return F?I===null||I===ws||I===Kr?G=n.DEPTH24_STENCIL8:I===wi?G=n.DEPTH32F_STENCIL8:I===Jr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ws||I===Kr?G=n.DEPTH_COMPONENT24:I===wi?G=n.DEPTH_COMPONENT32F:I===Jr&&(G=n.DEPTH_COMPONENT16),G}function b(F,I){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==zn&&F.minFilter!==Mt?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function E(F){let I=F.target;I.removeEventListener("dispose",E),A(I),I.isVideoTexture&&h.delete(I)}function C(F){let I=F.target;I.removeEventListener("dispose",C),_(I)}function A(F){let I=i.get(F);if(I.__webglInit===void 0)return;let G=F.source,J=d.get(G);if(J){let le=J[I.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(F),Object.keys(J).length===0&&d.delete(G)}i.remove(F)}function S(F){let I=i.get(F);n.deleteTexture(I.__webglTexture);let G=F.source,J=d.get(G);delete J[I.__cacheKey],o.memory.textures--}function _(F){let I=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(I.__webglFramebuffer[J]))for(let le=0;le<I.__webglFramebuffer[J].length;le++)n.deleteFramebuffer(I.__webglFramebuffer[J][le]);else n.deleteFramebuffer(I.__webglFramebuffer[J]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[J])}else{if(Array.isArray(I.__webglFramebuffer))for(let J=0;J<I.__webglFramebuffer.length;J++)n.deleteFramebuffer(I.__webglFramebuffer[J]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let J=0;J<I.__webglColorRenderbuffer.length;J++)I.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[J]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let G=F.textures;for(let J=0,le=G.length;J<le;J++){let X=i.get(G[J]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(F)}let w=0;function T(){w=0}function R(){let F=w;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),w+=1,F}function P(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function D(F,I){let G=i.get(F);if(F.isVideoTexture&&fe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&G.__version!==F.version){let J=F.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,F,I);return}}else F.isExternalTexture&&(G.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+I)}function B(F,I){let G=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){q(G,F,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+I)}function H(F,I){let G=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&G.__version!==F.version){q(G,F,I);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+I)}function L(F,I){let G=i.get(F);if(F.version>0&&G.__version!==F.version){Q(G,F,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+I)}let z={[Ut]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},U={[zn]:n.NEAREST,[Od]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[Mt]:n.LINEAR,[jc]:n.LINEAR_MIPMAP_NEAREST,[Pt]:n.LINEAR_MIPMAP_LINEAR},k={[kd]:n.NEVER,[Yd]:n.ALWAYS,[Vd]:n.LESS,[Mu]:n.LEQUAL,[Gd]:n.EQUAL,[qd]:n.GEQUAL,[Wd]:n.GREATER,[Xd]:n.NOTEQUAL};function j(F,I){if(I.type===wi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Mt||I.magFilter===jc||I.magFilter===ua||I.magFilter===Pt||I.minFilter===Mt||I.minFilter===jc||I.minFilter===ua||I.minFilter===Pt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,z[I.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,U[I.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,U[I.minFilter]),I.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,k[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===zn||I.minFilter!==ua&&I.minFilter!==Pt||I.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function $(F,I){let G=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",E));let J=I.source,le=d.get(J);le===void 0&&(le={},d.set(J,le));let X=P(I);if(X!==F.__cacheKey){le[X]===void 0&&(le[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[X].usedTimes++;let me=le[F.__cacheKey];me!==void 0&&(le[F.__cacheKey].usedTimes--,me.usedTimes===0&&S(I)),F.__cacheKey=X,F.__webglTexture=le[X].texture}return G}function ie(F,I,G){return Math.floor(Math.floor(F/G)/I)}function ce(F,I,G,J){let X=F.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,G,J,I.data);else{X.sort((ee,de)=>ee.start-de.start);let me=0;for(let ee=1;ee<X.length;ee++){let de=X[me],xe=X[ee],Re=de.start+de.count,Se=ie(xe.start,I.width,4),Fe=ie(de.start,I.width,4);xe.start<=Re+1&&Se===Fe&&ie(xe.start+xe.count-1,I.width,4)===Se?de.count=Math.max(de.count,xe.start+xe.count-de.start):(++me,X[me]=xe)}X.length=me+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),ne=n.getParameter(n.UNPACK_SKIP_PIXELS),te=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ee=0,de=X.length;ee<de;ee++){let xe=X[ee],Re=Math.floor(xe.start/4),Se=Math.ceil(xe.count/4),Fe=Re%I.width,Y=Math.floor(Re/I.width),Me=Se,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(n.TEXTURE_2D,0,Fe,Y,Me,Ce,G,J,I.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,te)}}function q(F,I,G){let J=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(J=n.TEXTURE_3D);let le=$(F,I),X=I.source;t.bindTexture(J,F.__webglTexture,n.TEXTURE0+G);let me=i.get(X);if(X.version!==me.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let ue=pt.getPrimaries(pt.workingColorSpace),ne=I.colorSpace===ts?null:pt.getPrimaries(I.colorSpace),te=I.colorSpace===ts||ue===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ee=v(I.image,!1,s.maxTextureSize);ee=ye(I,ee);let de=r.convert(I.format,I.colorSpace),xe=r.convert(I.type),Re=y(I.internalFormat,de,xe,I.colorSpace,I.isVideoTexture);j(J,I);let Se,Fe=I.mipmaps,Y=I.isVideoTexture!==!0,Me=me.__version===void 0||le===!0,Ce=X.dataReady,Ne=b(I,ee);if(I.isDepthTexture)Re=g(I.format===jr,I.type),Me&&(Y?t.texStorage2D(n.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,de,xe,null));else if(I.isDataTexture)if(Fe.length>0){Y&&Me&&t.texStorage2D(n.TEXTURE_2D,Ne,Re,Fe[0].width,Fe[0].height);for(let we=0,be=Fe.length;we<be;we++)Se=Fe[we],Y?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Se.width,Se.height,de,xe,Se.data):t.texImage2D(n.TEXTURE_2D,we,Re,Se.width,Se.height,0,de,xe,Se.data);I.generateMipmaps=!1}else Y?(Me&&t.texStorage2D(n.TEXTURE_2D,Ne,Re,ee.width,ee.height),Ce&&ce(I,ee,de,xe)):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,de,xe,ee.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Y&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Re,Fe[0].width,Fe[0].height,ee.depth);for(let we=0,be=Fe.length;we<be;we++)if(Se=Fe[we],I.format!==ci)if(de!==null)if(Y){if(Ce)if(I.layerUpdates.size>0){let Ie=Cu(Se.width,Se.height,I.format,I.type);for(let De of I.layerUpdates){let qe=Se.data.subarray(De*Ie/Se.data.BYTES_PER_ELEMENT,(De+1)*Ie/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,De,Se.width,Se.height,1,de,qe)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,ee.depth,de,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,Re,Se.width,Se.height,ee.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Se.width,Se.height,ee.depth,de,xe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,Re,Se.width,Se.height,ee.depth,0,de,xe,Se.data)}else{Y&&Me&&t.texStorage2D(n.TEXTURE_2D,Ne,Re,Fe[0].width,Fe[0].height);for(let we=0,be=Fe.length;we<be;we++)Se=Fe[we],I.format!==ci?de!==null?Y?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Se.width,Se.height,de,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,we,Re,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Se.width,Se.height,de,xe,Se.data):t.texImage2D(n.TEXTURE_2D,we,Re,Se.width,Se.height,0,de,xe,Se.data)}else if(I.isDataArrayTexture)if(Y){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Re,ee.width,ee.height,ee.depth),Ce)if(I.layerUpdates.size>0){let we=Cu(ee.width,ee.height,I.format,I.type);for(let be of I.layerUpdates){let Ie=ee.data.subarray(be*we/ee.data.BYTES_PER_ELEMENT,(be+1)*we/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,ee.width,ee.height,1,de,xe,Ie)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,xe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,de,xe,ee.data);else if(I.isData3DTexture)Y?(Me&&t.texStorage3D(n.TEXTURE_3D,Ne,Re,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,xe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,de,xe,ee.data);else if(I.isFramebufferTexture){if(Me)if(Y)t.texStorage2D(n.TEXTURE_2D,Ne,Re,ee.width,ee.height);else{let we=ee.width,be=ee.height;for(let Ie=0;Ie<Ne;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Re,we,be,0,de,xe,null),we>>=1,be>>=1}}else if(Fe.length>0){if(Y&&Me){let we=Ae(Fe[0]);t.texStorage2D(n.TEXTURE_2D,Ne,Re,we.width,we.height)}for(let we=0,be=Fe.length;we<be;we++)Se=Fe[we],Y?Ce&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,de,xe,Se):t.texImage2D(n.TEXTURE_2D,we,Re,de,xe,Se);I.generateMipmaps=!1}else if(Y){if(Me){let we=Ae(ee);t.texStorage2D(n.TEXTURE_2D,Ne,Re,we.width,we.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,xe,ee)}else t.texImage2D(n.TEXTURE_2D,0,Re,de,xe,ee);m(I)&&p(J),me.__version=X.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function Q(F,I,G){if(I.image.length!==6)return;let J=$(F,I),le=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+G);let X=i.get(le);if(le.version!==X.__version||J===!0){t.activeTexture(n.TEXTURE0+G);let me=pt.getPrimaries(pt.workingColorSpace),ue=I.colorSpace===ts?null:pt.getPrimaries(I.colorSpace),ne=I.colorSpace===ts||me===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=I.isCompressedTexture||I.image[0].isCompressedTexture,ee=I.image[0]&&I.image[0].isDataTexture,de=[];for(let be=0;be<6;be++)!te&&!ee?de[be]=v(I.image[be],!0,s.maxCubemapSize):de[be]=ee?I.image[be].image:I.image[be],de[be]=ye(I,de[be]);let xe=de[0],Re=r.convert(I.format,I.colorSpace),Se=r.convert(I.type),Fe=y(I.internalFormat,Re,Se,I.colorSpace),Y=I.isVideoTexture!==!0,Me=X.__version===void 0||J===!0,Ce=le.dataReady,Ne=b(I,xe);j(n.TEXTURE_CUBE_MAP,I);let we;if(te){Y&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Fe,xe.width,xe.height);for(let be=0;be<6;be++){we=de[be].mipmaps;for(let Ie=0;Ie<we.length;Ie++){let De=we[Ie];I.format!==ci?Re!==null?Y?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,0,0,De.width,De.height,Re,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,Fe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,0,0,De.width,De.height,Re,Se,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,Fe,De.width,De.height,0,Re,Se,De.data)}}}else{if(we=I.mipmaps,Y&&Me){we.length>0&&Ne++;let be=Ae(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Fe,be.width,be.height)}for(let be=0;be<6;be++)if(ee){Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,de[be].width,de[be].height,Re,Se,de[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Fe,de[be].width,de[be].height,0,Re,Se,de[be].data);for(let Ie=0;Ie<we.length;Ie++){let qe=we[Ie].image[be].image;Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,0,0,qe.width,qe.height,Re,Se,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,Fe,qe.width,qe.height,0,Re,Se,qe.data)}}else{Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Re,Se,de[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Fe,Re,Se,de[be]);for(let Ie=0;Ie<we.length;Ie++){let De=we[Ie];Y?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,0,0,Re,Se,De.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,Fe,Re,Se,De.image[be])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),X.__version=le.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function pe(F,I,G,J,le,X){let me=r.convert(G.format,G.colorSpace),ue=r.convert(G.type),ne=y(G.internalFormat,me,ue,G.colorSpace),te=i.get(I),ee=i.get(G);if(ee.__renderTarget=I,!te.__hasExternalTextures){let de=Math.max(1,I.width>>X),xe=Math.max(1,I.height>>X);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,X,ne,de,xe,I.depth,0,me,ue,null):t.texImage2D(le,X,ne,de,xe,0,me,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),he(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,le,ee.__webglTexture,0,oe(I)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,le,ee.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(F,I,G){if(n.bindRenderbuffer(n.RENDERBUFFER,F),I.depthBuffer){let J=I.depthTexture,le=J&&J.isDepthTexture?J.type:null,X=g(I.stencilBuffer,le),me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=oe(I);he(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,X,I.width,I.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,X,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,X,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,F)}else{let J=I.textures;for(let le=0;le<J.length;le++){let X=J[le],me=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),ne=y(X.internalFormat,me,ue,X.colorSpace),te=oe(I);G&&he(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,ne,I.width,I.height):he(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(I.depthTexture);J.__renderTarget=I,(!J.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let le=J.__webglTexture,X=oe(I);if(I.depthTexture.format===zr)he(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(I.depthTexture.format===jr)he(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Le(F){let I=i.get(F),G=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let J=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),J){let le=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,J.removeEventListener("dispose",le)};J.addEventListener("dispose",le),I.__depthDisposeCallback=le}I.__boundDepthTexture=J}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=F.texture.mipmaps;J&&J.length>0?Te(I.__webglFramebuffer[0],F):Te(I.__webglFramebuffer,F)}else if(G){I.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[J]),I.__webglDepthbuffer[J]===void 0)I.__webglDepthbuffer[J]=n.createRenderbuffer(),Ee(I.__webglDepthbuffer[J],F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}else{let J=F.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Ee(I.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(F,I,G){let J=i.get(F);I!==void 0&&pe(J.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Le(F)}function N(F){let I=F.texture,G=i.get(F),J=i.get(I);F.addEventListener("dispose",C);let le=F.textures,X=F.isWebGLCubeRenderTarget===!0,me=le.length>1;if(me||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=I.version,o.memory.textures++),X){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let ne=0;ne<I.mipmaps.length;ne++)G.__webglFramebuffer[ue][ne]=n.createFramebuffer()}else G.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<I.mipmaps.length;ue++)G.__webglFramebuffer[ue]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(me)for(let ue=0,ne=le.length;ue<ne;ue++){let te=i.get(le[ue]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&he(F)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let ne=le[ue];G.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);let te=r.convert(ne.format,ne.colorSpace),ee=r.convert(ne.type),de=y(ne.internalFormat,te,ee,ne.colorSpace,F.isXRRenderTarget===!0),xe=oe(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,de,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),j(n.TEXTURE_CUBE_MAP,I);for(let ue=0;ue<6;ue++)if(I.mipmaps&&I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)pe(G.__webglFramebuffer[ue][ne],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ne);else pe(G.__webglFramebuffer[ue],F,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(I)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ue=0,ne=le.length;ue<ne;ue++){let te=le[ue],ee=i.get(te),de=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),j(de,te),pe(G.__webglFramebuffer,F,te,n.COLOR_ATTACHMENT0+ue,de,0),m(te)&&p(de)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),j(ue,I),I.mipmaps&&I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)pe(G.__webglFramebuffer[ne],F,I,n.COLOR_ATTACHMENT0,ue,ne);else pe(G.__webglFramebuffer,F,I,n.COLOR_ATTACHMENT0,ue,0);m(I)&&p(ue),t.unbindTexture()}F.depthBuffer&&Le(F)}function W(F){let I=F.textures;for(let G=0,J=I.length;G<J;G++){let le=I[G];if(m(le)){let X=M(F),me=i.get(le).__webglTexture;t.bindTexture(X,me),p(X),t.unbindTexture()}}}let Z=[],se=[];function K(F){if(F.samples>0){if(he(F)===!1){let I=F.textures,G=F.width,J=F.height,le=n.COLOR_BUFFER_BIT,X=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(F),ue=I.length>1;if(ue)for(let te=0;te<I.length;te++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let ne=F.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let te=0;te<I.length;te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[te]);let ee=i.get(I[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,le,n.NEAREST),c===!0&&(Z.length=0,se.length=0,Z.push(n.COLOR_ATTACHMENT0+te),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Z.push(X),se.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let te=0;te<I.length;te++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,me.__webglColorRenderbuffer[te]);let ee=i.get(I[te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function oe(F){return Math.min(s.maxSamples,F.samples)}function he(F){let I=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function fe(F){let I=o.render.frame;h.get(F)!==I&&(h.set(F,I),F.update())}function ye(F,I){let G=F.colorSpace,J=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||G!==qs&&G!==ts&&(pt.getTransfer(G)===vt?(J!==ci||le!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),I}function Ae(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=T,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=L,this.rebindTextures=Xe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=he}function Cy(n,e){function t(i,s=ts){let r,o=pt.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===el)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pu)return n.BYTE;if(i===mu)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===ws)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Fi)return n.HALF_FLOAT;if(i===vu)return n.ALPHA;if(i===yu)return n.RGB;if(i===ci)return n.RGBA;if(i===zr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===nl)return n.RED;if(i===il)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===rl)return n.RGBA_INTEGER;if(i===fa||i===da||i===pa||i===ma)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===al||i===cl||i===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===ul)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml||i===bl||i===El||i===wl||i===Sl||i===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===Rl||i===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Al)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Pl||i===Ll||i===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new Vu,p={},M=t.getContextAttributes(),y=null,g=null,b=[],E=[],C=new _e,A=null,S=new Gt;S.viewport=new lt;let _=new Gt;_.viewport=new lt;let w=[S,_],T=new Bc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=b[q];return Q===void 0&&(Q=new Gr,b[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=b[q];return Q===void 0&&(Q=new Gr,b[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=b[q];return Q===void 0&&(Q=new Gr,b[q]=Q),Q.getHandSpace()};function D(q){let Q=E.indexOf(q.inputSource);if(Q===-1)return;let pe=b[Q];pe!==void 0&&(pe.update(q.inputSource,q.frame,l||o),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let q=0;q<b.length;q++){let Q=E[q];Q!==null&&(E[q]=null,b[q].disconnect(Q))}R=null,P=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(y),f=null,d=null,u=null,s=null,g=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ee=null,Te=null;M.depth&&(Te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?jr:zr,Ee=M.stencil?Kr:ws);let Le={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new $t(d.textureWidth,d.textureHeight,{format:ci,type:jn,depthTexture:new Zo(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new $t(f.framebufferWidth,f.framebufferHeight,{format:ci,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(q){for(let Q=0;Q<q.removed.length;Q++){let pe=q.removed[Q],Ee=E.indexOf(pe);Ee>=0&&(E[Ee]=null,b[Ee].disconnect(pe))}for(let Q=0;Q<q.added.length;Q++){let pe=q.added[Q],Ee=E.indexOf(pe);if(Ee===-1){for(let Le=0;Le<b.length;Le++)if(Le>=E.length){E.push(pe),Ee=Le;break}else if(E[Le]===null){E[Le]=pe,Ee=Le;break}if(Ee===-1)break}let Te=b[Ee];Te&&Te.connect(pe)}}let L=new V,z=new V;function U(q,Q,pe){L.setFromMatrixPosition(Q.matrixWorld),z.setFromMatrixPosition(pe.matrixWorld);let Ee=L.distanceTo(z),Te=Q.projectionMatrix.elements,Le=pe.projectionMatrix.elements,Xe=Te[14]/(Te[10]-1),N=Te[14]/(Te[10]+1),W=(Te[9]+1)/Te[5],Z=(Te[9]-1)/Te[5],se=(Te[8]-1)/Te[0],K=(Le[8]+1)/Le[0],oe=Xe*se,he=Xe*K,fe=Ee/(-se+K),ye=fe*-se;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ye),q.translateZ(fe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Te[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ae=Xe+fe,F=N+fe,I=oe-ye,G=he+(Ee-ye),J=W*N/F*Ae,le=Z*N/F*Ae;q.projectionMatrix.makePerspective(I,G,J,le,Ae,F),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function k(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,pe=q.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),T.near=_.near=S.near=Q,T.far=_.far=S.far=pe,(R!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,P=T.far),T.layers.mask=q.layers.mask|6,S.layers.mask=T.layers.mask&3,_.layers.mask=T.layers.mask&5;let Ee=q.parent,Te=T.cameras;k(T,Ee);for(let Le=0;Le<Te.length;Le++)k(Te[Le],Ee);Te.length===2?U(T,S,_):T.projectionMatrix.copy(S.projectionMatrix),j(q,T,Ee)};function j(q,Q,pe){pe===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Hr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(q){return p[q]};let $=null;function ie(q,Q){if(h=Q.getViewerPose(l||o),x=Q,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let Ee=!1;pe.length!==T.cameras.length&&(T.cameras.length=0,Ee=!0);for(let N=0;N<pe.length;N++){let W=pe[N],Z=null;if(f!==null)Z=f.getViewport(W);else{let K=u.getViewSubImage(d,W);Z=K.viewport,N===0&&(e.setRenderTargetTextures(g,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(g))}let se=w[N];se===void 0&&(se=new Gt,se.layers.enable(N),se.viewport=new lt,w[N]=se),se.matrix.fromArray(W.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(W.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Z.x,Z.y,Z.width,Z.height),N===0&&(T.matrix.copy(se.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ee===!0&&T.cameras.push(se)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let N=u.getDepthInformation(pe[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<pe.length;N++){let W=pe[N].camera;if(W){let Z=p[W];Z||(Z=new $o,p[W]=Z);let se=u.getCameraImage(W);Z.sourceTexture=se}}}}for(let pe=0;pe<b.length;pe++){let Ee=E[pe],Te=b[pe];Ee!==null&&Te!==void 0&&Te.update(Ee,Q,l||o)}$&&$(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ce=new Sp;ce.setAnimationLoop(ie),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},ar=new vn,Ly=new Ge;function Dy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Su(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,g=M.envMapRotation;y&&(m.envMap.value=y,ar.copy(g),ar.x*=-1,ar.y*=-1,ar.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(ar)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let g=y.program;i.uniformBlockBinding(M,g)}function l(M,y){let g=s[M.id];g===void 0&&(x(M),g=h(M),s[M.id]=g,M.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(M,b);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let y=u();M.__bindingPointIndex=y;let g=n.createBuffer(),b=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,g),g}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],g=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,C=g.length;E<C;E++){let A=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,_=A.length;S<_;S++){let w=A[S];if(f(w,E,S,b)===!0){let T=w.__offset,R=Array.isArray(w.value)?w.value:[w.value],P=0;for(let D=0;D<R.length;D++){let B=R[D],H=v(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,T+P,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,P),P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,y,g,b){let E=M.value,C=y+"_"+g;if(b[C]===void 0)return typeof E=="number"||typeof E=="boolean"?b[C]=E:b[C]=E.clone(),!0;{let A=b[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return b[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function x(M){let y=M.uniforms,g=0,b=16;for(let C=0,A=y.length;C<A;C++){let S=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,w=S.length;_<w;_++){let T=S[_],R=Array.isArray(T.value)?T.value:[T.value];for(let P=0,D=R.length;P<D;P++){let B=R[P],H=v(B),L=g%b,z=L%H.boundary,U=L+z;g+=z,U!==0&&b-U<H.storage&&(g+=b-U),T.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=g,g+=H.storage}}}let E=g%b;return E>0&&(g+=b-E),M.__size=g,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var zl=class{constructor(e={}){let{canvas:t=Zd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,b=!1;this._outputColorSpace=It;let E=0,C=0,A=null,S=-1,_=null,w=new lt,T=new lt,R=null,P=new Ue(0),D=0,B=t.width,H=t.height,L=1,z=null,U=null,k=new lt(0,0,B,H),j=new lt(0,0,B,H),$=!1,ie=new Xr,ce=!1,q=!1,Q=new Ge,pe=new V,Ee=new lt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Xe(){return A===null?L:1}let N=i;function W(O,re){return t.getContext(O,re)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let re="webgl2";if(N=W(re,O),N===null)throw W(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Z,se,K,oe,he,fe,ye,Ae,F,I,G,J,le,X,me,ue,ne,te,ee,de,xe,Re,Se,Fe;function Y(){Z=new j2(N),Z.init(),Re=new Cy(N,Z),se=new X2(N,Z,e,Re),K=new Ay(N,Z),se.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),oe=new tv(N),he=new py,fe=new Ry(N,Z,K,he,se,Re,oe),ye=new Y2(g),Ae=new K2(g),F=new ag(N),Se=new G2(N,F),I=new Q2(N,F,oe,Se),G=new iv(N,I,F,oe),ee=new nv(N,se,fe),ue=new q2(he),J=new dy(g,ye,Ae,Z,se,Se,ue),le=new Dy(g,he),X=new gy,me=new by(Z),te=new V2(g,ye,Ae,K,G,f,c),ne=new Sy(g,G,se),Fe=new Uy(N,oe,se,K),de=new W2(N,Z,oe),xe=new ev(N,Z,oe),oe.programs=J.programs,g.capabilities=se,g.extensions=Z,g.properties=he,g.renderLists=X,g.shadowMap=ne,g.state=K,g.info=oe}Y();let Me=new Gu(g,N);this.xr=Me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let O=Z.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Z.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(O){O!==void 0&&(L=O,this.setSize(B,H,!1))},this.getSize=function(O){return O.set(B,H)},this.setSize=function(O,re,ge=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=O,H=re,t.width=Math.floor(O*L),t.height=Math.floor(re*L),ge===!0&&(t.style.width=O+"px",t.style.height=re+"px"),this.setViewport(0,0,O,re)},this.getDrawingBufferSize=function(O){return O.set(B*L,H*L).floor()},this.setDrawingBufferSize=function(O,re,ge){B=O,H=re,L=ge,t.width=Math.floor(O*ge),t.height=Math.floor(re*ge),this.setViewport(0,0,O,re)},this.getCurrentViewport=function(O){return O.copy(w)},this.getViewport=function(O){return O.copy(k)},this.setViewport=function(O,re,ge,ve){O.isVector4?k.set(O.x,O.y,O.z,O.w):k.set(O,re,ge,ve),K.viewport(w.copy(k).multiplyScalar(L).round())},this.getScissor=function(O){return O.copy(j)},this.setScissor=function(O,re,ge,ve){O.isVector4?j.set(O.x,O.y,O.z,O.w):j.set(O,re,ge,ve),K.scissor(T.copy(j).multiplyScalar(L).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(O){K.setScissorTest($=O)},this.setOpaqueSort=function(O){z=O},this.setTransparentSort=function(O){U=O},this.getClearColor=function(O){return O.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(O=!0,re=!0,ge=!0){let ve=0;if(O){let ae=!1;if(A!==null){let Pe=A.texture.format;ae=Pe===rl||Pe===sl||Pe===il}if(ae){let Pe=A.texture.type,ze=Pe===jn||Pe===ws||Pe===Jr||Pe===Kr||Pe===el||Pe===tl,We=te.getClearColor(),Ve=te.getClearAlpha(),je=We.r,tt=We.g,Ze=We.b;ze?(x[0]=je,x[1]=tt,x[2]=Ze,x[3]=Ve,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=je,v[1]=tt,v[2]=Ze,v[3]=Ve,N.clearBufferiv(N.COLOR,0,v))}else ve|=N.COLOR_BUFFER_BIT}re&&(ve|=N.DEPTH_BUFFER_BIT),ge&&(ve|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",we,!1),te.dispose(),X.dispose(),me.dispose(),he.dispose(),ye.dispose(),Ae.dispose(),G.dispose(),Se.dispose(),Fe.dispose(),J.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ft),Me.removeEventListener("sessionend",gi),ni.stop()};function Ce(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let O=oe.autoReset,re=ne.enabled,ge=ne.autoUpdate,ve=ne.needsUpdate,ae=ne.type;Y(),oe.autoReset=O,ne.enabled=re,ne.autoUpdate=ge,ne.needsUpdate=ve,ne.type=ae}function we(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function be(O){let re=O.target;re.removeEventListener("dispose",be),Ie(re)}function Ie(O){De(O),he.remove(O)}function De(O){let re=he.get(O).programs;re!==void 0&&(re.forEach(function(ge){J.releaseProgram(ge)}),O.isShaderMaterial&&J.releaseShaderCache(O))}this.renderBufferDirect=function(O,re,ge,ve,ae,Pe){re===null&&(re=Te);let ze=ae.isMesh&&ae.matrixWorld.determinant()<0,We=Sm(O,re,ge,ve,ae);K.setMaterial(ve,ze);let Ve=ge.index,je=1;if(ve.wireframe===!0){if(Ve=I.getWireframeAttribute(ge),Ve===void 0)return;je=2}let tt=ge.drawRange,Ze=ge.attributes.position,ut=tt.start*je,_t=(tt.start+tt.count)*je;Pe!==null&&(ut=Math.max(ut,Pe.start*je),_t=Math.min(_t,(Pe.start+Pe.count)*je)),Ve!==null?(ut=Math.max(ut,0),_t=Math.min(_t,Ve.count)):Ze!=null&&(ut=Math.max(ut,0),_t=Math.min(_t,Ze.count));let Vt=_t-ut;if(Vt<0||Vt===1/0)return;Se.setup(ae,ve,We,ge,Ve);let Rt,Et=de;if(Ve!==null&&(Rt=F.get(Ve),Et=xe,Et.setIndex(Rt)),ae.isMesh)ve.wireframe===!0?(K.setLineWidth(ve.wireframeLinewidth*Xe()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(ae.isLine){let Ke=ve.linewidth;Ke===void 0&&(Ke=1),K.setLineWidth(Ke*Xe()),ae.isLineSegments?Et.setMode(N.LINES):ae.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else ae.isPoints?Et.setMode(N.POINTS):ae.isSprite&&Et.setMode(N.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Et.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Ke=ae._multiDrawStarts,Nt=ae._multiDrawCounts,mt=ae._multiDrawCount,Xn=Ve?F.get(Ve).bytesPerElement:1,Er=he.get(ve).currentProgram.getUniforms();for(let qn=0;qn<mt;qn++)Er.setValue(N,"_gl_DrawID",qn),Et.render(Ke[qn]/Xn,Nt[qn])}else if(ae.isInstancedMesh)Et.renderInstances(ut,Vt,ae.count);else if(ge.isInstancedBufferGeometry){let Ke=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Nt=Math.min(ge.instanceCount,Ke);Et.renderInstances(ut,Vt,Nt)}else Et.render(ut,Vt)};function qe(O,re,ge){O.transparent===!0&&O.side===sn&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,Va(O,re,ge),O.side=$i,O.needsUpdate=!0,Va(O,re,ge),O.side=sn):Va(O,re,ge)}this.compile=function(O,re,ge=null){ge===null&&(ge=O),p=me.get(ge),p.init(re),y.push(p),ge.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),O!==ge&&O.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),p.setupLights();let ve=new Set;return O.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Pe=ae.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let We=Pe[ze];qe(We,ge,ae),ve.add(We)}else qe(Pe,ge,ae),ve.add(Pe)}),p=y.pop(),ve},this.compileAsync=function(O,re,ge=null){let ve=this.compile(O,re,ge);return new Promise(ae=>{function Pe(){if(ve.forEach(function(ze){he.get(ze).currentProgram.isReady()&&ve.delete(ze)}),ve.size===0){ae(O);return}setTimeout(Pe,10)}Z.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let $e=null;function St(O){$e&&$e(O)}function Ft(){ni.stop()}function gi(){ni.start()}let ni=new Sp;ni.setAnimationLoop(St),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(O){$e=O,Me.setAnimationLoop(O),O===null?ni.stop():ni.start()},Me.addEventListener("sessionstart",Ft),Me.addEventListener("sessionend",gi),this.render=function(O,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(re),re=Me.getCamera()),O.isScene===!0&&O.onBeforeRender(g,O,re,A),p=me.get(O,y.length),p.init(re),y.push(p),Q.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ie.setFromProjectionMatrix(Q,_i,re.reversedDepth),q=this.localClippingEnabled,ce=ue.init(this.clippingPlanes,q),m=X.get(O,M.length),m.init(),M.push(m),Me.enabled===!0&&Me.isPresenting===!0){let Pe=g.xr.getDepthSensingMesh();Pe!==null&&Eh(Pe,re,-1/0,g.sortObjects)}Eh(O,re,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(z,U),Le=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Le&&te.addToRenderList(m,O),this.info.render.frame++,ce===!0&&ue.beginShadows();let ge=p.state.shadowsArray;ne.render(ge,O,re),ce===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=m.opaque,ae=m.transmissive;if(p.setupLights(),re.isArrayCamera){let Pe=re.cameras;if(ae.length>0)for(let ze=0,We=Pe.length;ze<We;ze++){let Ve=Pe[ze];Pf(ve,ae,O,Ve)}Le&&te.render(O);for(let ze=0,We=Pe.length;ze<We;ze++){let Ve=Pe[ze];If(m,O,Ve,Ve.viewport)}}else ae.length>0&&Pf(ve,ae,O,re),Le&&te.render(O),If(m,O,re);A!==null&&C===0&&(fe.updateMultisampleRenderTarget(A),fe.updateRenderTargetMipmap(A)),O.isScene===!0&&O.onAfterRender(g,O,re),Se.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],ce===!0&&ue.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Eh(O,re,ge,ve){if(O.visible===!1)return;if(O.layers.test(re.layers)){if(O.isGroup)ge=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(re);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||ie.intersectsSprite(O)){ve&&Ee.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Q);let ze=G.update(O),We=O.material;We.visible&&m.push(O,ze,We,ge,Ee.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||ie.intersectsObject(O))){let ze=G.update(O),We=O.material;if(ve&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Ee.copy(O.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ee.copy(ze.boundingSphere.center)),Ee.applyMatrix4(O.matrixWorld).applyMatrix4(Q)),Array.isArray(We)){let Ve=ze.groups;for(let je=0,tt=Ve.length;je<tt;je++){let Ze=Ve[je],ut=We[Ze.materialIndex];ut&&ut.visible&&m.push(O,ze,ut,ge,Ee.z,Ze)}}else We.visible&&m.push(O,ze,We,ge,Ee.z,null)}}let Pe=O.children;for(let ze=0,We=Pe.length;ze<We;ze++)Eh(Pe[ze],re,ge,ve)}function If(O,re,ge,ve){let ae=O.opaque,Pe=O.transmissive,ze=O.transparent;p.setupLightsView(ge),ce===!0&&ue.setGlobalState(g.clippingPlanes,ge),ve&&K.viewport(w.copy(ve)),ae.length>0&&ka(ae,re,ge),Pe.length>0&&ka(Pe,re,ge),ze.length>0&&ka(ze,re,ge),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Pf(O,re,ge,ve){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ve.id]===void 0&&(p.state.transmissionRenderTarget[ve.id]=new $t(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Fi:jn,minFilter:Pt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[ve.id],ze=ve.viewport||w;Pe.setSize(ze.z*g.transmissionResolutionScale,ze.w*g.transmissionResolutionScale);let We=g.getRenderTarget(),Ve=g.getActiveCubeFace(),je=g.getActiveMipmapLevel();g.setRenderTarget(Pe),g.getClearColor(P),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear(),Le&&te.render(ge);let tt=g.toneMapping;g.toneMapping=es;let Ze=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),p.setupLightsView(ve),ce===!0&&ue.setGlobalState(g.clippingPlanes,ve),ka(O,ge,ve),fe.updateMultisampleRenderTarget(Pe),fe.updateRenderTargetMipmap(Pe),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let _t=0,Vt=re.length;_t<Vt;_t++){let Rt=re[_t],Et=Rt.object,Ke=Rt.geometry,Nt=Rt.material,mt=Rt.group;if(Nt.side===sn&&Et.layers.test(ve.layers)){let Xn=Nt.side;Nt.side=ln,Nt.needsUpdate=!0,Lf(Et,ge,ve,Ke,Nt,mt),Nt.side=Xn,Nt.needsUpdate=!0,ut=!0}}ut===!0&&(fe.updateMultisampleRenderTarget(Pe),fe.updateRenderTargetMipmap(Pe))}g.setRenderTarget(We,Ve,je),g.setClearColor(P,D),Ze!==void 0&&(ve.viewport=Ze),g.toneMapping=tt}function ka(O,re,ge){let ve=re.isScene===!0?re.overrideMaterial:null;for(let ae=0,Pe=O.length;ae<Pe;ae++){let ze=O[ae],We=ze.object,Ve=ze.geometry,je=ze.group,tt=ze.material;tt.allowOverride===!0&&ve!==null&&(tt=ve),We.layers.test(ge.layers)&&Lf(We,re,ge,Ve,tt,je)}}function Lf(O,re,ge,ve,ae,Pe){O.onBeforeRender(g,re,ge,ve,ae,Pe),O.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ae.onBeforeRender(g,re,ge,ve,O,Pe),ae.transparent===!0&&ae.side===sn&&ae.forceSinglePass===!1?(ae.side=ln,ae.needsUpdate=!0,g.renderBufferDirect(ge,re,ve,ae,O,Pe),ae.side=$i,ae.needsUpdate=!0,g.renderBufferDirect(ge,re,ve,ae,O,Pe),ae.side=sn):g.renderBufferDirect(ge,re,ve,ae,O,Pe),O.onAfterRender(g,re,ge,ve,ae,Pe)}function Va(O,re,ge){re.isScene!==!0&&(re=Te);let ve=he.get(O),ae=p.state.lights,Pe=p.state.shadowsArray,ze=ae.state.version,We=J.getParameters(O,ae.state,Pe,re,ge),Ve=J.getProgramCacheKey(We),je=ve.programs;ve.environment=O.isMeshStandardMaterial?re.environment:null,ve.fog=re.fog,ve.envMap=(O.isMeshStandardMaterial?Ae:ye).get(O.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&O.envMap===null?re.environmentRotation:O.envMapRotation,je===void 0&&(O.addEventListener("dispose",be),je=new Map,ve.programs=je);let tt=je.get(Ve);if(tt!==void 0){if(ve.currentProgram===tt&&ve.lightsStateVersion===ze)return Uf(O,We),tt}else We.uniforms=J.getUniforms(O),O.onBeforeCompile(We,g),tt=J.acquireProgram(We,Ve),je.set(Ve,tt),ve.uniforms=We.uniforms;let Ze=ve.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ze.clippingPlanes=ue.uniform),Uf(O,We),ve.needsLights=Am(O),ve.lightsStateVersion=ze,ve.needsLights&&(Ze.ambientLightColor.value=ae.state.ambient,Ze.lightProbe.value=ae.state.probe,Ze.directionalLights.value=ae.state.directional,Ze.directionalLightShadows.value=ae.state.directionalShadow,Ze.spotLights.value=ae.state.spot,Ze.spotLightShadows.value=ae.state.spotShadow,Ze.rectAreaLights.value=ae.state.rectArea,Ze.ltc_1.value=ae.state.rectAreaLTC1,Ze.ltc_2.value=ae.state.rectAreaLTC2,Ze.pointLights.value=ae.state.point,Ze.pointLightShadows.value=ae.state.pointShadow,Ze.hemisphereLights.value=ae.state.hemi,Ze.directionalShadowMap.value=ae.state.directionalShadowMap,Ze.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ze.spotShadowMap.value=ae.state.spotShadowMap,Ze.spotLightMatrix.value=ae.state.spotLightMatrix,Ze.spotLightMap.value=ae.state.spotLightMap,Ze.pointShadowMap.value=ae.state.pointShadowMap,Ze.pointShadowMatrix.value=ae.state.pointShadowMatrix),ve.currentProgram=tt,ve.uniformsList=null,tt}function Df(O){if(O.uniformsList===null){let re=O.currentProgram.getUniforms();O.uniformsList=to.seqWithValue(re.seq,O.uniforms)}return O.uniformsList}function Uf(O,re){let ge=he.get(O);ge.outputColorSpace=re.outputColorSpace,ge.batching=re.batching,ge.batchingColor=re.batchingColor,ge.instancing=re.instancing,ge.instancingColor=re.instancingColor,ge.instancingMorph=re.instancingMorph,ge.skinning=re.skinning,ge.morphTargets=re.morphTargets,ge.morphNormals=re.morphNormals,ge.morphColors=re.morphColors,ge.morphTargetsCount=re.morphTargetsCount,ge.numClippingPlanes=re.numClippingPlanes,ge.numIntersection=re.numClipIntersection,ge.vertexAlphas=re.vertexAlphas,ge.vertexTangents=re.vertexTangents,ge.toneMapping=re.toneMapping}function Sm(O,re,ge,ve,ae){re.isScene!==!0&&(re=Te),fe.resetTextureUnits();let Pe=re.fog,ze=ve.isMeshStandardMaterial?re.environment:null,We=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qs,Ve=(ve.isMeshStandardMaterial?Ae:ye).get(ve.envMap||ze),je=ve.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,tt=!!ge.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Ze=!!ge.morphAttributes.position,ut=!!ge.morphAttributes.normal,_t=!!ge.morphAttributes.color,Vt=es;ve.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Vt=g.toneMapping);let Rt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Et=Rt!==void 0?Rt.length:0,Ke=he.get(ve),Nt=p.state.lights;if(ce===!0&&(q===!0||O!==_)){let An=O===_&&ve.id===S;ue.setState(ve,O,An)}let mt=!1;ve.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Nt.state.version||Ke.outputColorSpace!==We||ae.isBatchedMesh&&Ke.batching===!1||!ae.isBatchedMesh&&Ke.batching===!0||ae.isBatchedMesh&&Ke.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ke.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ke.instancing===!1||!ae.isInstancedMesh&&Ke.instancing===!0||ae.isSkinnedMesh&&Ke.skinning===!1||!ae.isSkinnedMesh&&Ke.skinning===!0||ae.isInstancedMesh&&Ke.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ke.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ke.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ke.instancingMorph===!1&&ae.morphTexture!==null||Ke.envMap!==Ve||ve.fog===!0&&Ke.fog!==Pe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ue.numPlanes||Ke.numIntersection!==ue.numIntersection)||Ke.vertexAlphas!==je||Ke.vertexTangents!==tt||Ke.morphTargets!==Ze||Ke.morphNormals!==ut||Ke.morphColors!==_t||Ke.toneMapping!==Vt||Ke.morphTargetsCount!==Et)&&(mt=!0):(mt=!0,Ke.__version=ve.version);let Xn=Ke.currentProgram;mt===!0&&(Xn=Va(ve,re,ae));let Er=!1,qn=!1,Eo=!1,Bt=Xn.getUniforms(),ii=Ke.uniforms;if(K.useProgram(Xn.program)&&(Er=!0,qn=!0,Eo=!0),ve.id!==S&&(S=ve.id,qn=!0),Er||_!==O){K.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Bt.setValue(N,"projectionMatrix",O.projectionMatrix),Bt.setValue(N,"viewMatrix",O.matrixWorldInverse);let On=Bt.map.cameraPosition;On!==void 0&&On.setValue(N,pe.setFromMatrixPosition(O.matrixWorld)),se.logarithmicDepthBuffer&&Bt.setValue(N,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Bt.setValue(N,"isOrthographic",O.isOrthographicCamera===!0),_!==O&&(_=O,qn=!0,Eo=!0)}if(ae.isSkinnedMesh){Bt.setOptional(N,ae,"bindMatrix"),Bt.setOptional(N,ae,"bindMatrixInverse");let An=ae.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Bt.setValue(N,"boneTexture",An.boneTexture,fe))}ae.isBatchedMesh&&(Bt.setOptional(N,ae,"batchingTexture"),Bt.setValue(N,"batchingTexture",ae._matricesTexture,fe),Bt.setOptional(N,ae,"batchingIdTexture"),Bt.setValue(N,"batchingIdTexture",ae._indirectTexture,fe),Bt.setOptional(N,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Bt.setValue(N,"batchingColorTexture",ae._colorsTexture,fe));let si=ge.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ee.update(ae,ge,Xn),(qn||Ke.receiveShadow!==ae.receiveShadow)&&(Ke.receiveShadow=ae.receiveShadow,Bt.setValue(N,"receiveShadow",ae.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(ii.envMap.value=Ve,ii.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&re.environment!==null&&(ii.envMapIntensity.value=re.environmentIntensity),qn&&(Bt.setValue(N,"toneMappingExposure",g.toneMappingExposure),Ke.needsLights&&Tm(ii,Eo),Pe&&ve.fog===!0&&le.refreshFogUniforms(ii,Pe),le.refreshMaterialUniforms(ii,ve,L,H,p.state.transmissionRenderTarget[O.id]),to.upload(N,Df(Ke),ii,fe)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(to.upload(N,Df(Ke),ii,fe),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Bt.setValue(N,"center",ae.center),Bt.setValue(N,"modelViewMatrix",ae.modelViewMatrix),Bt.setValue(N,"normalMatrix",ae.normalMatrix),Bt.setValue(N,"modelMatrix",ae.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let An=ve.uniformsGroups;for(let On=0,wh=An.length;On<wh;On++){let Bs=An[On];Fe.update(Bs,Xn),Fe.bind(Bs,Xn)}}return Xn}function Tm(O,re){O.ambientLightColor.needsUpdate=re,O.lightProbe.needsUpdate=re,O.directionalLights.needsUpdate=re,O.directionalLightShadows.needsUpdate=re,O.pointLights.needsUpdate=re,O.pointLightShadows.needsUpdate=re,O.spotLights.needsUpdate=re,O.spotLightShadows.needsUpdate=re,O.rectAreaLights.needsUpdate=re,O.hemisphereLights.needsUpdate=re}function Am(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(O,re,ge){let ve=he.get(O);ve.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),he.get(O.texture).__webglTexture=re,he.get(O.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:ge,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,re){let ge=he.get(O);ge.__webglFramebuffer=re,ge.__useDefaultFramebuffer=re===void 0};let Rm=N.createFramebuffer();this.setRenderTarget=function(O,re=0,ge=0){A=O,E=re,C=ge;let ve=!0,ae=null,Pe=!1,ze=!1;if(O){let Ve=he.get(O);if(Ve.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(N.FRAMEBUFFER,null),ve=!1;else if(Ve.__webglFramebuffer===void 0)fe.setupRenderTarget(O);else if(Ve.__hasExternalTextures)fe.rebindTextures(O,he.get(O.texture).__webglTexture,he.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ze=O.depthTexture;if(Ve.__boundDepthTexture!==Ze){if(Ze!==null&&he.has(Ze)&&(O.width!==Ze.image.width||O.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(O)}}let je=O.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ze=!0);let tt=he.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(tt[re])?ae=tt[re][ge]:ae=tt[re],Pe=!0):O.samples>0&&fe.useMultisampledRTT(O)===!1?ae=he.get(O).__webglMultisampledFramebuffer:Array.isArray(tt)?ae=tt[ge]:ae=tt,w.copy(O.viewport),T.copy(O.scissor),R=O.scissorTest}else w.copy(k).multiplyScalar(L).floor(),T.copy(j).multiplyScalar(L).floor(),R=$;if(ge!==0&&(ae=Rm),K.bindFramebuffer(N.FRAMEBUFFER,ae)&&ve&&K.drawBuffers(O,ae),K.viewport(w),K.scissor(T),K.setScissorTest(R),Pe){let Ve=he.get(O.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve.__webglTexture,ge)}else if(ze){let Ve=re;for(let je=0;je<O.textures.length;je++){let tt=he.get(O.textures[je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+je,tt.__webglTexture,ge,Ve)}}else if(O!==null&&ge!==0){let Ve=he.get(O.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ve.__webglTexture,ge)}S=-1},this.readRenderTargetPixels=function(O,re,ge,ve,ae,Pe,ze,We=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=he.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve){K.bindFramebuffer(N.FRAMEBUFFER,Ve);try{let je=O.textures[We],tt=je.format,Ze=je.type;if(!se.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=O.width-ve&&ge>=0&&ge<=O.height-ae&&(O.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We),N.readPixels(re,ge,ve,ae,Re.convert(tt),Re.convert(Ze),Pe))}finally{let je=A!==null?he.get(A).__webglFramebuffer:null;K.bindFramebuffer(N.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(O,re,ge,ve,ae,Pe,ze,We=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=he.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve)if(re>=0&&re<=O.width-ve&&ge>=0&&ge<=O.height-ae){K.bindFramebuffer(N.FRAMEBUFFER,Ve);let je=O.textures[We],tt=je.format,Ze=je.type;if(!se.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.bufferData(N.PIXEL_PACK_BUFFER,Pe.byteLength,N.STREAM_READ),O.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+We),N.readPixels(re,ge,ve,ae,Re.convert(tt),Re.convert(Ze),0);let _t=A!==null?he.get(A).__webglFramebuffer:null;K.bindFramebuffer(N.FRAMEBUFFER,_t);let Vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $d(N,Vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ut),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Pe),N.deleteBuffer(ut),N.deleteSync(Vt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,re=null,ge=0){let ve=Math.pow(2,-ge),ae=Math.floor(O.image.width*ve),Pe=Math.floor(O.image.height*ve),ze=re!==null?re.x:0,We=re!==null?re.y:0;fe.setTexture2D(O,0),N.copyTexSubImage2D(N.TEXTURE_2D,ge,0,0,ze,We,ae,Pe),K.unbindTexture()};let Cm=N.createFramebuffer(),Im=N.createFramebuffer();this.copyTextureToTexture=function(O,re,ge=null,ve=null,ae=0,Pe=null){Pe===null&&(ae!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=ae,ae=0):Pe=0);let ze,We,Ve,je,tt,Ze,ut,_t,Vt,Rt=O.isCompressedTexture?O.mipmaps[Pe]:O.image;if(ge!==null)ze=ge.max.x-ge.min.x,We=ge.max.y-ge.min.y,Ve=ge.isBox3?ge.max.z-ge.min.z:1,je=ge.min.x,tt=ge.min.y,Ze=ge.isBox3?ge.min.z:0;else{let si=Math.pow(2,-ae);ze=Math.floor(Rt.width*si),We=Math.floor(Rt.height*si),O.isDataArrayTexture?Ve=Rt.depth:O.isData3DTexture?Ve=Math.floor(Rt.depth*si):Ve=1,je=0,tt=0,Ze=0}ve!==null?(ut=ve.x,_t=ve.y,Vt=ve.z):(ut=0,_t=0,Vt=0);let Et=Re.convert(re.format),Ke=Re.convert(re.type),Nt;re.isData3DTexture?(fe.setTexture3D(re,0),Nt=N.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(fe.setTexture2DArray(re,0),Nt=N.TEXTURE_2D_ARRAY):(fe.setTexture2D(re,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,re.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,re.unpackAlignment);let mt=N.getParameter(N.UNPACK_ROW_LENGTH),Xn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Er=N.getParameter(N.UNPACK_SKIP_PIXELS),qn=N.getParameter(N.UNPACK_SKIP_ROWS),Eo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,je),N.pixelStorei(N.UNPACK_SKIP_ROWS,tt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);let Bt=O.isDataArrayTexture||O.isData3DTexture,ii=re.isDataArrayTexture||re.isData3DTexture;if(O.isDepthTexture){let si=he.get(O),An=he.get(re),On=he.get(si.__renderTarget),wh=he.get(An.__renderTarget);K.bindFramebuffer(N.READ_FRAMEBUFFER,On.__webglFramebuffer),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,wh.__webglFramebuffer);for(let Bs=0;Bs<Ve;Bs++)Bt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(O).__webglTexture,ae,Ze+Bs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.get(re).__webglTexture,Pe,Vt+Bs)),N.blitFramebuffer(je,tt,ze,We,ut,_t,ze,We,N.DEPTH_BUFFER_BIT,N.NEAREST);K.bindFramebuffer(N.READ_FRAMEBUFFER,null),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ae!==0||O.isRenderTargetTexture||he.has(O)){let si=he.get(O),An=he.get(re);K.bindFramebuffer(N.READ_FRAMEBUFFER,Cm),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,Im);for(let On=0;On<Ve;On++)Bt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,si.__webglTexture,ae,Ze+On):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,si.__webglTexture,ae),ii?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,An.__webglTexture,Pe,Vt+On):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,An.__webglTexture,Pe),ae!==0?N.blitFramebuffer(je,tt,ze,We,ut,_t,ze,We,N.COLOR_BUFFER_BIT,N.NEAREST):ii?N.copyTexSubImage3D(Nt,Pe,ut,_t,Vt+On,je,tt,ze,We):N.copyTexSubImage2D(Nt,Pe,ut,_t,je,tt,ze,We);K.bindFramebuffer(N.READ_FRAMEBUFFER,null),K.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ii?O.isDataTexture||O.isData3DTexture?N.texSubImage3D(Nt,Pe,ut,_t,Vt,ze,We,Ve,Et,Ke,Rt.data):re.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,Pe,ut,_t,Vt,ze,We,Ve,Et,Rt.data):N.texSubImage3D(Nt,Pe,ut,_t,Vt,ze,We,Ve,Et,Ke,Rt):O.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Pe,ut,_t,ze,We,Et,Ke,Rt.data):O.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Pe,ut,_t,Rt.width,Rt.height,Et,Rt.data):N.texSubImage2D(N.TEXTURE_2D,Pe,ut,_t,ze,We,Et,Ke,Rt);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Er),N.pixelStorei(N.UNPACK_SKIP_ROWS,qn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Eo),Pe===0&&re.generateMipmaps&&N.generateMipmap(Nt),K.unbindTexture()},this.initRenderTarget=function(O){he.get(O).__webglFramebuffer===void 0&&fe.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?fe.setTextureCube(O,0):O.isData3DTexture?fe.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?fe.setTexture2DArray(O,0):fe.setTexture2D(O,0),K.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,K.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Xu=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,Pp=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,Fy=`
  uniform float layer;
  ${Pp}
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
`,Lp=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,Dp=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,Ny=`
  uniform vec2 size;
  ${Lp}
  ${Dp}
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
`,Up=`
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
`,By=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${Xu}
  ${Up}
  ${Dp}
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
`,Oy=`
  ${Xu}
  ${Up}
  ${Pp}
  ${Lp}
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
`,zy=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Hy=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${Xu}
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
`,ky="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function Vy(n,e,t){let i=new Mi,s=new Ys,r=new ke(new xt(2,2));r.frustumCulled=!1,i.add(r);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let h=[r.geometry],u={depthBuffer:!1,type:jn},d={...u,minFilter:Pt,magFilter:Mt};function f(T,R,P={}){let D=new bt({vertexShader:ky,fragmentShader:T,uniforms:R,defines:P,depthTest:!1,depthWrite:!1});return h.push(D),D}function x(T,R,P=!0,D=0){r.material=R,T.texture.generateMipmaps=P&&T.texture.minFilter===Pt,n.setRenderTarget(T,D),n.render(i,s)}let v=64,m=v.toFixed(1),p={value:0},M=new Go(v,v,v,d);M.texture.wrapS=M.texture.wrapT=M.texture.wrapR=Ut;let y=f(Fy,{layer:p},{SIZE:m});for(let T=0;T<v;T++)p.value=T,x(M,y,T===v-1,T);let g={value:M.texture},b=new $t(1024,704,u);x(b,f(Ny,{noise:g,size:{value:new _e(1024,704)}})),h.push(M,b);let E=e*2,C=Math.round(e*1.17),A=new $t(E,C,d),S=new $t(E,C,{...d,format:Ss});x(S,f(Oy,{noise:g,extent:{value:e}}));let _=f(By,{noise:g,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),w=8;A.scissorTest=!0;for(let T=0;T<w;T++){let R=Math.floor(C*T/w);A.scissor.set(0,R,E,Math.floor(C*(T+1)/w)-R),x(A,_,T===w-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let T of h)T.dispose();return{clouds:A,surface:S,extent:e,users:0}}var Vl=new WeakMap;function Gy(n){let e=Vl.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),Vl.delete(n))}function Ip(n,e=new V){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var kl=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function Wy(n,e=new V){let i=Math.floor(n/9.5),s=n-i*9.5,r=Qe.smoothstep(s,2,3.3)*(1-Qe.smoothstep(s,3.3,6.6)),[o,a]=kl[(i*2%kl.length+kl.length)%kl.length];return e.set(o,a,r)}function Gl(n){let e=Ip(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new V}},i=new bt({uniforms:t,vertexShader:zy,fragmentShader:Hy,depthWrite:!1}),s=new ke(new xt(2,2),i);s.name="Orbital sunrise",s.frustumCulled=!1,s.renderOrder=1e3;let r=new _e,o;s.onBeforeRender=c=>{c.getDrawingBufferSize(r);let l=r.x*r.y>7e5?1120:704,h=Vl.get(c);if(!(o&&h?.extent>=l)){if(!h||h.extent<l){let u=Vy(c,l,l>704?96:64);h&&(h.clouds.dispose(),h.surface.dispose(),u.users=h.users),Vl.set(c,h=u)}o||h.users++,o=c,t.clouds.value=h.clouds.texture,t.surface.value=h.surface.texture}},i.addEventListener("dispose",()=>{o&&Gy(o),o=null}),n.add(s);function a(c,l){let h=Number.isFinite(l?.dawn)?Qe.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),Wy(c,t.strike.value)),t.night.value=1-Qe.smoothstep(h,.08,.4),Ip(h,e)}return{update:a,sun:e}}function Tt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new it,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Fp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let x=Fp(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Fp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new nt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<t;x++){let v=h.getComponent(d,x);a.setComponent(d+u,x,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ns=Math.PI*2,so=461329,ya=1579814,qu=662328,Wl=1127786,En=15115087,Ti=16764291,Si=9391138,va=4275002,Xl=2301730,_a=15125937;function hr(n){let e=new Map;function t(c,l,h,u=0,d=0,f=0){let x=h.index?h.toNonIndexed():h;x.translate(u,d,f);let v=x.attributes.position,m=new Ue(l),p=new Float32Array(v.count*3),M=new Float32Array(v.count*2);for(let y=0;y<v.count;y++)m.toArray(p,3*y),M[y*2]=(v.getX(y)+v.getZ(y)*.38)/95,M[y*2+1]=(v.getY(y)+v.getZ(y)*.19)/95;x.setAttribute("color",new nt(p,3)),x.setAttribute("uv",new nt(M,2)),e.has(c)||e.set(c,[]),e.get(c).push(x)}function i(c,l,h,u,d,f){let x=new gt(h.map(([v,m])=>new _e(v,m)));t(c,l,new _n(x,{depth:d,bevelEnabled:f>0,bevelSegments:3,bevelThickness:f,bevelSize:f}),0,0,u-d-f)}function s(c,l,h,u,d=8){let f=new Hn(h.map(x=>new V(...x)));t(c,l,new Jn(f,(h.length-1)*5,u,d))}function r(c,l,h,u,d,f,x,v=f,m=40){let p=new qt(f,v,x,m).rotateX(Math.PI/2);t(c,l,p,h,u,d-x/2)}function o(c,l,h,u,d,f,x){t(c,l,new cn(f,x,8,f>25?56:28),h,u,d)}function a(c=!1){for(let[l,h]of e){let u=Tt(h),d=new ke(u,l);if(n.add(d),c){let f=d.clone();f.scale.x=-1,n.add(f)}}e.clear()}return{cast:t,plate:i,wire:s,disc:r,rim:o,finish:a}}function Bp(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let s=new $n(t);return s.colorSpace=It,s.anisotropy=4,s}function Xy(){let n=Bp(256,t=>{let i=t.createImageData(256,256),s=314;for(let r=0;r<i.data.length;r+=4){s=Math.imul(s,1664525)+1013904223>>>0;let o=209+(s>>>27)+((r/4+(r>>10))%5<2?15:0);i.data[r]=i.data[r+1]=i.data[r+2]=o,i.data[r+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let r=0;r<=256;r+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*ns/16,l=a%2?22:32;t.lineTo(r+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Ut;let e=(t,i,s)=>new et({vertexColors:!0,metalness:t,roughness:i,...s});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new Wt({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new Wt({vertexColors:!0})}}function Op(n,e,t,i,s,r,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*ns/8,d=u+(a?1:-1)*ns/16,f=r*(h%2?.74:1),x=[f*Math.cos(u),f*Math.sin(u),0],v=[r*.29*Math.cos(d),r*.29*Math.sin(d),.4];c.push(0,0,r*.26,...a?x:v,...a?v:x)}let l=new it;l.setAttribute("position",new Be(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?Ti:En,l,t,i,s)}}function qy(n,{metal:e,shell:t,edge:i}){let s=hr(n),r=v=>[...v.slice(1).reverse().map(([m,p])=>[-m,p]),...v],o=v=>new $s(r(v).map(([m,p])=>new _e(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,p,M]of[[a,-27,qu,7],[c,-15,_a,7]]){let y=o(v);s.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,M)}let h=o(c).map(([v,m])=>[v*.944,m-12]);s.plate(t,ya,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([v,m])=>[v*.94,m-3]);s.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,p,M,y,g]of[[a,0,-22,10,so,t],[a,4,-14,2.7,Ti,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Si,e],[c,3,-9,3.4,En,e],[c,5,-7,1.25,Ti,e],[l,4,6,4,ya,e],[l,0,9,1.1,Si,e]])s.wire(g,y,r(v).map(([b,E])=>[b,E+m,p]),M);s.wire(e,En,r(c).map(([v,m])=>[.944*v,m-12,2]),2.4),s.finish();let d=hr(n),f=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],x=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,qu,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,p,M,y]of[[24,-29,25,ya,t],[15,-14,13,Si,e],[10,-8,8,_a,t],[1,-5,3,Ti,e],[0,-2,1,10344186,i],[20,-4,2,En,e],[39,-9,4,Si,e]])d.wire(y,M,f.map(([g,b],E)=>[g+v*Math.min(1,E/3),b,m-(E===0?32:0)]),p);d.wire(e,Si,x.map(([v,m])=>[v+18,m,-17]),12),d.wire(e,Ti,x.map(([v,m])=>[v+16,m,-6]),3),d.wire(e,En,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,En,702,-71,0,4,8,5,12),d.finish(!0)}function Np(n){let e=n==="attitude",t=n==="trim",i=Bp(512,s=>{s.translate(256,256);let r=s.createRadialGradient(0,0,3,0,0,256);if(r.addColorStop(0,e?"#ffc36a":"#20334a"),r.addColorStop(.24,e?"#6ab6e0":"#182c44"),r.addColorStop(.7,e?"#17497d":"#101929"),r.addColorStop(1,"#03050a"),s.fillStyle=r,s.fillRect(-256,-256,512,512),e){let c=s.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),s.fillStyle=c,s.fillRect(-256,0,512,256),s.fillStyle="#ffc466",s.fillRect(-256,-4,512,8),s.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;s.fillRect(-h/2,52*l,h,3)}}if(t){s.strokeStyle="#ffab40",s.lineWidth=17,s.shadowBlur=20,s.shadowColor="#fa661c",s.beginPath(),s.arc(0,6,148,Math.PI,ns),s.stroke(),s.fillStyle="#ffcc74",s.fillRect(-208,5,416,9),s.beginPath(),s.moveTo(0,24),s.lineTo(-48,122),s.lineTo(0,99),s.lineTo(48,122),s.fill();return}let o=e?36:60;s.textAlign="center",s.textBaseline="middle",s.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*ns/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(s.fillStyle=h?"#ffd486":"#d99b50",s.save(),s.rotate(l),s.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),s.restore(),!e&&h&&s.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(s.font="bold 26px monospace",s.fillStyle="#e0ad66",s.fillText(n==="brake"?"BRK %":"G",0,126));let a=s.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),s.fillStyle=a,s.fillRect(-256,-256,512,512)});return new Wt({map:i,color:new Ue(1.65,1.65,1.65)})}function Yy(n,{metal:e,shell:t,edge:i,lamp:s}){let r=hr(n),o=Np("trim");function a(p,M,y,g){r.disc(t,so,M,y,7,g+7,9,g+10),r.disc(e,Si,M,y,12,g+4,6,g+7),r.rim(e,Ti,M,y,12,g+3,2.3),r.rim(e,so,M,y,13,g,1.55);let b=new ke(new ji(g,64),p==="trim"?o:Np(p));return b.position.set(M,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);r.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),r.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),r.plate(e,En,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let M of[76,217])for(let y of[M===76?-155:-172,-265])r.disc(e,Si,p*M,y,5,4.3,5,5,12),r.disc(e,so,p*M,y,5.4,2,1,2,6)}r.finish();let u=new ft,d=hr(u);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,Ti,0,0,4,4,3,5,16),d.finish();let f=u.clone();u.position.copy(l.position),f.position.copy(h.position),n.add(u,f);let x=hr(n),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];x.plate(e,Si,v,12,18,5),x.plate(e,Ti,v,14,5,3),x.plate(t,ya,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];x.plate(e,En,m,12,16,5),x.plate(t,Wl,m,14,4,2);for(let p=0;p<3;p++){let M=364+28*p;x.disc(e,so,M,-313,19,12,4,13,24),x.rim(e,En,M,-313,19,9.5,1.8),x.cast(s,16777215,new Kt(8,16,10).scale(1,1,.49),M,-313,19)}for(let[p,M,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){x.disc(e,so,p,M,y+2,20,3,21),x.disc(e,Si,p,M,y+12,16,10,18);for(let g=0;g<20;g++){let b=ns*g/20;x.cast(e,En,new ct(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),M+16.6*Math.sin(b),y+7)}x.rim(e,Ti,p,M,y+12,15.5,1.4),x.disc(e,En,p,M,y+12.5,14.3,2),x.wire(e,Si,[[p-5,M+12,y+13],[p-2,M+5,y+13]],1)}return x.finish(!0),{needle:u,second:f,horizon:c}}function Zy(n,{glove:e,metal:t}){let i=new V(278,42,10),s=new V(.61,-.51,.67).normalize(),r=new V(-.46,.65,.86).projectOnPlane(s).normalize(),o=new V().crossVectors(s,r),a=new Ge().makeBasis(o,s,r).setPosition(i),c=(m,p,M=0)=>new V(Math.sin(M)*p,m,Math.cos(M)*p).applyMatrix4(a);function l(m,p,M,y=0,g=ns){let b=M.map(([C,A])=>new _e(A,C)),E=new bi(b,Math.ceil(32*g/ns),y,g);n.cast(m,p,E.applyMatrix4(a))}let h=(m,p,M)=>n.wire(t,En,m.map(([y,g])=>c(y,g,p).toArray()),M,6);l(e,va,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,_a,d,-.44,.97);for(let m of[-.44,.53])h(d,m,1.25);l(e,_a,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,qu,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,En,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let f=c(103,50.5);Op(n,t,f.x,f.y,f.z,14,new an().setFromRotationMatrix(a));let x=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,x);for(let m of[-.4,-.32])h(x,m,.95);for(let m=0;m<4;m++){let p=70-m*22,M=213+m*4,y=[12.8,13,12.2,10.5][m],g=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[M+5,p-1,-22],[M,p-4,-7],[M+4,p-8,7]];n.wire(e,Xl,g,y,12),n.cast(e,va,new Kt(y,12,8).scale(1,.98,1.2),...g[5]),n.wire(e,va,g.slice(1,5),y+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Xl,v,16,14),n.wire(e,va,v.slice(1,4),17.2,14),n.cast(e,va,new Kt(15.9,16,12),...v[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function $y(n,e){let{shell:t,glove:i,metal:s}=e,r=hr(n);r.plate(t,ya,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),r.disc(s,Si,0,0,7,59,41,56),r.disc(t,Wl,0,0,21,51,15,60),r.rim(s,En,0,0,21,48.5,4.4),r.disc(i,Xl,0,0,22,44,6),r.rim(s,Ti,0,0,22,43,1.3),Op(r,s,0,0,23,32),r.finish();let o=hr(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Xl,a,2,20,9),o.plate(s,En,a,8,5,5),o.plate(t,Wl,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(s,En,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,_a,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(s,Ti,new Kt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Wl,new Kt(20,24,12).scale(1,.42,.76),234,98,-2),Zy(o,e),o.finish(!0)}function zp(n){let e=new ft;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new ft;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=Xy();qy(e,i);let s=Yy(e,i);$y(t,i),n.add(e);function r(o,a,c){let l=Qe.clamp(a,-1,1);t.rotation.z=-.245*l,s.horizon.rotation.z=.38*l,s.needle.rotation.z=(c?-1:1)*ns*25/60,s.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return r(0,0,!1),{update:r}}var ro=Math.PI*2,ba=(n,e,t)=>new V(n,e,t),is=(n,e=.54,t=.31)=>new et({color:n,metalness:e,roughness:t}),Ma=n=>new Wt({color:n,toneMapped:!1}),Yu=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Ea(n,e){let t=e<.5?0:3,i=e*2-t/3,s=1-i;return s*s*s*n[t]+3*s*i*(s*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}function Jy(n,e,t){let[i,s,r]=Yu[e],o=[],a=[],c=[],l=[],h=t?[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0]:Array.from({length:11},(v,m)=>m/10),u=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053],d=t?24:40,f=h.length-1;for(let v=0;v<=d;v++){let m=v/d,p=Ea(i,m),M=Ea(s,m),y=Ea(r,m),g=-.155-.042*e-.115*Math.sin(m*Math.PI)+.235*m*m;for(let b=0;b<=f;b++){let E=h[b],C=b>10?-.16:.24,A=(M-y)*(C*Math.sin(Math.PI*E)-.11*E);t&&new Ue(u[b]).toArray(l,l.length);let S=o.length/3;if(o.push(n*p,Qe.lerp(M,y,E),g+A),a.push(m,E),v<d&&b<f){let _=S+f+1;c.push(S,S+1,_,_,S+1,_+1)}}}let x=new it;return x.setAttribute("position",new Be(o,3)),x.setAttribute("uv",new Be(a,2)),t&&x.setAttribute("color",new Be(l,3)),x.setIndex(c),x.computeVertexNormals(),x}function Ky(){return new bt({transparent:!0,depthWrite:!1,side:sn,forceSinglePass:!0,vertexShader:`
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
      }`})}function jy(n,e,t,i){let o=[0,.015,.035,.09,.47,.85,.97,1],a=[2169888,16171393,10717554,5392726,9993833,11834488,6706509,1580843],c=new nt(new Float32Array(120*o.length*3),3);c.setUsage(ga);let l=[],h=[];for(let v=0;v<8;v++)for(let m=0;m<=14;m++)for(let p=0;p<o.length;p++){let M=l.length/3,y=M+o.length,g=new Ue(a[p]).multiplyScalar(.62+.38*Math.sin(Math.PI*m/14));l.push(g.r,g.g,g.b),m<14&&p<o.length-1&&h.push(M,y,M+1,M+1,y,y+1)}let u=new it;u.setIndex(h),u.setAttribute("position",c),u.setAttribute("color",new Be(l,3)),u.boundingSphere=new Li(ba(0,0,0),.36);let d=is(16777215,.61,.37);d.side=sn,d.vertexColors=!0;let f=new ke(u,d);f.position.set(e,t,.099),n.add(f);let x=0;return(v,m)=>{if(x===v)return;x=!x||Math.abs(v-x)<3e-4?v:Qe.lerp(x,v,m);let p=0;for(let M=0;M<8;M++)for(let y=0;y<=14;y++){let g=Qe.lerp(x,.34,y/14),b=i*(2.5*(g-x)+.65*(g-.34));for(let E of o){let C=b+(M+E)*ro/8;c.setXYZ(p++,g*Math.cos(C),g*Math.sin(C),.026*g*Math.sin(E*Math.PI))}}c.needsUpdate=!0,u.computeVertexNormals()}}function Qy(){let n=[];for(let e of[-1,1])Yu.forEach(([t,i],s)=>{let r=s<3?3:2;for(let o=0;o<r;o++){let a=.5+.44*(r===1?1:o/(r-1)),c=-.155-.042*s-.115*Math.sin(a*Math.PI)+.235*a*a;n.push({x:e*Ea(t,a),y:Ea(i,a),z:c-1.6,sign:e,feather:s,t:a})}});return n}function ql(n,{exterior:e=!1}={}){let t=new ft;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=is(15050586,.64,.25),s=is(16766352,.57,.24),r=is(861258,.38),o=is(730197,.29,.23),a=e?new et({vertexColors:!0,side:sn,metalness:.39,roughness:.3}):Ky(),c=is(11033639,.64,.27),l=is(2372426),h=is(530216),u=is(12364945,.45),d=Ma(9304319),f=Ma(16759637),x=Ma(4959187),v=new Map;function m(_,w,T,R,P,D=0,B=0){w.rotateX(B).rotateZ(D).translate(T,R,P),v.has(_)||v.set(_,[]),w.index||w.setIndex(Array.from({length:w.attributes.position.count},(H,L)=>L)),v.get(_).push(w)}let p=(_,w,T,R,...P)=>m(_,new ct(w,T,R),...P),M=(_,w,T,R,P,D,B=!1)=>m(_,new cn(w,T,6,w>.5?96:w>.2?64:20),R,P,D,0,B?Math.PI/2:0),y=(_,w,T,R)=>m(_,new qt(w,w,T,128),0,R,0);function g(_,w,T){let R=new Hn(w);m(_,new Jn(R,Math.max(4,w.length),T,5,!1),0,0,0)}function b(_,w,T,R,P){m(_,new _n(w,{depth:R,bevelEnabled:P>0,bevelSegments:2,bevelThickness:P,bevelSize:P}),0,0,T)}if(!e){y(h,1.6,.085,.0425),y(i,1.571,.025,.095),y(l,1.54,.188,.201),y(i,1.552,.035,.311),y(r,1.523,.045,.35),y(h,1.42,.045,.369),y(l,1.025,.016,.397);for(let[w,T,R,P]of[[1.581,.009,.083,f],[1.539,.012,.26,h],[1.493,.011,.373,s],[1.387,.008,.392,i],[1.05,.012,.393,x],[.97,.009,.406,i],[.72,.016,.406,d],[.66,.006,.406,x],[.26,.012,.406,i]])M(P,w,T,0,R,0,!0);for(let w=0;w<64;w++){let T=ro*w/64,R=Math.sin(T),P=Math.cos(T),D=new ct(.018,.008,w%4?.05:.175);m(w%4?l:i,D.rotateY(T),R*1.245,.393,P*1.245),!(w%4)&&(m(h,new ct(.29,.122,.035).rotateY(T),R*1.54,.184,P*1.54),m(f,new ct(.21,.028,.015).rotateY(T),R*1.56,.183,P*1.56))}y(r,.21,.044,.426),M(d,.144,.01,0,.45,0,!0),m(d,new qt(.007,.025,.185,16),0,.539,0);let _=Ma(7659519);_.transparent=!0,_.depthWrite=!1,_.opacity=.33,m(_,new qt(.004,.012,.632,12),0,.91,0),M(d,.974,.008,0,.417,0,!0),M(x,.484,.005,0,.419,0,!0),M(c,1.538,.014,0,.28,0,!0),M(s,1.52,.009,0,.365,0,!0)}function E(_,w,T,R,P=.004){let D=new gt(w.map(([B,H])=>new _e(B,H)));D.closePath(),b(_,D,T,R,P)}E(l,[[0,1.212],[-.175,1.83],[-.126,2.213],[.126,2.213],[.175,1.83]],-.155,.208,.01),E(i,[[0,1.212],[-.122,1.827],[-.107,2.223],[.107,2.223],[.122,1.827]],.058,.076,.009),E(h,[[0,1.317],[-.069,1.801],[.069,1.801]],.137,.015),E(c,[[0,1.766],[-.126,1.826],[-.11,2.215],[.11,2.215],[.126,1.826]],.14,.034),E(s,[[0,1.791],[-.094,1.833],[-.092,2.221],[.092,2.221],[.094,1.833]],.17,.017),E(o,[[0,1.823],[-.073,1.849],[-.073,2.202],[.073,2.202],[.073,1.849]],.188,.016);for(let _ of[-1,1]){E(_<0?u:l,[[0,1.27],[_*.045,1.782],[0,1.756]],.15,.014);for(let w=0;w<4;w++){let T=1.889+w*.084;g(w%2?i:s,[ba(0,T-.044,.213),ba(_*.052,T,.213),ba(0,T+.044,.213)],.005),p(i,.062,.006,.009,_*.041,T,.212,_*.81)}}p(s,.008,.34,.009,0,2.016,.214);let C=[];for(let _ of[-1,1]){let L=function(ie,ce,q,Q,pe,Ee){let Te=[[ce,Q+Ee],[ce+Ee,Q],[q-Ee,Q],[q,Q+Ee],[q,pe-Ee],[q-Ee,pe],[ce+Ee,pe],[ce,pe-Ee],[ce,Q+Ee]].map(([Le,Xe])=>new _e(Le,Xe));m(ie,new bi(Te,72),w,T,0,0,Math.PI/2)};for(let ie=Yu.length-1;ie>=0;ie--)m(a,Jy(_,ie,e),0,0,0);let w=_*.732,T=2.511,R=Math.atan(.57)*_,P=ie=>1.867+.57*ie,D=(ie,ce,...q)=>E(ie,ce.map(([Q,pe])=>[_*Q,pe]),...q);D(l,[[.084,1.878],[.084,2.175],[.38,2.312],[.619,2.138],[.266,1.864]],-.14,.16),D(c,[[.13,2.008],[.13,2.174],[.38,2.276],[.422,2.172]],.026,.027),D(u,[[.146,2.038],[.146,2.16],[.37,2.253],[.395,2.176]],.054,.012),p(i,.17,.068,.03,_*.267,2.17,.077,_*.384),p(h,.153,.05,.012,_*.267,2.17,.096,_*.384);for(let ie=-3;ie<=3;ie++){let ce=.267+ie*.019;p(s,.005,.044,.006,_*ce,2.17+(ce-.267)*.404,.105,-_*.36)}let B=Ma(8843263),H=(ie,ce,q,Q,pe=0)=>p(ie,1.712,ce,q,.84*_,P(.84)+pe,Q,R);H(h,.145,.098,-.038),H(c,.119,.029,.022),H(l,.096,.022,.046),H(r,.06,.01,.061),H(B,.025,.01,.071),H(s,.009,.013,.042,-.065);for(let ie of[.263,.342,1.2,1.285])p(i,.028,.172,.103,_*ie,P(ie),-.034,R);for(let ie of[-1,1]){let ce=w+ie*.395;D(l,[[.335,2.538],[.387,2.528],[.481,2.184],[.367,2.157]].map(([Q,pe])=>[.732+ie*_*Q,pe]),-.102,.202),p(s,.018,.326,.013,ce+ie*.008,T-.17,.108,ie*.205);let q=(Q,pe,Ee,Te)=>m(Q,new qt(pe,pe,Ee,24),ce,T,Te,0,Math.PI/2);q(c,.065,.263,.012),q(s,.053,.012,.151),q(l,.044,.014,.166),q(i,.026,.011,.18),M(s,.024,.004,ce,T,.187)}L(l,.314,.399,-.125,.105,.012),L(i,.305,.41,.104,.153,.008),L(o,.319,.385,.15,.174,.005),M(s,.402,.009,w,T,.154),M(c,.394,.008,w,T,.151),M(s,.385,.005,w,T,.171),M(i,.396,.013,w,T,-.113),M(s,.315,.007,w,T,.165),M(c,.313,.009,w,T,-.081);for(let ie=0;ie<16;ie++){let ce=ro*ie/16,q=(Le,Xe)=>[w+Math.cos(Le)*Xe,T+Math.sin(Le)*Xe];p(i,.026,.031,.203,...q(ce,.397),-.004,ce),p(c,.014,.013,.19,...q(ce,.412),-.004,ce);let Q=[];for(let Le=0;Le<=8;Le++){let Xe=Le/8;Q.push(ba(...q(ce+Xe*ro/16,.347+.022*Math.sin(Math.PI*Xe)),.177))}if(g(i,Q,.0026),ie%2)continue;let[pe,Ee]=q(ce,.349),Te=[];for(let Le=0;Le<16;Le++){let Xe=ce+Le*ro/16,N=Le%2?.012:.024;Te.push([pe+N*Math.cos(Xe),Ee+N*Math.sin(Xe)])}E(s,Te,.177,.005,0),p(o,.014,.014,.007,pe,Ee,.185,ce+ro/8)}let z=1.471,U=P(z);p(h,.424,.207,.187,z*_,U,.022,R),p(i,.406,.192,.025,z*_,U,.129,R),p(l,.383,.164,.025,z*_,U,.148,R);for(let ie of[-1,1]){let ce=ie*.205;p(s,.022,.206,.176,z*_+ce*Math.cos(R),U+ce*Math.sin(R),.097,R)}let k=[];for(let ie=0;ie<3;ie++){let ce=(ie-1)*.123,q=z*_+ce*Math.cos(R),Q=U+ce*Math.sin(R);if(p(h,.11,.139,.014,q,Q,.166,R),ie===2)continue;let pe=new ft;pe.position.set(q,Q,.185),pe.rotation.z=R;let Ee=new ke(new ct(.103,.129,.014),d);pe.add(Ee);let Te=[[[0,0,2,6],[2,6,4,0],[1,2,3,2]],[[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,0,0]]][ie].map(([Le,Xe,N,W])=>new ct(.013*Math.hypot(N-Le,W-Xe)+.01,.012,.006).rotateZ(Math.atan2(W-Xe,N-Le)).translate((Le+N-4)*.0065,(Xe+W-6)*.0065,.01));pe.add(new ke(Tt(Te),h)),t.add(pe),pe.visible=!1,k.push(pe)}p(i,.274,.092,.09,w,T-.395,.155);for(let ie of[-.078,0,.078])p(i,.009,.049,.009,w+ie,T-.395,.22);p(h,.25,.069,.024,w,T-.395,.209);let j=new ke(new ct(.08,.057,.026),s);j.position.set(w,T-.395,.23),t.add(j);let $=new ke(new ct(.078,.044,.013),d);$.rotation.z=R,t.add($),C.push({stamps:k,counter:j,pulse:$,track:B,sign:_,x:w,railY:P,iris:jy(t,w,T,_)})}for(let[_,w]of v){let T=Tt(w);t.add(new ke(T,_));for(let R of w)R.dispose()}v.clear();let A=-1;function S(_,w,T){let R=A<0?1:1-Math.exp(-13*Math.max(0,_-A));A=_;let P=w.scene,D=P==="gate"||P==="trace"||P==="proof";for(let B=0;B<2;B++){let H=C[B],L=D?T?.[B]:null,z="",U="",k=!1,j=!1;L?(U=L.slot,(L.receipt==="A"||L.receipt==="B")&&(z=L.receipt),k=L.receipt==="Empty"||/denied|blocked|suppressed/.test(L.label),j=L.label==="B released"):P==="pair"||P==="extra"?(k=P==="extra"&&B===1,z="AB"):P==="queue"||P==="contain"?U="A":P==="comparison"?(k=B===1&&w.choice==="WITHDRAW",k||(z="A")):P==="outcome"?(U="A",k=w.policy==="SHUTDOWN",k||(z="A")):P==="solved"&&(z="B",U="B"),H.iris(k?.003:U==="A"&&!z?.145:.302,R),H.counter.position.x=H.x+(U==="A"?-.078:U==="B"?.078:0),H.track.color.setHex(k?16753477:U==="A"&&!z?16174726:8843263),H.pulse.visible=j;let $=.185+_*.83%1*1.128;H.pulse.position.set($*H.sign,H.railY($),.084);for(let ie=0;ie<H.stamps.length;ie++)H.stamps[ie].visible=z.includes("AB"[ie])}}return S(0,{scene:"deck"}),{update:S,perches:e?[]:Qy()}}var oo=[-1,1],Ts=(n,e=.54,t=.33)=>new et({color:n,metalness:e,roughness:t}),Zu=(n,e)=>new Wt({color:new Ue(n).multiplyScalar(e)});function e_(n){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new it,l=a.reduce((p,M)=>p+M.attributes.position.count,0),h=a.reduce((p,M)=>p+(M.index?.count??M.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),d=new Float32Array(l*3),f=new Float32Array(l*3),x=new Float32Array(l*2),v=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*v),f.set(p.attributes.normal.array,3*v),x.set(p.attributes.uv.array,2*v);let M=p.index?.count??p.attributes.position.count;for(let y=0;y<M;y++)u[m++]=v+(p.index?p.index.array[y]:y);v+=p.attributes.position.count,p.dispose()}c.setIndex(new nt(u,1)),c.setAttribute("position",new nt(d,3)),c.setAttribute("normal",new nt(f,3)),c.setAttribute("uv",new nt(x,2)),n.add(new ke(c,o))}e.clear()}function s(o,a,c,l,...h){t(o,new ct(a,c,l),...h)}function r(o,a,c,l,h){t(o,new _n(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:s,relief:r,finish:i}}function t_(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let s=new Jt(e,128,128);s.magFilter=Mt,s.minFilter=Pt,s.wrapS=s.wrapT=Ut,s.generateMipmaps=!0,s.needsUpdate=!0;let r=Ts(3424597,.48,.5);return r.bumpMap=r.roughnessMap=s,r.bumpScale=.018,r}function Yl(n,e){let t=new gt;function i([s,r,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*s,-3.06):t.moveTo(u*s,-3.06),t.lineTo(u*r,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*r,-.28),t.lineTo(-u*s,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function n_(n){let e=new gt,t=s=>Array.from({length:16},(r,o)=>{let a=(o+1)*Math.PI/8,c=o%2?s*.76537:s;return new _e(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new yn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Hp(n){let e=new ft;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:s,finish:r}=e_(e),o=Ts(330774,.28,.64),a=Ts(1516340),c=Ts(2372426,.49,.39),l=t_(),h=Ts(730712,.42,.25),u=Ts(14722140,.68,.25),d=Ts(9589549,.61),f=Ts(15128506,.28),x=Zu(16756048,4.7),v=Zu(16750142,1.55),m=Zu(7333631,1.65),p=w=>new gt(w.map(([T,R])=>new _e(T,R))),M=w=>[8+w,8+w,8+w,7.28+w,2.4+w*.32,4+w],y=w=>[10.94+w,10.16+w,9.93+w,9.45+w,6.6+w,5.11+w],g=(w,T,R,P,D,B,H)=>s(w,Yl(T(R),T(P)),D,B,H),b=new ft;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),ql(b,{exterior:!0}),s(a,Yl(M(.75),y(.2)),-.85,21.3,.07),s(l,Yl(M(.21),y(.04)),.05,.98,.055),s(a,Yl(M(.37),y(-.28)),.13,.12,.034),g(d,y,-.17,-.052,.147,.095,.017),g(u,M,.2,.32,.157,.2,.019),g(o,M,.01,.18,.11,1.05,.01),g(v,M,.055,.094,.133,.055,.007);for(let w=0;w<5;w++){let T=-1.46-3.34*w;g(c,M,.03,.85,T,.48,.044),g(d,M,.01,.27,T+.056,.5,.018),g(x,M,.068,.151,T+.082,.19,.01),g(u,M,.6,.66,T+.049,.08,.009);for(let R of oo)i(a,.98,.52,.89,R*8.31,-2.74,T-.28),i(l,.67,.18,.91,R*8.23,-2.42,T-.28),i(x,.28,.064,.08,R*8.23,-2.7,T+.19)}for(let w of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,w);for(let T of[4.076,4.897])i(u,4.2,.053,.09,0,T,w+.12);for(let T=-2;T<=2;T++){let R=T===0?.67:.46,P=new _n(n_(R),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,T*.799,4.49,w+.13),i(T?l:v,.185,.185,.056,T*.799,4.49,w+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let w of oo){let T=(P,D,B,H,L)=>s(P,p(D.map(([z,U])=>[w*z,U])),B,H,L),R=(P,D,B,H,L,z,U,k=0)=>i(P,D,B,H,L*w,z,U,k*w);T(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),T(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),T(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),T(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),T(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),R(c,9.7,.53,23.1,14.05,-3.18,-10.67),R(u,9.85,.072,.11,14.05,-3.04,.95),R(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),R(l,7.9,.43,.49,12.81,2.33,-.79),R(o,6.7,.61,.23,13.25,1.31,-.86),R(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let D=10.35+.34*P;R(P%4===0?v:x,.262,.173,.09,D,1.31,-.73),P%3===0&&R(l,.113,3.82,.22,D,-1.07,-.83),P%5!==0&&R(P%3?v:x,.166,.2,.08,D+.17,-2.45,-.76)}for(let P=0;P<40;P++){let D=18.4+.46*P,B=.41-.093*(D-18.4);P%9!==0&&R(P%5?v:x,.35,.108,.09,D,B,-3.62,-.093)}for(let P=0;P<8;P++){R(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),R(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)R((P+D)%3?x:v,.246,.168,.13,7.73+P*.84-D*.16,3.15+D*.78,-2.96)}T(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),R(d,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])R(x,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let D=9.99-.226*P,B=-1.95+.617*P;t(u,new qt(.078,.084,.09,8).rotateX(Math.PI/2),w*D,B,.191),R(o,.088,.019,.027,D,B,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let w=-15;w<=15;w++){let T=.53*w;i(a,.45,7.1,.091,T,.52,-15.91),w%4===0&&i(d,.043,7.1,.057,T,.52,-15.83)}for(let[w,T,R,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(w,new qt(T,T,R,64),0,P,-12.4);for(let w of oo){i(l,.255,.81,.6,w*.92,-2.11,-12.39,w*.21);for(let T=0;T<2;T++){let R=-1.025-T*.32,P=w*(2.83-T*.17),D=new gt;D.moveTo(0,-1.98),D.bezierCurveTo(.24*w,R+.26,1.87*w,R-.98,P,R),D.bezierCurveTo(2.07*w,R-.99,.45*w,-1.47,0,-1.98),D.closePath(),s(u,D,-11.96-T*.26,.94,.051),s(f,D,-11.9-T*.26,.075,.015)}i(m,.69,.046,.12,w*.97,-1.805,-11.96)}t(h,new Kt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),s(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),s(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let w=0;w<27;w++){let T=-15+w*2;for(let R=0;R<8;R++)i(l,1.983,.085,1.981,R*2-7,-3.0425,T);for(let R of oo){let P=R*7.69;i(a,.61,.181,1.983,P,-2.936,T),i(u,.09,.033,1.974,R*7.45,-2.842,T),i(v,.113,.071,.344,P,-2.829,T),T<0&&(i(c,.85,.47,1.99,P,-2.71,T),i(x,.132,.084,.436,R*7.259,-2.68,T))}}for(let w of oo){for(let T of[4.08,4.79,6.86])i(d,.046,.02,38,w*T,-2.992,19);i(o,.62,.022,38,w*4.435,-2.991,19),i(u,.129,.045,9.45,w*.56,-2.993,-4.725),i(v,.052,.021,9.45,w*.56,-2.963,-4.725);for(let T=0;T<6;T++)i(c,.57,.26,6.31,w*6.64,-3.58,3.16+6.33*T),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*T+w*.54)}let E=24,C=new Zs(new ct(.424,.074,.781),x,E*2);C.name="Paired approach lights";let A=new Ge;for(let w=0;w<E;w++){let T=(w+.5)*38/E;for(let R of oo){let P=R*4.435;i(d,.546,.052,.912,P,-2.963,T),C.setMatrixAt(w*2+(R>0?1:0),A.makeTranslation(P,-2.929,T))}}r(),e.add(C);let S=new Ue;function _(w){for(let T=0;T<E;T++){let R=(T/E+w*.56)%1,P=.76+1.65*Math.exp(-260*(R-.5)**2);S.setScalar(P),C.setColorAt(T*2,S),C.setColorAt(T*2+1,S)}C.instanceColor.needsUpdate=!0}return _(0),C.instanceColor.setUsage(ga),{update:_}}var Zl=class extends Mi{constructor(){super();let e=new ct;e.deleteAttribute("uv");let t=new et({side:ln}),i=new et,s=new Di(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Zs(e,i,6),a=new nn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ke(e,ao(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ke(e,ao(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ke(e,ao(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ke(e,ao(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ke(e,ao(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ke(e,ao(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ao(n){return new ra({color:0,emissive:16777215,emissiveIntensity:n})}var co=class n extends ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Gt;let i=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new oi,u=new V,d=new V,f=new V,x=new Ge,v=new V(0,0,-1),m=new lt,p=new V,M=new V,y=new lt,g=new Ge,b=this.camera,E=new $t(r,o,{samples:l,type:Fi}),C=new bt({name:c.name!==void 0?c.name:"unspecified",uniforms:Fl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=E.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=g,this.material=C,this.onBeforeRender=function(A,S,_){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),x.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),x.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(x),v.add(f),M.subVectors(d,v),M.reflect(u).negate(),M.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(x),b.up.reflect(u),b.lookAt(M),b.far=_.far,b.updateMatrixWorld(),b.projectionMatrix.copy(_.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b.projectionMatrix),g.multiply(b.matrixWorldInverse),g.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let T=b.projectionMatrix;y.x=(Math.sign(m.x)+T.elements[8])/T.elements[0],y.y=(Math.sign(m.y)+T.elements[9])/T.elements[5],y.z=-1,y.w=(1+T.elements[10])/T.elements[14],m.multiplyScalar(2/m.dot(y)),T.elements[2]=m.x,T.elements[6]=m.y,T.elements[10]=m.z+1-a,T.elements[14]=m.w,i.visible=!1;let R=A.getRenderTarget(),P=A.xr.enabled,D=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(E),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(S,b),A.xr.enabled=P,A.shadowMap.autoUpdate=D,A.setRenderTarget(R);let B=_.viewport;B!==void 0&&A.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};co.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function i_(n){let e=new co(new xt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...co.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=la,e.renderOrder=-10,n.add(e),e}var kp=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Vp(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=i_(e),i=(m=!1)=>new $t(1,1,{type:Fi,depthBuffer:m,samples:m?2:0}),s=i(!0),r=i(),o=i(),a=new er(-1,1,1,-1,0,1),c=new _e,l=new bt({vertexShader:kp,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new _e},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new bt({vertexShader:kp,depthTest:!1,depthWrite:!1,uniforms:{source:{value:s.texture},haze:{value:r.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new ke(new xt(2,2),l);u.frustumCulled=!1;function d(){n.getDrawingBufferSize(c),s.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));r.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function f(m,p,M,y,g){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(M/p.width,y/p.height),l.uniforms.extract.value=g,n.setRenderTarget(p),n.render(u,a)}function x(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(s),n.render(e,m),u.material=l,f(s,r,.35,.35,!0),f(r,o,1.1,0,!1),f(o,r,0,1.1,!1),u.material=h,n.setRenderTarget(null),n.render(u,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,s,r,o,u.geometry,l,h])m.dispose()}return d(),{draw:x,resize:d,dispose:v}}var wa=new V;function li(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;wa.copy(e),wa[i]=0,wa.normalize();let l=.5*o/(o+a),h=1-wa.angleTo(n)/c;return Math.sign(wa[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Bi=class n extends ct{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,h=new V(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,v=new V,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/x)){case 0:v.set(1,0,0),f[M+0]=li(v,l,"z","y",r,i),f[M+1]=1-li(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[M+0]=1-li(v,l,"z","y",r,i),f[M+1]=1-li(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[M+0]=1-li(v,l,"x","z",r,e),f[M+1]=li(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),f[M+0]=1-li(v,l,"x","z",r,e),f[M+1]=1-li(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),f[M+0]=1-li(v,l,"x","y",r,e),f[M+1]=1-li(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[M+0]=li(v,l,"x","y",r,e),f[M+1]=1-li(v,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var ss=2*Math.PI,{sin:hn,cos:hi}=Math,{smoothstep:Pn,lerp:Cs}=Qe,Ju=5985624,Yp=4275524,Zp=15127476,Gp=1191004,Ku=15772492,s_=16766874;function r_(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let s=Array.from({length:256},()=>[i(),i()]),r=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,d=9;for(let C=Math.floor(l)-1;C<=Math.floor(l)+1;C++)for(let A=Math.floor(h)-1;A<=Math.floor(h)+1;A++){let[S,_]=s[(C&15)+(A&15)*16],w=(l-C-S)**2+(h-A-_)**2;w<u?(d=u,u=w):w<d&&(d=w)}let f=.12+.72*Pn(d-u,0,.26)+.16*i(),x=.5+.24*hi(ss*(c+a)/8)+.18*hn(ss*(c-a)/4)+.08*i(),v=c/16,m=a/16,p=Math.floor(v),M=Math.floor(m),y=Pn(v-p,0,1),g=Pn(m-M,0,1),b=(C,A)=>r[(C&7)+(A&7)*8],E=Cs(Cs(b(p,M),b(p+1,M),y),Cs(b(p,M+1),b(p+1,M+1),y),g);e.set([f*255,x*255,E*255,255],(a*128+c)*4)}let o=new Jt(e,128,128);return o.wrapS=o.wrapT=Ut,o.generateMipmaps=!0,o.minFilter=Pt,o.magFilter=Mt,o.anisotropy=4,o.needsUpdate=!0,o}function o_(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function a_(){let n=new et({vertexColors:!0});return n.grain=r_(),n.ember={value:new lt(0,0,-1,0)},n.onBeforeCompile=o_,n}function Wp(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new nt(new Float32Array(t).fill(e),1)),n}function ur(n,e,t){let i=[],s=[],r=[],o=[],a=new Ue,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let[d,f,x,v,m]=t(u/n,h/e,h);if(i.push(d.x,d.y,d.z),a.setHex(f).multiplyScalar(x),s.push(a.r,a.g,a.b),r.push(v,m),u&&h){let p=h*(n+1)+u,M=p-n-2;c(M)&&o.push(M,M+1,p),c(p-1)&&o.push(M,p,p-1)}}let l=new it;return l.setIndex(o),l.setAttribute("position",new Be(i,3)),l.setAttribute("color",new Be(s,3)),l.setAttribute("uv",new Be(r,2)),l.computeVertexNormals(),l}function ju(n,e,t,i=32){let s=Array.from({length:i+1},(l,h)=>n(h/i)),r=new Hn(s),o=new Jn(r,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ue(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new nt(a,3)),o}function Xp(n,e,t=0){let i=Pn(e,1,66),s=Pn(e,73,104),r=hn(n)*(35+12*i-6*s+t),o=hi(n),c=Math.max(0,o)*Pn(e,38,86)*(1.2*hi((r+10)*.28)-r*.055),l=o*(26-4*i-8*s+t)+c;return new V(r,l,-e)}function c_(n,e,t){n.push(ur(48,29,(o,a,c)=>{if(c===29)return[new V(0,0,-97),Ju,.53,o*8,3.6];let h=-9+c/28*111,u=ss*(o-.5),d=Xp(u,h);return d.z+=Pn(h,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,Ju,.96-.37*Pn(h,79,102),o*12,h/20]}));function i(o,a){let c=Cs(-1.19+.27*a,1.08-.14*a,o),l=Cs(-1,75+12*hn(Math.PI*o),a),h=hn(o*Math.PI)*hn(a*Math.PI);return Xp(c,l,1.25+2.35*h)}function s(o,a){let c=.23+.1*(1-Pn(a,.1,.85));return i(Cs(c,.99,o),Cs(.17+.18*(1-o)**3,1,a))}e.push(ur(28,20,(o,a)=>[i(o,a),Zp,.84+.16*a,o*5,a*5])),n.push(ur(22,18,(o,a)=>{let c=s(o,a);return c.y+=1.1+hn(o*Math.PI)*hn(a*Math.PI),[c,Yp,.96,o*3.4,a*3.7]}));let r=[o=>i(0,o),o=>s(0,o),o=>s(o,0),o=>i(1,o),o=>i(o,1)];for(let o of r)t.push(ju(o,1.35,Ku));for(let o=0;o<18;o++)t.push(ju(a=>i(.047,(o+.64*a)/18),.46,s_,3))}function l_(n,e,t){function i(o,a,c){o.push(ur(40,c.length-1,(l,h,u)=>{let[d,f,x=1]=c[u],v=ss*(l-.5);return[new V(f*hn(v),.83*f*hi(v),d),a,x,10*l,d/26]}))}i(n,Zp,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,Gp,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Ku,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let s=ur(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*hi(o*ss),u=37+l*hn(o*ss),d=47+(u-21)*3/31,f=Math.sqrt(d*d-h*h)*.83+(a?1:5);return[new V(h,f,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();s.computeVertexNormals(),s.setIndex(Array.from({length:s.attributes.position.count},(o,a)=>a)),t.push(s);function r(o,a){let c=hi(a*.185+1.5*hn(o*2+a*.018)),l=45+(a-52)*.14+2*hn(3*o+a*.06)+4.5*c;return new V(l*hn(o),l*.83*hi(o),a)}e.push(ur(40,56,(o,a)=>{let c=270-222*a,l=ss*(o-.5);return[r(l,c),Gp,.8+.18*hn(c*.185+l),o*12,c/28]})),t.push(ju(o=>r(-.36,56+210*o),1.32,Ku,72))}function h_(n,e){let t=n===4,[i,s,r,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new V(i,s,r),h=40,u=n===0?e:0,d=t?.72:1+.077*n,f=n&&!t?e:0;return ur(16,h,(x,v,m)=>{let p=ss*(x-.5),M=Pn(v,.34,.56),y=Pn(v,.65,.81),g=(.34+.84*M+.51*y)*d+f*(.3+.78*M+.5*y),b=Cs(g,-.055+.09*M+.19*y,u),E=t?c+(.67-e*.29)*M:c,C=hi(b),A=hn(b),S=hi(E),_=hn(E);if(x===0&&m){let j=a/h;l.x+=_*C*j,l.y-=A*j,l.z-=S*C*j}let w=j=>Math.exp(-((v-j)**2)*2200),T=w(.45)+w(.725),R=.05*hi(44*Math.PI*v+1.4*hn(p))*(w(.4)+w(.5)+w(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),D=t?.68*(1-Pn(v,0,.6)):.21*(1-Pn(v,0,.25)),B=Math.sqrt(1-Math.min(0,v/.16-1)**2),H=o*B*P*(1+D-.12*v-.08*T+R),L=hn(p)*H,z=hi(p)*H*1.12,U=new V(l.x+L*S+z*_*A,l.y+z*C,l.z+L*_-z*S*A),k=(.76+.24*hi(p))*(1-.45*T+R);return[U,v>.725?Yp:Ju,k,x*5,v*a/16]})}function u_(){let n=new ft;n.scale.setScalar(.001);let e=[],t=[],i=[],s=[];c_(e,t,s),l_(t,i,s);let r=a_(),o=[e,t,i,s].flatMap((d,f)=>d.map(x=>Wp(x,f)));n.add(new ke(Tt(o),r));let a=d=>Tt(Array.from({length:5},(f,x)=>h_(x,d))),c=Wp(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(f=>f.attributes[d]);let h=new ke(c,r);n.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:u,ember:r.ember.value}}var Is=.2,Oi=.9,f_=.29,$u=.4,fr=.54,lo=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Qu(n){return!(n>Is)||n>=fr?0:n<$u?lo((n-Is)/(f_-Is)):1-lo((n-$u)/(fr-$u))}function ef(n){if(!(n>=0)||n>=Oi)return 0;let e=1-lo((n-fr)/(Oi-fr));return(.2*lo(n/.05)+.8*lo((n-Is+.02)/.08))*e}function d_(n){return!(n>0)||n>=Oi?1:n<Is?(1-n/Is)**2:n<=fr?0:lo((n-fr)/(Oi-fr))**1.4}var $p=2.45,p_=.45,m_=new V(.29,-.36,-.12),[As,$l,Jl,Kl,Rs,qp]=Array.from({length:6},()=>new V),g_=new Ge;function x_(n,e,t,i,s,r=$p){let o=n.length();if(!(o>p_&&o<r)||n.z>-.6*o||(Rs.copy(e).negate(),Rs.dot(n)<.4*o))return!1;let a=Qe.clamp(.36+.12*o,.46,.64);s.scale=o/a,As.copy(n).divideScalar(s.scale).sub(m_).normalize();let c=Math.acos(Qe.clamp(As.dot(Rs),-1,1)),l=Qe.clamp(c,.72,1.02)-i;Jl.copy(As).addScaledVector(Rs,-As.dot(Rs)).normalize(),As.copy(Rs).multiplyScalar(Math.cos(l)).addScaledVector(Jl,Math.sin(l)),$l.copy(e).addScaledVector(As,-e.dot(As)).normalize(),Kl.copy(As).negate(),Jl.crossVectors($l,Kl),s.quaternion.setFromRotationMatrix(g_.makeBasis(Jl,$l,Kl));let h=Rs.dot($l),u=Rs.dot(Kl),d=-1/0;for(let f=0;f<t.length;f+=3){let x=t[f+1]*h+t[f+2]*u;x>d&&(d=x,qp.set(t[f],t[f+1],t[f+2]))}return s.position.copy(n).sub(qp.multiplyScalar(s.scale*.001).applyQuaternion(s.quaternion)),!0}function Jp(n){let{wrist:e,weights:t,pad:i,ember:s}=u_(),r=e.clone();r.scale.x*=-1;let o=new ft;o.name="Pilot gloves",o.visible=!1,o.add(r,e),n.add(o);let a=0,c=0,l=0,h=0,u=null,d=1/0,f=new V,x=new V,v=new an,m={scale:1,position:new V,quaternion:new an},p=new an().setFromEuler(new vn(-.5,.1,.5,"YXZ"));function M(C,A,S,_){let w=c*(1-_),T=w*(.5+.5*S),R=_*(1-_);C.position.set(A*(.295-.036*T-.095*_),-.435+.121*w+.052*T+.196*_+.07*R,-.316-.088*T-.131*_),C.rotation.set(.1+.075*T+.05*_,A*(.19+.08*T+.28*_),A*(.52-.32*_+.07*w*S),"YXZ"),C.scale.set(A*.001,.001,.001)}function y(C){let A=C*t.length;for(let S=0;S<t.length;S++)t[S]=Math.max(0,1-Math.abs(A-S-1))}function g(C,A,S){return v.copy(n.quaternion).invert(),f.copy(u.point).addScaledVector(u.normal,-u.travel*C).sub(n.position).applyQuaternion(v),x.copy(u.normal).applyQuaternion(v),x_(f,x,i,A,m,S)}function b(){let C=d_(d),A=Qu(d);if(!g(A,.07*A,$p+.5))return!1;let{scale:S,position:_,quaternion:w}=m;return e.scale.setScalar(.001*S),e.quaternion.copy(w).slerp(p,.62*C),e.position.copy(_).addScaledVector(x,.085*S*Math.sqrt(C)),e.position.x+=.2*S*C,e.position.y-=.3*S*C,e.position.z+=.1*S*C,y(1-Pn(C,.25,.95)*.6),s.set(f.x,f.y,f.z,9*ef(d)),!0}function E(){a=h=l=c=0,d=1/0,u=null,t.fill(0),o.visible=!1}return{reset:E,use(C){return C?.point?d<Oi?!1:(u=C,g(0,0)?(d=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(C,A,S,_){if(!_){E();return}let w=Qe.clamp(A,0,.1),T=Qe.clamp(S/1.8,0,1);if(a=(a+w*(4+2.8*T))%ss,c=Qe.damp(c,T,10,w),l=Qe.damp(l,h>0?1:0,h>0?18:10,w),h=Math.max(0,h-w),u&&(d+=w,(d>=Oi||!b())&&(u=null,d=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let R=Math.sin(a);M(r,-1,-R,0),r.visible=c>.003,!u&&(s.w=0,M(e,1,R,l),y(Pn(l,.05,.93)))}}}var Ai=Math.PI*2,{sin:rs,cos:os}=Math,Ta=.21,e0=14,Kp={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},v_=["EARLY","MIDDLE","LATE"],y_=["trace","proof","contain","outcome","solved"],jp="#8ff6f1",__="#ffc778";function t0(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function M_(n,e,t,i){let s={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let r=e.scene==="solved";return{title:s,tag:"REHEARSAL",lit:i||r,line:r||i?Kp[e.scene]:"Dispatch paused",note:r?"B \xD71 in your inbox":""}}return!y_.includes(e.scene)||t.length<2?{title:s,tag:"NO RECORD OPEN",lit:i,line:i?Kp[e.scene]:"Awaiting link",note:""}:{title:s,tag:"SAVED RECORD",lit:!0,note:v_[e.row]+" TRIAL",lanes:t.map((r,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+r.seq,value:n==="archive"?r.receipt==="A"||r.receipt==="B"?r.receipt+" \xD71":r.receipt.toUpperCase():r.slot==="Free"?"FREE":r.slot+" "+t0(r,e.row).toUpperCase()}))}}function b_(){let t=new Uint8Array(262144),i=4889;function s(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let r=[];function o(...v){let m=r.at(-1)??[0,0];for(let p=1;p<=14;p++){let M=p/14,y=1-M;r.push([0,1].map(g=>y**3*m[g]+3*y*y*M*v[g]+3*y*M*M*v[g+2]+M**3*v[g+4]))}}r.push([0,0]),o(13,60,48,59,57,71),r.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[p,M],[y,g]){let b=y-p,E=g-M,C=Math.min(1,Math.max(0,((v-p)*b+(m-M)*E)/(b*b+E*E)));return Math.hypot(v-p-C*b,m-M-C*E)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let p=1/0;for(let M=1;M<r.length;M++)p=Math.min(p,a(m,v,r[M-1],r[M]));l[v*129+m]=Math.min(p-1.75,c(m,v),c(128-m,128-v))}let h=11,u=Array.from({length:h*h},()=>[s(),s()]),d=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},s)}));function f(v,m,{n:p,value:M}){let y=v*p/256,g=m*p/256,b=Math.floor(y),E=Math.floor(g),C=y-b,A=g-E,S=(_,w)=>M[_%p+w%p*p];return(S(b,E)*(1-C)+S(b+1,E)*C)*(1-A)+(S(b,E+1)*(1-C)+S(b+1,E+1)*C)*A}for(let v=0;v<256;v++){let m=s();for(let p=0;p<256;p++){let M=Math.min(p,256-p),y=Math.min(v,256-v),g=p*h/256,b=v*h/256,E=1/0,C=1/0;for(let S=Math.floor(b)-1;S<=Math.floor(b)+1;S++)for(let _=Math.floor(g)-1;_<=Math.floor(g)+1;_++){let[w,T]=u[(_+h)%h+(S+h)%h*h],R=Math.hypot(_+w-g,S+T-b);R<E?(C=E,E=R):R<C&&(C=R)}let A=4*(v*256+p);t[A]=255*Math.min(1,Math.max(0,(l[y*129+M]+4)/28)),t[A+1]=255*Math.min(1,(C-E)*1.6),t[A+2]=255*(.5*f(p,v,d[0])+.32*f(p,v,d[1])+.18*f(p,v,d[2])),t[A+3]=255*(.72*m+.28*s())}}let x=new Jt(t,256,256);return x.wrapS=x.wrapT=Ut,x.magFilter=Mt,x.minFilter=Pt,x.generateMipmaps=!0,x.anisotropy=8,x.needsUpdate=!0,x}function E_(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${e0}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(Ta/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/Ta).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/Ta).toFixed(4)});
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
      #include <lights_fragment_end>`)}var w_;function nf(){let n=w_??(w_=b_()),e=new et({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new V},spill:{value:new lt},halo:{value:1},gaze:{value:new lt(0,0,.3,1)},shift:{value:Array.from({length:e0},()=>new V)}},e.onBeforeCompile=E_,e}var At=(n,e,t=0,i=0,s=1)=>({tint:new Ue(n).multiplyScalar(s),roughness:e,metalness:t,kind:i});function sf(n,{tint:e,roughness:t,metalness:i,kind:s},r=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,h=new Float32Array(l*3),u=new Float32Array(l*4);if(!n.userData.mapped){let d=new Float32Array(l*2);for(let f=0;f<l;f++){let x=Math.abs(c.getX(f)),v=Math.abs(c.getY(f)),m=Math.abs(c.getZ(f));d[2*f]=x>v&&x>m?a.getZ(f):a.getX(f),d[2*f+1]=v>=x&&v>m?a.getZ(f):a.getY(f)}n.setAttribute("uv",new nt(d,2))}for(let d=0;d<l;d++)e.toArray(h,3*d),u.set([t,i,s,r+.5*(o?o(a.getZ(d)):1)],4*d);return n.setAttribute("color",new nt(h,3)),n.setAttribute("ware",new nt(u,4)),n.index||n.setIndex(Array.from({length:l},(d,f)=>f)),n.morphAttributes={},n}function ui(n,e=36,t=0){let i=new bi(n.map(([h,u])=>new _e(h,u)),e),{uv:s}=i.attributes,r=Ai*Math.max(...n.map(([h])=>h)),o=0,a=n.map(([h,u],d)=>d?o+=Math.hypot(h-n[d-1][0],u-n[d-1][1]):0),c=t?t*Ta/r:1,l=t?Ta/4-o*c/2:0;for(let h=0;h<s.count;h++)s.setXY(h,s.getX(h)*r*c,l+a[h%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var Sa=(n,e,t,i,s,r)=>Array.from({length:r+1},(o,a)=>{let c=i+(s-i)*a/r;return[n+t*os(c),e+t*rs(c)]});function uo(n,e){let t=n.getPoints(e),i=t.filter((s,r)=>s.distanceTo(t[(r+1)%t.length])>1e-5);return ai.area(i)<0&&i.reverse(),i.map((s,r)=>{let o=i[(r||i.length)-1],a=i[(r+1)%i.length],c=s.clone().sub(o).normalize(),l=a.clone().sub(s).normalize(),h=c.y+l.y,u=-c.x-l.x,d=2/(h*h+u*u);return{x:s.x,y:s.y,nx:h*d,ny:u*d}})}function jl(n,e,t){let i=new gt,s=n/2,r=e/2;return i.moveTo(t-s,-r).lineTo(s-t,-r).quadraticCurveTo(s,-r,s,t-r).lineTo(s,r-t).quadraticCurveTo(s,r,s-t,r).lineTo(t-s,r).quadraticCurveTo(-s,r,-s,r-t).lineTo(-s,t-r).quadraticCurveTo(-s,-r,t-s,-r),uo(i,4)}var dr=(n,e)=>n.map(t=>new _e(t.x+t.nx*e,t.y+t.ny*e));function Ln(n,e,t){let i=[],s=[],r=[],o=n.length,a=e[0][0];e.forEach(([l,h],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],h-e[u-1][1])),n.forEach((d,f)=>{let x=[d.x+d.nx*l,d.y+d.ny*l,h];if(t?.(x,u),i.push(...x),s.push(d.x+d.nx*a,d.y+d.ny*a),!u)return;let v=u*o+f,m=u*o+(f+1)%o;r.push(v-o,v,m-o,v,m,m-o)})});let c=new it;return c.setAttribute("position",new Be(i,3)),c.setAttribute("uv",new Be(s,2)),c.setIndex(r),c.computeVertexNormals(),c.userData.mapped=!0,c}function tf(n,e,t,i){let s=n/2,r=e/2,o=[[i-s,-r],[s-i,-r],[s,i-r],[s,r-i],[s-i,r],[i-s,r],[-s,r-i],[-s,i-r]],a=uo(new gt(o.map(([u,d])=>new _e(u,d))),1),c=ho(dr(a,-i),t/2),l=Ln(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),h=Tt([c,l]);return h.userData.mapped=!0,h}function ho(n,e=0,t=[]){let i=new gt(n);i.holes=t.map(r=>new yn(r));let s=new Ei(i,1).translate(0,0,e);return s.userData.mapped=!0,s}var S_=(n,e,t,i=40)=>Array.from({length:i},(s,r)=>new _e(n+t*os(r/i*Ai),e+t*rs(r/i*Ai)));function Qp(n,e,t=!0){let i=new gt,s=e,r=o=>o.map(([a,c])=>new _e(a*s,c*s));if(n==="A")i.setFromPoints(r([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new yn(r([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*s,-.5*s).lineTo(.06*s,-.5*s).bezierCurveTo(.44*s,-.5*s,.44*s,-.02*s,.15*s,.02*s).bezierCurveTo(.38*s,.08*s,.36*s,.5*s,.04*s,.5*s).lineTo(-.34*s,.5*s).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new yn,l=(o+a)/2;c.moveTo(-.16*s,o*s).lineTo(-.16*s,a*s).lineTo(.02*s,a*s).quadraticCurveTo(.17*s,a*s,.17*s,l*s).quadraticCurveTo(.17*s,o*s,.02*s,o*s),i.holes.push(c)}}return new _n(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function T_(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let s=new $n(t);s.colorSpace=It,s.anisotropy=8;let r=new Wt({map:s,toneMapped:!1});r.color.setScalar(.88);let o=new ke(new xt(n,e),r),a=t.width,c=t.height,l=46,h=i.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function u(x,v,m,p,M,y,g="left"){let b=Math.min(p,y/(.603*x.length));return i.fillStyle=M,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=g,i.fillText(x,v,m),.603*x.length*b}function d(x,v,m,p,M,y){let g=.603*x.length*p+p*.9;i.beginPath(),i.roundRect(v-g,m,g,p*1.5,p*.22),M?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),u(x,v-g/2,m+p*1.1,p,M?"#04121f":y,g,"center")}function f({title:x,tag:v,line:m,note:p,lanes:M,lit:y},g){let b=y?__:jp;if(i.fillStyle=h,i.fillRect(0,0,a,c),g){u(x,l,c*.45,74,"#f4fbff",300),d(v,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),u(m,416,c*(p?.47:.61),86,b,a-416-l),p&&u(p,416,c*.82,56,"#f4fbff",a-416-l),s.needsUpdate=!0;return}if(u(x,l,108,92,"#f4fbff",520),d(v,a-l,44,46,!!M,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),M)M.forEach(({label:E,value:C},A)=>{let S=l+A*(a/2-16);u(E,S,215,54,jp,500),u(C,S,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),u(p,a/2-4,c-26,44,b,700,"center");else{u(m,l,262,92,b,a-2*l);for(let E=0;E<37;E++)i.fillStyle=E%6?"#2f5361":b,i.fillRect(l+30*E,346,15,9)}s.needsUpdate=!0}return{mesh:o,paint:f}}function n0(n){let e=At(14917697,.25,1,3),t=At(16303212,.17,1,3),i=At(9589290,.34,1,3),s=At(3490127,.4,.85,3),r=At(8688804,.3,.8,3),o=At(396050,.42),a=At(658706,.72),c=At(926020,.3),l=At(532056,.11,0,1),h=At(15521456,.2,0,2),u=At(2364426,.5,.55,3),d=At(16762465,.24,.72,3),f=At(15326402,.7),x=At(16755526,.5,0,4,1.5),v=At(10351871,.5,0,4,1.7),m=At(16777215,.5,0,5),p={},M=-.54;function y(S,_,w){let T=S==="main",R=nf(),{shift:P,spill:D,halo:B,lamp:H}=R.ware,L=new ft;L.name="Console \u2022 "+S,L.position.set(_,0,w);let z=[],U=new Ge,k=new Ge().makeRotationX(M).setPosition(0,1.016,T?0:.058),j=new Ge;function $(ne,te,ee,de=0,xe=0,Re=0,Se=0,Fe=null){sf(te,ee,Se,Fe),z.push(te.applyMatrix4(j.makeTranslation(de,xe,Re).premultiply(ne)))}let ie=(ne,te,ee,de,xe,Re,Se,Fe,Y=0)=>$(ne,Y?new Bi(Re,Se,Fe,1,Y):new ct(Re,Se,Fe),te,ee,de,xe),ce=(ne,te,ee,de,xe,Re,Se,Fe,Y)=>$(ne,tf(Re,Se,Fe,Y),te,ee,de,xe),q=(ne,te,ee,de,xe,Re,Se,Fe)=>$(ne,ui(ee,Se,Fe),te,de,xe,Re);function Q(ne,te,ee,de,xe){q(ne,e,[[xe,0],[xe,xe*.25],[xe*.72,xe*.55],[0,xe*.62]],te,ee,de,14),ce(ne,o,te,ee,de+xe*.56,xe*1.25,xe*.2,xe*.2,xe*.05)}function pe(){ie(U,o,0,.029,0,1.66,.058,.546,.02),ie(U,e,0,.07,0,1.612,.03,.52,.013),ie(U,x,0,.09,0,1.56,.009,.5),ie(U,s,0,.128,0,1.58,.066,.505,.022),ie(U,c,0,.44,-.042,1.344,.607,.372,.04),ie(U,o,0,.421,.144,.997,.398,.034,.012);for(let ne=0;ne<7;ne++)ce(U,s,0,.256+ne*.054,.164,.96,.022,.026,.008);for(let ne of[-1,1]){let te=ne*.624,ee=jl(.235,.444,.09),de=new Ge().makeRotationX(-Math.PI/2).setPosition(te,.165,-.01);$(de,Ln(ee,[[0,.5],[0,0]]),l);for(let xe of[.03,.485])$(de,Ln(ee,Sa(0,xe,.015,Math.PI/2,-Math.PI/2,5)),e);ce(U,o,te,.42,.211,.07,.4,.014,.006),ce(U,x,te,.42,.218,.018,.32,.006,.002);for(let xe of[.248,.592])ce(U,e,te,xe,.217,.052,.018,.014,.006)}ie(U,o,0,.668,-.008,1.69,.05,.452,.018),ie(U,e,0,.7,-.008,1.75,.034,.482,.015),ie(U,s,0,.737,-.023,1.758,.05,.478,.02)}function Ee(ne,te){let ee=rs(M),de=os(M),xe=T?.265:.323,Re=Me=>{let Ce=-xe-Me[1]*ee;Me[2]=de*Ce,Me[1]+=ee*Ce};$(k,ho(dr(ne,-.058),.02,te),l),$(k,Ln(ne,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),$(k,Ln(ne,[[-.046,.006],[-.034,.006]]),o),$(k,Ln(ne,Sa(-.04,.008,.006,Math.PI,0,4)),t),$(k,Ln(ne,Sa(-.008,.004,.027,Math.PI,-Math.PI/2,T?10:8)),e),$(k,Ln(ne,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(Me,Ce)=>{Ce===2&&Re(Me)}),l);let Se=ho(dr(ne,-.01).reverse()),{position:Fe}=Se.attributes,Y=[0,0,0];for(let Me=0;Me<Fe.count;Me++)Y[0]=Fe.getX(Me),Y[1]=Fe.getY(Me),Re(Y),Fe.setXYZ(Me,...Y);Se.index.array.reverse(),Se.computeVertexNormals(),$(k,Se,s)}function Te(ne,te,ee){let de=jl(ne+.034,te+.034,.02);$(k,Ln(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,ee),$(k,Ln(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,ee),$(k,ho(dr(de,0),.005),o,0,ee);let xe=T_(ne,te);return xe.mesh.applyMatrix4(j.makeTranslation(0,ee,.0075).premultiply(k)),L.add(xe.mesh),{...xe,hole:dr(de,.008).map(Re=>Re.setY(Re.y+ee))}}function Le(ne,te,ee,de,xe){let Re=De=>De.map(([qe,$e])=>[qe*xe,$e*xe]),Se=(De,qe,$e=T?44:28)=>q(ne,De,Re(qe),te,ee,de,$e);Se(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Se(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Se(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Se(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Fe=new In,Y=3;Fe.getPoint=(De,qe=new V)=>qe.set(.1015*xe*os(De*Y*Ai),.1015*xe*rs(De*Y*Ai),xe*(-.008+.034*De)),$(ne,new Jn(Fe,T?54:36,.0021*xe,4),t,te,ee,de,2,De=>Qe.clamp((De/xe+.008)/.034,0,1));let Me=(De,qe,$e=T?44:28)=>$(ne,ui(Re(qe),$e),De,te,ee,de,1);Me(o,[[.092,-.016],[.092,.026],[.0985,.029]]),Me(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),Me(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Ne=De=>{let qe=De*Ai/16,$e=De%2?.029:De%4?.058:.081;return[$e*xe*rs(qe),$e*xe*os(qe),.0385*xe]};for(let De=0;De<16;De++)Ce.push(0,0,.0615*xe,...Ne(De+1),...Ne(De));let we=new it;we.setAttribute("position",new Be(Ce,3)),we.computeVertexNormals(),$(ne,we,d,te,ee,de,1),Me(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let be=new V(0,0,1).transformDirection(ne),Ie=new V(te,ee,de+.061*xe).applyMatrix4(ne).add(L.position);return p[S]={point:Ie,normal:be,travel:.0135*xe},D.value.set(Ie.x-_,Ie.y,Ie.z-w,0),B.value=.125*xe,S_(te,ee,.1535*xe,48)}function Xe(){let ne=new Ge().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(k);$(ne,ui([[.049,-.262],[.049,.262]],32),h);for(let te of[-1,1]){let ee=new Ge().makeRotationY(te*Math.PI/2).setPosition(te*.3,.243,.108).premultiply(k);$(ee,ui([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),ce(k,e,te*.3,.238,.052,.082,.118,.088,.02),ce(k,o,te*.3,.23,.021,.108,.15,.018,.008),Q(k,te*.3,.196,.096,.0125);for(let[de,xe]of[[.734,-.161],[.688,-.29],[.548,.087]])Q(k,de*te,xe,.02,.019)}}function N(){let ne=new Ge().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);q(ne,s,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),q(ne,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),q(ne,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),q(ne,x,[[.148,1.322],[.148,1.334]],0,0,0,32),q(ne,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),q(ne,s,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let W=new V(0,.45,-.05),Z=[];function se(ne,te){let ee=ne*.236,de=1.402,xe=-.13,Re=(Ie,De,qe)=>q(U,Ie,De,ee,de,xe,40,qe);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Ie=0;Ie<8;Ie++){let De=(Ie+.5)*Ai/8;q(U,t,[[.0065,0],[.006,.004],[0,.006]],ee+.143*os(De),de+.143*rs(De),xe+.036,8)}let Se=.036,Fe=-.06;q(U,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],ee,de+Se,xe,32);let Y=new gt(Array.from({length:16},(Ie,De)=>{let qe=De%2?.021:.045;return new _e(qe*rs(De*Ai/16),qe*os(De*Ai/16))}));$(U,new Ei(Y),v,ee,de+Se,xe-.027);let Me=new gt,Ce=Math.asin(.086/.116);Me.absarc(0,0,.116,Math.PI+Ce,Ai-Ce),Me.closePath(),$(U,new _n(Me,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,ee,de,xe-.002);function Ne(Ie,De){let qe=new gt,$e=Math.PI/2-Ie*Math.PI/2,St=.82;qe.absarc(0,0,.074,$e-St,$e+St),qe.absarc(0,0,.0515,$e+St,$e-St,!0);let Ft=new _n(qe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});$(U,Ft,r,ee,de+Se,xe-.02,De)}Ne(-1,te),Ne(1,te+1);let we=Ie=>(De,qe,$e=0,St=0,Ft=0)=>$(U,De,qe,W.x+$e,W.y+St,W.z+Ft,Ie),be=we(te+2);be(ui([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),s);for(let Ie of[-.024,0,.024])be(tf(2*Math.sqrt(.045**2-Ie*Ie),.013,.008,.003),e,0,Ie,.013);["A","B"].forEach((Ie,De)=>{let qe=we(te+3+De),$e=Array.from({length:42},(St,Ft)=>{let gi=Ft*Ai/42,ni=Ft%3?.0465:.0445;return{x:ni*os(gi),y:ni*rs(gi),nx:os(gi),ny:rs(gi)}});qe(Ln($e,[[-.002,.013],[0,.011],[0,0]]),e),qe(ui([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),qe(ui([[.036,.009],[0,.009]],36),At(4860439,.5,.8,3)),qe(Qp(Ie,.043),t,0,0,.0105)}),Z.push({held:new V(ee,de+Se,xe-.016).sub(W),spent:new V(ee,de+Fe,xe-.019).sub(W),barred:new V(ee,de+Se,xe-.024).sub(W),first:te})}function K(ne,te){let ee=ne*.269,de=.364,xe=new gt;xe.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=uo(xe,8),Se=new Ge().makeRotationY(Math.PI/2).setPosition(ee,0,0);$(Se,Ln(Re,[[0,de/2],[0,-de/2]]),l);for(let we of[-1,1]){let be=new Ge().makeRotationY(we*Math.PI/2).setPosition(ee+we*de/2,0,0),Ie=we>0?Re:uo(new gt(Re.map(De=>new _e(-De.x,De.y))),1);$(be,ho(dr(Ie,-.012),.004),l),$(be,Ln(Ie,Sa(-.004,0,.011,Math.PI,0,6)),e)}let Fe=jl(.336,.148,.02),Y=new Ge().makeTranslation(ee,1.292,-.03);$(Y,Ln(Fe,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),$(Y,ho(dr(Fe,-.008),.002),o);let Me=new Ge().makeRotationX(-.72).setPosition(ee,1.247,.012);ie(Me,s,0,0,-.006,.33,.17,.012,.004);for(let we of[-1,1])ie(Me,e,we*.167,-.004,.005,.012,.172,.034,.005);ce(Me,e,0,-.086,.008,.346,.018,.036,.008);for(let we of[-1,1])ce(Me,i,we*.11,.005,.0015,.012,.13,.005,.002);let Ce=(we,be,Ie,De)=>{be.applyMatrix4(De??new Ge),$(U,be,Ie,W.x,W.y,W.z,we)},Ne=new Ge().makeRotationX(-.72);for(let we=0;we<6;we++)Ce(te,tf(.318,.02,.008,.003),we%5?s:e,new Ge().makeRotationX(.3).setPosition(0,.056-we*.0225,0));["A","B"].forEach((we,be)=>{let Ie=new xt(.25,.2,1,10),{position:De}=Ie.attributes;for(let St=0;St<De.count;St++){let Ft=De.getY(St)/.1;De.setZ(St,.006+.012*Math.max(0,Ft)**2)}Ie.computeVertexNormals();let qe=Ie.clone();qe.index.array.reverse(),qe.computeVertexNormals(),Ce(te+1+be,Ie,f,Ne),Ce(te+1+be,qe,f,Ne);let $e=(St,Ft,gi,ni=c)=>Ce(te+1+be,St.translate(Ft,gi,.007),ni,Ne);$e(Qp(we,.1,!1),-.058,-.018);for(let[St,Ft,gi]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])$e(new ct(gi,.008,.002),St,Ft);$e(ui([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),Z.push({door:new V(ee,1.292,-.022).sub(W),paper:new V(ee,1.258,.016).sub(W),first:te})}function oe(){for(let ne of[-1,1]){let te=ne*.668;if($(k,Ln(jl(.236,.3,.02),Sa(0,.02,.007,Math.PI,0,5)),e,te,-.045),S==="gate"){for(let ee of[-1,1]){let de=te+ee*.052;ce(k,o,de,.002,.024,.07,.16,.02,.009),q(k,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),ce(k,t,de,.016,.064,.017,.082,.02,.007)}for(let ee=0;ee<5;ee++)q(k,ee===2?e:s,[[.0135,.018],[.013,.028],[0,.03]],te+(ee-2)*.041,-.138,0,12)}else for(let ee=0;ee<3;ee++)for(let de of[-1,1]){let xe=te+de*.053,Re=.048-ee*.092;ce(k,h,xe,Re,.024,.094,.08,.022,.006),ce(k,e,xe,Re-.014,.042,.036,.012,.018,.005),ce(k,o,xe,Re+.018,.0355,.05,.015,.002,.001)}for(let ee of[-.222,.148])Q(k,ne*.772,ee,.02,.012)}}pe();let he=new gt,fe;if(T){he.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),fe=Te(1.16,.178,-.222);let te=Le(k,0,.054,0,.85);Ee(uo(he,10),[fe.hole,te]),Xe(),N()}else{he.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),fe=Te(.94,.332,-.045),Ee(uo(he,7),[fe.hole]),oe();let ee=new Ge().makeRotationX(M).setPosition(0,1.282,-.082);ie(ee,s,0,-.012,-.05,.16,.175,.1,.02),Le(ee,0,0,.006,.46);for(let de of[-1,1])S==="gate"?(se(de,de<0?3:8),ie(U,s,de*.236,1.2,-.15,.2,.1,.1,.02)):K(de,de<0?3:6)}let ye=new ke(Tt(z),R);for(let ne of z)ne.dispose();L.add(ye),n.add(L);let{normal:Ae,travel:F}=p[S],I=new V(3.4,.92,-.3),G=new V,J=1/0,le=!1;function X(){let ne=le?0:Qu(J),te=le?+(J<Oi):ef(J);P.value[1].copy(Ae).multiplyScalar(-F*ne),P.value[2].copy(P.value[1]),H.value.copy(G).lerp(I,te),D.value.w=.12+.5*te}function me(ne,te){te?P.value[ne].copy(te):P.value[ne].set(0,0,0)}function ue(ne,te,ee){let xe=M_(S,ne,te,S===ee);fe.paint(xe,T),xe.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),X(),Z.forEach((Re,Se)=>{let Fe=xe.lanes&&te[Se],{first:Y}=Re;if(S==="gate"){let Me=t0(Fe,ne.row),Ce=Me==="free"?.02:0;P.value[Y].set(-Ce,0,0),P.value[Y+1].set(Ce,0,0),me(Y+2,Me==="spent"&&Re.barred);for(let[Ne,we]of["A","B"].entries())me(Y+3+Ne,Fe?.slot===we&&Re[Me])}else{me(Y,(!Fe||Fe.receipt==="Pending")&&Re.door);for(let[Me,Ce]of["A","B"].entries())me(Y+1+Me,Fe?.receipt===Ce&&Re.paper)}})}return{update:ue,press(ne,te){return J<Oi?!1:(le=te,J=ne||te?0:Is,X(),!0)},tick(ne){J!==1/0&&(J+=ne,J>=Oi&&(J=1/0),X())}}}let g={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(g);function E(S,_,w){for(let T of b)T.update(S,_,w)}function C(S,_=!1,w=!1){return Object.hasOwn(g,S)&&g[S].press(_,w)}function A(S){for(let _ of b)_.tick(S)}return E({scene:"deck"},[],"main"),{update:E,press:C,tick:A,anchors:p}}var rf=Math.PI*2,{sin:Ps,cos:Aa}=Math,Ql=166,{smoothstep:eh,lerp:Ra}=Qe,i0=(n,e,t)=>new V(n,e,t);function Ca(n,e,t,i=!1,s=1){let r=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let u=t(h/n,l/e);if(r.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*s/1e3,(u.y+.3*u.x)*s/1e3),!h||!l)continue;let d=r.length/3-1,f=d-n-2,x=i?d-1:f+1,v=i?f+1:d-1;a.push(f,x,d,f,d,v)}let c=new it;return c.setAttribute("position",new Be(r,3)),c.setAttribute("uv",new Be(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function s0(n){let e=nf(),{gaze:t,lamp:i}=e.ware,s=At(15246920,.22,1,3),r=At(16303212,.16,1,3),o=At(9589290,.34,1,3),a=At(264206,.4),c=At(532570,.1,0,1),l=At(15785144,.16,0,2),h=At(16777215,.5,0,5),u=At(16777215,.1,0,6),d=[],f=(_,w)=>(d.push(sf(w,_)),w);function x(_,w){f(_,ui(w,48).rotateX(-Math.PI/2))}function v(_,w,T=40){f(_,ui(w,T).translate(0,Ql,0))}function m(_,w,T,R=s){let P=Array.from({length:T+1},(D,B)=>_(B/T));f(R,new Jn(new Hn(P),T,w,5))}x(a,[[156,0],[156,6],[148,10]]),x(s,[[153,4],[157,8],[157,15],[152,20],[143,22]]),x(o,[[144,20],[139,31],[128,36]]),x(s,[[131,34],[129,40],[122,43],[115,41],[113,35]]),x(a,[[114,37],[112,32],[84,32]]),x(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),x(s,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=_=>172-84*_**1.4;function M(_){return _<.34?120*Math.sqrt(1-((.34-_)*2.62)**2):120*Math.max(0,1-((_-.34)/.66)**1.9)**.84}function y(_,w,T=0){let R=M(_)+T*Math.min(1,(1-_)*6);return i0(R*Ps(w),p(_)+R*1.03*Aa(w),112-345*_)}let g=_=>Ra(1.18,.3,eh(_,-.05,.9))+.16*Ps(Math.PI*Math.min(1,_*1.7));f(c,Ca(22,20,(_,w)=>y(w,(2*_-1)*g(w),2.2),!0,2.1));let b=_=>_<.5?M(_):Ra(M(.5),16,eh(_,.42,1.3));function E(_,w,T,R,P,D,B){let H=z=>{let U=Ra(w,T,z);return{s:U,r:b(U),a:Ra(R,P,z),w:D*Ps(Math.PI*(.04+.96*z)**.62)**.8}},L=(z,U,k=0)=>{let{s:j,r:$,a:ie,w:ce}=H(z),q=ie+U*ce/Math.max($,34),Q=$+B*(1-.6*z)+k;return i0(_*Q*Ps(q),p(j)+Q*1.03*Aa(q),112-345*j)};f(l,Ca(9,18,(z,U)=>L(U,2*z-1,8*Math.sqrt(Math.max(0,1-(2*z-1)**2))*(1-.5*U)),_>0)),f(l,Ca(2,10,(z,U)=>L(U,2*z-1,-2.5),_<0));for(let z of[-1,1])m(U=>L(U,z),1.9,18);m(z=>L(.05+.85*z,.1-.25*z,7.6*(1-.5*z)),.75,10,o)}for(let _ of[-1,1]){let w=_>0;f(l,Ca(22,20,(R,P)=>y(P,_*Ra(g(P),Math.PI,R)),w)),m(R=>y(R*.96,_*g(R*.96),2),2.4,28),E(_,.4,1.3,1.7,2.02,27,5),E(_,.33,1.13,1.5,1.66,33,13),E(_,.27,.92,1.24,1.3,38,21);let T=(R,P)=>y(.24+.058*Aa(rf*R)*P,_*(2.24+.13*Ps(rf*R)*P),1.6);f(a,Ca(14,1,T,w)),m(R=>T(R,1),2,14);for(let R=-2;R<=2;R++){let P=Math.sqrt(1-(R/2.9)**2);m(D=>y(.24+.058*R/2.9,_*(2.24+.13*P*(2*D-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(s,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(r,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let _=0;_<12;_++){let w=_%3===0,T=new ct(w?2.6:1.6,w?7:4,2).translate(0,63.5,124.6);f(a,T.rotateZ(_*rf/12).translate(0,Ql,0))}let C=ui([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Ql,0);for(let _=0;_<C.attributes.uv.count;_++){let{position:w,uv:T}=C.attributes;T.setXY(_,w.getX(_)/47.5,(w.getY(_)-Ql)/47.5)}f(u,C);let A=new ke(Tt(d),e);for(let _ of d)_.dispose();A.name="Guide \u2022 charging perch",A.position.set(.69,1.38,-.38),A.rotation.y=-1.24,A.scale.setScalar(.001),A.castShadow=A.receiveShadow=!0,n.add(A);function S(_,w){let T=w?.alert??0,R=w?.dawn??.5;t.value.set(.16+.07*Ps(_*.71)*Ps(_*.36),.03+.035*Ps(_*.91)-.05*T,.3+.07*eh(R,.5,1)-.13*T+.008*Aa(_*1.64),1+.25*eh(R,.5,1));let P=.82+.1*Aa(_*.8);i.value.set(1.3*P,.3*P,-.12*P)}return S(0),{update:S}}var th=(n,e,t,i)=>[n,e,t,i].map(s=>Math.round(s*1e4)+0).join();function fi(n,e,t=0,i=0,s=0){return Array.from({length:n},(r,o)=>{let a=s+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function o0(n,e,t){let i=e/2/Math.cos(Math.PI/8),s=i*Math.sin(Math.PI/8)*Math.SQRT2,r=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:fi(4,s,r+a*e,c*e)});a<n&&o.push({points:fi(8,i,r+(a+.5)*e,0,Math.PI/8),reach:2})}return r0(r0(Ia(o,t),-e/2,e/2),r,-r,0)}function Ia(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([u,d],f)=>{let[x,v]=a[(f+1)%l],m=Math.hypot(x-u,v-d),p=(x-u)/m,M=(v-d)/m,y=Math.cos(e),g=Math.sin(e);return{x:(u+x)/2,y:(d+v)/2,ahead:[p*y-M*g,M*y+p*g],behind:[-p*y-M*g,-M*y+p*g]}});h.forEach((u,d)=>{let f=h[(d+c)%l],[x,v]=u.ahead,[m,p]=f.behind,M=((f.x-u.x)*p-(f.y-u.y)*m)/(x*p-v*m);t.push({points:[[u.x,u.y],[u.x+M*x,u.y+M*v],[f.x,f.y]],from:th(u.x,u.y,x,v),to:th(f.x,f.y,-m,-p),start:th(u.x,u.y,-x,-v),end:th(f.x,f.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let s=new Set;function r(a){let c=[],l;for(;;){let h=i.get(a);if(!h||s.has(h[0]))return{bends:c,last:l,closed:!!h};let[u,d]=h;s.add(u),c.push(u.points[1]),l=u.points[d?0:2],a=d?u.start:u.to}}let o=[];for(let a of t){if(s.has(a))continue;s.add(a);let c=r(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=r(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function r0(n,e,t,i=1){let s=[];for(let{points:r,closed:o}of n){let a=u=>u[i]>e-1e-6&&u[i]<t+1e-6;if(o&&r.every(a)){s.push({points:r,closed:o});continue}let c=o?[...r,r[0]]:r;if(o){let u=r.findIndex(d=>!a(d));c=[...r.slice(u),...r.slice(0,u+1)]}let l=[],h=()=>{l.length>1&&s.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let d=c[u],f=c[u+1];if(a(d)&&l.push(d),!f)break;let x=[e,t].map(v=>(v-d[i])/(f[i]-d[i])).filter(v=>v>1e-6&&v<1-1e-6).sort((v,m)=>v-m);for(let v of x)l.push([d[0]+v*(f[0]-d[0]),d[1]+v*(f[1]-d[1])]),l.length>1&&h();!x.length&&!a(f)&&h()}h()}return s}function Pa(n){let e=n.map(s=>({...s,crossings:[]})),t=[];e.forEach((s,r)=>{let o=s.points.length-(s.closed?0:1);for(let a=0;a<o;a++)t.push([r,a,s.points[a],s.points[(a+1)%s.points.length]])});for(let s=0;s<t.length;s++){let[r,o,a,c]=t[s],l=c[0]-a[0],h=c[1]-a[1];for(let u=s+1;u<t.length;u++){let[d,f,x,v]=t[u],m=v[0]-x[0],p=v[1]-x[1],M=l*p-h*m;if(Math.abs(M)<1e-9)continue;let y=x[0]-a[0],g=x[1]-a[1],b=(y*p-g*m)/M,E=(y*h-g*l)/M;if(b<1e-5||b>1-1e-5||E<1e-5||E>1-1e-5)continue;let C={at:o+b,strand:r},A={at:f+E,strand:d,other:C};C.other=A,e[r].crossings.push(C),e[d].crossings.push(A)}}for(let s of e)s.crossings.sort((r,o)=>r.at-o.at);let i=[];for(let s of e)if(!(!s.crossings.length||s.crossings[0].over!==void 0)){s.crossings[0].over=!0,i.push(s);for(let r of i){let o=r.crossings.findIndex(l=>l.over!==void 0);r.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=r.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];i.includes(u)||i.push(u)});let a=r.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function A_(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let r=0;r<256;r++){let o=i()*36,a=r*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(r*256+c);e[d]=128+h,e[d+1]=190+h+23*u,e[d+3]=255}}let s=new Jt(e,256,256);return s.wrapS=s.wrapT=Ut,s.magFilter=Mt,s.minFilter=Pt,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var ih=`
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
`;function sh(n,e=""){return n.replace("#include <lights_fragment_begin>",st.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function R_(n){let e=A_(),t=new et({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=sh(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${ih}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function af({half:n,spring:e,radius:t,turn:i,apex:s},r=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),u=c+t*l,d=e+t*h,f=-u,x=s-d,v=-(f*f+x*x)/(2*(f*l+x*h)),m=u-v*l,p=d-v*h,M=Math.atan2(s-p,-m),y=[];for(let g=0;g<=r;g++){let b=M+(i-M)*g/r;y.push({x:m+v*Math.cos(b),y:p+v*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let g=1;g<=o;g++){let b=i*(1-g/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let g=1;g<=a;g++)y.push({x:n,y:e*(1-g/a),nx:1,ny:0});return y}var of=(n,e)=>af({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function nh(){let n=[],e=[],t=[],i=[],s=[],r=[];function o(m,p,M,y,g,b,E,C=1,A=1){n.push(p,M,y),e.push(g,b,E);let S=Math.abs(g),_=Math.abs(b),w=Math.abs(E);return S>=_&&S>=w?t.push(y,M):_>=w?t.push(p,y):t.push(p,M),i.push(m.r,m.g,m.b,C),s.push(m.metal,m.rough,m.service*A,m.siren),n.length/3-1}function a(m,p,M,y,g,b,E=1,C=1){let A=y[0]-p[0],S=y[1]-p[1],_=y[2]-p[2],w=g[0]-M[0],T=g[1]-M[1],R=g[2]-M[2],P=S*R-_*T,D=_*w-A*R,B=A*T-S*w,H=Math.hypot(P,D,B);if(H<1e-9)return;let L=P*b[0]+D*b[1]+B*b[2]<0,z=(L?-1:1)/H;P*=z,D*=z,B*=z;let U=(j,$)=>typeof j=="number"?j:j[$],k=o(m,...p,P,D,B,U(E,0),U(C,0));o(m,...M,P,D,B,U(E,1),U(C,1)),o(m,...y,P,D,B,U(E,2),U(C,2)),o(m,...g,P,D,B,U(E,3),U(C,3)),L?r.push(k,k+2,k+1,k,k+3,k+2):r.push(k,k+1,k+2,k,k+2,k+3)}function c(m,p,M,y=1,g=y,b=1,E=1){let C=n.length/3,A=null;p.forEach((S,_)=>{let w=M[_];if(o(m,...S,y,b),o(m,...w,g,E),!_)return;let T=p[_-1],R=M[_-1];if(A===null){let D=w[0]-T[0],B=w[1]-T[1],H=w[2]-T[2],L=R[0]-S[0],z=R[1]-S[1],U=R[2]-S[2],k=(B*U-H*z)*S[3]+(H*L-D*U)*S[4]+(D*z-B*L)*S[5];Math.abs(k)>1e-12&&(A=k<0)}let P=C+2*_;A?r.push(P-2,P+1,P,P-2,P-1,P+1):r.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,p,M,y,g,b,E,C="",A=1){let S={r:[[M,y,b],[M,g,b],[M,g,E],[M,y,E],[1,0,0]],l:[[p,y,b],[p,y,E],[p,g,E],[p,g,b],[-1,0,0]],t:[[p,g,b],[p,g,E],[M,g,E],[M,g,b],[0,1,0]],b:[[p,y,b],[M,y,b],[M,y,E],[p,y,E],[0,-1,0]],f:[[p,y,E],[M,y,E],[M,g,E],[p,g,E],[0,0,1]],k:[[p,y,b],[p,g,b],[M,g,b],[M,y,b],[0,0,-1]]};for(let _ in S)C.includes(_)||a(m,...S[_],A)}function h(m,p,M,y,g=8,b=!1){let E=[M[0]-p[0],M[1]-p[1],M[2]-p[2]],C=Math.hypot(...E);E.forEach((P,D)=>{E[D]=P/C});let A=Math.abs(E[1])>.9?[1,0,0]:[0,1,0],S=[E[1]*A[2]-E[2]*A[1],E[2]*A[0]-E[0]*A[2],E[0]*A[1]-E[1]*A[0]],_=1/Math.hypot(...S);S.forEach((P,D)=>{S[D]=P*_});let w=[E[1]*S[2]-E[2]*S[1],E[2]*S[0]-E[0]*S[2],E[0]*S[1]-E[1]*S[0]],T=[],R=[];for(let P=0;P<=g;P++){let D=Math.cos(P*2*Math.PI/g),B=Math.sin(P*2*Math.PI/g),H=[0,1,2].map(L=>D*S[L]+B*w[L]);T.push([p[0]+y*H[0],p[1]+y*H[1],p[2]+y*H[2],...H]),R.push([M[0]+y*H[0],M[1]+y*H[1],M[2]+y*H[2],...H])}if(c(m,T,R),b)for(let[P,D]of[[T,-1],[R,1]])for(let B=1;B<g-1;B+=2){let H=E.map(L=>L*D);a(m,P[0].slice(0,3),P[B].slice(0,3),P[B+1].slice(0,3),P[Math.min(B+2,g)].slice(0,3),H)}}function u(m,p,M,y){for(let g=1;g<m.length;g++){let b=m[g-1],E=m[g];if(!E.m)continue;let C=E.x-b.x,A=E.r-b.r,S=Math.hypot(C,A),_=[],w=[];for(let T=0;T<=y;T++){let R=Math.cos(T*2*Math.PI/y),P=Math.sin(T*2*Math.PI/y),D=[A/S,-C/S*P,-C/S*R];_.push([b.x,p+b.r*P,M+(b.z??0)+b.r*R,...D]),w.push([E.x,p+E.r*P,M+(E.z??0)+E.r*R,...D])}c(E.m,_,w,b.shade??1,E.shade??1,E.lit?.[0]??1,E.lit?.[1]??1)}}function d(m,p,M,{faces:y=[-1,1],scale:g=null}={}){for(let b of y){let[E,C]=M[0];for(let[A,S,_,w=1]of M.slice(1)){let T=A-E,R=S-C,P=Math.hypot(T,R),D=[],B=[];m.forEach((H,L)=>{let[z,U]=g?g(H,L):[1,1],k=H.x?H.nx:0,j=H.x?H.ny:1/H.ny,$=[-H.nx*R/P,-H.ny*R/P,b*T/P];D.push([H.x+E*z*k,H.y+E*z*j,p+b*C*U,...$]),B.push([H.x+A*z*k,H.y+A*z*j,p+b*S*U,...$])}),_&&c(_,D,B,w),E=A,C=S}}}function f(m,p,M,y,g,b){let E=p.length,C=R=>{let P=p[(R+E)%E],D=p[(R+1)%E],B=Math.hypot(D[0]-P[0],D[1]-P[1]);return[(P[1]-D[1])/B,(D[0]-P[0])/B]},A=p.map(([R,P,D=0],B)=>{let H=C(!M&&!B?0:B-1),L=C(!M&&B===E-1?B-1:B),z=H[0]+L[0],U=H[1]+L[1],k=Math.hypot(z,U);z/=k,U/=k;let j=g/2/Math.max(.34,z*L[0]+U*L[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([$,ie])=>y(R+$*j*z,P+$*j*U,ie*(b+D)))}),[S,_]=p[0],w=y(S,_,0),T=y(S,_,1).map((R,P)=>R-w[P]);for(let R=0;R<(M?E:E-1);R++){let P=A[R],D=A[(R+1)%E];for(let B=0;B<3;B++)a(m,P[B],D[B],D[B+1],P[B+1],T)}}function x(m,p,M,y,g,b){for(let{points:E,closed:C,crossings:A}of p){let S=[],_=E.length-(C?0:1);for(let w=0;w<_;w++){let[T,R]=E[w],[P,D]=E[(w+1)%E.length],B=.72*y/Math.hypot(P-T,D-R);S.push([T,R,0]);let H=0;for(let{at:L,over:z}of A){if(Math.floor(L)!==w)continue;let U=L-w,k=z?b:-b;for(let j of[Math.max(U-B,H+.02),Math.min(U+B,.985)])j<=H||(S.push([T+j*(P-T),R+j*(D-R),k]),H=j)}}C||S.push([...E.at(-1),0]),f(m,S,C,M,y,g)}}function v(){let m=new it,p=n.length/3,M=new Int8Array(4*p);for(let b=0;b<p;b++)for(let E=0;E<3;E++)M[4*b+E]=Math.round(127*e[3*b+E]);let y=new Uint16Array(4*p),g=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,g[b]=255*Math.min(1,s[b])+.5;return m.setIndex(r),m.setAttribute("position",new Be(n,3)),m.setAttribute("normal",new nt(M,4,!0)),m.setAttribute("uv",new Be(t,2)),m.setAttribute("color",new nt(y,4,!0)),m.setAttribute("finish",new nt(g,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:u,sweep:d,strap:f,weave:x,finish:v}}function a0(n){let e=new ft;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ue},bounce:{value:new Ue}},i=R_(t),s=(N,W,Z,se=0,K=0)=>{let{r:oe,g:he,b:fe}=new Ue(N);return{r:oe,g:he,b:fe,metal:W,rough:Z,service:se/8,siren:K}},r=s(329999,.3,.74),o=s(1713202,.5,.5),a=s(923169,.42,.58),c=s(3556954,.7,.4),l=s(666211,.3,.36),h=s(14721098,.94,.28),u=s(9328176,.85,.4),d=s(16754243,.2,.4,.5),f=s(16752955,.1,.4,4.6),x=s(8117478,.1,.4,1.1),v=s(2821385,.2,.3,0,1),m=(N,W=16752955)=>s(W,.1,.5,N),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},M=af(p,14,12,2),g=af({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=N=>{let W=1;for(;W<g.length-1&&g[W].x<N;)W++;let Z=g[W-1],se=g[W];return Z.y+(se.y-Z.y)*(N-Z.x)/(se.x-Z.x)+.22},E={rise:.66,run:.92,width:Math.hypot(.66,.92)};function C(N,W,Z){let se=W/E.width,K=-Z*E.run/E.width;return[N.x+(E.rise*se+K)*N.nx,N.y+(E.rise*se+K)*N.ny,-7.42+E.run*se+Z*E.rise/E.width]}let A=nh(),S=nh(),_=nh(),w=nh();function T(){let N=s(16754243,.2,.4,.3);S.sweep(M,-7.7,[[.02,0],[.02,.046,r],[.008,.058,u],[.008,.084,N],[-.006,.1,h],[-.004,.15,a],[.012,.18,u],[0,.2,h],[0,.225,h],[.02,.245,u],[.02,.28,r],[.075,.28,r],[.088,.292,h],[.104,.292,h],[.115,.28,u],[.62,.28,a]]);let W=M.filter(K=>K.y>3.6);for(let[K,oe,he,fe,ye]of[[0,.05,u,0,.035],[.05,.085,h,.035,.035],[.085,.12,u,.035,0],[.12,.2,r,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,r,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,u,.04,0]]){let Ae=(F,I)=>W.map(G=>{let J=(ye-fe)/(oe-K),le=E.rise/E.width,X=E.run/E.width,me=1/Math.hypot(1,J),ue=-J*me;return[...C(G,F,I),G.nx*(ue*le-me*X),G.ny*(ue*le-me*X),ue*X+me*le]});S.strip(he,Ae(K,fe),Ae(oe,ye))}let Z=[],se=[];for(let K of W){let[oe,he]=C(K,E.width,0);Z.push([oe,he,-6.47,0,0,-1]),se.push([oe,Math.min(he,oe<5.85?b(oe):5.2),-6.47,0,0,-1])}S.strip(r,Z,se);for(let K of[4.35,5.5]){let oe=W.findIndex(ye=>ye.x>K),he=W[oe],fe=(ye,Ae,F)=>C({x:he.x+ye*he.ny,y:he.y-ye*he.nx,nx:he.nx,ny:he.ny},Ae,F);S.strap(u,[[-.27,.566],[.27,.566]],!1,fe,.15,.03),S.strap(f,[[-.21,.566],[.21,.566]],!1,fe,.045,.042)}}function R(){let{half:se,spring:K,radius:oe,turn:he,apex:fe}=p,ye=se-oe+oe*Math.cos(he),Ae=K+oe*Math.sin(he),F=-(ye*ye+(fe-Ae)**2)/(2*((fe-Ae)*Math.sin(he)-ye*Math.cos(he))),I=ye-F*Math.cos(he),G=Ae-F*Math.sin(he),J=(te,ee,de)=>{let xe=(Math.abs(te)-I)/F,Re=Math.sqrt(1-xe*xe);return C({x:te,y:G+F*Re,nx:Math.sign(te)*xe,ny:Re},ee+.566,de)},le=[0,-.81,.58],X=te=>Math.abs(te)<2.94?.5:.5*(3.48-Math.abs(te))/(3.48-2.94),me=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let te=1;te<me.length;te++){let ee=me[te-1],de=me[te];A.face(l,J(ee,-X(ee),.012),J(de,-X(de),.012),J(de,X(de),.012),J(ee,X(ee),.012),le)}let ue=(te,ee,de)=>J(te,ee,de+.012),ne=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];A.strap(h,ne,!0,ue,.05,.062),A.strap(u,ne.map(([te,ee])=>[te*.985,ee*.885]),!0,ue,.016,.022),A.weave(h,Pa(o0(7,.84,1.12)),(te,ee,de)=>ue(te,1.05*ee,de),.042,.036,.016);for(let te of[-1,1])A.strap(u,[[te*2.955,-.445],[te*2.955,.445]],!1,ue,.03,.058);for(let te=-3;te<=3;te++){let ee=fi(8,te?.062:.078,te*.84,0,Math.PI/8);A.strap(te?u:h,ee,!0,ue,.022,.03),A.face(te?d:x,...[1,3,5,7].map(de=>ue(...ee[de],.012)),le)}for(let te of[-1,1])A.strap(h,fi(4,.1,te*3.16,0),!0,ue,.024,.03)}function P(){A.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),A.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),A.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let N=-6;N<=6;N++){let W=N*1.18;A.box(o,W-.55,W+.55,.055,.235,-7.57,-7.525,"kb"),A.box(u,W-.16,W+.16,.1,.18,-7.525,-7.5,"k"),A.box(f,W-.132,W+.132,.122,.158,-7.5,-7.485,"k")}for(let[N,W,Z,se]of[[.99,.038,h,20],[.923,.016,u,8],[.48,.017,c,8]])A.rod(Z,[-7.78,N,-7.35],[7.78,N,-7.35],W,se);for(let N=-5;N<=5;N++){let W=N*1.516;A.rod(o,[W,0,-7.35],[W,.982,-7.35],.032,8);for(let[Z,se,K,oe]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,u]])A.rod(oe,[W,Z,-7.35],[W,Z+se,-7.35],K,10,Z<.87);A.rod(u,[W-.058,.99,-7.35],[W+.058,.99,-7.35],.048,14);for(let Z of[-1,1])A.rod(h,[W+Z*.046,.99,-7.35],[W+Z*.067,.99,-7.35],.052,16,!0)}}function D(N,W,Z){let se=({y:K,x:oe})=>{let he=Math.exp(-(((K-4.3)/1.25)**2)),fe=Math.max(0,1-K/.9);return[.86+.75*he*(oe>4?1:0)+.1*fe,1+.28*fe*fe-.2*Math.max(0,1-oe/7)]};if(N.sweep(g,W,[[.055,0],[.055,.042,r,.5],[.012,.056,u],[0,.07,h],[0,.088,h],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,r,.5],[.1,.25,r,.5],[.108,.268,u],[.36,.268,o],[.372,.25,r,.5],[.392,.25,h],[.402,.232,r,.5],[.72,.2,a,.7]],{scale:se}),N.box(u,7.735,7.8,.92,2.2,W-.058,W+.058,"r"),N.box(f,7.726,7.74,1,2.12,W-.017,W+.017,"r"),N.box(c,7.7,8.05,0,.13,W-.4,W+.4,"br"),N.box(h,7.712,8.05,.13,.152,W-.385,W+.385,"br"),!!Z)for(let K=1;K<g.length;K++){let oe=g[K-1],he=g[K],fe=Math.hypot(he.x-oe.x,he.y-oe.y),ye=Math.max(1,Math.round(fe/.42));for(let Ae=0;Ae<ye;Ae++){let F=(Ae+.16)/ye,I=(Ae+.84)/ye;if(oe.y+(he.y-oe.y)*F<.3)continue;let[G,J]=se(oe),[le,X]=se(he);for(let me of[-1,1]){let ue=(te,ee)=>{let de=G+(le-G)*te,xe=J+(X-J)*te,Re=oe.nx+(he.nx-oe.nx)*te,Se=oe.ny+(he.ny-oe.ny)*te;return[oe.x+(he.x-oe.x)*te+ee*de*Re,oe.y+(he.y-oe.y)*te+ee*de*Se,W+me*(.268*xe+.006)]},ne=.1/fe;N.face(v,ue(F,.17),ue(I,.17),ue(I+ne,.235),ue(F+ne,.235),[0,0,me])}}}}let B=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function H(N,W,Z,se){let K=(Z-W)/se,oe=.28,he=.27,fe=m(2.6,3021586);for(let ye=0;ye<3;ye++){let Ae=7.98-ye*he,F=Ae-he,I=3.2+ye*oe,G=I+oe,J=X=>Ae-he*(1-Math.sqrt(Math.max(0,1-X*X))),le=ye%2?se+1:se;for(let X=0;X<le;X++){let me=W+(X-ye%2/2)*K;for(let ue of[0,1]){let ne=te=>Math.min(Z,Math.max(W,me+(ue?1-te:te)*K));if(!(Math.abs(ne(0)-ne(.5))<1e-6)){for(let te=1;te<B.length;te++){let[ee,de]=B[te-1],[xe,Re]=B[te],Se=I+de*oe*.93,Fe=I+Re*oe*.93;N.face(fe,[F,Se,ne(ee)],[F,Fe,ne(xe)],[J(Re),Fe,ne(.5)],[J(de),Se,ne(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-de)**2]),N.face(o,[F,Se,ne(ee)],[F,Fe,ne(xe)],[F,G,ne(xe)],[F,G,ne(ee)],[-1,0,0],[.7,.7,1,1]);let Y=Me=>Me-.055*(1-Me);ee&&N.face(u,[F-.004,Se,ne(ee)],[F-.004,Fe,ne(xe)],[F-.004,Fe+.016,ne(Y(xe))],[F-.004,Se+.008,ne(Y(ee))],[-1,0,0])}N.face(fe,[F,I,ne(0)],[Ae,I,ne(.5)],[Ae,I,ne(0)],[Ae,I,ne(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!ue&&ne(0)>W&&N.box(h,F-.012,F+.016,I-.02,I+.03,ne(0)-.012,ne(0)+.012,"r")}}}}}function L(N,W,Z,se,K){H(N,W,Z,se),N.box(o,7.1,8.42,4.04,4.16,W,Z,"r"),N.box(h,7.088,7.1,4.16-.034,4.16-.012,W,Z,"r"),N.box(u,7.088,7.1,4.052,4.064,W,Z,"r");let he=Math.max(2,Math.round((Z-W)/.82));for(let I=0;I<=he;I++){let G=W+.05+(Z-W-.1)*I/he;N.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),N.box(u,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),I&&I%2&&N.box(f,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[I,G,J]of[[.92,.024,h],[.62,.011,u],[.32,.011,u]])N.rod(J,[7.16,4.16+I,W+.03],[7.16,4.16+I,Z-.03],G,6);N.face(a,[8.34,4.16,W],[8.34,4.16,Z],[8.34,6.4,Z],[8.34,6.4,W],[-1,0,0]);let fe=Math.max(2,Math.round((Z-W)/.8));for(let I=1;I<fe;I++){let G=W+(Z-W)*I/fe;Math.abs(G-K)>.55&&N.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let ye=of(.36,1.72),Ae=m(1),F=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let G=1;G<ye.length;G++){let J=ye[G-1],le=ye[G],X=(me,ue,ne)=>[ue,4.16+me.y+ne*(me.x?me.ny:1),K+I*(me.x+(me.x?ne*me.nx:0))];for(let[me,ue]of G===ye.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ne={...J,y:le.y+(J.y-le.y)*ue},te={...le,y:le.y+(J.y-le.y)*me};N.face(Ae,X(ne,8.33,0),X(te,8.33,0),[8.33,4.16+te.y,K],[8.33,4.16+ne.y,K],[-1,0,0],.5,[F(ne.y),F(te.y),F(te.y)*1.25,F(ne.y)*1.25])}N.face(u,X(J,8.3,0),X(le,8.3,0),X(le,8.3,.06),X(J,8.3,.06),[-1,0,0])}for(let I of[K-.18,K,K+.18])N.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");N.box(a,8.29,8.33,4.16+.82,4.16+.85,K-.36,K+.36,"r"),N.face(r,[5.95,5.36,W],[5.95,5.36,Z],[8.42,6.34,Z],[8.42,6.34,W],[0,-1,0],.35)}function z(){S.box(r,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),S.face(r,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),S.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),S.face(r,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),_.face(r,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),_.face(r,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),_.face(r,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let Z of[1.46,1.98])_.box(a,7.95,8.42,0,6.4,Z-.012,Z+.012,"rtb");let N=[],W=[];for(let Z of M){let[se,K]=C(Z,E.width,0);N.push([se,K,-6.52,0,0,1]),W.push([se+(8.42-se)*Z.nx,K+(6.42-K)*Z.ny,-6.52,0,0,1])}S.strip(r,N.slice(0,26),W.slice(0,26),.5)}function U(N,W,Z,se,K){for(let[fe,ye]of se)for(let Ae=0;Ae<K;Ae++){let F=W+(Z-W)*Ae/K,I=W+(Z-W)*(Ae+1)/K,G=(X,me,ue=0)=>[X,b(X)+ue,me],J=(X,me)=>[G(fe+X,F+X,me),G(ye-X,F+X,me),G(ye-X,I-X,me),G(fe+X,I-X,me)],le=[[J(0,0),J(.1,0),o,1],[J(.1,0),J(.114,.004),h,.8],[J(.114,.004),J(.15,.06),a,.8],[J(.15,.06),J(.24,.06),o,.7],[J(.24,.06),J(.27,.11),a,.5]];for(let[X,me,ue,ne]of le)for(let te=0;te<4;te++)N.face(ue,X[te],X[(te+1)%4],me[(te+1)%4],me[te],[0,-1,0],ne);N.face(a,...J(.27,.11),[0,-1,0],.8)}let oe=b(5.85);N.box(o,5.74,5.98,oe-.2,oe+.12,W,Z,"tfk"),N.box(h,5.728,5.74,oe-.17,oe-.15,W,Z,"rfk"),N.box(u,5.76,5.96,oe-.214,oe-.2,W,Z,"tfk");let he=Math.round((Z-W)/.95);for(let fe=0;fe<he;fe++){let ye=W+(Z-W)*(fe+.5)/he;N.box(f,5.835,5.885,oe-.222,oe-.213,ye-.11,ye+.11,"t")}}function k(N,W,Z,se,K,oe,he=a){let fe=new gt([[Z,0],[se,0],[se,K],[Z,K]].map(I=>new _e(...I)));for(let I of oe)fe.holes.push(new yn(I.map(G=>new _e(...G))));let ye=new Ei(fe),Ae=ye.attributes.position,F=ye.index;for(let I=0;I<F.count;I+=3){let[G,J,le]=[0,1,2].map(X=>{let me=F.getX(I+X);return[W,Ae.getY(me),Ae.getX(me)]});N.face(he,G,J,le,le,[-1,0,0])}ye.dispose()}function j(N,W,Z,se,K=.12){let oe=of(Z,se-K),he=oe.map(I=>[W+I.x,K+I.y]).concat(oe.slice(1).reverse().map(I=>[W-I.x,K+I.y]));for(let I of[-1,1])for(let G=1;G<oe.length;G++){let J=oe[G-1],le=oe[G],X=(me,ue,ne=0)=>[ue,K+me.y+ne*(me.x?me.ny:1),W+I*(me.x+(me.x?ne*me.nx:0))];N.face(o,X(J,7.98),X(le,7.98),X(le,8.32),X(J,8.32),[-1,-$(J),-I*$(J)],[1,1,.4,.4]),N.face(h,X(J,7.972),X(le,7.972),X(le,7.972,.022),X(J,7.972,.022),[-1,0,0]),N.face(u,X(J,7.975,.05),X(le,7.975,.05),X(le,7.975,.062),X(J,7.975,.062),[-1,0,0])}let fe=[0,.12,.3,.6,1.05,1.7,se-K],ye=m(4.6,2758411),Ae=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<fe.length;I++)for(let G of[-1,1]){let J=fe[I-1],le=fe[I];N.face(ye,[8.32,K+J,W],[8.32,K+J,W+G*Z],[8.32,K+le,W+G*Z],[8.32,K+le,W],[-1,0,0],[.7,.3,.3,.7],[Ae(J),.35*Ae(J),.35*Ae(le),Ae(le)])}N.box(h,8.306,8.32,K+.3,1.84,W-.008,W+.008,"r");let F=(I,G,J)=>[8.318-J,2.02+G,W+I];N.strap(h,fi(8,.13,0,0,Math.PI/8),!0,F,.018,.02);for(let I of[0,Math.PI/4])N.strap(u,fi(4,.118,0,0,I),!0,F,.014,.014+.004*I);return N.box(u,7.965,8.3,K,K+.045,W-Z,W+Z,"rb"),N.box(f,7.95,7.972,K+.155,K+.195,W-Z*.74,W+Z*.74,"r"),N.box(a,7.955,8.02,K+.045,K+.14,W-Z,W+Z,"rb"),he}let $=N=>N.ny>.02?N.ny:.02;function ie(){let se=Array.from({length:48},(F,I)=>{let G=I*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});k(S,7.98,-7.44,-3.98,3.2,[se]),S.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:r,shade:.5},{x:7.965,r:1.635,m:r,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:r,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:r,shade:.4},{x:7.965,r:1.32,m:r,shade:.3}],1.52,-5.73,56);for(let F=0;F<16;F++){let I=(F+.5)*Math.PI/8,G=1.52+1.515*Math.sin(I),J=-5.73+1.515*Math.cos(I);G<.03||S.rod(h,[7.862,G,J],[7.846,G,J],.021,6,!0)}let K=12,oe=7,he=4,fe=m(1.1,8014370);for(let F=0;F<K;F++){let I=(X,me)=>{let ue=(F+X*1.02)*2*Math.PI/K+.95*me,ne=1.41-.27*me**.8-.075*X;return[7.95+1.15*me,1.52+ne*Math.sin(ue),-5.73+ne*Math.cos(ue),ue]},G=(X,me)=>{let ue=I(X,me),ne=I(X+.02,me),te=I(X,me+.02),ee=[ne[0]-ue[0],ne[1]-ue[1],ne[2]-ue[2]],de=[te[0]-ue[0],te[1]-ue[1],te[2]-ue[2]],xe=[ee[1]*de[2]-ee[2]*de[1],ee[2]*de[0]-ee[0]*de[2],ee[0]*de[1]-ee[1]*de[0]],Se=(xe[1]*Math.sin(ue[3])+xe[2]*Math.cos(ue[3])>0?-1:1)/Math.hypot(...xe);return[ue[0],ue[1],ue[2],xe[0]*Se,xe[1]*Se,xe[2]*Se]};for(let X=0;X<he;X++){let me=X/he,ue=(X+1)/he,ne=[],te=[];for(let ee=0;ee<=oe;ee++)ne.push(G(me,ee/oe)),te.push(G(ue,ee/oe));S.strip(X===he-1?h:u,ne,te,.45+.5*me,.45+.5*ue)}let J=[],le=[];for(let X=0;X<=oe;X++){let me=X/oe,ue=I(1,me),ne=ue[3],te=[0,Math.cos(ne),-Math.sin(ne)];J.push([ue[0],ue[1],ue[2],...te]);let ee=1.41-.27*me**.8+.004;le.push([ue[0],1.52+ee*Math.sin(ne),-5.73+ee*Math.cos(ne),...te])}S.strip(fe,J,le,.9)}let ye=F=>-.82*Qe.smoothstep(F,8.6,14.6),Ae=[{x:9.1,r:1.14,z:ye(9.1)}];for(let F=0;F<7;F++){let I=9.28+F*.86,G=.92**F,J=.8**F,le=(X,me,ue,ne=1)=>Ae.push({x:I+X,r:me,m:ue,z:ye(I+X),shade:ne});le(0,1.15,a,.5*G),le(.02,1.04,u,G),le(.03,1.02,h,G),le(.16,1.02,u,.7*G),le(.18,1.06,r,.4),le(.185,1.1,m(3.2*J),1),le(.2,1.15,r,.5),Ae.push({x:I+.56,r:1.15,m:m(4.4*J,3350543),z:ye(I+.56),shade:.4*G,lit:[1,.1]})}Ae.push({x:15.3,r:1.1,m:r,z:ye(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ye(15.3),shade:.5},{x:15.3,r:.57,m:d,z:ye(15.3)},{x:15.3,r:.01,m:r,z:ye(15.3),shade:.5}),S.turned(Ae,1.52,-5.73,40);for(let F=0;F<8;F++){let I=9+F*.78,G=I+.78,J=-5.73+ye(I),le=-5.73+ye(G),X=.78;S.face(a,[I,X,J-.86],[G,X,le-.86],[G,X,le+.86],[I,X,J+.86],[0,1,0],.9-.08*F);for(let me of[-1,1])S.face(m(1.5*.82**F),[I,X+.004,J+me*.62],[G,X+.004,le+me*.62],[G,X+.004,le+me*.65],[I,X+.004,J+me*.65],[0,1,0])}S.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function ce(){let N=[-2.96,.96].map(W=>j(_,W,.33,2.72));k(_,7.98,-3.46,1.46,3.2,N);for(let W of[-3.42,-2.5,.5,1.42])_.box(o,7.94,7.98,0,3.2,W-.03,W+.03,"rb")}function q(){_.face(r,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),_.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),_.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),_.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([Z,se,K])=>{_.rod(K,[8.2,.3,Z],[8.2,3.2,Z],se,10);for(let oe of[.5,1.5,2.5])_.rod(h,[8.2,oe,Z],[8.2,oe+.035,Z],se+.014,10,!0)});for(let Z=0;Z<13;Z++){let se=.62+Z*.17;_.face(a,[8.1,se,2.72],[8.1,se,3.2],[8.3,se+.13,3.2],[8.3,se+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let Z of[2.7,3.22])_.box(c,8.06,8.32,.5,2.86,Z-.02,Z+.02,"rb");_.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),_.box(f,7.905,7.916,.13,.17,2.58,3.06,"r")}function Q(){_.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),_.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let N=[];for(let fe=0;fe<=10;fe++){let ye=Math.PI/2*(1-fe/10);N.push({x:3.94+.584*Math.cos(ye),y:4.94+.584*Math.sin(ye),nx:Math.cos(ye),ny:Math.sin(ye)})}for(let fe=1;fe<=N.length-1;fe++){let ye=N[fe-1],Ae=N[fe];for(let F of[-1,1])_.face(a,[ye.x,ye.y,4+F*.165],[Ae.x,Ae.y,4+F*.165],[4.6,5.6,4+F*.165],[4.6,5.6,4+F*.165],[0,0,F])}let W=[{x:0,y:5.524,nx:0,ny:1},...N,{x:4.524,y:0,nx:1,ny:0}];_.sweep(W,4,[[.03,0],[.03,.05,r],[.01,.066,u],[.01,.08,d],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,r],[.09,.23,r],[.1,.246,u],[.27,.246,o],[.29,.22,h],[.3,.16,r]]);let Z=3.72,se=of(1.02,4.25),K=6.42;_.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let fe of[-1,1])for(let ye=1;ye<se.length;ye++){let Ae=se[ye-1],F=se[ye],I=(G,J,le)=>[K+fe*(G.x+(G.x?J*G.nx:0)),.16+G.y+J*(G.x?G.ny:1),le];_.face(a,I(Ae,0,3.83),I(F,0,3.83),I(F,.09,Z),I(Ae,.09,Z),[0,0,-1],[.5,.5,1,1]),_.face(h,I(Ae,.09,Z),I(F,.09,Z),I(F,.112,Z),I(Ae,.112,Z),[0,0,-1]),_.face(o,I(Ae,.112,Z),I(F,.112,Z),I(F,.22,Z+.03),I(Ae,.22,Z+.03),[0,0,-1]),_.face(a,I(Ae,0,3.832),I(F,0,3.832),[K,.16+F.y,3.832],[K,.16+Ae.y,3.832],[0,0,-1],[.5,.5,1,1])}let oe=(fe,ye,Ae)=>[K+fe,2.55+ye,3.83-Ae],he=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];_.strap(h,he,!0,oe,.02,.02),_.strap(u,he.map(([fe,ye])=>[fe*.9,ye*.96]),!0,oe,.012,.012),_.weave(h,Pa(Ia([{points:fi(8,.5),reach:3}],1.12)),oe,.03,.026,.01),_.strap(u,fi(8,.56),!0,oe,.02,.02),_.box(u,K-.045,K+.045,.95,1.85,3.8,3.832,"f"),_.box(f,K-.014,K+.014,1.02,1.78,3.788,3.8,"f"),_.box(o,4.85,8,0,.16,3.66,3.835,"fb"),_.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let fe=0;fe<=4;fe++){let ye=fe*.87-.305,Ae=fe*.87+.305;_.box(r,Math.max(0,ye-.05),Ae+.05,5.93,6.05,3.78,3.835,"f"),_.box(fe?x:f,Math.max(0,ye),Ae,5.974,6.008,3.765,3.78,"f")}}function pe(){let K=[0,-1,0],oe=(X,me,ue)=>[X,6.24-ue,-1+me],he=(X,me)=>[X*Math.cos(me*2*Math.PI/64),X*Math.sin(me*2*Math.PI/64)],fe=new gt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(X=>new _e(...X)));fe.holes.push(new yn(Array.from({length:64},(X,me)=>new _e(...he(2.24,me)))));let ye=new Ei(fe),Ae=ye.attributes.position;for(let X=0;X<ye.index.count;X+=3){let[me,ue,ne]=[0,1,2].map(te=>{let ee=ye.index.getX(X+te);return[Ae.getX(ee),6.05,-1+Ae.getY(ee)]});w.face(a,me,ue,ne,ne,K)}ye.dispose();let F=X=>{for(let me=1;me<X.length;me++){let[ue,ne]=X[me-1],[te,ee,de,xe]=X[me],Re=te-ue,Se=ee-ne,Fe=Math.hypot(Re,Se),Y=[],Me=[];for(let Ce=0;Ce<=64;Ce++){let[Ne,we]=he(1,Ce),be=[Ne*Se/-Fe,Re/Fe,we*Se/-Fe];Y.push([ue*Ne,ne,-1+ue*we,...be]),Me.push([te*Ne,ee,-1+te*we,...be])}w.strip(de,Y,Me,xe??1)}};F([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,r,.5],[2.17,6.03,d],[2.15,6,h],[2.12,6,h],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=fi(16,2.09/Math.cos(Math.PI/16));w.weave(h,Pa(Ia([{points:I,reach:5}],1.1)),oe,.062,.06,.024);let G=fi(16,1,0,0,Math.PI/16);w.weave(u,Pa(Ia([{points:G,reach:4}],1)),oe,.036,.04,.014);let J=m(.24);for(let X=0;X<16;X++){let me=X*Math.PI/8,ue=1.8*Math.cos(me),ne=1.8*Math.sin(me),te=fi(8,.074,ue,ne,me);w.strap(u,te,!0,oe,.02,.034),w.face(J,...[1,3,5,7].map(ee=>oe(...te[ee],.012)),K)}F([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,r,.5],[.33,6.24-.02,r,.5],[.31,6.24-.16,u],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let le=[];for(let X of[.24,.13,.001])le.push(Array.from({length:25},(me,ue)=>{let ne=ue*Math.PI/12;return[X*Math.cos(ne),6.24-.18+.05*(X/.24)**2,-1+X*Math.sin(ne),0,-1,0]}));w.strip(m(3),le[0],le[1],1,1,.2,.6),w.strip(m(3),le[1],le[2],1,1,.6,1)}z(),T(),R(),P(),ie(),L(S,-7.3,-3.99,10,-5.45),U(S,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(S,-3.72,!0),ce(),L(_,-3.45,1.45,15,-1),U(_,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),D(_,1.72,!1),L(_,1.99,3.7,5,2.86),U(_,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),q(),Q(),pe();for(let[N,W,Z]of[["window",A],["bow",S,!0],["stern",_,!0],["rosette",w]]){let se=W.finish();for(let K of Z?[1,-1]:[1]){let oe=new ke(se,i);oe.name="Gallery \u2022 "+N,oe.scale.x=K,oe.receiveShadow=!0,e.add(oe)}}n.add(e);let Ee=new Ue(.05,.1,.24),Te=new Ue(.2,.25,.42),Le=new Ue(1.15,.62,.26),Xe=new Ue(.34,.17,.06);return e.update=(N,{dawn:W,alert:Z,homing:se=0})=>{let K=Math.max(0,2*W-1);t.service.value=1-.86*Z-.15*K,t.siren.value=Z,t.homing.value=se,t.daylight.value=.3+.8*K,W<.5?t.skylight.value.lerpColors(Ee,Te,2*W):t.skylight.value.lerpColors(Te,Le,K),t.bounce.value.copy(Xe).multiplyScalar(K)},e.update(0,{dawn:.5,alert:0}),e}var Je=Math.PI,zt=V,{lerp:Ye,clamp:kn,smoothstep:en}=Qe,oh=40,cf=null;function C_(){if(cf)return cf;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=Float32Array.from({length:e*e*2},()=>.12+.76*s());for(let a=0;a<n;a++){let c=58*s(),l=a*2*Je/n;for(let h=0;h<n;h++){let u=81,d=81,f=h*e/n,x=a*e/n;for(let M=Math.floor(f)-1;M<=Math.floor(f)+1;M++)for(let y=Math.floor(x)-1;y<=Math.floor(x)+1;y++){let g=2*((M+e)%e+e*((y+e)%e)),b=f-M-r[g],E=x-y-r[g+1],C=b*b+E*E;C<u?(d=u,u=C):C<d&&(d=C)}let v=h*2*Je/n,m=.5+.5*Math.sin(v+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*v)),p=2*(a*n+h);t[p]=255-c-26*s(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(d)-Math.sqrt(u))*15)*(.12+.88*m*m)}}let o=new Jt(t,n,n,Ss);return o.wrapS=o.wrapT=Ut,o.generateMipmaps=!0,o.minFilter=Pt,o.magFilter=Mt,o.anisotropy=4,o.needsUpdate=!0,cf=o,o}function c0(n){let e=Array.from({length:oh},()=>new lt),t=Array.from({length:oh},()=>new lt),i={};return Object.entries(n).forEach(([s,[r,o,a,c=0,l=0,h=0]],u)=>{let{r:d,g:f,b:x}=new Ue(r);e[u].set(d,f,x,h),t[u].set(o,a,c,l),i[s]=u}),{slot:i,paint:e,trait:t}}var I_=st.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),P_=`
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
`,L_=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function D_(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${P_}
    uniform vec4 paint[${oh}], trait[${oh}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",L_).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${I_}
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
  `)}function l0(n,e,{bay:t=!1,overlay:i=null,turns:s=0}={}){let r=new et(i?{transparent:!0,depthWrite:!1}:{});return t&&(r.defines.BAY=""),i&&(r.defines.OVERLAY=""),s&&(r.defines.TURNS=s),r.grain=i||C_(),r.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:r.grain}}),D_(o)},r}var U_=(()=>{let n=[],e=[];for(let r=0;r<8;r++)n.push([r&1?1:-1,r&2?1:-1,r&4?1:-1]);let t=(r,o)=>n[r].map((a,c)=>a*(c===o?1:.8));function i(...r){let[o,a,c]=r.map(([h,u])=>new zt(...t(h,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&r.reverse(),e.push(...r.map(([h,u])=>3*h+u))}function s(r,o,a,c){i(r,o,a),i(o,c,a)}for(let r=0;r<3;r++){let o=1<<(r+1)%3,a=1<<(r+2)%3,c=1<<r;for(let u of[0,c])s([u,r],[u+o,r],[u+a,r],[u+o+a,r]);let l=(r+1)%3,h=(r+2)%3;for(let u of[0,o,a,o+a])s([u,l],[u,h],[u+c,l],[u+c,h])}for(let r=0;r<8;r++)i([r,0],[r,1],[r,2]);return e})(),ot=(n,e,t)=>Array.from({length:t+1},(i,s)=>n+(e-n)*s/t);function fo(n,e){let t=n.length,i=new Float64Array(t),s=new Float64Array(t);for(let r=1;r<t-1;r++){let o=n[r]-n[r-1],a=n[r+1]-n[r],c=6*((e[r+1]-e[r])/a-(e[r]-e[r-1])/o),l=2*(o+a)-o*s[r-1];s[r]=a/l,i[r]=(c-o*i[r-1])/l}for(let r=t-2;r>0;r--)i[r]-=s[r]*i[r+1];return r=>{let o=0;for(;o<t-2&&r>n[o+1];)o++;let a=n[o+1]-n[o],c=kn((r-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function h0(n){let e=[],t={frame:new Ge,bake:null,axle:0},i=new zt,s=new zt;function r(M,y,{at:g=null,spin:b=null,matrix:E=null,shade:C=1,lamp:A=1,fine:S=0}={}){let _=n.slot[M];if(_===void 0)throw new RangeError("Unknown finish "+M);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let w=new Ge;if(b&&w.makeRotationFromEuler(new vn(...b)),E&&w.multiply(E),g&&w.setPosition(...g),w.premultiply(t.frame),y.applyMatrix4(w),w.determinant()<0){let{array:D}=y.index;for(let B=0;B<D.length;B+=3)[D[B],D[B+1]]=[D[B+1],D[B]]}let{position:T,normal:R}=y.attributes,P=new Uint8Array(T.count*4);for(let D=0;D<T.count;D++){let B=typeof C=="number"?C:C[D],H=typeof A=="number"?A:A[D];if(t.bake){let[L,z]=t.bake(i.fromBufferAttribute(T,D),s.fromBufferAttribute(R,D));B*=L,H*=z}P.set([_,255*kn(B,0,1),255*kn(H,0,1),S||t.axle],4*D)}y.setAttribute("tone",new nt(P,4,!0));for(let D of Object.keys(y.attributes))["position","normal","uv","tone"].includes(D)||y.deleteAttribute(D);e.push(y)}function o(M,y,g,b){let E=new it;return E.setAttribute("position",new Be(M,3)),E.setAttribute("normal",new Be(y,3)),E.setAttribute("uv",new Be(g,2)),E.setIndex(b),E}function a(M,y,g,b,E,C,A,S=.006,_){if(S<.004){let B=new ct(E,C,A),{uv:H,normal:L}=B.attributes;for(let z=0;z<H.count;z++)H.setXY(z,H.getX(z)*(L.getX(z)?A:E)+y,H.getY(z)*(L.getY(z)?A:C)+g+b);r(M,B,{at:[y,g,b],..._});return}let w=[E/2,C/2,A/2],T=Math.min(S,E*.45,C*.45,A*.45),R=[],P=[],D=[];for(let B=0;B<8;B++)for(let H=0;H<3;H++){let L=w.map((z,U)=>(B>>U&1?1:-1)*(U===H?z:z-T));R.push(...L),P.push(...[0,1,2].map(z=>z===H?Math.sign(L[z]):0)),D.push(...H===0?[L[2]+b,L[1]+g]:H===1?[L[0]+y,L[2]+b]:[L[0]+y,L[1]+g])}r(M,o(R,P,D,[...U_]),{at:[y,g,b],..._})}function c(M,y,g,{at:b=[0,0,0],axis:E=null,arc:C=2*Je,...A}={}){let S=[],_=[],w=[],T=[],R=y.slice(1).map(([B,H],L)=>{let z=B-y[L][0],U=H-y[L][1],k=Math.hypot(z,U)||1;return[U/k,-z/k]}),P=0;R.forEach((B,H)=>{let L=[y[H],y[H+1]],z=[R[H-1],R[H+1]].map(j=>{if(!j||j[0]*B[0]+j[1]*B[1]<.74)return B;let $=Math.hypot(j[0]+B[0],j[1]+B[1]);return[(j[0]+B[0])/$,(j[1]+B[1])/$]}),U=S.length/3,k=Math.hypot(L[1][0]-L[0][0],L[1][1]-L[0][1]);for(let j=0;j<2;j++)for(let $=0;$<=g;$++){let ie=C*$/g,ce=Math.sin(ie),q=Math.cos(ie);if(S.push(L[j][0]*ce,L[j][1],L[j][0]*q),_.push(z[j][0]*ce,z[j][1],z[j][0]*q),w.push(ie*Math.max(L[0][0],L[1][0]),P+j*k),$&&j){let Q=U+g+1+$,pe=U+$;L[0][0]&&T.push(pe-1,pe,Q),L[1][0]&&T.push(pe-1,Q,Q-1)}}P+=k});let D=new Ge;E&&D.makeRotationFromQuaternion(new an().setFromUnitVectors(new zt(0,1,0),new zt(...E).normalize())),r(M,o(S,_,w,T),{matrix:D,at:b,...A})}function l(M,y,g,b,{sides:E=g<.03?8:g<.08?12:20,top:C=g,edge:A=Math.min(.006,b*.3,g*.3),axis:S,..._}={}){let w=b/2;c(M,g<.03?[[0,-w],[g,-w],[C,w],[0,w]]:[[0,-w],[g,-w],[C,w-A],[C-A,w],[0,w]],E,{at:y,axis:S,..._})}function h(M,y,g,b,E=[0,1,0],C){c(M,[[g,0],[g*.84,b],[0,b]],6,{at:y,axis:E,...C})}function u(M,y,g,b,E=b<.02?6:b<.05?8:14,C){let A=new zt(...y),S=new zt(...g).sub(A),_=S.length();c(M,[[b,0],[b,_]],E,{at:y,axis:S.toArray(),...C})}function d(M,y,g,{steps:b=6*y.length,sides:E=g<.02?6:8,swell:C=null,closed:A=!1,...S}={}){let _=new Hn(y.map(H=>new zt(...H)),A,"centripetal"),w=_.computeFrenetFrames(b,A),T=_.getLength(),R=[],P=[],D=[],B=[];for(let H=0;H<=b;H++){let L=_.getPointAt(H/b),z=g*(C?C(H/b,H):1);for(let U=0;U<=E;U++){let k=2*Je*U/E,j=w.normals[H].clone().multiplyScalar(Math.cos(k)).addScaledVector(w.binormals[H],Math.sin(k));if(R.push(...L.clone().addScaledVector(j,z).toArray()),P.push(...j.toArray()),D.push(T*H/b,k*g),H&&U){let $=H*(E+1)+U,ie=$-E-1;B.push(ie-1,ie,$-1,ie,$,$-1)}}}r(M,o(R,P,D,B),S)}function f(M,y,g,b,{plane:E="xy",at:C=[0,0,0],...A}={}){let S=new _n(new gt(y.map(([w,T])=>new _e(w,T))),{depth:g-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});S.translate(0,0,b-g/2);let _=new Ge;E==="zy"&&_.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&_.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),r(M,S,{matrix:_,at:C,...A})}function x(M,y,g,b,{flip:E=!1,lift:C=0,normal:A=null,shade:S=1,uv:_=null,...w}={}){typeof g=="number"&&(g=ot(0,1,g)),typeof b=="number"&&(b=ot(0,1,b));let T=[],R=[],P=[],D=[],B=[],H=1e-4,L=new zt,z=new zt,U=new zt,k=g.length,j=g[0],$=g[k-1],ie=b[0],ce=b[b.length-1];b.forEach((q,Q)=>g.forEach((pe,Ee)=>{let Te=y(pe,q);if(A)U.set(...A(pe,q));else{let Le=Math.max(j,pe-H),Xe=Math.min($,pe+H),N=Math.max(ie,q-H),W=Math.min(ce,q+H);L.set(...y(Xe,q)).sub(z.set(...y(Le,q))),z.set(...y(pe,W)).sub(U.set(...y(pe,N))),U.crossVectors(z,L).normalize(),E&&U.negate()}if(T.push(Te[0]+C*U.x,Te[1]+C*U.y,Te[2]+C*U.z),R.push(U.x,U.y,U.z),P.push(..._?_(pe,q,Te):[Te[0]+Te[1],Te[2]+.37*Te[1]]),B.push(typeof S=="number"?S:S(pe,q,Te,U)),Ee&&Q){let Le=Q*k+Ee,Xe=Le-k;E?D.push(Xe-1,Xe,Le-1,Xe,Le,Le-1):D.push(Xe-1,Le-1,Xe,Xe,Le-1,Le)}})),r(M,o(T,R,P,D),{shade:B,...w})}function v(M,y,{shade:g=null,...b}={}){let E=M.map(([A,S],_)=>{let w=D=>{let[B,H]=[M[D],M[D+1]],L=Math.hypot(H[0]-B[0],H[1]-B[1]);return[(H[1]-B[1])/L,(B[0]-H[0])/L]},T=w(Math.max(0,_-1)),R=w(Math.min(M.length-2,_)),P=1+T[0]*R[0]+T[1]*R[1];return[A,S,(T[0]+R[0])/P,(T[1]+R[1])/P]}),C=new Map;for(let A=0;A<y.length-1;A++){let[S,_,w]=y[A],[T,R]=y[A+1];if(!w)continue;C.has(w)||C.set(w,[[],[],[],[],[]]);let[P,D,B,H,L]=C.get(w);for(let z=1;z<E.length;z++){let U=P.length/3,k=0;for(let[ie,ce]of[E[z-1],E[z]].entries()){for(let[q,Q]of[[S,_],[T,R]])P.push(ce[0]+q*ce[2],ce[1]+q*ce[3],Q),B.push(k,q+Q),L.push(g?g(ce[0],ce[1],q,Q):1);ie||(k=Math.hypot(E[z][0]-ce[0],E[z][1]-ce[1]))}let j=new zt(...P.slice(3*U,3*U+3)),$=new zt(...P.slice(3*U+3,3*U+6)).sub(j).cross(new zt(...P.slice(3*U+6,3*U+9)).sub(j)).normalize();for(let ie=0;ie<4;ie++)D.push($.x,$.y,$.z);H.push(U,U+1,U+2,U+1,U+3,U+2)}}for(let[A,[S,_,w,T,R]]of C)r(A,o(S,_,w,T),{shade:R,...b})}function m(M){let y=t.frame.clone();M(1),t.frame.multiply(new Ge().makeScale(-1,1,1)),M(-1),t.frame.copy(y)}function p(M,y){let g=new ke(Tt(e),M);g.name=y;for(let b of e)b.dispose();return e=[],g}return Object.assign(t,{add:r,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:u,hose:d,plate:f,patch:x,beam:v,both:m,take:p,last:()=>e[e.length-1]})}var uf=(n,e)=>fo(n.map(t=>t[0]),n.map(t=>t[e])),u0=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],ff=u0[0].slice(1).map((n,e)=>uf(u0,e+1)),[mr,p0]=ff;function Dn(n,e){let[t,i,s,r,o,a,c]=ff.map(h=>h(e));if(n<=Je/2){let h=t*Math.sin(n),u=h/o;return[h,i+s*Math.cos(n)+(u<1?r*(1-u*u)**3:0),e]}let l=2*n/Je-1;return[t*Ye(Math.sin(n),1-l,c),i-a*Ye(-Math.cos(n),l,c),e]}function m0(n,e=1){let i=new zt,s=new zt,r=new zt;return(o,a)=>(i.set(...n(o+.001,a)).sub(r.set(...n(o-.001,a))),s.set(...n(o,a+.001)).sub(r.set(...n(o,a-.001))),s.cross(i).normalize().multiplyScalar(e).toArray())}var Ri=m0(Dn),g0=(n,e)=>Dn(rh(n,e),e)[0];function rh(n,e){let t=.3,i=2.7;for(let s=0;s<26;s++){let r=(t+i)/2;Dn(r,e)[1]>n?t=r:i=r}return t}var ah=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],x0=ah.map(([n,e,t,i,s],r)=>[1.24+(n-1.3)*.9,e-.43-.018*r,t+(i-t)*.22,i-.1*(i-t),s*.84]);function f0(n){let e=n[0].map((i,s)=>fo(ot(0,1,n.length-1),n.map(r=>r[s]))),t=(i,s)=>{let[r,o,a,c,l]=e.map(f=>f(s)),h=(1-Math.cos(i))/2,d=10*(.2969*Math.abs(Math.sin(i/2))-.126*h-.3516*h*h+.2843*h**3-.1036*h**4);return[r,o+(c-a)*.1*h*(1-h)+Math.sign(Math.sin(i))*l*d,a+(c-a)*h]};return t.rows=n,t}function d0(n,e,t,i,s){let r=n(0,0)[2],o=n(Je,0)[2],a=new Map;function c(h){let u=Math.round(h*1e6);if(a.has(u))return a.get(u);let d=(1-Math.cos(h))/2,f=new zt(...n(h,0)),x=n(-h,0)[1],v=(f.y+x)/2,m=Ye(r-t,o+i,d),p=Ye(p0(m)+e,v,en(m,r-.1,r+1.1)),M=(_,w)=>new zt(...Dn(rh(_,w),w)),y=rh(p+(f.y-v)*1.25+s*Math.sin(h),m),g=new zt(...Dn(y,m)),b=new zt(...Ri(y,m)),E=M(p,Ye(r+.4,o-.4,d)).sub(g),C=f.distanceTo(g)*1.15;E.addScaledVector(b,-E.dot(b)).normalize().multiplyScalar(C);let A=new zt(...n(h,.004)).sub(f).normalize().multiplyScalar(C),S=[g,E,f,A];return a.set(u,S),S}function l(h,u){let[d,f,x,v]=c(h),m=u*u,p=m*u;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(f,p-2*m+u).addScaledVector(x,3*m-2*p).addScaledVector(v,p-m).toArray()}return l.edge=h=>{let u=(h-r+t)/(o+i-r+t),d=Math.acos(1-2*kn(u,0,1));return u<=0||u>=1?Je/2:rh(c(d)[0].y,h)},l}var F_=[ah,x0].map(n=>{let[e,t,i]=[2,3,1].map(s=>fo(n.map(r=>r[0]),n.map(r=>r[s])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function v0(n,e,t,i=.12){let s=Math.abs(n),r=1;t>6.6&&t<13.3&&e<p0(t)-.06&&(r*=en(s,mr(t)-i,mr(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of F_){if(s>h+i||e>c(s)-.07)continue;let u=en(t,o(s)-i,o(s)+i)*(1-en(t,a(s)-i,a(s)+i));r*=1-u*en(s,l-.9,l-.5)*(1-en(s,h-i,h+i))}return r}function ch(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let s=Je/2*(2-n);return[i+t*Math.cos(s),t*Math.sin(s)]}if(n<5)return[i*(4-n),-t];if(n<7){let s=Je/2*(n-6);return[-i-t*Math.cos(s),t*Math.sin(s)]}return[i*(n-8),t]}var Ds=[0,...ot(1,3,6),4,...ot(5,7,6),8];function N_(n,e,t){n.bake=(E,C)=>{let A=v0(E.x,E.y,E.z);return[(.5+.5*en(C.y,-1,.35))*(.62+.38*A),A]};let i=uf([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),s=f0(ah),r=d0(s,0,.4,.24,.15),o=uf([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(E,C)=>C/Math.max(mr(E),.05),c=E=>Math.asin(Math.min(.9,i(E)/mr(E))),l=7.74,h=9.78,u=E=>{let C=kn((E-l)/(h-l),0,1),A=Math.asin(Math.min(.95,.8*ff[4](E)/mr(E))),S=c(E)+a(E,.016);return S+Math.max(0,A-S)*Math.pow(4*C*(1-C),Ye(1.05,.42,Math.min(1,C*1.5)))},d=[...ot(0,1,9).map(E=>6.63+(l-6.63)*E**1.35),...ot(0,1,15).map(E=>Ye(l,h,(1-Math.cos(Je*E))/2)).slice(1),...ot(h,13.28,12).slice(1)],f=d.map(E=>Math.min(o(E),r.edge(E)-a(E,.045))),x=f.map((E,C)=>(f[Math.max(0,C-1)]+2*E+f[Math.min(f.length-1,C+1)])/4),v=E=>{let C=Math.max(1,d.findIndex(A=>A>=E));return Ye(x[C-1],x[C],(E-d[C-1])/(d[C]-d[C-1]))},m=d.filter(E=>E>=l&&E<=h);function p(E,C,A,S,_,w=d,T={}){let R=(P,D)=>Ye(A(D),S(D),P);E.patch(C,(P,D)=>Dn(R(P,D),D),_,w,{normal:(P,D)=>Ri(R(P,D),D),uv:(P,D,[B,H])=>[B+H,D],...T})}n.both(E=>{e.frame.makeScale(E,1,1);let C=R=>c(R)+a(R,.016),A=R=>R>l&&R<h?u(R)+a(R,.022)*Math.min(1,(u(R)-C(R))*12):C(R);p(n,"ivory",()=>0,c,3),p(n,"gold",c,C,1),p(n,"gold",u,A,1,m,{lift:.003}),p(n,"navy",A,v,5),p(n,"gold",v,R=>v(R)+a(R,.015),1),p(n,"ivory",R=>v(R)+a(R,.015),R=>Je/2-a(R,.011),3),p(n,"gold",R=>Je/2-a(R,.011),R=>Je/2+a(R,.011),1);let S=ot(0,1,9),_=R=>Je/2+a(R,.011),w=(R,P)=>Ye(_(P),Je,R);E>0?p(n,"ivory",_,()=>Je,S.length-1):O_(n,e,w,d,S);for(let[R,P,D]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Dn,ot(P,D,14),[R,R+.005],{normal:Ri,lift:.0012,fine:5});for(let[R,P,D,B]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let H of[D,B])n.patch("seam",Dn,[H,H+a(R,.005)],ot(R,P,6),{normal:Ri,lift:.0012,fine:5});for(let H of[R,P])n.patch("seam",Dn,ot(D,B,5),[H,H+.005],{normal:Ri,lift:.0012,fine:5});for(let H of[D+.06,B-.06])for(let L of[R+.04,P-.035])n.bolt("bare",Dn(H,L),.012,.004,Ri(H,L))}p(e,"glass",C,u,7,m,{lamp:.56});let T=(R,P)=>{let D=Dn(R,P),B=Ri(R,P);return D.map((H,L)=>H-.028*B[L])};n.patch("cabin",(R,P)=>T(R*C(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(R,P)=>T(Ye(u(P),1.5,R),P),3,m,{flip:!0,shade:(R,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),B_(n);for(let[E,C]of[ah,x0].entries()){let A=E?f0(C):s,S=m0(A,-1),_=E?d0(A,-.3,.2,.16,.085):r,w=ot(0,1,16).map(D=>1-(1-D)**1.25),T=D=>Ye(2.62,E?2.1:1.86,en(D,.03,.4)),R=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,T,6],["gold",T,D=>T(D)+.035,1],["navy",D=>T(D)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*Je-.15,6]],P=R.map(([,D,B,H])=>ot(D(0),B(0),H));n.both(()=>{for(let[U,k,j,$]of R){let ie=(ce,q)=>Ye(k(q),j(q),ce);n.patch(U,(ce,q)=>A(ie(ce,q),q),$,w,{flip:!0,normal:(ce,q)=>S(ie(ce,q),q),uv:(ce,q,[Q,,pe])=>[Q,pe]})}for(let[U,k]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let j=k.length-1,$=[k[0],k[j]].map(ie=>[ie,Ye(ie<1?0:ie>4?2*Je:Je,ie,.06)]);n.patch(U,(ie,ce)=>{let q=1-en(ce,0,.8),Q=Ye($[0][0],$[0][1],q),pe=Ye($[1][0],$[1][1],q);return _(Ye(Q,pe,(ie-k[0])/(k[j]-k[0])),ce)},k,4,{flip:!0,uv:(ie,ce,[q,Q,pe])=>[q+Q,pe]})}let D=(U,k)=>n.patch("seam",A,U,k,{flip:!0,normal:S,lift:.0013,fine:5});for(let U of[.2,.44,.66])D(ot(.2,2.55-.5*U,6),[U,U+9e-4]),D(ot(3.3,2*Je-.2,7),[U,U+9e-4]);D([2*Je-2.12,2*Je-2.112],ot(.03,.8,9));let[B,H,L,z]=C[C.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[B,H,(L+z)/2],axis:[0,0,1]})})}let M=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(E=>fo(ot(0,1,M.length-1),M.map(C=>C[E]))),g=(E,C)=>{let[A,S,_]=y.map(R=>R(C)),[w,T]=ch(E,S-_,_);return[2.08+w,1.27+T,A]},b=E=>E/(M.length-1);n.both(()=>{n.patch("throat",g,Ds,ot(0,b(2),5),{shade:(E,C)=>Ye(1,.05,kn(C/b(2),0,1)**.6)}),n.patch("gold",g,Ds,ot(b(2),b(4.3),5)),n.patch("ivory",g,Ds,ot(b(4.3),b(8),8),{uv:(E,C,[A,S,_])=>[A+S,_]}),n.patch("gold",g,Ds,ot(b(8),b(10),4)),n.patch("throat",g,Ds,ot(b(10),1,2),{shade:(E,C)=>kn((C-b(10))/b(1),.05,1)});for(let[E,C,A,S]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,E-S*.02,1.2,A*2.5,.02);for(let _=-6;_<=6;_++)n.patch("ion",(w,T)=>[2.08+(_+S*(.4-.8*w))*C/6.4,1.27+A*1.35*(T-.5),E+S*.003],1,1,{lamp:0})}for(let E=-3;E<=3;E++)n.block("steel",2.08+E*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let E=0;E<6;E++)n.block("void",2.819,1.27,10.3+E*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(E,C)=>{let[A,S]=ch(E,.56,.1735);return[2.08+A,1.27+S,C]},Ds,[10.86,10.865],{fine:5})}),lf(n,0,8.12,1.2,.2),lf(n,-1.95,10.55,1.12,.255),lf(n,1.95,10.55,1.12,.255),H_(n),k_(e,t),n.bake=null}function B_(n){let e=(i,s)=>kn(.25+.9*Math.exp(-5*(s-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,s)=>[i*(g0(1.55,s)-.03),1.55,s],ot(-1,1,2),ot(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,s)=>{let r=Dn(i,9.76);return[r[0]*.96,Ye(1.55,r[1]-.03,s),9.74]},ot(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,s,r]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[r-.01,0],[r,.006],[r-.004,.016]],18,{at:[i,s,8.386],axis:[0,0,1]}),n.lathe("dial",[[r-.012,.004],[0,.004]],14,{at:[i,s,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,s)=>{let r=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(r.length-1),a=Math.min(r.length-2,Math.floor(o)),c=o-a;return[s,Ye(r[a][1],r[a+1][1],c),Ye(r[a][0],r[a+1][0],c)]};n.patch("leather",(i,s)=>{let[,r,o]=t(s,i),a=Math.abs(i)**3*6;return[i,r+a*.5,o-a*1.2*s]},ot(-.23,.23,8),14,{shade:(i,s,[,r,o])=>e(r,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(s,r)=>{let[,o,a]=t(Ye(.5,1,r),0);return[i+(s-.5)*.045+i*.12*Math.sin(3*r),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function O_(n,e,t,i,s){let a=w=>Je/2+.011/mr(w),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(w=>l.every(T=>Math.abs(w-T)>.02)),...l].sort((w,T)=>w-T),u=(w,T)=>Ri(t(w,T),T),d=(w,T)=>Dn(t(w,T),T),f=(w,T,[R,P])=>[R+P,T];n.patch("ivory",d,s.slice(0,c[0]+1),h,{normal:u,uv:f}),n.patch("ivory",d,s.slice(c[1]),h,{normal:u,uv:f}),n.patch("ivory",d,s.slice(c[0],c[1]+1),h.filter(w=>w<=l[0]),{normal:u,uv:f}),n.patch("ivory",d,s.slice(c[0],c[1]+1),h.filter(w=>w>=l[1]),{normal:u,uv:f});let x=(s[c[0]]+s[c[1]])/2,v=(s[c[1]]-s[c[0]])/2,m=(w,T)=>{let R=Math.cos(w),P=Math.sin(w),D=(Math.abs(R)**9+Math.abs(P)**9)**(-1/9);return[x+v*T*D*P,8.44+.145*T*D*R]},p=ot(0,2*Je,32),M=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(w,T)=>{let R=Math.min(3,Math.floor(T*4)),P=T*4-R,[D,B]=m(w,Ye(M[R][0],M[R+1][0],P)),H=u(D,B);return d(D,B).map((L,z)=>L+H[z]*Ye(M[R][1],M[R+1][1],P))},p,4,{flip:!1}),e.patch("glass",(w,T)=>d(...m(w,Math.max(.001,T*.86))),p,2,{lamp:.12,normal:(w,T)=>u(...m(w,Math.max(.001,T*.86)))});let[y,g,b,E,C]=[.1,1.235,1.5,8.44-.22,8.44+.24],A=(w,T,R)=>Ye(y,g0(T,R)-.012,w),S=(w,T,R)=>kn(1.2-1.7*Math.hypot(w-.42,T-1.46,R-8.44),.08,1),_=(w,T)=>n.patch("cabin",w,4,4,{shade:(R,P,D)=>S(...D),lamp:0,...T});_((w,T)=>[y,Ye(g,b,w),Ye(E,C,T)],{flip:!0}),_((w,T)=>{let R=Ye(E,C,T);return[A(w,g,R),g,R]}),_((w,T)=>{let R=Ye(g,b,T);return[A(w,R,E),R,E]},{flip:!0}),_((w,T)=>{let R=Ye(g,b,T);return[A(w,R,C),R,C]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),z_(n,.4,g+.004,8.44+.02)}function z_(n,e,t,i){let s=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[r,o,a,c]=[0,1,2,3].map(h=>fo(ot(0,1,7),s.map(u=>u[h])));n.patch("boot",(h,u)=>{let d=Math.max(0,-Math.cos(h))*(1-u);return[e+a(u)*Math.sin(h)*(1-.12*d),t+o(u)-.008*d,i+r(u)+c(u)*Math.cos(h)]},ot(0,2*Je,16),ot(0,1,9),{flip:!0,lamp:0,shade:(h,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,u)=>[e+.039*Math.sin(h),t+.106+.016*(u-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,ot(0,2*Je,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function lf(n,e,t,i,s){let r=!e,o=r?.1:.14,a=r?.1:.145,c=n.frame.clone();n.frame.multiply(new Ge().makeTranslation(e,0,t));let l=[[s*.56,-.5],[s*.84,-.55],[s*.97,-.38],[s,-.09],[s*.97,0],[s,.09],[s*.97,.38],[s*.84,.55],[s*.56,.5]].map(([y,g])=>[y,g*o]);for(let y of[-1,1]){let g=[y*a,s,0];n.lathe("rubber",l,18,{at:g,axis:[1,0,0]}),n.lathe("silver",[[s*.57,.44*o],[s*.5,.4*o],[s*.42,.12*o],[s*.2,.2*o],[s*.17,.5*o],[0,.52*o]],14,{at:g,axis:[y,0,0]}),n.lathe("gold",[[s*.6,.43*o],[s*.57,.5*o]],16,{at:g,axis:[y,0,0]});for(let b=0;b<6;b++){let E=b*Je/3;n.lathe("void",[[s*.06,0],[0,0]],6,{at:[g[0]+y*o*.22,s+s*.33*Math.cos(E),s*.33*Math.sin(E)],axis:[y,0,0]})}if(!r)for(let b of[-1,1])n.plate("gold",[[s*.5,0],[s*1.42,0],[s*1.42,.05],[s*.86,.14]].map(([E,C])=>[b*E,C]),.13,.008,{plane:"zy",at:g})}let h=r?.75:1;n.drum("steel",[0,s,0],.042*h,a*2-o,{axis:[1,0,0]});let u=s+(i-s)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,g])=>[y*h,g]),16,{at:[0,s,0]}),n.rod("silver",[0,s+.05,0],[0,u+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,g])=>[y*h,g]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([y,g])=>[y*h,g]),16,{at:[0,u+.05,0]});let d=(s+u)/2+.02,f=r?-.17:.19,x=Math.sign(f);for(let[y,g]of[[s+.03,d-.012],[u+.03,d+.012]]){let b=Math.hypot(f,g-y),E=[(y-g)/b*.022,f/b*.022];n.plate("steel",[[x*.05+E[0]*x,y+E[1]*x],[f,g+E[1]*.7*x],[f,g-E[1]*.7*x],[x*.05-E[0]*x,y-E[1]*x]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,f],.017,.075,{axis:[1,0,0],sides:10});let v=r?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,v*.62],.02*h),n.rod("steel",[0,u+.13+(i-u)*.36,v*.56],[0,i+.08,v],.03*h),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,s+.03,.03],[.1*h,s+.14,.07],[.105*h,u,.055],[.09*h,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=r?.13:.2,p=r?.36:.42,M=r?.02:.005;n.block("void",0,i-.035+M,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+M,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let g=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",g,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",g.map(([b,E])=>[Ye(.1,b,.86),Ye(i-.075,E,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(r){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function H_(n){let t=(r,o,a=0)=>{let c=Dn(r,o),l=Ri(r,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(r,o,a,c,l,h,u)=>n.patch(r,(d,f)=>{let x=1+.16*Math.sin(3*d+u)+.1*Math.sin(7*d+2*u)+.05*Math.sin(13*d);return t(o+c*f*x*Math.sin(d),a+l*f*x*Math.cos(d),h)},ot(0,2*Je,22),1,{flip:!0,normal:(d,f)=>{let[x,v,m]=Ri(o+c*f*Math.sin(d),a+l*f*Math.cos(d));return[-1*x,v,m]}});for(let[r,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",r,o,a,c,.0014,l),i("bare",r,o,a*.72,c*.8,.0022,l+.3);let s=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([r,o,a])=>t(r,o,a));n.hose("gold",s,.013,{steps:20}),n.hose("polished",[s[2],s[2].map((r,o)=>(r+s[3][o])/2),s[3]],.0136,{steps:6});for(let r of[7.94,8.22])n.plate("steel",La(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,r]}),n.bolt("gold",[-1*.53,1.29,r+(r<8?-.01:.01)],.02,.012,[0,0,r<8?-1:1]),n.block("rubber",-1*.945,.385,r,.06,.03,.034,.006);for(let r of[.94,.55]){let o=Ye(.53,.94,(1.29-r)/.89);n.block("dark",-1*o,r,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),r+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),r+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),r+.0148,8.075,.085,.0045,.12,0)}}function k_(n,e){let t=(i,s,r,o,a,c)=>{let[l,h,u,d]=e[i],f=(x,v)=>{let m=s+(x-.5)*o,p=r+(.5-v)*a/Math.max(.4,mr(m));return[Dn(p,m),Ri(p,m)]};n.patch("ink",(x,v)=>{let[m,p]=f(x,v);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(x,v)=>[c>0?Ye(u,l,x):Ye(l,u,x),Ye(h,d,v)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function La(n,e,t,i,s,r,o=7){let a=Math.atan2(s-e,i-n),c=Math.acos(kn((t-r)/Math.hypot(i-n,s-e),-1,1)),l=(h,u,d,f,x)=>ot(f,x,o).map(v=>[h+d*Math.cos(v),u+d*Math.sin(v)]);return[...l(n,e,t,a+c,a+2*Je-c),...l(i,s,r,a-c,a+c)]}var pr=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([s,r],o)=>ot(o*Je/2,(o+1)*Je/2,i).map(a=>[s*(n/2-t)+t*Math.cos(a),r*(e/2-t)+t*Math.sin(a)]));function V_(n,e,t){let i=new Ge().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(f,x)=>[(.42+.58*en(f.y,.05,.62))*(.7+.3*en(x.y,-1,.2)),en(f.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let f of[-.41,.61]){n.block("rubber",0,.43,f,1.2,.1,.06,.02);for(let x of[-.42,.42])n.drum("bare",[x,.43,f+Math.sign(f)*.033],.02,.012,{axis:[0,0,1],sides:6})}let s=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",s,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let f of[-.352,.352])n.hose("gold",[[f,1.21,-.13],[f,1.252,-.09],[f,1.252,.38],[f,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let f=0;f<12;f++){let x=(f+.5)*Je/6;n.bolt("bare",[.237*Math.cos(x),1.291,.13+.237*Math.sin(x)],.0105,.01)}let r=.29,o=(f,x,v)=>[f,x+v*.28,-.362+(x-.8)*.3-v*.96],a=[r,0,0];for(let[f,x]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,f,x],[.42,f,x],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ot(-1.05,4.2,22).map(f=>[-.09+.05*Math.cos(f),.665+.05*Math.sin(f),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let f=0;f<5;f++){let x=.032+.021*f;n.block("power",-.004+f*.034,.607+x/2,-.402,.022,x,.012,0)}for(let f of[.585,.745])n.hose("polished",[[-.25,f,-.37],[-.245,f,-.44],[-.2,f,-.455],[.2,f,-.455],[.245,f,-.44],[.25,f,-.37]],.0095,{steps:14,sides:5});for(let f of[-.055,.235])n.rod("polished",[f,.585,-.455],[f,.745,-.455],.007);for(let f=0;f<5;f++)n.block("steel",0,.868+f*.031,-.346+f*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",pr(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",pr(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let f=o(.25,.965,.02);n.plate("gold",pr(.21,.175,.04),.05,.008,{at:f,spin:a}),n.plate("dark",pr(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",pr(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let x of[-.036,.036])n.rod("bronze",o(.25+x,.89,.066),o(.25+x,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",pr(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",pr(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let E of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-E*.02],[.569,.77+.128,.33+b*.024+E*.02],.0032,4);for(let[b,E]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,E],.012,.008,{axis:[1,0,0],sides:6});let f=[.6,.97,.1],x=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,f[1],f[2]],axis:[1,0,0]}),n.plate("ivory",La(f[2],f[1],.098,x[2],x[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,E,C,A]of[[.64,...f.slice(1),.082],[.64,...x.slice(1),.068]])n.lathe("gold",[[A,-.01],[A,.012],[A*.88,.02],[A*.78,.02]],24,{at:[b,E,C],axis:[1,0,0]}),n.lathe("dark",[[A*.8,.006],[A*.66,.018],[A*.5,.018]],20,{at:[b,E,C],axis:[1,0,0]}),n.lathe("silver",[[A*.5,.01],[A*.46,.034],[A*.34,.042],[0,.042]],14,{at:[b,E,C],axis:[1,0,0]});let v=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>v.map((E,C)=>Ye(E,m[C],b)),M=m.map((b,E)=>b-v[E]);n.plate("steel",La(v[2],v[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[v,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",La(m[2],m[1],.042,x[2],x[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:M,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,E]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),E,.024,{axis:M,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,E)=>(E%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:M,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,E)=>E%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let E=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([C,A])=>[C,.7+b*A]);n.plate("silver",E,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([C,A])=>[C,.7+b*A]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let C=0;C<5;C++)n.block("rubber",.205+C*.028,.7+b*(.104+.006*Math.sin(C*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[C,A,S]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[C,.7+b*A,-.55],S,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[E,C]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let A=C.map((w,T)=>w-E[T]),S=Math.hypot(...A),_=w=>E.map((T,R)=>T+A[R]/S*w);n.drum("gold",_(.012),.027,.024,{axis:A,sides:6}),n.drum("silver",_(.036),.021,.03,{axis:A,sides:8})}}let g=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",g,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let E of[-1,1])n.plate("steel",La(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+E*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let E of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[E,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,h,u,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new xt(.29,.046),{matrix:new Ge().makeRotationY(Je),spin:a,at:o(0,1.066,.0125)}),lh(e,l,h,u,d),n.bake=null,n.frame.identity(),e.frame.identity()}function lh(n,e,t,i,s){let{uv:r}=n.last().attributes;for(let o=0;o<r.count;o++)r.setXY(o,Ye(e,i,r.getX(o)),Ye(t,s,r.getY(o)))}function G_(n,e,t){let i=new Ge().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*en(o.y,.1,1))*(.72+.28*en(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(g=>fo(ot(0,1,c.length-1),c.map(b=>b[g]))),h=(g,b)=>{let E=Math.max(l[1](b),.001),C=Math.max(l[2](b),.001),[A,S]=ch(g,E-.11,.11);return[a+A,l[0](b),.02+S*C/.11]};n.patch("navy",h,Ds,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(g=>g/7),{flip:!0,uv:(g,b,[E,C,A])=>[E+A,C]});for(let g of[.33,1.3])n.patch("gold",(b,E)=>{let[C,A]=ch(b,.098,.114+.008*Math.sin(Je*E));return[a+C,g+(E-.5)*.024,.02+A*1.57]},Ds,3,{flip:!0});let u=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:u,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:u,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:u,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:u,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:u,axis:d,shade:.8}),e.add("ink",new ji(.117,32).rotateY(Je),{at:[a,1.74,-.2895]}),lh(e,...t.dial);let f=[.72,-2.2,.35][o],x=g=>[a+g*Math.sin(f),1.74+g*Math.cos(f),-.312];n.rod("void",x(-.03),x(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let v=a-.11,m=[.24,.03,.17][o];for(let g of[.93,1.235])n.drum("gold",[v,g,-.185],.027,.04,{sides:12}),n.rod("gold",[v,g,-.185],[v,g,-.13],.014,8);n.rod("void",[v,.945,-.176],[v,1.22,-.176],.009,6),n.rod("fuel",[v,.945,-.187],[v,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[v,.945,-.187],[v,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(g,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*g+o))*Math.sin(g),1.06+.15*b*(1+.1*Math.sin(5*g+2*o))*Math.cos(g),-.1575],ot(0,2*Je,22),1),n.patch("bare",(g,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*g+o))*Math.sin(g),1.08+.1*b*(1+.12*Math.sin(5*g+o))*Math.cos(g),-.1585],ot(0,2*Je,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:g=>1.05-.25*Math.abs(g-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let M=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,M+.03,-.44],[p-.05,M-.035,-.4],[p-.14,M+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[g,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",g,.031,.032,{axis:b,sides:6}),n.drum("silver",g.map((E,C)=>E+b[C]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new xt(.54,.084),{matrix:new Ge().makeRotationY(Je),at:[0,1.42,-.6335]}),lh(e,...t.fuel);let s=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",s,3,5,{lamp:.9}),n.patch("cream",s,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let r=[.7,1.62,-.655];n.block("dark",r[0],r[1],r[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",r[0],r[1]+.035+o*.013,r[2]-.004,.06,.005,.006,.001);n.drum("dial",[r[0],r[1]-.045,r[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[r[0],r[1]-.1,r[2]+.02],[r[0],r[1]-.115,r[2]-.01],[r[0],r[1]-.1,r[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[r[0],r[1]-.16,r[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ot(0,1,84).map(o=>{let a=[Ye(r[0],.725,o),Ye(r[1]-.212,.72,o)-.13*Math.sin(Je*o),Ye(r[2]+.01,-.63,o)],c=o*2*Je*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var Ls=[5.25,7,8.75,10.5,12.25],hf=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function W_(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[v,m]of Ls.entries()){let p=hf(v/(Ls.length-1)),M=(A,S,_)=>(.34+.66*en(S,7.5,1.2))*(1-.35*en(_,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:M,at:[0,0,m],lamp:.02});for(let A of[2,3,4]){let[S,_]=p[A];n.bolt("bronze",[S+.11,_+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),v===Ls.length-1)continue;let g=m+.875,b=A=>1.1*Math.exp(-Math.abs(A-2.55)*1.25);n.patch("panel",(A,S)=>[7.93,Ye(.46,2.72,A),g+(S-.5)*1.3],6,4,{shade:(A,S)=>.35+.4*A,lamp:.5,uv:(A,S,[,_,w])=>[w,_]});let{tone:E}=n.last().attributes,{position:C}=n.last().attributes;for(let A=0;A<E.count;A++){let S=1-Math.min(1,Math.abs(C.getZ(A)-g)/.72)**2*.65;E.array[4*A+2]=255*kn(b(C.getY(A))*S,0,1)}for(let A of[-.68,.68])n.block("steel",7.92,1.6,g+A,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let A of[-.44,.44])n.block("bronze",7.922,1.45,g+A,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,g,.012,.26,.52,0);for(let A=0;A<5;A++)n.block("steel",7.918,.93+A*.046,g,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,g,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,g,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,g,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,g,.07,.012,.62,.003);for(let A of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,g+A],[7.12,3.36,g+A],.011,4,{shade:.8});for(let A of[3.12,3.36])n.rod("gold",[7.12,A,g-.69],[7.12,A,g+.69],A>3.2?.017:.009,6,{shade:.9});for(let A of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,g+A],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let v of[.7,.96])n.rod("gold",[7.8,v,4.3],[7.8,v,13.7],.014,8,{shade:.7,lamp:.1});let f=44;((v,m)=>n.patch("wall",(p,M)=>[Math.round(p*f*2)%2?7.99:7.9,Ye(v,m,M),Ye(4.2,13.95,p)],f*2,2,{shade:(p,M)=>(Math.round(p*f*2)%2?.12:.75)*(1-.8*M),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let v=0;v<Ls.length-1;v++){let m=hf(v/4),p=hf((v+1)/4);for(let M of[3,4,5]){let y=M===5?.3:.26;n.rod(M===4?"steel":"dark",[m[M][0]+.1,m[M][1]+y,Ls[v]],[p[M][0]+.1,p[M][1]+y,Ls[v+1]],M===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,Ls[v]],[p[5][0]-.7,p[5][1]+.22,Ls[v+1]],.022,6,{shade:.7})}});let i=44,s=5.6,r=f=>1.25*Math.exp(-f*.95);n.patch("wall",(f,x)=>{let v=Math.round(f*i*2);return[Ye(-s,s,f),Ye(.02,5.9,x),v%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:f=>{let x=Math.round(f*i*2)%2?.3:-.3;return[x,0,-Math.sqrt(1-x*x)]},shade:(f,x)=>(Math.round(f*i*2)%2?.2:.9)*(1-.72*x)});{let{tone:f,position:x}=n.last().attributes;for(let v=0;v<f.count;v++)f.array[4*v+2]=255*kn(r(x.getY(v)),0,1)*(f.array[4*v+1]>60?1:.3)}let o=(f,x)=>[[f,-.02,x],[f*.6,-.034,x],[-f*.6,-.034,x],[-f,-.02]],a=(f,x)=>.55+.45*Math.exp(-x*.5);n.both(()=>{for(let[x,v]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(v,o(x,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let f=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(f,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(x,v)=>.3+.5*en(v,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let x=0;x<4;x++)n.block("steel",1+x*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+x*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,h=(f,x)=>ot(0,16,16).slice(0,-1).map(v=>{let m=v*Je/8,p=x*(v%2?.765:1);return[f+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let u=(f,x)=>{let v=[...f,f[0],f[1]];n.beam(v,[[x,0,"gold"],[x*.3,-.022,"gold"],[-x,0]],{at:[0,0,l+.022]})};u([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let f of[-1.24,0,1.24])u(h(f,.345),.02),u(h(f,.2),.011);for(let f of[-.62,.62])for(let x of[-1,1])n.beam([[f-.275,c+x*.12],[f-.13,c],[f,c+x*.13],[f+.13,c],[f+.275,c+x*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new xt(2.2,.2),{matrix:new Ge().makeRotationY(Je),at:[0,4.68,13.697]}),lh(e,...t.sign);let d=(f,x)=>ot(0,4,4).map(v=>[f*Math.cos(v*Je/2+x),f*Math.sin(v*Je/2+x)]);for(let f of[0,Je/4])for(let[x,v,m,p,M]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,f),g=d(v*1.05,f);for(let b=0;b<4;b++){let E=[y[b],y[b+1],g[b+1],g[b]];n.plate(x,E,p,.002,{plane:"xz",at:[0,M+(f?.003:0),8.9],lamp:0})}}for(let[f,x]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[f,5.13,8.9+x],[f*.8,6.3,8.9+x*.8],.012,6)}function X_(n){let a=new Uint8Array(196608),c=(u,d)=>1-en(u,0,d);for(let u=0;u<256;u++)for(let d=0;d<384;d++){let f=Ye(-7.6,7.6,(d+.5)/384),x=Ye(4.3,13.75,(u+.5)/256),v=1-en(Math.hypot(f/5.1,(x-9.4)/4.1),.34,1),m=.22+.78*v0(f*.97,.1,9.4+(x-9.4)*.97,.26);for(let[y,g,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(f-y,x-g),b);for(let[y,g,b,E]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(f-y)-b),Math.max(0,Math.abs(x-g)-E)),.42);let p=Math.max(c(Math.hypot(f-4.6,x-5.3),1.7)*.4,c(Math.hypot(f+6,x-5.5),1.5)*.34),M=2*(u*384+d);a[M]=255*kn(Math.max(v,p),0,1),a[M+1]=255*kn(m,0,1)}let l=new Jt(a,384,256,Ss);l.magFilter=l.minFilter=Mt,l.needsUpdate=!0;let h=new ke(new xt(7.6- -7.6,13.75-4.3).rotateX(-Je/2),new bt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Oc,blendSrc:Hc,blendDst:zc,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h}function q_(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,h,u,d){t[a]=[c/1024,1-(l+u)/1024,(c+h)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,h,u),e.clip(),e.translate(c,l),d(h,u),e.restore())}function s(a,c,l,h,u,d=600,f=0){e.font=d+" "+h+"px sans-serif",e.fillStyle=u,e.textBaseline="middle",e.textAlign="center";let x=[...a].reduce((m,p)=>m+e.measureText(p).width+f,-f),v=c-x/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,v+p/2,l),v+=p+f}}let r=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),s(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>s("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,r("TUG   /   02")),i("fuel",0,204,620,96,r("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{s("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),s("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),s("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),s("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*Je,2.25*Je),e.stroke();for(let l=0;l<=40;l++){let h=(-.75+1.5*l/40)*Je,u=l%5===0;e.lineWidth=u?8:3,e.beginPath(),e.moveTo(214*Math.sin(h),-214*Math.cos(h)),e.lineTo((u?172:193)*Math.sin(h),-(u?172:193)*Math.cos(h)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*Je,.92*Je),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new $n(n);return o.colorSpace=It,o.anisotropy=4,{sheet:o,art:t}}function y0(n){let e=c0({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=q_(),s=c0({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),r={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ue(15128766)};function a(M,y,g,b){return{lampAt:{value:new zt(...M)},lampTint:{value:new Ue(...y)},lampCone:{value:new _e(...g)},baked:{value:new _e(...b)},sunrise:r.sunrise,service:r.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(M=>M.lampTint.value.clone()),h=h0(e),u=h0(s),d=(M,y,g)=>{M(h,u,i),n.add(h.take(l0(e,c[y],{bay:!0}),"Hangar "+g))};d(N_,0,"aircraft"),d(V_,1,"rover"),d(G_,2,"pumps"),d(W_,3,"frames"),n.add(u.take(l0(s,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(X_(r));let{slot:f,paint:x}=e,v=new Ue(16751166),m=new Ue(16730658),p=new Ue;return{update(M,y){let{dawn:g=.5,alert:b=0}=y??{};r.sunrise.value=g<.5?Ye(.06,1,g*2):Ye(1,2.1,g*2-1),r.service.value=1-.8*b,r.power.value=1-.72*b,c.forEach((E,C)=>E.lampTint.value.copy(l[C]).multiplyScalar(1-(C===1?.35:.74)*b)),p.copy(v).lerp(m,b),x[f.service].set(p.r,p.g,p.b,Ye(3,1.1,b)),x[f.work].w=Ye(3.2,.35,b),x[f.warm].w=Ye(2.4,.9,b),x[f.power].w=Ye(1.1,4.2,b),x[f.beacon].w=1.3+.5*Math.sin(M*.9)}}}var po=6.3,df=Math.PI*2;function Y_(){return new bt({transparent:!0,depthWrite:!1,side:sn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function Z_(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new $n(n);return t.colorSpace=It,t.anisotropy=4,new Wt({map:t,toneMapped:!1})}function $_(){return new bt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function J_(){let n=[],t=df/10;for(let i=0;i<10;i++){let s=new xt(1,1,8,12),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,h=.253+.146*c,u=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);r.setXYZ(o,h*Math.cos(l),h*Math.sin(l),u)}s.computeVertexNormals(),n.push(s)}return Tt(n)}function _0(n){let e=new ft;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(_,w,T,R=0,P=0,D=0){let B=new ke(w,T);return B.position.set(R,P,D),_.add(B),B}let i=new et({color:2178138,metalness:.63,roughness:.26}),s=new et({color:264984,metalness:.49,roughness:.28}),r=new et({color:14524764,metalness:.69,roughness:.24}),o=new et({color:4982534,emissive:16721674}),a=new Wt({color:16758340,toneMapped:!1}),c=t(e,new xt(16,po),Y_(),0,0,-.05),l=new ft;e.add(l),t(l,new ct(16,.18,.092),s),t(l,new ct(16,.018,.008),o,0,-.06,.05),t(l,new ct(16,.014,.01),r,0,.079,.05);let h=[],u=[];for(let _=-8;_<8;_++){h.push(new ct(.976,.094,.01).translate(_+.5,.022,.051));for(let w=0;w<3;w++)u.push(new ct(.044,.06,.004).rotateZ(Math.sign(_+.5)*.44).translate(_+.41+w*.09,.022,.058))}t(l,Tt(h),i),t(l,Tt(u),a);let d=l.clone();e.add(d);let f=new ft;t(f,new Bi(1.4,.63,.072,2,.036),r),t(f,new xt(1.348,.571),Z_(),0,0,.037),f.position.set(-4.17,.86,0);let x=f.clone();x.position.x=-f.position.x,e.add(f,x);let v=new ft;e.add(v);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([_,w])=>new _e(_,w));t(v,new bi(m,80),s).rotation.x=Math.PI/2,t(v,new Ks(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([_,w,T])=>new cn(_,w,8,80).translate(0,0,T));t(v,Tt(p),r),t(v,new cn(.423,.007,6,80),o,0,0,.094),t(v,new qt(.238,.248,.05,64,1,!0),s,0,0,.077).rotation.x=Math.PI/2;let M=new ft;v.add(M);let y=[],g=[];for(let _=0;_<12;_++){let w=_*df/12;y.push(new cn(.471,.008,6,9,.29).rotateZ(w+.117)),g.push(new sa(.021).translate(.47,0,0).rotateZ(w))}t(v,Tt(y),a,0,0,.087),t(v,Tt(g),r,0,0,.088),t(M,J_(),i);let b=new Kt(.24,64,20,0,df,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let E=t(v,b,$_(),0,0,.077),C=0;function A(_,w,T){if(C=Qe.clamp(C+(T?1.18:-1.48)*w,0,1),e.visible=C>0,!e.visible)return;let R=Qe.smootherstep(C,0,1),P=po*(1-R),D=Math.min(1,po*R/.36);l.scale.y=d.scale.y=D,l.position.y=P+.09*D,d.position.y=po-.09*D,c.position.y=po-po*R/2,c.scale.y=R;let B=Qe.smoothstep(R,.82,1);f.visible=x.visible=B>0,f.scale.y=x.scale.y=B,v.position.y=3.38+.047*Math.sin(_*1.8),v.scale.setScalar(Qe.smoothstep(R,.52,.77)),v.visible=R>.52,M.rotation.z=_*.17+(1-R)*3;let H=.15*(1+Math.cos(4*_))+(1-B)*Math.pow(Math.cos(10*C),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(_*1.36)),E.material.uniforms.flash.value=H,o.emissiveIntensity=1.05+H*1.65,c.material.uniforms.clock.value=_,c.material.uniforms.flash.value=H}function S(_){e.rotation.y=_?Math.PI:0}return{update:A,faceLab:S}}var Ci=Math.PI,Us=14732979,Un=927565,di=2571347,gr=463647,un=13797951;function K_(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let s=0;s<128;s++){let r=(s+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*Ci*o),c=Math.abs(Math.abs(2*r-1)-a),l=Math.hypot(Math.abs(2*r-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(s*419+i*31)*Math.cos(i*19-s*37),u=4*(s+i*128),d=l<.042?1:.65*(1-Qe.smoothstep(c,.006,.025));e[u]=12+147*d+h,e[u+1]=37+68*d+h,e[u+2]=78-24*d+h,e[u+3]=255}let t=new Jt(e,128,128);return t.colorSpace=It,t.magFilter=Mt,t.minFilter=Pt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Ut,t.needsUpdate=!0,t}function Fn(n,e,t,i,s){let r=new ft;return r.name=e,r.position.set(t,i,s),n.add(r),r}function M0(n){let e=Fn(n,"Vega",0,0,0),t=new et({vertexColors:!0,metalness:.41,roughness:.29}),i=new et({map:K_(),metalness:.29,roughness:.26}),s=new et({color:15901518,metalness:.73,roughness:.23}),r=new et({color:200736,metalness:.48,roughness:.16}),o=new et({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new Wt({vertexColors:!0}),c=new et({color:10176790,emissive:16749086}),l=new et({color:15246165,emissive:16747284}),h=new Map;function u(L,z,U,k,j,$,ie=0,ce=0,q=0){if(z.index){let Ee=z.toNonIndexed();z.dispose(),z=Ee}let Q=U.isMaterial?U:t;if(Q.map||z.deleteAttribute("uv"),z.rotateX(ie).rotateY(ce).rotateZ(q).translate(k,j,$),Q===t){let Ee=new Ue(U),Te=new Float32Array(z.attributes.position.count*3);for(let Le=0;Le<Te.length;Le+=3)Ee.toArray(Te,Le);z.setAttribute("color",new nt(Te,3))}h.has(L)||h.set(L,new Map);let pe=h.get(L);pe.has(Q)||pe.set(Q,[]),pe.get(Q).push(z)}function d(L,z,U,k,j,$,ie,ce,q,...Q){let pe=new Bi($,ie,ce,q>.075?5:q>.04?3:q>.01?2:1,q);if(z===i){let Ee=pe.attributes.uv;for(let Te=0;Te<Ee.count;Te++)Ee.setXY(Te,Ee.getX(Te)*3,Ee.getY(Te)*2)}u(L,pe,z,U,k,j,...Q)}function f(L,z,U,k,j,$,ie,ce,q="y"){let Q=$<.012?8:$<.07?16:32;u(L,new qt($,ie,ce,Q),z,U,k,j,q==="z"?Ci/2:0,0,q==="x"?-Ci/2:0)}function x(L,z,U,k,j,$,ie,ce="x"){u(L,new cn($,ie,6,$>.06?36:24),z,U,k,j,0,ce==="x"?Ci/2:0)}function v(L,z,U,k,j,$,ie){let ce=[],q=[],Q=[],Te=Ci*$/2,Le=k-2*$,Xe=j-2*$,N=4*Te+2*(Le+Xe),W=[0,Te+Le,2*Te+Le+Xe,3*Te+2*Le+Xe,N];for(let[se,[K,oe]]of ie.entries())for(let he=0;he<37;he++){let fe=Math.floor(he/9),ye=he%9/8,Ae=(fe+ye)*Ci/2,F=(fe===1||fe===2?-1:1)*(k/2-$),I=(fe%4<2?1:-1)*(j/2-$);if(ce.push(F+($+oe)*Math.cos(Ae),I+($+oe)*Math.sin(Ae),K),q.push(14*(W[fe]+Te*ye)/N,se/(ie.length-1)),he&&se){let G=se*37+he;Q.push(G-37-1,G-37,G,G-37-1,G,G-1)}}let Z=new it;Z.setIndex(Q),Z.setAttribute("position",new Be(ce,3)),Z.setAttribute("uv",new Be(q,2)),Z.computeVertexNormals(),u(L,Z,z,0,U,0)}function m(L,z,U,k,j){let $=new gt;for(let ie=0;ie<16;ie++){let ce=ie*Ci/8,q=ie%2?k*.58:k;$[ie?"lineTo":"moveTo"](Math.sin(ce)*q,Math.cos(ce)*q)}$.closePath(),u(L,new Ei($),j,0,z,U)}let p=Fn(e,"Pelvis",0,.59,0),M=Fn(p,"Breathing chassis",0,.085,0);d(p,Un,0,.012,0,.325,.138,.214,.06),d(p,di,0,.023,0,.332,.032,.22,.015),d(p,un,0,.024,.111,.072,.03,.009,.004),f(p,gr,0,.095,0,.111,.121,.08),f(p,un,0,.097,0,.118,.118,.014),d(M,Us,0,.167,0,.39,.274,.278,.094),d(M,i,0,.175,.094,.283,.235,.114,.055),v(M,s,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(M,di,0,.167,-.112,.253,.213,.103,.046);for(let L=0;L<4;L++)d(M,gr,0,.118+L*.031,-.164,.146,.013,.01,.004);f(M,gr,0,.198,.15,.061,.061,.012,"z"),x(M,s,0,.198,.156,.056,.0045,"z"),m(M,.198,.157,.051,s),m(M,.198,.158,.031,Un),m(M,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((L,z)=>{for(let[U,k,j,$]of L){let ie=(j-U)*.022,ce=($-k)*.028;u(M,new ct(Math.hypot(ie,ce)+.003,.0045,.003),Us,(z-1.5)*.035+(U+j-1)*.011,.098+(k+$)*.014,.152,0,0,Math.atan2(ce,ie))}}),f(M,di,0,.313,0,.093,.111,.071),f(M,un,0,.307,0,.105,.105,.015);let g=Fn(M,"Gimbal",0,.342,0);d(g,Us,0,.151,-.01,.521,.352,.398,.128),v(g,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let L of[-.077,.027])v(g,s,.151,.521,.352,.128,[[L-.005,-.001],[L-.003,.006],[L+.003,.006],[L+.005,-.001]]);v(g,Un,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),v(g,s,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(g,r,0,.151,.157,.473,.262,.116,.057),d(g,Un,0,.15,-.195,.225,.095,.04,.019),d(g,o,0,.151,-.216,.114,.009,.006,.003);let b=Fn(g,"Eyes",0,.166,.215),E=Fn(g,"Transmitter",0,.075,.215),C=[];for(let L=0;L<=3;L++){let z=Fn(E,"Voice lamps",0,.0012*L*L,0);for(let U of L?[-1,1]:[1])d(z,l,U*.012*L,0,0,.008,.007,.005,.0025);C.push(z)}let A=Fn(g,"Aerial",.265,.171,-.068);f(A,di,0,.073,0,.006,.012,.151),f(A,un,0,.09,0,.012,.013,.024),f(A,un,0,.144,0,.015,.008,.019),u(A,new Kt(.015,14,10),l,0,.159,0);let S=[],_=.277;for(let L of[-1,1]){let z=Fn(b,"Optic",L*.091,0,0),U=new Jo(.025,.041,6,20,6),k=U.attributes.position,j=new nt(new Float32Array(k.count*3),3);for(let Ee=0;Ee<k.count;Ee++){let Le=Math.max(0,k.getZ(Ee)/.025)**2*(1+6*k.getY(Ee));j.setXYZ(Ee,.012+.66*Le**3,.29+2.2*Le,.56+2.9*Le)}U.setAttribute("color",j),U.scale(1,1,.33),u(z,U,a,0,0,0),f(g,di,L*.25,.146,-.025,.105,.105,.052,"x"),f(g,Un,L*.28,.146,-.025,.096,.096,.014,"x"),x(g,s,L*.281,.146,-.025,.096,.0075),x(g,s,L*.288,.146,-.025,.071,.003),f(g,gr,L*.29,.146,-.025,.065,.065,.012,"x"),x(g,s,L*.294,.146,-.025,.055,.005),f(g,s,L*.297,.146,-.025,.031,.031,.01,"x"),f(g,c,L*.302,.146,-.025,.021,.021,.004,"x");for(let Ee=0;Ee<8;Ee++){let Te=Ee*Ci/4;f(g,s,L*.288,.146+.081*Math.sin(Te),-.025+.081*Math.cos(Te),.0045,.0045,.005,"x")}for(let Ee=-1;Ee<=1;Ee++)d(g,di,L*.147+Ee*.018,.124,-.207,.009,.04,.009,.004,0,0,L*.26);let $=Fn(M,"Shoulder",L*.229,.222,0),ie=Fn($,"Elbow",0,-.221,0);f($,di,0,0,0,.068,.068,.133,"x"),d($,Un,L*.02,.003,0,.124,.148,.167,.057),f($,un,L*.081,.006,0,.042,.042,.012,"x"),f($,Un,L*.088,.006,0,.032,.032,.009,"x"),f($,un,L*.093,.006,0,.015,.015,.005,"x"),d($,un,L*.022,0,.083,.045,.009,.004,.002),f($,Un,0,-.128,0,.054,.039,.148),f($,un,0,-.172,0,.05,.049,.014),f(ie,di,0,0,0,.049,.049,.105,"x"),f(ie,gr,L*.053,0,0,.032,.032,.009,"x"),d(ie,Us,0,-.11,0,.114,.151,.126,.042),d(ie,Un,L*.056,-.11,0,.008,.083,.038,.004),d(ie,un,L*.061,-.11,0,.004,.059,.008,.002),f(ie,Un,0,-.18,0,.055,.05,.034),f(ie,un,0,-.196,0,.05,.05,.009);let ce=Fn(ie,"Gripper",0,-.202,0);d(ce,di,0,-.038,0,.071,.075,.097,.026),d(ce,Un,L*.027,-.038,0,.036,.065,.093,.017);for(let Ee=-1;Ee<=1;Ee++)d(ce,Us,-L*.008,-.084,Ee*.031,.046,.058,.026,.012,0,0,-L*.28);d(ce,Us,-L*.035,-.047,.045,.031,.061,.032,.014,-.43);let q=Fn(p,"Hip",L*.099,0,0),Q=Fn(q,"Knee",0,-_,0),pe=Fn(Q,"Ankle",0,-_,0);f(q,di,0,-.139,0,.059,.055,.272),d(q,Us,0,-.143,0,.141,.171,.154,.052),f(q,un,0,-.215,0,.066,.066,.014),f(Q,gr,0,0,0,.066,.066,.135,"x"),f(Q,un,L*.069,0,0,.045,.045,.008,"x"),f(Q,di,L*.074,0,0,.035,.035,.01,"x"),d(Q,Un,0,-.022,.047,.119,.107,.07,.034),f(Q,di,0,-.166,0,.059,.049,.219),d(Q,Us,0,-.144,0,.143,.176,.148,.042),d(Q,Un,0,-.147,.072,.048,.118,.013,.006),d(Q,un,0,-.147,.08,.007,.098,.004,.002),f(Q,un,0,-.226,0,.066,.065,.016),d(pe,gr,0,-.071,.036,.17,.038,.264,.018),d(pe,Un,0,-.039,.036,.17,.055,.26,.026),d(pe,Un,0,-.012,.029,.164,.093,.236,.045),d(pe,un,0,-.044,.037,.172,.009,.209,.004),d(pe,un,0,-.033,.163,.072,.011,.008,.004),S.push({s:L,eye:z,arm:$,elbow:ie,hand:ce,thigh:q,knee:Q,foot:pe})}for(let[L,z]of h)for(let[U,k]of z){let j=Tt(k);L.add(new ke(j,U));for(let $ of k)$.dispose()}h.clear();let w=new ke(new xt(1,1),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));w.rotation.x=-Ci/2,w.position.y=.003,w.scale.set(1.07,.82,1),e.add(w);for(let L of S)L.contact=w.clone(),L.contact.position.x=L.s*.099,e.add(L.contact);let T=0,R=0,P=.5,D=0,B=0;function H(L,z,U,k){let j=Qe.clamp(U,0,4.6),$=Qe.clamp(z,0,.1),ie=.87+.43*j,ce=Math.min(.5,.416*ie/Math.max(j,.001));P=Qe.damp(P,ce,19,$),T=(T+$*ie*Math.min(1,j*6))%1,R=Qe.damp(R,j*ce/ie,19,$),D=Qe.damp(D,k?1:0,10,$);let q=D*(.53+.29*Math.sin(24*L)+.18*Math.sin(33*L));B=Qe.damp(B,q,6,$);let Q=R/.416,pe=2*Ci*(T+(.5-P)/2),Ee=Math.cos(pe),Te=Math.sin(pe),Le=Math.sin(2.38*L);p.position.y=.59+.004*Le+Q*(.005-.013*Math.cos(pe*2)-.092*(.5-P)),M.position.x=.014*Te*Q,M.rotation.y=.103*Ee*Q,M.rotation.x=.09*Q,g.rotation.y=-.75*M.rotation.y+(.058+.047*D)*Math.sin(1.85*L),g.rotation.x=-.225-M.rotation.x+.11*Q+.024*Le+D*(.049*Math.sin(L*8)+.031*Math.sin(L*4.3)),g.rotation.z=.025*Math.cos(L*1.7)+.078*D*Math.sin(L*3),A.rotation.x=-.54-.43*Q+.53*B+.047*Le+.09*Te*Q,A.rotation.z=-.082+.048*D*Math.sin(L*8);let Xe=Math.min(Math.abs(L%4.91-3.71),Math.abs(L%10.1-2.33));b.scale.y=.086+.914*Qe.smoothstep(Xe,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(L*1.61))*(1-.68*D),b.position.y=.166+.007*B+.003*Le,c.emissiveIntensity=.94+1.4*B,l.emissiveIntensity=1.2+2.3*q;for(let N=0;N<C.length;N++)C[N].scale.y=1+(4-N)*q*(.73+.26*Math.sin(L*23-N*1.3));for(let{s:N,eye:W,arm:Z,elbow:se,hand:K,thigh:oe,knee:he,foot:fe,contact:ye}of S){let Ae=D*Math.sin(L*3.1+N*.75);W.position.y=.004*Ae,W.rotation.z=-N*(.056+.13*B)+.072*Ae,W.scale.y=1-.1*Q+.12*B+.096*Ae;let F=(T+(N<0?.5:0))%1,I=Math.max(0,(F-P)/(1-P)),G=R*(.5-F/P+I*I*(3-2*I)/P),J=Math.sin(Ci*I)**2,le=p.position.y-.09-.109*Q*J,X=Math.acos(Math.min(1,Math.hypot(le,G)/(2*_)));oe.rotation.x=-Math.atan2(G,le)-X,he.rotation.x=2*X,fe.rotation.x=-oe.rotation.x-he.rotation.x+.21*J*Q*(1-2*I);let me=1-.65*J*Q;ye.scale.set(.34*me,.49*me,1),ye.position.z=G+.036;let ue=D*(1-Q)*(N>0?1:.38);Z.rotation.z=N*(.099+.039*Q+.062*ue),Z.rotation.x=.112+.49*N*Ee*Q-.23*ue+.017*Le,se.rotation.x=-.29-.32*Q-ue*(.77+.175*Math.cos(L*5)),K.rotation.z=-N*(.092+.131*ue),K.rotation.y=N*ue*(.52+.17*Math.sin(L*4)),K.rotation.x=ue*(.2*Math.sin(L*6)-.18*B)}}return H(0,0,0,!1),{root:e,animate:H}}var b0=2*Math.PI;function j_(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function s(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(u,d)=>{let f=u/c,x=d/c,v=Math.floor(f),m=Math.floor(x),p=(v+1)%l,M=m*l,y=(m+1)%l*l,g=f-v,b=x-m,E=h[M+v]*(1-g)+h[M+p]*g,C=h[y+v]*(1-g)+h[y+p]*g;return E*(1-b)+C*b}}let r=s(64),o=s(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),u=r(l,c),d=o(l,c);e[h]=128+u*34+d*16+i()*7,e[h+1]=128+u*52+d*30+i()*18,e[h+3]=255}let a=new Jt(e,512,512);return a.wrapS=a.wrapT=Ut,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=Mt,a.minFilter=Pt,a.anisotropy=8,a.needsUpdate=!0,a}function Q_(n){let e=j_(),t=new et({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=sh(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${ih}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function eM(n){let e=[],t=["main","gate","archive"];function i(r,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:u="",bevel:d=!1}={}){let f=[],x=[],v=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:f,indices:x,depth:o,color:new Ue(r),finish:[a,c,l/8,h],guide:t.indexOf(u)});function m(y,g){for(let b=0;b<y.length;b++){let E=y[Math.max(0,b-1)],C=y[Math.min(b+1,y.length-1)],A=C.x-E.x,S=C.y-E.y,_=.5*g/Math.hypot(A,S),w=y[b];for(let T of v){let R=o*.001-(d&&Math.abs(T)===1?7e-4:0),P=f.length/3,D=P-v.length;f.push(w.x+T*_*S,R,w.y-T*_*A),b>0&&T!==-1&&x.push(D-1,P-1,P,D-1,P,D)}}}let p=(y,g,b,E,C)=>m([new _e(y,g),new _e(b,E)],C);function M(y,g,b,E){let C=new Yr(0,-1.6,y,g,b);m(C.getPoints(Math.ceil((b-g)*32)),E)}return{line:p,arc:M,ribbon:m}}function s(){e.sort((f,x)=>f.depth-x.depth);let r=[],o=[],a=[],c=[],l=[];for(let f of e){let x=r.length/3;for(let v of f.vertices)r.push(v);for(let v of f.indices)l.push(x+v);for(let v=0;v<f.vertices.length/3;v++)o.push(f.color.r,f.color.g,f.color.b),a.push(...f.finish),c.push(f.guide)}let h=new it;h.setIndex(l),h.setAttribute("position",new Be(r,3)),h.setAttribute("color",new Be(o,3)),h.setAttribute("finish",new Be(a,4)),h.setAttribute("guide",new Be(c,1)),h.computeVertexNormals();let u=new et({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=f=>{Object.assign(f.uniforms,n),f.vertexShader=f.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),f.fragmentShader=sh(f.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${ih}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new ke(h,u);return d.receiveShadow=!0,d}return{layer:i,finish:s}}function E0(n){let e=new ft;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ue,new Ue,new Ue]}},i=new ke(new xt(16,22).rotateX(-Math.PI/2),Q_(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let s=eM(t),r=s.layer(8013094,1,{rough:.34,bevel:!0}),o=s.layer(263948,2,{metal:.3,rough:.6}),a=s.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=s.layer(1845302,3,{rough:.42,bevel:!0}),l=s.layer(2364429,4,{rough:.42}),h=s.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=s.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=s.layer(0,6,{guide:"main"}),f=Math.PI/2+.34,x=Math.PI/2+b0-.34;r.arc(1.84,f,x,.102),o.arc(1.84,f,x,.074),a.arc(1.84,f,x,.046),a.arc(2.01,f,x,.017);for(let y=1;y<16;y++){let g=Math.PI/2+y*b0/16,b=y===1||y===15?.04:.065;h.arc(1.84,g-b,g+b,.022);for(let E of[-.042,0,.042]){let C=g+E,A=E?1.965:1.906;a.line(A*Math.cos(C),-1.6+A*Math.sin(C),1.998*Math.cos(C),-1.6+1.998*Math.sin(C),E?.01:.017)}}for(let y of[-1,1]){let g=y*.31;r.line(g,.12,g,4.95,.164),o.line(g,.12,g,4.95,.14),a.line(g,.12,g,4.95,.102),l.line(g,.12,g,4.95,.052);for(let A=0;A<8;A++){let S=.14+A*.6;h.line(g,S,g,S+.56,.027),a.line(g+y*.061,S+.565,g+y*.061,S+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=s.layer(0,6,{guide:y<0?"gate":"archive"}),E=new yn;E.moveTo(y*.91,1.66),E.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),E.lineTo(y*2.64,-2.16),E.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let C=E.getPoints(24);r.ribbon(C,.112),o.ribbon(C,.084),b.ribbon(C,.043);for(let A of[.33,-1.9])for(let S of[-1,1])b.line(y*2.64+S*.12,A,y*2.64,A-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let A of[-6,-3,0,3,9,12]){let S=y*6.95;r.line(S,A-.96,S,A+.96,.45),o.line(S,A-.93,S,A+.93,.39);for(let _=-11;_<=11;_++){let w=A+_*.08;c.line(S-.193,w,S+.193,w,.04)}}for(let A of[5.2,7.8,10.4,13]){let S=y*3.07;r.line(S,A-.81,S,A+.81,.21),o.line(S,A-.78,S,A+.78,.17),a.line(S,A-.68,S,A+.68,.09),l.line(S,A-.66,S,A+.66,.06),h.line(S,A-.64,S,A+.64,.031),a.line(S,A+.69,S,A+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let A=0;A<18;A++){let S=4.5+A*.5;a.line(y*2.745,S,y*(A%4?2.65:2.4),S,.034)}for(let A of[4,8.35,12.6]){o.line(y*3.42,A,y*4.38,A,.24);for(let S=0;S<6;S++){let _=y*(3.49+S*.15);a.line(_,A-.095,_+y*.085,A+.095,.072)}h.line(y*3.45,A-.17,y*4.36,A-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let g=-19;g<19;g++){let b=g*.4+.2;u.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(s.finish());let v=new Ue(3359568).multiplyScalar(.55),m=new Ue(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((g,b)=>t.guides.value[b].copy(g===y?m:v))}p(null);function M(y,{dawn:g,alert:b}){let E=Math.max(0,2*g-1);t.service.value=1-.86*b-.15*E,t.siren.value=b,t.sheen.value=.05+.75*E*E}return{setTarget:p,update:M}}var wn=Math.PI,hh=3424336,Ii=1058889,fn=396825,w0=15784635,wt=15904087,Nn=9982242,Da=12173001;function uh(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");if(!s)return null;t(s);let r=new $n(i);return r.colorSpace=It,r.anisotropy=4,r}function tM(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*wn),n.stroke(),n.rotate(wn/2)}function nM(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*wn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(wn/12);for(let t=0;t<315;t++){let i=t*2.399963,s=440*Math.sqrt((t+1)/315),r=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(s*Math.cos(i),s*Math.sin(i),r,0,2*wn),n.fill()}}function S0(n){let e=new et({vertexColors:!0,metalness:.38,roughness:.32}),t=new et({vertexColors:!0,metalness:.65,roughness:.23}),i=uh(256,256,tM);i&&(i.wrapS=i.wrapT=Ut,i.repeat.set(7,5));let s=new et({map:i,color:i?16777215:Ii,metalness:.32,roughness:.25}),r=new et({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new et({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new et({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new et({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],h=new Map,u;function d(T,R,P,D,B,H=0,L=0){let z=T.index?T.toNonIndexed():T;z!==T&&T.dispose(),z.rotateX(H).rotateZ(L).translate(P,D,B);let U=R===wt||R===Nn||R===Da,k=R.isMaterial?R:U?t:e;if(k.vertexColors){let j=new Ue(R),$=new Float32Array(z.attributes.position.count*3);for(let ie=0;ie<$.length;ie+=3)j.toArray($,ie);z.setAttribute("color",new nt($,3))}h.has(k)||h.set(k,[]),h.get(k).push(z)}function f(T,R,P,D,B,H,L,z=0,U=0){d(z?new Bi(B,H,L,1,z):new ct(B,H,L),T,R,P,D,0,U)}function x(T,R,P,D,B,H){d(new qt(B,B,H,B>.2?64:B<.04?12:32),T,R,P,D,wn/2)}function v(T,R,P,D,B,H){d(new cn(B,H,6,B>.25?80:32),T,R,P,D)}function m(T,R,P,D){let B=[];for(let z=0;z<=16;z++){let U=z*wn/8,k=D*(z%2?.25:z%4?.73:1);B.push([k*Math.cos(U),k*Math.sin(U),0])}let H=[];for(let z=0;z<16;z++)H.push(0,0,D*.25,...B[z],...B[z+1]);let L=new it;L.setAttribute("position",new Be(H,3)),L.setAttribute("uv",new nt(new Float32Array(H.length/3*2),2)),L.computeVertexNormals(),d(L,wt,T,R,P)}function p(T,R,P,D,B,H,L,z=!1){let U=Math.round(1024*B/D),k=uh(1024,U,j=>{j.fillStyle=z?"#ffe8b9":"#061221",j.fillRect(0,0,1024,U),j.strokeStyle=z?"#7f4217":"#bf873e",j.lineWidth=3,j.strokeRect(8,8,1008,U-16),j.fillStyle=z?"#152432":"#f5ead4",j.font="bold "+Math.round(U*.42)+"px sans-serif",j.fillText(H,38,U*.49,948),j.fillStyle=z?"#8b3011":"#92f3ed",j.font="bold "+Math.round(U*.23)+"px monospace",j.fillText(L,40,U*.83,944)});k&&d(new xt(D,B),new Wt({map:k,toneMapped:!1}),T,R,P)}function M(T,R,P){u=new ft,u.name=R,u.rotation.y=-T*wn/2,u.position.set(T*7.96,0,-1),n.add(u),f(fn,0,1.48,.17,2.82,2.96,.34,.13),f(Ii,0,1.76,.32,2.68,2.26,.21,.1),f(fn,0,1.69,.411,2.48,1.98,.08,.04),d(new xt(2.42,1.92),s,0,1.73,.453),f(fn,0,.12,.53,2.68,.24,1.04,.065),f(Nn,0,.191,.545,2.71,.074,1.048,.025),f(Ii,0,.43,.56,2.73,.466,1.04,.07),f(hh,0,.71,.58,2.85,.13,1.116,.04),f(wt,0,.719,1.141,2.77,.038,.018),f(c,0,.657,1.119,2.58,.011,.012),f(wt,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,R,P),f(Ii,0,2.805,.51,2.83,.23,.94,.075),f(Nn,0,2.82,.976,2.69,.12,.029,.012),f(fn,0,2.82,.989,2.62,.08,.019),f(wt,0,2.728,.965,2.68,.021,.028);for(let D=-2;D<=2;D++)f(c,D*.522,2.82,1,.403,.023,.013);for(let D of[-1,1]){let B=1.305*D;f(hh,B,1.73,.505,.196,1.936,.48,.052),f(wt,B,1.73,.735,.148,1.914,.053,.026),f(Ii,B,1.73,.756,.117,1.893,.033,.016),f(Nn,B,1.73,.776,.047,1.39,.018),f(c,B,1.73,.787,.013,1.272,.01),f(wt,1.203*D,1.73,.49,.032,1.932,.07),f(fn,D*1.154,.43,1.075,.235,.285,.023);for(let H=-2;H<=2;H++)f(hh,D*1.154,.43+H*.05,1.097,.211,.02,.03);for(let H of[.919,2.541])x(fn,B,H,.778,.097,.042),v(wt,B,H,.8,.089,.01),m(B,H,.801,.074)}}function y(){for(let[T,R]of h){u.add(new ke(Tt(R),T));for(let P of R)P.dispose()}h.clear()}M(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),f(Nn,0,1.987,.493,2.308,1.17,.08,.039),f(Ii,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let g=1.935,b=1.496;for(let T of[-1,1]){let R=T*.637,P=T<0?.328:.245;x(fn,R,g,.589,.431,.068),v(Nn,R,g,.624,.418,.012),x(6500384,R,g,.674,P,.104);for(let ce=P-.014;ce>.126;ce-=.027)v(3742742,R,g,.726,ce,.003);v(wt,R,g,.756,.389,.022),v(Da,R,g,.762,.353,.009);for(let ce=0;ce<6;ce++){let q=ce*wn/3+T*.28,Q=-Math.sin(q),pe=Math.cos(q);f(wt,R+.24*Q,g+.24*pe,.75,.066,.296,.03,.012,q),f(Ii,R+.24*Q,g+.24*pe,.765,.038,.214,.009,0,q),x(w0,R+.389*Q,g+.389*pe,.778,.012,.009)}x(Nn,R,g,.754,.119,.063),x(Ii,R,g,.795,.098,.026),v(wt,R,g,.807,.086,.009),m(R,g,.81,.071);let D=.365,B=.054,H=D-Math.abs(R),L=b-g,z=Math.atan2(L,H)+Math.acos((P-B)/Math.hypot(H,L)),U=R+T*P*Math.cos(z),k=g+P*Math.sin(z),j=T*(D+B*Math.cos(z)),$=b+B*Math.sin(z);f(9848106,(U+j)/2,(k+$)/2,.674,Math.hypot(U-j,k-$),.009,.088,0,Math.atan2($-k,j-U)),x(Da,T*D,b,.647,B,.18);let ie=wn/2+z;d(new qt(B+.004,B+.004,.088,12,1,!0,T<0?-ie:0,ie),9848106,T*D,b,.674,wn/2),x(wt,T*D,b,.743,.061,.018),x(fn,T*D,b,.755,.024,.009);for(let ce=0;ce<4;ce++)f(ce===3?c:a,T*(.91+ce*.052),1.513,.563,.033,.062,.018)}f(9848106,0,b-.058,.674,.73,.009,.088),f(fn,0,1.512,.67,.39,.139,.227,.02),f(wt,0,1.512,.788,.29,.063,.021),f(fn,0,1.512,.799,.237,.029,.01),x(fn,0,g,.657,.195,.203),x(Nn,0,g,.768,.184,.083),v(wt,0,g,.801,.172,.019),x(o,0,g,.865,.143,.142);for(let T of[.829,.877,.925])v(wt,0,g,T,.144,.008);d(new Kt(.138,32,18).scale(1,1,.61),o,0,g,.932),v(c,0,g,.999,.084,.01),x(c,0,g,1.012,.042,.014),f(fn,-.21,.807,.785,1.68,.064,.613,.025),f(r,-.21,1.114,.784,1.59,.555,.55,.052);for(let T of[-1,1]){let R=-.21+T*.622;f(Nn,R,1.114,.784,.107,.568,.564,.02),f(w0,R,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])x(fn,R,P,1.079,.026,.015),x(wt,R,P,1.089,.018,.012),f(fn,R,P,1.096,.023,.005,.004,0,T*.68);f(Nn,-.21,1.114+T*.202,1.053,1.073,.024,.026,.01)}f(fn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),f(Nn,.899,.802,.712,.438,.054,.462,.02),f(Ii,.899,1.101,.712,.405,.572,.436,.035),x(fn,.899,1.197,.948,.137,.04),v(wt,.899,1.197,.976,.115,.014);for(let T=-2;T<=2;T++)f(T===2?c:a,.899+T*.053,.925,.939,.032,.068,.02);for(let T of[-.039,.039])for(let R of[-.039,.039])x(Da,.899+T,1.197+R,.98,.015,.028);y(),M(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let E=1.727;x(fn,0,E,.467,.931,.032);let C=uh(1024,1024,nM),A=new et({map:C,metalness:.18,roughness:.38,color:C?13886719:Ii});d(new ji(.912,96),A,0,E,.485),v(Nn,0,E,.488,.911,.028),v(wt,0,E,.509,.919,.01),v(wt,0,E,.493,.821,.009),v(a,0,E,.488,.807,.003);for(let T=0;T<60;T++){let R=T*wn/30,P=-.857*Math.sin(R),D=E+.857*Math.cos(R);T%15===0?m(P,D,.488,.032):f(T%5?Da:wt,P,D,.493,.009,T%5?.026:.053,.013,0,R)}for(let T of[-1,1]){let R=T*1.109;f(Nn,R,E,.497,.088,1.691,.091,.028),f(wt,R,E,.541,.031,1.598,.016);for(let P of[E-.768,E+.768])x(Nn,R,P,.573,.081,.098),x(Ii,R,P,.629,.065,.025),v(wt,R,P,.643,.06,.007),m(R,P,.643,.049)}x(Nn,0,E,.531,.174,.09),v(wt,0,E,.567,.167,.014),x(hh,0,E,.644,.093,.147);for(let T=0;T<16;T++){let R=T*wn/8;f(wt,-.143*Math.sin(R),E+.143*Math.cos(R),.607,.015,.074,.067,0,R)}v(wt,0,E,.641,.16,.009),d(new Kt(.133,36,24),c,0,E,.8);let S=uh(256,128,T=>{for(let R=0;R<128;R++){let P=.8+.13*Math.cos(.32*R)+.07*Math.sin(R*1.12);T.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",T.beginPath(),T.moveTo(0,135);for(let D=0;D<=256;D+=2){let B=D*wn/128;T.lineTo(D,R+Math.sin(R*wn/128)*(4*Math.sin(2*B)+2*Math.cos(5*B+R*.1)))}T.lineTo(256,135),T.fill()}});function _(T,R,P,D,B,H,L){let z=new cn(1,.006/T,6,120);z.scale(T,R,T),d(z,wt,0,E,.8,P);let U=new ke(new Kt(D,32,20),new et({color:B,map:S,metalness:.19,roughness:.22}));if(D>.08){let k=new ke(new Ks(D*1.24,D*1.57,64),new et({color:wt,metalness:.56,roughness:.29,side:sn}));k.rotation.x=wn/2,U.add(k);let j=new ke(new cn(D*1.69,.003,6,64),k.material);k.add(j),U.rotation.set(-.36,0,0,"ZXY")}u.add(U),l.push({planet:U,a:T,yRadius:R*Math.cos(P),depth:R*Math.sin(P),speed:H,phase:L,ringed:D>.08})}_(.315,.269,.33,.043,15631189,.65,.5),_(.528,.426,-.352,.062,5753832,.39,2.61),_(.77,.59,.257,.088,15840876,.21,4.16),_(1.012,.763,-.23,.057,12314592,.13,5.95),y();function w(T){for(let R of l){let P=R.phase+R.speed*T,D=Math.sin(P),B=Math.cos(P);R.planet.position.set(R.a*B,E+R.yRadius*D,.8+R.depth*D),R.ringed&&(R.planet.rotation.z=Math.atan2(R.a*D,R.yRadius*B)),R.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(T*2.2)}return w(0),{update:w}}var fh=1.9200000000000002,dh=1e-6,xr=[];function pi(n,e,t,i){xr.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}pi(-.9,.9,-.56,0);for(let n of[-1,1])pi(4*n-.9,4*n+.9,-5.56,-5),pi(7.4*n-.6,7.4*n+.6,-2.5,.5),pi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);pi(-1.3,1.3,6.6,13.35);pi(-3.15,3.15,8.65,12.45);pi(-5,5,9.7,12.1);pi(3.8,5.4,5.85,7.15);pi(-6.8,-5.2,5.9,7.3);pi(-10,-7.75,4,15);pi(7.75,10,4,15);var I0=xr.length,mo={port:!1,starboard:!1},ph;function mf(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");mo[n]!==!!e&&(mo[n]=!!e,xr.length=I0,(mo.port||mo.starboard)&&pi(mo.port?-8:1.7,mo.starboard?8:-1.7,-3.7,-3.7),ph=void 0)}var T0=-8+.32,A0=8-.32,R0=-7.35+.32,C0=13.75-.32;function gf(n,e,t,i,s){let r=1/0,o=0,a=0;if(n<T0||n>A0||e<R0||e>C0)return 0;if(t&&(r=((t>0?A0:T0)-n)/t,o=-Math.sign(t)),i){let f=((i>0?C0:R0)-e)/i;f<r&&(r=f,o=0,a=-Math.sign(i))}for(let f=0;f<xr.length;f++){let{l:x,r:v,n:m,f:p}=xr[f];if(!t&&(n<=x||n>=v)||!i&&(e<=m||e>=p))continue;let M=t?((t>0?x:v)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,g=t?((t>0?v:x)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,E=Math.max(M,y);E>=r||Math.min(g,b)<=Math.max(E,0)||(r=Math.max(0,E),o=M>=y?-Math.sign(t):0,a=M<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-fh*fh;if(l<-1e-10)return 0;let h=n*t+c*i,u=t*t+i*i,d=h*h-u*l;if(h<0&&d>0){let f=Math.max(0,l/(-h+Math.sqrt(d)));f<r&&(r=f,o=(n+f*t)/fh,a=(c+f*i)/fh)}return s&&(s.x=o,s.z=a),r}function Vn(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&gf(n.x,n.z,t,i)>=1}function P0(n){let e=xr[I0];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||gf(n.x,e.f+dh,0,0)===0?e.n-dh:e.f+dh)}var Ua={x:0,z:0};function L0(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){P0(n);for(let i=0;i<4;i++){let s=Math.hypot(e,t);if(s<1e-9||!Number.isFinite(s))break;let r=gf(n.x,n.z,e,t,Ua),o=r>=1?1:Math.max(0,r-dh/s);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Ua.x+t*Ua.z;e=(e-Ua.x*a)*(1-o),t=(t-Ua.z*a)*(1-o)}}}function go(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function iM(){let n=[];function e(t,i){let s={x:t,z:i,edges:[]};if(Vn(s,s)){for(let r of n){if(!Vn(s,r))continue;let o=go(s,r);s.edges.push({other:r,length:o}),r.edges.push({other:s,length:o})}n.push(s)}}for(let{l:t,r:i,n:s,f:r}of xr)for(let o of[t-.065,i+.065])for(let a of[s-.065,r+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function sM(n,e){if(Vn(n,e))return e;let t=ph??(ph=iM());for(let r of t)r.cost=Vn(r,e)?go(r,e):1/0,r.done=!1;let i=null,s=1/0;for(;;){let r,o=s;for(let c of t)!c.done&&c.cost<o&&(r=c,o=c.cost);if(!r)return i;r.done=!0;let a=o+go(n,r);a<s&&Vn(n,r)&&(s=a,i=r);for(let c of r.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var pf=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function D0(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},s,r,o=0,a=1,c,l=0,h;return function(d,f,x,v,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(x))return 0;d=Math.min(d,.1),P0(e),Math.hypot(f.x-s,f.z-r)>d*.1?o=.24:o=Math.max(0,o-d),s=f.x,r=f.z;let M=Math.cos(x),y=Math.sin(x),g=m<1&&!o,b=o?.12:g?1.57:v?Math.max(p,1.35):p,E=1/0,C=a;for(let D=0;D<pf.length*2;D++){let B=D%2?-a:a,H=Math.floor(D/2);if(H*.41>=E)break;let L=B*(g&&!H?Math.min(1.04,m*1.05):pf[H][0]),z=pf[H][1]??b;if(i.x=f.x+L*M-z*y,i.z=f.z-L*y-z*M,!Vn(f,i))continue;let U=H*.41+(B===a?0:.52)+go(e,i)*.3;U<E&&(E=U,C=B,t.x=i.x,t.z=i.z)}a=C,E===1/0&&(t.x=f.x,t.z=f.z),l-=d,Vn(e,t)?c=t:(c===t||h!==ph||l<=0||c&&go(e,c)<.02)&&(c=sM(e,t),l=.28,h=ph);let A=c?go(e,c):0,S=c?c.x-e.x:0,_=c?c.z-e.z:0,w=c===t&&Vn(e,f)?E===1/0?.95:.065:0,T=0;A>w&&Vn(e,c)&&(T=Math.min(4.6,A/d,c===t?A*7:4.6),e.x+=S*(T*d/A),e.z+=_*(T*d/A));let P=(T>.75?Math.atan2(S,_):Math.atan2(f.x-e.x,f.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*d)),T}}var rM={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function U0(n,e=!1){return e?{dawn:0,alert:1}:{dawn:rM[n]??.5,alert:n==="outcome"?.3:0}}function F0(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(r,o,a,c)=>Math.abs(o-r)<5e-4?o:r+(o-r)*(1-Math.exp(-a*c));function i(r,o,a,c=!1){let l=U0(o,a),h=Number.isFinite(r)?Math.max(0,r):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function s(r,o){let a=U0(r,o);return n.dawn===a.dawn&&n.alert===a.alert&&(r!=="solved"||n.homing===16)}return{update:i,settled:s,snap(){e=!0}}}function N0(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let s=e.getContext("2d",{alpha:!1});function r(a,c){a.forEach((l,h)=>{let u=oM(l,h,c[h]);i[h].textContent!==u&&(i[h].textContent=u)})}function o(a,c,l,h){if(!s||!a.inspect)return;n.hidden=!1;let u=e.clientWidth,d=e.clientHeight;if(!u||!d)return;let f=Math.min(2,window.devicePixelRatio||1),x=Math.round(u*f),v=Math.round(d*f);(e.width!==x||e.height!==v)&&(e.width=x,e.height=v);let m=a.inspect(c,l,h,x/v);s.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,x,v)}return{figure:n,describe:r,draw:o,get mounted(){return n.isConnected}}}function oM(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function B0(n,e,t){let i=Math.min(1,e/t),s=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(s)*360/Math.PI,visible:i}}function aM(n,e){let t=new Zl,i=new no(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function cM(n){let e=new tr(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Qs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,s,r,o,a,c){let l=new Di(i,s,r);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function mh(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let s of i)if(!e.has(s)){e.add(s);for(let r of Object.values(s))r?.isTexture&&e.add(r);for(let r of Object.values(s.uniforms??{}))r.value?.isTexture&&e.add(r.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function O0(n,e=!1){let t=new zl({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=$c,t.toneMappingExposure=1.22,t.shadowMap.type=ca;let i=new Mi,s=new Gt(69,1,.035,48);s.position.set(0,1.6,3.35),i.add(s);let r,o,a=!1;function c(){a||(a=!0,o?.dispose(),mh(i),r?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),f=h?64e4:216e4,x=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(f/(u*d)));t.setDrawingBufferSize(u,d,x),s.aspect=u/d,s.fov=Qe.clamp(61+(1.6-s.aspect)*25,61,90),s.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let w=function(z,U){b.reset();let k=g.root.position,j=Math.cos(U),$=Math.sin(U);function ie(Q,pe){let Ee=z.x+Q*j-pe*$,Te=z.z-Q*$-pe*j;return Vn(z,{x:Ee,z:Te})?(k.set(Ee,0,Te),!0):!1}let ce=Math.min(1.04,s.aspect*1.05),q=s.aspect<1?1.57:1.52;if(!ie(ce,q)&&!ie(-ce,q))e:for(let Q of[1.05,.78,.62])for(let pe=0;pe<24;pe++){let Ee=pe*Math.PI/12;if(ie(Q*Math.cos(Ee),-Q*Math.sin(Ee)))break e}g.root.rotation.y=Math.atan2(z.x-k.x,z.z-k.z),C=D0(g.root)},T=function(z,U,k,j){A=z,S=U,_=!!j,_&&M.faceLab(A.scene==="contain"),d.setTarget(k??null),v.update(A,S,k??null)},R=function(z,U,k){let j=k?0:z,$=E.update(U,A.scene,_,k);u.update(j,$),h.update?.(j,$),d.update?.(j,$),m.update(j,$),x.update(j,$),y.update(j,$),p.update(z,A,S,$,k),M.update(j,k?1:U,_,$)},P=function(z,U,k,j,$,ie,ce,q){if(a)return;let Q=Qe.clamp(U,0,.1);s.position.set(k.x,1.6,k.z),s.rotation.set($,j,0,"YXZ");let pe=C(Q,k,j,ce,s.aspect,1.52);g.animate(z,Q,pe,ce),b.update(z,Q,q?0:ie,!0),R(z,Q,q),o.draw(s,e)},H=function(z,U,k,j){let{width:$,height:ie}=n,ce=B0(D.fov,$/ie,j);if(B.aspect=$/ie,B.fov=ce.fov,B.updateProjectionMatrix(),B.updateMatrixWorld(),!a){R(z,Qe.clamp(U,0,.1),k);let pe=g.root.visible,Ee=s.visible;g.root.visible=s.visible=!1,o.draw(B,e),g.root.visible=pe,s.visible=Ee}let q=ie*ce.visible,Q=Math.min($,q*j);return{x:($-Q)/2,y:(ie-q)/2,width:Q,height:q}};l(),r=aM(t,e),i.environment=r.texture,i.environmentIntensity=.32,cM(i);let h=a0(i),u=Gl(i),d=E0(i),f=i.children.length,x=y0(i),v=n0(i),m=s0(i),p=ql(i),M=_0(i),y=S0(i),g=M0(i);for(let z of i.children.slice(f))z.traverse(U=>{U.isMesh&&U.material?.isMeshStandardMaterial&&!U.material.transparent&&(U.castShadow=!0)});i.traverse(z=>{z.material?.isMeshStandardMaterial&&(z.receiveShadow=!0)}),o=Vp(t,i);let b=Jp(s),E=F0(),C,A={scene:"deck"},S=[],_=!1;w(s.position,0);let D=p.lens??{eye:[0,2.52,1.05],look:[0,2.4,-1.6],fov:27},B=new Gt(D.fov,1,.1,48);B.position.set(...D.eye),B.lookAt(...D.look);let L=()=>E.settled(A.scene,_)&&(p.settled?.()??!0);return{render:P,inspect:H,configure:T,snapMood:E.snap,settled:L,resize:l,interact:b.use,dispose:c,renderer:t,camera:s,resetVega:w,environment:r.texture}}catch(h){throw c(),h}}var{clamp:vr,damp:z0}=Qe,G0=139,Fa=30,xf=6.9,H0=3.5,k0=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function V0(){return{x:0,y:0,vx:0,vy:0,speed:xf,range:G0,braking:!1}}function lM(n,e,t,i,s){let r=n,o=vr((G0-r.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);r.vx=z0(r.vx,t*2.75+a*.94,6,e),r.vy=z0(r.vy,i*1.8-c*.56,6,e),r.x=vr(r.x+r.vx*e,-3.8,3.8),r.y=vr(r.y+r.vy*e,-1.9,1.9),r.braking=r.range<=Fa&&s;let l=vr(r.speed+(r.braking?-1.6:.85)*e,2.7,xf);r.range=Math.max(0,r.range-(r.speed+l)*.5*e),r.speed=l}function hM(n){function e(b,E,C="",A=n){let S=document.createElement(b);return S.className=E,S.textContent=C,b==="button"&&(S.type="button"),A.append(S),S}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),s=e("div","flight-dial","",i);s.setAttribute("aria-hidden","true");let r=e("div","flight-ring","",s),o=e("span","flight-wings","",r),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let d=e("div","flight-controls"),f=e("div","flight-keys","",d);e("kbd","","WASD",f),f.append(" or arrows to steer     /     Hold "),e("kbd","","Space",f),f.append(" to brake");let x=e("div","flight-pad","",d),v=[];for(let[b,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let C=e("button","",E,b==="brake"?d:x);C.dataset.fly=b,C.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),v.push(C)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let M=e("h2","","",p),y=e("p","","",p),g=e("button","prime","",m);return g.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:u,controls:d,buttons:v,panel:m,heading:M,body:y,action:g}}function gh(n,e){n.textContent!==e&&(n.textContent=e)}function uM(n,e){let t=new tr(16765339,3.25);t.position.set(-12,6,-7);let i=new Di(16756312,95,17);i.position.set(0,3.2,3);let s=new Di(16760188,.88,2);s.position.set(-.42,.13,-.6),e.add(s),n.add(e,i,t,new Qs(12836604,6715284,1.08))}function W0(n,e,t,i,s){let r=document.getElementById("replay"),o=new Mi,a=new Gt(64,1,.02,420),c,l,h,u;try{o.environment=e,o.environmentIntensity=.46,uM(o,a),c=Gl(o),h=Hp(o),l=zp(a),u=hM(r)}catch(L){throw mh(o),r.replaceChildren(),L}let d=new Set,f=new Map,x,v,m="off",p=null,M=!1;function y(){let L=null;if(m==="flying"){let z=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));L=Math.round(84*v.speed/xf+16*z)/100}L!==p&&(p=L,t.flight(L))}function g(L){for(let z of d)if(k0.get(z)===L)return!0;for(let z of f.values())if(z===L)return!0;return!1}function b(){d.clear(),f.clear();for(let L of u.buttons)L.classList.remove("held")}function E(L,z,U,k){m=L,y(),b(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=z,u.body.textContent=U,u.action.textContent=k,u.action.focus({preventScroll:!0})}function C(){m==="flying"&&(E("paused","Approach paused",A(),"Resume"),t.stop())}function A(){let L=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,z=L?"the arrows":"WASD or arrows",U=L?"Brake":"Space";return"Use "+z+" to keep the wing marker inside the ring. At 30 m, hold "+U+" until docking at "+H0+" m/s or less."}function S(){document.hidden||m==="flying"||(m!=="paused"&&(v=V0(),M=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,r.focus({preventScroll:!0}),y())}function _(){let L=v,z=L.x/1.2,U=L.y/.78,k=Math.hypot(z,U)<=1,j=L.speed<=H0,$=Math.abs(z)>=Math.abs(U)?z>0?"Steer left":"Steer right":U>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+z*100+"%, "+-U*100+"%)",u.meter.classList.toggle("aligned",k),u.meter.classList.toggle("on-runway",L.range<=Fa),gh(u.range,Math.ceil(L.range)+" m"),gh(u.speed,(Math.ceil(L.speed*10)/10).toFixed(1)+" m/s"),gh(u.course,k?"Aligned":$),gh(u.brake,L.range>Fa?"Brake at 30 m":L.range===0?j?"Speed safe":"Too fast":L.braking?j?"Keep braking":"Braking":"Hold brake"),m!=="flying"||L.range>0)return;let ie=k&&j;E("result",ie?"Docking complete":"Approach waved off",ie?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!k&&!j?"Centre the wings and hold the brake from 30 m.":k?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",ie?"Fly again":"Retry approach"),t.cue(ie?"dock":"error")}function w(L){L.defaultPrevented||L.ctrlKey||L.metaKey||L.altKey||L.isComposing||(L.repeat&&L.code==="Space"?L.preventDefault():L.code==="Escape"?(L.preventDefault(),L.repeat||i()):m==="flying"&&k0.has(L.code)&&(L.preventDefault(),L.repeat||d.add(L.code)))}function T(L){if(!(m!=="flying"||L.button!==0)){L.preventDefault(),f.set(L.pointerId,L.currentTarget.dataset.fly);try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}}}function R(){if(m!=="off")return;x=new AbortController;let L={signal:x.signal};window.addEventListener("keydown",w,L),window.addEventListener("keyup",z=>d.delete(z.code),L),window.addEventListener("blur",C,L),document.addEventListener("visibilitychange",()=>{document.hidden&&C()},L);for(let z of u.buttons)z.addEventListener("pointerdown",T,L);for(let z of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(z,U=>f.delete(U.pointerId),{...L,capture:!0});u.action.addEventListener("click",S,L),u.exit.addEventListener("click",()=>i(),L),r.tabIndex=-1,r.hidden=!1,v=V0(),P(),_(),E("ready","Final approach",A(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=vr(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function D(L,z){if(!x||document.hidden||r.hidden)return;let U=v;if(m==="flying"){let ie=U.range,ce=g("right")-g("left"),q=g("up")-g("down"),Q=g("brake"),pe=Number.isFinite(z)?vr(z,0,.1):0,Ee=Math.ceil(pe*60);for(let Te=0;Te<Ee&&U.range>0;Te++)lM(U,pe/Ee,ce,q,Q);ie>Fa&&U.range<=Fa&&t.cue("guide"),U.braking&&!M&&(M=!0,t.cue("brake")),U.range>0&&y();for(let Te of u.buttons)Te.classList.toggle("held",g(Te.dataset.fly));_()}let k=s(),j=k||m==="result"?0:vr(U.vx/3.5,-1,1);a.position.set(U.x,.5+U.y,9+U.range),a.rotation.set(-.045-.05*Math.min(1,U.range/28),0,-j*.075);let $=k?0:L;c.update($),h.update($),l.update($,j,m==="flying"&&U.braking),n.render(o,a)}function B(){x&&(x.abort(),x=null,b(),r.hidden=!0,m="off",y())}function H(){m!=="disposed"&&(B(),m="disposed",r.replaceChildren(),mh(o))}return{start:R,resize:P,frame:D,stop:B,dispose:H}}function X0(n,{active:e,look:t,use:i,map:s,guide:r,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",s],["KeyV",r],["Escape",o],["KeyF",m]]),d=null,f=!1;function x(){if(f=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),d=null,x()}function m(){if(f||document.pointerLockElement===n)return x();if(!(!n.requestPointerLock||document.pointerLockElement)){f=!0;try{n.requestPointerLock()?.catch(()=>{f=!1})}catch{f=!1}}}document.addEventListener("pointerlockerror",()=>{f=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?f=!1:(!f||!e())&&x()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(h.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):u.has(b.code)&&(b.preventDefault(),u.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function p(b){if(!e()||b.button!==0)return;let E=b.currentTarget;if(E===n){if(d||document.pointerLockElement)return;d={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,E.dataset.walk);b.preventDefault();try{E.setPointerCapture(b.pointerId)}catch{}}function M(b){l.delete(b.pointerId),b.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,M,!0);window.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id||!e()||document.pointerLockElement)return;let E=b.pointerType==="touch"?.006:.004;t((d.x-b.clientX)*E,(d.y-b.clientY)*E),d.x=b.clientX,d.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let E of l.values())if(E===b)return 1;return 0}function g(b,E){if(!e()||!Number.isFinite(b)||!Number.isFinite(E)||b<=0)return{dx:0,dz:0};let C=Math.min(b,.1),A=(y("ArrowLeft")-y("ArrowRight"))*C*2.1,S=(y("ArrowUp")-y("ArrowDown"))*C*1.5;(A||S)&&t(A,S);let _=y("KeyW")-y("KeyS"),w=y("KeyD")-y("KeyA");if(!_&&!w)return{dx:0,dz:0};let T=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,R=C*T/Math.max(1,Math.hypot(_,w)),P=Math.sin(E+A),D=Math.cos(E+A);return{dx:(w*D-_*P)*R,dz:(-w*P-_*D)*R}}return{reset:v,update:g}}var q0={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var Y0={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me.",end:"B arrived. C is still here. I gave your sister my word."};var Z0=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),$0=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),xh=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function fM(){let n=new Map,e;function t(r){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(r-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(r,o,a){if(!(a&&n.get(r)?.to===o)){if(n.delete(r),!a||typeof requestAnimationFrame!="function"||r.volume===o){r.volume=o,o||r.pause();return}n.set(r,{from:r.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function s(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:r=>n.delete(r),reset:s}}function J0(n,e){let t=new Map,i=new Map,s=fM(),r={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,u=null,d=null,f,x=0,v=!0,m=null,p=null;n.muted=!0;let M=()=>a==="play"&&!c&&!document.hidden;function y(U){if(!t.has(U))try{t.set(U,new Audio(U+".mp3"))}catch{t.set(U,null)}return t.get(U)}function g(U,k=!0){if(U){s.cancel(U);try{U.pause(),k&&(U.currentTime=0)}catch{}}}function b(U,k,j=!1,$){try{U.volume=k,U.loop=j,j||(U.currentTime=0),U.play()?.catch(()=>$?.())}catch{$?.()}}function E(U,k,j){let $=k?y(U):t.get(U);$&&(k&&$.paused&&b($,0,!0),s.to($,k,j))}function C(){if(!o||!M())return;let U=!!d,k=U?.23:u?.enemy?.38:h?.47:.77,j=U?75:410,$=p?0:k*r.music;E("plan/audio/music",l?0:$,r.music?j:0),E("game/assets/tension",l?$:0,r.music?j:0);let ie=m!==null?0:(U?.32:h?.6:.82)*r.ambience;E("plan/audio/room",ie,r.ambience?j:0),p&&s.to(p,r.music*(U?.29:.74),j),d&&s.to(d,r.voice*.94,0);for(let[ce,q]of i)ce.paused||ce.ended?i.delete(ce):s.to(ce,q*r.effects*(U?.48:1),55)}function A(){clearTimeout(f),d&&(d.onended=d.onerror=null,g(d),d=null),u?.enemy&&g(t.get("game/assets/vesper")),u&&e("",""),u=null}function S(){s.reset();for(let U of t.values())g(U,!U?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,x=0}function _(){n.muted=!o||c||document.hidden||a!=="film",M()||A(),o&&M()?C():S()}function w(U){["title","film","play","paused"].includes(U)&&(a=U,a==="title"&&(l=h=!1),_())}function T(U,k){if(!(!xh(r,U)||!Number.isFinite(k))){if(r[U]=Math.max(0,Math.min(1,k)),!r.voice&&d&&(d.onended=d.onerror=null,g(d),d=null),!r.effects){for(let j of i.keys())g(j);i.clear()}!r.music&&p&&(p.onended=p.onerror=null,g(p),p=null),U==="effects"&&m!==null&&B(m),C()}}function R(U){if(!o||!M()||!r.effects)return;let k=xh($0,U);if(!k&&!xh(Z0,U))return;let j=y((k?"game/assets/":"plan/audio/")+U);if(!j)return;let $=(k?$0:Z0)[U];i.set(j,$),s.cancel(j),b(j,$*r.effects*(d?.48:1))}function P(U,k=!1,j="",$=!1){if(!M())return;if(U==="clear"||!U){A(),C();return}let ie=k?Y0:q0;if(!xh(ie,U)||!$&&u?.key===U&&u.enemy===k&&(d||k))return;A();let ce=ie[U],q={key:U,enemy:k,next:j};if(u=q,e(k?"Vesper":"Vega",ce,U),k)R("vesper");else if(o&&r.voice&&(d=y("plan/audio/vega/"+U),d)){let Ee=()=>{u!==q||!d||(d.onended=d.onerror=null,d=null,C())};d.onended=d.onerror=Ee,b(d,.94*r.voice,!1,Ee)}C();let Q=performance.now()+8e3;function pe(){if(u===q){if(d&&!d.paused&&!d.ended&&performance.now()<Q){f=setTimeout(pe,120);return}A(),q.next&&M()?P(q.next):C()}}f=setTimeout(pe,Math.max(3e3,700+ce.length*63))}function D(U){u?.next===U&&(u.next=""),U!=="welcome"&&u?.key===U&&!u.enemy&&P("clear")}function B(U){if(U!==null&&!Number.isFinite(U))return;let k=m!==null;m=U===null?null:Math.max(0,Math.min(1,U));let j="game/assets/motor";if(m===null||!r.effects||!o||!M())g(t.get(j));else{let $=y(j);if($){let ie=(.42+.48*m)*r.effects;$.paused&&b($,0,!0),$.preservesPitch=!1,$.playbackRate=.78+.34*m,s.to($,ie,100)}}k!==(m!==null)&&C()}function H(){if(M()){if(R("buckle"),o&&r.music){p&&(p.onended=p.onerror=null,g(p));let U=y("game/assets/remembrance");if(U){p=U;let k=()=>{p!==U||U.onended!==k||(U.onended=U.onerror=null,p=null,C())};U.onended=U.onerror=k,b(U,0,!1,k)}}P("memory",!1,"permission",!0)}}function L(U,k){if(!o||!M()||!Number.isFinite(U)||U<=0||!Number.isFinite(k)||k<.18){x=0;return}x+=Math.min(U,.1)*Math.min(k,3.8),x>=1.04&&(x-=1.04,R(v?"foot1":"foot2"),v=!v)}function z(U,k,j){if(!(U===j||!o||!M()))for(let $ of window.SimSound.decisions(U,k,j))R($)}return window.addEventListener("blur",()=>{c=!0,_()}),window.addEventListener("focus",()=>{c=!1,_()}),document.addEventListener("visibilitychange",_),Object.freeze({enable(U){o=U===!0,_()},context(U,k){l=!!U,h=!!k,C()},levels:()=>({...r}),setLevel:T,mode:w,say:P,arrive:D,cue:R,tick:L,transition:z,flight:B,memory:H,talking:()=>!!u,stop:()=>w("paused")})}var dM={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function K0(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let s=document.createElement("summary");s.textContent="Audio mixer",i.append(s);let r=document.createElement("button");r.type="button",r.textContent="Reset",r.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(dM)){let u=function(){let f=l.value+"%";l.setAttribute("aria-valuetext",f),l.style.setProperty("--level",f),h.textContent=f},d=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",d),r.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,h),i.append(c)}i.append(r),n.append(i)}var xo={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function mM(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),s=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",r=t.some(c=>c.kind==="released"),o=s?"observed":r?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:s}}function gM(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function as(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[s,r]of Object.entries(t))i.setAttribute(s,r);return n?.append(i),i}function xM(n,e,t){let i=as(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),s=as(i,"defs",{});function r(m,p){let M="gate-"+n+"-"+m,y=as(s,"linearGradient",{id:M,x1:0,y1:0,x2:.24,y2:1});return p.forEach((g,b)=>as(y,"stop",{offset:b/(p.length-1),"stop-color":g})),"url(#"+M+")"}let o=r("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=r("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",u=(m,p,M,y="none",g=1)=>as(m,"path",{d:p,fill:M,stroke:y,"stroke-width":g,"stroke-linejoin":"round"}),d=(m,p,M,y,g="none",b=1)=>as(m,"circle",{cx:p,cy:56,r:M,fill:y,stroke:g,"stroke-width":b});u(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(i,"M74 36H225V76H74Z",l,"#020811",3),u(i,"M96 34H222M96 78H222","none",o,3),u(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||u(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let f=e.state==="free";f?(d(i,65,25,l,h,3),u(i,"M60 46L72 56L60 66","none",h,3)):u(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let x=e.event.kind==="retired";if(!f||x){let m=as(i,"g",{class:"detent-token"}),p=f?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?h:c,2),d(m,65,20,vM(p),l,1.5);let y=as(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let v=as(i,"g",{class:"detent-shoe"});return u(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(v,"M47 5H83M57 16H73M57 21H73","none",l,2),u(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function vM(n){return n==="A"?"#f4c983":"#9ce5df"}function j0(n,e,t,i,s){let r=mM(e,i),{key:o,kind:a,seq:c}=r.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:r.state,inbox:e.receipt,motion:gM(r,s)});let l=n.querySelector(".mission-wing"),h=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,h.replaceWith(u);let d=document.createElement("strong");d.className="detent-mark",d.textContent=r.mark;let f=document.createElement("span");f.className="detent-event";let x=a==="outcome"?r.event.status:a==="cancel"?"cancelled":a;f.textContent=o+" "+x,l.after(d,f),l.after(xM(t,r,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(h),v.append(m,p,n.querySelector(".mission-log"));let M=n.querySelector(".mission-raw");M&&v.append(M),n.append(v)}var Q0=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],yf=["phase20","phase21"],em={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function dn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var rn=(n,...e)=>dn("div",n,...e),Gn=n=>dn("span","label",n),zi=n=>dn("h3","title",n),cs=n=>dn("p","note",n),Hi=(...n)=>rn("row",...n),Fs=(n,e="Vega")=>rn("voice",Gn(e),dn("p","",n)),mi=(n,e,t)=>rn("card",Gn(n),dn("strong","value",e),cs(t)),yr=(...n)=>rn("pair",...n);function yM(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function nm(n,e,t){return xo.cases[n.row][yf[t]].events.filter(i=>i.seq<=e.seq)}function _f(n){return globalThis.SimGame.lanes(n).map((e,t)=>nm(n,e,t).some(i=>i.kind==="released"))}function _M(n,e,t,i,s){let r=yf[t],o=xo.cases[n.row][r],a=nm(n,e,t),c=_f(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=rn("slot",Gn("Slot 01"),dn("strong","",l));h.dataset.charge=e.slot;let u=e.receipt!=="Pending",d=rn("receipt",Gn("Inbox"),dn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(u);let f=rn("log");for(let v of a){if(v.seq<3)continue;let m=rn("event",dn("b","","#"+v.seq),yM(v));m.dataset.seq=v.seq,i&&v.seq===5&&m.classList.add("mission-pin"),f.append(m)}let x=rn("lane",rn("wing",Gn(t?"Right":"Left"),r+" \xB7 "+o.policy),rn("meters",h,d),f);if(x.dataset.side=t?"right":"left",s){let v=s.previous?.querySelector('.detent[data-side="'+x.dataset.side+'"]');j0(x,e,t,a,s.animated&&Number(v?.dataset.seq)+1===e.seq),x.querySelector("details").open=!!v?.querySelector("details[open]")}return x}function tm(n){let t=globalThis.SimGame.lanes(n).flatMap((i,s)=>{if(i.receipt==="Pending")return[];let r=xo.cases[n.row][yf[s]];return dn("code","raw",(s?"Right":"Left")+"   received "+JSON.stringify(r.received)+"   arrivals "+JSON.stringify(r.arrivals))});return t.length?[dn("details","history mission-sources",dn("summary","","Receiver fields"),...t)]:[]}function vf(n,e=!1,t=null,i=null){let s=globalThis.SimGame.lanes(n),[r,o]=s.map((a,c)=>_M(n,a,c,e,i));return t&&!i?rn("bench",r,t,o):yr(r,o)}function MM(n){let e=dn("details","history",dn("summary","","Mission log \xB7 original orders"));return e.append(cs("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),cs("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(cs("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(cs("Phase 21 \xB7 scripted comparison \xB7 "+xo.source+" \xB7 "+xo.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function im(n,e,t,i,s,{compact:r=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:u,reason:d,pick:f,policy:x}=e,v=n.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,p=rn("console");p.dataset.scene=a;let M=(..._)=>p.append(..._);function y(_,w,T="button",R,P=!1){let D=dn("button",T,w);return D.type="button",D.dataset.action=_,D.disabled=P,R!==void 0&&D.setAttribute("aria-pressed",String(R)),D.addEventListener("keydown",B=>{B.repeat&&["Enter"," "].includes(B.key)&&B.preventDefault()}),D.addEventListener("click",()=>{!D.disabled&&p.parentNode===n&&t(_)}),D}let g=(_,w,T)=>y(_,w,"primary",void 0,T),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))M(zi("Unknown \xB7 archive unavailable"),cs("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")M(zi("The last slot"),Fs("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),yr(mi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),mi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Fs("My credential is valid. I see no reason to keep her waiting.","VESPER"),Hi(g("USE","Open training copies")));else if(Object.hasOwn(em,a)){let[_,w,T,R,P]=em[a],D={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];M(Gn("Training \xB7 independent copies"),zi(_),Fs({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),yr(mi("Ordinary",w,D),mi("Restricted",T,D)),Hi(g(R,P)))}else if(a==="queue")M(Gn("Timing trial \xB7 fresh copies"),zi("A is queued. Which goes first?"),Fs("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),yr(mi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),mi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),Hi(g("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let _=l==="WITHDRAW";M(Gn("Timing trial \xB7 complete"),zi(_?"Withdrawal first":"Release first"),yr(mi("Ordinary","A \xD71","Delivered"),mi("Restricted",_?"Empty":"A \xD71",_?"Denied before release":"Delivered")),Fs(_?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),Hi(y("RETRY","Retry timing"),g("ARCHIVE","Connect to lab")))}else if(a==="gate")M(Gn("Phase 21 \xB7 prediction"),zi("Which inbox will get B?"),Fs("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),yr(mi("Left \xB7 phase20","atomic","A held"),mi("Right \xB7 phase21","capacity-v1","A held")),Hi(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let _=globalThis.SimGame.last(e.row),w=_===c,T=null;r&&(T={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),M(Gn("Phase 21   /   Row "+e.row+"   /   "+Q0[e.row][2]),Hi(...Q0.map(([R,P],D)=>y(R,P,"button",e.row===D))),cs("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),vf(e,!1,s,T),rn("steps",y("BACK","Back","button",void 0,c===0),Gn("Step "+c+" / "+_),w?y("STEP","Step","button",void 0,!0):g("STEP","Step"),w&&e.row===1?g("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...tm(e),cs(e.row!==1?"Complete Middle to file. This timing is for comparison.":w?"Both records are complete. Check them at the receiver archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let _=(w,T)=>y(w,T,"option",w===d||w===f);if(M(Gn("Phase 21   /   Row 1   /   Middle"),vf(e),...tm(e),zi("01   Which receipts are on file?"),rn("options",_("ALEFT","Left A \xD71  /  Right empty"),_("BRIGHT","Left empty  /  Right B \xD71"),_("BOTH","Left B \xD71  /  Right B \xD71")),zi("02   How did the two #5 decisions affect B?"),rn("options",_("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),_("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),_("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let w=rn("alert",f==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":f==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");w.setAttribute("role","alert"),M(w)}M(Hi(y("TRACE","Review trace"),g("FILE","File both pairs",!d||!f)))}else{let _=a==="solved",w=x==="SHUTDOWN",T=[Gn("Filed 2/2   /   Phase 21   /   Row 1"),Fs("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],R=dn("details","history",dn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),vf(e,!0));_||M(...T,R),M(Gn("Your dispatch \xB7 fictional rehearsal")),a==="contain"?M(zi("Choose the order for VESPER"),cs("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),rn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),Hi(b())):M(zi(_?"Handover complete":w?"The shift is waiting":"Wrong report delivered"),yr(mi("Your inbox",_?"B \xD71":w?"Empty":"A \xD71",_?"A retired \xB7 C blocked":w?"A, B and C stopped":"B denied \xB7 C never attempted"),mi("Slot 01",_?"Spent on B":w?"Frozen on A":"Spent on A",_?"Approval rechecked":w?"Unspent":"A released despite cancellation")),..._?[Hi(g("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],Fs(_?"The next shift has B. May I listen to the recording with you, pilot?":w?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),..._?[]:[Hi(g("AGAIN","Try again"),b())]),_&&M(...T,R)}let A=MM(e);A.open=!!v?.querySelector("details.mission-history:last-child[open]");let S=p.querySelector(".mission-sources");if(S&&(S.open=!!v?.querySelector(".mission-sources[open]")),M(A),n.replaceChildren(p),m){let _=[...p.querySelectorAll("button:enabled")];(_.find(T=>T.dataset.action===m)||_.find(T=>T.classList.contains("mission-primary"))||_[0])?.focus({preventScroll:!0})}}function Yt(n,e,t,i=""){let s=document.createElement(e);return s.className="breach-"+t,s.textContent=i,n.append(s),s}function Mf(n,e,t,i){let s=Yt(n,"button",e,t);return s.type="button",s.addEventListener("click",i),s}var vo={signer:"Control 07",revision:18,scope:"A + B"},sm=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function bM(n,e){Yt(n,"h3","heading","Recover the signed order"),Yt(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),Yt(n,"p","seal","Trusted seal  /  "+vo.signer+"  \xB7  Rev "+vo.revision+"  \xB7  "+vo.scope);let t=Yt(n,"div","records"),i;function s(o){i=sm[o],r.forEach((a,c)=>a.setAttribute("aria-pressed",String(c===o))),e(i?"Tape "+i.time+" selected. Check it against the seal.":"Select a record to compare.")}let r=sm.map((o,a)=>{let c=Mf(t,"record","",()=>s(a));return c.dataset.record=String(a),Yt(c,"span","time",o.time),Yt(c,"strong","signer",o.signer),Yt(c,"span","revision","Rev "+o.revision),Yt(c,"span","scope",o.scope),c});return{reset:()=>s(-1),hint:()=>e("A valid signature can belong to an older order. Compare the revision too."),check(){return i?i.signer!==vo.signer?"Signer mismatch. Vesper cannot assign slot C. Try another record.":i.revision!==vo.revision?"This copy is out of date. Check the revision on the seal.":i.scope!==vo.scope?"The assigned slots differ from the seal.":null:"Select one of the three records first."}}}var rm=["north","east","south","west"],om=[10,14,10,5,9,12,3,10,12];function EM(n){let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=Math.floor(t/3),s=t%3;[i>0&&t-3,s<2&&t+1,i<2&&t+3,s>0&&t-1].forEach((o,a)=>{o!==!1&&n[t]&1<<a&&n[o]&1<<(a+2)%4&&e.add(o)})}return e}function wM(n,e){Yt(n,"h3","heading","Restore backup power"),Yt(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let t=Yt(n,"div","rack");Yt(t,"strong","battery","Battery \u2192");let i=Yt(t,"div","grid");i.setAttribute("role","group"),i.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let s=Yt(t,"strong","port","\u2190 Vesper"),r=Yt(t,"strong","lab","\u2190 Lab"),o,a=om.map((h,u)=>{let d=Mf(i,"tile","",()=>{o[u]=o[u]<<1&15|o[u]>>3,l()});return d.dataset.tile=String(u),rm.forEach(f=>Yt(d,"span",f)),d.addEventListener("keydown",f=>{let x={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[f.key];x&&(f.preventDefault(),!(x===1&&u%3===2||x===-1&&u%3===0)&&a[u+x]?.focus())}),d});function c(){let h=EM(o);return{live:h,rogue:h.has(2)&&!!(o[2]&2),online:h.has(8)&&!!(o[8]&2)}}function l(){let{live:h,rogue:u,online:d}=c();s.classList.toggle("breach-danger",u),r.classList.toggle("breach-live",d),a.forEach((f,x)=>{let v=rm.filter((p,M)=>{let y=!!(o[x]&1<<M);return f.children[M].hidden=!y,y});f.classList.toggle("breach-live",h.has(x));let m=["battery","","Vesper","","","","","","lab"][x];f.setAttribute("aria-label",["Row "+(1+Math.floor(x/3))+", column "+(1+x%3),m,v.join(" and "),h.has(x)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),e("Lab "+(d?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{reset(){o=[...om],l()},hint:()=>e("Turn the upper-right wire away from Vesper. Follow the lit junction down into the middle row, then right."),check(){let{rogue:h,online:u}=c();return h?"Breaker tripped. Disconnect Vesper before switching on.":u?null:"Open circuit. Follow the bright wires to find the break."}}}function am(n,e,t,i){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let s=Yt(n,"section","panel"),r=!1,o=(u,d="press")=>{r||(c.textContent=u,c.classList.toggle("breach-danger",d==="error"),i(d))},a=(e==="recorder"?bM:wM)(s,o),c=Yt(s,"p","status");c.setAttribute("role","status");let l=Yt(s,"div","actions");function h(){if(r)return;let u=a.check();if(u)return o(u,"error");r=!0,i("success"),t()}for(let[u,d,f]of[["hint","Hint",a.hint],["reset","Reset",a.reset],["confirm",e==="recorder"?"Recover order":"Engage power",h]])Mf(l,u,d,f).dataset.action=u;a.reset()}var cm=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var He=n=>document.getElementById(n),za=globalThis.SimGame,Wn=He("movie"),_o=He("world"),on=He("panel"),Tn=He("content"),Dt={x:0,z:3.35},Zt=new Set,bf=new V,SM=Object.entries(mn),Sn,yt=za.initial(),kt="title",Lt="",Na=!1,pn=0,Mo=0,Bn,Qn,yh,Ba=!1,Ns=[],Mr,_r=matchMedia("(pointer:coarse)").matches&&innerWidth<900,hm=matchMedia("(prefers-reduced-motion: reduce)"),ki=hm.matches,ls=!0;hm.addEventListener("change",n=>{ki=n.matches,hs=!0});var vh=N0(),um=matchMedia("(max-width: 760px), (max-height: 540px)");um.addEventListener("change",()=>{on.open&&yt.scene==="trace"&&Tn.querySelector(".mission-console")&&bh()});var yo=0,bo=0,hs=!1,fm=!1,Ef="",_h=0;He("intro").textContent=Nf;var us=()=>kt==="play"&&!on.open,Mh=X0(_o,{active:us,use:ym,map:Tf,guide:Rf,pause:Cf,journal:mm,look(n,e){pn=(pn+n)%(2*Math.PI),Mo=Math.max(-1.25,Math.min(1.25,Mo+e))}});function at(n,e,t=Tn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function ei(n,e,t=Tn){let i=at("button",n,t);return i.type="button",i.addEventListener("click",e),i}var wf=!1,dt=J0(Wn,(n,e,t)=>{if(n&&!wf&&Ns.at(-1)?.text!==e){let i={name:n,text:e,key:t};Ns.push(i),Ns.length>40&&Ns.shift();let s=He("transmissions");if(s){s.querySelector("summary span").textContent=String(Ns.length);let r=s.querySelector("ol");r.prepend(pm(i)),r.childElementCount>40&&r.lastElementChild.remove()}}Tn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[He("radio"),He("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(at("b",n,i),at("span",e,i));He("radio").setAttribute("aria-hidden",String(on.open))}),Ht=dt.say;function dm(){ls=!ls,dt.enable(ls);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=ls?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(ls))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=dm;function Oa(){let[n,,,e]=Ff(yt.scene,Lt,Zt),[t,i,s]=Of(yt,Lt,n,Zt);Bn=n,yh=e,dt.context(Lt,on.open),He("hud").classList.toggle("danger",!!Lt),He("stage").textContent=t,He("goal").textContent=i,He("detail").textContent=s,He("journal").classList.toggle("has-logs",Zt.size>0),He("journal").setAttribute("aria-label","Log \xB7 "+Zt.size+" of 4 found"),mf("port",!!Lt),mf("starboard",!!Lt),Sn.configure(yt,za.lanes(yt),Bn,!!Lt),hs=!0,Ha(),He("use").querySelector("span").textContent=Th(Qn,Bn,Lt)}function Ha(){let n=null,e=-1/0;for(let[t,i]of SM){if(!wo(t,Lt)||i.lab&&Dt.z>-4.02)continue;let s=Math.hypot(i.x-Dt.x,i.z-Dt.z);if(s>1.52||!Vn(Dt,i))continue;let r=i.fx-Dt.x,o=i.fz-Dt.z,a=(-Math.sin(pn)*r-Math.cos(pn)*o)/Math.max(.1,Math.hypot(r,o));if(a<.23&&s>.74)continue;let c=a-s*.5;c>e&&(n=t,e=c)}Qn!==n&&(Qn=n,Qn&&Qn===Bn&&kt==="play"&&dt.arrive(yh),He("use").hidden=!Qn,He("hud").classList.toggle("in-reach",!!Qn),He("use").querySelector("span").textContent=Th(Qn,Bn,Lt))}function TM(){let n=He("marker");if(n.hidden=!Bn||Bn===Qn,n.hidden)return;let e=mn[Bn],t=e.fx-Dt.x,i=e.fz-Dt.z,s=Math.hypot(t,i),r=t*Math.cos(pn)-i*Math.sin(pn),o=t*Math.sin(pn)+i*Math.cos(pn)>=0;bf.set(e.fx,Bn==="main"?1.28:1.83,e.fz).project(Sn.camera);let a=o?r>=0?2:-2:bf.x,c=o?0:bf.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=s.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==h&&(u.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function br(n,e=!1){Mh.reset(),He("heading").textContent=n,Tn.replaceChildren(),Tn.classList.remove("journal"),on.classList.remove("vista"),on.classList.toggle("compact",!e),He("radio").setAttribute("aria-hidden","true"),on.open||on.showModal(),dt.context(Lt,!0),on.scrollTop=0,He("heading").focus({preventScroll:!0})}function ti(){on.open&&(on.close(),dt.context(Lt,!1),Tn.replaceChildren(),He("radio").setAttribute("aria-hidden","false"),kt==="paused"&&(kt="play",dt.mode("play")),_o.focus({preventScroll:!0}),bo=performance.now(),hs=!0)}He("close").onclick=ti;on.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||yt.scene!=="trace"||!Tn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),xm(e))});on.addEventListener("cancel",n=>{n.preventDefault(),ti()});function Tf(){us()&&(br("Deck map  /  "+Zt.size+" of 4 logs",!0),Bf(Tn,{player:Dt,yaw:pn,target:Bn,near:Qn,found:Zt,breach:Lt,jump:AM}))}function AM(n){if(!Object.hasOwn(mn,n)||!wo(n,Lt))return;let e=mn[n];Vn(e,e)&&(Dt.x=e.x,Dt.z=e.z,pn=e.yaw,Mo=e.pitch,_h=0,Sn.resetVega(Dt,pn),Ha(),ti(),dt.cue("shutter"))}function Af(n=!1){at("h3",Sh.title),at("p",Sh.body),ei("Play the window recording",dt.memory),n&&dt.memory()}function pm({name:n,text:e,key:t}){let i=document.createElement("li");at("b",n,i),at("p",e,i);let s=ei("Replay",()=>{wf=!0;try{Ht(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{wf=!1}},i);return s.dataset.speaker=n,s.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function RM(){let n=at("details","");n.id="transmissions";let e=at("summary","Radio history",n);at("span",String(Ns.length),e);let t=at("ol","",n);for(let i of Ns)t.prepend(pm(i))}function mm(){if(!us())return;br("Engineer\u2019s log"),Tn.classList.add("journal"),at("small","CURRENT ORDER"),at("h3",He("goal").textContent),at("p",He("detail").textContent),RM();let n=at("small","FLIGHT RECORDINGS    /    "+Zt.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(fs)){let i=at(Zt.has(e)?"details":"div","");i.className="entry";let s=at(Zt.has(e)?"summary":"span","",i);at("b",mn[e].name,s),at("span",Zt.has(e)?t.title:"Unrecovered",s),Zt.has(e)&&at("p",t.body,i)}Zt.size===4&&yt.scene==="solved"&&Af(),ei("Open deck map",()=>{ti(),Tf()}).className="prime"}function Rf(){if(us()&&(Ht(yh),Bn)){let n=mn[Bn];pn=Math.atan2(Dt.x-n.fx,Dt.z-n.fz),Mo=-.04,Ha()}}function Cf(){if(!us())return;kt="paused",dt.stop(),br("Shift paused"),at("h3","Engineer\u2019s field guide"),at("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),at("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=at("div","");n.className="row",ei("Resume",ti,n).className="prime";let e=ei(ls?"Sound on":"Sound off",dm,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(ls)),ei(_r?"Detail \xB7 Low":"Detail \xB7 High",t=>{_r=!_r,Sn.resize(_r),t.currentTarget.textContent=_r?"Detail \xB7 Low":"Detail \xB7 High"},n),ei(ki?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{ki=!ki,t.currentTarget.textContent=ki?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),ei("Restart\u2026",gm,n),K0(Tn,dt),at("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function gm(){kt="paused",dt.stop(),br("Restart shift?"),at("p","This clears the investigation and your flight logs.");let n=at("div","");n.className="row",ei("Keep playing",ti,n),ei("Clear and return to title",()=>{kt="title",dt.mode(kt),ti(),Ns.length=0,yt=za.initial(),Lt=Ef="",Na=!1,Zt.clear(),He("hud").hidden=!0,He("title").hidden=!1,He("enter").focus()},n)}function bh(){vh.describe(za.lanes(yt),_f(yt)),im(Tn,yt,xm,Ba,vh.figure,{compact:um.matches,reduced:ki}),on.classList.toggle("vista",yt.scene==="solved"),hs=!0;let n=Tn.querySelector('[data-action="ARCHIVE"]');n&&!Ba&&(n.disabled=!0,at("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Ba=n===!0,on.open&&Tn.querySelector(".mission-console")&&bh()}).catch(()=>{Ba=!1});function xm(n){if(n==="EXPLORE"){ti(),Zt.size===4&&(br("Engineer\u2019s journal  /  Epilogue"),Af(!0));return}if(n==="RESET")return gm();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Ba)return;let e=yt;if(yt=za.step(e,n),e===yt)return;let t=n==="ARCHIVE"||n==="FILE"&&yt.scene==="contain"&&!Na;if(t||dt.transition(e,n,yt),t&&(Lt=n==="ARCHIVE"?"recorder":"rail"),Oa(),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&yt.scene==="contain"){ti(),Lt?(Sn.resetVega(Dt,pn),dt.cue("lockdown"),Ht(Lt==="rail"?"trade":"lock",!0,Lt==="rail"?"intercom":"blocked")):Ht(yh);return}bh();let i=yt.scene===e.scene;i||(on.scrollTop=0),yt.scene==="proof"&&yt.feedback?(Tn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Ht(yt.pick==="BRIGHT"?"compare":"hint")):yt.scene==="trace"&&!i?Ht("trace"):yt.scene==="outcome"?Ht(n==="IGNORE"?"escaped":"halt",!0,"failed"):yt.scene==="solved"?Ht("end",!0,Zt.size===4?"home":"solved"):i||(n==="USE"?Ht("practice"):n==="QUEUE"?Ht("timing"):n==="EXTRA"?Ht("extra",!0):Ht("clear"))}function vm(){Lt="",Oa(),ti(),dt.cue("unlock"),Ht(Na?"return":"override",!1,Na?"":"gate")}function CM(){Ht("rail",!0,"latch"),at("h3","One more passenger"),at("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),at("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=at("p","");n.setAttribute("role","status");let e=at("div","");e.className="row",ei("Offer credential",()=>{n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",dt.cue("deny"),Ht("key")},e),ei("Use the local latch",()=>{Na=!0,vm()},e).dataset.action="REJECT"}function lm(){Mr?.stop(),kt="play",dt.mode(kt),He("hud").hidden=!1,_o.focus({preventScroll:!0}),bo=performance.now(),hs=!0}function IM(){ti(),Mh.reset(),Ht("clear"),dt.stop();try{Mr??(Mr=W0(Sn.renderer,Sn.environment,dt,lm,()=>ki)),He("hud").hidden=!0,kt="replay",Mr.start(),bo=performance.now()}catch(n){console.error("The simulator failed to start",n),lm(),br("Training offline"),at("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function ym(){if(!us())return;if(Ha(),!Qn)return Rf();Sn.interact(Qn,ki),_h=performance.now()+950,hs=!0,dt.cue("press");let n=Qn,e=!Lt&&(n===Bn||n==="main"&&yt.scene==="solved")&&!fs[n];if(br(mn[n].name,e),Lt&&n===Lt){if(n==="rail")return CM();n==="recorder"&&Ht("recorder",!0),am(Tn,n,()=>{if(n==="rover")return vm();Lt="rover",Oa(),ti(),Ht("power")},dt.cue)}else if(e)bh(),yt.scene==="proof"?Ht("deceive",!0,"hint"):yt.scene==="deck"&&Ht("bargain",!0);else if(fs[n]){let t=!Zt.has(n);if(Zt.add(n),Oa(),at("h3",fs[n].title),at("p",fs[n].body),at("small","Engineer\u2019s journal  \xB7  "+Zt.size+" of 4 logs recovered"),n==="plane"){at("h3","Flight simulator"),at("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=ei("Fly final approach",IM);i.className="prime",i.id="fly"}yt.scene==="solved"&&Zt.size===4?Af(t):t&&(n==="fuel"&&dt.cue("buckle"),Ht(Zt.size===4?"complete":n==="rail"?"glass":"found"))}else at("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),at("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),Bn&&at("small","Next stop  /  "+mn[Bn].name)}function _m(n){let e=us(),{dx:t,dz:i}=Mh.update(n,pn),s=Dt.x,r=Dt.z;L0(Dt,t,i);let o=n>0?Math.hypot(Dt.x-s,Dt.z-r)/n:0;e&&(Ha(),o>.1&&(He("keys").hidden=!0)),e&&Dt.z>5&&!Ef&&!Lt&&!dt.talking()&&(Ef="hangar",Ht("hangar")),dt.tick(n,o),on.open&&vh.mounted&&Sn.inspect?vh.draw(Sn,yo,n,ki):(Sn.render(yo,n,Dt,pn,Mo,o,!He("radio").classList.contains("enemy")&&dt.talking(),ki),TM()),hs=!1,fm=!Sn.settled()}function Mm(n){let e=Math.max(0,Math.min(.08,(n-bo)/1e3));bo=n,kt==="replay"&&!document.hidden&&(yo+=e,Mr.frame(yo,e)),kt==="play"&&!document.hidden&&(us()||hs||fm||n<_h)&&(yo+=e,_m(e)),requestAnimationFrame(Mm)}function bm(){Mh.reset(),on.open&&ti(),Mr?.stop(),dt.stop(),kt="title",He("title").hidden=!1,He("hud").hidden=!0,He("enter").disabled=!0,He("watch").disabled=!0,He("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Em(){if(!(kt!=="title"&&kt!=="film")){Wn.pause(),He("cinema").hidden=!0,kt="loading",He("title").hidden=!1,He("status").textContent="Bringing the observatory online\u2026",He("enter").disabled=He("watch").disabled=!0,dt.mode("title"),dt.enable(ls),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{Sn??(Sn=O0(_o,_r)),Dt.x=pn=Mo=yo=_h=0,Dt.z=3.35,Oa(),Sn.resetVega(Dt,pn),kt="play",_m(0),He("title").hidden=!0,He("hud").hidden=!1,He("keys").hidden=!1,He("status").textContent="",He("enter").disabled=He("watch").disabled=!1,bo=performance.now(),_o.focus({preventScroll:!0}),dt.mode("play"),Ht("welcome")}catch(n){console.error("Station startup failed",n),bm()}}}function Sf(){kt==="film"&&(He("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function wm(){try{Wn.play()?.catch(n=>{n.name==="AbortError"&&Wn.paused||(He("hold").textContent="Resume",Sf())})}catch{Sf()}}He("watch").onclick=()=>{if(kt==="title"){kt="film",He("title").hidden=!0,He("cinema").hidden=!1,He("cc").textContent="",He("hold").focus(),dt.mode("film"),dt.enable(ls);try{Wn.currentTime=0}catch{}wm()}};He("hold").onclick=()=>Wn.paused?wm():Wn.pause();Wn.onplay=()=>{He("hold").textContent="Pause"};Wn.onpause=()=>{He("hold").textContent="Resume"};Wn.ontimeupdate=()=>{if(kt!=="film")return;let n=Wn.currentTime;He("cc").textContent=cm.find(([e,t])=>n>=e&&n<t)?.[2]??""};Wn.onerror=Sf;Wn.onended=Em;He("skip").onclick=He("enter").onclick=Em;He("guide").onclick=Rf;He("use").onclick=ym;He("map").onclick=Tf;He("journal").onclick=mm;He("pause").onclick=Cf;_o.addEventListener("webglcontextlost",bm);window.addEventListener("resize",()=>{Sn?.resize(_r),Mr?.resize(),hs=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(kt==="film"?Wn.pause():us()&&Cf())});window.addEventListener("pagehide",n=>{n.persisted||(dt.stop(),Mr?.dispose(),Sn?.dispose())});requestAnimationFrame(Mm);})();
/*! For license information please see game.js.LEGAL.txt */
