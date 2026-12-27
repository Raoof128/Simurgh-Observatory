(()=>{var br=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),Nn={gate:br("Gate overlook",-4,-4.22),rail:br("Window rail",0,-6.1,0,.06),archive:br("Receiver archive",4,-4.22),recorder:br("Flight recorder",-5.75,-1,Math.PI/2),main:br("Main console",0,1.45,0,-.09,1.5),orrery:br("Orrery",5.75,-1,-Math.PI/2),fuel:br("Fuel pumps",-6,5,Math.PI),plane:br("Aircraft",0,5.4,Math.PI,.08),rover:br("Service rover",4.6,4.85,Math.PI)};function i0(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Oa(n,e){return!e||Nn[n].lab===(e==="rail")}var r0="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Kr={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},wf={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var X2=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Y2=`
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
  </svg>`;function Us(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function Z2(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Kr[n]?"Flight log":Nn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function s0(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Y2;let h=l.querySelector("svg");o&&Us(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",X2.forEach(([x,m,p],_)=>{let{name:y,fx:v,fz:b}=Nn[x],M=document.createElement("button");M.type="button",M.dataset.jump=x,M.disabled=!Oa(x,o);let T=M.disabled?"sealed":x===i?"target":x===r?"here":"";M.className=(m<0?"port ":"starboard ")+T,M.style.top=(p+9)/24*100+"%";let S=document.createElement("span");S.textContent=String(_+1).padStart(2,"0"),S.setAttribute("aria-hidden","true");let E=document.createElement("small");E.textContent=Z2(x,M.disabled,i,r,s),M.append(S,y,E),M.addEventListener("click",()=>a(x)),u.append(M);let w=Us(h,"g",{class:"chart-pin "+T}),A=m*Math.max(2,8.85-Math.abs(p-b));Us(w,"path",{class:"chart-leader",d:`M${v} ${b}H${A}L${m*8.85} ${p}H${m*10.4}`}),Us(w,"circle",{cx:v,cy:b,r:.65}),Us(w,"text",{x:v,y:b+.24,"text-anchor":"middle"}).textContent=_+1,M.disabled||(Us(w,"circle",{cx:v,cy:b,r:1.18,fill:"transparent",stroke:"none"}),w.addEventListener("click",()=>M.click()),M.onfocus=M.onpointerenter=()=>w.classList.add("lit"),M.onblur=M.onpointerleave=()=>w.classList.remove("lit"))}),Us(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let f=document.createElement("span");f.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(f,g),c.append(l,u,d),n.replaceChildren(c)}function Ef(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function o0(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+Nn[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Ef(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function Sf(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":Nn[n].name:""}var V0=0,md=1,G0=2;var gd=1,ph=2,ar=3,Ar=0,un=1,bn=2,bi=0,Rr=1,Js=2,xd=3,vd=4,Jo=5,ss=100,W0=101,q0=102,X0=103,Y0=104,mh=200,gh=201,xh=202,Z0=203,Vl=204,Gl=205,$0=206,K0=207,vh=208,J0=209,j0=210,Q0=211,em=212,tm=213,nm=214,yh=0,jo=1,bh=2,Gs=3,_h=4,Mh=5,wh=6,Eh=7,Sh=0,im=1,rm=2,Fr=0,sm=1,om=2,am=3,cm=4,lm=5,Th=6,hm=7,nd="attached",um="detached",yd=300,js=301,Qs=302,Ah=303,Rh=304,Ac=306,jt=1e3,rs=1001,Wl=1002,Tn=1003,fm=1004;var Rc=1005;var St=1006,Ch=1007;var At=1008;var _i=1009,bd=1010,_d=1011,Qo=1012,Ih=1013,Ur=1014,ii=1015,cr=1016,Ph=1017,Lh=1018,ea=1020,Md=35902,wd=35899,Ed=1021,Sd=1022,Xn=1023,zo=1026,ta=1027,Dh=1028,Cc=1029,us=1030,Fh=1031;var Uh=1033,Ic=33776,Pc=33777,Lc=33778,Dc=33779,Nh=35840,Bh=35841,kh=35842,Oh=35843,zh=36196,Hh=37492,Vh=37496,Gh=37808,Wh=37809,qh=37810,Xh=37811,Yh=37812,Zh=37813,$h=37814,Kh=37815,Jh=37816,jh=37817,Qh=37818,eu=37819,tu=37820,nu=37821,iu=36492,ru=36494,su=36495,ou=36283,au=36284,cu=36285,lu=36286;var Qa=2300,ql=2301,Hl=2302,id=2400,rd=2401,sd=2402;var dm=3200,na=3201;var hu=0,pm=1,Nr="",rn="srgb",Ws="srgb-linear",ec="linear",wt="srgb";var Vs=7680;var od=519,mm=512,gm=513,xm=514,Td=515,vm=516,ym=517,bm=518,_m=519,ad=35044,eo=35048;var Ad="300 es",Pi=2e3,tc=2001;var Cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],a0=1234567,$a=Math.PI/180,Ho=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Rd(n,e){return(n%e+e)%e}function $2(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function K2(n,e,t){return n!==e?(t-n)/(e-n):0}function Ka(n,e,t){return(1-t)*n+t*e}function J2(n,e,t,i){return Ka(n,e,1-Math.exp(-t*i))}function j2(n,e=1){return e-Math.abs(Rd(n,e*2)-e)}function Q2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ex(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function tx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function nx(n,e){return n+Math.random()*(e-n)}function ix(n){return n*(.5-Math.random())}function rx(n){n!==void 0&&(a0=n);let e=a0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sx(n){return n*$a}function ox(n){return n*Ho}function ax(n){return(n&n-1)===0&&n!==0}function cx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hx(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ko(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var lt={DEG2RAD:$a,RAD2DEG:Ho,generateUUID:fs,clamp:ht,euclideanModulo:Rd,mapLinear:$2,inverseLerp:K2,lerp:Ka,damp:J2,pingpong:j2,smoothstep:Q2,smootherstep:ex,randInt:tx,randFloat:nx,randFloatSpread:ix,seededRandom:rx,degToRad:sx,radToDeg:ox,isPowerOfTwo:ax,ceilPowerOfTwo:cx,floorPowerOfTwo:lx,setQuaternionFromProperEuler:hx,normalize:qn,denormalize:ko},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,p*_);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let v=a*_;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(c0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(c0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tf.copy(this).projectOnVector(e),this.sub(Tf)}reflect(e){return this.sub(Tf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tf=new k,c0=new Ct,ct=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],b=r[2],M=r[5],T=r[8];return s[0]=o*x+a*_+c*b,s[3]=o*m+a*y+c*M,s[6]=o*p+a*v+c*T,s[1]=l*x+h*_+u*b,s[4]=l*m+h*y+u*M,s[7]=l*p+h*v+u*T,s[2]=d*x+f*_+g*b,s[5]=d*m+f*y+g*M,s[8]=d*p+f*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Af.makeScale(e,t)),this}rotate(e){return this.premultiply(Af.makeRotation(-e)),this}translate(e,t){return this.premultiply(Af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Af=new ct;function Cd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mm(){let n=nc("canvas");return n.style.display="block",n}var l0={};function Vo(n){n in l0||(l0[n]=!0,console.warn(n))}function wm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var h0=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u0=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ux(){let n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Oo(r.r),r.g=Oo(r.g),r.b=Oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?ec:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:e,whitePoint:i,transfer:ec,toXYZ:h0,fromXYZ:u0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:h0,fromXYZ:u0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var gt=ux();function Tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var So,Xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{So===void 0&&(So=nc("canvas")),So.width=e.width,So.height=e.height;let r=So.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=So}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tr(t[i]/255)*255):t[i]=Tr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fx=0,Go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rf(r[o].image)):s.push(Rf(r[o]))}else s=Rf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Rf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dx=0,Cf=new k,Yn=class n extends Cr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=rs,r=rs,s=St,o=At,a=Xn,c=_i,l=n.DEFAULT_ANISOTROPY,h=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=fs(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cf).x}get height(){return this.source.getSize(Cf).y}get depth(){return this.source.getSize(Cf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=yd;Yn.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,b=(p+1)/2,M=(h+d)/4,T=(u+x)/4,S=(g+m)/4;return y>v&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=T/i):v>b?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=S/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=T/s,r=S/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends Cr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Yn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Go(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Yl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ic=class extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends Yn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sc=class extends Qt{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new rc(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Sn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wi):Wi.fromBufferAttribute(s,o),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),xl.subVectors(this.max,za),To.subVectors(e.a,za),Ao.subVectors(e.b,za),Ro.subVectors(e.c,za),Jr.subVectors(Ao,To),jr.subVectors(Ro,Ao),Ns.subVectors(To,Ro);let t=[0,-Jr.z,Jr.y,0,-jr.z,jr.y,0,-Ns.z,Ns.y,Jr.z,0,-Jr.x,jr.z,0,-jr.x,Ns.z,0,-Ns.x,-Jr.y,Jr.x,0,-jr.y,jr.x,0,-Ns.y,Ns.x,0];return!If(t,To,Ao,Ro,xl)||(t=[1,0,0,0,1,0,0,0,1],!If(t,To,Ao,Ro,xl))?!1:(vl.crossVectors(Jr,jr),t=[vl.x,vl.y,vl.z],If(t,To,Ao,Ro,xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_r=[new k,new k,new k,new k,new k,new k,new k,new k],Wi=new k,gl=new Sn,To=new k,Ao=new k,Ro=new k,Jr=new k,jr=new k,Ns=new k,za=new k,xl=new k,vl=new k,Bs=new k;function If(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Bs.fromArray(n,s);let a=r.x*Math.abs(Bs.x)+r.y*Math.abs(Bs.y)+r.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var px=new Sn,Ha=new k,Pf=new k,Jt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):px.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Pf)),this.expandByPoint(Ha.copy(e.center).sub(Pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mr=new k,Lf=new k,yl=new k,Qr=new k,Df=new k,bl=new k,Ff=new k,oc=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Lf.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Lf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Qr.dot(this.direction),c=-Qr.dot(yl),l=Qr.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Lf).addScaledVector(yl,d),f}intersectSphere(e,t){Mr.subVectors(e.center,this.origin);let i=Mr.dot(this.direction),r=Mr.dot(Mr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,r,s){Df.subVectors(t,e),bl.subVectors(i,e),Ff.crossVectors(Df,bl);let o=this.direction.dot(Ff),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qr.subVectors(this.origin,e);let c=a*this.direction.dot(bl.crossVectors(Qr,bl));if(c<0)return null;let l=a*this.direction.dot(Df.cross(Qr));if(l<0||c+l>o)return null;let h=-a*Qr.dot(Ff);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,x,m)}set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Co.setFromMatrixColumn(e,0).length(),s=1/Co.setFromMatrixColumn(e,1).length(),o=1/Co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,gx)}lookAt(e,t,i){let r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),es.crossVectors(i,gi),es.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),es.crossVectors(i,gi)),es.normalize(),_l.crossVectors(gi,es),r[0]=es.x,r[4]=_l.x,r[8]=gi.x,r[1]=es.y,r[5]=_l.y,r[9]=gi.y,r[2]=es.z,r[6]=_l.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],y=i[7],v=i[11],b=i[15],M=r[0],T=r[4],S=r[8],E=r[12],w=r[1],A=r[5],R=r[9],P=r[13],I=r[2],D=r[6],N=r[10],O=r[14],F=r[3],X=r[7],B=r[11],V=r[15];return s[0]=o*M+a*w+c*I+l*F,s[4]=o*T+a*A+c*D+l*X,s[8]=o*S+a*R+c*N+l*B,s[12]=o*E+a*P+c*O+l*V,s[1]=h*M+u*w+d*I+f*F,s[5]=h*T+u*A+d*D+f*X,s[9]=h*S+u*R+d*N+f*B,s[13]=h*E+u*P+d*O+f*V,s[2]=g*M+x*w+m*I+p*F,s[6]=g*T+x*A+m*D+p*X,s[10]=g*S+x*R+m*N+p*B,s[14]=g*E+x*P+m*O+p*V,s[3]=_*M+y*w+v*I+b*F,s[7]=_*T+y*A+v*D+b*X,s[11]=_*S+y*R+v*N+b*B,s[15]=_*E+y*P+v*O+b*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*f-i*c*f)+x*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+t*l*u-t*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+p*(-r*a*h-t*c*u+t*a*d+r*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*x*l-g*u*l+g*a*f-o*x*f-h*a*p+o*u*p,b=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,M=t*_+i*y+r*v+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=_*T,e[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*p-i*d*p)*T,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*T,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*f-i*c*f)*T,e[4]=y*T,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*T,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*T,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*f+t*c*f)*T,e[8]=v*T,e[9]=(g*u*s-h*x*s-g*i*f+t*x*f+h*i*p-t*u*p)*T,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*p+t*a*p)*T,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*f-t*a*f)*T,e[12]=b*T,e[13]=(h*x*r-g*u*r+g*i*d-t*x*d-h*i*m+t*u*m)*T,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*T,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,_=c*l,y=c*h,v=c*u,b=i.x,M=i.y,T=i.z;return r[0]=(1-(x+p))*b,r[1]=(f+v)*b,r[2]=(g-y)*b,r[3]=0,r[4]=(f-v)*M,r[5]=(1-(d+p))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(g+y)*T,r[9]=(m-_)*T,r[10]=(1-(d+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Co.set(r[0],r[1],r[2]).length(),o=Co.set(r[4],r[5],r[6]).length(),a=Co.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qi.copy(this);let l=1/s,h=1/o,u=1/a;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,t.setFromRotationMatrix(qi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Pi,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Pi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===tc)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Pi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===tc)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Co=new k,qi=new Oe,mx=new k(0,0,0),gx=new k(1,1,1),es=new k,_l=new k,gi=new k,f0=new Oe,d0=new Ct,sn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return f0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(f0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return d0.setFromEuler(this),this.setFromQuaternion(d0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var ac=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xx=0,p0=new k,Io=new Ct,wr=new Oe,Ml=new k,Va=new k,vx=new k,yx=new Ct,m0=new k(1,0,0),g0=new k(0,1,0),x0=new k(0,0,1),v0={type:"added"},bx={type:"removed"},Po={type:"childadded",child:null},Uf={type:"childremoved",child:null},hn=class n extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new sn,i=new Ct,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ct}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.multiply(Io),this}rotateOnWorldAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.premultiply(Io),this}rotateX(e){return this.rotateOnAxis(m0,e)}rotateY(e){return this.rotateOnAxis(g0,e)}rotateZ(e){return this.rotateOnAxis(x0,e)}translateOnAxis(e,t){return p0.copy(e).applyQuaternion(this.quaternion),this.position.add(p0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(m0,e)}translateY(e){return this.translateOnAxis(g0,e)}translateZ(e){return this.translateOnAxis(x0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ml.copy(e):Ml.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Va,Ml,this.up):wr.lookAt(Ml,Va,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Io.setFromRotationMatrix(wr),this.quaternion.premultiply(Io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(v0),Po.child=e,this.dispatchEvent(Po),Po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bx),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(v0),Po.child=e,this.dispatchEvent(Po),Po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,yx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};hn.DEFAULT_UP=new k(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new k,Er=new k,Nf=new k,Sr=new k,Lo=new k,Do=new k,y0=new k,Bf=new k,kf=new k,Of=new k,zf=new Ze,Hf=new Ze,Vf=new Ze,is=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Xi.subVectors(e,t),r.cross(Xi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Xi.subVectors(r,t),Er.subVectors(i,t),Nf.subVectors(e,t);let o=Xi.dot(Xi),a=Xi.dot(Er),c=Xi.dot(Nf),l=Er.dot(Er),h=Er.dot(Nf),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Sr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Sr.x),c.addScaledVector(o,Sr.y),c.addScaledVector(a,Sr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return zf.setScalar(0),Hf.setScalar(0),Vf.setScalar(0),zf.fromBufferAttribute(e,t),Hf.fromBufferAttribute(e,i),Vf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zf,s.x),o.addScaledVector(Hf,s.y),o.addScaledVector(Vf,s.z),o}static isFrontFacing(e,t,i,r){return Xi.subVectors(i,t),Er.subVectors(e,t),Xi.cross(Er).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),Xi.cross(Er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Lo.subVectors(r,i),Do.subVectors(s,i),Bf.subVectors(e,i);let c=Lo.dot(Bf),l=Do.dot(Bf);if(c<=0&&l<=0)return t.copy(i);kf.subVectors(e,r);let h=Lo.dot(kf),u=Do.dot(kf);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Lo,o);Of.subVectors(e,s);let f=Lo.dot(Of),g=Do.dot(Of);if(g>=0&&f<=g)return t.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Do,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return y0.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(y0,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Lo,o).addScaledVector(Do,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},wl={h:0,s:0,l:0};function Gf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=Rd(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Gf(o,s,e+1/3),this.g=Gf(o,s,e),this.b=Gf(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=Em[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return gt.workingToColorSpace(kn.copy(this),e),Math.round(ht(kn.r*255,0,255))*65536+Math.round(ht(kn.g*255,0,255))*256+Math.round(ht(kn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(kn.copy(this),t);let i=kn.r,r=kn.g,s=kn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=rn){gt.workingToColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,r=kn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(wl);let i=Ka(ts.h,wl.h,t),r=Ka(ts.s,wl.s,t),s=Ka(ts.l,wl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new De;De.NAMES=Em;var _x=0,Ir=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=Rr,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==Ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==od&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},An=class extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new k,El=new Me,Mx=0,rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ad,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ko(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ko(t,this.array)),t}setX(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ko(t,this.array)),t}setY(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ko(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ko(t,this.array)),t}setW(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),r=qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),r=qn(r,this.array),s=qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ad&&(e.usage=this.usage),e}};var Wo=class extends rt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var cc=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var lc=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},wx=0,Ci=new Oe,Wf=new hn,Fo=new k,xi=new Sn,Ga=new Sn,yn=new k,$e=class n extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cd(e)?lc:cc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,i){return Ci.makeTranslation(e,t,i),this.applyMatrix4(Ci),this}scale(e,t,i){return Ci.makeScale(e,t,i),this.applyMatrix4(Ci),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xi.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ga.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(xi.min,Ga.min),xi.expandByPoint(yn),yn.addVectors(xi.max,Ga.max),xi.expandByPoint(yn)):(xi.expandByPoint(Ga.min),xi.expandByPoint(Ga.max))}xi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yn.fromBufferAttribute(a,l),c&&(Fo.fromBufferAttribute(e,l),yn.add(Fo)),r=Math.max(r,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new k,c[S]=new k;let l=new k,h=new k,u=new k,d=new Me,f=new Me,g=new Me,x=new k,m=new k;function p(S,E,w){l.fromBufferAttribute(i,S),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),d.fromBufferAttribute(s,S),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[S].add(x),a[E].add(x),a[w].add(x),c[S].add(m),c[E].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,E=_.length;S<E;++S){let w=_[S],A=w.start,R=w.count;for(let P=A,I=A+R;P<I;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new k,v=new k,b=new k,M=new k;function T(S){b.fromBufferAttribute(r,S),M.copy(b);let E=a[S];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),v.crossVectors(M,E);let A=v.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,A)}for(let S=0,E=_.length;S<E;++S){let w=_[S],A=w.start,R=w.count;for(let P=A,I=A+R;P<I;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new k,s=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new rt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},b0=new Oe,ks=new oc,Sl=new Jt,_0=new k,Tl=new k,Al=new k,Rl=new k,qf=new k,Cl=new k,M0=new k,Il=new k,Ve=class extends hn{constructor(e=new $e,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Cl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(qf.fromBufferAttribute(u,e),o?Cl.addScaledVector(qf,h):Cl.addScaledVector(qf.sub(t),h))}t.add(Cl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),ks.copy(e.ray).recast(e.near),!(Sl.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Sl,_0)===null||ks.origin.distanceToSquared(_0)>(e.far-e.near)**2))&&(b0.copy(s).invert(),ks.copy(e.ray).applyMatrix4(b0),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,b=y;v<b;v+=3){let M=a.getX(v),T=a.getX(v+1),S=a.getX(v+2);r=Pl(this,p,e,i,l,h,u,M,T,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=Pl(this,o,e,i,l,h,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,b=y;v<b;v+=3){let M=v,T=v+1,S=v+2;r=Pl(this,p,e,i,l,h,u,M,T,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=Pl(this,o,e,i,l,h,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ex(n,e,t,i,r,s,o,a){let c;if(e.side===un?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ar,a),c===null)return null;Il.copy(a),Il.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Il);return l<t.near||l>t.far?null:{distance:l,point:Il.clone(),object:n}}function Pl(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Tl),n.getVertexPosition(c,Al),n.getVertexPosition(l,Rl);let h=Ex(n,e,t,i,Tl,Al,Rl,M0);if(h){let u=new k;is.getBarycoord(M0,Tl,Al,Rl,u),r&&(h.uv=is.getInterpolatedAttribute(r,a,c,l,u,new Me)),s&&(h.uv1=is.getInterpolatedAttribute(s,a,c,l,u,new Me)),o&&(h.normal=is.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};is.getNormal(Tl,Al,Rl,d.normal),h.face=d,h.barycoord=u}return h}var dt=class n extends $e{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(x,m,p,_,y,v,b,M,T,S,E){let w=v/T,A=b/S,R=v/2,P=b/2,I=M/2,D=T+1,N=S+1,O=0,F=0,X=new k;for(let B=0;B<N;B++){let V=B*A-P;for(let ce=0;ce<D;ce++){let W=ce*w-R;X[x]=W*_,X[m]=V*y,X[p]=I,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(ce/T),u.push(1-B/S),O+=1}}for(let B=0;B<S;B++)for(let V=0;V<T;V++){let ce=d+V+D*B,W=d+V+D*(B+1),H=d+(V+1)+D*(B+1),te=d+(V+1)+D*B;c.push(ce,W,te),c.push(W,H,te),F+=6}a.addGroup(f,F,E),f+=F,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function to(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=to(n[t]);for(let r in i)e[r]=i[r]}return e}function Sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Id(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var uu={clone:to,merge:Hn},Tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tx,this.fragmentShader=Ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=to(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Pr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new k,w0=new Me,E0=new Me,Kt=class extends Pr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,w0,E0),t.subVectors(E0,w0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uo=-90,No=1,Zl=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Uo,No,e,t);r.layers=this.layers,this.add(r);let s=new Kt(Uo,No,e,t);s.layers=this.layers,this.add(s);let o=new Kt(Uo,No,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Uo,No,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Uo,No,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Uo,No,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===tc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},hc=class extends Yn{constructor(e=[],t=js,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$l=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dt(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:to(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:bi});s.uniforms.tEquirect.value=t;let o=new Ve(r,s),a=t.minFilter;return t.minFilter===At&&(t.minFilter=St),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ft=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Yi=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var S0=new k,T0=new Ze,A0=new Ze,Cx=new k,R0=new Oe,Ll=new k,Xf=new Jt,C0=new Oe,Yf=new oc,uc=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nd,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ll),this.boundingBox.expandByPoint(Ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ll),this.boundingSphere.expandByPoint(Ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xf.copy(this.boundingSphere),Xf.applyMatrix4(r),e.ray.intersectsSphere(Xf)!==!1&&(C0.copy(r).invert(),Yf.copy(e.ray).applyMatrix4(C0),!(this.boundingBox!==null&&Yf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;T0.fromBufferAttribute(r.attributes.skinIndex,e),A0.fromBufferAttribute(r.attributes.skinWeight,e),S0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=A0.getComponent(s);if(o!==0){let a=T0.getComponent(s);R0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Cx.copy(S0).applyMatrix4(R0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Xo=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wt=class extends Yn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Tn,h=Tn,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},I0=new Oe,Ix=new Oe,fc=class n{constructor(e=[],t=[]){this.uuid=fs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Oe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Ix;I0.multiplyMatrices(a,t[s]),I0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wt(t,e,e,Xn,ii);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Xo),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},os=class extends rt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bo=new Oe,P0=new Oe,Dl=[],L0=new Sn,Px=new Oe,Wa=new Ve,qa=new Jt,Di=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Px)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bo),L0.copy(e.boundingBox).applyMatrix4(Bo),this.boundingBox.union(L0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bo),qa.copy(e.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bo),P0.multiplyMatrices(i,Bo),Wa.matrixWorld=P0,Wa.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){let c=Dl[o];c.instanceId=s,c.object=this,t.push(c)}Dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wt(new Float32Array(r*this.count),r,this.count,Dh,ii));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zf=new k,Lx=new k,Dx=new ct,Ii=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Zf.subVectors(i,t).cross(Lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dx.getNormalMatrix(e),r=this.coplanarPoint(Zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Jt,Fx=new Me(.5,.5),Fl=new k,sr=class{constructor(e=new Ii,t=new Ii,i=new Ii,r=new Ii,s=new Ii,o=new Ii){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(l-o,f-h,p-g,b-_).normalize(),r[1].setComponents(l+o,f+h,p+g,b+_).normalize(),r[2].setComponents(l+a,f+u,p+x,b+y).normalize(),r[3].setComponents(l-a,f-u,p-x,b-y).normalize(),i)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,f-d,p-m,b-v).normalize();else if(r[4].setComponents(l-c,f-d,p-m,b-v).normalize(),t===Pi)r[5].setComponents(l+c,f+d,p+m,b+v).normalize();else if(t===tc)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=Fx.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Fl.x=r.normal.x>0?e.max.x:e.min.x,Fl.y=r.normal.y>0?e.max.y:e.min.y,Fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ir=new Oe,rr=new sr,Kl=class n{constructor(){this.coordinateSystem=Pi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(ir.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),rr.setFromProjectionMatrix(ir,r.coordinateSystem,r.reversedDepth),rr.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(ir.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),rr.setFromProjectionMatrix(ir,r.coordinateSystem,r.reversedDepth),rr.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(ir.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),rr.setFromProjectionMatrix(ir,r.coordinateSystem,r.reversedDepth),rr.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(ir.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),rr.setFromProjectionMatrix(ir,r.coordinateSystem,r.reversedDepth),rr.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(ir.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),rr.setFromProjectionMatrix(ir,r.coordinateSystem,r.reversedDepth),rr.containsPoint(e))return!0}return!1}clone(){return new n}};function $f(n,e){return n-e}function Ux(n,e){return n.z-e.z}function Nx(n,e){return e.z-n.z}var cd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},ni=new Oe,Bx=new De(1,1,1),D0=new sr,kx=new Kl,Ul=new Sn,zs=new Jt,Xa=new k,F0=new k,Ox=new k,Kf=new cd,On=new Ve,Nl=[];function zx(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Hs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var dc=class extends Ve{constructor(e,t,i=t*2,r){super(new $e,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Wt(t,e,e,Xn,ii);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Wt(t,e,e,Cc,Ur);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Wt(t,e,e,Xn,ii);i.colorSpace=gt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new rt(h,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new rt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ni),this.getBoundingBoxAt(s,Ul).applyMatrix4(ni),e.union(Ul)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ni),this.getBoundingSphereAt(s,zs).applyMatrix4(ni),e.union(zs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort($f),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;ni.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Bx.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort($f),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let u=t.getAttribute(h),d=i.getAttribute(h);zx(u,d,c);let f=u.itemSize;for(let g=u.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<f;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(r){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(h+d,c+o.getX(d));for(let d=o.count,f=u;d<f;d++)s.setX(h+d,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,f=s.index,g=f.array,x=e-u;for(let m=h;m<h+d;m++)g[m]=g[m]+x;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,d=s.attributes;for(let f in d){let g=d[f],{array:x,itemSize:m}=g;x.copyWithin(e*m,h*m,(h+u)*m),g.addUpdateRange(e*m,u*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Sn,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(Xa.fromBufferAttribute(a,h))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Jt;this.getBoundingBoxAt(e,Ul),Ul.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let u=l;o&&(u=o.getX(u)),Xa.fromBufferAttribute(a,u),c=Math.max(c,s.center.distanceToSquared(Xa))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort($f);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);Hs(this._multiDrawCounts,r),Hs(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Hs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Hs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Hs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new $e,this._initializeGeometry(s));let o=this.geometry;s.index&&Hs(s.index.array,o.index.array);for(let a in s.attributes)Hs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;On.material=this.material,On.geometry.index=o.index,On.geometry.attributes=o.attributes,On.geometry.boundingBox===null&&(On.geometry.boundingBox=new Sn),On.geometry.boundingSphere===null&&(On.geometry.boundingSphere=new Jt);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=r[l];On.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,On.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,On.geometry.boundingBox),this.getBoundingSphereAt(l,On.geometry.boundingSphere),On.raycast(e,Nl);for(let u=0,d=Nl.length;u<d;u++){let f=Nl[u];f.object=this,f.batchId=a,t.push(f)}Nl.length=0}On.material=null,On.geometry.index=null,On.geometry.attributes={},On.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,g=f.image.data,x=i.isArrayCamera?kx:D0;d&&!i.isArrayCamera&&(ni.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),D0.setFromProjectionMatrix(ni,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){ni.copy(this.matrixWorld).invert(),Xa.setFromMatrixPosition(i.matrixWorld).applyMatrix4(ni),F0.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(ni);for(let y=0,v=c.length;y<v;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,ni),this.getBoundingSphereAt(b,zs).applyMatrix4(ni);let M=!1;if(d&&(M=!x.intersectsSphere(zs,i)),!M){let T=u[b],S=Ox.subVectors(zs.center,Xa).dot(F0);Kf.push(T.start,T.count,S,y)}}let p=Kf.list,_=this.customSort;_===null?p.sort(s.transparent?Nx:Ux):_.call(this,p,i);for(let y=0,v=p.length;y<v;y++){let b=p[y];l[m]=b.start*a,h[m]=b.count,g[m]=b.index,m++}Kf.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,v=!1;if(d&&(this.getMatrixAt(p,ni),this.getBoundingSphereAt(y,zs).applyMatrix4(ni),v=!x.intersectsSphere(zs,i)),!v){let b=u[y];l[m]=b.start*a,h[m]=b.count,g[m]=p,m++}}f.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var Zi=class extends Yn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pc=class extends Yn{constructor(e,t,i=Ur,r,s,o,a=Tn,c=Tn,l,h=zo,u=1){if(h!==zo&&h!==ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mc=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gc=class n extends $e{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+s,x=r+1,m=new k,p=new k;for(let _=0;_<=g;_++){let y=0,v=0,b=0,M=0;if(_<=i){let E=_/i,w=E*Math.PI/2;v=-h-e*Math.cos(w),b=e*Math.sin(w),M=-e*Math.cos(w),y=E*u}else if(_<=i+s){let E=(_-i)/s;v=-h+E*t,b=e,M=0,y=u+E*d}else{let E=(_-i-s)/i,w=E*Math.PI/2;v=h+e*Math.sin(w),b=e*Math.cos(w),M=e*Math.sin(w),y=u+d+E*u}let T=Math.max(0,Math.min(1,y/f)),S=0;_===0?S=.5/r:_===g&&(S=-.5/r);for(let E=0;E<=r;E++){let w=E/r,A=w*Math.PI*2,R=Math.sin(A),P=Math.cos(A);p.x=-b*P,p.y=v,p.z=b*R,a.push(p.x,p.y,p.z),m.set(-b*P,M,b*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+S,T)}if(_>0){let E=(_-1)*x;for(let w=0;w<r;w++){let A=E+w,R=E+w+1,P=_*x+w,I=_*x+w+1;o.push(A,R,P),o.push(R,I,P)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$i=class n extends $e{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new k,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends $e{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function _(){let v=new k,b=new k,M=0,T=(t-e)/i;for(let S=0;S<=s;S++){let E=[],w=S/s,A=w*(t-e)+e;for(let R=0;R<=r;R++){let P=R/r,I=P*c+a,D=Math.sin(I),N=Math.cos(I);b.x=A*D,b.y=-w*i+m,b.z=A*N,u.push(b.x,b.y,b.z),v.set(D,T,N).normalize(),d.push(v.x,v.y,v.z),f.push(P,1-w),E.push(g++)}x.push(E)}for(let S=0;S<r;S++)for(let E=0;E<s;E++){let w=x[E][S],A=x[E+1][S],R=x[E+1][S+1],P=x[E][S+1];(e>0||E!==0)&&(h.push(w,A,P),M+=3),(t>0||E!==s-1)&&(h.push(A,R,P),M+=3)}l.addGroup(p,M,0),p+=M}function y(v){let b=g,M=new Me,T=new k,S=0,E=v===!0?e:t,w=v===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let A=g;for(let R=0;R<=r;R++){let I=R/r*c+a,D=Math.cos(I),N=Math.sin(I);T.x=E*N,T.y=m*w,T.z=E*D,u.push(T.x,T.y,T.z),d.push(0,w,0),M.x=D*.5+.5,M.y=N*.5*w+.5,f.push(M.x,M.y),g++}for(let R=0;R<r;R++){let P=b+R,I=A+R;v===!0?h.push(I,I+1,P):h.push(I+1,I,P),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jl=class n extends $e{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new k,v=new k,b=new k;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],v),f(t[M+2],b),c(y,v,b,_)}function c(_,y,v,b){let M=b+1,T=[];for(let S=0;S<=M;S++){T[S]=[];let E=_.clone().lerp(v,S/M),w=y.clone().lerp(v,S/M),A=M-S;for(let R=0;R<=A;R++)R===0&&S===M?T[S][R]=E:T[S][R]=E.clone().lerp(w,R/A)}for(let S=0;S<M;S++)for(let E=0;E<2*(M-S)-1;E++){let w=Math.floor(E/2);E%2===0?(d(T[S][w+1]),d(T[S+1][w]),d(T[S][w])):(d(T[S][w+1]),d(T[S+1][w+1]),d(T[S+1][w]))}}function l(_){let y=new k;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new k;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],M=Math.max(y,v,b),T=Math.min(y,v,b);M>.9&&T<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new k,y=new k,v=new k,b=new k,M=new Me,T=new Me,S=new Me;for(let E=0,w=0;E<s.length;E+=9,w+=6){_.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),S.set(o[w+4],o[w+5]),b.copy(_).add(y).add(v).divideScalar(3);let A=m(b);x(M,w+0,_,A),x(T,w+2,y,A),x(S,w+4,v,A)}}function x(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Me:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],s=[],o=[],a=new k,c=new Oe;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ht(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ht(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yo=class extends Zn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zo=class extends Yo{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Bl=new k,Jf=new Pd,jf=new Pd,Qf=new Pd,ri=class extends Zn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Bl.subVectors(r[0],r[1]).add(r[0]),l=Bl);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Bl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Bl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Jf.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),jf.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Qf.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Jf.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),jf.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qf.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Jf.calc(c),jf.calc(c),Qf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function U0(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function Hx(n,e){let t=1-n;return t*t*e}function Vx(n,e){return 2*(1-n)*n*e}function Gx(n,e){return n*n*e}function Ja(n,e,t,i){return Hx(n,e)+Vx(n,t)+Gx(n,i)}function Wx(n,e){let t=1-n;return t*t*t*e}function qx(n,e){let t=1-n;return 3*t*t*n*e}function Xx(n,e){return 3*(1-n)*n*n*e}function Yx(n,e){return n*n*n*e}function ja(n,e,t,i,r){return Wx(n,e)+qx(n,t)+Xx(n,i)+Yx(n,r)}var xc=class extends Zn{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ja(e,r.x,s.x,o.x,a.x),ja(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jl=class extends Zn{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ja(e,r.x,s.x,o.x,a.x),ja(e,r.y,s.y,o.y,a.y),ja(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends Zn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends Zn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Zn{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ja(e,r.x,s.x,o.x),Ja(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Zn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ja(e,r.x,s.x,o.x),Ja(e,r.y,s.y,o.y),Ja(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(U0(a,c.x,l.x,h.x,u.x),U0(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},eh=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:ri,CubicBezierCurve:xc,CubicBezierCurve3:jl,EllipseCurve:Yo,LineCurve:vc,LineCurve3:Ql,QuadraticBezierCurve:yc,QuadraticBezierCurve3:bc,SplineCurve:qs}),th=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new eh[r.type]().fromJSON(r))}return this}},zn=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new vc(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new yc(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new xc(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new qs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Yo(e,t,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_t=class extends zn{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new zn().fromJSON(r))}return this}};function Zx(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Sm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Qx(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let f=n[d],g=n[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return _c(s,o,t,a,c,l,0),o}function Sm(n,e,t,i,r){let s;if(r===hv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=N0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=N0(o/i|0,n[o],n[o+1],s);return s&&$o(s,s.next)&&(wc(s),s=s.next),s}function Xs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($o(t,t.next)||Gt(t.prev,t,t.next)===0)){if(wc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _c(n,e,t,i,r,s,o){if(!n)return;!o&&s&&rv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?Kx(n,i,r,s):$x(n)){e.push(c.i,n.i,l.i),wc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Jx(Xs(n),e),_c(n,e,t,i,r,s,2)):o===2&&jx(n,e,t,i,r,s):_c(Xs(n),e,t,i,r,s,1);break}}}function $x(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Za(r,a,s,c,o,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kx(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Gt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=ld(f,g,e,t,i),_=ld(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Za(a,h,c,u,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Za(a,h,c,u,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Za(a,h,c,u,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Za(a,h,c,u,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Jx(n,e){let t=n;do{let i=t.prev,r=t.next.next;!$o(i,r)&&Am(i,t,t.next,r)&&Mc(i,r)&&Mc(r,i)&&(e.push(i.i,t.i,r.i),wc(t),wc(t.next),t=n=r),t=t.next}while(t!==n);return Xs(t)}function jx(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&av(o,a)){let c=Rm(o,a);o=Xs(o,o.next),c=Xs(c,c.next),_c(o,e,t,i,r,s,0),_c(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Qx(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Sm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(ov(l))}r.sort(ev);for(let s=0;s<r.length;s++)t=tv(r[s],t);return t}function ev(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function tv(n,e){let t=nv(n,e);if(!t)return e;let i=Rm(t,n);return Xs(i,i.next),Xs(t,t.next)}function nv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if($o(n,t))return t;do{if($o(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Tm(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);Mc(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&iv(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function iv(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function rv(n,e,t,i){let r=n;do r.z===0&&(r.z=ld(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,sv(r)}function sv(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function ld(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ov(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Tm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Za(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Tm(n,e,t,i,r,s,o,a)}function av(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!cv(n,e)&&(Mc(n,e)&&Mc(e,n)&&lv(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||$o(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $o(n,e){return n.x===e.x&&n.y===e.y}function Am(n,e,t,i){let r=Ol(Gt(n,e,t)),s=Ol(Gt(n,e,i)),o=Ol(Gt(t,i,n)),a=Ol(Gt(t,i,e));return!!(r!==s&&o!==a||r===0&&kl(n,t,e)||s===0&&kl(n,i,e)||o===0&&kl(t,n,i)||a===0&&kl(t,e,i))}function kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ol(n){return n>0?1:n<0?-1:0}function cv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Am(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Mc(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function lv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rm(n,e){let t=hd(n.i,n.x,n.y),i=hd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function N0(n,e,t,i){let r=hd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function wc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var ud=class{static triangulate(e,t,i=2){return Zx(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];B0(e),k0(i,e);let o=e.length;t.forEach(B0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,k0(i,t[c]);let a=ud.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function B0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function k0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Rn=class n extends $e{constructor(e=new _t([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:uv,y,v=!1,b,M,T,S;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,b=p.computeFrenetFrames(h,!1),M=new k,T=new k,S=new k),d||(m=0,f=0,g=0,x=0);let E=a.extractPoints(l),w=E.shape,A=E.holes;if(!Li.isClockWise(w)){w=w.reverse();for(let K=0,q=A.length;K<q;K++){let Q=A[K];Li.isClockWise(Q)&&(A[K]=Q.reverse())}}function P(K){let Q=10000000000000001e-36,Y=K[0];for(let re=1;re<=K.length;re++){let ne=re%K.length,oe=K[ne],ue=oe.x-Y.x,xe=oe.y-Y.y,L=ue*ue+xe*xe,C=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(Y.x),Math.abs(Y.y)),G=Q*C*C;if(L<=G){K.splice(ne,1),re--;continue}Y=oe}}P(w),A.forEach(P);let I=A.length,D=w;for(let K=0;K<I;K++){let q=A[K];w=w.concat(q)}function N(K,q,Q){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(q,Q)}let O=w.length;function F(K,q,Q){let Y,re,ne,oe=K.x-q.x,ue=K.y-q.y,xe=Q.x-K.x,L=Q.y-K.y,C=oe*oe+ue*ue,G=oe*L-ue*xe;if(Math.abs(G)>Number.EPSILON){let J=Math.sqrt(C),le=Math.sqrt(xe*xe+L*L),Z=q.x-ue/J,fe=q.y+oe/J,he=Q.x-L/le,ae=Q.y+xe/le,se=((he-Z)*L-(ae-fe)*xe)/(oe*L-ue*xe);Y=Z+oe*se-K.x,re=fe+ue*se-K.y;let ee=Y*Y+re*re;if(ee<=2)return new Me(Y,re);ne=Math.sqrt(ee/2)}else{let J=!1;oe>Number.EPSILON?xe>Number.EPSILON&&(J=!0):oe<-Number.EPSILON?xe<-Number.EPSILON&&(J=!0):Math.sign(ue)===Math.sign(L)&&(J=!0),J?(Y=-ue,re=oe,ne=Math.sqrt(C)):(Y=oe,re=ue,ne=Math.sqrt(C/2))}return new Me(Y/ne,re/ne)}let X=[];for(let K=0,q=D.length,Q=q-1,Y=K+1;K<q;K++,Q++,Y++)Q===q&&(Q=0),Y===q&&(Y=0),X[K]=F(D[K],D[Q],D[Y]);let B=[],V,ce=X.concat();for(let K=0,q=I;K<q;K++){let Q=A[K];V=[];for(let Y=0,re=Q.length,ne=re-1,oe=Y+1;Y<re;Y++,ne++,oe++)ne===re&&(ne=0),oe===re&&(oe=0),V[Y]=F(Q[Y],Q[ne],Q[oe]);B.push(V),ce=ce.concat(V)}let W;if(m===0)W=Li.triangulateShape(D,A);else{let K=[],q=[];for(let Q=0;Q<m;Q++){let Y=Q/m,re=f*Math.cos(Y*Math.PI/2),ne=g*Math.sin(Y*Math.PI/2)+x;for(let oe=0,ue=D.length;oe<ue;oe++){let xe=N(D[oe],X[oe],ne);Ee(xe.x,xe.y,-re),Y===0&&K.push(xe)}for(let oe=0,ue=I;oe<ue;oe++){let xe=A[oe];V=B[oe];let L=[];for(let C=0,G=xe.length;C<G;C++){let J=N(xe[C],V[C],ne);Ee(J.x,J.y,-re),Y===0&&L.push(J)}Y===0&&q.push(L)}}W=Li.triangulateShape(K,q)}let H=W.length,te=g+x;for(let K=0;K<O;K++){let q=d?N(w[K],ce[K],te):w[K];v?(T.copy(b.normals[0]).multiplyScalar(q.x),M.copy(b.binormals[0]).multiplyScalar(q.y),S.copy(y[0]).add(T).add(M),Ee(S.x,S.y,S.z)):Ee(q.x,q.y,0)}for(let K=1;K<=h;K++)for(let q=0;q<O;q++){let Q=d?N(w[q],ce[q],te):w[q];v?(T.copy(b.normals[K]).multiplyScalar(Q.x),M.copy(b.binormals[K]).multiplyScalar(Q.y),S.copy(y[K]).add(T).add(M),Ee(S.x,S.y,S.z)):Ee(Q.x,Q.y,u/h*K)}for(let K=m-1;K>=0;K--){let q=K/m,Q=f*Math.cos(q*Math.PI/2),Y=g*Math.sin(q*Math.PI/2)+x;for(let re=0,ne=D.length;re<ne;re++){let oe=N(D[re],X[re],Y);Ee(oe.x,oe.y,u+Q)}for(let re=0,ne=A.length;re<ne;re++){let oe=A[re];V=B[re];for(let ue=0,xe=oe.length;ue<xe;ue++){let L=N(oe[ue],V[ue],Y);v?Ee(L.x,L.y+y[h-1].y,y[h-1].x+Q):Ee(L.x,L.y,u+Q)}}}$(),j();function $(){let K=r.length/3;if(d){let q=0,Q=O*q;for(let Y=0;Y<H;Y++){let re=W[Y];ye(re[2]+Q,re[1]+Q,re[0]+Q)}q=h+m*2,Q=O*q;for(let Y=0;Y<H;Y++){let re=W[Y];ye(re[0]+Q,re[1]+Q,re[2]+Q)}}else{for(let q=0;q<H;q++){let Q=W[q];ye(Q[2],Q[1],Q[0])}for(let q=0;q<H;q++){let Q=W[q];ye(Q[0]+O*h,Q[1]+O*h,Q[2]+O*h)}}i.addGroup(K,r.length/3-K,0)}function j(){let K=r.length/3,q=0;ge(D,q),q+=D.length;for(let Q=0,Y=A.length;Q<Y;Q++){let re=A[Q];ge(re,q),q+=re.length}i.addGroup(K,r.length/3-K,1)}function ge(K,q){let Q=K.length;for(;--Q>=0;){let Y=Q,re=Q-1;re<0&&(re=K.length-1);for(let ne=0,oe=h+m*2;ne<oe;ne++){let ue=O*ne,xe=O*(ne+1),L=q+Y+ue,C=q+re+ue,G=q+re+xe,J=q+Y+xe;Re(L,C,G,J)}}}function Ee(K,q,Q){c.push(K),c.push(q),c.push(Q)}function ye(K,q,Q){Fe(K),Fe(q),Fe(Q);let Y=r.length/3,re=_.generateTopUV(i,r,Y-3,Y-2,Y-1);U(re[0]),U(re[1]),U(re[2])}function Re(K,q,Q,Y){Fe(K),Fe(q),Fe(Y),Fe(q),Fe(Q),Fe(Y);let re=r.length/3,ne=_.generateSideWallUV(i,r,re-6,re-3,re-2,re-1);U(ne[0]),U(ne[1]),U(ne[3]),U(ne[1]),U(ne[2]),U(ne[3])}function Fe(K){r.push(c[K*3+0]),r.push(c[K*3+1]),r.push(c[K*3+2])}function U(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return fv(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new eh[r.type]().fromJSON(r)),new n(i,e.options)}},uv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new Me(s,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(d,1-g),new Me(x,1-p)]:[new Me(a,1-c),new Me(h,1-u),new Me(f,1-g),new Me(m,1-p)]}};function fv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Lr=class n extends $e{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new k,d=new Me,f=new k,g=new k,x=new k,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*r,v=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*v,u.y=e[M].y,u.z=e[M].x*b,o.push(u.x,u.y,u.z),d.x=_/t,d.y=M/(e.length-1),a.push(d.x,d.y);let T=c[3*M+0]*v,S=c[3*M+1],E=c[3*M+0]*b;l.push(T,S,E)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,b=v,M=v+e.length,T=v+e.length+1,S=v+1;s.push(b,M,S),s.push(T,S,M)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ec=class n extends Jl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bt=class n extends $e{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<l;y++){let v=y*u-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),b=_+1+l*(p+1),M=_+1+l*p;f.push(y,v,M),f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Dr=class n extends $e{constructor(e=new _t([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function l(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Li.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];Li.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=Li.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];f=f.concat(_)}for(let m=0,p=f.length;m<p;m++){let _=f[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],y=_[0]+u,v=_[1]+u,b=_[2]+u;i.push(y,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return dv(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function dv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var vi=class n extends $e{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,d=new k,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(M+v,1-y),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=h[p][_+1],v=h[p][_],b=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&f.push(y,v,M),(p!==i-1||c<Math.PI)&&f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var as=class n extends $e{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new k,u=new k,d=new k;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,_=(r+1)*f+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ki=class n extends $e{constructor(e=new bc(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Me,h=new k,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),p()}function m(y){h=e.getPointAt(y/t,h);let v=o.normals[y],b=o.binormals[y];for(let M=0;M<=r;M++){let T=M/r*Math.PI*2,S=Math.sin(T),E=-Math.cos(T);c.x=E*v.x+S*b.x,c.y=E*v.y+S*b.y,c.z=E*v.z+S*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let b=(r+1)*(y-1)+(v-1),M=(r+1)*y+(v-1),T=(r+1)*y+v,S=(r+1)*(y-1)+v;g.push(b,M,S),g.push(M,T,S)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)l.x=y/t,l.y=v/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new eh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ut=class extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sc=class extends Ir{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cs=class extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nh=class extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ih=class extends Ys{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case rd:s=e,a=2*t-i;break;case sd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case rd:o=e,c=2*i-t;break;case sd:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+_*o[l+b]+y*o[c+b]+v*o[u+b];return s}},rh=class extends Ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},sh=class extends Ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zl(t,this.TimeBufferType),this.values=zl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zl(e.times,Array),values:zl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case ql:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&pv(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=ql;var ls=class extends yi{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Qa;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}};oh.prototype.ValueTypeName="color";var ah=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}};ah.prototype.ValueTypeName="number";var ch=class extends Ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ct.slerpFlat(s,0,o,l-a,o,l,c);return s}},Tc=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}};Tc.prototype.ValueTypeName="quaternion";Tc.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends yi{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Qa;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}};lh.prototype.ValueTypeName="vector";var hh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cm=new hh,uh=class{constructor(e){this.manager=e!==void 0?e:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends hn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zs=class extends Ko{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ed=new Oe,O0=new k,z0=new k,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;O0.setFromMatrixPosition(e.matrixWorld),t.position.copy(O0),z0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z0),t.updateMatrixWorld(),ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var H0=new Oe,Ya=new k,td=new k,fd=class extends fh{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ya.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ya),td.copy(i.position),td.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(td),i.updateMatrixWorld(),r.makeTranslation(-Ya.x,-Ya.y,-Ya.z),H0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(H0,i.coordinateSystem,i.reversedDepth)}},or=class extends Ko{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$s=class extends Pr{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dd=class extends fh{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new dd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dh=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ld="\\[\\]\\.:\\/",mv=new RegExp("["+Ld+"]","g"),Dd="[^"+Ld+"]",gv="[^"+Ld.replace("\\.","")+"]",xv=/((?:WC+[\/:])*)/.source.replace("WC",Dd),vv=/(WCOD+)?/.source.replace("WCOD",gv),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),_v=new RegExp("^"+xv+vv+yv+bv+"$"),Mv=["material","materials","bones","map"],pd=class{constructor(e,t,i){let r=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(e){let t=_v.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Mv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=pd;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xE=new Float32Array(1);function Fd(n,e,t,i){let r=wv(i);switch(t){case Ed:return n*e;case Dh:return n*e/r.components*r.byteLength;case Cc:return n*e/r.components*r.byteLength;case us:return n*e*2/r.components*r.byteLength;case Fh:return n*e*2/r.components*r.byteLength;case Sd:return n*e*3/r.components*r.byteLength;case Xn:return n*e*4/r.components*r.byteLength;case Uh:return n*e*4/r.components*r.byteLength;case Ic:case Pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:case Oh:return Math.max(n,16)*Math.max(e,8)/4;case Nh:case kh:return Math.max(n,8)*Math.max(e,8)/2;case zh:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $h:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case iu:case ru:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ou:case au:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cu:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wv(n){switch(n){case _i:case bd:return{byteLength:1,components:1};case Qo:case _d:case cr:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case Ur:case Ih:case ii:return{byteLength:4,components:1};case Md:case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Iv(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ov=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ey=`#define PI 3.141592653589793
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
} // validated`,ty=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ny=`vec3 transformedNormal = objectNormal;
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
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,my=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,My=`uniform bool receiveShadow;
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
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ry=`PhysicalMaterial material;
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
#endif`,Cy=`struct PhysicalMaterial {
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
}`,Iy=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,Hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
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
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,e3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m3=`float getShadowMask() {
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
}`,g3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x3=`#ifdef USE_SKINNING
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
#endif`,v3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y3=`#ifdef USE_SKINNING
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
#endif`,b3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E3=`#ifdef USE_TRANSMISSION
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
#endif`,S3=`#ifdef USE_TRANSMISSION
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
#endif`,T3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P3=`uniform sampler2D t2D;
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
}`,L3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N3=`#include <common>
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
}`,B3=`#if DEPTH_PACKING == 3200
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
}`,k3=`#define DISTANCE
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
}`,O3=`#define DISTANCE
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
}`,z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V3=`uniform float scale;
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
}`,G3=`uniform vec3 diffuse;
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
}`,W3=`#include <common>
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
}`,q3=`uniform vec3 diffuse;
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
}`,X3=`#define LAMBERT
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
}`,Y3=`#define LAMBERT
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
}`,Z3=`#define MATCAP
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
}`,$3=`#define MATCAP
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
}`,K3=`#define NORMAL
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
}`,J3=`#define NORMAL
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
}`,j3=`#define PHONG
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
}`,Q3=`#define PHONG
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
}`,eb=`#define STANDARD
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
}`,tb=`#define STANDARD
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
}`,nb=`#define TOON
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
}`,ib=`#define TOON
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
}`,rb=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,cb=`uniform float rotation;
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
}`,lb=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Pv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Fv,alphatest_fragment:Uv,alphatest_pars_fragment:Nv,aomap_fragment:Bv,aomap_pars_fragment:kv,batching_pars_vertex:Ov,batching_vertex:zv,begin_vertex:Hv,beginnormal_vertex:Vv,bsdfs:Gv,iridescence_fragment:Wv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:Yv,clipping_planes_pars_vertex:Zv,clipping_planes_vertex:$v,color_fragment:Kv,color_pars_fragment:Jv,color_pars_vertex:jv,color_vertex:Qv,common:ey,cube_uv_reflection_fragment:ty,defaultnormal_vertex:ny,displacementmap_pars_vertex:iy,displacementmap_vertex:ry,emissivemap_fragment:sy,emissivemap_pars_fragment:oy,colorspace_fragment:ay,colorspace_pars_fragment:cy,envmap_fragment:ly,envmap_common_pars_fragment:hy,envmap_pars_fragment:uy,envmap_pars_vertex:fy,envmap_physical_pars_fragment:wy,envmap_vertex:dy,fog_vertex:py,fog_pars_vertex:my,fog_fragment:gy,fog_pars_fragment:xy,gradientmap_pars_fragment:vy,lightmap_pars_fragment:yy,lights_lambert_fragment:by,lights_lambert_pars_fragment:_y,lights_pars_begin:My,lights_toon_fragment:Ey,lights_toon_pars_fragment:Sy,lights_phong_fragment:Ty,lights_phong_pars_fragment:Ay,lights_physical_fragment:Ry,lights_physical_pars_fragment:Cy,lights_fragment_begin:Iy,lights_fragment_maps:Py,lights_fragment_end:Ly,logdepthbuf_fragment:Dy,logdepthbuf_pars_fragment:Fy,logdepthbuf_pars_vertex:Uy,logdepthbuf_vertex:Ny,map_fragment:By,map_pars_fragment:ky,map_particle_fragment:Oy,map_particle_pars_fragment:zy,metalnessmap_fragment:Hy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Gy,morphcolor_vertex:Wy,morphnormal_vertex:qy,morphtarget_pars_vertex:Xy,morphtarget_vertex:Yy,normal_fragment_begin:Zy,normal_fragment_maps:$y,normal_pars_fragment:Ky,normal_pars_vertex:Jy,normal_vertex:jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:e3,clearcoat_normal_fragment_maps:t3,clearcoat_pars_fragment:n3,iridescence_pars_fragment:i3,opaque_fragment:r3,packing:s3,premultiplied_alpha_fragment:o3,project_vertex:a3,dithering_fragment:c3,dithering_pars_fragment:l3,roughnessmap_fragment:h3,roughnessmap_pars_fragment:u3,shadowmap_pars_fragment:f3,shadowmap_pars_vertex:d3,shadowmap_vertex:p3,shadowmask_pars_fragment:m3,skinbase_vertex:g3,skinning_pars_vertex:x3,skinning_vertex:v3,skinnormal_vertex:y3,specularmap_fragment:b3,specularmap_pars_fragment:_3,tonemapping_fragment:M3,tonemapping_pars_fragment:w3,transmission_fragment:E3,transmission_pars_fragment:S3,uv_pars_fragment:T3,uv_pars_vertex:A3,uv_vertex:R3,worldpos_vertex:C3,background_vert:I3,background_frag:P3,backgroundCube_vert:L3,backgroundCube_frag:D3,cube_vert:F3,cube_frag:U3,depth_vert:N3,depth_frag:B3,distanceRGBA_vert:k3,distanceRGBA_frag:O3,equirect_vert:z3,equirect_frag:H3,linedashed_vert:V3,linedashed_frag:G3,meshbasic_vert:W3,meshbasic_frag:q3,meshlambert_vert:X3,meshlambert_frag:Y3,meshmatcap_vert:Z3,meshmatcap_frag:$3,meshnormal_vert:K3,meshnormal_frag:J3,meshphong_vert:j3,meshphong_frag:Q3,meshphysical_vert:eb,meshphysical_frag:tb,meshtoon_vert:nb,meshtoon_frag:ib,points_vert:rb,points_frag:sb,shadow_vert:ob,shadow_frag:ab,sprite_vert:cb,sprite_frag:lb},ze={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},lr={basic:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new De(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Hn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Hn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new De(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Hn([ze.points,ze.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Hn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Hn([ze.common,ze.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Hn([ze.sprite,ze.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Hn([ze.common,ze.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Hn([ze.lights,ze.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};lr.physical={uniforms:Hn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var fu={r:0,b:0,g:0},no=new sn,hb=new Oe;function ub(n,e,t,i,r,s,o){let a=new De(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Ac)?(h===void 0&&(h=new Ve(new dt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:to(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),no.copy(v.backgroundRotation),no.x*=-1,no.y*=-1,no.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(no.y*=-1,no.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(no)),h.material.toneMapped=gt.getTransfer(b.colorSpace)!==wt,(u!==b||d!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ve(new bt(2,2),new xt({name:"BackgroundMaterial",uniforms:to(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=gt.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(fu,Id(n)),i.buffers.color.setClear(fu.r,fu.g,fu.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:_}}function fb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(w,A,R,P,I){let D=!1,N=u(P,R,A);s!==N&&(s=N,l(s.object)),D=f(w,P,R,I),D&&g(w,P,R,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(w,A,R,P),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,A,R){let P=R.wireframe===!0,I=i[w.id];I===void 0&&(I={},i[w.id]=I);let D=I[A.id];D===void 0&&(D={},I[A.id]=D);let N=D[P];return N===void 0&&(N=d(c()),D[P]=N),N}function d(w){let A=[],R=[],P=[];for(let I=0;I<t;I++)A[I]=0,R[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:P,object:w,attributes:{},index:null}}function f(w,A,R,P){let I=s.attributes,D=A.attributes,N=0,O=R.getAttributes();for(let F in O)if(O[F].location>=0){let B=I[F],V=D[F];if(V===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),B===void 0||B.attribute!==V||V&&B.data!==V.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function g(w,A,R,P){let I={},D=A.attributes,N=0,O=R.getAttributes();for(let F in O)if(O[F].location>=0){let B=D[F];B===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));let V={};V.attribute=B,B&&B.data&&(V.data=B.data),I[F]=V,N++}s.attributes=I,s.attributesNum=N,s.index=P}function x(){let w=s.newAttributes;for(let A=0,R=w.length;A<R;A++)w[A]=0}function m(w){p(w,0)}function p(w,A){let R=s.newAttributes,P=s.enabledAttributes,I=s.attributeDivisors;R[w]=1,P[w]===0&&(n.enableVertexAttribArray(w),P[w]=1),I[w]!==A&&(n.vertexAttribDivisor(w,A),I[w]=A)}function _(){let w=s.newAttributes,A=s.enabledAttributes;for(let R=0,P=A.length;R<P;R++)A[R]!==w[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function y(w,A,R,P,I,D,N){N===!0?n.vertexAttribIPointer(w,A,R,I,D):n.vertexAttribPointer(w,A,R,P,I,D)}function v(w,A,R,P){x();let I=P.attributes,D=R.getAttributes(),N=A.defaultAttributeValues;for(let O in D){let F=D[O];if(F.location>=0){let X=I[O];if(X===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let B=X.normalized,V=X.itemSize,ce=e.get(X);if(ce===void 0)continue;let W=ce.buffer,H=ce.type,te=ce.bytesPerElement,$=H===n.INT||H===n.UNSIGNED_INT||X.gpuType===Ih;if(X.isInterleavedBufferAttribute){let j=X.data,ge=j.stride,Ee=X.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<F.locationSize;ye++)p(F.location+ye,j.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<F.locationSize;ye++)m(F.location+ye);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ye=0;ye<F.locationSize;ye++)y(F.location+ye,V/F.locationSize,H,B,ge*te,(Ee+V/F.locationSize*ye)*te,$)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)p(F.location+j,X.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);n.bindBuffer(n.ARRAY_BUFFER,W);for(let j=0;j<F.locationSize;j++)y(F.location+j,V/F.locationSize,H,B,V*te,V/F.locationSize*j*te,$)}}else if(N!==void 0){let B=N[O];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(F.location,B);break;case 3:n.vertexAttrib3fv(F.location,B);break;case 4:n.vertexAttrib4fv(F.location,B);break;default:n.vertexAttrib1fv(F.location,B)}}}}_()}function b(){S();for(let w in i){let A=i[w];for(let R in A){let P=A[R];for(let I in P)h(P[I].object),delete P[I];delete A[R]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let R in A){let P=A[R];for(let I in P)h(P[I].object),delete P[I];delete A[R]}delete i[w.id]}function T(w){for(let A in i){let R=i[A];if(R[w.id]===void 0)continue;let P=R[w.id];for(let I in P)h(P[I].object),delete P[I];delete R[w.id]}}function S(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function db(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Xn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==_i&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ii&&!S)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:M}}function mb(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ii,a=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,y=_*4,v=p.clippingState||null;c.value=v,v=h(g,d,y,f);for(let b=0;b!==y;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function gb(n){let e=new WeakMap;function t(o,a){return a===Ah?o.mapping=js:a===Rh&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ah||a===Rh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $l(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ra=4,Im=[.125,.215,.35,.446,.526,.582],so=20,Ud=new $s,Pm=new De,Nd=null,Bd=0,kd=0,Od=!1,ro=(1+Math.sqrt(5))/2,ia=1/ro,Lm=[new k(-ro,ia,0),new k(ro,ia,0),new k(-ia,0,ro),new k(ia,0,ro),new k(0,ro,-ia),new k(0,ro,ia),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],xb=new k,oa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=xb}=s;Nd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nd,Bd,kd),this._renderer.xr.enabled=Od,e.scissorTest=!1,du(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),Od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:cr,format:Xn,colorSpace:Ws,depthBuffer:!1},r=Dm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vb(s)),this._blurMaterial=yb(s,e,t)}return r}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Ud)}_sceneToCubeUV(e,t,i,r,s){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Pm),u.toneMapping=Fr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new An({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Ve(new dt,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Pm),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let b=this._cubeSize;du(r,v*b,y>2?b:0,b,b),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===js||e.mapping===Qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;du(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ud)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lm[(r-s-1)%Lm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ve(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*so-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):so;m>so&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${so}`);let p=[],_=0;for(let T=0;T<so;++T){let S=T/x,E=Math.exp(-S*S/2);p.push(E),T===0?_+=E:T<m&&(_+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[r],b=3*v*(r>y-ra?r-y+ra:0),M=4*(this._cubeSize-v);du(t,b,M,3*v,2*v),c.setRenderTarget(t),c.render(u,Ud)}};function vb(n){let e=[],t=[],i=[],r=n,s=n-ra+1+Im.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ra?c=Im[o-n+ra-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,S=M>2?0:-1,E=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];_.set(E,x*g*M),y.set(d,m*g*M);let w=[M,M,M,M,M,M];v.set(w,p*g*M)}let b=new $e;b.setAttribute("position",new rt(_,x)),b.setAttribute("uv",new rt(y,m)),b.setAttribute("faceIndex",new rt(v,p)),e.push(b),r>ra&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Dm(n,e,t){let i=new Qt(n,e,t);return i.texture.mapping=Ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function du(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function yb(n,e,t){let i=new Float32Array(so),r=new k(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$d(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Fm(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$d(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Um(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function $d(){return`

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
	`}function bb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ah||c===Rh,h=c===js||c===Qs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new oa(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new oa(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _b(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Vo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Mb(n,e,t,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],M=_[y+1],T=_[y+2];d.push(b,M,M,T,T,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,M=y+1,T=y+2;d.push(b,M,M,T,T,b)}}else return;let m=new(Cd(d)?lc:cc)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function wb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Eb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Sb(n,e,t){let i=new WeakMap,r=new Ze;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let E=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*u),T=new ic(M,v,b,u);T.type=ii,T.needsUpdate=!0;let S=y*4;for(let w=0;w<u;w++){let A=m[w],R=p[w],P=_[w],I=v*b*4*w;for(let D=0;D<A.count;D++){let N=D*S;f===!0&&(r.fromBufferAttribute(A,D),M[I+N+0]=r.x,M[I+N+1]=r.y,M[I+N+2]=r.z,M[I+N+3]=0),g===!0&&(r.fromBufferAttribute(R,D),M[I+N+4]=r.x,M[I+N+5]=r.y,M[I+N+6]=r.z,M[I+N+7]=0),x===!0&&(r.fromBufferAttribute(P,D),M[I+N+8]=r.x,M[I+N+9]=r.y,M[I+N+10]=r.z,M[I+N+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new Me(v,b)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Tb(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var e1=new Yn,Nm=new pc(1,1),t1=new ic,n1=new rc,i1=new hc,Bm=[],km=[],Om=new Float32Array(16),zm=new Float32Array(9),Hm=new Float32Array(4);function aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Bm[r];if(s===void 0&&(s=new Float32Array(r),Bm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gu(n,e){let t=km[e];t===void 0&&(t=new Int32Array(e),km[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ab(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function Pb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Hm.set(i),n.uniformMatrix2fv(this.addr,!1,Hm),dn(t,i)}}function Lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;zm.set(i),n.uniformMatrix3fv(this.addr,!1,zm),dn(t,i)}}function Db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Om.set(i),n.uniformMatrix4fv(this.addr,!1,Om),dn(t,i)}}function Fb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function kb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function Vb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Nm.compareFunction=Td,s=Nm):s=e1,t.setTexture2D(e||s,r)}function Gb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||n1,r)}function Wb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||i1,r)}function qb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||t1,r)}function Xb(n){switch(n){case 5126:return Ab;case 35664:return Rb;case 35665:return Cb;case 35666:return Ib;case 35674:return Pb;case 35675:return Lb;case 35676:return Db;case 5124:case 35670:return Fb;case 35667:case 35671:return Ub;case 35668:case 35672:return Nb;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return Ob;case 36295:return zb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return qb}}function Yb(n,e){n.uniform1fv(this.addr,e)}function Zb(n,e){let t=aa(e,this.size,2);n.uniform2fv(this.addr,t)}function $b(n,e){let t=aa(e,this.size,3);n.uniform3fv(this.addr,t)}function Kb(n,e){let t=aa(e,this.size,4);n.uniform4fv(this.addr,t)}function Jb(n,e){let t=aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jb(n,e){let t=aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qb(n,e){let t=aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function e_(n,e){n.uniform1iv(this.addr,e)}function t_(n,e){n.uniform2iv(this.addr,e)}function n_(n,e){n.uniform3iv(this.addr,e)}function i_(n,e){n.uniform4iv(this.addr,e)}function r_(n,e){n.uniform1uiv(this.addr,e)}function s_(n,e){n.uniform2uiv(this.addr,e)}function o_(n,e){n.uniform3uiv(this.addr,e)}function a_(n,e){n.uniform4uiv(this.addr,e)}function c_(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||e1,s[o])}function l_(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||n1,s[o])}function h_(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||i1,s[o])}function u_(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||t1,s[o])}function f_(n){switch(n){case 5126:return Yb;case 35664:return Zb;case 35665:return $b;case 35666:return Kb;case 35674:return Jb;case 35675:return jb;case 35676:return Qb;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return r_;case 36294:return s_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}var Hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xb(t.type)}},Vd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},Gd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},zd=/(\w+)(\])?(\[|\.)?/g;function Vm(n,e){n.seq.push(e),n.map[e.id]=e}function d_(n,e,t){let i=n.name,r=i.length;for(zd.lastIndex=0;;){let s=zd.exec(i),o=zd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Vm(t,l===void 0?new Hd(a,n,e):new Vd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Gd(a),Vm(t,u)),t=u}}}var sa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);d_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Gm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var p_=37297,m_=0;function g_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wm=new ct;function x_(n){gt._getMatrix(Wm,gt.workingColorSpace,n);let e=`mat3( ${Wm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case ec:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+g_(n.getShaderSource(e),a)}else return s}function v_(n,e){let t=x_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function y_(n,e){let t;switch(e){case sm:t="Linear";break;case om:t="Reinhard";break;case am:t="Cineon";break;case cm:t="ACESFilmic";break;case Th:t="AgX";break;case hm:t="Neutral";break;case lm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pu=new k;function b_(){gt.getLuminanceCoefficients(pu);let n=pu.x.toFixed(4),e=pu.y.toFixed(4),t=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fc).join(`
`)}function M_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fc(n){return n!==""}function Xm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ym(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(n){return n.replace(E_,T_)}var S_=new Map;function T_(n,e){let t=ot[e];if(t===void 0){let i=S_.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wd(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(n){return n.replace(A_,R_)}function R_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $m(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function C_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ar&&(e="SHADOWMAP_TYPE_VSM"),e}function I_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function L_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sh:e="ENVMAP_BLENDING_MULTIPLY";break;case im:e="ENVMAP_BLENDING_MIX";break;case rm:e="ENVMAP_BLENDING_ADD";break}return e}function D_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function F_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=C_(t),l=I_(t),h=P_(t),u=L_(t),d=D_(t),f=__(t),g=M_(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fc).join(`
`),p.length>0&&(p+=`
`)):(m=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fc).join(`
`),p=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?ot.tonemapping_pars_fragment:"",t.toneMapping!==Fr?y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fc).join(`
`)),o=Wd(o),o=Xm(o,t),o=Ym(o,t),a=Wd(a),a=Xm(a,t),a=Ym(a,t),o=Zm(o),a=Zm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,b=Gm(r,r.VERTEX_SHADER,y),M=Gm(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",P=r.getShaderInfoLog(b)||"",I=r.getShaderInfoLog(M)||"",D=R.trim(),N=P.trim(),O=I.trim(),F=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,M);else{let B=qm(r,b,"vertex"),V=qm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+B+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||O==="")&&(X=!1);X&&(A.diagnostics={runnable:F,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:p}})}r.deleteShader(b),r.deleteShader(M),S=new sa(r,x),E=w_(r,x)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,p_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var U_=0,qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xd(e),t.set(e,i)),i}},Xd=class{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}};function N_(n,e,t,i,r,s,o){let a=new ac,c=new qd,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,w,A,R,P){let I=R.fog,D=P.geometry,N=E.isMeshStandardMaterial?R.environment:null,O=(E.isMeshStandardMaterial?t:e).get(E.envMap||N),F=O&&O.mapping===Ac?O.image.height:null,X=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,V=B!==void 0?B.length:0,ce=0;D.morphAttributes.position!==void 0&&(ce=1),D.morphAttributes.normal!==void 0&&(ce=2),D.morphAttributes.color!==void 0&&(ce=3);let W,H,te,$;if(X){let Je=lr[X];W=Je.vertexShader,H=Je.fragmentShader}else W=E.vertexShader,H=E.fragmentShader,c.update(E),te=c.getVertexShaderID(E),$=c.getFragmentShaderID(E);let j=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ee=P.isInstancedMesh===!0,ye=P.isBatchedMesh===!0,Re=!!E.map,Fe=!!E.matcap,U=!!O,K=!!E.aoMap,q=!!E.lightMap,Q=!!E.bumpMap,Y=!!E.normalMap,re=!!E.displacementMap,ne=!!E.emissiveMap,oe=!!E.metalnessMap,ue=!!E.roughnessMap,xe=E.anisotropy>0,L=E.clearcoat>0,C=E.dispersion>0,G=E.iridescence>0,J=E.sheen>0,le=E.transmission>0,Z=xe&&!!E.anisotropyMap,fe=L&&!!E.clearcoatMap,he=L&&!!E.clearcoatNormalMap,ae=L&&!!E.clearcoatRoughnessMap,se=G&&!!E.iridescenceMap,ee=G&&!!E.iridescenceThicknessMap,de=J&&!!E.sheenColorMap,ve=J&&!!E.sheenRoughnessMap,Ce=!!E.specularMap,Ae=!!E.specularColorMap,ke=!!E.specularIntensityMap,ie=le&&!!E.transmissionMap,we=le&&!!E.thicknessMap,Ie=!!E.gradientMap,Be=!!E.alphaMap,Te=E.alphaTest>0,Se=!!E.alphaHash,Le=!!E.extensions,Ue=Fr;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let Xe={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:W,fragmentShader:H,defines:E.defines,customVertexShaderID:te,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:ye,batchingColor:ye&&P._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&P.instanceColor!==null,instancingMorph:Ee&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ws,alphaToCoverage:!!E.alphaToCoverage,map:Re,matcap:Fe,envMap:U,envMapMode:U&&O.mapping,envMapCubeUVHeight:F,aoMap:K,lightMap:q,bumpMap:Q,normalMap:Y,displacementMap:d&&re,emissiveMap:ne,normalMapObjectSpace:Y&&E.normalMapType===pm,normalMapTangentSpace:Y&&E.normalMapType===hu,metalnessMap:oe,roughnessMap:ue,anisotropy:xe,anisotropyMap:Z,clearcoat:L,clearcoatMap:fe,clearcoatNormalMap:he,clearcoatRoughnessMap:ae,dispersion:C,iridescence:G,iridescenceMap:se,iridescenceThicknessMap:ee,sheen:J,sheenColorMap:de,sheenRoughnessMap:ve,specularMap:Ce,specularColorMap:Ae,specularIntensityMap:ke,transmission:le,transmissionMap:ie,thicknessMap:we,gradientMap:Ie,opaque:E.transparent===!1&&E.blending===Rr&&E.alphaToCoverage===!1,alphaMap:Be,alphaTest:Te,alphaHash:Se,combine:E.combine,mapUv:Re&&x(E.map.channel),aoMapUv:K&&x(E.aoMap.channel),lightMapUv:q&&x(E.lightMap.channel),bumpMapUv:Q&&x(E.bumpMap.channel),normalMapUv:Y&&x(E.normalMap.channel),displacementMapUv:re&&x(E.displacementMap.channel),emissiveMapUv:ne&&x(E.emissiveMap.channel),metalnessMapUv:oe&&x(E.metalnessMap.channel),roughnessMapUv:ue&&x(E.roughnessMap.channel),anisotropyMapUv:Z&&x(E.anisotropyMap.channel),clearcoatMapUv:fe&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(E.sheenRoughnessMap.channel),specularMapUv:Ce&&x(E.specularMap.channel),specularColorMapUv:Ae&&x(E.specularColorMap.channel),specularIntensityMapUv:ke&&x(E.specularIntensityMap.channel),transmissionMapUv:ie&&x(E.transmissionMap.channel),thicknessMapUv:we&&x(E.thicknessMap.channel),alphaMapUv:Be&&x(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Y||xe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Re||Be),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Re&&E.map.isVideoTexture===!0&&gt.getTransfer(E.map.colorSpace)===wt,decodeVideoTextureEmissive:ne&&E.emissiveMap.isVideoTexture===!0&&gt.getTransfer(E.emissiveMap.colorSpace)===wt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bn,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Le&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&E.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)w.push(A),w.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(_(w,E),y(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function _(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let w=g[E.type],A;if(w){let R=lr[w];A=uu.clone(R.uniforms)}else A=E.uniforms;return A}function b(E,w){let A;for(let R=0,P=h.length;R<P;R++){let I=h[R];if(I.cacheKey===w){A=I,++A.usedTimes;break}}return A===void 0&&(A=new F_(n,w,E,s),h.push(A)),A}function M(E){if(--E.usedTimes===0){let w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function T(E){c.remove(E)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:S}}function B_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function k_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Km(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||k_),i.length>1&&i.sort(d||Km),r.length>1&&r.sort(d||Km)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function O_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Jm,n.set(i,[o])):r>=s.length?(o=new Jm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function z_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new De};break;case"SpotLight":t={position:new k,direction:new k,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function H_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var V_=0;function G_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W_(n){let e=new z_,t=H_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let r=new k,s=new Oe,o=new Oe;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,b=0,M=0,T=0;l.sort(G_);for(let E=0,w=l.length;E<w;E++){let A=l[E],R=A.color,P=A.intensity,I=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*P,u+=R.g*P,d+=R.b*P;else if(A.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(A.sh.coefficients[N],P);T++}else if(A.isDirectionalLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,F=t.get(A);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=A.shadow.matrix,_++}i.directional[f]=N,f++}else if(A.isSpotLight){let N=e.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(R).multiplyScalar(P),N.distance=I,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,i.spot[x]=N;let O=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,O.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[x]=O.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=D,v++}x++}else if(A.isRectAreaLight){let N=e.get(A);N.color.copy(R).multiplyScalar(P),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=N,m++}else if(A.isPointLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let O=A.shadow,F=t.get(A);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=N,g++}else if(A.isHemisphereLight){let N=e.get(A);N.skyColor.copy(A.color).multiplyScalar(P),N.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let S=i.hash;(S.directionalLength!==f||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==b||S.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,S.directionalLength=f,S.pointLength=g,S.spotLength=x,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=b,S.numLightProbes=T,i.version=V_++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function jm(n){let e=new W_(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function q_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jm(n),e.set(r,[a])):s>=o.length?(a=new jm(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function Z_(n,e,t){let i=new sr,r=new Me,s=new Me,o=new Ze,a=new cs({depthPacking:na}),c=new nh,l={},h=t.maxTextureSize,u={[Ar]:un,[un]:Ar,[bn]:bn},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:X_,fragmentShader:Y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let p=this.type;this.render=function(M,T,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let E=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(bi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=p!==ar&&this.type===ar,I=p===ar&&this.type!==ar;for(let D=0,N=M.length;D<N;D++){let O=M[D],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let X=F.getFrameExtents();if(r.multiply(X),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,F.mapSize.y=s.y)),F.map===null||P===!0||I===!0){let V=this.type!==ar?{minFilter:Tn,magFilter:Tn}:{};F.map!==null&&F.map.dispose(),F.map=new Qt(r.x,r.y,V),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let B=F.getViewportCount();for(let V=0;V<B;V++){let ce=F.getViewport(V);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),R.viewport(o),F.updateMatrices(O,V),i=F.getFrustum(),v(T,S,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===ar&&_(F,S),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,w,A)};function _(M,T){let S=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Qt(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,S,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,S,f,x,null)}function y(M,T,S,E){let w=null,A=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=S.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=w.uuid,P=T.uuid,I=l[R];I===void 0&&(I={},l[R]=I);let D=I[P];D===void 0&&(D=w.clone(),I[P]=D,T.addEventListener("dispose",b)),w=D}if(w.visible=T.visible,w.wireframe=T.wireframe,E===ar?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=S}return w}function v(M,T,S,E,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ar)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let P=e.update(M),I=M.material;if(Array.isArray(I)){let D=P.groups;for(let N=0,O=D.length;N<O;N++){let F=D[N],X=I[F.materialIndex];if(X&&X.visible){let B=y(M,X,E,w);M.onBeforeShadow(n,M,T,S,P,B,F),n.renderBufferDirect(S,null,P,B,M,F),M.onAfterShadow(n,M,T,S,P,B,F)}}}else if(I.visible){let D=y(M,I,E,w);M.onBeforeShadow(n,M,T,S,P,D,null),n.renderBufferDirect(S,null,P,D,M,null),M.onAfterShadow(n,M,T,S,P,D,null)}}let R=M.children;for(let P=0,I=R.length;P<I;P++)v(R[P],T,S,E,w)}function b(M){M.target.removeEventListener("dispose",b);for(let S in l){let E=l[S],w=M.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var $_={[yh]:jo,[bh]:wh,[_h]:Eh,[Gs]:Mh,[jo]:yh,[wh]:bh,[Eh]:_h,[Mh]:Gs};function K_(n,e){function t(){let ie=!1,we=new Ze,Ie=null,Be=new Ze(0,0,0,0);return{setMask:function(Te){Ie!==Te&&!ie&&(n.colorMask(Te,Te,Te,Te),Ie=Te)},setLocked:function(Te){ie=Te},setClear:function(Te,Se,Le,Ue,Xe){Xe===!0&&(Te*=Ue,Se*=Ue,Le*=Ue),we.set(Te,Se,Le,Ue),Be.equals(we)===!1&&(n.clearColor(Te,Se,Le,Ue),Be.copy(we))},reset:function(){ie=!1,Ie=null,Be.set(-1,0,0,0)}}}function i(){let ie=!1,we=!1,Ie=null,Be=null,Te=null;return{setReversed:function(Se){if(we!==Se){let Le=e.get("EXT_clip_control");Se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),we=Se;let Ue=Te;Te=null,this.setClear(Ue)}},getReversed:function(){return we},setTest:function(Se){Se?j(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Se){Ie!==Se&&!ie&&(n.depthMask(Se),Ie=Se)},setFunc:function(Se){if(we&&(Se=$_[Se]),Be!==Se){switch(Se){case yh:n.depthFunc(n.NEVER);break;case jo:n.depthFunc(n.ALWAYS);break;case bh:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case _h:n.depthFunc(n.EQUAL);break;case Mh:n.depthFunc(n.GEQUAL);break;case wh:n.depthFunc(n.GREATER);break;case Eh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=Se}},setLocked:function(Se){ie=Se},setClear:function(Se){Te!==Se&&(we&&(Se=1-Se),n.clearDepth(Se),Te=Se)},reset:function(){ie=!1,Ie=null,Be=null,Te=null,we=!1}}}function r(){let ie=!1,we=null,Ie=null,Be=null,Te=null,Se=null,Le=null,Ue=null,Xe=null;return{setTest:function(Je){ie||(Je?j(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Je){we!==Je&&!ie&&(n.stencilMask(Je),we=Je)},setFunc:function(Je,vt,Rt){(Ie!==Je||Be!==vt||Te!==Rt)&&(n.stencilFunc(Je,vt,Rt),Ie=Je,Be=vt,Te=Rt)},setOp:function(Je,vt,Rt){(Se!==Je||Le!==vt||Ue!==Rt)&&(n.stencilOp(Je,vt,Rt),Se=Je,Le=vt,Ue=Rt)},setLocked:function(Je){ie=Je},setClear:function(Je){Xe!==Je&&(n.clearStencil(Je),Xe=Je)},reset:function(){ie=!1,we=null,Ie=null,Be=null,Te=null,Se=null,Le=null,Ue=null,Xe=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,M=null,T=new De(0,0,0),S=0,E=!1,w=null,A=null,R=null,P=null,I=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=O>=2);let X=null,B={},V=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),W=new Ze().fromArray(V),H=new Ze().fromArray(ce);function te(ie,we,Ie,Be){let Te=new Uint8Array(4),Se=n.createTexture();n.bindTexture(ie,Se),n.texParameteri(ie,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ie,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Ie;Le++)ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(we+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Se}let $={};$[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Gs),Q(!1),Y(md),j(n.CULL_FACE),K(bi);function j(ie){h[ie]!==!0&&(n.enable(ie),h[ie]=!0)}function ge(ie){h[ie]!==!1&&(n.disable(ie),h[ie]=!1)}function Ee(ie,we){return u[ie]!==we?(n.bindFramebuffer(ie,we),u[ie]=we,ie===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=we),ie===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=we),!0):!1}function ye(ie,we){let Ie=f,Be=!1;if(ie){Ie=d.get(we),Ie===void 0&&(Ie=[],d.set(we,Ie));let Te=ie.textures;if(Ie.length!==Te.length||Ie[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Le=Te.length;Se<Le;Se++)Ie[Se]=n.COLOR_ATTACHMENT0+Se;Ie.length=Te.length,Be=!0}}else Ie[0]!==n.BACK&&(Ie[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ie)}function Re(ie){return g!==ie?(n.useProgram(ie),g=ie,!0):!1}let Fe={[ss]:n.FUNC_ADD,[W0]:n.FUNC_SUBTRACT,[q0]:n.FUNC_REVERSE_SUBTRACT};Fe[X0]=n.MIN,Fe[Y0]=n.MAX;let U={[mh]:n.ZERO,[gh]:n.ONE,[xh]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[j0]:n.SRC_ALPHA_SATURATE,[vh]:n.DST_COLOR,[$0]:n.DST_ALPHA,[Z0]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[J0]:n.ONE_MINUS_DST_COLOR,[K0]:n.ONE_MINUS_DST_ALPHA,[Q0]:n.CONSTANT_COLOR,[em]:n.ONE_MINUS_CONSTANT_COLOR,[tm]:n.CONSTANT_ALPHA,[nm]:n.ONE_MINUS_CONSTANT_ALPHA};function K(ie,we,Ie,Be,Te,Se,Le,Ue,Xe,Je){if(ie===bi){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),ie!==Jo){if(ie!==m||Je!==E){if((p!==ss||v!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,v=ss),Je)switch(ie){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFunc(n.ONE,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}else switch(ie){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}_=null,y=null,b=null,M=null,T.set(0,0,0),S=0,m=ie,E=Je}return}Te=Te||we,Se=Se||Ie,Le=Le||Be,(we!==p||Te!==v)&&(n.blendEquationSeparate(Fe[we],Fe[Te]),p=we,v=Te),(Ie!==_||Be!==y||Se!==b||Le!==M)&&(n.blendFuncSeparate(U[Ie],U[Be],U[Se],U[Le]),_=Ie,y=Be,b=Se,M=Le),(Ue.equals(T)===!1||Xe!==S)&&(n.blendColor(Ue.r,Ue.g,Ue.b,Xe),T.copy(Ue),S=Xe),m=ie,E=!1}function q(ie,we){ie.side===bn?ge(n.CULL_FACE):j(n.CULL_FACE);let Ie=ie.side===un;we&&(Ie=!Ie),Q(Ie),ie.blending===Rr&&ie.transparent===!1?K(bi):K(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),o.setFunc(ie.depthFunc),o.setTest(ie.depthTest),o.setMask(ie.depthWrite),s.setMask(ie.colorWrite);let Be=ie.stencilWrite;a.setTest(Be),Be&&(a.setMask(ie.stencilWriteMask),a.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),a.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass)),ne(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(ie){w!==ie&&(ie?n.frontFace(n.CW):n.frontFace(n.CCW),w=ie)}function Y(ie){ie!==V0?(j(n.CULL_FACE),ie!==A&&(ie===md?n.cullFace(n.BACK):ie===G0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),A=ie}function re(ie){ie!==R&&(N&&n.lineWidth(ie),R=ie)}function ne(ie,we,Ie){ie?(j(n.POLYGON_OFFSET_FILL),(P!==we||I!==Ie)&&(n.polygonOffset(we,Ie),P=we,I=Ie)):ge(n.POLYGON_OFFSET_FILL)}function oe(ie){ie?j(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function ue(ie){ie===void 0&&(ie=n.TEXTURE0+D-1),X!==ie&&(n.activeTexture(ie),X=ie)}function xe(ie,we,Ie){Ie===void 0&&(X===null?Ie=n.TEXTURE0+D-1:Ie=X);let Be=B[Ie];Be===void 0&&(Be={type:void 0,texture:void 0},B[Ie]=Be),(Be.type!==ie||Be.texture!==we)&&(X!==Ie&&(n.activeTexture(Ie),X=Ie),n.bindTexture(ie,we||$[ie]),Be.type=ie,Be.texture=we)}function L(){let ie=B[X];ie!==void 0&&ie.type!==void 0&&(n.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function J(){try{n.texSubImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function le(){try{n.texSubImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function he(){try{n.texStorage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ae(){try{n.texStorage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function se(){try{n.texImage2D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ee(){try{n.texImage3D(...arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function de(ie){W.equals(ie)===!1&&(n.scissor(ie.x,ie.y,ie.z,ie.w),W.copy(ie))}function ve(ie){H.equals(ie)===!1&&(n.viewport(ie.x,ie.y,ie.z,ie.w),H.copy(ie))}function Ce(ie,we){let Ie=l.get(we);Ie===void 0&&(Ie=new WeakMap,l.set(we,Ie));let Be=Ie.get(ie);Be===void 0&&(Be=n.getUniformBlockIndex(we,ie.name),Ie.set(ie,Be))}function Ae(ie,we){let Be=l.get(we).get(ie);c.get(we)!==Be&&(n.uniformBlockBinding(we,Be,ie.__bindingPointIndex),c.set(we,Be))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,B={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,M=null,T=new De(0,0,0),S=0,E=!1,w=null,A=null,R=null,P=null,I=null,W.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:ge,bindFramebuffer:Ee,drawBuffers:ye,useProgram:Re,setBlending:K,setMaterial:q,setFlipSided:Q,setCullFace:Y,setLineWidth:re,setPolygonOffset:ne,setScissorTest:oe,activeTexture:ue,bindTexture:xe,unbindTexture:L,compressedTexImage2D:C,compressedTexImage3D:G,texImage2D:se,texImage3D:ee,updateUBOMapping:Ce,uniformBlockBinding:Ae,texStorage2D:he,texStorage3D:ae,texSubImage2D:J,texSubImage3D:le,compressedTexSubImage2D:Z,compressedTexSubImage3D:fe,scissor:de,viewport:ve,reset:ke}}function J_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return f?new OffscreenCanvas(L,C):nc("canvas")}function x(L,C,G){let J=1,le=xe(L);if((le.width>G||le.height>G)&&(J=G/Math.max(le.width,le.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Z=Math.floor(J*le.width),fe=Math.floor(J*le.height);u===void 0&&(u=g(Z,fe));let he=C?g(Z,fe):u;return he.width=Z,he.height=fe,he.getContext("2d").drawImage(L,0,0,Z,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Z+"x"+fe+")."),he}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,C,G,J,le=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=C;if(C===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),C===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),C===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),C===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),C===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),C===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),C===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),C===n.RGBA){let fe=le?ec:gt.getTransfer(J);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=fe===wt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(L,C){let G;return L?C===null||C===Ur||C===ea?G=n.DEPTH24_STENCIL8:C===ii?G=n.DEPTH32F_STENCIL8:C===Qo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ur||C===ea?G=n.DEPTH_COMPONENT24:C===ii?G=n.DEPTH_COMPONENT32F:C===Qo&&(G=n.DEPTH_COMPONENT16),G}function b(L,C){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==St?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function M(L){let C=L.target;C.removeEventListener("dispose",M),S(C),C.isVideoTexture&&h.delete(C)}function T(L){let C=L.target;C.removeEventListener("dispose",T),w(C)}function S(L){let C=i.get(L);if(C.__webglInit===void 0)return;let G=L.source,J=d.get(G);if(J){let le=J[C.__cacheKey];le.usedTimes--,le.usedTimes===0&&E(L),Object.keys(J).length===0&&d.delete(G)}i.remove(L)}function E(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let G=L.source,J=d.get(G);delete J[C.__cacheKey],o.memory.textures--}function w(L){let C=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(C.__webglFramebuffer[J]))for(let le=0;le<C.__webglFramebuffer[J].length;le++)n.deleteFramebuffer(C.__webglFramebuffer[J][le]);else n.deleteFramebuffer(C.__webglFramebuffer[J]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[J])}else{if(Array.isArray(C.__webglFramebuffer))for(let J=0;J<C.__webglFramebuffer.length;J++)n.deleteFramebuffer(C.__webglFramebuffer[J]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let J=0;J<C.__webglColorRenderbuffer.length;J++)C.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[J]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let G=L.textures;for(let J=0,le=G.length;J<le;J++){let Z=i.get(G[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(L)}let A=0;function R(){A=0}function P(){let L=A;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),A+=1,L}function I(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function D(L,C){let G=i.get(L);if(L.isVideoTexture&&oe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,L,C);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+C)}function N(L,C){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){$(G,L,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+C)}function O(L,C){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){$(G,L,C);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+C)}function F(L,C){let G=i.get(L);if(L.version>0&&G.__version!==L.version){j(G,L,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+C)}let X={[jt]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[Wl]:n.MIRRORED_REPEAT},B={[Tn]:n.NEAREST,[fm]:n.NEAREST_MIPMAP_NEAREST,[Rc]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[Ch]:n.LINEAR_MIPMAP_NEAREST,[At]:n.LINEAR_MIPMAP_LINEAR},V={[mm]:n.NEVER,[_m]:n.ALWAYS,[gm]:n.LESS,[Td]:n.LEQUAL,[xm]:n.EQUAL,[bm]:n.GEQUAL,[vm]:n.GREATER,[ym]:n.NOTEQUAL};function ce(L,C){if(C.type===ii&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===St||C.magFilter===Ch||C.magFilter===Rc||C.magFilter===At||C.minFilter===St||C.minFilter===Ch||C.minFilter===Rc||C.minFilter===At)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,X[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,X[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,X[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,B[C.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,B[C.minFilter]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,V[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Tn||C.minFilter!==Rc&&C.minFilter!==At||C.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function W(L,C){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",M));let J=C.source,le=d.get(J);le===void 0&&(le={},d.set(J,le));let Z=I(C);if(Z!==L.__cacheKey){le[Z]===void 0&&(le[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),le[Z].usedTimes++;let fe=le[L.__cacheKey];fe!==void 0&&(le[L.__cacheKey].usedTimes--,fe.usedTimes===0&&E(C)),L.__cacheKey=Z,L.__webglTexture=le[Z].texture}return G}function H(L,C,G){return Math.floor(Math.floor(L/G)/C)}function te(L,C,G,J){let Z=L.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,G,J,C.data);else{Z.sort((ee,de)=>ee.start-de.start);let fe=0;for(let ee=1;ee<Z.length;ee++){let de=Z[fe],ve=Z[ee],Ce=de.start+de.count,Ae=H(ve.start,C.width,4),ke=H(de.start,C.width,4);ve.start<=Ce+1&&Ae===ke&&H(ve.start+ve.count-1,C.width,4)===Ae?de.count=Math.max(de.count,ve.start+ve.count-de.start):(++fe,Z[fe]=ve)}Z.length=fe+1;let he=n.getParameter(n.UNPACK_ROW_LENGTH),ae=n.getParameter(n.UNPACK_SKIP_PIXELS),se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ee=0,de=Z.length;ee<de;ee++){let ve=Z[ee],Ce=Math.floor(ve.start/4),Ae=Math.ceil(ve.count/4),ke=Ce%C.width,ie=Math.floor(Ce/C.width),we=Ae,Ie=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,ie),t.texSubImage2D(n.TEXTURE_2D,0,ke,ie,we,Ie,G,J,C.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function $(L,C,G){let J=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(J=n.TEXTURE_3D);let le=W(L,C),Z=C.source;t.bindTexture(J,L.__webglTexture,n.TEXTURE0+G);let fe=i.get(Z);if(Z.version!==fe.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let he=gt.getPrimaries(gt.workingColorSpace),ae=C.colorSpace===Nr?null:gt.getPrimaries(C.colorSpace),se=C.colorSpace===Nr||he===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ee=x(C.image,!1,r.maxTextureSize);ee=ue(C,ee);let de=s.convert(C.format,C.colorSpace),ve=s.convert(C.type),Ce=y(C.internalFormat,de,ve,C.colorSpace,C.isVideoTexture);ce(J,C);let Ae,ke=C.mipmaps,ie=C.isVideoTexture!==!0,we=fe.__version===void 0||le===!0,Ie=Z.dataReady,Be=b(C,ee);if(C.isDepthTexture)Ce=v(C.format===ta,C.type),we&&(ie?t.texStorage2D(n.TEXTURE_2D,1,Ce,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ee.width,ee.height,0,de,ve,null));else if(C.isDataTexture)if(ke.length>0){ie&&we&&t.texStorage2D(n.TEXTURE_2D,Be,Ce,ke[0].width,ke[0].height);for(let Te=0,Se=ke.length;Te<Se;Te++)Ae=ke[Te],ie?Ie&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Ce,Ae.width,Ae.height,0,de,ve,Ae.data);C.generateMipmaps=!1}else ie?(we&&t.texStorage2D(n.TEXTURE_2D,Be,Ce,ee.width,ee.height),Ie&&te(C,ee,de,ve)):t.texImage2D(n.TEXTURE_2D,0,Ce,ee.width,ee.height,0,de,ve,ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ie&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ce,ke[0].width,ke[0].height,ee.depth);for(let Te=0,Se=ke.length;Te<Se;Te++)if(Ae=ke[Te],C.format!==Xn)if(de!==null)if(ie){if(Ie)if(C.layerUpdates.size>0){let Le=Fd(Ae.width,Ae.height,C.format,C.type);for(let Ue of C.layerUpdates){let Xe=Ae.data.subarray(Ue*Le/Ae.data.BYTES_PER_ELEMENT,(Ue+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Ue,Ae.width,Ae.height,1,de,Xe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,ee.depth,de,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Ce,Ae.width,Ae.height,ee.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,ee.depth,de,ve,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Ce,Ae.width,Ae.height,ee.depth,0,de,ve,Ae.data)}else{ie&&we&&t.texStorage2D(n.TEXTURE_2D,Be,Ce,ke[0].width,ke[0].height);for(let Te=0,Se=ke.length;Te<Se;Te++)Ae=ke[Te],C.format!==Xn?de!==null?ie?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Ce,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Ie&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Ce,Ae.width,Ae.height,0,de,ve,Ae.data)}else if(C.isDataArrayTexture)if(ie){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ce,ee.width,ee.height,ee.depth),Ie)if(C.layerUpdates.size>0){let Te=Fd(ee.width,ee.height,C.format,C.type);for(let Se of C.layerUpdates){let Le=ee.data.subarray(Se*Te/ee.data.BYTES_PER_ELEMENT,(Se+1)*Te/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,ee.width,ee.height,1,de,ve,Le)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,ve,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ee.width,ee.height,ee.depth,0,de,ve,ee.data);else if(C.isData3DTexture)ie?(we&&t.texStorage3D(n.TEXTURE_3D,Be,Ce,ee.width,ee.height,ee.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,ve,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ee.width,ee.height,ee.depth,0,de,ve,ee.data);else if(C.isFramebufferTexture){if(we)if(ie)t.texStorage2D(n.TEXTURE_2D,Be,Ce,ee.width,ee.height);else{let Te=ee.width,Se=ee.height;for(let Le=0;Le<Be;Le++)t.texImage2D(n.TEXTURE_2D,Le,Ce,Te,Se,0,de,ve,null),Te>>=1,Se>>=1}}else if(ke.length>0){if(ie&&we){let Te=xe(ke[0]);t.texStorage2D(n.TEXTURE_2D,Be,Ce,Te.width,Te.height)}for(let Te=0,Se=ke.length;Te<Se;Te++)Ae=ke[Te],ie?Ie&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,de,ve,Ae):t.texImage2D(n.TEXTURE_2D,Te,Ce,de,ve,Ae);C.generateMipmaps=!1}else if(ie){if(we){let Te=xe(ee);t.texStorage2D(n.TEXTURE_2D,Be,Ce,Te.width,Te.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,ve,ee)}else t.texImage2D(n.TEXTURE_2D,0,Ce,de,ve,ee);m(C)&&p(J),fe.__version=Z.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function j(L,C,G){if(C.image.length!==6)return;let J=W(L,C),le=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);let Z=i.get(le);if(le.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+G);let fe=gt.getPrimaries(gt.workingColorSpace),he=C.colorSpace===Nr?null:gt.getPrimaries(C.colorSpace),ae=C.colorSpace===Nr||fe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let se=C.isCompressedTexture||C.image[0].isCompressedTexture,ee=C.image[0]&&C.image[0].isDataTexture,de=[];for(let Se=0;Se<6;Se++)!se&&!ee?de[Se]=x(C.image[Se],!0,r.maxCubemapSize):de[Se]=ee?C.image[Se].image:C.image[Se],de[Se]=ue(C,de[Se]);let ve=de[0],Ce=s.convert(C.format,C.colorSpace),Ae=s.convert(C.type),ke=y(C.internalFormat,Ce,Ae,C.colorSpace),ie=C.isVideoTexture!==!0,we=Z.__version===void 0||J===!0,Ie=le.dataReady,Be=b(C,ve);ce(n.TEXTURE_CUBE_MAP,C);let Te;if(se){ie&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ke,ve.width,ve.height);for(let Se=0;Se<6;Se++){Te=de[Se].mipmaps;for(let Le=0;Le<Te.length;Le++){let Ue=Te[Le];C.format!==Xn?Ce!==null?ie?Ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,0,0,Ue.width,Ue.height,Ce,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,ke,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,0,0,Ue.width,Ue.height,Ce,Ae,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,ke,Ue.width,Ue.height,0,Ce,Ae,Ue.data)}}}else{if(Te=C.mipmaps,ie&&we){Te.length>0&&Be++;let Se=xe(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ke,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(ee){ie?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,de[Se].width,de[Se].height,Ce,Ae,de[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ke,de[Se].width,de[Se].height,0,Ce,Ae,de[Se].data);for(let Le=0;Le<Te.length;Le++){let Xe=Te[Le].image[Se].image;ie?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,0,0,Xe.width,Xe.height,Ce,Ae,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,ke,Xe.width,Xe.height,0,Ce,Ae,Xe.data)}}else{ie?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ce,Ae,de[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ke,Ce,Ae,de[Se]);for(let Le=0;Le<Te.length;Le++){let Ue=Te[Le];ie?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,0,0,Ce,Ae,Ue.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,ke,Ce,Ae,Ue.image[Se])}}}m(C)&&p(n.TEXTURE_CUBE_MAP),Z.__version=le.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ge(L,C,G,J,le,Z){let fe=s.convert(G.format,G.colorSpace),he=s.convert(G.type),ae=y(G.internalFormat,fe,he,G.colorSpace),se=i.get(C),ee=i.get(G);if(ee.__renderTarget=C,!se.__hasExternalTextures){let de=Math.max(1,C.width>>Z),ve=Math.max(1,C.height>>Z);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Z,ae,de,ve,C.depth,0,fe,he,null):t.texImage2D(le,Z,ae,de,ve,0,fe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ne(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,le,ee.__webglTexture,0,re(C)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,le,ee.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(L,C,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let J=C.depthTexture,le=J&&J.isDepthTexture?J.type:null,Z=v(C.stencilBuffer,le),fe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=re(C);ne(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Z,C.width,C.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Z,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Z,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,L)}else{let J=C.textures;for(let le=0;le<J.length;le++){let Z=J[le],fe=s.convert(Z.format,Z.colorSpace),he=s.convert(Z.type),ae=y(Z.internalFormat,fe,he,Z.colorSpace),se=re(C);G&&ne(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ae,C.width,C.height):ne(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,ae,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ae,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(C.depthTexture);J.__renderTarget=C,(!J.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let le=J.__webglTexture,Z=re(C);if(C.depthTexture.format===zo)ne(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(C.depthTexture.format===ta)ne(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Re(L){let C=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let J=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),J){let le=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,J.removeEventListener("dispose",le)};J.addEventListener("dispose",le),C.__depthDisposeCallback=le}C.__boundDepthTexture=J}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=L.texture.mipmaps;J&&J.length>0?ye(C.__webglFramebuffer[0],L):ye(C.__webglFramebuffer,L)}else if(G){C.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[J]),C.__webglDepthbuffer[J]===void 0)C.__webglDepthbuffer[J]=n.createRenderbuffer(),Ee(C.__webglDepthbuffer[J],L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Z)}}else{let J=L.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ee(C.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(L,C,G){let J=i.get(L);C!==void 0&&ge(J.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Re(L)}function U(L){let C=L.texture,G=i.get(L),J=i.get(C);L.addEventListener("dispose",T);let le=L.textures,Z=L.isWebGLCubeRenderTarget===!0,fe=le.length>1;if(fe||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=C.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let he=0;he<6;he++)if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer[he]=[];for(let ae=0;ae<C.mipmaps.length;ae++)G.__webglFramebuffer[he][ae]=n.createFramebuffer()}else G.__webglFramebuffer[he]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer=[];for(let he=0;he<C.mipmaps.length;he++)G.__webglFramebuffer[he]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(fe)for(let he=0,ae=le.length;he<ae;he++){let se=i.get(le[he]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ne(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let he=0;he<le.length;he++){let ae=le[he];G.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[he]);let se=s.convert(ae.format,ae.colorSpace),ee=s.convert(ae.type),de=y(ae.internalFormat,se,ee,ae.colorSpace,L.isXRRenderTarget===!0),ve=re(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,de,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,G.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ce(n.TEXTURE_CUBE_MAP,C);for(let he=0;he<6;he++)if(C.mipmaps&&C.mipmaps.length>0)for(let ae=0;ae<C.mipmaps.length;ae++)ge(G.__webglFramebuffer[he][ae],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ae);else ge(G.__webglFramebuffer[he],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(C)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let he=0,ae=le.length;he<ae;he++){let se=le[he],ee=i.get(se),de=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),ce(de,se),ge(G.__webglFramebuffer,L,se,n.COLOR_ATTACHMENT0+he,de,0),m(se)&&p(de)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),ce(he,C),C.mipmaps&&C.mipmaps.length>0)for(let ae=0;ae<C.mipmaps.length;ae++)ge(G.__webglFramebuffer[ae],L,C,n.COLOR_ATTACHMENT0,he,ae);else ge(G.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,he,0);m(C)&&p(he),t.unbindTexture()}L.depthBuffer&&Re(L)}function K(L){let C=L.textures;for(let G=0,J=C.length;G<J;G++){let le=C[G];if(m(le)){let Z=_(L),fe=i.get(le).__webglTexture;t.bindTexture(Z,fe),p(Z),t.unbindTexture()}}}let q=[],Q=[];function Y(L){if(L.samples>0){if(ne(L)===!1){let C=L.textures,G=L.width,J=L.height,le=n.COLOR_BUFFER_BIT,Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(L),he=C.length>1;if(he)for(let se=0;se<C.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let ae=L.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let se=0;se<C.length;se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[se]);let ee=i.get(C[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,le,n.NEAREST),c===!0&&(q.length=0,Q.length=0,q.push(n.COLOR_ATTACHMENT0+se),L.depthBuffer&&L.resolveDepthBuffer===!1&&(q.push(Z),Q.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let se=0;se<C.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,fe.__webglColorRenderbuffer[se]);let ee=i.get(C[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function re(L){return Math.min(r.maxSamples,L.samples)}function ne(L){let C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function oe(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function ue(L,C){let G=L.colorSpace,J=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Ws&&G!==Nr&&(gt.getTransfer(G)===wt?(J!==Xn||le!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),C}function xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=Fe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ne}function j_(n,e){function t(i,r=Nr){let s,o=gt.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Md)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bd)return n.BYTE;if(i===_d)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===Ih)return n.INT;if(i===Ur)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===Ed)return n.ALPHA;if(i===Sd)return n.RGB;if(i===Xn)return n.RGBA;if(i===zo)return n.DEPTH_COMPONENT;if(i===ta)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===us)return n.RG;if(i===Fh)return n.RG_INTEGER;if(i===Uh)return n.RGBA_INTEGER;if(i===Ic||i===Pc||i===Lc||i===Dc)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nh||i===Bh||i===kh||i===Oh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===Hh||i===Vh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zh||i===Hh)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gh||i===Wh||i===qh||i===Xh||i===Yh||i===Zh||i===$h||i===Kh||i===Jh||i===jh||i===Qh||i===eu||i===tu||i===nu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===iu||i===ru||i===su)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===iu)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===au||i===cu||i===lu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ou)return s.COMPRESSED_RED_RGTC1_EXT;if(i===au)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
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

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:Q_,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends Cr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Yd,p={},_=t.getContextAttributes(),y=null,v=null,b=[],M=[],T=new Me,S=null,E=new Kt;E.viewport=new Ze;let w=new Kt;w.viewport=new Ze;let A=[E,w],R=new dh,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=b[$];return j===void 0&&(j=new qo,b[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=b[$];return j===void 0&&(j=new qo,b[$]=j),j.getGripSpace()},this.getHand=function($){let j=b[$];return j===void 0&&(j=new qo,b[$]=j),j.getHandSpace()};function D($){let j=M.indexOf($.inputSource);if(j===-1)return;let ge=b[j];ge!==void 0&&(ge.update($.inputSource,$.frame,l||o),ge.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",O);for(let $=0;$<b.length;$++){let j=M[$];j!==null&&(M[$]=null,b[$].disconnect(j))}P=null,I=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),f=null,d=null,u=null,r=null,v=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?ta:zo,Ee=_.stencil?ea:Ur);let Re={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Qt(d.textureWidth,d.textureHeight,{format:Xn,type:_i,depthTexture:new pc(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Qt(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O($){for(let j=0;j<$.removed.length;j++){let ge=$.removed[j],Ee=M.indexOf(ge);Ee>=0&&(M[Ee]=null,b[Ee].disconnect(ge))}for(let j=0;j<$.added.length;j++){let ge=$.added[j],Ee=M.indexOf(ge);if(Ee===-1){for(let Re=0;Re<b.length;Re++)if(Re>=M.length){M.push(ge),Ee=Re;break}else if(M[Re]===null){M[Re]=ge,Ee=Re;break}if(Ee===-1)break}let ye=b[Ee];ye&&ye.connect(ge)}}let F=new k,X=new k;function B($,j,ge){F.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(ge.matrixWorld);let Ee=F.distanceTo(X),ye=j.projectionMatrix.elements,Re=ge.projectionMatrix.elements,Fe=ye[14]/(ye[10]-1),U=ye[14]/(ye[10]+1),K=(ye[9]+1)/ye[5],q=(ye[9]-1)/ye[5],Q=(ye[8]-1)/ye[0],Y=(Re[8]+1)/Re[0],re=Fe*Q,ne=Fe*Y,oe=Ee/(-Q+Y),ue=oe*-Q;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ue),$.translateZ(oe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ye[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let xe=Fe+oe,L=U+oe,C=re-ue,G=ne+(Ee-ue),J=K*U/L*xe,le=q*U/L*xe;$.projectionMatrix.makePerspective(C,G,J,le,xe,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let j=$.near,ge=$.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),R.near=w.near=E.near=j,R.far=w.far=E.far=ge,(P!==R.near||I!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,I=R.far),R.layers.mask=$.layers.mask|6,E.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let Ee=$.parent,ye=R.cameras;V(R,Ee);for(let Re=0;Re<ye.length;Re++)V(ye[Re],Ee);ye.length===2?B(R,E,w):R.projectionMatrix.copy(E.projectionMatrix),ce($,R,Ee)};function ce($,j,ge){ge===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ho*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function($){return p[$]};let W=null;function H($,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ee=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,Ee=!0);for(let U=0;U<ge.length;U++){let K=ge[U],q=null;if(f!==null)q=f.getViewport(K);else{let Y=u.getViewSubImage(d,K);q=Y.viewport,U===0&&(e.setRenderTargetTextures(v,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(v))}let Q=A[U];Q===void 0&&(Q=new Kt,Q.layers.enable(U),Q.viewport=new Ze,A[U]=Q),Q.matrix.fromArray(K.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(K.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(q.x,q.y,q.width,q.height),U===0&&(R.matrix.copy(Q.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ee===!0&&R.cameras.push(Q)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let U=u.getDepthInformation(ge[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let U=0;U<ge.length;U++){let K=ge[U].camera;if(K){let q=p[K];q||(q=new mc,p[K]=q);let Q=u.getCameraImage(K);q.sourceTexture=Q}}}}for(let ge=0;ge<b.length;ge++){let Ee=M[ge],ye=b[ge];Ee!==null&&ye!==void 0&&ye.update(Ee,j,l||o)}W&&W($,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let te=new Qm;te.setAnimationLoop(H),this.setAnimationLoop=function($){W=$},this.dispose=function(){}}},io=new sn,tM=new Oe;function nM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Id(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,io.copy(v),io.x*=-1,io.y*=-1,io.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(io.y*=-1,io.z*=-1),m.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(io)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function iM(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(g(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let M=e.render.frame;s[_.id]!==M&&(d(_),s[_.id]=M)}function h(_){let y=u();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,T=v.length;M<T;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let E=0,w=S.length;E<w;E++){let A=S[E];if(f(A,M,E,b)===!0){let R=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],I=0;for(let D=0;D<P.length;D++){let N=P[D],O=x(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,R+I,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,I),I+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,v,b){let M=_.value,T=y+"_"+v;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let S=b[T];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return b[T]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let T=0,S=y.length;T<S;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,A=E.length;w<A;w++){let R=E[w],P=Array.isArray(R.value)?R.value:[R.value];for(let I=0,D=P.length;I<D;I++){let N=P[I],O=x(N),F=v%b,X=F%O.boundary,B=F+X;v+=X,B!==0&&b-B<O.storage&&(v+=b-B),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=O.storage}}}let M=v%b;return M>0&&(v+=b-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var mu=class{constructor(e={}){let{canvas:t=Mm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=rn;let M=0,T=0,S=null,E=-1,w=null,A=new Ze,R=new Ze,P=null,I=new De(0),D=0,N=t.width,O=t.height,F=1,X=null,B=null,V=new Ze(0,0,N,O),ce=new Ze(0,0,N,O),W=!1,H=new sr,te=!1,$=!1,j=new Oe,ge=new k,Ee=new Ze,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Fe(){return S===null?F:1}let U=i;function K(z,pe){return t.getContext(z,pe)}try{let z={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){let pe="webgl2";if(U=K(pe,z),U===null)throw K(pe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let q,Q,Y,re,ne,oe,ue,xe,L,C,G,J,le,Z,fe,he,ae,se,ee,de,ve,Ce,Ae,ke;function ie(){q=new _b(U),q.init(),Ce=new j_(U,q),Q=new pb(U,q,e,Ce),Y=new K_(U,q),Q.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),re=new Eb(U),ne=new B_,oe=new J_(U,q,Y,ne,Q,Ce,re),ue=new gb(v),xe=new bb(v),L=new Iv(U),Ae=new fb(U,L),C=new Mb(U,L,re,Ae),G=new Tb(U,C,L,re),ee=new Sb(U,Q,oe),he=new mb(ne),J=new N_(v,ue,xe,q,Q,Ae,he),le=new nM(v,ne),Z=new O_,fe=new q_(q),se=new ub(v,ue,xe,Y,G,f,c),ae=new Z_(v,G,Q),ke=new iM(U,re,Q,Y),de=new db(U,q,re),ve=new wb(U,q,re),re.programs=J.programs,v.capabilities=Q,v.extensions=q,v.properties=ne,v.renderLists=Z,v.shadowMap=ae,v.state=Y,v.info=re}ie();let we=new Zd(v,U);this.xr=we,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let z=q.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=q.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(z){z!==void 0&&(F=z,this.setSize(N,O,!1))},this.getSize=function(z){return z.set(N,O)},this.setSize=function(z,pe,be=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=z,O=pe,t.width=Math.floor(z*F),t.height=Math.floor(pe*F),be===!0&&(t.style.width=z+"px",t.style.height=pe+"px"),this.setViewport(0,0,z,pe)},this.getDrawingBufferSize=function(z){return z.set(N*F,O*F).floor()},this.setDrawingBufferSize=function(z,pe,be){N=z,O=pe,F=be,t.width=Math.floor(z*be),t.height=Math.floor(pe*be),this.setViewport(0,0,z,pe)},this.getCurrentViewport=function(z){return z.copy(A)},this.getViewport=function(z){return z.copy(V)},this.setViewport=function(z,pe,be,_e){z.isVector4?V.set(z.x,z.y,z.z,z.w):V.set(z,pe,be,_e),Y.viewport(A.copy(V).multiplyScalar(F).round())},this.getScissor=function(z){return z.copy(ce)},this.setScissor=function(z,pe,be,_e){z.isVector4?ce.set(z.x,z.y,z.z,z.w):ce.set(z,pe,be,_e),Y.scissor(R.copy(ce).multiplyScalar(F).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(z){Y.setScissorTest(W=z)},this.setOpaqueSort=function(z){X=z},this.setTransparentSort=function(z){B=z},this.getClearColor=function(z){return z.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(z=!0,pe=!0,be=!0){let _e=0;if(z){let me=!1;if(S!==null){let Ne=S.texture.format;me=Ne===Uh||Ne===Fh||Ne===Cc}if(me){let Ne=S.texture.type,He=Ne===_i||Ne===Ur||Ne===Qo||Ne===ea||Ne===Ph||Ne===Lh,qe=se.getClearColor(),We=se.getClearAlpha(),nt=qe.r,it=qe.g,je=qe.b;He?(g[0]=nt,g[1]=it,g[2]=je,g[3]=We,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=nt,x[1]=it,x[2]=je,x[3]=We,U.clearBufferiv(U.COLOR,0,x))}else _e|=U.COLOR_BUFFER_BIT}pe&&(_e|=U.DEPTH_BUFFER_BIT),be&&(_e|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),se.dispose(),Z.dispose(),fe.dispose(),ne.dispose(),ue.dispose(),xe.dispose(),G.dispose(),Ae.dispose(),ke.dispose(),J.dispose(),we.dispose(),we.removeEventListener("sessionstart",Rt),we.removeEventListener("sessionend",Qn),ei.stop()};function Ie(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let z=re.autoReset,pe=ae.enabled,be=ae.autoUpdate,_e=ae.needsUpdate,me=ae.type;ie(),re.autoReset=z,ae.enabled=pe,ae.autoUpdate=be,ae.needsUpdate=_e,ae.type=me}function Te(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Se(z){let pe=z.target;pe.removeEventListener("dispose",Se),Le(pe)}function Le(z){Ue(z),ne.remove(z)}function Ue(z){let pe=ne.get(z).programs;pe!==void 0&&(pe.forEach(function(be){J.releaseProgram(be)}),z.isShaderMaterial&&J.releaseShaderCache(z))}this.renderBufferDirect=function(z,pe,be,_e,me,Ne){pe===null&&(pe=ye);let He=me.isMesh&&me.matrixWorld.determinant()<0,qe=yr(z,pe,be,_e,me);Y.setMaterial(_e,He);let We=be.index,nt=1;if(_e.wireframe===!0){if(We=C.getWireframeAttribute(be),We===void 0)return;nt=2}let it=be.drawRange,je=be.attributes.position,ut=it.start*nt,Et=(it.start+it.count)*nt;Ne!==null&&(ut=Math.max(ut,Ne.start*nt),Et=Math.min(Et,(Ne.start+Ne.count)*nt)),We!==null?(ut=Math.max(ut,0),Et=Math.min(Et,We.count)):je!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,je.count));let $t=Et-ut;if($t<0||$t===1/0)return;Ae.setup(me,_e,qe,be,We);let Dt,Tt=de;if(We!==null&&(Dt=L.get(We),Tt=ve,Tt.setIndex(Dt)),me.isMesh)_e.wireframe===!0?(Y.setLineWidth(_e.wireframeLinewidth*Fe()),Tt.setMode(U.LINES)):Tt.setMode(U.TRIANGLES);else if(me.isLine){let tt=_e.linewidth;tt===void 0&&(tt=1),Y.setLineWidth(tt*Fe()),me.isLineSegments?Tt.setMode(U.LINES):me.isLineLoop?Tt.setMode(U.LINE_LOOP):Tt.setMode(U.LINE_STRIP)}else me.isPoints?Tt.setMode(U.POINTS):me.isSprite&&Tt.setMode(U.TRIANGLES);if(me.isBatchedMesh)if(me._multiDrawInstances!==null)Vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount,me._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Tt.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let tt=me._multiDrawStarts,Ht=me._multiDrawCounts,yt=me._multiDrawCount,pi=We?L.get(We).bytesPerElement:1,Eo=ne.get(_e).currentProgram.getUniforms();for(let mi=0;mi<yt;mi++)Eo.setValue(U,"_gl_DrawID",mi),Tt.render(tt[mi]/pi,Ht[mi])}else if(me.isInstancedMesh)Tt.renderInstances(ut,$t,me.count);else if(be.isInstancedBufferGeometry){let tt=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,Ht=Math.min(be.instanceCount,tt);Tt.renderInstances(ut,$t,Ht)}else Tt.render(ut,$t)};function Xe(z,pe,be){z.transparent===!0&&z.side===bn&&z.forceSinglePass===!1?(z.side=un,z.needsUpdate=!0,Ei(z,pe,be),z.side=Ar,z.needsUpdate=!0,Ei(z,pe,be),z.side=bn):Ei(z,pe,be)}this.compile=function(z,pe,be=null){be===null&&(be=z),p=fe.get(be),p.init(pe),y.push(p),be.traverseVisible(function(me){me.isLight&&me.layers.test(pe.layers)&&(p.pushLight(me),me.castShadow&&p.pushShadow(me))}),z!==be&&z.traverseVisible(function(me){me.isLight&&me.layers.test(pe.layers)&&(p.pushLight(me),me.castShadow&&p.pushShadow(me))}),p.setupLights();let _e=new Set;return z.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let Ne=me.material;if(Ne)if(Array.isArray(Ne))for(let He=0;He<Ne.length;He++){let qe=Ne[He];Xe(qe,be,me),_e.add(qe)}else Xe(Ne,be,me),_e.add(Ne)}),p=y.pop(),_e},this.compileAsync=function(z,pe,be=null){let _e=this.compile(z,pe,be);return new Promise(me=>{function Ne(){if(_e.forEach(function(He){ne.get(He).currentProgram.isReady()&&_e.delete(He)}),_e.size===0){me(z);return}setTimeout(Ne,10)}q.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Je=null;function vt(z){Je&&Je(z)}function Rt(){ei.stop()}function Qn(){ei.start()}let ei=new Qm;ei.setAnimationLoop(vt),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(z){Je=z,we.setAnimationLoop(z),z===null?ei.stop():ei.start()},we.addEventListener("sessionstart",Rt),we.addEventListener("sessionend",Qn),this.render=function(z,pe){if(pe!==void 0&&pe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.parent===null&&pe.matrixWorldAutoUpdate===!0&&pe.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(pe),pe=we.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,pe,S),p=fe.get(z,y.length),p.init(pe),y.push(p),j.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),H.setFromProjectionMatrix(j,Pi,pe.reversedDepth),$=this.localClippingEnabled,te=he.init(this.clippingPlanes,$),m=Z.get(z,_.length),m.init(),_.push(m),we.enabled===!0&&we.isPresenting===!0){let Ne=v.xr.getDepthSensingMesh();Ne!==null&&wo(Ne,pe,-1/0,v.sortObjects)}wo(z,pe,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(X,B),Re=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Re&&se.addToRenderList(m,z),this.info.render.frame++,te===!0&&he.beginShadows();let be=p.state.shadowsArray;ae.render(be,z,pe),te===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=m.opaque,me=m.transmissive;if(p.setupLights(),pe.isArrayCamera){let Ne=pe.cameras;if(me.length>0)for(let He=0,qe=Ne.length;He<qe;He++){let We=Ne[He];on(_e,me,z,We)}Re&&se.render(z);for(let He=0,qe=Ne.length;He<qe;He++){let We=Ne[He];Ds(m,z,We,We.viewport)}}else me.length>0&&on(_e,me,z,pe),Re&&se.render(z),Ds(m,z,pe);S!==null&&T===0&&(oe.updateMultisampleRenderTarget(S),oe.updateRenderTargetMipmap(S)),z.isScene===!0&&z.onAfterRender(v,z,pe),Ae.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],te===!0&&he.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function wo(z,pe,be,_e){if(z.visible===!1)return;if(z.layers.test(pe.layers)){if(z.isGroup)be=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(pe);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||H.intersectsSprite(z)){_e&&Ee.setFromMatrixPosition(z.matrixWorld).applyMatrix4(j);let He=G.update(z),qe=z.material;qe.visible&&m.push(z,He,qe,be,Ee.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||H.intersectsObject(z))){let He=G.update(z),qe=z.material;if(_e&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Ee.copy(z.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ee.copy(He.boundingSphere.center)),Ee.applyMatrix4(z.matrixWorld).applyMatrix4(j)),Array.isArray(qe)){let We=He.groups;for(let nt=0,it=We.length;nt<it;nt++){let je=We[nt],ut=qe[je.materialIndex];ut&&ut.visible&&m.push(z,He,ut,be,Ee.z,je)}}else qe.visible&&m.push(z,He,qe,be,Ee.z,null)}}let Ne=z.children;for(let He=0,qe=Ne.length;He<qe;He++)wo(Ne[He],pe,be,_e)}function Ds(z,pe,be,_e){let me=z.opaque,Ne=z.transmissive,He=z.transparent;p.setupLightsView(be),te===!0&&he.setGlobalState(v.clippingPlanes,be),_e&&Y.viewport(A.copy(_e)),me.length>0&&zt(me,pe,be),Ne.length>0&&zt(Ne,pe,be),He.length>0&&zt(He,pe,be),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function on(z,pe,be,_e){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[_e.id]===void 0&&(p.state.transmissionRenderTarget[_e.id]=new Qt(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?cr:_i,minFilter:At,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Ne=p.state.transmissionRenderTarget[_e.id],He=_e.viewport||A;Ne.setSize(He.z*v.transmissionResolutionScale,He.w*v.transmissionResolutionScale);let qe=v.getRenderTarget(),We=v.getActiveCubeFace(),nt=v.getActiveMipmapLevel();v.setRenderTarget(Ne),v.getClearColor(I),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Re&&se.render(be);let it=v.toneMapping;v.toneMapping=Fr;let je=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),p.setupLightsView(_e),te===!0&&he.setGlobalState(v.clippingPlanes,_e),zt(z,be,_e),oe.updateMultisampleRenderTarget(Ne),oe.updateRenderTargetMipmap(Ne),q.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Et=0,$t=pe.length;Et<$t;Et++){let Dt=pe[Et],Tt=Dt.object,tt=Dt.geometry,Ht=Dt.material,yt=Dt.group;if(Ht.side===bn&&Tt.layers.test(_e.layers)){let pi=Ht.side;Ht.side=un,Ht.needsUpdate=!0,fi(Tt,be,_e,tt,Ht,yt),Ht.side=pi,Ht.needsUpdate=!0,ut=!0}}ut===!0&&(oe.updateMultisampleRenderTarget(Ne),oe.updateRenderTargetMipmap(Ne))}v.setRenderTarget(qe,We,nt),v.setClearColor(I,D),je!==void 0&&(_e.viewport=je),v.toneMapping=it}function zt(z,pe,be){let _e=pe.isScene===!0?pe.overrideMaterial:null;for(let me=0,Ne=z.length;me<Ne;me++){let He=z[me],qe=He.object,We=He.geometry,nt=He.group,it=He.material;it.allowOverride===!0&&_e!==null&&(it=_e),qe.layers.test(be.layers)&&fi(qe,pe,be,We,it,nt)}}function fi(z,pe,be,_e,me,Ne){z.onBeforeRender(v,pe,be,_e,me,Ne),z.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),me.onBeforeRender(v,pe,be,_e,z,Ne),me.transparent===!0&&me.side===bn&&me.forceSinglePass===!1?(me.side=un,me.needsUpdate=!0,v.renderBufferDirect(be,pe,_e,me,z,Ne),me.side=Ar,me.needsUpdate=!0,v.renderBufferDirect(be,pe,_e,me,z,Ne),me.side=bn):v.renderBufferDirect(be,pe,_e,me,z,Ne),z.onAfterRender(v,pe,be,_e,me,Ne)}function Ei(z,pe,be){pe.isScene!==!0&&(pe=ye);let _e=ne.get(z),me=p.state.lights,Ne=p.state.shadowsArray,He=me.state.version,qe=J.getParameters(z,me.state,Ne,pe,be),We=J.getProgramCacheKey(qe),nt=_e.programs;_e.environment=z.isMeshStandardMaterial?pe.environment:null,_e.fog=pe.fog,_e.envMap=(z.isMeshStandardMaterial?xe:ue).get(z.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&z.envMap===null?pe.environmentRotation:z.envMapRotation,nt===void 0&&(z.addEventListener("dispose",Se),nt=new Map,_e.programs=nt);let it=nt.get(We);if(it!==void 0){if(_e.currentProgram===it&&_e.lightsStateVersion===He)return Gi(z,qe),it}else qe.uniforms=J.getUniforms(z),z.onBeforeCompile(qe,v),it=J.acquireProgram(qe,We),nt.set(We,it),_e.uniforms=qe.uniforms;let je=_e.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(je.clippingPlanes=he.uniform),Gi(z,qe),_e.needsLights=Ti(z),_e.lightsStateVersion=He,_e.needsLights&&(je.ambientLightColor.value=me.state.ambient,je.lightProbe.value=me.state.probe,je.directionalLights.value=me.state.directional,je.directionalLightShadows.value=me.state.directionalShadow,je.spotLights.value=me.state.spot,je.spotLightShadows.value=me.state.spotShadow,je.rectAreaLights.value=me.state.rectArea,je.ltc_1.value=me.state.rectAreaLTC1,je.ltc_2.value=me.state.rectAreaLTC2,je.pointLights.value=me.state.point,je.pointLightShadows.value=me.state.pointShadow,je.hemisphereLights.value=me.state.hemi,je.directionalShadowMap.value=me.state.directionalShadowMap,je.directionalShadowMatrix.value=me.state.directionalShadowMatrix,je.spotShadowMap.value=me.state.spotShadowMap,je.spotLightMatrix.value=me.state.spotLightMatrix,je.spotLightMap.value=me.state.spotLightMap,je.pointShadowMap.value=me.state.pointShadowMap,je.pointShadowMatrix.value=me.state.pointShadowMatrix),_e.currentProgram=it,_e.uniformsList=null,it}function Si(z){if(z.uniformsList===null){let pe=z.currentProgram.getUniforms();z.uniformsList=sa.seqWithValue(pe.seq,z.uniforms)}return z.uniformsList}function Gi(z,pe){let be=ne.get(z);be.outputColorSpace=pe.outputColorSpace,be.batching=pe.batching,be.batchingColor=pe.batchingColor,be.instancing=pe.instancing,be.instancingColor=pe.instancingColor,be.instancingMorph=pe.instancingMorph,be.skinning=pe.skinning,be.morphTargets=pe.morphTargets,be.morphNormals=pe.morphNormals,be.morphColors=pe.morphColors,be.morphTargetsCount=pe.morphTargetsCount,be.numClippingPlanes=pe.numClippingPlanes,be.numIntersection=pe.numClipIntersection,be.vertexAlphas=pe.vertexAlphas,be.vertexTangents=pe.vertexTangents,be.toneMapping=pe.toneMapping}function yr(z,pe,be,_e,me){pe.isScene!==!0&&(pe=ye),oe.resetTextureUnits();let Ne=pe.fog,He=_e.isMeshStandardMaterial?pe.environment:null,qe=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ws,We=(_e.isMeshStandardMaterial?xe:ue).get(_e.envMap||He),nt=_e.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,it=!!be.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),je=!!be.morphAttributes.position,ut=!!be.morphAttributes.normal,Et=!!be.morphAttributes.color,$t=Fr;_e.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&($t=v.toneMapping);let Dt=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Tt=Dt!==void 0?Dt.length:0,tt=ne.get(_e),Ht=p.state.lights;if(te===!0&&($===!0||z!==w)){let Wn=z===w&&_e.id===E;he.setState(_e,z,Wn)}let yt=!1;_e.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Ht.state.version||tt.outputColorSpace!==qe||me.isBatchedMesh&&tt.batching===!1||!me.isBatchedMesh&&tt.batching===!0||me.isBatchedMesh&&tt.batchingColor===!0&&me.colorTexture===null||me.isBatchedMesh&&tt.batchingColor===!1&&me.colorTexture!==null||me.isInstancedMesh&&tt.instancing===!1||!me.isInstancedMesh&&tt.instancing===!0||me.isSkinnedMesh&&tt.skinning===!1||!me.isSkinnedMesh&&tt.skinning===!0||me.isInstancedMesh&&tt.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&tt.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&tt.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&tt.instancingMorph===!1&&me.morphTexture!==null||tt.envMap!==We||_e.fog===!0&&tt.fog!==Ne||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==he.numPlanes||tt.numIntersection!==he.numIntersection)||tt.vertexAlphas!==nt||tt.vertexTangents!==it||tt.morphTargets!==je||tt.morphNormals!==ut||tt.morphColors!==Et||tt.toneMapping!==$t||tt.morphTargetsCount!==Tt)&&(yt=!0):(yt=!0,tt.__version=_e.version);let pi=tt.currentProgram;yt===!0&&(pi=Ei(_e,pe,me));let Eo=!1,mi=!1,ka=!1,Vt=pi.getUniforms(),Ai=tt.uniforms;if(Y.useProgram(pi.program)&&(Eo=!0,mi=!0,ka=!0),_e.id!==E&&(E=_e.id,mi=!0),Eo||w!==z){Y.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Vt.setValue(U,"projectionMatrix",z.projectionMatrix),Vt.setValue(U,"viewMatrix",z.matrixWorldInverse);let ti=Vt.map.cameraPosition;ti!==void 0&&ti.setValue(U,ge.setFromMatrixPosition(z.matrixWorld)),Q.logarithmicDepthBuffer&&Vt.setValue(U,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Vt.setValue(U,"isOrthographic",z.isOrthographicCamera===!0),w!==z&&(w=z,mi=!0,ka=!0)}if(me.isSkinnedMesh){Vt.setOptional(U,me,"bindMatrix"),Vt.setOptional(U,me,"bindMatrixInverse");let Wn=me.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Vt.setValue(U,"boneTexture",Wn.boneTexture,oe))}me.isBatchedMesh&&(Vt.setOptional(U,me,"batchingTexture"),Vt.setValue(U,"batchingTexture",me._matricesTexture,oe),Vt.setOptional(U,me,"batchingIdTexture"),Vt.setValue(U,"batchingIdTexture",me._indirectTexture,oe),Vt.setOptional(U,me,"batchingColorTexture"),me._colorsTexture!==null&&Vt.setValue(U,"batchingColorTexture",me._colorsTexture,oe));let Ri=be.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&ee.update(me,be,pi),(mi||tt.receiveShadow!==me.receiveShadow)&&(tt.receiveShadow=me.receiveShadow,Vt.setValue(U,"receiveShadow",me.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(Ai.envMap.value=We,Ai.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&pe.environment!==null&&(Ai.envMapIntensity.value=pe.environmentIntensity),mi&&(Vt.setValue(U,"toneMappingExposure",v.toneMappingExposure),tt.needsLights&&$r(Ai,ka),Ne&&_e.fog===!0&&le.refreshFogUniforms(Ai,Ne),le.refreshMaterialUniforms(Ai,_e,F,O,p.state.transmissionRenderTarget[z.id]),sa.upload(U,Si(tt),Ai,oe)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(sa.upload(U,Si(tt),Ai,oe),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Vt.setValue(U,"center",me.center),Vt.setValue(U,"modelViewMatrix",me.modelViewMatrix),Vt.setValue(U,"normalMatrix",me.normalMatrix),Vt.setValue(U,"modelMatrix",me.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let Wn=_e.uniformsGroups;for(let ti=0,Mf=Wn.length;ti<Mf;ti++){let Fs=Wn[ti];ke.update(Fs,pi),ke.bind(Fs,pi)}}return pi}function $r(z,pe){z.ambientLightColor.needsUpdate=pe,z.lightProbe.needsUpdate=pe,z.directionalLights.needsUpdate=pe,z.directionalLightShadows.needsUpdate=pe,z.pointLights.needsUpdate=pe,z.pointLightShadows.needsUpdate=pe,z.spotLights.needsUpdate=pe,z.spotLightShadows.needsUpdate=pe,z.rectAreaLights.needsUpdate=pe,z.hemisphereLights.needsUpdate=pe}function Ti(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(z,pe,be){let _e=ne.get(z);_e.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),ne.get(z.texture).__webglTexture=pe,ne.get(z.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:be,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,pe){let be=ne.get(z);be.__webglFramebuffer=pe,be.__useDefaultFramebuffer=pe===void 0};let di=U.createFramebuffer();this.setRenderTarget=function(z,pe=0,be=0){S=z,M=pe,T=be;let _e=!0,me=null,Ne=!1,He=!1;if(z){let We=ne.get(z);if(We.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(U.FRAMEBUFFER,null),_e=!1;else if(We.__webglFramebuffer===void 0)oe.setupRenderTarget(z);else if(We.__hasExternalTextures)oe.rebindTextures(z,ne.get(z.texture).__webglTexture,ne.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let je=z.depthTexture;if(We.__boundDepthTexture!==je){if(je!==null&&ne.has(je)&&(z.width!==je.image.width||z.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(z)}}let nt=z.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(He=!0);let it=ne.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(it[pe])?me=it[pe][be]:me=it[pe],Ne=!0):z.samples>0&&oe.useMultisampledRTT(z)===!1?me=ne.get(z).__webglMultisampledFramebuffer:Array.isArray(it)?me=it[be]:me=it,A.copy(z.viewport),R.copy(z.scissor),P=z.scissorTest}else A.copy(V).multiplyScalar(F).floor(),R.copy(ce).multiplyScalar(F).floor(),P=W;if(be!==0&&(me=di),Y.bindFramebuffer(U.FRAMEBUFFER,me)&&_e&&Y.drawBuffers(z,me),Y.viewport(A),Y.scissor(R),Y.setScissorTest(P),Ne){let We=ne.get(z.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We.__webglTexture,be)}else if(He){let We=pe;for(let nt=0;nt<z.textures.length;nt++){let it=ne.get(z.textures[nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+nt,it.__webglTexture,be,We)}}else if(z!==null&&be!==0){let We=ne.get(z.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,We.__webglTexture,be)}E=-1},this.readRenderTargetPixels=function(z,pe,be,_e,me,Ne,He,qe=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ne.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We){Y.bindFramebuffer(U.FRAMEBUFFER,We);try{let nt=z.textures[qe],it=nt.format,je=nt.type;if(!Q.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pe>=0&&pe<=z.width-_e&&be>=0&&be<=z.height-me&&(z.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qe),U.readPixels(pe,be,_e,me,Ce.convert(it),Ce.convert(je),Ne))}finally{let nt=S!==null?ne.get(S).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(z,pe,be,_e,me,Ne,He,qe=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=ne.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We)if(pe>=0&&pe<=z.width-_e&&be>=0&&be<=z.height-me){Y.bindFramebuffer(U.FRAMEBUFFER,We);let nt=z.textures[qe],it=nt.format,je=nt.type;if(!Q.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,Ne.byteLength,U.STREAM_READ),z.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+qe),U.readPixels(pe,be,_e,me,Ce.convert(it),Ce.convert(je),0);let Et=S!==null?ne.get(S).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,Et);let $t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wm(U,$t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ne),U.deleteBuffer(ut),U.deleteSync($t),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,pe=null,be=0){let _e=Math.pow(2,-be),me=Math.floor(z.image.width*_e),Ne=Math.floor(z.image.height*_e),He=pe!==null?pe.x:0,qe=pe!==null?pe.y:0;oe.setTexture2D(z,0),U.copyTexSubImage2D(U.TEXTURE_2D,be,0,0,He,qe,me,Ne),Y.unbindTexture()};let Ba=U.createFramebuffer(),ml=U.createFramebuffer();this.copyTextureToTexture=function(z,pe,be=null,_e=null,me=0,Ne=null){Ne===null&&(me!==0?(Vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ne=me,me=0):Ne=0);let He,qe,We,nt,it,je,ut,Et,$t,Dt=z.isCompressedTexture?z.mipmaps[Ne]:z.image;if(be!==null)He=be.max.x-be.min.x,qe=be.max.y-be.min.y,We=be.isBox3?be.max.z-be.min.z:1,nt=be.min.x,it=be.min.y,je=be.isBox3?be.min.z:0;else{let Ri=Math.pow(2,-me);He=Math.floor(Dt.width*Ri),qe=Math.floor(Dt.height*Ri),z.isDataArrayTexture?We=Dt.depth:z.isData3DTexture?We=Math.floor(Dt.depth*Ri):We=1,nt=0,it=0,je=0}_e!==null?(ut=_e.x,Et=_e.y,$t=_e.z):(ut=0,Et=0,$t=0);let Tt=Ce.convert(pe.format),tt=Ce.convert(pe.type),Ht;pe.isData3DTexture?(oe.setTexture3D(pe,0),Ht=U.TEXTURE_3D):pe.isDataArrayTexture||pe.isCompressedArrayTexture?(oe.setTexture2DArray(pe,0),Ht=U.TEXTURE_2D_ARRAY):(oe.setTexture2D(pe,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,pe.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,pe.unpackAlignment);let yt=U.getParameter(U.UNPACK_ROW_LENGTH),pi=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Eo=U.getParameter(U.UNPACK_SKIP_PIXELS),mi=U.getParameter(U.UNPACK_SKIP_ROWS),ka=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Dt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,it),U.pixelStorei(U.UNPACK_SKIP_IMAGES,je);let Vt=z.isDataArrayTexture||z.isData3DTexture,Ai=pe.isDataArrayTexture||pe.isData3DTexture;if(z.isDepthTexture){let Ri=ne.get(z),Wn=ne.get(pe),ti=ne.get(Ri.__renderTarget),Mf=ne.get(Wn.__renderTarget);Y.bindFramebuffer(U.READ_FRAMEBUFFER,ti.__webglFramebuffer),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,Mf.__webglFramebuffer);for(let Fs=0;Fs<We;Fs++)Vt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.get(z).__webglTexture,me,je+Fs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.get(pe).__webglTexture,Ne,$t+Fs)),U.blitFramebuffer(nt,it,He,qe,ut,Et,He,qe,U.DEPTH_BUFFER_BIT,U.NEAREST);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(me!==0||z.isRenderTargetTexture||ne.has(z)){let Ri=ne.get(z),Wn=ne.get(pe);Y.bindFramebuffer(U.READ_FRAMEBUFFER,Ba),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,ml);for(let ti=0;ti<We;ti++)Vt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ri.__webglTexture,me,je+ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ri.__webglTexture,me),Ai?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wn.__webglTexture,Ne,$t+ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wn.__webglTexture,Ne),me!==0?U.blitFramebuffer(nt,it,He,qe,ut,Et,He,qe,U.COLOR_BUFFER_BIT,U.NEAREST):Ai?U.copyTexSubImage3D(Ht,Ne,ut,Et,$t+ti,nt,it,He,qe):U.copyTexSubImage2D(Ht,Ne,ut,Et,nt,it,He,qe);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ai?z.isDataTexture||z.isData3DTexture?U.texSubImage3D(Ht,Ne,ut,Et,$t,He,qe,We,Tt,tt,Dt.data):pe.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,Ne,ut,Et,$t,He,qe,We,Tt,Dt.data):U.texSubImage3D(Ht,Ne,ut,Et,$t,He,qe,We,Tt,tt,Dt):z.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ne,ut,Et,He,qe,Tt,tt,Dt.data):z.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ne,ut,Et,Dt.width,Dt.height,Tt,Dt.data):U.texSubImage2D(U.TEXTURE_2D,Ne,ut,Et,He,qe,Tt,tt,Dt);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pi),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Eo),U.pixelStorei(U.UNPACK_SKIP_ROWS,mi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ka),Ne===0&&pe.generateMipmaps&&U.generateMipmap(Ht),Y.unbindTexture()},this.initRenderTarget=function(z){ne.get(z).__webglFramebuffer===void 0&&oe.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?oe.setTextureCube(z,0):z.isData3DTexture?oe.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?oe.setTexture2DArray(z,0):oe.setTexture2D(z,0),Y.unbindTexture()},this.resetState=function(){M=0,T=0,S=null,Y.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Kd=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,s1=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,rM=`
  uniform float layer;
  ${s1}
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
`,o1=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,a1=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,sM=`
  uniform vec2 size;
  ${o1}
  ${a1}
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
`,c1=`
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
`,oM=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${Kd}
  ${c1}
  ${a1}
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
`,aM=`
  ${Kd}
  ${c1}
  ${s1}
  ${o1}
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
`,cM=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,lM=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${Kd}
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
`,hM="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function uM(n,e,t){let i=new Yi,r=new Pr,s=new Ve(new bt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let h=[s.geometry],u={depthBuffer:!1,type:_i},d={...u,minFilter:At,magFilter:St};function f(R,P,I={}){let D=new xt({vertexShader:hM,fragmentShader:R,uniforms:P,defines:I,depthTest:!1,depthWrite:!1});return h.push(D),D}function g(R,P,I=!0,D=0){s.material=P,R.texture.generateMipmaps=I&&R.texture.minFilter===At,n.setRenderTarget(R,D),n.render(i,r)}let x=64,m=x.toFixed(1),p={value:0},_=new sc(x,x,x,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=jt;let y=f(rM,{layer:p},{SIZE:m});for(let R=0;R<x;R++)p.value=R,g(_,y,R===x-1,R);let v={value:_.texture},b=new Qt(1024,704,u);g(b,f(sM,{noise:v,size:{value:new Me(1024,704)}})),h.push(_,b);let M=e*2,T=Math.round(e*1.17),S=new Qt(M,T,d),E=new Qt(M,T,{...d,format:us});g(E,f(aM,{noise:v,extent:{value:e}}));let w=f(oM,{noise:v,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),A=8;S.scissorTest=!0;for(let R=0;R<A;R++){let P=Math.floor(T*R/A);S.scissor.set(0,P,M,Math.floor(T*(R+1)/A)-P),g(S,w,R===A-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let R of h)R.dispose();return{clouds:S,surface:E,extent:e,users:0}}var vu=new WeakMap;function fM(n){let e=vu.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),vu.delete(n))}function r1(n,e=new k){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var xu=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function dM(n,e=new k){let i=Math.floor(n/9.5),r=n-i*9.5,s=lt.smoothstep(r,2,3.3)*(1-lt.smoothstep(r,3.3,6.6)),[o,a]=xu[(i*2%xu.length+xu.length)%xu.length];return e.set(o,a,s)}function yu(n){let e=r1(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new k}},i=new xt({uniforms:t,vertexShader:cM,fragmentShader:lM,depthWrite:!1}),r=new Ve(new bt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new Me,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,h=vu.get(c);if(!(o===c&&h?.extent>=l&&t.clouds.value===h.clouds.texture&&t.surface.value===h.surface.texture)){if(!h||h.extent<l){let u=uM(c,l,l>704?96:64);h&&(h.clouds.dispose(),h.surface.dispose(),u.users=h.users),vu.set(c,h=u)}o||h.users++,o=c,t.clouds.value=h.clouds.texture,t.surface.value=h.surface.texture}},i.addEventListener("dispose",()=>{o&&fM(o),o=null}),n.add(r);function a(c,l){let h=Number.isFinite(l?.dawn)?lt.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),dM(c,t.strike.value)),t.night.value=1-lt.smoothstep(h,.08,.4),r1(h,e)}return{update:a,sun:e}}function Vn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new $e,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=l1(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=l1(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function l1(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new rt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Br=Math.PI*2,ca=461329,Nc=1579814,Jd=662328,bu=1127786,Gn=15115087,ji=16764291,Ji=9391138,Uc=4275002,_u=2301730,Bc=15125937;function oo(n){let e=new Map;function t(c,l,h,u=0,d=0,f=0){let g=h.index?h.toNonIndexed():h;g.translate(u,d,f);let x=g.attributes.position,m=new De(l),p=new Float32Array(x.count*3),_=new Float32Array(x.count*2);for(let y=0;y<x.count;y++)m.toArray(p,3*y),_[y*2]=(x.getX(y)+x.getZ(y)*.38)/95,_[y*2+1]=(x.getY(y)+x.getZ(y)*.19)/95;g.setAttribute("color",new rt(p,3)),g.setAttribute("uv",new rt(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,h,u,d,f){let g=new _t(h.map(([x,m])=>new Me(x,m)));t(c,l,new Rn(g,{depth:d,bevelEnabled:f>0,bevelSegments:3,bevelThickness:f,bevelSize:f}),0,0,u-d-f)}function r(c,l,h,u,d=8){let f=new ri(h.map(g=>new k(...g)));t(c,l,new Ki(f,(h.length-1)*5,u,d))}function s(c,l,h,u,d,f,g,x=f,m=40){let p=new Ot(f,x,g,m).rotateX(Math.PI/2);t(c,l,p,h,u,d-g/2)}function o(c,l,h,u,d,f,g){t(c,l,new as(f,g,8,f>25?56:28),h,u,d)}function a(c=!1){for(let[l,h]of e){let u=Vn(h),d=new Ve(u,l);if(n.add(d),c){let f=d.clone();f.scale.x=-1,n.add(f)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function u1(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new Zi(t);return r.colorSpace=rn,r.anisotropy=4,r}function pM(){let n=u1(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Br/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=jt;let e=(t,i,r)=>new Ut({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new An({vertexColors:!0,color:new De(1.6,1.6,1.6)}),lamp:new An({vertexColors:!0})}}function f1(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*Br/8,d=u+(a?1:-1)*Br/16,f=s*(h%2?.74:1),g=[f*Math.cos(u),f*Math.sin(u),0],x=[s*.29*Math.cos(d),s*.29*Math.sin(d),.4];c.push(0,0,s*.26,...a?g:x,...a?x:g)}let l=new $e;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?ji:Gn,l,t,i,r)}}function mM(n,{metal:e,shell:t,edge:i}){let r=oo(n),s=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new qs(s(x).map(([m,p])=>new Me(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,_]of[[a,-27,Jd,7],[c,-15,Bc,7]]){let y=o(x);r.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let h=o(c).map(([x,m])=>[x*.944,m-12]);r.plate(t,Nc,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([x,m])=>[x*.94,m-3]);r.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,_,y,v]of[[a,0,-22,10,ca,t],[a,4,-14,2.7,ji,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Ji,e],[c,3,-9,3.4,Gn,e],[c,5,-7,1.25,ji,e],[l,4,6,4,Nc,e],[l,0,9,1.1,Ji,e]])r.wire(v,y,s(x).map(([b,M])=>[b,M+m,p]),_);r.wire(e,Gn,s(c).map(([x,m])=>[.944*x,m-12,2]),2.4),r.finish();let d=oo(n),f=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,Jd,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,_,y]of[[24,-29,25,Nc,t],[15,-14,13,Ji,e],[10,-8,8,Bc,t],[1,-5,3,ji,e],[0,-2,1,10344186,i],[20,-4,2,Gn,e],[39,-9,4,Ji,e]])d.wire(y,_,f.map(([v,b],M)=>[v+x*Math.min(1,M/3),b,m-(M===0?32:0)]),p);d.wire(e,Ji,g.map(([x,m])=>[x+18,m,-17]),12),d.wire(e,ji,g.map(([x,m])=>[x+16,m,-6]),3),d.wire(e,Gn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,Gn,702,-71,0,4,8,5,12),d.finish(!0)}function h1(n){let e=n==="attitude",t=n==="trim",i=u1(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;r.fillRect(-h/2,52*l,h,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Br),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Br/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=h?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),r.restore(),!e&&h&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new An({map:i,color:new De(1.65,1.65,1.65)})}function gM(n,{metal:e,shell:t,edge:i,lamp:r}){let s=oo(n),o=h1("trim");function a(p,_,y,v){s.disc(t,ca,_,y,7,v+7,9,v+10),s.disc(e,Ji,_,y,12,v+4,6,v+7),s.rim(e,ji,_,y,12,v+3,2.3),s.rim(e,ca,_,y,13,v,1.55);let b=new Ve(new $i(v,64),p==="trim"?o:h1(p));return b.position.set(_,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,Gn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,Ji,p*_,y,5,4.3,5,5,12),s.disc(e,ca,p*_,y,5.4,2,1,2,6)}s.finish();let u=new ft,d=oo(u);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,ji,0,0,4,4,3,5,16),d.finish();let f=u.clone();u.position.copy(l.position),f.position.copy(h.position),n.add(u,f);let g=oo(n),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Ji,x,12,18,5),g.plate(e,ji,x,14,5,3),g.plate(t,Nc,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,Gn,m,12,16,5),g.plate(t,bu,m,14,4,2);for(let p=0;p<3;p++){let _=364+28*p;g.disc(e,ca,_,-313,19,12,4,13,24),g.rim(e,Gn,_,-313,19,9.5,1.8),g.cast(r,16777215,new vi(8,16,10).scale(1,1,.49),_,-313,19)}for(let[p,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,ca,p,_,y+2,20,3,21),g.disc(e,Ji,p,_,y+12,16,10,18);for(let v=0;v<20;v++){let b=Br*v/20;g.cast(e,Gn,new dt(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),_+16.6*Math.sin(b),y+7)}g.rim(e,ji,p,_,y+12,15.5,1.4),g.disc(e,Gn,p,_,y+12.5,14.3,2),g.wire(e,Ji,[[p-5,_+12,y+13],[p-2,_+5,y+13]],1)}return g.finish(!0),{needle:u,second:f,horizon:c}}function xM(n,{glove:e,metal:t}){let i=new k(278,42,10),r=new k(.61,-.51,.67).normalize(),s=new k(-.46,.65,.86).projectOnPlane(r).normalize(),o=new k().crossVectors(r,s),a=new Oe().makeBasis(o,r,s).setPosition(i),c=(m,p,_=0)=>new k(Math.sin(_)*p,m,Math.cos(_)*p).applyMatrix4(a);function l(m,p,_,y=0,v=Br){let b=_.map(([T,S])=>new Me(S,T)),M=new Lr(b,Math.ceil(32*v/Br),y,v);n.cast(m,p,M.applyMatrix4(a))}let h=(m,p,_)=>n.wire(t,Gn,m.map(([y,v])=>c(y,v,p).toArray()),_,6);l(e,Uc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,Bc,d,-.44,.97);for(let m of[-.44,.53])h(d,m,1.25);l(e,Bc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,Jd,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,Gn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let f=c(103,50.5);f1(n,t,f.x,f.y,f.z,14,new Ct().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],v=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[_+5,p-1,-22],[_,p-4,-7],[_+4,p-8,7]];n.wire(e,_u,v,y,12),n.cast(e,Uc,new vi(y,12,8).scale(1,.98,1.2),...v[5]),n.wire(e,Uc,v.slice(1,5),y+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,_u,x,16,14),n.wire(e,Uc,x.slice(1,4),17.2,14),n.cast(e,Uc,new vi(15.9,16,12),...x[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function vM(n,e){let{shell:t,glove:i,metal:r}=e,s=oo(n);s.plate(t,Nc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Ji,0,0,7,59,41,56),s.disc(t,bu,0,0,21,51,15,60),s.rim(r,Gn,0,0,21,48.5,4.4),s.disc(i,_u,0,0,22,44,6),s.rim(r,ji,0,0,22,43,1.3),f1(s,r,0,0,23,32),s.finish();let o=oo(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,_u,a,2,20,9),o.plate(r,Gn,a,8,5,5),o.plate(t,bu,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,Gn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,Bc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,ji,new vi(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,bu,new vi(20,24,12).scale(1,.42,.76),234,98,-2),xM(o,e),o.finish(!0)}function d1(n){let e=new ft;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new ft;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=pM();mM(e,i);let r=gM(e,i);vM(t,i),n.add(e);function s(o,a,c){let l=lt.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Br*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var x1={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Eu=n=>Object.freeze({...x1,...n}),kc=Eu({}),ao=n=>Eu({mode:"training",...n}),Mu=n=>Eu({mode:"rehearsal",...n}),wu=n=>[n,n],p1=2,yM=["contain","outcome","solved"];function bM(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>Eu({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===p1?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===p1?"":"A"});default:return kc}}var m1={approved:wu(ao({receipt:"Pending"})),pair:wu(ao({receipt:"AB"})),extra:[ao({receipt:"AB",releasing:"C"}),ao({receipt:"AB",blocked:"C"})],queue:wu(ao({held:"A",counter:"A",receipt:"Pending"}))},g1=ao({receipt:"A",counter:"A"}),_M=ao({receipt:"Empty",blocked:"A"});function MM(n,e){return n==="contain"?Mu({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?Mu({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?Mu({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?Mu({blocked:"B",counter:"A",receipt:"A"}):kc}function v1(n,e,t){let i=wu(kc),r=kc,s=yM.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?bM(t[o],e?.row??1,!s):kc),s&&(r=MM(n,e?.policy))):Object.hasOwn(m1,n)?i=m1[n]:n==="comparison"&&e?.choice&&(i=[g1,e.choice==="WITHDRAW"?_M:g1]),{wings:i,spine:r}}var wM="ABC",Qe={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},ds=17,EM=.42;function SM(n,e=new Float32Array(ds)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[Qe.gate]=n.blocked?0:n.held?EM:1,e[Qe.latch]=n.held?1:0,e[Qe.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[Qe.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=wM[i];e[Qe.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[Qe.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[Qe.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[Qe.clear+i]=n.retired===r?1:0}return e[Qe.glow]=n.live?1:0,e[Qe.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var kr=1.1,TM=n=>n*n*(3-2*n);function y1(){let n=new Float32Array(ds),e=new Float32Array(ds),t=new Float32Array(ds),i=new Float32Array(ds),r=new Float32Array(ds),s=null,o=null,a=kr;function c(){let u=!1,d=!1;for(let g=0;g<3;g++){let x=n[Qe.travel+g],m=e[Qe.travel+g];Math.min(x,m)<1.5&&Math.max(x,m)>1.5&&(u=!0),Math.abs(x-m)>.01&&(d=!0)}let f=(g,x,m)=>{i[g]=x,r[g]=m};for(let g=0;g<ds;g++)f(g,.1,.6);e[Qe.gate]>n[Qe.gate]?f(Qe.gate,0,.34):f(Qe.gate,u?.8:0,u?1:.46),e[Qe.latch]>n[Qe.latch]?f(Qe.latch,d?.62:.1,d?1:.5):f(Qe.latch,0,.3);for(let g=0;g<3;g++){let x=e[Qe.lids+g]>n[Qe.lids+g];f(Qe.lids+g,x?.04:.5,x?.46:.94);let m=Math.min(n[Qe.travel+g],e[Qe.travel+g])>=1.9;if(f(Qe.travel+g,m?0:.2,m?.42:.92),f(Qe.clear+g,.12,.84),g<2){let p=e[Qe.stamps+g]>n[Qe.stamps+g];f(Qe.stamps+g,p?.46:0,p?1:.46)}}}function l(u,d=!1){if(u===o&&!(d&&a<kr))return!1;o=u;let f="";for(let x in x1)f+=u[x]+"|";if(f===s&&!(d&&a<kr))return!1;let g=s===null;return f!==s&&(n.set(t),SM(u,e),s=f,a=0,c()),(g||d)&&(t.set(e),a=kr),!0}function h(u){if(a>=kr)return!1;a=Math.min(kr,a+Math.max(0,u));let d=a/kr;for(let f=0;f<ds;f++){let g=a>=kr?1:Math.min(1,Math.max(0,(d-i[f])/(r[f]-i[f])));t[f]=g===1?e[f]:n[f]+(e[f]-n[f])*TM(g)}return!0}return{aim:l,advance:h,values:t,settled:()=>a>=kr}}var fa=Math.PI*2,{lerp:pn,smoothstep:Qi}=lt,Gc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Oc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var M1=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ui(n,e,t){let[i,r,s]=Gc[n],o=Oc(r,e),a=Oc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[Oc(i,e),pn(o,a,t),M1(n,e)+c]}var ha=Math.atan(.57),lo=Math.cos(ha),ms=Math.sin(ha),da=.66,si=.74,ua=n=>1.867+.57*n,op=ua(si)+.1,np=1.471,ip=.1353,b1=.58,_1=1.205,ur=(n,e,t,i=0)=>({color:new De(n),metal:e,rough:t,kind:i}),AM=0,RM=1,CM=2,IM=3,PM=4,at=ur(14194239,.97,.25),en=ur(15908201,.97,.17),Fi=ur(9064232,.94,.34),hr=ur(5922150,.9,.36),mn=ur(659483,.35,.62),Cn=ur(2830136,.84,.42),LM=ur(663911,.1,.24),jd=ur(14732192,.02,.36,IM),DM=ur(15983810,0,.5),FM={...LM,kind:RM},w1={...Fi,kind:PM},Tu={...at,kind:CM};function zc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new rt(o,3)),n.setAttribute("finish",new rt(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function Qd(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function UM(n){let{position:e}=n.attributes,{index:t}=n,i=new k,r=new k,s=new k,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var Hc=n=>{let e=Vn(n);for(let t of n)t.dispose();return e};function tn(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new _t([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new Me(a,c)));return new Rn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function er(n,e,t,i=.004){let r=new _t(n.map(([s,o])=>new Me(s,o)));return new Rn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function NM(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new k;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function Au(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,v)=>y.map((b,M)=>b+v[M]/i),[0,0,0])),c=e?1:i,l=e?i:1,h=0,u=a.map((_,y)=>h+=y?Math.hypot(..._.map((v,b)=>v-a[y-1][b])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((v,b)=>{let M=0;for(let T=0;T<=l;T++){let S=v[(_+T)%i],E=v[(_+T+1)%i];if(r.push(...S),s.push(u[b],M),M+=Math.hypot(S[0]-E[0],S[1]-E[1],S[2]-E[2]),b&&T){let w=y+b*(l+1)+T,A=w-l-1;o.push(A-1,A,w-1,w-1,A,w)}}})}let d=new k,f=new k,g=new k,x=(_,y)=>_.fromArray(r,y*3);if(x(d,o[0]),x(f,o[1]),x(g,o[2]),f.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(f).add(g).divideScalar(3).sub(new k(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let v=r.length/3;for(let T of n[_])r.push(...T),s.push(T[0],T[1]);x(d,v),x(f,v+1),x(g,v+2);let b=new k(...a[_]).sub(new k(...a[y])),M=f.clone().sub(d).cross(g.clone().sub(d)).dot(b)<0;for(let T=1;T<i-1;T++)o.push(v,v+(M?T+1:T),v+(M?T:T+1))}let p=new $e;return p.setAttribute("position",new Pe(r,3)),p.setAttribute("uv",new Pe(s,2)),p.setIndex(o),p.computeVertexNormals(),p}var rp=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*fa/n),Math.sin(i*fa/n))),Su=(n,e=96,t=0,i=fa)=>new Lr(n.map(([r,s])=>new Me(r,s)),e,t,i).rotateX(Math.PI/2),co=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function Vc(n,e){let t=new bt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var BM={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function sp(n,e,t=.004){let i=e/6,r=e*.15;return Hc(BM[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new dt(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var E1=`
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
  }`,S1=`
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
  }`,kM=`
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
  }`;function ep(n,{exterior:e=!1,iris:t=!1}={}){let i=new Ut({vertexColors:!0});return(e||t)&&(i.side=bn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(da).toFixed(6)}, sinToe = ${Math.sin(da).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${si.toFixed(4)} * hand, ${op.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${E1}
        ${S1}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${kM}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var Ru=6;function OM(n){return new xt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${Ru}];
      uniform vec3 runner[${Ru}];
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
      }`})}function zM(n){return new xt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:bn,forceSinglePass:!0,vertexShader:`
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
      ${E1}
      ${S1}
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
      }`})}function HM(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(x,m,p)=>x.map((_,y)=>_+m[y]*p),s=x=>{let m=Math.hypot(...x)||1;return x.map(p=>p/m)},o=[0,1].map(x=>Array.from({length:97},(m,p)=>Ui(n,p/96,x)).flat());function a([x,m,p],_){let y=1/0;for(let v=3;v<_.length;v+=3){let b=x-_[v-3],M=m-_[v-2],T=p-_[v-1],S=_[v]-_[v-3],E=_[v+1]-_[v-2],w=_[v+2]-_[v-1],A=Math.min(1,Math.max(0,(b*S+M*E+T*w)/(S*S+E*E+w*w)));y=Math.min(y,(b-S*A)**2+(M-E*A)**2+(T-w*A)**2)}return Math.sqrt(y)}let c=[],l=[],h=[],u=[],d=0,f=null;for(let x=0;x<=t+1;x++){let m=Math.min(1,x/t),p=x>t,_=s(r(Ui(n,Math.min(1,m+.004),.5),Ui(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ui(n,m,.34);f&&(d+=p?i:Math.hypot(...r(y,f,-1))),f=y;let v=Math.max(4e-4,Math.hypot(...r(Ui(n,m,0),Ui(n,m,1),-1)));e.forEach((b,M)=>{let T=b<0?0:b>1?1:b,S=Ui(n,m,T),E,w;if(T!==b){let R=r(S,Ui(n,m,b<0?.3:.7),-1),P=R[0]*_[0]+R[1]*_[1]+R[2]*_[2];S=r(S,s(r(R,_,-P)),i)}p&&(S=r(S,_,i)),E=a(S,o[0])*(b<0||p?-1:1),w=a(S,o[1])*(b>1||p?-1:1);let A=c.length/3;if(c.push(...S),l.push(m,T),h.push(E,w,d,n+v),x<=t&&M<e.length-1){let R=A+e.length;u.push(A,A+1,R,R,A+1,R+1)}})}let g=new $e;return g.setAttribute("position",new Pe(c,3)),g.setAttribute("uv",new Pe(l,2)),g.setAttribute("form",new Pe(h,4)),g.setIndex(u),g.computeVertexNormals(),g}function VM(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(h=>new De(h)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let h=0;h<=c;h++){let u=h/c;e.forEach((d,f)=>{let g=Ui(n,u,d),x=i.length/3;f>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(Ui(n,u,0)[1]-Ui(n,u,1)[1])),i.push(...g),r.push(u,d),s.push(...t[f].toArray()),h<c&&f<a-1&&o.push(x,x+1,x+a,x+a,x+1,x+a+1)})}let l=new $e;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(r,2)),l.setIndex(o),l.computeVertexNormals(),zc(l,ur(16777215,.39,.3)),l.setAttribute("color",new Pe(s,3)),l}function GM(){let n=[];for(let e of[-1,1])Gc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*Oc(t,c),y:Oc(i,c),z:M1(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var ps=(n,e,t=0,i=0,r=0)=>n.rotateZ(ha).translate(e+t*lo-i*ms,ua(e)+t*ms+i*lo,r);function tp(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,h])=>{let u=a?si+h/Math.tan(da)+l*ms+c:o;return[u-l*ms,ua(u)+l*lo,h]});return Au([s(e,i,.021),s(t,r,-.021)])}var la=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function WM(n,e){let t=f=>f.rotateY(-da).translate(si,op,0);for(let[f,g,x,m,p]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,v)=>n(y,tp(v,f,g,x,m));_(Cn,la(.043,.008,-.046)),_(Fi,la(.021,-.046,-.064)),_(mn,la(.03,.0105,.004));for(let y of[-.0385,.0385])_(at,rp(8,(v,b)=>[y+.0078*v,.0115+.0078*b])),_(en,la(y*.56+.0022,.0135,.008,y*.56-.0022));e(tp(la(.0046,.015,.008),f,g,x,m),12906751,p),e(tp(la(.0125,.013,.008),f,g,x,m),2066120,p)}for(let f=0;f<26;f++){let g=.16+f*.044;Math.abs(g-si)>.075&&n(f%4?Fi:en,ps(new dt(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-si)>.075&&n(f%4?Fi:en,ps(new dt(.0036,.0085,.004),g,0,-.0285,.012))}for(let f of[.175,.385,1.12,1.235]){n(at,ps(tn(.026,.112,.088,.004),f,0,0,-.022));for(let g of[-.047,.047])n(en,ps(new Ot(.0065,.0075,.008,10).rotateX(Math.PI/2),f,0,g,.025))}let i=(f,g,x=80)=>n(f,t(Su(g,x)));i(hr,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(at,co(.3855,.064,.019,-62,198,11)),i(mn,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(en,co(.3605,.0625,.003,-20,200,4)),i(FM,[[.358,.061],[.318,.061]]),i(en,co(.3158,.0625,.0028,-20,200,4)),i(mn,[[.3135,.061],[.313,.05],[.3105,.05]]),i(at,co(.3042,.056,.009,10,232,7)),i(Fi,[[.2995,.052],[.2995,.017]]),i(mn,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(hr,[[.2995,-.017],[.2995,-.078]],56),i(at,co(.3065,-.082,.0095,130,340,5),56),i(Cn,[[.314,-.088],[.366,-.09]],56),i(at,co(.374,-.09,.0125,178,388,5),56);for(let f=0;f<16;f++){let g=fa*(f+.5)/16,x=f%2===0;n(x?at:Fi,t(tn(.017,x?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),x&&n(en,t(new Ot(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let r=176*Math.PI/180;n(Cn,t(Su([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let f of[-.036,.036])n(at,t(Su(co(.445,f,.0058,-100,190,5),48,-r/2,r)));for(let f of[-1,1]){let g=(x,m,p,_)=>n(x,t(new Ot(m,m,p,28).rotateX(Math.PI/2).translate(f*.431,0,_)));g(hr,.046,.15,-.004),g(at,.049,.012,.058),g(Cn,.036,.012,.072),g(en,.025,.014,.078),g(mn,.01,.016,.0785),g(at,.04,.012,-.082)}n(Cn,tn(.15,.058,.29,.006).translate(si,1.914,-.055)),n(at,tn(.158,.012,.296,.003).translate(si,1.944,-.055));let s=(f,g,x,m,p)=>n(f,tn(g,x,m,.004).translate(si,1.9,p));s(at,.316,.082,.034,.098),s(Cn,.3,.066,.012,.112),s(mn,.196,.034,.004,.1185);for(let f=-4;f<=4;f++)n(f%4?Fi:en,new dt(.0026,f%4?.007:.012,.003).translate(si+f*.0195,1.9245,.119));let o=(f,g,x,m,p,_,y,v=.003)=>n(f,ps(tn(g,x,m,v),np,p,_,y));o(Cn,.436,.196,.094,0,0,-.034,.008),o(mn,.404,.16,.006,0,0,.0165,.001);for(let f of[-.0855,.0855])o(at,.44,.021,.052,0,f,.042,.005),o(Fi,.42,.008,.03,0,f*.86,.036);for(let f of[-.2095,.2095])o(at,.021,.18,.052,f,0,.042,.005);for(let f of[-ip/2,ip/2])o(Fi,.0105,.15,.034,f,0,.036);for(let f of[-1,1])for(let g of[-1,1])o(en,.056,.012,.084,f*.196,g*.0995,.034,.003),o(en,.012,.052,.084,f*.2235,g*.0795,.034,.003);let a=Su([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(at,ps(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(hr,er([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(at,er([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(Tu,er([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(f,g,x,m,p)=>n(f,tn(g,x,m,.003).rotateZ(-.34).translate(.236,2.137,p));l(at,.184,.072,.016,.016),l(mn,.168,.056,.006,.0235),n(Cn,ps(tn(.044,.062,.07,.004),.5,0,.071,.012)),n(at,ps(new Ot(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let h=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],u=new ri(h.map(f=>new k(...f))),d=(f,g,x,m,p)=>n(f,Au(u.getPoints(28).map((_,y)=>{let v=u.getTangent(y/28),b=Math.hypot(v.x,v.y),M=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([T,S])=>[_.x-v.y/b*(g*T*M+m*M),_.y+v.x/b*(g*T*M+m*M),_.z+x*S+p])})));d(Cn,.04,.034,0,0),d(at,.0062,.0062,.036,.028),d(Fi,.0052,.0052,-.037,.026),n(Cn,er([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(at,er([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(Tu,er([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let f=0;f<Gc.length;f++){let g=(x,m,p,_,y,v)=>n(x,Au(Array.from({length:4},(b,M)=>rp(14,(T,S)=>{let E=.5-.5*T*v,w=Math.max(0,1-T*T),A=Ui(f,pn(m,p+_*w,M/3),E);return[A[0],A[1],A[2]+S*y*(1-.25*M/3)]})),!0));g(at,0,.034,.03,.018,1.16),g(Fi,.03,.044,.034,.0145,1.11),g(en,.04,.046,.036,.0175,1.17)}}function qM(n,e){n(hr,er([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(at,er([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(Cn,er([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(w1,Vc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new $e;c.setAttribute("position",new Pe(a.flat(),3)),c.setAttribute("uv",new Pe(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=h=>o<0?h:h.reverse();t(at,c([i,r,a]));let l=(h,u,d,f)=>{let g=[0,1,2].map(x=>i[x]*h+r[x]*u+a[x]*d);return[g[0]+o*f*.75,g[1],g[2]+f*.65]};t(Cn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(at,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(hr,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(en,Au([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>rp(8,(h,u)=>[o+h*l,a,c+u*l])),!0));let s=(o,a,c,l,h,u,d=.004)=>n(o,tn(a,c,l,d).translate(0,h,u));s(at,.252,.386,.11,2.031,.098,.008),s(Cn,.222,.358,.01,2.031,.1535),s(at,.206,.342,.006,2.031,.1575,.002),s(mn,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(Tu,Vc(.0615,.19).translate(o*.0625,1.968,.1625)),n(at,tn(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(at,tn(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(Tu,Vc(.03,.118).translate(o*.0785,2.133,.1625)),n(at,tn(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new dt(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new dt(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(at,er([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(en,new Ec(.017).scale(1,1.35,1).translate(0,2.304,.034))}function XM(n,e){let t=(s,o,a,c)=>n(s,new Ot(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new as(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new as(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(mn,1.6,.085,.0425),t(at,1.571,.025,.095),t(Cn,1.54,.188,.201),t(at,1.552,.035,.311),t(hr,1.523,.045,.35),t(mn,1.42,.045,.369),t(Cn,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,mn],[1.493,.011,.373,en],[1.387,.008,.392,at],[.97,.009,.406,at],[.26,.012,.406,at],[1.538,.014,.28,Fi],[1.52,.009,.365,en]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=fa*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?hr:at,new dt(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(mn,new dt(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new dt(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(hr,.21,.044,.426),e(new Ot(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Ot(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function YM(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new De,h=new De(7041152),u=new De(15775074);for(let f of[-1,1])for(let g=0;g<8;g++)for(let x=0;x<=t;x++)n.forEach((m,p)=>{let _=i.length/3,y=pn(.31,.336,x/t),v=(g+Math.min(m,1))*fa/8;if(i.push(f*(si+y*Math.cos(v)*Math.cos(da)),op+y*Math.sin(v),y*Math.cos(v)*Math.sin(da)),r.push(g,m,Math.pow(x/t,.8),p?0:.0042),l.copy(p<3?u:h).multiplyScalar(e[p]).toArray(s,_*3),o.push(.93,p<3?.2:.37,AM),a.push(x/t*.3,m*.11),x<t&&p<n.length-1){let b=_+n.length;c.push(_,b,_+1,b,b+1,_+1)}});let d=new $e;return d.setAttribute("position",new Pe(i,3)),d.setAttribute("normal",new Pe(i.map((f,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Pe(a,2)),d.setAttribute("color",new Pe(s,3)),d.setAttribute("finish",new Pe(o,3)),d.setAttribute("blade",new Pe(r,4)),d.setIndex(c),d}function ZM(n){let e={report:[[jd,new gc(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[at,new Ot(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[at,new vi(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[Cn,tn(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[at,tn(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[en,NM(er([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[en,new Ot(.015,.015,.034,18).rotateX(Math.PI/2)],[mn,new Ot(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[en,tn(.046,.044,.02,.005)],[mn,new dt(.004,.03,.003).translate(0,0,.0095)]],lid:[[at,tn(.1195,.146,.009,.003).translate(0,-.073,0)],[w1,Vc(.104,.128).translate(0,-.073,.0049)],[Cn,Vc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[en,new Ot(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[hr,tn(.06,.03,.15,.003).translate(0,0,-.08)],[at,tn(.152,.062,.014,.003)],[mn,tn(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[at,tn(.108,.015,.014,.004).translate(.05,0,0)],[en,new Ot(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[at,new Ot(.0275,.0275,.007,24).rotateX(Math.PI/2)],[jd,new $i(.0235,24).translate(0,0,.0037)],[mn,sp(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[en,tn(.102,.126,.01,.003)],[jd,tn(.09,.114,.006,.002).translate(0,0,.0045)],[mn,sp(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,Hc(a.map(([c,l])=>zc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new dc(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new Jt(new k(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function Cu(n,{exterior:e=!1}={}){let t=new ft;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:Ru},()=>new Me(1,0)),r=Array.from({length:Ru},()=>new k),s={mood:{value:new k(.5,0,0)},aperture:{value:new Me(.306,.306)},breath:{value:new Me},level:{value:i},runner:{value:r}},o=[],a=[],c=V=>(ce,W)=>V.push(zc(W,ce)),l=V=>(ce,W,H)=>{let te=ce.index?ce:zc(ce,mn),$=te.attributes.position.count,j=new De(W),ge=new Float32Array($*3);for(let Ee=0;Ee<ge.length;Ee+=3)j.toArray(ge,Ee);te.setAttribute("color",new rt(ge,3)),te.setAttribute("channel",new Pe(new Float32Array($).fill(H),1)),te.deleteAttribute("finish"),te.deleteAttribute("normal"),V.push(te)},h=[],u=[];if(WM(c(h),l(u)),e)for(let V=0;V<Gc.length;V++)h.push(VM(V));for(let V of h)o.push(Qd(V),V);for(let V of u){let ce=Qd(V);ce.attributes.channel.array.fill(V.attributes.channel.getX(0)+2),a.push(ce,V)}qM(c(o),l(a)),e||XM(c(o),l(a));for(let V of[-si,si])for(let[ce,W]of[["A",-1],["B",1]])o.push(zc(sp(ce,.034).translate(V+W*.126,1.9,.119),DM));let d=o.filter(V=>UM(V)>.035),f=o.filter(V=>!d.includes(V)),g=d.reduce((V,ce)=>V+ce.index.count,0),x=new Ve(Hc([...d,...f]),ep(s,{exterior:e})),m=V=>x.geometry.setDrawRange(0,V);if(x.onBeforeShadow=()=>m(g),x.onAfterShadow=()=>m(1/0),x.onBeforeRender=(V,ce,W)=>m(W.parent||e?1/0:g),x.onAfterRender=()=>m(1/0),t.add(x),t.add(new Ve(Hc(a),OM(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let V=Gc.length-1;V>=0;V--){let ce=HM(V);p.push(Qd(ce),ce)}let _=new Ve(Hc(p),zM(s)),y=new Ve(YM(),ep(s,{iris:!0}));t.add(y,_);let{batch:v,make:b}=ZM(ep(s));t.add(v);let M=[-1,1,0].map(V=>({sign:V,motion:y1(),reports:[...V?"ABC":"AB"].map(ce=>[b("report"),b("tag"+ce)]),latch:b("latch"),stamps:["A","B"].map(ce=>b("stamp"+ce)),lids:V?[0,1,2].map(()=>b("lid")):[b("lid")],bead:V?b("bead"):null,bar:V?null:b("bar"),tray:V?null:b("tray")})),T=new Oe,S=new k,E=new k,w=new Ct,A=new sn;function R(V,ce,W,H,te=0,$=0,j=1){v.setVisibleAt(V,j>.002),!(j<=.002)&&(w.setFromEuler(A.set($,0,te,"ZYX")),v.setMatrixAt(V,T.compose(S.set(ce,W,H),w,E.setScalar(j))))}function P({sign:V,reports:ce,latch:W,stamps:H,lids:te,bead:$},j){let ge=V*ha,Ee=V<0?0:1,ye=(Q,Y,re,ne,oe,ue=0,xe=0,L=1)=>R(Q,V*(Y+re*lo-ne*ms),ua(Y)+re*ms+ne*lo,oe,ge+V*ue,xe,L);s.aperture.value.setComponent(Ee,pn(0,.306,j[Qe.gate]));let Re=1.62*(1-j[Qe.latch]),Fe=V<0?Math.PI:0;A.set(0,Fe,0),v.setMatrixAt(W,T.compose(S.set(V*(.5-.095*ms),ua(.5)+.095*lo,.075),w.setFromEuler(A.set(0,Fe,ha+Re,"YXZ")),E.setScalar(1))),R($,V*si+j[Qe.counter]*.076,1.9,pn(.106,.124,j[Qe.shown]));for(let Q=0;Q<3;Q++){let Y=V*(Q-1)*ip,re=j[Qe.lids+Q];if(ye(te[Q],np,Y,.0725,.066,0,-2.55*re),Q>1)continue;let ne=j[Qe.stamps+Q],oe=1-ne;ye(H[Q],np,Y,.17*oe,.03+.13*oe,0,-.7*oe,Qi(ne,0,.35))}let U=r[Ee?0:2];U.y=0;for(let Q=0;Q<3;Q++){let Y=j[Qe.travel+Q],re=j[Qe.clear+Q],ne=Y<1?pn(.13,b1,Y):Y<2?pn(b1,_1,Y-1):pn(_1,1.35,Y-2),oe=Qi(Y,.02,.22)*(1-Qi(Y,2.5,2.95)),ue=Qi(re,0,.45),xe=Qi(re,.3,1),L=V*pn(ne-.05*ms*ue,.236,xe),C=pn(ua(ne)+.06*ue,2.137,xe),G=.075+.075*ue*(1-xe)+.012*xe;R(ce[Q][0],L,C,G,V*pn(ha,-.34,xe),0,oe),R(ce[Q][1],L,C,G+.0355,0,0,oe),oe>.1&&!re&&(U.x=ne/lo,U.y=oe)}let K=pn(.1,1,j[Qe.glow]),q=Ee?0:2;i[q].set(K,j[Qe.dash]),i[q+1].set(K*pn(.03,1,Qi(j[Qe.gate],.05,.9)),j[Qe.dash]),r[q+1].copy(U)}function I({reports:V,latch:ce,stamps:W,lids:H,bar:te,tray:$},j,ge){R($,.163,1.768,.1,.57,0,ge),R(H[0],0,2.133+.0635,.186,0,-2.6*Math.max(j[Qe.lids],j[Qe.lids+1]),.86);let ye=.74*(1-j[Qe.latch]);R(ce,-.078,1.846,.198,Math.PI/2+ye,0,.82*ge),R(te,.054,2.026,.176,pn(Math.PI,Math.PI/2,j[Qe.gate]),0,ge);for(let Re=0;Re<2;Re++){let Fe=j[Qe.stamps+Re],U=1-Fe;R(W[Re],0,2.133+.15*U,.17+.11*U,0,-.7*U,.86*Qi(Fe,0,.35));let K=j[Qe.travel+Re],q=j[Qe.clear+Re],Q=K<1?pn(1.85,1.922,K):K<2?pn(1.922,2.045,K-1):pn(2.045,2.13,K-2),Y=.82*Qi(K,.1,.8)*(1-Qi(K,2.4,2.9)),re=Qi(q,0,.45),ne=Qi(q,.3,1),oe=.163*ne,ue=.205+.06*re*(1-ne)-.058*ne;R(V[Re][0],oe,pn(Q,1.768,ne),ue,Math.PI/2-1*ne,0,Y),R(V[Re][1],oe,pn(Q,1.768,ne),ue+.0355*.82,0,0,Y)}i[4].set(ge*j[Qe.glow]*.95+.05,j[Qe.dash])}let D,N,O;function F(V,ce,W,H,te=!1){let $=D===void 0?0:Math.max(0,V-D);if(D=V,ce!==N||W!==O){N=ce,O=W;let{wings:j,spine:ge}=v1(ce.scene,ce,W);M[0].host=j[0],M[1].host=j[1],M[2].host=ge}for(let j of M){let ge=j.motion.aim(j.host,te),Ee=j.motion.advance($);!ge&&!Ee||(j.sign?P(j,j.motion.values):I(j,j.motion.values,j.host.mode==="idle"?0:1))}H&&s.mood.value.set(H.dawn,H.alert,H.homing),s.breath.value.set(te?0:V,te?0:.0035)}F(0,{scene:"deck"});let X={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},B=()=>M.every(V=>V.motion.settled());return{update:F,perches:GM(),settled:B,lens:X}}var pa=[-1,1],gs=(n,e=.54,t=.33)=>new Ut({color:n,metalness:e,roughness:t}),ap=(n,e)=>new An({color:new De(n).multiplyScalar(e)});function $M(n){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new $e,l=a.reduce((p,_)=>p+_.attributes.position.count,0),h=a.reduce((p,_)=>p+(_.index?.count??_.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),d=new Float32Array(l*3),f=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*x),f.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let _=p.index?.count??p.attributes.position.count;for(let y=0;y<_;y++)u[m++]=x+(p.index?p.index.array[y]:y);x+=p.attributes.position.count,p.dispose()}c.setIndex(new rt(u,1)),c.setAttribute("position",new rt(d,3)),c.setAttribute("normal",new rt(f,3)),c.setAttribute("uv",new rt(g,2)),n.add(new Ve(c,o))}e.clear()}function r(o,a,c,l,...h){t(o,new dt(a,c,l),...h)}function s(o,a,c,l,h){t(o,new Rn(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function KM(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new Wt(e,128,128);r.magFilter=St,r.minFilter=At,r.wrapS=r.wrapT=jt,r.generateMipmaps=!0,r.needsUpdate=!0;let s=gs(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function Iu(n,e){let t=new _t;function i([r,s,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*r,-3.06):t.moveTo(u*r,-3.06),t.lineTo(u*s,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*s,-.28),t.lineTo(-u*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function JM(n){let e=new _t,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new Me(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new zn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function T1(n){let e=new ft;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=$M(e),o=gs(330774,.28,.64),a=gs(1516340),c=gs(2372426,.49,.39),l=KM(),h=gs(730712,.42,.25),u=gs(14722140,.68,.25),d=gs(9589549,.61),f=gs(15128506,.28),g=ap(16756048,4.7),x=ap(16750142,1.55),m=ap(7333631,1.65),p=A=>new _t(A.map(([R,P])=>new Me(R,P))),_=A=>[8+A,8+A,8+A,7.28+A,2.4+A*.32,4+A],y=A=>[10.94+A,10.16+A,9.93+A,9.45+A,6.6+A,5.11+A],v=(A,R,P,I,D,N,O)=>r(A,Iu(R(P),R(I)),D,N,O),b=new ft;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),Cu(b,{exterior:!0}),r(a,Iu(_(.75),y(.2)),-.85,21.3,.07),r(l,Iu(_(.21),y(.04)),.05,.98,.055),r(a,Iu(_(.37),y(-.28)),.13,.12,.034),v(d,y,-.17,-.052,.147,.095,.017),v(u,_,.2,.32,.157,.2,.019),v(o,_,.01,.18,.11,1.05,.01),v(x,_,.055,.094,.133,.055,.007);for(let A=0;A<5;A++){let R=-1.46-3.34*A;v(c,_,.03,.85,R,.48,.044),v(d,_,.01,.27,R+.056,.5,.018),v(g,_,.068,.151,R+.082,.19,.01),v(u,_,.6,.66,R+.049,.08,.009);for(let P of pa)i(a,.98,.52,.89,P*8.31,-2.74,R-.28),i(l,.67,.18,.91,P*8.23,-2.42,R-.28),i(g,.28,.064,.08,P*8.23,-2.7,R+.19)}for(let A of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,A);for(let R of[4.076,4.897])i(u,4.2,.053,.09,0,R,A+.12);for(let R=-2;R<=2;R++){let P=R===0?.67:.46,I=new Rn(JM(P),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,I,R*.799,4.49,A+.13),i(R?l:x,.185,.185,.056,R*.799,4.49,A+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let A of pa){let R=(I,D,N,O,F)=>r(I,p(D.map(([X,B])=>[A*X,B])),N,O,F),P=(I,D,N,O,F,X,B,V=0)=>i(I,D,N,O,F*A,X,B,V*A);R(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),R(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),R(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),R(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),R(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),P(c,9.7,.53,23.1,14.05,-3.18,-10.67),P(u,9.85,.072,.11,14.05,-3.04,.95),P(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),P(l,7.9,.43,.49,12.81,2.33,-.79),P(o,6.7,.61,.23,13.25,1.31,-.86),P(u,6.73,.042,.09,13.25,1.04,-.72);for(let I=0;I<18;I++){let D=10.35+.34*I;P(I%4===0?x:g,.262,.173,.09,D,1.31,-.73),I%3===0&&P(l,.113,3.82,.22,D,-1.07,-.83),I%5!==0&&P(I%3?x:g,.166,.2,.08,D+.17,-2.45,-.76)}for(let I=0;I<40;I++){let D=18.4+.46*I,N=.41-.093*(D-18.4);I%9!==0&&P(I%5?x:g,.35,.108,.09,D,N,-3.62,-.093)}for(let I=0;I<8;I++){P(l,.37,2.36-.155*I,.54,19.25+I*2.11,-2.02,-4,-.21),P(a,.24,3.15,.36,7.43+I*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)P((I+D)%3?g:x,.246,.168,.13,7.73+I*.84-D*.16,3.15+D*.78,-2.96)}R(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),P(d,2.45,.08,.31,10.11,-2.33,.57);for(let I of[9.62,10.15,10.68])P(g,.197,.126,.048,I,-2.66,.68);for(let I=0;I<5;I++){let D=9.99-.226*I,N=-1.95+.617*I;t(u,new Ot(.078,.084,.09,8).rotateX(Math.PI/2),A*D,N,.191),P(o,.088,.019,.027,D,N,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let A=-15;A<=15;A++){let R=.53*A;i(a,.45,7.1,.091,R,.52,-15.91),A%4===0&&i(d,.043,7.1,.057,R,.52,-15.83)}for(let[A,R,P,I]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(A,new Ot(R,R,P,64),0,I,-12.4);for(let A of pa){i(l,.255,.81,.6,A*.92,-2.11,-12.39,A*.21);for(let R=0;R<2;R++){let P=-1.025-R*.32,I=A*(2.83-R*.17),D=new _t;D.moveTo(0,-1.98),D.bezierCurveTo(.24*A,P+.26,1.87*A,P-.98,I,P),D.bezierCurveTo(2.07*A,P-.99,.45*A,-1.47,0,-1.98),D.closePath(),r(u,D,-11.96-R*.26,.94,.051),r(f,D,-11.9-R*.26,.075,.015)}i(m,.69,.046,.12,A*.97,-1.805,-11.96)}t(h,new vi(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let A=0;A<27;A++){let R=-15+A*2;for(let P=0;P<8;P++)i(l,1.983,.085,1.981,P*2-7,-3.0425,R);for(let P of pa){let I=P*7.69;i(a,.61,.181,1.983,I,-2.936,R),i(u,.09,.033,1.974,P*7.45,-2.842,R),i(x,.113,.071,.344,I,-2.829,R),R<0&&(i(c,.85,.47,1.99,I,-2.71,R),i(g,.132,.084,.436,P*7.259,-2.68,R))}}for(let A of pa){for(let R of[4.08,4.79,6.86])i(d,.046,.02,38,A*R,-2.992,19);i(o,.62,.022,38,A*4.435,-2.991,19),i(u,.129,.045,9.45,A*.56,-2.993,-4.725),i(x,.052,.021,9.45,A*.56,-2.963,-4.725);for(let R=0;R<6;R++)i(c,.57,.26,6.31,A*6.64,-3.58,3.16+6.33*R),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*R+A*.54)}let M=24,T=new Di(new dt(.424,.074,.781),g,M*2);T.name="Paired approach lights";let S=new Oe;for(let A=0;A<M;A++){let R=(A+.5)*38/M;for(let P of pa){let I=P*4.435;i(d,.546,.052,.912,I,-2.963,R),T.setMatrixAt(A*2+(P>0?1:0),S.makeTranslation(I,-2.929,R))}}s(),e.add(T);let E=new De;function w(A){for(let R=0;R<M;R++){let P=(R/M+A*.56)%1,I=.76+1.65*Math.exp(-260*(P-.5)**2);E.setScalar(I),T.setColorAt(R*2,E),T.setColorAt(R*2+1,E)}T.instanceColor.needsUpdate=!0}return w(0),T.instanceColor.setUsage(eo),{update:w}}var Pu=class extends Yi{constructor(){super();let e=new dt;e.deleteAttribute("uv");let t=new Ut({side:un}),i=new Ut,r=new or(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ve(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Di(e,i,6),a=new hn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ve(e,ma(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ve(e,ma(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ve(e,ma(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ve(e,ma(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ve(e,ma(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ve(e,ma(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ma(n){return new Sc({color:0,emissive:16777215,emissiveIntensity:n})}var ga=class n extends Ve{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;let i=this,r=t.color!==void 0?new De(t.color):new De(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Ii,u=new k,d=new k,f=new k,g=new Oe,x=new k(0,0,-1),m=new Ze,p=new k,_=new k,y=new Ze,v=new Oe,b=this.camera,M=new Qt(s,o,{samples:l,type:cr}),T=new xt({name:c.name!==void 0?c.name:"unspecified",uniforms:uu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=v,this.material=T,this.onBeforeRender=function(S,E,w){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),_.subVectors(d,x),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(u),b.lookAt(_),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b.projectionMatrix),v.multiply(b.matrixWorldInverse),v.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;y.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],y.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],y.z=-1,y.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(y)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-a,R.elements[14]=m.w,i.visible=!1;let P=S.getRenderTarget(),I=S.xr.enabled,D=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(M),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(E,b),S.xr.enabled=I,S.shadowMap.autoUpdate=D,S.setRenderTarget(P);let N=w.viewport;N!==void 0&&S.state.viewport(N),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};ga.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Or=1,cp=2,lp=3,Lu=4,A1=new k(-.555,.049,-1).normalize(),jM=.002,hp={sun:[[.24,.43,1],[1,.539,.223],[1,.42,.09]],power:[.62,2.15,8.2],elevation:[.42,.2892,.19],sky:[[.16,.33,1],[.497,.694,1],[1,.54,.22]],ground:[[.03,.06,.15],[.188,.087,.037],[.9,.38,.1]],fill:[.5,.57,1.35],mirror:[.2,.32,.48],desk:[9,13,9],beacon:[15,12,6],bay:[30,42,48],exposure:[1.18,1.22,1.34],shafts:[0,.29,1]};function R1(n,e,t){let i=Math.min(1,Math.max(0,e))*2,r=i<1?0:1,s=i-r,o=s*s*(3-2*s),a=t===void 0?n[r]:n[r][t],c=t===void 0?n[r+1]:n[r+1][t];return a+(c-a)*o}function C1(){return{sun:[0,0,0],sky:[0,0,0],ground:[0,0,0],power:0,elevation:0,fill:0,mirror:0,desk:0,beacon:0,bay:0,alarm:0,exposure:0,shafts:0}}function QM(n,e,t=C1()){for(let r in hp)if(Array.isArray(t[r]))for(let s=0;s<3;s++)t[r][s]=R1(hp[r],n,s);else t[r]=R1(hp[r],n);let i=Math.min(1,Math.max(0,e));return t.power*=1-.35*i,t.fill*=1-.4*i,t.mirror*=1-.3*i,t.desk*=1-.75*i,t.bay*=1-.5*i,t.shafts*=1-i,t.alarm=26*i*i*(3-2*i),t}function I1(n,e,t){let i=(r,s,o)=>{let a=Math.min(1,Math.max(0,(o-r)/(s-r)));return a*a*(3-2*a)};return i(.12,.5,t)*(1-i(1,1.5,Math.max(Math.abs(n),Math.abs(e))))}function P1(n){let e=new Ks,t=new Zs;e.castShadow=!0,e.shadow.autoUpdate=!1,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-2e-4,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:40}),e.shadow.camera.updateProjectionMatrix();function i(g,x,m,p,_){let y=new or(g,0,x);return y.position.set(m,p,_),n.add(y),y}n.add(e,t);let r=i(16758892,7,2.65,3.15,1.35),s=i(5230591,6,-.35,1.1,-1),o=i(16763268,11,-2.6,5.3,7.5);for(let g of[e,t,r,s,o])g.layers.enableAll();let a=C1(),c=new k,l=r.color.clone(),h=new De(1,.115,.03),u=r.position.clone(),d=new k(0,.8,-2.95);function f(g,x=A1){QM(g.dawn,g.alert,a);let m=Math.hypot(x.x,x.z)||1,p=Math.sin(a.elevation),_=Math.cos(a.elevation)/m;c.set(x.x*_,p,x.z*_).multiplyScalar(16.4),e.position.distanceTo(c)>jM*16.4&&e.position.copy(c),e.color.fromArray(a.sun),e.intensity=a.power,t.color.fromArray(a.sky),t.groundColor.fromArray(a.ground),t.intensity=a.fill,n.environmentIntensity=a.mirror,s.intensity=a.beacon,o.intensity=a.bay;let y=g.alert>.4;r.position.copy(y?d:u),r.color.copy(y?h:l);let v=Math.min(1,Math.abs(g.alert-.4)/(y?.6:.4));return r.intensity=v*(y?a.alarm:a.desk),a}return{sun:e,update:f,horizon:A1}}function up(n){if(Array.isArray(n))return n.some(up);if(n.isShaderMaterial||n.isMeshBasicMaterial)return!0;let{emissive:e,emissiveIntensity:t}=n;return!!e&&Math.max(e.r,e.g,e.b)*t>.4}function e5(){let n=[],e=(i,r,s,o,a,c)=>n.push(new dt(o,a,c).translate(i,r,s));for(let i of[-1,1])e(8.13*i,3.2,-2,.2,6.6,12.4),e(8.13*i,3.2,9,.2,6.6,10),e(6.3*i,2.8,4.05,3.4,5.6,.16),e(4*i,.5,-5.32,1.5,.98,.4),e(7.72*i,5.95,-7.98,.6,.7,.12);e(0,6.45,3,16.4,.2,22.2),e(0,6.3,-7.98,16.2,.5,.12),e(0,.13,-7.9,16.2,.28,.5),e(0,5.95,4.05,16,.8,.16),e(0,3.2,14.1,16.4,6.6,.2),e(0,.5,-.29,1.5,.98,.42),n.push(new Ot(1.5,1.5,.37,40).translate(0,.19,-1.6));let t=new Ve(Vn(n),new An({color:329741}));for(let i of n)i.dispose();return t.name="Deck mirror \u2022 silhouettes",t.layers.set(Or),t}function L1(n){let e=[],t=new sr,i=new Oe,r=new Sn;n.updateMatrixWorld(!0),n.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;if(o.isInstancedMesh||!o.frustumCulled){up(o.material)&&o.layers.enable(Or);return}let{geometry:a}=o;a.boundingSphere||a.computeBoundingSphere(),a.boundingBox||a.computeBoundingBox();let c=a.boundingBox.clone().applyMatrix4(o.matrixWorld),l=a.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis(),h=c.max.y>.06&&l>.09&&up(o.material);h&&o.layers.enable(Or),l>.7&&e.push({mesh:o,mirrored:h,box:c,at:o.matrixWorld.clone()})}),n.add(e5());function s(o,a){t.setFromProjectionMatrix(i.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(let c of e){let{mesh:l,box:h,at:u}=c;u.equals(l.matrixWorld)||(u.copy(l.matrixWorld),h.copy(l.geometry.boundingBox).applyMatrix4(u)),t.intersectsBox(h)?l.layers.enable(0):l.layers.disable(0),c.mirrored&&(r.min.set(h.min.x,-h.max.y,h.min.z),r.max.set(h.max.x,-h.min.y,h.max.z),a&&t.intersectsBox(r)?l.layers.enable(Or):l.layers.disable(Or))}return t}return{update:s}}function D1(n,e,t){let{shadow:i}=t,r=i.mapSize.x,s=new cs({depthPacking:na,side:un}),o=new xt({depthFunc:jo,blending:bi,uniforms:{base:{value:null}},vertexShader:"varying vec2 st; void main() { st = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      #include <packing>
      varying vec2 st;
      uniform sampler2D base;
      void main() {
        gl_FragColor = texture2D(base, st);
        gl_FragDepth = unpackRGBAToDepth(gl_FragColor);
      }`}),a=new Ve(new bt(2,2),o);a.frustumCulled=!1;let c=new Pr,l=[];e.traverse(I=>{if(!I.isMesh||!I.castShadow)return;let{geometry:D}=I;I.isInstancedMesh?I.computeBoundingSphere():D.boundingSphere||D.computeBoundingSphere(),l.push({mesh:I,sphere:I.isInstancedMesh?I.boundingSphere:D.boundingSphere,at:new Oe,shown:null,version:-1,moving:!1,stale:!1,now:new Ze,before:new Ze(0,0,0,-1)})});let h=null,u=null,d=new k,f=new k,g=new Jt,x=new Ze,m=new De(1,1,1),p=new De,_=()=>new Qt(r,r,{minFilter:Tn,magFilter:Tn});function y(I){for(let D=I;D;D=D.parent)if(!D.visible)return!1;return!0}function v({mesh:I,sphere:D,at:N}){let O=N.elements,F=I.matrixWorld.elements,{x:X,y:B,z:V}=D.center,ce=0,W=0;for(let H=0;H<3;H++){let te=F[H]-O[H],$=F[4+H]-O[4+H],j=F[8+H]-O[8+H];ce+=(te*X+$*B+j*V+F[12+H]-O[12+H])**2,W+=te*te+$*$+j*j}return Math.sqrt(ce)+D.radius*Math.sqrt(W)}function b(I,D){let{mesh:N,sphere:O}=I;f.copy(O.center).applyMatrix4(N.matrixWorld);let F=O.radius*N.matrixWorld.getMaxScaleOnAxis()+.05;return g.set(f,F+1.2),f.applyMatrix4(i.matrix),D.set(f.x,f.y,F/22,F/16)}function M(I){let{x:D,y:N,z:O}=t.position,F=2.6/Math.hypot(D,N,O);for(let X=0;X<4;X++){if(I.intersectsSphere(g))return!0;g.center.x-=D*F,g.center.y-=N*F,g.center.z-=O*F}return!1}function T(I){I.w<0||(x.x=Math.min(x.x,I.x-I.z),x.y=Math.min(x.y,I.y-I.w),x.z=Math.max(x.z,I.x+I.z),x.w=Math.max(x.w,I.y+I.w))}let S=I=>I.w>=0&&I.x+I.z>x.x&&I.x-I.z<x.z&&I.y+I.w>x.y&&I.y-I.w<x.w;function E(I,D){let{camera:N}=i,{overrideMaterial:O}=e;N.layers.set(D),e.overrideMaterial=s,n.setRenderTarget(I),n.render(e,N),e.overrideMaterial=O}function w(I){let D=!1;u||(h=_(),u=i.map=_(),D=!0),(D||!d.equals(t.position))&&(d.copy(t.position),i.updateMatrices(t),D=!0);for(let H of l){let{mesh:te}=H,$=y(te),j=te.geometry.attributes.position.version+(te.isInstancedMesh?te.instanceMatrix.version:0);H.shown===null&&(H.at.copy(te.matrixWorld),H.version=j,H.shown=$,b(H,H.before));let ge=$!==H.shown||j!==H.version;H.stale=ge||v(H)>(H.moving?.004:1e-5),H.stale&&!H.moving&&(H.moving=D=!0),H.moving?te.layers.disable(cp):$&&te.layers.enable(cp)}if(x.set(D?0:1,D?0:1,D?1:0,D?1:0),!D){for(let H of l)if(H.stale){if(b(H,H.now),!M(I)){H.stale=!1;continue}T(H.before),T(H.now)}}for(let H=!D;H;){H=!1;for(let te of l)!te.moving||te.stale||te.at.equals(te.mesh.matrixWorld)||!S(b(te,te.now))&&!S(te.before)||(te.stale=H=!0,T(te.before),T(te.now))}if(x.z<=x.x||x.w<=x.y)return;let{autoClear:N}=n,O=n.getClearAlpha(),F=n.getRenderTarget(),{frame:X}=n.info.render;n.getClearColor(p),n.setClearColor(m,1),D&&(n.autoClear=!0,E(h,cp));let B=Math.max(0,Math.floor(x.x*r)-3),V=Math.max(0,Math.floor(x.y*r)-3);u.scissorTest=!0,u.scissor.set(B,V,Math.min(r,Math.ceil(x.z*r)+3)-B,Math.min(r,Math.ceil(x.w*r)+3)-V),n.autoClear=!1,o.uniforms.base.value=h.texture,n.setRenderTarget(u),n.render(a,c);let ce=n.info.render.frame!==X;ce||d.setScalar(NaN);let W=!1;for(let H of l){if(!ce||!H.moving)continue;let{mesh:te}=H;if(b(H,H.now),!S(H.now)){te.layers.disable(lp);continue}W=!0,te.layers.enable(lp),H.before.copy(H.now),H.at.copy(te.matrixWorld),H.version=te.geometry.attributes.position.version+(te.isInstancedMesh?te.instanceMatrix.version:0),H.shown=y(te)}W&&E(u,lp),n.setRenderTarget(F),n.setClearColor(p,O),n.autoClear=N}function A(){let I=new ft,D=new Di(a.geometry,s,1);D.setColorAt(0,m),I.add(new Ve(a.geometry,s),new Di(a.geometry,s,1),D);let N=new Qt(1,1);n.setRenderTarget(N),n.compile(I,i.camera,e),n.compile(a,c),n.setRenderTarget(null),N.dispose()}function R(){h?.dispose(),u?.dispose(),h=u=i.map=null}function P(){R();for(let I of[s,o,a.geometry])I.dispose()}return{draw:w,compile:A,free:R,dispose:P}}function t5(n){let e=new ga(new bt(16,22),{textureWidth:1,textureHeight:1,multisample:0,clipBias:.0025,shader:{...ga.ReflectorShader,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec4 vUv;
        void main() {
          vec2 uv = vUv.xy / vUv.w;
          float far = smoothstep(0., 9., vUv.w);
          float reach = mix(.021, .034, far);
          vec3 color = textureLod(tDiffuse, uv, 1.6).rgb * .2;
          for (int i = 1; i <= 4; i++) {
            float k = float(i);
            vec2 shift = vec2(.0016, reach) * k;
            float weight = .164 - .026 * k;
            float level = 1.6 + .42 * k;
            color += weight * (textureLod(tDiffuse, uv + shift, level).rgb + textureLod(tDiffuse, uv - shift, level).rgb);
          }
          gl_FragColor = vec4(min(color, vec3(3.2)), .115 + .17 * far);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}});e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Js,e.renderOrder=-10;let{texture:t}=e.getRenderTarget();t.generateMipmaps=!0,t.minFilter=At;let i=e.onBeforeRender;return e.onBeforeRender=()=>{},e.camera.layers.set(Or),n.add(e),{mesh:e,reflect:(r,s)=>i.call(e,r,n,s)}}var n5=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,Du=(n,e)=>new xt({vertexShader:n5,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,blending:bi});function F1(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let{mesh:t,reflect:i}=t5(e),r=e.getObjectByName("Orbital sunrise")?.material,s=new $s(-1,1,1,-1,0,1),o=new Me,a=Du({src:{value:null},texel:{value:new Me}},`
    varying vec2 st;
    uniform vec2 texel;
    uniform sampler2D src;
    // Compress the range so a thin lamp cannot bloom wider than the wings.
    vec4 light(vec2 offset) {
      vec4 c = texture2D(src, st + offset * texel);
      // The blur would spread one invalid pixel into a black square. Compare
      // the bits, because a compiler may assume that no value is invalid.
      uvec3 bits = floatBitsToUint(c.rgb) & 0x7f800000u;
      if (max(max(bits.r, bits.g), bits.b) == 0x7f800000u) return vec4(0.);
      float peak = max(max(c.r, c.g), c.b);
      return vec4(c.rgb * smoothstep(.62, 1.7, peak) / (1. + .52 * peak), 1. - min(c.a, 1.));
    }
    void main() {
      gl_FragColor = .5 * light(vec2(0.)) + .125 * (light(vec2(1.4)) + light(vec2(-1.4))
        + light(vec2(1.4, -1.4)) + light(vec2(-1.4, 1.4)));
    }`),c=Du({src:{value:null},texel:{value:new Me}},`
    varying vec2 st;
    uniform vec2 texel;
    uniform sampler2D src;
    void main() {
      // Paired linear taps approximate a separable nine-sample Gaussian.
      vec3 sum = texture2D(src, st).rgb * .22703;
      sum += (texture2D(src, st + 1.3846 * texel).rgb + texture2D(src, st - 1.3846 * texel).rgb) * .316216;
      sum += (texture2D(src, st + 3.2308 * texel).rgb + texture2D(src, st - 3.2308 * texel).rgb) * .07027;
      gl_FragColor = vec4(sum, 1.);
    }`),l=Du({src:{value:null},sun:{value:new Me},lens:{value:new Me},refine:{value:!1}},`
    varying vec2 st;
    uniform sampler2D src;
    uniform vec2 sun;
    uniform vec2 lens;
    uniform bool refine;
    void main() {
      vec2 path = sun - st;
      float sum = 0.;
      if (refine) {
        for (int i = 0; i < 9; i++) sum += texture2D(src, st + path * float(i) / 108.).r;
        gl_FragColor = vec4(vec3(sum / 9.), 1.);
        return;
      }
      for (int i = 0; i < 12; i++) {
        vec2 p = st + path * (float(i) + .5) / 12.;
        vec2 d = (p - sun) * lens;
        sum += texture2D(src, p).a * exp(-44. * dot(d, d));
      }
      gl_FragColor = vec4(vec3(sum / 12. * exp(-1.7 * length(path * lens))), 1.);
    }`),h=Du({source:{value:null},haze:{value:null},rays:{value:null},beam:{value:new De}},`
    varying vec2 st;
    uniform sampler2D source, haze, rays;
    uniform vec3 beam;
    float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
    void main() {
      vec2 d = st - .5;
      float aperture = 1. - .56 * dot(d, d);
      vec4 scene = texture2D(source, st);
      vec3 lit = scene.rgb + .42 * texture2D(haze, st).rgb;
      // Air scatters inside the room. Keep the sky behind it nearly clean.
      lit += beam * texture2D(rays, st).r * mix(.14, 1., min(scene.a, 1.));
      gl_FragColor = vec4(lit * aperture, 1.);
      #include <tonemapping_fragment>
      // A gentle contrast and chroma lift that leaves black and white in place.
      vec3 c = gl_FragColor.rgb;
      float luma = dot(c, vec3(.2126, .7152, .0722));
      c = max(mix(vec3(luma), c, 1.1), 0.);
      gl_FragColor.rgb = mix(c, c * c * (3. - 2. * c), .16 * (1. - luma));
      #include <colorspace_fragment>
      gl_FragColor.rgb += (grain(gl_FragCoord.xy) + grain(gl_FragCoord.yx + 47.) - 1.) / 255.;
    }`),u=new Ve(new bt(2,2),a);u.frustumCulled=!1;let d=new k,f=new k,g=new Ze,x=null;function m(){let w=(A=!1)=>new Qt(1,1,{type:cr,depthBuffer:A,samples:A?4:0});x={hdr:w(!0),a:w(),b:w(),c:w()},h.uniforms.source.value=x.hdr.texture,h.uniforms.haze.value=x.a.texture,h.uniforms.rays.value=x.c.texture,_()}function p(){if(x)for(let w of Object.values(x))w.dispose();x=null,t.getRenderTarget().dispose()}function _(){if(!x)return;n.getDrawingBufferSize(o),x.hdr.setSize(o.x,o.y);let w=Math.max(1,Math.ceil(o.x/4)),A=Math.max(1,Math.ceil(o.y/4));for(let R of["a","b","c"])x[R].setSize(w,A);t.getRenderTarget().setSize(Math.min(Math.ceil(w*1.34),640),Math.min(Math.ceil(A*1.34),480))}function y(w,A,R){u.material=w,w.uniforms.src.value=A.texture,n.setRenderTarget(R),n.render(u,s)}function v(w,A,R){if(!(R>0))return 0;d.setFromMatrixPosition(w.matrixWorld),w.getWorldDirection(f);let P=f.dot(A);if(P<=.12)return 0;g.set(d.x+A.x*30,d.y+A.y*30,d.z+A.z*30,1).applyMatrix4(w.matrixWorldInverse).applyMatrix4(w.projectionMatrix);let I=g.x/g.w,D=g.y/g.w;return l.uniforms.sun.value.set(.5+.5*I,.5+.5*D),R*I1(I,D,P)}function b(w){r&&(r.blending=w?Jo:Rr,r.blendSrc=gh,r.blendDst=r.blendSrcAlpha=r.blendDstAlpha=mh)}function M(w,A,R,P){if(t.visible=!A,A)return n.render(e,w);x||m();let{hdr:I,a:D,b:N,c:O}=x;i(n,w),b(!0),n.setRenderTarget(I),n.render(e,w),b(!1),a.uniforms.texel.value.set(1/o.x,1/o.y),y(a,I,D);let F=v(w,P,R.shafts);if(h.uniforms.beam.value.setRGB(1,.5,.16).multiplyScalar(F*.32),F>.002){let{elements:X}=w.projectionMatrix;l.uniforms.lens.value.set(2/X[0],2/X[5]),l.uniforms.refine.value=!1,y(l,D,N),l.uniforms.refine.value=!0,y(l,N,O)}c.uniforms.texel.value.set(1.15/D.width,0),y(c,D,N),c.uniforms.texel.value.set(0,1.15/D.height),y(c,N,D),u.material=h,n.setRenderTarget(null),n.render(u,s)}function T(w,A){if(A)return n.compile(e,w);x||m(),n.setRenderTarget(x.hdr),n.compile(e,w);for(let R of[a,c,l])u.material=R,n.compile(u,s);n.setRenderTarget(null),u.material=h,n.compile(u,s)}function S(w,A,R){let{mask:P}=w.layers,I=[],D=new Ze;for(let F of R){for(let X=F;X;X=X.parent)X.visible||I.push(X),X.visible=!0;F.layers.enable(Lu)}let N=R.map(F=>F.frustumCulled);for(let F of R)F.frustumCulled=!1;w.layers.set(Lu);let O=A?null:x.hdr;O?(D.copy(O.viewport),O.viewport.set(0,0,1,1)):(n.getViewport(D),n.setViewport(0,0,1,1)),n.setRenderTarget(O),n.render(e,w),n.setRenderTarget(null),O?O.viewport.copy(D):n.setViewport(D),w.layers.mask=P,R.forEach((F,X)=>{F.layers.disable(Lu),F.frustumCulled=N[X]});for(let F of I)F.visible=!1}function E(){p(),t.removeFromParent(),t.dispose();for(let w of[t.geometry,u.geometry,a,c,l,h])w.dispose()}return{draw:M,compile:T,rehearse:S,resize:_,release:p,dispose:E}}var Wc=new k;function Ni(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Wc.copy(e),Wc[i]=0,Wc.normalize();let l=.5*o/(o+a),h=1-Wc.angleTo(n)/c;return Math.sign(Wc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Fu=class n extends dt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,h=new k(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new k,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[_+0]=Ni(x,l,"z","y",s,i),f[_+1]=1-Ni(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),f[_+0]=1-Ni(x,l,"z","y",s,i),f[_+1]=1-Ni(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),f[_+0]=1-Ni(x,l,"x","z",s,e),f[_+1]=Ni(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),f[_+0]=1-Ni(x,l,"x","z",s,e),f[_+1]=1-Ni(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),f[_+0]=1-Ni(x,l,"x","y",s,e),f[_+1]=1-Ni(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),f[_+0]=Ni(x,l,"x","y",s,e),f[_+1]=1-Ni(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var zr=2*Math.PI,{sin:In,cos:Bi}=Math,{smoothstep:$n,lerp:ys}=lt,dp=5985624,O1=4275524,z1=15127476,U1=1191004,pp=15772492,i5=16766874;function r5(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,d=9;for(let T=Math.floor(l)-1;T<=Math.floor(l)+1;T++)for(let S=Math.floor(h)-1;S<=Math.floor(h)+1;S++){let[E,w]=r[(T&15)+(S&15)*16],A=(l-T-E)**2+(h-S-w)**2;A<u?(d=u,u=A):A<d&&(d=A)}let f=.12+.72*$n(d-u,0,.26)+.16*i(),g=.5+.24*Bi(zr*(c+a)/8)+.18*In(zr*(c-a)/4)+.08*i(),x=c/16,m=a/16,p=Math.floor(x),_=Math.floor(m),y=$n(x-p,0,1),v=$n(m-_,0,1),b=(T,S)=>s[(T&7)+(S&7)*8],M=ys(ys(b(p,_),b(p+1,_),y),ys(b(p,_+1),b(p+1,_+1),y),v);e.set([f*255,g*255,M*255,255],(a*128+c)*4)}let o=new Wt(e,128,128);return o.wrapS=o.wrapT=jt,o.generateMipmaps=!0,o.minFilter=At,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function s5(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        normal = normalize(max(abs(det), 1e-12) * normal - sign(det) * (slope.x * rx + slope.y * ry));
      }`).replace("#include <emissivemap_fragment>",`
      vec3 toward = ember.xyz + vViewPosition;
      float gap = dot(toward, toward) / (vStuff.y * vStuff.y * 9000000. * .0011);
      float wrap = max(0., .35 + .65 * dot(normal, normalize(toward)));
      totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .42, .07) * (ember.w * wrap / (1. + gap * gap));
      float rim = 1. - abs(dot(normal, normalize(vViewPosition)));
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function o5(){let n=new Ut({vertexColors:!0});return n.grain=r5(),n.ember={value:new Ze(0,0,-1,0)},n.onBeforeCompile=s5,n}function N1(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new rt(new Float32Array(t).fill(e),1)),n}function ho(n,e,t){let i=[],r=[],s=[],o=[],a=new De,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let[d,f,g,x,m]=t(u/n,h/e,h);if(i.push(d.x,d.y,d.z),a.setHex(f).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(x,m),u&&h){let p=h*(n+1)+u,_=p-n-2;c(_)&&o.push(_,_+1,p),c(p-1)&&o.push(_,p,p-1)}}let l=new $e;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.computeVertexNormals(),l}function mp(n,e,t,i=32){let r=Array.from({length:i+1},(l,h)=>n(h/i)),s=new ri(r),o=new Ki(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new De(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new rt(a,3)),o}function B1(n,e,t=0){let i=$n(e,1,66),r=$n(e,73,104),s=In(n)*(35+12*i-6*r+t),o=Bi(n),c=Math.max(0,o)*$n(e,38,86)*(1.2*Bi((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new k(s,l,-e)}function a5(n,e,t){n.push(ho(48,29,(o,a,c)=>{if(c===29)return[new k(0,0,-97),dp,.53,o*8,3.6];let h=-9+c/28*111,u=zr*(o-.5),d=B1(u,h);return d.z+=$n(h,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,dp,.96-.37*$n(h,79,102),o*12,h/20]}));function i(o,a){let c=ys(-1.19+.27*a,1.08-.14*a,o),l=ys(-1,75+12*In(Math.PI*o),a),h=In(o*Math.PI)*In(a*Math.PI);return B1(c,l,1.25+2.35*h)}function r(o,a){let c=.23+.1*(1-$n(a,.1,.85));return i(ys(c,.99,o),ys(.17+.18*(1-o)**3,1,a))}e.push(ho(28,20,(o,a)=>[i(o,a),z1,.84+.16*a,o*5,a*5])),n.push(ho(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+In(o*Math.PI)*In(a*Math.PI),[c,O1,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(mp(o,1.35,pp));for(let o=0;o<18;o++)t.push(mp(a=>i(.047,(o+.64*a)/18),.46,i5,3))}function c5(n,e,t){function i(o,a,c){o.push(ho(40,c.length-1,(l,h,u)=>{let[d,f,g=1]=c[u],x=zr*(l-.5);return[new k(f*In(x),.83*f*Bi(x),d),a,g,10*l,d/26]}))}i(n,z1,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,U1,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,pp,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=ho(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*Bi(o*zr),u=37+l*In(o*zr),d=47+(u-21)*3/31,f=Math.sqrt(d*d-h*h)*.83+(a?1:5);return[new k(h,f,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Bi(a*.185+1.5*In(o*2+a*.018)),l=45+(a-52)*.14+2*In(3*o+a*.06)+4.5*c;return new k(l*In(o),l*.83*Bi(o),a)}e.push(ho(40,56,(o,a)=>{let c=270-222*a,l=zr*(o-.5);return[s(l,c),U1,.8+.18*In(c*.185+l),o*12,c/28]})),t.push(mp(o=>s(-.36,56+210*o),1.32,pp,72))}function l5(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new k(i,r,s),h=40,u=n===0?e:0,d=t?.72:1+.077*n,f=n&&!t?e:0;return ho(16,h,(g,x,m)=>{let p=zr*(g-.5),_=$n(x,.34,.56),y=$n(x,.65,.81),v=(.34+.84*_+.51*y)*d+f*(.3+.78*_+.5*y),b=ys(v,-.055+.09*_+.19*y,u),M=t?c+(.67-e*.29)*_:c,T=Bi(b),S=In(b),E=Bi(M),w=In(M);if(g===0&&m){let ce=a/h;l.x+=w*T*ce,l.y-=S*ce,l.z-=E*T*ce}let A=ce=>Math.exp(-((x-ce)**2)*2200),R=A(.45)+A(.725),P=.05*Bi(44*Math.PI*x+1.4*In(p))*(A(.4)+A(.5)+A(.675)),I=Math.sqrt(Math.max(0,1-Math.max(0,(x-.875)/.125)**2)),D=t?.68*(1-$n(x,0,.6)):.21*(1-$n(x,0,.25)),N=Math.sqrt(1-Math.min(0,x/.16-1)**2),O=o*N*I*(1+D-.12*x-.08*R+P),F=In(p)*O,X=Bi(p)*O*1.12,B=new k(l.x+F*E+X*w*S,l.y+X*T,l.z+F*w-X*E*S),V=(.76+.24*Bi(p))*(1-.45*R+P);return[B,x>.725?O1:dp,V,g*5,x*a/16]})}function h5(){let n=new ft;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];a5(e,t,r),c5(t,i,r);let s=o5(),o=[e,t,i,r].flatMap((d,f)=>d.map(g=>N1(g,f)));n.add(new Ve(Vn(o),s));let a=d=>Vn(Array.from({length:5},(f,g)=>l5(g,d))),c=N1(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(f=>f.attributes[d]);let h=new Ve(c,s);n.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:u,ember:s.ember.value}}var bs=.2,fr=.9,u5=.29,fp=.4,uo=.54,xa=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function gp(n){return!(n>bs)||n>=uo?0:n<fp?xa((n-bs)/(u5-bs)):1-xa((n-fp)/(uo-fp))}function xp(n){if(!(n>=0)||n>=fr)return 0;let e=1-xa((n-uo)/(fr-uo));return(.2*xa(n/.05)+.8*xa((n-bs+.02)/.08))*e}function f5(n){return!(n>0)||n>=fr?1:n<bs?(1-n/bs)**2:n<=uo?0:xa((n-uo)/(fr-uo))**1.4}var H1=2.45,d5=.45,p5=new k(.29,-.36,-.12),[xs,Uu,Nu,Bu,vs,k1]=Array.from({length:6},()=>new k),m5=new Oe;function g5(n,e,t,i,r,s=H1){let o=n.length();if(!(o>d5&&o<s)||n.z>-.6*o||(vs.copy(e).negate(),vs.dot(n)<.4*o))return!1;let a=lt.clamp(.36+.12*o,.46,.64);r.scale=o/a,xs.copy(n).divideScalar(r.scale).sub(p5).normalize();let c=Math.acos(lt.clamp(xs.dot(vs),-1,1)),l=lt.clamp(c,.72,1.02)-i;Nu.copy(xs).addScaledVector(vs,-xs.dot(vs)).normalize(),xs.copy(vs).multiplyScalar(Math.cos(l)).addScaledVector(Nu,Math.sin(l)),Uu.copy(e).addScaledVector(xs,-e.dot(xs)).normalize(),Bu.copy(xs).negate(),Nu.crossVectors(Uu,Bu),r.quaternion.setFromRotationMatrix(m5.makeBasis(Nu,Uu,Bu));let h=vs.dot(Uu),u=vs.dot(Bu),d=-1/0;for(let f=0;f<t.length;f+=3){let g=t[f+1]*h+t[f+2]*u;g>d&&(d=g,k1.set(t[f],t[f+1],t[f+2]))}return r.position.copy(n).sub(k1.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function V1(n){let{wrist:e,weights:t,pad:i,ember:r}=h5(),s=e.clone();s.scale.x*=-1;let o=new ft;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,h=0,u=null,d=1/0,f=new k,g=new k,x=new Ct,m={scale:1,position:new k,quaternion:new Ct},p=new Ct().setFromEuler(new sn(-.5,.1,.5,"YXZ"));function _(T,S,E,w){let A=c*(1-w),R=A*(.5+.5*E),P=w*(1-w);T.position.set(S*(.295-.036*R-.095*w),-.435+.121*A+.052*R+.196*w+.07*P,-.316-.088*R-.131*w),T.rotation.set(.1+.075*R+.05*w,S*(.19+.08*R+.28*w),S*(.52-.32*w+.07*A*E),"YXZ"),T.scale.set(S*.001,.001,.001)}function y(T){let S=T*t.length;for(let E=0;E<t.length;E++)t[E]=Math.max(0,1-Math.abs(S-E-1))}function v(T,S,E){return x.copy(n.quaternion).invert(),f.copy(u.point).addScaledVector(u.normal,-u.travel*T).sub(n.position).applyQuaternion(x),g.copy(u.normal).applyQuaternion(x),g5(f,g,i,S,m,E)}function b(){let T=f5(d),S=gp(d);if(!v(S,.07*S,H1+.5))return!1;let{scale:E,position:w,quaternion:A}=m;return e.scale.setScalar(.001*E),e.quaternion.copy(A).slerp(p,.62*T),e.position.copy(w).addScaledVector(g,.085*E*Math.sqrt(T)),e.position.x+=.2*E*T,e.position.y-=.3*E*T,e.position.z+=.1*E*T,y(1-$n(T,.25,.95)*.6),r.set(f.x,f.y,f.z,9*xp(d)),!0}function M(){a=h=l=c=0,d=1/0,u=null,t.fill(0),o.visible=!1}return{reset:M,use(T){return T?.point?d<fr?!1:(u=T,v(0,0)?(d=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(T,S,E,w){if(!w){M();return}let A=lt.clamp(S,0,.1),R=lt.clamp(E/1.8,0,1);if(a=(a+A*(4+2.8*R))%zr,c=lt.damp(c,R,10,A),l=lt.damp(l,h>0?1:0,h>0?18:10,A),h=Math.max(0,h-A),u&&(d+=A,(d>=fr||!b())&&(u=null,d=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let P=Math.sin(a);_(s,-1,-P,0),s.visible=c>.003,!u&&(r.w=0,_(e,1,P,l),y($n(l,.05,.93)))}}}var tr=Math.PI*2,{sin:Hr,cos:Vr}=Math,Xc=.21,X1=14,G1={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},x5=["EARLY","MIDDLE","LATE"],v5=["trace","proof","contain","outcome","solved"],W1="#8ff6f1",y5="#ffc778";function Y1(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function b5(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?G1[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!v5.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?G1[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:x5[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+Y1(s,e.row).toUpperCase()}))}}function _5(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...x){let m=s.at(-1)??[0,0];for(let p=1;p<=14;p++){let _=p/14,y=1-_;s.push([0,1].map(v=>y**3*m[v]+3*y*y*_*x[v]+3*y*_*_*x[v+2]+_**3*x[v+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(x,m,[p,_],[y,v]){let b=y-p,M=v-_,T=Math.min(1,Math.max(0,((x-p)*b+(m-_)*M)/(b*b+M*M)));return Math.hypot(x-p-T*b,m-_-T*M)}let c=(x,m)=>Math.min(Math.hypot((x-9.5)/1.9,m)*1.25-5,Math.hypot(x,(m-9.5)/1.9)*1.25-5,Math.hypot(x,m)-3),l=new Float32Array(129**2);for(let x=0;x<=128;x++)for(let m=0;m<=128;m++){let p=1/0;for(let _=1;_<s.length;_++)p=Math.min(p,a(m,x,s[_-1],s[_]));l[x*129+m]=Math.min(p-1.75,c(m,x),c(128-m,128-x))}let h=11,u=Array.from({length:h*h},()=>[r(),r()]),d=[8,32,128].map(x=>({n:x,value:Float32Array.from({length:x*x},r)}));function f(x,m,{n:p,value:_}){let y=x*p/256,v=m*p/256,b=Math.floor(y),M=Math.floor(v),T=y-b,S=v-M,E=(w,A)=>_[w%p+A%p*p];return(E(b,M)*(1-T)+E(b+1,M)*T)*(1-S)+(E(b,M+1)*(1-T)+E(b+1,M+1)*T)*S}for(let x=0;x<256;x++){let m=r();for(let p=0;p<256;p++){let _=Math.min(p,256-p),y=Math.min(x,256-x),v=p*h/256,b=x*h/256,M=1/0,T=1/0;for(let E=Math.floor(b)-1;E<=Math.floor(b)+1;E++)for(let w=Math.floor(v)-1;w<=Math.floor(v)+1;w++){let[A,R]=u[(w+h)%h+(E+h)%h*h],P=Math.hypot(w+A-v,E+R-b);P<M?(T=M,M=P):P<T&&(T=P)}let S=4*(x*256+p);t[S]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[S+1]=255*Math.min(1,(T-M)*1.6),t[S+2]=255*(.5*f(p,x,d[0])+.32*f(p,x,d[1])+.18*f(p,x,d[2])),t[S+3]=255*(.72*m+.28*r())}}let g=new Wt(t,256,256);return g.wrapS=g.wrapT=jt,g.magFilter=St,g.minFilter=At,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function M5(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${X1}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(Xc/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/Xc).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/Xc).toFixed(4)});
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
        normal = normalize(max(abs(det), 1e-12) * normal - sign(det) * relieve * (slope.x * rx + slope.y * ry));
      }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;").replace("#include <lights_fragment_end>",`
      if (metalnessFactor > .3) {
        vec3 bounce = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        float soft = .06 + material.roughness * .5;
        float sill = smoothstep(-soft, soft, bounce.y + .1) * smoothstep(.42 + soft, .42 - soft, bounce.y);
        float key = smoothstep(.78 - soft, .78 + soft, dot(bounce, vec3(-.42, .62, .66)));
        radiance = radiance * .85 + vec3(1., .76, .5) * (sill * (.1 + .34 * smoothstep(.3, -1., bounce.x)) + key * .85);
      }
      #include <lights_fragment_end>`)}var w5;function yp(){let n=w5??(w5=_5()),e=new Ut({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new k},spill:{value:new Ze},halo:{value:1},gaze:{value:new Ze(0,0,.3,1)},shift:{value:Array.from({length:X1},()=>new k)}},e.onBeforeCompile=M5,e}var It=(n,e,t=0,i=0,r=1)=>({tint:new De(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function bp(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,h=new Float32Array(l*3),u=new Float32Array(l*4);if(!n.userData.mapped){let d=new Float32Array(l*2);for(let f=0;f<l;f++){let g=Math.abs(c.getX(f)),x=Math.abs(c.getY(f)),m=Math.abs(c.getZ(f));d[2*f]=g>x&&g>m?a.getZ(f):a.getX(f),d[2*f+1]=x>=g&&x>m?a.getZ(f):a.getY(f)}n.setAttribute("uv",new rt(d,2))}for(let d=0;d<l;d++)e.toArray(h,3*d),u.set([t,i,r,s+.5*(o?o(a.getZ(d)):1)],4*d);return n.setAttribute("color",new rt(h,3)),n.setAttribute("ware",new rt(u,4)),n.index||n.setIndex(Array.from({length:l},(d,f)=>f)),n.morphAttributes={},n}function ki(n,e=36,t=0){let i=new Lr(n.map(([h,u])=>new Me(h,u)),e),{uv:r}=i.attributes,s=tr*Math.max(...n.map(([h])=>h)),o=0,a=n.map(([h,u],d)=>d?o+=Math.hypot(h-n[d-1][0],u-n[d-1][1]):0),c=t?t*Xc/s:1,l=t?Xc/4-o*c/2:0;for(let h=0;h<r.count;h++)r.setXY(h,r.getX(h)*s*c,l+a[h%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var qc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*Vr(c),e+t*Hr(c)]});function ya(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return Li.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),h=c.y+l.y,u=-c.x-l.x,d=2/(h*h+u*u);return{x:r.x,y:r.y,nx:h*d,ny:u*d}})}function ku(n,e,t){let i=new _t,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),ya(i,4)}var fo=(n,e)=>n.map(t=>new Me(t.x+t.nx*e,t.y+t.ny*e));function Kn(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,h],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],h-e[u-1][1])),n.forEach((d,f)=>{let g=[d.x+d.nx*l,d.y+d.ny*l,h];if(t?.(g,u),i.push(...g),r.push(d.x+d.nx*a,d.y+d.ny*a),!u)return;let x=u*o+f,m=u*o+(f+1)%o;s.push(x-o,x,m-o,x,m,m-o)})});let c=new $e;return c.setAttribute("position",new Pe(i,3)),c.setAttribute("uv",new Pe(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function vp(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=ya(new _t(o.map(([u,d])=>new Me(u,d))),1),c=va(fo(a,-i),t/2),l=Kn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),h=Vn([c,l]);return h.userData.mapped=!0,h}function va(n,e=0,t=[]){let i=new _t(n);i.holes=t.map(s=>new zn(s));let r=new Dr(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var E5=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new Me(n+t*Vr(s/i*tr),e+t*Hr(s/i*tr)));function q1(n,e,t=!0){let i=new _t,r=e,s=o=>o.map(([a,c])=>new Me(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new zn(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new zn,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new Rn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function S5(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new Zi(t);r.colorSpace=rn,r.anisotropy=8;let s=new An({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new Ve(new bt(n,e),s),a=t.width,c=t.height,l=46,h=i.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function u(g,x,m,p,_,y,v="left"){let b=Math.min(p,y/(.603*g.length));return i.fillStyle=_,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=v,i.fillText(g,x,m),.603*g.length*b}function d(g,x,m,p,_,y){let v=.603*g.length*p+p*.9;i.beginPath(),i.roundRect(x-v,m,v,p*1.5,p*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),u(g,x-v/2,m+p*1.1,p,_?"#04121f":y,v,"center")}function f({title:g,tag:x,line:m,note:p,lanes:_,lit:y},v){let b=y?y5:W1;if(i.fillStyle=h,i.fillRect(0,0,a,c),v){u(g,l,c*.45,74,"#f4fbff",300),d(x,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),u(m,416,c*(p?.47:.61),86,b,a-416-l),p&&u(p,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(u(g,l,108,92,"#f4fbff",520),d(x,a-l,44,46,!!_,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:M,value:T},S)=>{let E=l+S*(a/2-16);u(M,E,215,54,W1,500),u(T,E,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),u(p,a/2-4,c-26,44,b,700,"center");else{u(m,l,262,92,b,a-2*l);for(let M=0;M<37;M++)i.fillStyle=M%6?"#2f5361":b,i.fillRect(l+30*M,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:f}}function Z1(n){let e=It(14917697,.25,1,3),t=It(16303212,.17,1,3),i=It(9589290,.34,1,3),r=It(3490127,.4,.85,3),s=It(8688804,.3,.8,3),o=It(396050,.42),a=It(658706,.72),c=It(926020,.3),l=It(532056,.11,0,1),h=It(15521456,.2,0,2),u=It(2364426,.5,.55,3),d=It(16762465,.24,.72,3),f=It(15326402,.7),g=It(16755526,.5,0,4,1.5),x=It(10351871,.5,0,4,1.7),m=It(16777215,.5,0,5),p={},_=-.54;function y(E,w,A){let R=E==="main",P=yp(),{shift:I,spill:D,halo:N,lamp:O}=P.ware,F=new ft;F.name="Console \u2022 "+E,F.position.set(w,0,A);let X=[],B=new Oe,V=new Oe().makeRotationX(_).setPosition(0,1.016,R?0:.058),ce=new Oe;function W(ae,se,ee,de=0,ve=0,Ce=0,Ae=0,ke=null){bp(se,ee,Ae,ke),X.push(se.applyMatrix4(ce.makeTranslation(de,ve,Ce).premultiply(ae)))}let H=(ae,se,ee,de,ve,Ce,Ae,ke,ie=0)=>W(ae,ie?new Fu(Ce,Ae,ke,1,ie):new dt(Ce,Ae,ke),se,ee,de,ve),te=(ae,se,ee,de,ve,Ce,Ae,ke,ie)=>W(ae,vp(Ce,Ae,ke,ie),se,ee,de,ve),$=(ae,se,ee,de,ve,Ce,Ae,ke)=>W(ae,ki(ee,Ae,ke),se,de,ve,Ce);function j(ae,se,ee,de,ve){$(ae,e,[[ve,0],[ve,ve*.25],[ve*.72,ve*.55],[0,ve*.62]],se,ee,de,14),te(ae,o,se,ee,de+ve*.56,ve*1.25,ve*.2,ve*.2,ve*.05)}function ge(){H(B,o,0,.029,0,1.66,.058,.546,.02),H(B,e,0,.07,0,1.612,.03,.52,.013),H(B,g,0,.09,0,1.56,.009,.5),H(B,r,0,.128,0,1.58,.066,.505,.022),H(B,c,0,.44,-.042,1.344,.607,.372,.04),H(B,o,0,.421,.144,.997,.398,.034,.012);for(let ae=0;ae<7;ae++)te(B,r,0,.256+ae*.054,.164,.96,.022,.026,.008);for(let ae of[-1,1]){let se=ae*.624,ee=ku(.235,.444,.09),de=new Oe().makeRotationX(-Math.PI/2).setPosition(se,.165,-.01);W(de,Kn(ee,[[0,.5],[0,0]]),l);for(let ve of[.03,.485])W(de,Kn(ee,qc(0,ve,.015,Math.PI/2,-Math.PI/2,5)),e);te(B,o,se,.42,.211,.07,.4,.014,.006),te(B,g,se,.42,.218,.018,.32,.006,.002);for(let ve of[.248,.592])te(B,e,se,ve,.217,.052,.018,.014,.006)}H(B,o,0,.668,-.008,1.69,.05,.452,.018),H(B,e,0,.7,-.008,1.75,.034,.482,.015),H(B,r,0,.737,-.023,1.758,.05,.478,.02)}function Ee(ae,se){let ee=Hr(_),de=Vr(_),ve=R?.265:.323,Ce=we=>{let Ie=-ve-we[1]*ee;we[2]=de*Ie,we[1]+=ee*Ie};W(V,va(fo(ae,-.058),.02,se),l),W(V,Kn(ae,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),W(V,Kn(ae,[[-.046,.006],[-.034,.006]]),o),W(V,Kn(ae,qc(-.04,.008,.006,Math.PI,0,4)),t),W(V,Kn(ae,qc(-.008,.004,.027,Math.PI,-Math.PI/2,R?10:8)),e),W(V,Kn(ae,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(we,Ie)=>{Ie===2&&Ce(we)}),l);let Ae=va(fo(ae,-.01).reverse()),{position:ke}=Ae.attributes,ie=[0,0,0];for(let we=0;we<ke.count;we++)ie[0]=ke.getX(we),ie[1]=ke.getY(we),Ce(ie),ke.setXYZ(we,...ie);Ae.index.array.reverse(),Ae.computeVertexNormals(),W(V,Ae,r)}function ye(ae,se,ee){let de=ku(ae+.034,se+.034,.02);W(V,Kn(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,ee),W(V,Kn(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,ee),W(V,va(fo(de,0),.005),o,0,ee);let ve=S5(ae,se);return ve.mesh.applyMatrix4(ce.makeTranslation(0,ee,.0075).premultiply(V)),F.add(ve.mesh),{...ve,hole:fo(de,.008).map(Ce=>Ce.setY(Ce.y+ee))}}function Re(ae,se,ee,de,ve){let Ce=Ue=>Ue.map(([Xe,Je])=>[Xe*ve,Je*ve]),Ae=(Ue,Xe,Je=R?44:28)=>$(ae,Ue,Ce(Xe),se,ee,de,Je);Ae(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Ae(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Ae(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Ae(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let ke=new Zn,ie=3;ke.getPoint=(Ue,Xe=new k)=>Xe.set(.1015*ve*Vr(Ue*ie*tr),.1015*ve*Hr(Ue*ie*tr),ve*(-.008+.034*Ue)),W(ae,new Ki(ke,R?54:36,.0021*ve,4),t,se,ee,de,2,Ue=>lt.clamp((Ue/ve+.008)/.034,0,1));let we=(Ue,Xe,Je=R?44:28)=>W(ae,ki(Ce(Xe),Je),Ue,se,ee,de,1);we(o,[[.092,-.016],[.092,.026],[.0985,.029]]),we(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),we(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ie=[],Be=Ue=>{let Xe=Ue*tr/16,Je=Ue%2?.029:Ue%4?.058:.081;return[Je*ve*Hr(Xe),Je*ve*Vr(Xe),.0385*ve]};for(let Ue=0;Ue<16;Ue++)Ie.push(0,0,.0615*ve,...Be(Ue+1),...Be(Ue));let Te=new $e;Te.setAttribute("position",new Pe(Ie,3)),Te.computeVertexNormals(),W(ae,Te,d,se,ee,de,1),we(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let Se=new k(0,0,1).transformDirection(ae),Le=new k(se,ee,de+.061*ve).applyMatrix4(ae).add(F.position);return p[E]={point:Le,normal:Se,travel:.0135*ve},D.value.set(Le.x-w,Le.y,Le.z-A,0),N.value=.125*ve,E5(se,ee,.1535*ve,48)}function Fe(){let ae=new Oe().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(V);W(ae,ki([[.049,-.262],[.049,.262]],32),h);for(let se of[-1,1]){let ee=new Oe().makeRotationY(se*Math.PI/2).setPosition(se*.3,.243,.108).premultiply(V);W(ee,ki([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),te(V,e,se*.3,.238,.052,.082,.118,.088,.02),te(V,o,se*.3,.23,.021,.108,.15,.018,.008),j(V,se*.3,.196,.096,.0125);for(let[de,ve]of[[.734,-.161],[.688,-.29],[.548,.087]])j(V,de*se,ve,.02,.019)}}function U(){let ae=new Oe().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);$(ae,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),$(ae,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),$(ae,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),$(ae,g,[[.148,1.322],[.148,1.334]],0,0,0,32),$(ae,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),$(ae,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let K=new k(0,.45,-.05),q=[];function Q(ae,se){let ee=ae*.236,de=1.402,ve=-.13,Ce=(Le,Ue,Xe)=>$(B,Le,Ue,ee,de,ve,40,Xe);Ce(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Ce(l,[[.174,-.048],[.174,.02]],7),Ce(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Ce(l,[[.16,.034],[.143,.037],[.126,.034]],14),Ce(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Ce(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Le=0;Le<8;Le++){let Ue=(Le+.5)*tr/8;$(B,t,[[.0065,0],[.006,.004],[0,.006]],ee+.143*Vr(Ue),de+.143*Hr(Ue),ve+.036,8)}let Ae=.036,ke=-.06;$(B,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],ee,de+Ae,ve,32);let ie=new _t(Array.from({length:16},(Le,Ue)=>{let Xe=Ue%2?.021:.045;return new Me(Xe*Hr(Ue*tr/16),Xe*Vr(Ue*tr/16))}));W(B,new Dr(ie),x,ee,de+Ae,ve-.027);let we=new _t,Ie=Math.asin(.086/.116);we.absarc(0,0,.116,Math.PI+Ie,tr-Ie),we.closePath(),W(B,new Rn(we,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,ee,de,ve-.002);function Be(Le,Ue){let Xe=new _t,Je=Math.PI/2-Le*Math.PI/2,vt=.82;Xe.absarc(0,0,.074,Je-vt,Je+vt),Xe.absarc(0,0,.0515,Je+vt,Je-vt,!0);let Rt=new Rn(Xe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});W(B,Rt,s,ee,de+Ae,ve-.02,Ue)}Be(-1,se),Be(1,se+1);let Te=Le=>(Ue,Xe,Je=0,vt=0,Rt=0)=>W(B,Ue,Xe,K.x+Je,K.y+vt,K.z+Rt,Le),Se=Te(se+2);Se(ki([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let Le of[-.024,0,.024])Se(vp(2*Math.sqrt(.045**2-Le*Le),.013,.008,.003),e,0,Le,.013);["A","B"].forEach((Le,Ue)=>{let Xe=Te(se+3+Ue),Je=Array.from({length:42},(vt,Rt)=>{let Qn=Rt*tr/42,ei=Rt%3?.0465:.0445;return{x:ei*Vr(Qn),y:ei*Hr(Qn),nx:Vr(Qn),ny:Hr(Qn)}});Xe(Kn(Je,[[-.002,.013],[0,.011],[0,0]]),e),Xe(ki([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),Xe(ki([[.036,.009],[0,.009]],36),It(4860439,.5,.8,3)),Xe(q1(Le,.043),t,0,0,.0105)}),q.push({held:new k(ee,de+Ae,ve-.016).sub(K),spent:new k(ee,de+ke,ve-.019).sub(K),barred:new k(ee,de+Ae,ve-.024).sub(K),first:se})}function Y(ae,se){let ee=ae*.269,de=.364,ve=new _t;ve.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Ce=ya(ve,8),Ae=new Oe().makeRotationY(Math.PI/2).setPosition(ee,0,0);W(Ae,Kn(Ce,[[0,de/2],[0,-de/2]]),l);for(let Te of[-1,1]){let Se=new Oe().makeRotationY(Te*Math.PI/2).setPosition(ee+Te*de/2,0,0),Le=Te>0?Ce:ya(new _t(Ce.map(Ue=>new Me(-Ue.x,Ue.y))),1);W(Se,va(fo(Le,-.012),.004),l),W(Se,Kn(Le,qc(-.004,0,.011,Math.PI,0,6)),e)}let ke=ku(.336,.148,.02),ie=new Oe().makeTranslation(ee,1.292,-.03);W(ie,Kn(ke,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),W(ie,va(fo(ke,-.008),.002),o);let we=new Oe().makeRotationX(-.72).setPosition(ee,1.247,.012);H(we,r,0,0,-.006,.33,.17,.012,.004);for(let Te of[-1,1])H(we,e,Te*.167,-.004,.005,.012,.172,.034,.005);te(we,e,0,-.086,.008,.346,.018,.036,.008);for(let Te of[-1,1])te(we,i,Te*.11,.005,.0015,.012,.13,.005,.002);let Ie=(Te,Se,Le,Ue)=>{Se.applyMatrix4(Ue??new Oe),W(B,Se,Le,K.x,K.y,K.z,Te)},Be=new Oe().makeRotationX(-.72);for(let Te=0;Te<6;Te++)Ie(se,vp(.318,.02,.008,.003),Te%5?r:e,new Oe().makeRotationX(.3).setPosition(0,.056-Te*.0225,0));["A","B"].forEach((Te,Se)=>{let Le=new bt(.25,.2,1,10),{position:Ue}=Le.attributes;for(let vt=0;vt<Ue.count;vt++){let Rt=Ue.getY(vt)/.1;Ue.setZ(vt,.006+.012*Math.max(0,Rt)**2)}Le.computeVertexNormals();let Xe=Le.clone();Xe.index.array.reverse(),Xe.computeVertexNormals(),Ie(se+1+Se,Le,f,Be),Ie(se+1+Se,Xe,f,Be);let Je=(vt,Rt,Qn,ei=c)=>Ie(se+1+Se,vt.translate(Rt,Qn,.007),ei,Be);Je(q1(Te,.1,!1),-.058,-.018);for(let[vt,Rt,Qn]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Je(new dt(Qn,.008,.002),vt,Rt);Je(ki([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),q.push({door:new k(ee,1.292,-.022).sub(K),paper:new k(ee,1.258,.016).sub(K),first:se})}function re(){for(let ae of[-1,1]){let se=ae*.668;if(W(V,Kn(ku(.236,.3,.02),qc(0,.02,.007,Math.PI,0,5)),e,se,-.045),E==="gate"){for(let ee of[-1,1]){let de=se+ee*.052;te(V,o,de,.002,.024,.07,.16,.02,.009),$(V,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),te(V,t,de,.016,.064,.017,.082,.02,.007)}for(let ee=0;ee<5;ee++)$(V,ee===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],se+(ee-2)*.041,-.138,0,12)}else for(let ee=0;ee<3;ee++)for(let de of[-1,1]){let ve=se+de*.053,Ce=.048-ee*.092;te(V,h,ve,Ce,.024,.094,.08,.022,.006),te(V,e,ve,Ce-.014,.042,.036,.012,.018,.005),te(V,o,ve,Ce+.018,.0355,.05,.015,.002,.001)}for(let ee of[-.222,.148])j(V,ae*.772,ee,.02,.012)}}ge();let ne=new _t,oe;if(R){ne.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),oe=ye(1.16,.178,-.222);let se=Re(V,0,.054,0,.85);Ee(ya(ne,10),[oe.hole,se]),Fe(),U()}else{ne.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),oe=ye(.94,.332,-.045),Ee(ya(ne,7),[oe.hole]),re();let ee=new Oe().makeRotationX(_).setPosition(0,1.282,-.082);H(ee,r,0,-.012,-.05,.16,.175,.1,.02),Re(ee,0,0,.006,.46);for(let de of[-1,1])E==="gate"?(Q(de,de<0?3:8),H(B,r,de*.236,1.2,-.15,.2,.1,.1,.02)):Y(de,de<0?3:6)}let ue=new Ve(Vn(X),P);for(let ae of X)ae.dispose();F.add(ue),n.add(F);let{normal:xe,travel:L}=p[E],C=new k(3.4,.92,-.3),G=new k,J=1/0,le=!1;function Z(){let ae=le?0:gp(J),se=le?+(J<fr):xp(J);I.value[1].copy(xe).multiplyScalar(-L*ae),I.value[2].copy(I.value[1]),O.value.copy(G).lerp(C,se),D.value.w=.12+.5*se}function fe(ae,se){se?I.value[ae].copy(se):I.value[ae].set(0,0,0)}function he(ae,se,ee){let ve=b5(E,ae,se,E===ee);oe.paint(ve,R),ve.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),Z(),q.forEach((Ce,Ae)=>{let ke=ve.lanes&&se[Ae],{first:ie}=Ce;if(E==="gate"){let we=Y1(ke,ae.row),Ie=we==="free"?.02:0;I.value[ie].set(-Ie,0,0),I.value[ie+1].set(Ie,0,0),fe(ie+2,we==="spent"&&Ce.barred);for(let[Be,Te]of["A","B"].entries())fe(ie+3+Be,ke?.slot===Te&&Ce[we])}else{fe(ie,(!ke||ke.receipt==="Pending")&&Ce.door);for(let[we,Ie]of["A","B"].entries())fe(ie+1+we,ke?.receipt===Ie&&Ce.paper)}})}return{update:he,press(ae,se){return J<fr?!1:(le=se,J=ae||se?0:bs,Z(),!0)},tick(ae){J!==1/0&&(J+=ae,J>=fr&&(J=1/0),Z())}}}let v={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(v);function M(E,w,A){for(let R of b)R.update(E,w,A)}function T(E,w=!1,A=!1){return Object.hasOwn(v,E)&&v[E].press(w,A)}function S(E){for(let w of b)w.tick(E)}return M({scene:"deck"},[],"main"),{update:M,press:T,tick:S,anchors:p}}var _p=Math.PI*2,{sin:_s,cos:Yc}=Math,Ou=166,{smoothstep:zu,lerp:Zc}=lt,$1=(n,e,t)=>new k(n,e,t);function $c(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let u=t(h/n,l/e);if(s.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*r/1e3,(u.y+.3*u.x)*r/1e3),!h||!l)continue;let d=s.length/3-1,f=d-n-2,g=i?d-1:f+1,x=i?f+1:d-1;a.push(f,g,d,f,d,x)}let c=new $e;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function K1(n){let e=yp(),{gaze:t,lamp:i}=e.ware,r=It(15246920,.22,1,3),s=It(16303212,.16,1,3),o=It(9589290,.34,1,3),a=It(264206,.4),c=It(532570,.1,0,1),l=It(15785144,.16,0,2),h=It(16777215,.5,0,5),u=It(16777215,.1,0,6),d=[],f=(w,A)=>(d.push(bp(A,w)),A);function g(w,A){f(w,ki(A,48).rotateX(-Math.PI/2))}function x(w,A,R=40){f(w,ki(A,R).translate(0,Ou,0))}function m(w,A,R,P=r){let I=Array.from({length:R+1},(D,N)=>w(N/R));f(P,new Ki(new ri(I),R,A,5))}g(a,[[156,0],[156,6],[148,10]]),g(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=w=>172-84*w**1.4;function _(w){return w<.34?120*Math.sqrt(1-((.34-w)*2.62)**2):120*Math.max(0,1-((w-.34)/.66)**1.9)**.84}function y(w,A,R=0){let P=_(w)+R*Math.min(1,(1-w)*6);return $1(P*_s(A),p(w)+P*1.03*Yc(A),112-345*w)}let v=w=>Zc(1.18,.3,zu(w,-.05,.9))+.16*_s(Math.PI*Math.min(1,w*1.7));f(c,$c(22,20,(w,A)=>y(A,(2*w-1)*v(A),2.2),!0,2.1));let b=w=>w<.5?_(w):Zc(_(.5),16,zu(w,.42,1.3));function M(w,A,R,P,I,D,N){let O=X=>{let B=Zc(A,R,X);return{s:B,r:b(B),a:Zc(P,I,X),w:D*_s(Math.PI*(.04+.96*X)**.62)**.8}},F=(X,B,V=0)=>{let{s:ce,r:W,a:H,w:te}=O(X),$=H+B*te/Math.max(W,34),j=W+N*(1-.6*X)+V;return $1(w*j*_s($),p(ce)+j*1.03*Yc($),112-345*ce)};f(l,$c(9,18,(X,B)=>F(B,2*X-1,8*Math.sqrt(Math.max(0,1-(2*X-1)**2))*(1-.5*B)),w>0)),f(l,$c(2,10,(X,B)=>F(B,2*X-1,-2.5),w<0));for(let X of[-1,1])m(B=>F(B,X),1.9,18);m(X=>F(.05+.85*X,.1-.25*X,7.6*(1-.5*X)),.75,10,o)}for(let w of[-1,1]){let A=w>0;f(l,$c(22,20,(P,I)=>y(I,w*Zc(v(I),Math.PI,P)),A)),m(P=>y(P*.96,w*v(P*.96),2),2.4,28),M(w,.4,1.3,1.7,2.02,27,5),M(w,.33,1.13,1.5,1.66,33,13),M(w,.27,.92,1.24,1.3,38,21);let R=(P,I)=>y(.24+.058*Yc(_p*P)*I,w*(2.24+.13*_s(_p*P)*I),1.6);f(a,$c(14,1,R,A)),m(P=>R(P,1),2,14);for(let P=-2;P<=2;P++){let I=Math.sqrt(1-(P/2.9)**2);m(D=>y(.24+.058*P/2.9,w*(2.24+.13*I*(2*D-1)),2),1.2,4)}}x(o,[[68,88],[69,108],[66,114]]),x(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),x(a,[[54,114],[52,110],[49,110]]),x(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let w=0;w<12;w++){let A=w%3===0,R=new dt(A?2.6:1.6,A?7:4,2).translate(0,63.5,124.6);f(a,R.rotateZ(w*_p/12).translate(0,Ou,0))}let T=ki([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Ou,0);for(let w=0;w<T.attributes.uv.count;w++){let{position:A,uv:R}=T.attributes;R.setXY(w,A.getX(w)/47.5,(A.getY(w)-Ou)/47.5)}f(u,T);let S=new Ve(Vn(d),e);for(let w of d)w.dispose();S.name="Guide \u2022 charging perch",S.position.set(.69,1.38,-.38),S.rotation.y=-1.24,S.scale.setScalar(.001),S.castShadow=S.receiveShadow=!0,n.add(S);function E(w,A){let R=A?.alert??0,P=A?.dawn??.5;t.value.set(.16+.07*_s(w*.71)*_s(w*.36),.03+.035*_s(w*.91)-.05*R,.3+.07*zu(P,.5,1)-.13*R+.008*Yc(w*1.64),1+.25*zu(P,.5,1));let I=.82+.1*Yc(w*.8);i.value.set(1.3*I,.3*I,-.12*I)}return E(0),{update:E}}var Hu=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Oi(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function j1(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Oi(4,r,s+a*e,c*e)});a<n&&o.push({points:Oi(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return J1(J1(Kc(o,t),-e/2,e/2),s,-s,0)}function Kc(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([u,d],f)=>{let[g,x]=a[(f+1)%l],m=Math.hypot(g-u,x-d),p=(g-u)/m,_=(x-d)/m,y=Math.cos(e),v=Math.sin(e);return{x:(u+g)/2,y:(d+x)/2,ahead:[p*y-_*v,_*y+p*v],behind:[-p*y-_*v,-_*y+p*v]}});h.forEach((u,d)=>{let f=h[(d+c)%l],[g,x]=u.ahead,[m,p]=f.behind,_=((f.x-u.x)*p-(f.y-u.y)*m)/(g*p-x*m);t.push({points:[[u.x,u.y],[u.x+_*g,u.y+_*x],[f.x,f.y]],from:Hu(u.x,u.y,g,x),to:Hu(f.x,f.y,-m,-p),start:Hu(u.x,u.y,-g,-x),end:Hu(f.x,f.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let h=i.get(a);if(!h||r.has(h[0]))return{bends:c,last:l,closed:!!h};let[u,d]=h;r.add(u),c.push(u.points[1]),l=u.points[d?0:2],a=d?u.start:u.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function J1(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=u=>u[i]>e-1e-6&&u[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let u=s.findIndex(d=>!a(d));c=[...s.slice(u),...s.slice(0,u+1)]}let l=[],h=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let d=c[u],f=c[u+1];if(a(d)&&l.push(d),!f)break;let g=[e,t].map(x=>(x-d[i])/(f[i]-d[i])).filter(x=>x>1e-6&&x<1-1e-6).sort((x,m)=>x-m);for(let x of g)l.push([d[0]+x*(f[0]-d[0]),d[1]+x*(f[1]-d[1])]),l.length>1&&h();!g.length&&!a(f)&&h()}h()}return r}function Jc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],h=c[1]-a[1];for(let u=r+1;u<t.length;u++){let[d,f,g,x]=t[u],m=x[0]-g[0],p=x[1]-g[1],_=l*p-h*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],v=g[1]-a[1],b=(y*p-v*m)/_,M=(y*h-v*l)/_;if(b<1e-5||b>1-1e-5||M<1e-5||M>1-1e-5)continue;let T={at:o+b,strand:s},S={at:f+M,strand:d,other:T};T.other=S,e[s].crossings.push(T),e[d].crossings.push(S)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];i.includes(u)||i.push(u)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function T5(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(s*256+c);e[d]=128+h,e[d+1]=190+h+23*u,e[d+3]=255}}let r=new Wt(e,256,256);return r.wrapS=r.wrapT=jt,r.magFilter=St,r.minFilter=At,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var Gu=`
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
`;function Wu(n,e=""){return n.replace("#include <lights_fragment_begin>",ot.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      if ( dot( geometryNormal, directLight.direction ) > 0. )
        directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function A5(n){let e=T5(),t=new Ut({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Wu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${Gu}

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
          if (homing <= 0. || p.y < 5.3) return 0.;
          float crown = step(p.z, -6.44) * step(5.3, p.y) * (1. - step(3.6, abs(p.x)));
          float star = step(length(p.xz + vec2(0., 1.)), 2.0) * step(6., p.y);
          float turn = fract(atan(p.x, -1. - p.z) / 6.2831853 + .03125);
          float due = mix(1.5 * abs(p.x), floor(turn * 16.), star);
          return max(crown, star) * smoothstep(0., 1., homing - due);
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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function wp({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),u=c+t*l,d=e+t*h,f=-u,g=r-d,x=-(f*f+g*g)/(2*(f*l+g*h)),m=u-x*l,p=d-x*h,_=Math.atan2(r-p,-m),y=[];for(let v=0;v<=s;v++){let b=_+(i-_)*v/s;y.push({x:m+x*Math.cos(b),y:p+x*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let v=1;v<=o;v++){let b=i*(1-v/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let v=1;v<=a;v++)y.push({x:n,y:e*(1-v/a),nx:1,ny:0});return y}var Mp=(n,e)=>wp({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function Vu(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,p,_,y,v,b,M,T=1,S=1){n.push(p,_,y),e.push(v,b,M);let E=Math.abs(v),w=Math.abs(b),A=Math.abs(M);return E>=w&&E>=A?t.push(y,_):w>=A?t.push(p,y):t.push(p,_),i.push(m.r,m.g,m.b,T),r.push(m.metal,m.rough,m.service*S,m.siren),n.length/3-1}function a(m,p,_,y,v,b,M=1,T=1){let S=y[0]-p[0],E=y[1]-p[1],w=y[2]-p[2],A=v[0]-_[0],R=v[1]-_[1],P=v[2]-_[2],I=E*P-w*R,D=w*A-S*P,N=S*R-E*A,O=Math.hypot(I,D,N);if(O<1e-9)return;let F=I*b[0]+D*b[1]+N*b[2]<0,X=(F?-1:1)/O;I*=X,D*=X,N*=X;let B=(ce,W)=>typeof ce=="number"?ce:ce[W],V=o(m,...p,I,D,N,B(M,0),B(T,0));o(m,..._,I,D,N,B(M,1),B(T,1)),o(m,...y,I,D,N,B(M,2),B(T,2)),o(m,...v,I,D,N,B(M,3),B(T,3)),F?s.push(V,V+2,V+1,V,V+3,V+2):s.push(V,V+1,V+2,V,V+2,V+3)}function c(m,p,_,y=1,v=y,b=1,M=1){let T=n.length/3,S=null;p.forEach((E,w)=>{let A=_[w];if(o(m,...E,y,b),o(m,...A,v,M),!w)return;let R=p[w-1],P=_[w-1];if(S===null){let D=A[0]-R[0],N=A[1]-R[1],O=A[2]-R[2],F=P[0]-E[0],X=P[1]-E[1],B=P[2]-E[2],V=(N*B-O*X)*E[3]+(O*F-D*B)*E[4]+(D*X-N*F)*E[5];Math.abs(V)>1e-12&&(S=V<0)}let I=T+2*w;S?s.push(I-2,I+1,I,I-2,I-1,I+1):s.push(I-2,I,I+1,I-2,I+1,I-1)})}function l(m,p,_,y,v,b,M,T="",S=1){let E={r:[[_,y,b],[_,v,b],[_,v,M],[_,y,M],[1,0,0]],l:[[p,y,b],[p,y,M],[p,v,M],[p,v,b],[-1,0,0]],t:[[p,v,b],[p,v,M],[_,v,M],[_,v,b],[0,1,0]],b:[[p,y,b],[_,y,b],[_,y,M],[p,y,M],[0,-1,0]],f:[[p,y,M],[_,y,M],[_,v,M],[p,v,M],[0,0,1]],k:[[p,y,b],[p,v,b],[_,v,b],[_,y,b],[0,0,-1]]};for(let w in E)T.includes(w)||a(m,...E[w],S)}function h(m,p,_,y,v=8,b=!1){let M=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],T=Math.hypot(...M);M.forEach((I,D)=>{M[D]=I/T});let S=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],E=[M[1]*S[2]-M[2]*S[1],M[2]*S[0]-M[0]*S[2],M[0]*S[1]-M[1]*S[0]],w=1/Math.hypot(...E);E.forEach((I,D)=>{E[D]=I*w});let A=[M[1]*E[2]-M[2]*E[1],M[2]*E[0]-M[0]*E[2],M[0]*E[1]-M[1]*E[0]],R=[],P=[];for(let I=0;I<=v;I++){let D=Math.cos(I*2*Math.PI/v),N=Math.sin(I*2*Math.PI/v),O=[0,1,2].map(F=>D*E[F]+N*A[F]);R.push([p[0]+y*O[0],p[1]+y*O[1],p[2]+y*O[2],...O]),P.push([_[0]+y*O[0],_[1]+y*O[1],_[2]+y*O[2],...O])}if(c(m,R,P),b)for(let[I,D]of[[R,-1],[P,1]])for(let N=1;N<v-1;N+=2){let O=M.map(F=>F*D);a(m,I[0].slice(0,3),I[N].slice(0,3),I[N+1].slice(0,3),I[Math.min(N+2,v)].slice(0,3),O)}}function u(m,p,_,y){for(let v=1;v<m.length;v++){let b=m[v-1],M=m[v];if(!M.m)continue;let T=M.x-b.x,S=M.r-b.r,E=Math.hypot(T,S),w=[],A=[];for(let R=0;R<=y;R++){let P=Math.cos(R*2*Math.PI/y),I=Math.sin(R*2*Math.PI/y),D=[S/E,-T/E*I,-T/E*P];w.push([b.x,p+b.r*I,_+(b.z??0)+b.r*P,...D]),A.push([M.x,p+M.r*I,_+(M.z??0)+M.r*P,...D])}c(M.m,w,A,b.shade??1,M.shade??1,M.lit?.[0]??1,M.lit?.[1]??1)}}function d(m,p,_,{faces:y=[-1,1],scale:v=null}={}){for(let b of y){let[M,T]=_[0];for(let[S,E,w,A=1]of _.slice(1)){let R=S-M,P=E-T,I=Math.hypot(R,P),D=[],N=[];m.forEach((O,F)=>{let[X,B]=v?v(O,F):[1,1],V=O.x?O.nx:0,ce=O.x?O.ny:1/O.ny,W=[-O.nx*P/I,-O.ny*P/I,b*R/I];D.push([O.x+M*X*V,O.y+M*X*ce,p+b*T*B,...W]),N.push([O.x+S*X*V,O.y+S*X*ce,p+b*E*B,...W])}),w&&c(w,D,N,A),M=S,T=E}}}function f(m,p,_,y,v,b){let M=p.length,T=P=>{let I=p[(P+M)%M],D=p[(P+1)%M],N=Math.hypot(D[0]-I[0],D[1]-I[1]);return[(I[1]-D[1])/N,(D[0]-I[0])/N]},S=p.map(([P,I,D=0],N)=>{let O=T(!_&&!N?0:N-1),F=T(!_&&N===M-1?N-1:N),X=O[0]+F[0],B=O[1]+F[1],V=Math.hypot(X,B);X/=V,B/=V;let ce=v/2/Math.max(.34,X*F[0]+B*F[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([W,H])=>y(P+W*ce*X,I+W*ce*B,H*(b+D)))}),[E,w]=p[0],A=y(E,w,0),R=y(E,w,1).map((P,I)=>P-A[I]);for(let P=0;P<(_?M:M-1);P++){let I=S[P],D=S[(P+1)%M];for(let N=0;N<3;N++)a(m,I[N],D[N],D[N+1],I[N+1],R)}}function g(m,p,_,y,v,b){for(let{points:M,closed:T,crossings:S}of p){let E=[],w=M.length-(T?0:1);for(let A=0;A<w;A++){let[R,P]=M[A],[I,D]=M[(A+1)%M.length],N=.72*y/Math.hypot(I-R,D-P);E.push([R,P,0]);let O=0;for(let{at:F,over:X}of S){if(Math.floor(F)!==A)continue;let B=F-A,V=X?b:-b;for(let ce of[Math.max(B-N,O+.02),Math.min(B+N,.985)])ce<=O||(E.push([R+ce*(I-R),P+ce*(D-P),V]),O=ce)}}T||E.push([...M.at(-1),0]),f(m,E,T,_,y,v)}}function x(){let m=new $e,p=n.length/3,_=new Int8Array(4*p);for(let b=0;b<p;b++)for(let M=0;M<3;M++)_[4*b+M]=Math.round(127*e[3*b+M]);let y=new Uint16Array(4*p),v=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,v[b]=255*Math.min(1,r[b])+.5;return m.setIndex(s),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new rt(_,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new rt(y,4,!0)),m.setAttribute("finish",new rt(v,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:u,sweep:d,strap:f,weave:g,finish:x}}function Q1(n){let e=new ft;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new De},bounce:{value:new De}},i=A5(t),r=(U,K,q,Q=0,Y=0)=>{let{r:re,g:ne,b:oe}=new De(U);return{r:re,g:ne,b:oe,metal:K,rough:q,service:Q/8,siren:Y}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),h=r(14721098,.94,.28),u=r(9328176,.85,.4),d=r(16754243,.2,.4,.5),f=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),x=r(2821385,.2,.3,0,1),m=(U,K=16752955)=>r(K,.1,.5,U),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=wp(p,14,12,2),v=wp({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=U=>{let K=1;for(;K<v.length-1&&v[K].x<U;)K++;let q=v[K-1],Q=v[K];return q.y+(Q.y-q.y)*(U-q.x)/(Q.x-q.x)+.22},M={rise:.66,run:.92,width:Math.hypot(.66,.92)};function T(U,K,q){let Q=K/M.width,Y=-q*M.run/M.width;return[U.x+(M.rise*Q+Y)*U.nx,U.y+(M.rise*Q+Y)*U.ny,-7.42+M.run*Q+q*M.rise/M.width]}let S=Vu(),E=Vu(),w=Vu(),A=Vu();function R(){let U=r(16754243,.2,.4,.3);E.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,u],[.008,.084,U],[-.006,.1,h],[-.004,.15,a],[.012,.18,u],[0,.2,h],[0,.225,h],[.02,.245,u],[.02,.28,s],[.075,.28,s],[.088,.292,h],[.104,.292,h],[.115,.28,u],[.62,.28,a]]);let K=_.filter(Y=>Y.y>3.6);for(let[Y,re,ne,oe,ue]of[[0,.05,u,0,.035],[.05,.085,h,.035,.035],[.085,.12,u,.035,0],[.12,.2,s,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,u,.04,0]]){let xe=(L,C)=>K.map(G=>{let J=(ue-oe)/(re-Y),le=M.rise/M.width,Z=M.run/M.width,fe=1/Math.hypot(1,J),he=-J*fe;return[...T(G,L,C),G.nx*(he*le-fe*Z),G.ny*(he*le-fe*Z),he*Z+fe*le]});E.strip(ne,xe(Y,oe),xe(re,ue))}let q=[],Q=[];for(let Y of K){let[re,ne]=T(Y,M.width,0);q.push([re,ne,-6.47,0,0,-1]),Q.push([re,Math.min(ne,re<5.85?b(re):5.2),-6.47,0,0,-1])}E.strip(s,q,Q);for(let Y of[4.35,5.5]){let re=K.findIndex(ue=>ue.x>Y),ne=K[re],oe=(ue,xe,L)=>T({x:ne.x+ue*ne.ny,y:ne.y-ue*ne.nx,nx:ne.nx,ny:ne.ny},xe,L);E.strap(u,[[-.27,.566],[.27,.566]],!1,oe,.15,.03),E.strap(f,[[-.21,.566],[.21,.566]],!1,oe,.045,.042)}}function P(){let{half:Q,spring:Y,radius:re,turn:ne,apex:oe}=p,ue=Q-re+re*Math.cos(ne),xe=Y+re*Math.sin(ne),L=-(ue*ue+(oe-xe)**2)/(2*((oe-xe)*Math.sin(ne)-ue*Math.cos(ne))),C=ue-L*Math.cos(ne),G=xe-L*Math.sin(ne),J=(se,ee,de)=>{let ve=(Math.abs(se)-C)/L,Ce=Math.sqrt(1-ve*ve);return T({x:se,y:G+L*Ce,nx:Math.sign(se)*ve,ny:Ce},ee+.566,de)},le=[0,-.81,.58],Z=se=>Math.abs(se)<2.94?.5:.5*(3.48-Math.abs(se))/(3.48-2.94),fe=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let se=1;se<fe.length;se++){let ee=fe[se-1],de=fe[se];S.face(l,J(ee,-Z(ee),.012),J(de,-Z(de),.012),J(de,Z(de),.012),J(ee,Z(ee),.012),le)}let he=(se,ee,de)=>J(se,ee,de+.012),ae=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];S.strap(h,ae,!0,he,.05,.062),S.strap(u,ae.map(([se,ee])=>[se*.985,ee*.885]),!0,he,.016,.022),S.weave(h,Jc(j1(7,.84,1.12)),(se,ee,de)=>he(se,1.05*ee,de),.042,.036,.016);for(let se of[-1,1])S.strap(u,[[se*2.955,-.445],[se*2.955,.445]],!1,he,.03,.058);for(let se=-3;se<=3;se++){let ee=Oi(8,se?.062:.078,se*.84,0,Math.PI/8);S.strap(se?u:h,ee,!0,he,.022,.03),S.face(se?d:g,...[1,3,5,7].map(de=>he(...ee[de],.012)),le)}for(let se of[-1,1])S.strap(h,Oi(4,.1,se*3.16,0),!0,he,.024,.03)}function I(){S.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),S.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),S.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let U=-6;U<=6;U++){let K=U*1.18;S.box(o,K-.55,K+.55,.055,.235,-7.57,-7.525,"kb"),S.box(u,K-.16,K+.16,.1,.18,-7.525,-7.5,"k"),S.box(f,K-.132,K+.132,.122,.158,-7.5,-7.485,"k")}for(let[U,K,q,Q]of[[.99,.038,h,20],[.923,.016,u,8],[.48,.017,c,8]])S.rod(q,[-7.78,U,-7.35],[7.78,U,-7.35],K,Q);for(let U=-5;U<=5;U++){let K=U*1.516;S.rod(o,[K,0,-7.35],[K,.982,-7.35],.032,8);for(let[q,Q,Y,re]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,u]])S.rod(re,[K,q,-7.35],[K,q+Q,-7.35],Y,10,q<.87);S.rod(u,[K-.058,.99,-7.35],[K+.058,.99,-7.35],.048,14);for(let q of[-1,1])S.rod(h,[K+q*.046,.99,-7.35],[K+q*.067,.99,-7.35],.052,16,!0)}}function D(U,K,q){let Q=({y:Y,x:re})=>{let ne=Math.exp(-(((Y-4.3)/1.25)**2)),oe=Math.max(0,1-Y/.9);return[.86+.75*ne*(re>4?1:0)+.1*oe,1+.28*oe*oe-.2*Math.max(0,1-re/7)]};if(U.sweep(v,K,[[.055,0],[.055,.042,s,.5],[.012,.056,u],[0,.07,h],[0,.088,h],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,u],[.36,.268,o],[.372,.25,s,.5],[.392,.25,h],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:Q}),U.box(u,7.735,7.8,.92,2.2,K-.058,K+.058,"r"),U.box(f,7.726,7.74,1,2.12,K-.017,K+.017,"r"),U.box(c,7.7,8.05,0,.13,K-.4,K+.4,"br"),U.box(h,7.712,8.05,.13,.152,K-.385,K+.385,"br"),!!q)for(let Y=1;Y<v.length;Y++){let re=v[Y-1],ne=v[Y],oe=Math.hypot(ne.x-re.x,ne.y-re.y),ue=Math.max(1,Math.round(oe/.42));for(let xe=0;xe<ue;xe++){let L=(xe+.16)/ue,C=(xe+.84)/ue;if(re.y+(ne.y-re.y)*L<.3)continue;let[G,J]=Q(re),[le,Z]=Q(ne);for(let fe of[-1,1]){let he=(se,ee)=>{let de=G+(le-G)*se,ve=J+(Z-J)*se,Ce=re.nx+(ne.nx-re.nx)*se,Ae=re.ny+(ne.ny-re.ny)*se;return[re.x+(ne.x-re.x)*se+ee*de*Ce,re.y+(ne.y-re.y)*se+ee*de*Ae,K+fe*(.268*ve+.006)]},ae=.1/oe;U.face(x,he(L,.17),he(C,.17),he(C+ae,.235),he(L+ae,.235),[0,0,fe])}}}}let N=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function O(U,K,q,Q){let Y=(q-K)/Q,re=.28,ne=.27,oe=m(2.6,3021586);for(let ue=0;ue<3;ue++){let xe=7.98-ue*ne,L=xe-ne,C=3.2+ue*re,G=C+re,J=Z=>xe-ne*(1-Math.sqrt(Math.max(0,1-Z*Z))),le=ue%2?Q+1:Q;for(let Z=0;Z<le;Z++){let fe=K+(Z-ue%2/2)*Y;for(let he of[0,1]){let ae=se=>Math.min(q,Math.max(K,fe+(he?1-se:se)*Y));if(!(Math.abs(ae(0)-ae(.5))<1e-6)){for(let se=1;se<N.length;se++){let[ee,de]=N[se-1],[ve,Ce]=N[se],Ae=C+de*re*.93,ke=C+Ce*re*.93;U.face(oe,[L,Ae,ae(ee)],[L,ke,ae(ve)],[J(Ce),ke,ae(.5)],[J(de),Ae,ae(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Ce)**2,(1-de)**2]),U.face(o,[L,Ae,ae(ee)],[L,ke,ae(ve)],[L,G,ae(ve)],[L,G,ae(ee)],[-1,0,0],[.7,.7,1,1]);let ie=we=>we-.055*(1-we);ee&&U.face(u,[L-.004,Ae,ae(ee)],[L-.004,ke,ae(ve)],[L-.004,ke+.016,ae(ie(ve))],[L-.004,Ae+.008,ae(ie(ee))],[-1,0,0])}U.face(oe,[L,C,ae(0)],[xe,C,ae(.5)],[xe,C,ae(0)],[xe,C,ae(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!he&&ae(0)>K&&U.box(h,L-.012,L+.016,C-.02,C+.03,ae(0)-.012,ae(0)+.012,"r")}}}}}function F(U,K,q,Q,Y){O(U,K,q,Q),U.box(o,7.1,8.42,4.04,4.16,K,q,"r"),U.box(h,7.088,7.1,4.16-.034,4.16-.012,K,q,"r"),U.box(u,7.088,7.1,4.052,4.064,K,q,"r");let ne=Math.max(2,Math.round((q-K)/.82));for(let C=0;C<=ne;C++){let G=K+.05+(q-K-.1)*C/ne;U.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),U.box(u,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),C&&C%2&&U.box(f,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[C,G,J]of[[.92,.024,h],[.62,.011,u],[.32,.011,u]])U.rod(J,[7.16,4.16+C,K+.03],[7.16,4.16+C,q-.03],G,6);U.face(a,[8.34,4.16,K],[8.34,4.16,q],[8.34,6.4,q],[8.34,6.4,K],[-1,0,0]);let oe=Math.max(2,Math.round((q-K)/.8));for(let C=1;C<oe;C++){let G=K+(q-K)*C/oe;Math.abs(G-Y)>.55&&U.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let ue=Mp(.36,1.72),xe=m(1),L=C=>.06+.78*(C/1.72)**2;for(let C of[-1,1])for(let G=1;G<ue.length;G++){let J=ue[G-1],le=ue[G],Z=(fe,he,ae)=>[he,4.16+fe.y+ae*(fe.x?fe.ny:1),Y+C*(fe.x+(fe.x?ae*fe.nx:0))];for(let[fe,he]of G===ue.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ae={...J,y:le.y+(J.y-le.y)*he},se={...le,y:le.y+(J.y-le.y)*fe};U.face(xe,Z(ae,8.33,0),Z(se,8.33,0),[8.33,4.16+se.y,Y],[8.33,4.16+ae.y,Y],[-1,0,0],.5,[L(ae.y),L(se.y),L(se.y)*1.25,L(ae.y)*1.25])}U.face(u,Z(J,8.3,0),Z(le,8.3,0),Z(le,8.3,.06),Z(J,8.3,.06),[-1,0,0])}for(let C of[Y-.18,Y,Y+.18])U.box(a,8.29,8.33,4.16,4.16+1.66,C-.01,C+.01,"rb");U.box(a,8.29,8.33,4.16+.82,4.16+.85,Y-.36,Y+.36,"r"),U.face(s,[5.95,5.36,K],[5.95,5.36,q],[8.42,6.34,q],[8.42,6.34,K],[0,-1,0],.35)}function X(){E.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),E.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),E.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),E.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),w.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),w.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),w.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let q of[1.46,1.98])w.box(a,7.95,8.42,0,6.4,q-.012,q+.012,"rtb");let U=[],K=[];for(let q of _){let[Q,Y]=T(q,M.width,0);U.push([Q,Y,-6.52,0,0,1]),K.push([Q+(8.42-Q)*q.nx,Y+(6.42-Y)*q.ny,-6.52,0,0,1])}E.strip(s,U.slice(0,26),K.slice(0,26),.5)}function B(U,K,q,Q,Y){for(let[oe,ue]of Q)for(let xe=0;xe<Y;xe++){let L=K+(q-K)*xe/Y,C=K+(q-K)*(xe+1)/Y,G=(Z,fe,he=0)=>[Z,b(Z)+he,fe],J=(Z,fe)=>[G(oe+Z,L+Z,fe),G(ue-Z,L+Z,fe),G(ue-Z,C-Z,fe),G(oe+Z,C-Z,fe)],le=[[J(0,0),J(.1,0),o,1],[J(.1,0),J(.114,.004),h,.8],[J(.114,.004),J(.15,.06),a,.8],[J(.15,.06),J(.24,.06),o,.7],[J(.24,.06),J(.27,.11),a,.5]];for(let[Z,fe,he,ae]of le)for(let se=0;se<4;se++)U.face(he,Z[se],Z[(se+1)%4],fe[(se+1)%4],fe[se],[0,-1,0],ae);U.face(a,...J(.27,.11),[0,-1,0],.8)}let re=b(5.85);U.box(o,5.74,5.98,re-.2,re+.12,K,q,"tfk"),U.box(h,5.728,5.74,re-.17,re-.15,K,q,"rfk"),U.box(u,5.76,5.96,re-.214,re-.2,K,q,"tfk");let ne=Math.round((q-K)/.95);for(let oe=0;oe<ne;oe++){let ue=K+(q-K)*(oe+.5)/ne;U.box(f,5.835,5.885,re-.222,re-.213,ue-.11,ue+.11,"t")}}function V(U,K,q,Q,Y,re,ne=a){let oe=new _t([[q,0],[Q,0],[Q,Y],[q,Y]].map(C=>new Me(...C)));for(let C of re)oe.holes.push(new zn(C.map(G=>new Me(...G))));let ue=new Dr(oe),xe=ue.attributes.position,L=ue.index;for(let C=0;C<L.count;C+=3){let[G,J,le]=[0,1,2].map(Z=>{let fe=L.getX(C+Z);return[K,xe.getY(fe),xe.getX(fe)]});U.face(ne,G,J,le,le,[-1,0,0])}ue.dispose()}function ce(U,K,q,Q,Y=.12){let re=Mp(q,Q-Y),ne=re.map(C=>[K+C.x,Y+C.y]).concat(re.slice(1).reverse().map(C=>[K-C.x,Y+C.y]));for(let C of[-1,1])for(let G=1;G<re.length;G++){let J=re[G-1],le=re[G],Z=(fe,he,ae=0)=>[he,Y+fe.y+ae*(fe.x?fe.ny:1),K+C*(fe.x+(fe.x?ae*fe.nx:0))];U.face(o,Z(J,7.98),Z(le,7.98),Z(le,8.32),Z(J,8.32),[-1,-W(J),-C*W(J)],[1,1,.4,.4]),U.face(h,Z(J,7.972),Z(le,7.972),Z(le,7.972,.022),Z(J,7.972,.022),[-1,0,0]),U.face(u,Z(J,7.975,.05),Z(le,7.975,.05),Z(le,7.975,.062),Z(J,7.975,.062),[-1,0,0])}let oe=[0,.12,.3,.6,1.05,1.7,Q-Y],ue=m(4.6,2758411),xe=C=>1.5*Math.exp(-2.1*C);for(let C=1;C<oe.length;C++)for(let G of[-1,1]){let J=oe[C-1],le=oe[C];U.face(ue,[8.32,Y+J,K],[8.32,Y+J,K+G*q],[8.32,Y+le,K+G*q],[8.32,Y+le,K],[-1,0,0],[.7,.3,.3,.7],[xe(J),.35*xe(J),.35*xe(le),xe(le)])}U.box(h,8.306,8.32,Y+.3,1.84,K-.008,K+.008,"r");let L=(C,G,J)=>[8.318-J,2.02+G,K+C];U.strap(h,Oi(8,.13,0,0,Math.PI/8),!0,L,.018,.02);for(let C of[0,Math.PI/4])U.strap(u,Oi(4,.118,0,0,C),!0,L,.014,.014+.004*C);return U.box(u,7.965,8.3,Y,Y+.045,K-q,K+q,"rb"),U.box(f,7.95,7.972,Y+.155,Y+.195,K-q*.74,K+q*.74,"r"),U.box(a,7.955,8.02,Y+.045,Y+.14,K-q,K+q,"rb"),ne}let W=U=>U.ny>.02?U.ny:.02;function H(){let Q=Array.from({length:48},(L,C)=>{let G=C*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});V(E,7.98,-7.44,-3.98,3.2,[Q]),E.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let L=0;L<16;L++){let C=(L+.5)*Math.PI/8,G=1.52+1.515*Math.sin(C),J=-5.73+1.515*Math.cos(C);G<.03||E.rod(h,[7.862,G,J],[7.846,G,J],.021,6,!0)}let Y=12,re=7,ne=4,oe=m(1.1,8014370);for(let L=0;L<Y;L++){let C=(Z,fe)=>{let he=(L+Z*1.02)*2*Math.PI/Y+.95*fe,ae=1.41-.27*fe**.8-.075*Z;return[7.95+1.15*fe,1.52+ae*Math.sin(he),-5.73+ae*Math.cos(he),he]},G=(Z,fe)=>{let he=C(Z,fe),ae=C(Z+.02,fe),se=C(Z,fe+.02),ee=[ae[0]-he[0],ae[1]-he[1],ae[2]-he[2]],de=[se[0]-he[0],se[1]-he[1],se[2]-he[2]],ve=[ee[1]*de[2]-ee[2]*de[1],ee[2]*de[0]-ee[0]*de[2],ee[0]*de[1]-ee[1]*de[0]],Ae=(ve[1]*Math.sin(he[3])+ve[2]*Math.cos(he[3])>0?-1:1)/Math.hypot(...ve);return[he[0],he[1],he[2],ve[0]*Ae,ve[1]*Ae,ve[2]*Ae]};for(let Z=0;Z<ne;Z++){let fe=Z/ne,he=(Z+1)/ne,ae=[],se=[];for(let ee=0;ee<=re;ee++)ae.push(G(fe,ee/re)),se.push(G(he,ee/re));E.strip(Z===ne-1?h:u,ae,se,.45+.5*fe,.45+.5*he)}let J=[],le=[];for(let Z=0;Z<=re;Z++){let fe=Z/re,he=C(1,fe),ae=he[3],se=[0,Math.cos(ae),-Math.sin(ae)];J.push([he[0],he[1],he[2],...se]);let ee=1.41-.27*fe**.8+.004;le.push([he[0],1.52+ee*Math.sin(ae),-5.73+ee*Math.cos(ae),...se])}E.strip(oe,J,le,.9)}let ue=L=>-.82*lt.smoothstep(L,8.6,14.6),xe=[{x:9.1,r:1.14,z:ue(9.1)}];for(let L=0;L<7;L++){let C=9.28+L*.86,G=.92**L,J=.8**L,le=(Z,fe,he,ae=1)=>xe.push({x:C+Z,r:fe,m:he,z:ue(C+Z),shade:ae});le(0,1.15,a,.5*G),le(.02,1.04,u,G),le(.03,1.02,h,G),le(.16,1.02,u,.7*G),le(.18,1.06,s,.4),le(.185,1.1,m(3.2*J),1),le(.2,1.15,s,.5),xe.push({x:C+.56,r:1.15,m:m(4.4*J,3350543),z:ue(C+.56),shade:.4*G,lit:[1,.1]})}xe.push({x:15.3,r:1.1,m:s,z:ue(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ue(15.3),shade:.5},{x:15.3,r:.57,m:d,z:ue(15.3)},{x:15.3,r:.01,m:s,z:ue(15.3),shade:.5}),E.turned(xe,1.52,-5.73,40);for(let L=0;L<8;L++){let C=9+L*.78,G=C+.78,J=-5.73+ue(C),le=-5.73+ue(G),Z=.78;E.face(a,[C,Z,J-.86],[G,Z,le-.86],[G,Z,le+.86],[C,Z,J+.86],[0,1,0],.9-.08*L);for(let fe of[-1,1])E.face(m(1.5*.82**L),[C,Z+.004,J+fe*.62],[G,Z+.004,le+fe*.62],[G,Z+.004,le+fe*.65],[C,Z+.004,J+fe*.65],[0,1,0])}E.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function te(){let U=[-2.96,.96].map(K=>ce(w,K,.33,2.72));V(w,7.98,-3.46,1.46,3.2,U);for(let K of[-3.42,-2.5,.5,1.42])w.box(o,7.94,7.98,0,3.2,K-.03,K+.03,"rb")}function $(){w.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),w.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),w.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),w.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([q,Q,Y])=>{w.rod(Y,[8.2,.3,q],[8.2,3.2,q],Q,10);for(let re of[.5,1.5,2.5])w.rod(h,[8.2,re,q],[8.2,re+.035,q],Q+.014,10,!0)});for(let q=0;q<13;q++){let Q=.62+q*.17;w.face(a,[8.1,Q,2.72],[8.1,Q,3.2],[8.3,Q+.13,3.2],[8.3,Q+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let q of[2.7,3.22])w.box(c,8.06,8.32,.5,2.86,q-.02,q+.02,"rb");w.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),w.box(f,7.905,7.916,.13,.17,2.58,3.06,"r")}function j(){w.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),w.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let U=[];for(let oe=0;oe<=10;oe++){let ue=Math.PI/2*(1-oe/10);U.push({x:3.94+.584*Math.cos(ue),y:4.94+.584*Math.sin(ue),nx:Math.cos(ue),ny:Math.sin(ue)})}for(let oe=1;oe<=U.length-1;oe++){let ue=U[oe-1],xe=U[oe];for(let L of[-1,1])w.face(a,[ue.x,ue.y,4+L*.165],[xe.x,xe.y,4+L*.165],[4.6,5.6,4+L*.165],[4.6,5.6,4+L*.165],[0,0,L])}let K=[{x:0,y:5.524,nx:0,ny:1},...U,{x:4.524,y:0,nx:1,ny:0}];w.sweep(K,4,[[.03,0],[.03,.05,s],[.01,.066,u],[.01,.08,d],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,s],[.09,.23,s],[.1,.246,u],[.27,.246,o],[.29,.22,h],[.3,.16,s]]);let q=3.72,Q=Mp(1.02,4.25),Y=6.42;w.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let oe of[-1,1])for(let ue=1;ue<Q.length;ue++){let xe=Q[ue-1],L=Q[ue],C=(G,J,le)=>[Y+oe*(G.x+(G.x?J*G.nx:0)),.16+G.y+J*(G.x?G.ny:1),le];w.face(a,C(xe,0,3.83),C(L,0,3.83),C(L,.09,q),C(xe,.09,q),[0,0,-1],[.5,.5,1,1]),w.face(h,C(xe,.09,q),C(L,.09,q),C(L,.112,q),C(xe,.112,q),[0,0,-1]),w.face(o,C(xe,.112,q),C(L,.112,q),C(L,.22,q+.03),C(xe,.22,q+.03),[0,0,-1]),w.face(a,C(xe,0,3.832),C(L,0,3.832),[Y,.16+L.y,3.832],[Y,.16+xe.y,3.832],[0,0,-1],[.5,.5,1,1])}let re=(oe,ue,xe)=>[Y+oe,2.55+ue,3.83-xe],ne=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];w.strap(h,ne,!0,re,.02,.02),w.strap(u,ne.map(([oe,ue])=>[oe*.9,ue*.96]),!0,re,.012,.012),w.weave(h,Jc(Kc([{points:Oi(8,.5),reach:3}],1.12)),re,.03,.026,.01),w.strap(u,Oi(8,.56),!0,re,.02,.02),w.box(u,Y-.045,Y+.045,.95,1.85,3.8,3.832,"f"),w.box(f,Y-.014,Y+.014,1.02,1.78,3.788,3.8,"f"),w.box(o,4.85,8,0,.16,3.66,3.835,"fb"),w.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let oe=0;oe<=4;oe++){let ue=oe*.87-.305,xe=oe*.87+.305;w.box(s,Math.max(0,ue-.05),xe+.05,5.93,6.05,3.78,3.835,"f"),w.box(oe?g:f,Math.max(0,ue),xe,5.974,6.008,3.765,3.78,"f")}}function ge(){let Y=[0,-1,0],re=(Z,fe,he)=>[Z,6.24-he,-1+fe],ne=(Z,fe)=>[Z*Math.cos(fe*2*Math.PI/64),Z*Math.sin(fe*2*Math.PI/64)],oe=new _t([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(Z=>new Me(...Z)));oe.holes.push(new zn(Array.from({length:64},(Z,fe)=>new Me(...ne(2.24,fe)))));let ue=new Dr(oe),xe=ue.attributes.position;for(let Z=0;Z<ue.index.count;Z+=3){let[fe,he,ae]=[0,1,2].map(se=>{let ee=ue.index.getX(Z+se);return[xe.getX(ee),6.05,-1+xe.getY(ee)]});A.face(a,fe,he,ae,ae,Y)}ue.dispose();let L=Z=>{for(let fe=1;fe<Z.length;fe++){let[he,ae]=Z[fe-1],[se,ee,de,ve]=Z[fe],Ce=se-he,Ae=ee-ae,ke=Math.hypot(Ce,Ae),ie=[],we=[];for(let Ie=0;Ie<=64;Ie++){let[Be,Te]=ne(1,Ie),Se=[Be*Ae/-ke,Ce/ke,Te*Ae/-ke];ie.push([he*Be,ae,-1+he*Te,...Se]),we.push([se*Be,ee,-1+se*Te,...Se])}A.strip(de,ie,we,ve??1)}};L([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,s,.5],[2.17,6.03,d],[2.15,6,h],[2.12,6,h],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let C=Oi(16,2.09/Math.cos(Math.PI/16));A.weave(h,Jc(Kc([{points:C,reach:5}],1.1)),re,.062,.06,.024);let G=Oi(16,1,0,0,Math.PI/16);A.weave(u,Jc(Kc([{points:G,reach:4}],1)),re,.036,.04,.014);let J=m(1.6,5911826);for(let Z=0;Z<16;Z++){let fe=Z*Math.PI/8,he=1.8*Math.cos(fe),ae=1.8*Math.sin(fe),se=Oi(8,.074,he,ae,fe);A.strap(u,se,!0,re,.02,.034),A.face(J,...[1,3,5,7].map(ee=>re(...se[ee],.012)),Y)}L([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,u],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let le=[];for(let Z of[.24,.13,.001])le.push(Array.from({length:25},(fe,he)=>{let ae=he*Math.PI/12;return[Z*Math.cos(ae),6.24-.18+.05*(Z/.24)**2,-1+Z*Math.sin(ae),0,-1,0]}));A.strip(m(3),le[0],le[1],1,1,.2,.6),A.strip(m(3),le[1],le[2],1,1,.6,1)}R(),P(),I(),D(E,-3.72,!0),H(),F(E,-7.3,-3.99,10,-5.45),B(E,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(w,1.72,!1),te(),F(w,-3.45,1.45,15,-1),B(w,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),F(w,1.99,3.7,5,2.86),B(w,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),$(),j(),ge(),X();for(let[U,K,q]of[["window",S],["bow",E,!0],["stern",w,!0],["rosette",A]]){let Q=K.finish();for(let Y of q?[1,-1]:[1]){let re=new Ve(Q,i);re.name="Gallery \u2022 "+U,re.scale.x=Y,re.receiveShadow=!0,e.add(re)}}n.add(e);let Ee=new De(.05,.1,.24),ye=new De(.2,.25,.42),Re=new De(1.15,.62,.26),Fe=new De(.34,.17,.06);return e.update=(U,{dawn:K,alert:q,homing:Q=0})=>{let Y=Math.max(0,2*K-1);t.service.value=1-.86*q-.15*Y,t.siren.value=q,t.homing.value=Q,t.daylight.value=.3+.8*Y,K<.5?t.skylight.value.lerpColors(Ee,ye,2*K):t.skylight.value.lerpColors(ye,Re,Y),t.bounce.value.copy(Fe).multiplyScalar(Y)},e.update(0,{dawn:.5,alert:0}),e}var et=Math.PI,qt=k,{lerp:Ke,clamp:oi,smoothstep:gn}=lt,Xu=40,Ep=null;function R5(){if(Ep)return Ep;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=new Float32Array(18);for(let c=0;c<n;c++){let l=58*r(),h=c*2*et/n,u=-1;for(let d=0;d<n;d++){let f=81,g=81,x=d*e/n,m=c*e/n,p=Math.floor(x);if(p!==u){u=p;for(let b=0;b<9;b++){let M=p+b%3-1,T=Math.floor(m)+Math.floor(b/3)-1,S=2*((M+e)%e+e*((T+e)%e));o[2*b]=M+s[S],o[2*b+1]=T+s[S+1]}}for(let b=0;b<18;b+=2){let M=x-o[b],T=m-o[b+1],S=M*M+T*T;S<f?(g=f,f=S):S<g&&(g=S)}let _=d*2*et/n,y=.5+.5*Math.sin(_+1.7*Math.sin(h))*Math.cos(2*h+Math.sin(3*_)),v=2*(c*n+d);t[v]=255-l-26*r(),t[v+1]=255-255*Math.max(0,1-(Math.sqrt(g)-Math.sqrt(f))*15)*(.12+.88*y*y)}}let a=new Wt(t,n,n,us);return a.wrapS=a.wrapT=jt,a.generateMipmaps=!0,a.minFilter=At,a.magFilter=St,a.anisotropy=4,a.needsUpdate=!0,Ep=a,a}function Qc(n){let e=Array.from({length:Xu},()=>new Ze),t=Array.from({length:Xu},()=>new Ze),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,h=0]],u)=>{let{r:d,g:f,b:g}=new De(s);e[u].set(d,f,g,h),t[u].set(o,a,c,l),i[r]=u}),{slot:i,paint:e,trait:t}}var C5=ot.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if 0").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),ig=`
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
`,rg=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function I5(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${ig}
    uniform vec4 paint[${Xu}], trait[${Xu}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",rg).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${C5}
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
  `)}function el(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new Ut(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||R5(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),I5(o)},s}function sg(n,e){let t=new cs({depthPacking:na});return t.defines={TURNS:e},t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      ${ig}`).replace("#include <begin_vertex>",rg)},t}var P5=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([h,u])=>new qt(...t(h,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([h,u])=>3*h+u))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let u of[0,c])r([u,s],[u+o,s],[u+a,s],[u+o+a,s]);let l=(s+1)%3,h=(s+2)%3;for(let u of[0,o,a,o+a])r([u,l],[u,h],[u+c,l],[u+c,h])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),Ye=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function Gr(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=oi((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function tl(n){let e=[],t={frame:new Oe,bake:null,axle:0},i=new qt,r=new qt;function s(_,y,{at:v=null,spin:b=null,matrix:M=null,shade:T=1,lamp:S=1,fine:E=0}={}){let w=n.slot[_];if(w===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let A=new Oe;if(b&&A.makeRotationFromEuler(new sn(...b)),M&&A.multiply(M),v&&A.setPosition(...v),A.premultiply(t.frame),y.applyMatrix4(A),A.determinant()<0){let{array:D}=y.index;for(let N=0;N<D.length;N+=3)[D[N],D[N+1]]=[D[N+1],D[N]]}let{position:R,normal:P}=y.attributes,I=new Uint8Array(R.count*4);for(let D=0;D<R.count;D++){let N=typeof T=="number"?T:T[D],O=typeof S=="number"?S:S[D];if(t.bake){let[F,X]=t.bake(i.fromBufferAttribute(R,D),r.fromBufferAttribute(P,D));N*=F,O*=X}I.set([w,255*oi(N,0,1),255*oi(O,0,1),E||t.axle],4*D)}y.setAttribute("tone",new rt(I,4,!0));for(let D of Object.keys(y.attributes))["position","normal","uv","tone"].includes(D)||y.deleteAttribute(D);e.push(y)}function o(_,y,v,b){let M=new $e;return M.setAttribute("position",new Pe(_,3)),M.setAttribute("normal",new Pe(y,3)),M.setAttribute("uv",new Pe(v,2)),M.setIndex(b),M}function a(_,y,v,b,M,T,S,E=.006,w){if(E<.004){let N=new dt(M,T,S),{uv:O,normal:F}=N.attributes;for(let X=0;X<O.count;X++)O.setXY(X,O.getX(X)*(F.getX(X)?S:M)+y,O.getY(X)*(F.getY(X)?S:T)+v+b);s(_,N,{at:[y,v,b],...w});return}let A=[M/2,T/2,S/2],R=Math.min(E,M*.45,T*.45,S*.45),P=[],I=[],D=[];for(let N=0;N<8;N++)for(let O=0;O<3;O++){let F=A.map((X,B)=>(N>>B&1?1:-1)*(B===O?X:X-R));P.push(...F),I.push(...[0,1,2].map(X=>X===O?Math.sign(F[X]):0)),D.push(...O===0?[F[2]+b,F[1]+v]:O===1?[F[0]+y,F[2]+b]:[F[0]+y,F[1]+v])}s(_,o(P,I,D,[...P5]),{at:[y,v,b],...w})}function c(_,y,v,{at:b=[0,0,0],axis:M=null,arc:T=2*et,...S}={}){let E=[],w=[],A=[],R=[],P=y.slice(1).map(([N,O],F)=>{let X=N-y[F][0],B=O-y[F][1],V=Math.hypot(X,B)||1;return[B/V,-X/V]}),I=0;P.forEach((N,O)=>{let F=[y[O],y[O+1]],X=[P[O-1],P[O+1]].map(ce=>{if(!ce||ce[0]*N[0]+ce[1]*N[1]<.74)return N;let W=Math.hypot(ce[0]+N[0],ce[1]+N[1]);return[(ce[0]+N[0])/W,(ce[1]+N[1])/W]}),B=E.length/3,V=Math.hypot(F[1][0]-F[0][0],F[1][1]-F[0][1]);for(let ce=0;ce<2;ce++)for(let W=0;W<=v;W++){let H=T*W/v,te=Math.sin(H),$=Math.cos(H);if(E.push(F[ce][0]*te,F[ce][1],F[ce][0]*$),w.push(X[ce][0]*te,X[ce][1],X[ce][0]*$),A.push(H*Math.max(F[0][0],F[1][0]),I+ce*V),W&&ce){let j=B+v+1+W,ge=B+W;F[0][0]&&R.push(ge-1,ge,j),F[1][0]&&R.push(ge-1,j,j-1)}}I+=V});let D=new Oe;M&&D.makeRotationFromQuaternion(new Ct().setFromUnitVectors(new qt(0,1,0),new qt(...M).normalize())),s(_,o(E,w,A,R),{matrix:D,at:b,...S})}function l(_,y,v,b,{sides:M=v<.03?8:v<.08?12:20,top:T=v,edge:S=Math.min(.006,b*.3,v*.3),axis:E,...w}={}){let A=b/2;c(_,v<.03?[[0,-A],[v,-A],[T,A],[0,A]]:[[0,-A],[v,-A],[T,A-S],[T-S,A],[0,A]],M,{at:y,axis:E,...w})}function h(_,y,v,b,M=[0,1,0],T){c(_,[[v,0],[v*.84,b],[0,b]],6,{at:y,axis:M,...T})}function u(_,y,v,b,M=b<.02?6:b<.05?8:14,T){let S=new qt(...y),E=new qt(...v).sub(S),w=E.length();c(_,[[b,0],[b,w]],M,{at:y,axis:E.toArray(),...T})}function d(_,y,v,{steps:b=6*y.length,sides:M=v<.02?6:8,swell:T=null,closed:S=!1,...E}={}){let w=new ri(y.map(O=>new qt(...O)),S,"centripetal"),A=w.computeFrenetFrames(b,S),R=w.getLength(),P=[],I=[],D=[],N=[];for(let O=0;O<=b;O++){let F=w.getPointAt(O/b),X=v*(T?T(O/b,O):1);for(let B=0;B<=M;B++){let V=2*et*B/M,ce=A.normals[O].clone().multiplyScalar(Math.cos(V)).addScaledVector(A.binormals[O],Math.sin(V));if(P.push(...F.clone().addScaledVector(ce,X).toArray()),I.push(...ce.toArray()),D.push(R*O/b,V*v),O&&B){let W=O*(M+1)+B,H=W-M-1;N.push(H-1,H,W-1,H,W,W-1)}}}s(_,o(P,I,D,N),E)}function f(_,y,v,b,{plane:M="xy",at:T=[0,0,0],...S}={}){let E=new Rn(new _t(y.map(([A,R])=>new Me(A,R))),{depth:v-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});E.translate(0,0,b-v/2);let w=new Oe;M==="zy"&&w.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),M==="xz"&&w.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(_,E,{matrix:w,at:T,...S})}function g(_,y,v,b,{flip:M=!1,lift:T=0,normal:S=null,shade:E=1,uv:w=null,...A}={}){typeof v=="number"&&(v=Ye(0,1,v)),typeof b=="number"&&(b=Ye(0,1,b));let R=[],P=[],I=[],D=[],N=[],O=1e-4,F=new qt,X=new qt,B=new qt,V=v.length,ce=v[0],W=v[V-1],H=b[0],te=b[b.length-1];b.forEach(($,j)=>v.forEach((ge,Ee)=>{let ye=y(ge,$);if(S)B.set(...S(ge,$));else{let Re=Math.max(ce,ge-O),Fe=Math.min(W,ge+O),U=Math.max(H,$-O),K=Math.min(te,$+O);F.set(...y(Fe,$)).sub(X.set(...y(Re,$))),X.set(...y(ge,K)).sub(B.set(...y(ge,U))),B.crossVectors(X,F).normalize(),M&&B.negate()}if(R.push(ye[0]+T*B.x,ye[1]+T*B.y,ye[2]+T*B.z),P.push(B.x,B.y,B.z),I.push(...w?w(ge,$,ye):[ye[0]+ye[1],ye[2]+.37*ye[1]]),N.push(typeof E=="number"?E:E(ge,$,ye,B)),Ee&&j){let Re=j*V+Ee,Fe=Re-V;M?D.push(Fe-1,Fe,Re-1,Fe,Re,Re-1):D.push(Fe-1,Re-1,Fe,Fe,Re-1,Re)}})),s(_,o(R,P,I,D),{shade:N,...A})}function x(_,y,{shade:v=null,...b}={}){let M=_.map(([S,E],w)=>{let A=D=>{let[N,O]=[_[D],_[D+1]],F=Math.hypot(O[0]-N[0],O[1]-N[1]);return[(O[1]-N[1])/F,(N[0]-O[0])/F]},R=A(Math.max(0,w-1)),P=A(Math.min(_.length-2,w)),I=1+R[0]*P[0]+R[1]*P[1];return[S,E,(R[0]+P[0])/I,(R[1]+P[1])/I]}),T=new Map;for(let S=0;S<y.length-1;S++){let[E,w,A]=y[S],[R,P]=y[S+1];if(!A)continue;T.has(A)||T.set(A,[[],[],[],[],[]]);let[I,D,N,O,F]=T.get(A);for(let X=1;X<M.length;X++){let B=I.length/3,V=0;for(let[H,te]of[M[X-1],M[X]].entries()){for(let[$,j]of[[E,w],[R,P]])I.push(te[0]+$*te[2],te[1]+$*te[3],j),N.push(V,$+j),F.push(v?v(te[0],te[1],$,j):1);H||(V=Math.hypot(M[X][0]-te[0],M[X][1]-te[1]))}let ce=new qt(...I.slice(3*B,3*B+3)),W=new qt(...I.slice(3*B+3,3*B+6)).sub(ce).cross(new qt(...I.slice(3*B+6,3*B+9)).sub(ce)).normalize();for(let H=0;H<4;H++)D.push(W.x,W.y,W.z);O.push(B,B+1,B+2,B+1,B+3,B+2)}}for(let[S,[E,w,A,R,P]]of T)s(S,o(E,w,A,R),{shade:P,...b})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new Oe().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function p(_,y){let v=new Ve(Vn(e),_);v.name=y;for(let b of e)b.dispose();return e=[],v}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:u,hose:d,plate:f,patch:g,beam:x,both:m,take:p,last:()=>e[e.length-1]})}function Ap(n){let e=new Map;return t=>{let i=e.get(t);return i===void 0&&e.set(t,i=n(t)),i}}var Yu=(n,e)=>Ap(Gr(n.map(t=>t[0]),n.map(t=>t[e]))),eg=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],Rp=eg[0].slice(1).map((n,e)=>Yu(eg,e+1)),[mo,og]=Rp,L5=Ap(n=>Rp.map(e=>e(n)));function Jn(n,e){let[t,i,r,s,o,a,c]=L5(e);if(n<=et/2){let h=t*Math.sin(n),u=h/o;return[h,i+r*Math.cos(n)+(u<1?s*(1-u*u)**3:0),e]}let l=2*n/et-1;return[t*Ke(Math.sin(n),1-l,c),i-a*Ke(-Math.cos(n),l,c),e]}function ag(n,e=1){let i=new qt,r=new qt,s=new qt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var nr=ag(Jn),cg=(n,e)=>Jn(qu(n,e),e)[0];function qu(n,e){let t=.3,i=2.7;for(let r=0;r<20;r++){let s=(t+i)/2;Jn(s,e)[1]>n?t=s:i=s}return t}var Zu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],lg=Zu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function tg(n){let e=n[0].map((r,s)=>Gr(Ye(0,1,n.length-1),n.map(o=>o[s]))),t=Ap(r=>e.map(s=>s(r))),i=(r,s)=>{let[o,a,c,l,h]=t(s),u=(1-Math.cos(r))/2,f=10*(.2969*Math.abs(Math.sin(r/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[o,a+(l-c)*.1*u*(1-u)+Math.sign(Math.sin(r))*h*f,c+(l-c)*u]};return i.rows=n,i}function ng(n,e,t,i,r){let s=n(0,0)[2],o=n(et,0)[2],a=new Map;function c(h){let u=Math.round(h*1e6);if(a.has(u))return a.get(u);let d=(1-Math.cos(h))/2,f=new qt(...n(h,0)),g=n(-h,0)[1],x=(f.y+g)/2,m=Ke(s-t,o+i,d),p=Ke(og(m)+e,x,gn(m,s-.1,s+1.1)),_=(w,A)=>new qt(...Jn(qu(w,A),A)),y=qu(p+(f.y-x)*1.25+r*Math.sin(h),m),v=new qt(...Jn(y,m)),b=new qt(...nr(y,m)),M=_(p,Ke(s+.4,o-.4,d)).sub(v),T=f.distanceTo(v)*1.15;M.addScaledVector(b,-M.dot(b)).normalize().multiplyScalar(T);let S=new qt(...n(h,.004)).sub(f).normalize().multiplyScalar(T),E=[v,M,f,S];return a.set(u,E),E}function l(h,u){let[d,f,g,x]=c(h),m=u*u,p=m*u;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(f,p-2*m+u).addScaledVector(g,3*m-2*p).addScaledVector(x,p-m).toArray()}return l.edge=h=>{let u=(h-s+t)/(o+i-s+t),d=Math.acos(1-2*oi(u,0,1));return u<=0||u>=1?et/2:qu(c(d)[0].y,h)},l}var D5=[Zu,lg].map(n=>{let[e,t,i]=[2,3,1].map(r=>Yu(n,r));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function hg(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<og(t)-.06&&(s*=gn(r,mo(t)-i,mo(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of D5){if(r>h+i||e>c(r)-.07)continue;let u=gn(t,o(r)-i,o(r)+i)*(1-gn(t,a(r)-i,a(r)+i));s*=1-u*gn(r,l-.9,l-.5)*(1-gn(r,h-i,h+i))}return s}function $u(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=et/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=et/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var ws=[0,...Ye(1,3,6),4,...Ye(5,7,6),8];function F5(n,e,t){n.bake=(M,T)=>{let S=hg(M.x,M.y,M.z);return[(.5+.5*gn(T.y,-1,.35))*(.62+.38*S),S]};let i=Yu([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=tg(Zu),s=ng(r,0,.4,.24,.15),o=Yu([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(M,T)=>T/Math.max(mo(M),.05),c=M=>Math.asin(Math.min(.9,i(M)/mo(M))),l=7.74,h=9.78,u=M=>{let T=oi((M-l)/(h-l),0,1),S=Math.asin(Math.min(.95,.8*Rp[4](M)/mo(M))),E=c(M)+a(M,.016);return E+Math.max(0,S-E)*Math.pow(4*T*(1-T),Ke(1.05,.42,Math.min(1,T*1.5)))},d=[...Ye(0,1,9).map(M=>6.63+(l-6.63)*M**1.35),...Ye(0,1,15).map(M=>Ke(l,h,(1-Math.cos(et*M))/2)).slice(1),...Ye(h,13.28,12).slice(1)],f=d.map(M=>Math.min(o(M),s.edge(M)-a(M,.045))),g=f.map((M,T)=>(f[Math.max(0,T-1)]+2*M+f[Math.min(f.length-1,T+1)])/4),x=M=>{let T=Math.max(1,d.findIndex(S=>S>=M));return Ke(g[T-1],g[T],(M-d[T-1])/(d[T]-d[T-1]))},m=d.filter(M=>M>=l&&M<=h);function p(M,T,S,E,w,A=d,R={}){let P=(I,D)=>Ke(S(D),E(D),I);M.patch(T,(I,D)=>Jn(P(I,D),D),w,A,{normal:(I,D)=>nr(P(I,D),D),uv:(I,D,[N,O])=>[N+O,D],...R})}n.both(M=>{e.frame.makeScale(M,1,1);let T=P=>c(P)+a(P,.016),S=P=>P>l&&P<h?u(P)+a(P,.022)*Math.min(1,(u(P)-T(P))*12):T(P);p(n,"ivory",()=>0,c,3),p(n,"gold",c,T,1),p(n,"gold",u,S,1,m,{lift:.003}),p(n,"navy",S,x,5),p(n,"gold",x,P=>x(P)+a(P,.015),1),p(n,"ivory",P=>x(P)+a(P,.015),P=>et/2-a(P,.011),3),p(n,"gold",P=>et/2-a(P,.011),P=>et/2+a(P,.011),1);let E=Ye(0,1,9),w=P=>et/2+a(P,.011),A=(P,I)=>Ke(w(I),et,P);M>0?p(n,"ivory",w,()=>et,E.length-1):N5(n,e,A,d,E);for(let[P,I,D]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Jn,Ye(I,D,9),[P,P+.005],{normal:nr,lift:.0012,fine:5});for(let[P,I,D,N]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let O of[D,N])n.patch("seam",Jn,[O,O+a(P,.005)],Ye(P,I,6),{normal:nr,lift:.0012,fine:5});for(let O of[P,I])n.patch("seam",Jn,Ye(D,N,5),[O,O+.005],{normal:nr,lift:.0012,fine:5});for(let O of[D+.06,N-.06])for(let F of[P+.04,I-.035])n.bolt("bare",Jn(O,F),.012,.004,nr(O,F))}p(e,"glass",T,u,7,m,{lamp:.56});let R=(P,I)=>{let D=Jn(P,I),N=nr(P,I);return D.map((O,F)=>O-.028*N[F])};n.patch("cabin",(P,I)=>R(P*T(I),I),2,m,{flip:!0,shade:.5}),n.patch("cabin",(P,I)=>R(Ke(u(I),1.5,P),I),3,m,{flip:!0,shade:(P,I)=>.25+.75*Math.exp(-6*(I-8.42)**2)})}),e.frame.identity(),U5(n);for(let[M,T]of[Zu,lg].entries()){let S=M?tg(T):r,E=ag(S,-1),w=M?ng(S,-.3,.2,.16,.085):s,A=Ye(0,1,16).map(D=>1-(1-D)**1.25),R=D=>Ke(2.62,M?2.1:1.86,gn(D,.03,.4)),P=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,R,6],["gold",R,D=>R(D)+.035,1],["navy",D=>R(D)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*et-.15,6]],I=P.map(([,D,N,O])=>Ye(D(0),N(0),O));n.both(()=>{for(let[B,V,ce,W]of P){let H=(te,$)=>Ke(V($),ce($),te);n.patch(B,(te,$)=>S(H(te,$),$),W,A,{flip:!0,normal:(te,$)=>E(H(te,$),$),uv:(te,$,[j,,ge])=>[j,ge]})}for(let[B,V]of[["gold",I[0]],["ivory",[...I[1],...I[2].slice(1),...I[3].slice(1)]],["gold",I[4]],["ivory",I[5]]]){let ce=V.length-1,W=[V[0],V[ce]].map(H=>[H,Ke(H<1?0:H>4?2*et:et,H,.06)]);n.patch(B,(H,te)=>{let $=1-gn(te,0,.8),j=Ke(W[0][0],W[0][1],$),ge=Ke(W[1][0],W[1][1],$);return w(Ke(j,ge,(H-V[0])/(V[ce]-V[0])),te)},V,4,{flip:!0,uv:(H,te,[$,j,ge])=>[$+j,ge]})}let D=(B,V)=>n.patch("seam",S,B,V,{flip:!0,normal:E,lift:.0013,fine:5});for(let B of[.2,.44,.66])D(Ye(.2,2.55-.5*B,6),[B,B+9e-4]),D(Ye(3.3,2*et-.2,7),[B,B+9e-4]);D([2*et-2.12,2*et-2.112],Ye(.03,.8,9));let[N,O,F,X]=T[T.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[N,O,(F+X)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(M=>Gr(Ye(0,1,_.length-1),_.map(T=>T[M]))),v=(M,T)=>{let[S,E,w]=y.map(P=>P(T)),[A,R]=$u(M,E-w,w);return[2.08+A,1.27+R,S]},b=M=>M/(_.length-1);n.both(()=>{n.patch("throat",v,ws,Ye(0,b(2),5),{shade:(M,T)=>Ke(1,.05,oi(T/b(2),0,1)**.6)}),n.patch("gold",v,ws,Ye(b(2),b(4.3),5)),n.patch("ivory",v,ws,Ye(b(4.3),b(8),8),{uv:(M,T,[S,E,w])=>[S+E,w]}),n.patch("gold",v,ws,Ye(b(8),b(10),4)),n.patch("throat",v,ws,Ye(b(10),1,2),{shade:(M,T)=>oi((T-b(10))/b(1),.05,1)});for(let[M,T,S,E]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,M-E*.02,1.2,S*2.5,.02);for(let w=-6;w<=6;w++)n.patch("ion",(A,R)=>[2.08+(w+E*(.4-.8*A))*T/6.4,1.27+S*1.35*(R-.5),M+E*.003],1,1,{lamp:0})}for(let M=-3;M<=3;M++)n.block("steel",2.08+M*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let M=0;M<6;M++)n.block("void",2.819,1.27,10.3+M*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(M,T)=>{let[S,E]=$u(M,.56,.1735);return[2.08+S,1.27+E,T]},ws,[10.86,10.865],{fine:5})}),Sp(n,0,8.12,1.2,.2),Sp(n,-1.95,10.55,1.12,.255),Sp(n,1.95,10.55,1.12,.255),k5(n),O5(e,t),n.bake=null}function U5(n){let e=(i,r)=>oi(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(cg(1.55,r)-.03),1.55,r],Ye(-1,1,2),Ye(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Jn(i,9.76);return[s[0]*.96,Ke(1.55,s[1]-.03,r),9.74]},Ye(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ke(s[a][1],s[a+1][1],c),Ke(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},Ye(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ke(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function N5(n,e,t,i,r){let a=A=>et/2+.011/mo(A),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(A=>l.every(R=>Math.abs(A-R)>.02)),...l].sort((A,R)=>A-R),u=(A,R)=>nr(t(A,R),R),d=(A,R)=>Jn(t(A,R),R),f=(A,R,[P,I])=>[P+I,R];n.patch("ivory",d,r.slice(0,c[0]+1),h,{normal:u,uv:f}),n.patch("ivory",d,r.slice(c[1]),h,{normal:u,uv:f}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(A=>A<=l[0]),{normal:u,uv:f}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(A=>A>=l[1]),{normal:u,uv:f});let g=(r[c[0]]+r[c[1]])/2,x=(r[c[1]]-r[c[0]])/2,m=(A,R)=>{let P=Math.cos(A),I=Math.sin(A),D=(Math.abs(P)**9+Math.abs(I)**9)**(-1/9);return[g+x*R*D*I,8.44+.145*R*D*P]},p=Ye(0,2*et,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(A,R)=>{let P=Math.min(3,Math.floor(R*4)),I=R*4-P,[D,N]=m(A,Ke(_[P][0],_[P+1][0],I)),O=u(D,N);return d(D,N).map((F,X)=>F+O[X]*Ke(_[P][1],_[P+1][1],I))},p,4,{flip:!1}),e.patch("glass",(A,R)=>d(...m(A,Math.max(.001,R*.86))),p,2,{lamp:.12,normal:(A,R)=>u(...m(A,Math.max(.001,R*.86)))});let[y,v,b,M,T]=[.1,1.235,1.5,8.44-.22,8.44+.24],S=(A,R,P)=>Ke(y,cg(R,P)-.012,A),E=(A,R,P)=>oi(1.2-1.7*Math.hypot(A-.42,R-1.46,P-8.44),.08,1),w=(A,R)=>n.patch("cabin",A,4,4,{shade:(P,I,D)=>E(...D),lamp:0,...R});w((A,R)=>[y,Ke(v,b,A),Ke(M,T,R)],{flip:!0}),w((A,R)=>{let P=Ke(M,T,R);return[S(A,v,P),v,P]}),w((A,R)=>{let P=Ke(v,b,R);return[S(A,P,M),P,M]},{flip:!0}),w((A,R)=>{let P=Ke(v,b,R);return[S(A,P,T),P,T]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),B5(n,.4,v+.004,8.44+.02)}function B5(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(h=>Gr(Ye(0,1,7),r.map(u=>u[h])));n.patch("boot",(h,u)=>{let d=Math.max(0,-Math.cos(h))*(1-u);return[e+a(u)*Math.sin(h)*(1-.12*d),t+o(u)-.008*d,i+s(u)+c(u)*Math.cos(h)]},Ye(0,2*et,16),Ye(0,1,9),{flip:!0,lamp:0,shade:(h,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,u)=>[e+.039*Math.sin(h),t+.106+.016*(u-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,Ye(0,2*et,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Sp(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new Oe().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,v])=>[y,v*o]);for(let y of[-1,1]){let v=[y*a,r,0];n.lathe("rubber",l,16,{at:v,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:v,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:v,axis:[y,0,0]});for(let b=0;b<6;b++){let M=b*et/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[v[0]+y*o*.22,r+r*.33*Math.cos(M),r*.33*Math.sin(M)],axis:[y,0,0]})}if(!s)for(let b of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([M,T])=>[b*M,T]),.13,.008,{plane:"zy",at:v})}let h=s?.75:1;n.drum("steel",[0,r,0],.042*h,a*2-o,{axis:[1,0,0]});let u=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,v])=>[y*h,v]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,u+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,v])=>[y*h,v]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([y,v])=>[y*h,v]),16,{at:[0,u+.05,0]});let d=(r+u)/2+.02,f=s?-.17:.19,g=Math.sign(f);for(let[y,v]of[[r+.03,d-.012],[u+.03,d+.012]]){let b=Math.hypot(f,v-y),M=[(y-v)/b*.022,f/b*.022];n.plate("steel",[[g*.05+M[0]*g,y+M[1]*g],[f,v+M[1]*.7*g],[f,v-M[1]*.7*g],[g*.05-M[0]*g,y-M[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,f],.017,.075,{axis:[1,0,0],sides:10});let x=s?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,x*.62],.02*h),n.rod("steel",[0,u+.13+(i-u)*.36,x*.56],[0,i+.08,x],.03*h),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,r+.03,.03],[.1*h,r+.14,.07],[.105*h,u,.055],[.09*h,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,p=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let v=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",v,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",v.map(([b,M])=>[Ke(.1,b,.86),Ke(i-.075,M,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function k5(n){let t=(s,o,a=0)=>{let c=Jn(s,o),l=nr(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,h,u)=>n.patch(s,(d,f)=>{let g=1+.16*Math.sin(3*d+u)+.1*Math.sin(7*d+2*u)+.05*Math.sin(13*d);return t(o+c*f*g*Math.sin(d),a+l*f*g*Math.cos(d),h)},Ye(0,2*et,22),1,{flip:!0,normal:(d,f)=>{let[g,x,m]=nr(o+c*f*Math.sin(d),a+l*f*Math.cos(d));return[-1*g,x,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",jc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ke(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function O5(n,e){let t=(i,r,s,o,a,c)=>{let[l,h,u,d]=e[i],f=(g,x)=>{let m=r+(g-.5)*o,p=s+(.5-x)*a/Math.max(.4,mo(m));return[Jn(p,m),nr(p,m)]};n.patch("ink",(g,x)=>{let[m,p]=f(g,x);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,x)=>[c>0?Ke(u,l,g):Ke(l,u,g),Ke(h,d,x)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function jc(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(oi((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(h,u,d,f,g)=>Ye(f,g,o).map(x=>[h+d*Math.cos(x),u+d*Math.sin(x)]);return[...l(n,e,t,a+c,a+2*et-c),...l(i,r,s,a-c,a+c)]}var po=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>Ye(o*et/2,(o+1)*et/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function z5(n,e,t){let i=new Oe().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(f,g)=>[(.42+.58*gn(f.y,.05,.62))*(.7+.3*gn(g.y,-1,.2)),gn(f.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let f of[-.41,.61]){n.block("rubber",0,.43,f,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,f+Math.sign(f)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let f of[-.352,.352])n.hose("gold",[[f,1.21,-.13],[f,1.252,-.09],[f,1.252,.38],[f,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let f=0;f<12;f++){let g=(f+.5)*et/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(f,g,x)=>[f,g+x*.28,-.362+(g-.8)*.3-x*.96],a=[s,0,0];for(let[f,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,f,g],[.42,f,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=Ye(-1.05,4.2,22).map(f=>[-.09+.05*Math.cos(f),.665+.05*Math.sin(f),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let f=0;f<5;f++){let g=.032+.021*f;n.block("power",-.004+f*.034,.607+g/2,-.402,.022,g,.012,0)}for(let f of[.585,.745])n.hose("polished",[[-.25,f,-.37],[-.245,f,-.44],[-.2,f,-.455],[.2,f,-.455],[.245,f,-.44],[.25,f,-.37]],.0095,{steps:14,sides:5});for(let f of[-.055,.235])n.rod("polished",[f,.585,-.455],[f,.745,-.455],.007);for(let f=0;f<5;f++)n.block("steel",0,.868+f*.031,-.346+f*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",po(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",po(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let f=o(.25,.965,.02);n.plate("gold",po(.21,.175,.04),.05,.008,{at:f,spin:a}),n.plate("dark",po(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",po(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",po(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",po(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let M of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-M*.02],[.569,.77+.128,.33+b*.024+M*.02],.0032,4);for(let[b,M]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,M],.012,.008,{axis:[1,0,0],sides:6});let f=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,f[1],f[2]],axis:[1,0,0]}),n.plate("ivory",jc(f[2],f[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,M,T,S]of[[.64,...f.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[S,-.01],[S,.012],[S*.88,.02],[S*.78,.02]],24,{at:[b,M,T],axis:[1,0,0]}),n.lathe("dark",[[S*.8,.006],[S*.66,.018],[S*.5,.018]],20,{at:[b,M,T],axis:[1,0,0]}),n.lathe("silver",[[S*.5,.01],[S*.46,.034],[S*.34,.042],[0,.042]],14,{at:[b,M,T],axis:[1,0,0]});let x=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>x.map((M,T)=>Ke(M,m[T],b)),_=m.map((b,M)=>b-x[M]);n.plate("steel",jc(x[2],x[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[x,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",jc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,M]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),M,.024,{axis:_,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,M)=>(M%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,M)=>M%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let M=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([T,S])=>[T,.7+b*S]);n.plate("silver",M,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([T,S])=>[T,.7+b*S]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let T=0;T<5;T++)n.block("rubber",.205+T*.028,.7+b*(.104+.006*Math.sin(T*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[T,S,E]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[T,.7+b*S,-.55],E,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[M,T]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let S=T.map((A,R)=>A-M[R]),E=Math.hypot(...S),w=A=>M.map((R,P)=>R+S[P]/E*A);n.drum("gold",w(.012),.027,.024,{axis:S,sides:6}),n.drum("silver",w(.036),.021,.03,{axis:S,sides:8})}}let v=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",v,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let M of[-1,1])n.plate("steel",jc(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+M*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let M of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[M,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,h,u,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new bt(.29,.046),{matrix:new Oe().makeRotationY(et),spin:a,at:o(0,1.066,.0125)}),Es(e,l,h,u,d),n.bake=null,n.frame.identity(),e.frame.identity()}function Es(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ke(e,i,s.getX(o)),Ke(t,r,s.getY(o)))}function H5(n,e,t){let i=new Oe().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*gn(o.y,.1,1))*(.72+.28*gn(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(v=>Gr(Ye(0,1,c.length-1),c.map(b=>b[v]))),h=(v,b)=>{let M=Math.max(l[1](b),.001),T=Math.max(l[2](b),.001),[S,E]=$u(v,M-.11,.11);return[a+S,l[0](b),.02+E*T/.11]};n.patch("navy",h,ws,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(v=>v/7),{flip:!0,uv:(v,b,[M,T,S])=>[M+S,T]});for(let v of[.33,1.3])n.patch("gold",(b,M)=>{let[T,S]=$u(b,.098,.114+.008*Math.sin(et*M));return[a+T,v+(M-.5)*.024,.02+S*1.57]},ws,3,{flip:!0});let u=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:u,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:u,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:u,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:u,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:u,axis:d,shade:.8}),e.add("ink",new $i(.117,32).rotateY(et),{at:[a,1.74,-.2895]}),Es(e,...t.dial);let f=[.72,-2.2,.35][o],g=v=>[a+v*Math.sin(f),1.74+v*Math.cos(f),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let x=a-.11,m=[.24,.03,.17][o];for(let v of[.93,1.235])n.drum("gold",[x,v,-.185],.027,.04,{sides:12}),n.rod("gold",[x,v,-.185],[x,v,-.13],.014,8);n.rod("void",[x,.945,-.176],[x,1.22,-.176],.009,6),n.rod("fuel",[x,.945,-.187],[x,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[x,.945,-.187],[x,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(v,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*v+o))*Math.sin(v),1.06+.15*b*(1+.1*Math.sin(5*v+2*o))*Math.cos(v),-.1575],Ye(0,2*et,22),1),n.patch("bare",(v,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*v+o))*Math.sin(v),1.08+.1*b*(1+.12*Math.sin(5*v+o))*Math.cos(v),-.1585],Ye(0,2*et,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:v=>1.05-.25*Math.abs(v-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,_+.03,-.44],[p-.05,_-.035,-.4],[p-.14,_+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[v,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",v,.031,.032,{axis:b,sides:6}),n.drum("silver",v.map((M,T)=>M+b[T]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new bt(.54,.084),{matrix:new Oe().makeRotationY(et),at:[0,1.42,-.6335]}),Es(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",Ye(0,1,84).map(o=>{let a=[Ke(s[0],.725,o),Ke(s[1]-.212,.72,o)-.13*Math.sin(et*o),Ke(s[2]+.01,-.63,o)],c=o*2*et*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var Ms=[5.25,7,8.75,10.5,12.25],Tp=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function V5(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[x,m]of Ms.entries()){let p=Tp(x/(Ms.length-1)),_=(S,E,w)=>(.34+.66*gn(E,7.5,1.2))*(1-.35*gn(w,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:_,at:[0,0,m],lamp:.02});for(let S of[2,3,4]){let[E,w]=p[S];n.bolt("bronze",[E+.11,w+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),x===Ms.length-1)continue;let v=m+.875,b=S=>1.1*Math.exp(-Math.abs(S-2.55)*1.25);n.patch("panel",(S,E)=>[7.93,Ke(.46,2.72,S),v+(E-.5)*1.3],6,4,{shade:(S,E)=>.35+.4*S,lamp:.5,uv:(S,E,[,w,A])=>[A,w]});let{tone:M}=n.last().attributes,{position:T}=n.last().attributes;for(let S=0;S<M.count;S++){let E=1-Math.min(1,Math.abs(T.getZ(S)-v)/.72)**2*.65;M.array[4*S+2]=255*oi(b(T.getY(S))*E,0,1)}for(let S of[-.68,.68])n.block("steel",7.92,1.6,v+S,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let S of[-.44,.44])n.block("bronze",7.922,1.45,v+S,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,v,.012,.26,.52,0);for(let S=0;S<5;S++)n.block("steel",7.918,.93+S*.046,v,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,v,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,v,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,v,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,v,.07,.012,.62,.003);for(let S of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,v+S],[7.12,3.36,v+S],.011,4,{shade:.8});for(let S of[3.12,3.36])n.rod("gold",[7.12,S,v-.69],[7.12,S,v+.69],S>3.2?.017:.009,6,{shade:.9});for(let S of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,v+S],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let x of[.7,.96])n.rod("gold",[7.8,x,4.3],[7.8,x,13.7],.014,8,{shade:.7,lamp:.1});let f=44;((x,m)=>n.patch("wall",(p,_)=>[Math.round(p*f*2)%2?7.99:7.9,Ke(x,m,_),Ke(4.2,13.95,p)],f*2,2,{shade:(p,_)=>(Math.round(p*f*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let x=0;x<Ms.length-1;x++){let m=Tp(x/4),p=Tp((x+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,Ms[x]],[p[_][0]+.1,p[_][1]+y,Ms[x+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,Ms[x]],[p[5][0]-.7,p[5][1]+.22,Ms[x+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=f=>1.25*Math.exp(-f*.95);n.patch("wall",(f,g)=>{let x=Math.round(f*i*2);return[Ke(-r,r,f),Ke(.02,5.9,g),x%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:f=>{let g=Math.round(f*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(f,g)=>(Math.round(f*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:f,position:g}=n.last().attributes;for(let x=0;x<f.count;x++)f.array[4*x+2]=255*oi(s(g.getY(x)),0,1)*(f.array[4*x+1]>60?1:.3)}let o=(f,g)=>[[f,-.02,g],[f*.6,-.034,g],[-f*.6,-.034,g],[-f,-.02]],a=(f,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,x]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(x,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let f=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(f,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,x)=>.3+.5*gn(x,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,h=(f,g)=>Ye(0,16,16).slice(0,-1).map(x=>{let m=x*et/8,p=g*(x%2?.765:1);return[f+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let u=(f,g)=>{let x=[...f,f[0],f[1]];n.beam(x,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};u([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let f of[-1.24,0,1.24])u(h(f,.345),.02),u(h(f,.2),.011);for(let f of[-.62,.62])for(let g of[-1,1])n.beam([[f-.275,c+g*.12],[f-.13,c],[f,c+g*.13],[f+.13,c],[f+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new bt(2.2,.2),{matrix:new Oe().makeRotationY(et),at:[0,4.68,13.697]}),Es(e,...t.sign);let d=(f,g)=>Ye(0,4,4).map(x=>[f*Math.cos(x*et/2+g),f*Math.sin(x*et/2+g)]);for(let f of[0,et/4])for(let[g,x,m,p,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,f),v=d(x*1.05,f);for(let b=0;b<4;b++){let M=[y[b],y[b+1],v[b+1],v[b]];n.plate(g,M,p,.002,{plane:"xz",at:[0,_+(f?.003:0),8.9],lamp:0})}}for(let[f,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[f,5.13,8.9+g],[f*.8,6.3,8.9+g*.8],.012,6)}function G5(n){let a=new Uint8Array(81920),c=(u,d)=>1-gn(u,0,d);for(let u=0;u<160;u++)for(let d=0;d<256;d++){let f=Ke(-7.6,7.6,(d+.5)/256),g=Ke(4.3,13.75,(u+.5)/160),x=1-gn(Math.hypot(f/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*hg(f*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,v,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(f-y,g-v),b);for(let[y,v,b,M]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(f-y)-b),Math.max(0,Math.abs(g-v)-M)),.42);let p=Math.max(c(Math.hypot(f-4.6,g-5.3),1.7)*.4,c(Math.hypot(f+6,g-5.5),1.5)*.34),_=2*(u*256+d);a[_]=255*oi(Math.max(x,p),0,1),a[_+1]=255*oi(m,0,1)}let l=new Wt(a,256,160,us);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let h=new Ve(new bt(7.6- -7.6,13.75-4.3).rotateX(-et/2),new xt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Jo,blendSrc:vh,blendDst:xh,uniforms:{map:{value:l},power:n.power,direct:{value:0}},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h.onBeforeRender=u=>{h.material.uniforms.direct.value=u.getRenderTarget()?0:1},h}function Ku(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d"),r={};function s(c,l,h,u,d,f){r[c]=[l/n,1-(h+d)/e,(l+u)/n,1-h/e],i&&(i.save(),i.beginPath(),i.rect(l,h,u,d),i.clip(),i.translate(l,h),f(u,d),i.restore())}function o(c,l,h,u,d,f=600,g=0){i.font=f+" "+u+"px sans-serif",i.fillStyle=d,i.textBaseline="middle",i.textAlign="center";let x=[...c].reduce((p,_)=>p+i.measureText(_).width+g,-g),m=l-x/2;for(let p of c){let _=i.measureText(p).width;i.fillText(p,m+_/2,h),m+=_+g}}function a(){let c=new Zi(t);return c.colorSpace=rn,c.anisotropy=4,c}return{ctx:i,art:r,cell:s,text:o,print:a}}function W5(){let{ctx:n,art:e,cell:t,text:i,print:r}=Ku(1024,1024),s=o=>(a,c)=>{n.fillStyle="#0b1d38",n.fillRect(0,0,a,c),n.strokeStyle="#c9924f",n.lineWidth=3,n.strokeRect(6,6,a-12,c-12),i(o,a/2,c*.53,c*.5,"#f3dfba",600,c*.06)};return t("sign",0,0,1024,93,(o,a)=>i("BAY  03    /    SURVEY",o/2,a*.54,66,"#ffe0ab",600,9)),t("tug",0,100,620,96,s("TUG   /   02")),t("fuel",0,204,620,96,s("FUEL   /   06")),t("ground",0,310,320,96,(o,a)=>{i("GROUND POWER",o/2,a*.34,33,"#22344fd8",600,2),i("28 V",o/2,a*.76,28,"#22344fd8",600,3)}),t("service",330,310,400,130,(o,a)=>{n.strokeStyle="#22344fc8",n.lineWidth=3,n.strokeRect(5,5,o-10,a-10),i("SERVICE PANEL",o/2,a*.32,36,"#22344fd8",600,2),i("QUARTER TURN TO OPEN",o/2,a*.7,23,"#22344fd8",500,2)}),t("dial",0,450,512,512,o=>{n.translate(o/2,o/2),n.strokeStyle="#3c2a1c",n.lineWidth=2.5,n.beginPath(),n.arc(0,0,178,.75*et,2.25*et),n.stroke();for(let c=0;c<=40;c++){let l=(-.75+1.5*c/40)*et,h=c%5===0;n.lineWidth=h?8:3,n.beginPath(),n.moveTo(214*Math.sin(l),-214*Math.cos(l)),n.lineTo((h?172:193)*Math.sin(l),-(h?172:193)*Math.cos(l)),n.stroke()}n.lineWidth=11,n.strokeStyle="#a5562c",n.beginPath(),n.arc(0,0,150,.75*et,.92*et),n.stroke();let a=n.createRadialGradient(0,0,130,0,0,256);a.addColorStop(0,"#6b431c00"),a.addColorStop(1,"#6b431c88"),n.fillStyle=a,n.fillRect(-o/2,-o/2,o,o)}),{sheet:r(),art:e}}function ug(n){let e=Qc({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=W5(),r=Qc({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new De(15128766)};function a(_,y,v,b){return{lampAt:{value:new qt(..._)},lampTint:{value:new De(...y)},lampCone:{value:new Me(...v)},baked:{value:new Me(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),h=tl(e),u=tl(r),d=(_,y,v)=>{_(h,u,i),n.add(h.take(el(e,c[y],{bay:!0}),"Hangar "+v))};d(F5,0,"aircraft"),d(z5,1,"rover"),d(H5,2,"pumps"),d(V5,3,"frames"),n.add(u.take(el(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(G5(s));let{slot:f,paint:g}=e,x=new De(16751166),m=new De(16730658),p=new De;return{update(_,y){let{dawn:v=.5,alert:b=0}=y??{};s.sunrise.value=v<.5?Ke(.06,1,v*2):Ke(1,2.1,v*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((M,T)=>M.lampTint.value.copy(l[T]).multiplyScalar(1-(T===1?.35:.74)*b)),p.copy(x).lerp(m,b),g[f.service].set(p.r,p.g,p.b,Ke(3,1.1,b)),g[f.work].w=Ke(3.2,.35,b),g[f.warm].w=Ke(2.4,.9,b),g[f.power].w=Ke(1.1,4.2,b),g[f.beacon].w=1.3+.5*Math.sin(_*.9)}}}var xn=Math.PI,{clamp:jn,damp:Mn,lerp:Xt,smoothstep:Ln}=lt,Ss=n=>Math.atan2(Math.sin(n),Math.cos(n)),Pn=(n,e,t,i=0,r=0)=>({rgb:new De(n).toArray(),finish:[e,t,r,i]}),Ip={ivory:Pn(15326404,.2,.05,.8),lapis:Pn(797278,.18,.3,0),inlay:Pn(797278,.18,.3,-1),gold:Pn(15573583,.24,.86),rim:Pn(15902288,.2,.8),steel:Pn(3887465,.31,.78),rubber:Pn(726048,.62,.04),ink:Pn(264723,.4,.2),turquoise:Pn(1415075,.16,.15),cyan:Pn(3661045,.3,0,0,1.5),amber:Pn(16747807,.25,0,0,2)},ba=.2,ju;function q5(){if(ju)return ju;let n=256,e=7,t=new Uint8Array(n*n*4),i=4391,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=Float32Array.from({length:256},r),a=(l,h,u)=>{let d=Math.floor(l*u),f=Math.floor(h*u),g=Ln(l*u-d,0,1),x=Ln(h*u-f,0,1),m=(p,_)=>o[_%u*16+p%u];return Xt(Xt(m(d,f),m(d+1,f),g),Xt(m(d,f+1),m(d+1,f+1),g),x)};for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=(h+.5)/n,d=(l+.5)/n,f=u*e+.22*Math.sin(2*xn*(3*d+u)),g=d*e+.22*Math.sin(2*xn*(2*u-d)),x=Math.floor(f),m=Math.floor(g),p=9,_=9;for(let E=-1;E<=1;E++)for(let w=-1;w<=1;w++){let A=2*((m+E+e)%e*e+(x+w+e)%e),R=x+w+s[A]-f,P=m+E+s[A+1]-g,I=R*R+P*P;I<p?(_=p,p=I):I<_&&(_=I)}p=Math.sqrt(_)-Math.sqrt(p);let y=.6*a(u,d,5)+.4*a(d,u,13),v=Math.abs((3*u+.5)%1-.5),b=Math.abs((3*d+.5)%1-.5),M=Math.abs(Math.min(Math.max(v,b),(v+b)*Math.SQRT1_2)-.3536),T=Math.abs(Math.max(v,b,(v+b)*Math.SQRT1_2)-.09),S=4*(h+l*n);t[S]=255*(1-Ln(p,.012,.062))*(.35+.65*y),t[S+1]=255*Math.max(1-Ln(M,.008,.024),.8-.8*Ln(T,.006,.022)),t[S+2]=255*y,t[S+3]=255}let c=new Wt(t,n,n);return c.magFilter=St,c.minFilter=At,c.generateMipmaps=!0,c.anisotropy=4,c.wrapS=c.wrapT=jt,c.needsUpdate=!0,ju=c}var ef=`
  uniform vec3 limb;
  uniform float house;
  vec3 gallery(vec3 p, vec3 r, float blur, float sky) {
    float t = (6.1 - p.y) / max(r.y, .04);
    vec2 roof = p.xz + r.xz * t;
    float s = .07 + blur * t;
    vec2 row = vec2(abs(roof.x) - 4.36, max(abs(roof.y + 2.) - 6., 0.)) / s;
    vec2 sill = vec2(max(abs(roof.x) - 3.7, 0.), roof.y - 3.73) / s;
    float share = .07 / s * smoothstep(.04, .2, r.y);
    vec3 light = vec3(3.4, 1.5, .5) * share / pow(1. + dot(row, row), 2.);
    light += vec3(1.1, 1.9, 2.5) * share / pow(1. + dot(sill, sill), 2.);
    light *= house;
    t = (p.z + 7.6) / max(-r.z, .04);
    vec2 pane = p.xy + r.xy * t;
    vec2 frame = 1. - smoothstep(vec2(0.), vec2(.25 + blur * t), abs(pane - vec2(0., 2.65)) - vec2(6.5, 2.25));
    float up = r.y / max(-r.z, .04) - .03;
    float soft = .012 + blur;
    vec3 earth = limb * (.012 / soft / (1. + up * up / (soft * soft)) + .055 * (1. - smoothstep(-soft, soft, up)));
    return light + sky * earth * frame.x * frame.y * smoothstep(.02, .2, -r.z);
  }
`;function Pp(n){let e=new Ut({vertexColors:!0,roughness:1,metalness:1});return n.relief={value:q5()},e.addEventListener("dispose",()=>ju.dispose()),e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec2 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFinish = finish;
        vTile = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vFinish;
        varying vec2 vTile;
        uniform sampler2D relief;
        uniform float lamp;
        ${ef}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 trace = texture2D(relief, vTile).rgb;
        float craze = max(vFinish.w, 0.) * trace.r, wire = max(-vFinish.w, 0.) * trace.g;
        diffuseColor.rgb *= mix(vec3(1.), vec3(.62, .5, .38), craze) * (.9 + .2 * trace.b);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .34, .09), wire);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vFinish.x * (.8 + .4 * trace.b) + .2 * craze, .06, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(vFinish.y, .85, wire);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vFinish.z * lamp;").replace("#include <opaque_fragment>",`
        vec3 eye = (vec4(vViewPosition, 0.) * viewMatrix).xyz;
        vec3 bounce = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
        float grazing = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 5.);
        vec3 mirror = mix(vec3(.045), diffuseColor.rgb, metalnessFactor);
        outgoingLight += gallery(cameraPosition - eye, bounce, .7 * roughnessFactor * roughnessFactor, 1. - .75 * metalnessFactor) *
          (mirror + (1. - mirror) * grazing * (1. - roughnessFactor));
        #include <opaque_fragment>`)},e}function Lp(n){let e=[],t=[],i=[],r=[],s=[],o=[],a=[],c=[],l=[],h=[],u=new k,d=new k,f=new Oe,g=new sn,x=1;function m(I,D,N,O,F){let X=new Xo;X.name=I,X.position.set(N*x,O,F),(D??n).add(X);let B=D?t[e.indexOf(D)]:[0,0,0];return e.push(X),t.push([B[0]+N*x,B[1]+O,B[2]+F]),X}let p=new Map;function _(I,D,N,O,F,X){I=Math.max(I,0)/2,D=Math.max(D,0)/2,N=Math.min(N,I,D);let B=Math.abs(I-D)<1e-5&&I-N<1e-5,V=B?-O:O;p.has(V)||p.set(V,Array.from({length:O},(H,te)=>{let $=O>1?te/(O-1)*xn/2:0,j=B?1:.85;return O>1?[Math.max(0,Math.cos($))**j,Math.sin($)**j]:[1,1]}));let ce=p.get(V),W=new Float64Array(8*O);for(let H=0;H<O;H++){let te=ce[H][0]*N+I-N,$=ce[H][1]*N+D-N,j=ce[H][1]*N+I-N,ge=ce[H][0]*N+D-N;W[2*H]=F+te,W[2*H+1]=X+$,W[2*(H+O)]=F-j,W[2*(H+O)+1]=X+ge,W[2*(H+2*O)]=F-te,W[2*(H+2*O)+1]=X-$,W[2*(H+3*O)]=F+j,W[2*(H+3*O)+1]=X-ge}return W}let y=(I,D,N)=>{let O=I[2*D]-I[2*N],F=I[2*D+1]-I[2*N+1];return Math.sqrt(O*O+F*F)},v=[0,0,0],b=[!1,!1];function M(I,D,N,{k:O=6,at:F=v,caps:X=b,shape:B=_,face:V=null,blend:ce=null,flute:W=0}={}){let H=e.indexOf(I),te=ce?e.indexOf(ce[0]):H,$=4*O,j=t[H],ge=N.length-1,Ee=N.map(L=>B(L[1],L[2],L[3],O,L[5]??0,L[6]??0)),ye=N.map(()=>new Float64Array(3*$)),Re=N.map(()=>new Float64Array(3*$));function Fe(L,C,G,J,le){L[3*C]+=G,L[3*C+1]+=J,L[3*C+2]+=le}for(let L=1;L<=ge;L++){let C=Ee[L-1],G=Ee[L],J=N[L][0]-N[L-1][0];for(let le=0;le<$;le++){let Z=(le+1)%$,fe=G[2*Z]-C[2*le],he=G[2*Z+1]-C[2*le+1],ae=G[2*le]-C[2*Z],se=G[2*le+1]-C[2*Z+1],ee=(he-se)*J,de=(ae-fe)*J,ve=fe*se-he*ae;Fe(Re[L-1],le,ee,de,ve),Fe(Re[L-1],Z,ee,de,ve),Fe(ye[L],le,ee,de,ve),Fe(ye[L],Z,ee,de,ve)}}function U(L,C){for(let G=O-1;G<$;G+=O){let J=(G+1)%$;if(!(y(C,G,J)>1e-6))for(let le=0;le<3;le++)L[3*G+le]=L[3*J+le]=L[3*G+le]+L[3*J+le]}}f.makeRotationFromEuler(g.set(F[3]??0,F[4]??0,F[5]??0));let K=F.length>3,q=D==="z"==x<0;function Q(L,C,G,J,le,Z,fe,he,ae,se){D==="z"?(u.set(L,C,G),d.set(J,le,Z)):D==="y"?(u.set(L,G,C),d.set(J,Z,le)):(u.set(G,C,L),d.set(Z,le,J)),K&&(u.applyMatrix4(f),d.applyMatrix4(f)),d.normalize();let ee=ae.rgb,de=ae.finish,ve=ce?Math.round(255*Ln((G-ce[1])/(ce[2]-ce[1]),0,1)):0;return i.push(j[0]+x*(u.x+F[0]),j[1]+u.y+F[1],j[2]+u.z+F[2]),r.push(x*d.x,d.y,d.z),s.push(fe/ba,he/ba),o.push(ee[0]*se,ee[1]*se,ee[2]*se),a.push(de[0],de[1],de[2],de[3]),c.push(H,te,0,0),l.push(255-ve,ve,0,0),i.length/3-1}function Y(L,C,G){q?h.push(L,G,C):h.push(L,C,G)}let re=N[0][4],ne=0,oe=0,ue=L=>Math.atan2(N[L][1]+N[L][2]-N[L-1][1]-N[L-1][2],4*(N[L][0]-N[L-1][0]));function xe(L,C){let G=Ee[L],J=N[L][7]??1,le=i.length/3,Z=0;for(let fe=0;fe<=$;fe++){let he=fe%$;fe&&(Z+=y(G,he,fe-1)),Q(G[2*he],G[2*he+1],N[L][0],C[3*he],C[3*he+1],C[3*he+2],Z,ne,re,W&&fe%2?J*W:J)}return le}for(let L=0;L<=ge;L++){let C=ye[L],G=Re[L],J=L>0&&L<ge;U(C,Ee[L]),U(G,Ee[L]);let le=J&&Math.abs(Ss(ue(L+1)-ue(L)))>.72;if(L&&(ne+=Math.abs(N[L][0]-N[L-1][0])+Math.abs(N[L][1]-N[L-1][1])/2),!le)for(let he=0;he<C.length;he++)C[he]=G[he]=C[he]+G[he];let Z=N[L][4]??re,fe=xe(L,L?C:G);if(L)for(let he=0;he<$;he++){let ae=(he+1)%$;y(Ee[L-1],he,ae)>1e-6&&Y(oe+he,oe+he+1,fe+he+1),y(Ee[L],he,ae)>1e-6&&Y(oe+he,fe+he+1,fe+he)}oe=fe,J&&(le||Z!==re)&&(re=Z,oe=xe(L,G)),re=Z}for(let L=0;L<2;L++){if(!X[L])continue;let C=L?ge:0,G=Ee[C],J=L?1:-1,le=N[C][7]??1,Z=N[C][0],fe=L?V??re:N[0][4],he=N[C][5]??0,ae=N[C][6]??0,se=Q(he,ae,Z,0,0,J,he,ae,fe,le);for(let ee=0;ee<$;ee++)Q(G[2*ee],G[2*ee+1],Z,0,0,J,G[2*ee],G[2*ee+1],fe,le);for(let ee=0;ee<$;ee++){let de=(ee+1)%$;y(G,ee,de)<1e-6||(L?Y(se,se+1+ee,se+1+de):Y(se,se+1+de,se+1+ee))}}}function T(I,D,N,O,{edge:F=[.02,.02],steps:X=3,turns:B=3,k:V=5,at:ce,face:W,pool:H=.72}={}){let te=O[0][0],$=O.at(-1)[0],[j,ge]=Array.isArray(F)?F:[F,F],Ee=[];for(let Re=0;Re<=B;Re++)Ee.push([te+j*(1-Math.cos(Re/B*xn/2)),j*(1-Math.sin(Re/B*xn/2))]);for(let Re=1;Re<X;Re++)Ee.push([Xt(te+j,$-ge,Re/X),0]);for(let Re=B;Re>=0;Re--)Ee.push([$-ge*(1-Math.cos(Re/B*xn/2)),ge*(1-Math.sin(Re/B*xn/2))]);let ye=(Re,Fe)=>{let U=1;for(;U<O.length-1&&Re>O[U][0];)U++;let K=O[U-1],q=O[U],Q=q[0]-K[0],Y=ue=>ue===0||ue===O.length-1?((O[ue||1][Fe]??0)-(O[(ue||1)-1][Fe]??0))/(O[ue||1][0]-O[(ue||1)-1][0]):((O[ue+1][Fe]??0)-(O[ue-1][Fe]??0))/(O[ue+1][0]-O[ue-1][0]),re=(Re-K[0])/Q,ne=re*re,oe=ne*re;return(2*oe-3*ne+1)*(K[Fe]??0)+(oe-2*ne+re)*Q*Y(U-1)+(3*ne-2*oe)*(q[Fe]??0)+(oe-ne)*Q*Y(U)};M(I,N,Ee.map(([Re,Fe],U)=>[Re,ye(Re,1)-2*Fe,ye(Re,2)-2*Fe,Math.max(ye(Re,3)-Fe,.002),U?void 0:D,ye(Re,4),ye(Re,5),Xt(1,H,Math.min(1,Fe/Math.max(.008,Math.min(j,ge)))**2)]),{k:V,at:ce,face:W,caps:[!0,!0]})}function S(I,D,N,{k:O=7,caps:F=[!0,!0],...X}={}){M(I,D,N.map(([B,V,ce,W])=>[B,2*V,2*V,V,ce,0,0,W]),{k:O,caps:F,...X})}function E(I,D,N,O,F,X,{k:B=7,...V}={}){M(I,D,X.map(([ce,W,H,te])=>[ce,N+2*W,O+2*W,F+W,H,0,0,te]),{k:B,...V})}function w(I,D,N,O,F,X,B=0){let V=B?[[-X/2,O-2*B,F-2*B,B,D],[B-X/2,O,F,2*B],[X/2-B,O,F,2*B],[X/2,O-2*B,F-2*B,B]]:[[-X/2,O,F,0,D],[X/2,O,F,0]];M(I,"z",V,{k:B?2:1,at:N,caps:[!1,!0]})}function A(I,D,N,O,F,X,B){let V=e.indexOf(I),ce=t[V],W=0,H=0;for(let[te,$]of X)W+=te/X.length,H+=$/X.length;X.forEach(([te,$],j)=>{let[ge,Ee]=X[(j+1)%X.length],ye=i.length/3;d.set(ge-W,Ee-H,-B).cross(u.set(te-W,$-H,-B)).multiplyScalar(-1).normalize();for(let[Re,Fe,U]of[[W,H,B],[te,$,0],[ge,Ee,0]])i.push(ce[0]+N+Re,ce[1]+O+Fe,ce[2]+F+U),r.push(d.x,d.y,d.z),s.push(Re/ba,Fe/ba),o.push(...D.rgb),a.push(...D.finish),c.push(V,V,0,0),l.push(255,0,0,0);h.push(ye,ye+1,ye+2)})}function R(I,D,N,O){let F=i.length/3;for(let X=0;X<D;X++)for(let B=0;B<I;B++){let{p:V,normal:ce,bone:W,tone:H=1,coat:te=N}=O(B,X/(D-1)),$=e.indexOf(W),j=t[$];if(d.set(...ce).normalize(),i.push(j[0]+V[0],j[1]+V[1],j[2]+V[2]),r.push(d.x,d.y,d.z),s.push(V[0]/ba,V[1]/ba),o.push(te.rgb[0]*H,te.rgb[1]*H,te.rgb[2]*H),a.push(...te.finish),c.push($,$,0,0),l.push(255,0,0,0),B&&X){let ge=F+X*I+B;h.push(ge-I-1,ge-I,ge,ge-I-1,ge,ge-1)}}}function P(I,D,N){let O=new $e;O.setIndex(h),O.setAttribute("position",new Pe(i,3)),O.setAttribute("normal",new Pe(r,3)),O.setAttribute("uv",new Pe(s,2)),O.setAttribute("color",new Pe(o,3)),O.setAttribute("finish",new Pe(a,4)),O.setAttribute("skinIndex",new Wo(c,4)),O.setAttribute("skinWeight",new Wo(l,4,!0));let F=new uc(O,I);return n.add(F),n.updateMatrixWorld(!0),F.bind(new fc(e)),F.boundingSphere=new Jt(D,N),O.addEventListener("dispose",()=>F.skeleton.dispose()),F}return{joint:m,sweep:M,pod:T,turned:S,frame:E,block:w,gem:A,sheet:R,finish:P,mirror(I){x=I}}}function X5(n){return new xt({uniforms:n,vertexShader:`
      varying vec3 vAt, vRay, vSkin, vWorld, vFacing;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vAt = position;
        vRay = transpose(mat3(modelMatrix)) * (world.xyz - cameraPosition);
        vSkin = normal;
        vWorld = world.xyz;
        vFacing = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec3 vAt, vRay, vSkin, vWorld, vFacing;
      uniform vec4 lids;   // openness left and right, worry, delight
      uniform vec4 mouth;  // lamp stretch from the centre outwards
      uniform vec3 gaze;   // offset across the display, then smile
      uniform float lamp;
      ${ef}
      float join(float a, float b, float k) {
        float h = max(k - abs(a - b), 0.) / k;
        return max(a, b) + h * h * k * .25;
      }
      float panel(vec2 p, vec2 half_, float r) {
        vec2 q = abs(p) - half_ + r;
        return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
      }
      // Distance to one eye. x grows away from the nose. Lids are soft cuts, so
      // a blink, a frown and a grin all come from the same lamp.
      float eye(vec2 p, float open) {
        float d = length(vec2(p.x, p.y - clamp(p.y, -.0225, .0225))) - .0265;
        d = join(d, p.y - mix(-.005, .056, open) + lids.z * (.0125 + .5 * p.x), .011);
        d = join(d, -p.y - mix(.009, .062, open), .011);
        return join(d, .05 - length(p - vec2(0., -.112 + .088 * lids.w)), .009);
      }
      float eyes(vec2 p, out vec2 local) {
        p -= gaze.xy;
        float side = p.x < 0. ? -1. : 1.;
        local = vec2(abs(p.x) - .091, p.y - .166);
        return eye(local, side < 0. ? lids.x : lids.y);
      }
      void main() {
        vec3 ray = normalize(vRay), skin = normalize(vSkin);
        vec3 inside = refract(ray, skin, .78);
        vec2 slide = inside.xy / max(-inside.z, .2);
        float depth = vAt.z - .166;
        vec2 near = vAt.xy + slide * depth;
        vec2 far = vAt.xy + slide * (depth + .016);
        vec2 deep = vAt.xy + slide * (depth + .030);

        // Display plate, faintly lit by its own lamps.
        vec2 local, core;
        float d = eyes(far, local);
        eyes(deep, core);
        float w = max(fwidth(d), .0003);
        float well = smoothstep(.0, -.021, d);
        float halo = exp(-52. * max(d, 0.));
        float open = min(lids.x, lids.y);
        vec3 color = vec3(.0012, .0026, .0062) + vec3(.0008, .0022, .0045) * smoothstep(.02, .27, far.y);
        color += vec3(.002, .075, .115) * halo * halo + vec3(.0003, .0065, .0105) * exp(-13. * max(d, 0.));
        vec3 light = mix(vec3(.004, .24, .40), vec3(.045, .82, 1.08), well);
        light += vec3(.42, .66, .62) * exp(-dot(core, core * vec2(5200., 1500.))) * open;
        light *= .78 + .44 * smoothstep(-.045, .045, local.y);
        color = mix(color, light, smoothstep(w, -w, d));

        // Seven voice lamps on a curve.
        vec2 m = far - vec2(gaze.x * .35, .0745 + gaze.y * .35);
        float i = clamp(floor(m.x / .0128 + .5), -3., 3.);
        float reach = i * i * .0012 * gaze.z;
        float stretch = abs(i) < .5 ? mouth.x : abs(i) < 1.5 ? mouth.y : abs(i) < 2.5 ? mouth.z : mouth.w;
        float dot_ = panel(vec2(m.x - i * .0128, m.y - reach), vec2(.0041, .0037 * stretch), .0034);
        float dw = max(.7 * length(fwidth(m)), .0003);
        float bend = clamp(m.x / .0128, -3., 3.);
        color += vec3(.10, .032, .004) * exp(-95. * length(vec2(m.x - bend * .0128, m.y - bend * bend * .0012 * gaze.z))) * lamp;
        color = mix(color, vec3(1.75, .66, .12) * (.7 + .3 * lamp), smoothstep(dw, -dw, dot_));

        // Warm cheeks appear only with real delight.
        vec2 cheek = (vec2(abs(far.x) - .137, far.y - .098)) * vec2(30., 52.);
        color += vec3(.42, .13, .035) * lids.w * exp(-dot(cheek, cheek));

        // A stepped baffle in front of the plate hides its edge as the view turns.
        float lip = panel(near - vec2(0., .151), vec2(.206, .103), .04);
        float lw = max(fwidth(lip), .0003);
        vec3 baffle = vec3(.0045, .0065, .010) + vec3(.012, .055, .075) * exp(-abs(lip) * 420.) * (.4 + exp(-20. * max(d, 0.)));
        color = mix(color * smoothstep(.004, -.030, lip), baffle, smoothstep(-lw, lw, lip));

        // The back of the glass returns a dim second image of the eyes.
        vec2 ghost;
        float g = eyes(vAt.xy - slide * .010 + vec2(0., -.004), ghost);
        color += vec3(.001, .016, .024) * smoothstep(.006, -.012, g);

        vec3 facing = normalize(vFacing), view = normalize(vWorld - cameraPosition);
        float cosine = clamp(-dot(facing, view), 0., 1.);
        float fresnel = .04 + .96 * pow(1. - cosine, 5.);
        vec3 bounce = reflect(view, facing);
        color += gallery(vWorld, bounce, .018, 1.) * fresnel * 2.6;
        color += limb * .02 * fresnel + vec3(.007, .011, .017) * (.4 + bounce.y) * (.3 + 2. * fresnel);
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Y5(){let s=[],o=[],a=[],c=new k;for(let h=0;h<17;h++)for(let u=0;u<25;u++){let d=2*u/24-1,g=(2*h/16-1)*.2425/2,x=Math.max(0,Math.abs(g)-.2425/2+.056),m=d*(.4525/2-.056+Math.sqrt(Math.max(0,.056*.056-x*x))),p=2*m/.4525,_=2*g/.2425;if(s.push(m,g+.151,.1825+.0125*(1-p*p)*(1-_*_)**.6),c.set(.1*p+.1*p**5,.12*_+.14*_**5,1).normalize().toArray(o,o.length),u&&h){let y=h*25+u;a.push(y-25-1,y-25,y,y-25-1,y,y-1)}}let l=new $e;return l.setIndex(a),l.setAttribute("position",new Pe(s,3)),l.setAttribute("normal",new Pe(o,3)),l}function Z5(n){return new xt({transparent:!0,depthWrite:!1,uniforms:{feet:n},vertexShader:"varying vec2 at; void main(){ at=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      varying vec2 at;
      uniform vec4 feet[2];  // position, heading and height
      void main() {
        float shade = .30 * exp(-dot(at, at) * 7.);
        for (int i = 0; i < 2; i++) {
          vec2 d = at - feet[i].xy;
          float s = sin(feet[i].z), c = cos(feet[i].z), rise = feet[i].w;
          d = vec2(c * d.x - s * d.y, s * d.x + c * d.y - .036);
          vec2 edge = max(abs(d) - vec2(.055, .10), 0.);
          shade = max(shade, .78 * exp(-dot(edge, edge) * 900. / (1. + 60. * rise)) / (1. + 22. * rise));
        }
        float fade = 1. - smoothstep(.40, .62, length(at));
        gl_FragColor = vec4(.003, .007, .014, shade * fade);
      }`})}function $5(n=.099){let e=[1,-1].map(u=>({side:u,x:0,z:0,yaw:0,pitch:0,lift:0,swing:-1,start:0,fromX:0,fromZ:0,fromYaw:0,fromPitch:0})),t={feet:e,cycle:.03,duty:.6,speed:0,turn:0,surge:0,drift:0,stepping:!1},i,r,s=0,o=0,a=0;function c(u,d,f,g){u.x=d+u.side*n*Math.cos(g),u.z=f-u.side*n*Math.sin(g),u.yaw=g,u.pitch=u.lift=0,u.swing=-1}let l=(u,d,f,g)=>Math.hypot(d+u.side*n*Math.cos(g)-u.x,f-u.side*n*Math.sin(g)-u.z);function h(u,d,f,g){let x=jn(g,0,.1);if(i===void 0||Math.hypot(u-i,d-r)>.55){for(let R of e)c(R,u,d,f);return o=a=t.speed=t.turn=t.surge=t.drift=0,t.cycle=.03,t.stepping=!1,i=u,r=d,s=f,t}if(!x)return t;let m=o,p=a,_=Math.sin(f),y=Math.cos(f);o=Mn(o,(u-i)/x,20,x),a=Mn(a,(d-r)/x,20,x),t.turn=Mn(t.turn,Ss(f-s)/x,12,x);let v=(o-m)/x,b=(a-p)/x;t.surge=Mn(t.surge,v*_+b*y,7,x),t.drift=Mn(t.drift,v*y-b*_,7,x),i=u,r=d,s=f;let M=t.speed=Math.hypot(o,a),T=Math.max(t.stepping&&M<.6?1.4:0,.95+.75*M-.055*M*M);t.duty=Mn(t.duty,Math.min(.6,.4*T/Math.max(M,.01)),14,x);let S=t.stepping?.015:.05,E=t.stepping?.08:.3,w=!1;for(let R of e)w||(w=R.swing>=0||l(R,u,d,f)>S||Math.abs(Ss(R.yaw-f))>E);t.stepping=M>.05||w;let A=Math.min(1,M*t.duty/T/.3);t.stepping&&(t.cycle=(t.cycle+x*T)%1);for(let R of e){let P=R.side<0?.5:0,I=(t.cycle+P)%1,D=l(R,u,d,f),N=Math.abs(Ss(R.yaw-f));if(R.swing<0&&t.stepping){let $=e[R.side<0?0:1].swing<0&&(D>.33||N>.8);($||I>=t.duty&&(M>.05||D>.012||N>.06))&&(R.swing=0,R.fromX=R.x,R.fromZ=R.z,R.fromYaw=R.yaw,R.fromPitch=R.pitch,$&&(t.cycle=(t.duty+1-P)%1,I=t.duty),R.start=I)}if(R.swing<0){let te=I<t.duty?I/t.duty:0;R.pitch=A*(.32*(1-Ln(te,0,.16))-.72*Ln(te,.6,1)),R.lift=0;continue}let O=I<R.start,F=R.swing=O?1:(I-R.start)/(1-R.start),X=((O?0:1)-I+.5*t.duty)/T,B=f+jn(t.turn*X,-.5,.5),V=u+o*X+R.side*n*Math.cos(B),ce=d+a*X-R.side*n*Math.sin(B),W=Ln(F,.05,.9);R.x=Xt(R.fromX,V,W),R.z=Xt(R.fromZ,ce,W),R.yaw=R.fromYaw+Ss(B-R.fromYaw)*W,R.pitch=Xt(R.fromPitch,.32*A,Ln(F,.08,.85));let H=Math.hypot(V-R.fromX,ce-R.fromZ)+.12*Math.abs(Ss(B-R.fromYaw));R.lift=Math.min(.11,.012+.11*H)*Math.sin(xn*F**.85)**1.5,F===1&&(R.swing=-1,R.lift=0)}return t.stepping||(t.cycle=.03),t}return{gait:t,update:h}}var Qu=.277,fg=.09,K5=-.088,J5=.13;function j5(n){let{ivory:e,lapis:t,inlay:i,gold:r,rim:s,steel:o,rubber:a,ink:c,turquoise:l,cyan:h,amber:u}=Ip,d=n.joint("Pelvis",null,0,.59,0),f=n.joint("Torso",d,0,.085,0),g=n.joint("Gimbal",f,0,.342,0),x=(b,M)=>Array.from({length:16},(T,S)=>{let E=S*xn/8+xn/2,w=S%2?b*M:b;return[w*Math.cos(E),w*Math.sin(E)]});function m(b,M,T,S,E,w,A={}){let R=[];for(let P=0;P<=w*2;P++){let I=P/(w*2);R.push([Xt(T,S,I),(P%2?.89:1)*Xt(E[0],E[1],I),P?void 0:a,P%2?.45:1.25])}n.turned(b,M,R,{k:5,caps:[!1,!1],...A})}n.pod(d,t,"y",[[-.062,.24,.17,.07],[-.01,.322,.212,.085],[.045,.318,.206,.085],[.078,.262,.176,.075]],{edge:[.028,.02],k:6,steps:3}),n.frame(d,"y",.322,.212,.085,[[.012,-.004,r],[.014,.003],[.024,.003],[.026,-.004]]),n.pod(d,o,"z",[[.09,.082,.046,.014],[.1135,.078,.042,.013]],{edge:[.002,.006],k:4,steps:1,at:[0,.019,0]}),n.pod(d,r,"z",[[.11,.052,.013,.006],[.1165,.05,.011,.005]],{edge:[.001,.003],k:3,turns:2,steps:1,at:[0,.019,0]}),m(d,"y",.066,.128,[.118,.112],3,{blend:[f,.068,.124]}),n.pod(f,e,"y",[[.03,.3,.212,.085],[.09,.356,.254,.098],[.185,.394,.282,.108],[.255,.372,.266,.104],[.296,.292,.212,.092]],{edge:[.03,.034],k:7,steps:6,turns:4}),n.frame(f,"z",.283,.216,.055,[[.085,.011,c],[.129,.0105],[.1335,.0075],[.1335,.0068,r],[.1385,.0062],[.1412,.0026],[.1405,-.0018],[.1365,-.004],[.1365,-.0042,c],[.1345,-.01]],{at:[0,.163,0]}),n.pod(f,t,"z",[[.07,.272,.205,.05],[.15,.272,.205,.05]],{edge:[.002,.017],k:7,steps:1,turns:4,at:[0,.163,0],face:i,pool:.55}),n.turned(f,"z",[[.143,.063,c],[.1512,.0625],[.1518,.0595],[.1518,.059,r],[.1556,.0578],[.1572,.0552],[.1556,.0526],[.153,.0518],[.1526,.051,t,.5],[.1522,.012,,.5]],{k:10,at:[0,.19,0],caps:[!1,!0]}),n.gem(f,r,0,.19,.1534,x(.0498,.6),6e-4);for(let b=0;b<8;b++){let M=b*xn/4+xn/2,T=(S,E)=>[S*Math.cos(M+E),S*Math.sin(M+E)];n.gem(f,b%2?l:e,0,.19,.1542,[T(.0225,0),T(.0293,-.3),T(.0458,0),T(.0293,.3)],.0011)}n.gem(f,r,0,.19,.1546,x(.0238,.62),6e-4),n.gem(f,t,0,.19,.1552,x(.0205,.62),8e-4),n.gem(f,h,0,.19,.1562,x(.0135,.55),.0022),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((b,M)=>{for(let[T,S,E,w]of b){let A=(E-T)*.022,R=(w-S)*.028;n.block(f,e,[(M-1.5)*.035+(T+E-1)*.011,.08+(S+w)*.014,.1508,0,0,Math.atan2(R,A)],Math.hypot(A,R)+.0036,.0046,.003)}}),n.pod(f,o,"z",[[-.176,.222,.186,.046],[-.1,.262,.222,.055]],{edge:[.018,.01],k:6,steps:2,at:[0,.165,0]}),n.frame(f,"z",.262,.222,.055,[[-.134,.004,r],[-.132,.0065],[-.126,.0065],[-.124,.003]],{at:[0,.165,0],k:5}),n.pod(f,c,"z",[[-.1785,.15,.102,.018],[-.168,.15,.102,.018]],{edge:.002,k:4,turns:2,steps:1,at:[0,.15,0]});for(let b=0;b<5;b++)n.block(f,o,[0,.112+b*.019,-.179,.5,0,0],.138,.0045,.009,.001);for(let b of[-1,1])n.turned(f,"z",[[-.181,.0062,u],[-.177,.0082],[-.17,.0084]],{k:4,at:[b*.062,.222,0]});n.turned(f,"y",[[.262,.126,e,.8],[.288,.1205],[.2965,.1165],[.2965,.113,r],[.3025,.111],[.3045,.106],[.302,.101],[.296,.099]],{k:9,caps:[!1,!1]}),m(f,"y",.286,.352,[.1005,.076],4,{k:9,blend:[g,.292,.344]}),n.pod(g,e,"z",[[-.212,.496,.33,.124],[-.1,.521,.352,.128],[.045,.521,.352,.128],[.156,.508,.338,.12]],{edge:[.1,.062],k:9,steps:3,turns:6,at:[0,.151,0],pool:.82}),n.frame(g,"z",.521,.352,.128,[[-.0895,-.003,c],[-.0885,.0012],[-.0862,.0012],[-.0862,.001,r],[-.0845,.0052],[-.081,.0062],[-.0775,.0044],[-.0768,.003,i],[.0268,.003],[.0275,.0044,r],[.031,.0062],[.0345,.0052],[.0362,.001],[.0362,.0012,c],[.0385,.0012],[.0395,-.003]],{at:[0,.151,0],k:8}),n.frame(g,"z",.484,.274,.072,[[.1,-.004,a],[.126,-.002],[.134,.0085],[.137,.0095],[.137,.01,s],[.1392,.0152],[.145,.0185],[.154,.0192],[.164,.0184],[.1735,.015],[.1805,.0092],[.1828,.003],[.1828,.0026,c],[.1788,8e-4],[.1788,-.0018],[.1826,-.0036],[.1826,-.004,s],[.1872,-.0062],[.1888,-.01],[.1872,-.0138],[.1826,-.0158],[.1826,-.016,c],[.17,-.0185]],{at:[0,.151,0],k:9}),n.pod(g,o,"z",[[-.219,.232,.102,.024],[-.2,.236,.106,.025]],{edge:[.005,.002],k:5,turns:3,steps:1,at:[0,.15,0]}),n.pod(g,c,"z",[[-.2205,.15,.04,.014],[-.21,.15,.04,.014]],{edge:.0015,k:4,turns:2,steps:1,at:[0,.15,0]}),n.block(g,h,[0,.151,-.2205,0,xn,0],.112,.008,.003,.001);for(let b of[-.1,.1])for(let M of[.113,.187])n.turned(g,"z",[[-.2215,.0038,r],[-.2195,.005],[-.216,.005]],{k:3,at:[b,M,0],caps:[!0,!1]});for(let b of[-1,1])for(let M=0;M<3;M++){let T=.06+M*.17;n.block(g,c,[b*(.148+.1*Math.sin(T)),.15,-.1115-.1*Math.cos(T),0,xn-b*T,0],.0075,.046,.004,.002)}let _=n.joint("Aerial",g,.268,.176,-.068),y=n.joint("Whip",_,0,.062,0);n.turned(_,"y",[[-.016,.016,o],[.006,.0165],[.012,.012],[.012,.0115,r],[.017,.0125],[.022,.0115],[.022,.0085,o],[.03,.0092],[.034,.0078],[.038,.0088],[.042,.0074],[.046,.0084],[.05,.007],[.064,.0052]],{k:5}),n.turned(y,"y",[[-.004,.005,o],[.066,.0034],[.066,.0066,r],[.071,.0076],[.0755,.0066],[.0755,.0062,u],[.079,.0112],[.0865,.0142],[.094,.0128],[.0995,.007],[.101,0]],{k:5});let v=[];for(let b of[1,-1]){n.mirror(b);let M={at:[0,.146,-.025],k:7,caps:[!1,!1]};n.turned(g,"x",[[.226,.112,c],[.258,.1085],[.258,.107,o],[.264,.1055],[.2665,.1015],[.2665,.1,c],[.269,.0995],[.269,.0985,t],[.2775,.098],[.2825,.0945],[.2825,.094,r],[.2868,.0918],[.2882,.088],[.2866,.0842],[.283,.0825]],M),n.turned(g,"x",[[.2832,.083,o],[.2848,.065]],{...M,k:9,flute:.42}),n.turned(g,"x",[[.2845,.0655,r],[.288,.0635],[.2888,.06],[.2872,.0565],[.284,.0555],[.2836,.055,c],[.2752,.049],[.2735,.035],[.2735,.0345,r],[.285,.033],[.2885,.029],[.288,.024],[.2855,.0222],[.2855,.0218,u],[.2915,.0195],[.2952,.013],[.2965,0]],{...M,k:8});let T=n.joint("Shoulder",f,.229,.222,0),S=n.joint("Elbow",T,0,-.221,0),E=n.joint("Gripper",S,0,-.202,0),w=n.joint("Fingers",E,-.004,-.07,0);m(f,"x",.168,.216,[.06,.056],2,{at:[0,.222,0],blend:[T,.176,.212]}),n.pod(T,t,"x",[[-.036,.15,.15,.068],[.01,.17,.16,.072],[.078,.146,.136,.062]],{edge:[.014,.046],k:6,steps:2,turns:4,at:[0,.006,0],pool:.6}),n.frame(T,"x",.16,.154,.07,[[-.03,-.004,r],[-.028,.0045],[-.022,.0065],[-.016,.0055],[-.014,0]],{at:[0,.006,0],k:6}),n.turned(T,"x",[[.07,.046,c],[.0785,.0455],[.0785,.0445,r],[.0835,.0425],[.085,.039],[.083,.0355],[.08,.0345],[.08,.034,t],[.0815,.018],[.0815,.0175,r],[.0865,.016],[.0885,.0115],[.0885,0]],{k:6,at:[0,.006,0],caps:[!1,!1]}),n.block(T,c,[.0887,.006,0,0,xn/2,.5],.017,.0032,.0012),m(T,"y",-.156,-.06,[.04,.047],4),n.turned(T,"y",[[-.19,.04,o],[-.176,.0465],[-.176,.048,r],[-.171,.05],[-.164,.05],[-.159,.0475],[-.159,.044,t],[-.146,.0425]],{k:5}),n.turned(S,"x",[[-.05,.03,c],[-.05,.04,r],[-.046,.0435],[-.041,.0435],[-.041,.042,o],[.041,.042],[.041,.0435,r],[.046,.0435],[.05,.04],[.05,.031],[.047,.03,c],[.047,.013],[.047,.0125,r],[.052,.011],[.0525,0]],{k:6,caps:[!0,!1]}),n.pod(S,e,"y",[[-.187,.114,.124,.046],[-.14,.122,.134,.05],[-.08,.106,.118,.046],[-.03,.078,.088,.036]],{edge:[.012,.018],k:6,steps:3}),n.pod(S,t,"x",[[.046,.044,.088,.02],[.0655,.038,.08,.017]],{edge:[.002,.008],k:5,steps:1,at:[0,-.122,0]}),n.block(S,r,[.0662,-.122,0,0,xn/2,0],.0055,.056,.003,.0012),n.turned(S,"y",[[-.206,.04,a],[-.199,.0475],[-.199,.05,r],[-.196,.052],[-.19,.052],[-.186,.049]],{k:5}),n.pod(E,o,"y",[[-.074,.046,.092,.02],[-.03,.056,.096,.024],[.004,.058,.07,.026]],{edge:[.008,.012],k:4,steps:2,turns:2}),n.pod(E,t,"x",[[.016,.086,.058,.018],[.036,.078,.05,.016]],{edge:[.002,.01],k:5,steps:1,at:[0,-.038,0]});for(let I=-1;I<=1;I++){let D=I?0:.004;n.pod(w,e,"y",[[-.036-D,.024,.0255,.0105],[.004,.026,.0275,.0115]],{edge:[.004,.006],k:3,turns:1,steps:1,at:[0,0,I*.03]}),n.pod(w,a,"y",[[-.038,.021,.0235,.0095],[.006,.021,.0235,.0095]],{edge:[.01,.004],k:3,turns:2,steps:1,at:[-5e-4,-.034-D,I*.03,0,0,-.62]})}n.pod(E,e,"y",[[-.034,.023,.025,.01],[.01,.027,.029,.012]],{edge:[.005,.008],k:4,turns:2,steps:1,at:[-.018,-.03,.049,-.55,0,-.25]}),n.pod(E,a,"y",[[-.03,.02,.022,.009],[.004,.02,.022,.009]],{edge:[.009,.004],k:3,turns:2,steps:1,at:[-.027,-.055,.066,-.12,0,-.5]});let A=n.joint("Hip",d,.099,0,0),R=n.joint("Knee",A,0,-Qu,0),P=n.joint("Ankle",R,0,-Qu,0);m(A,"y",-.108,-.018,[.058,.066],3),n.pod(A,e,"y",[[-.226,.116,.126,.048],[-.15,.142,.156,.058],[-.07,.126,.14,.055]],{edge:[.014,.032],k:6,steps:2}),n.turned(A,"y",[[-.246,.05,a],[-.231,.0555],[-.231,.058,r],[-.227,.0605],[-.221,.0605],[-.217,.057]],{k:5}),n.turned(R,"x",[[-.062,.036,c],[-.062,.046,o],[-.056,.05],[.056,.05],[.062,.046],[.062,.0455,r],[.0675,.0435],[.0692,.0395],[.0675,.0355],[.064,.0345],[.064,.034,c],[.0625,.017],[.0625,.0165,r],[.069,.0145],[.07,0]],{k:6,caps:[!0,!1]}),n.pod(R,t,"z",[[.018,.112,.112,.04],[.08,.1,.098,.036]],{edge:[.004,.03],k:6,steps:1,at:[0,-.006,0,.1],pool:.6}),n.pod(R,e,"y",[[-.232,.106,.11,.044],[-.17,.138,.144,.055,0,-.005],[-.1,.136,.144,.055,0,-.007],[-.056,.108,.114,.045]],{edge:[.014,.022],k:6,steps:3}),n.pod(R,t,"z",[[.04,.05,.112,.02],[.0735,.042,.102,.016]],{edge:[.002,.009],k:5,steps:1,at:[0,-.146,0]}),n.block(R,r,[0,-.146,.0742],.0065,.078,.003,.0012),n.turned(R,"y",[[-.246,.044,c],[-.238,.0505],[-.238,.0525,r],[-.234,.055],[-.228,.055],[-.224,.052]],{k:5}),m(R,"y",-Qu+.012,-.24,[.05,.046],2,{blend:[P,-.243,-.262]}),n.sweep(P,"y",[[-.09,.128,.196,.05,c,0,.03],[-.087,.15,.23,.06,,0,.034],[-.079,.166,.258,.066,,0,.036],[-.06,.17,.264,.068,,0,.037],[-.057,.166,.26,.066,,0,.037]],{k:7,caps:[!0,!1]}),n.frame(P,"y",.164,.256,.066,[[-.06,0,r],[-.0585,.0052],[-.0535,.0062],[-.049,.0048],[-.0475,-.002]],{at:[0,0,.037]}),n.pod(P,t,"y",[[-.056,.16,.25,.064,0,.036],[-.036,.16,.244,.066,0,.034],[-.004,.142,.186,.064,0,.012],[.03,.112,.124,.054,0,-.002]],{edge:[.004,.016],k:6,steps:4,pool:.62}),n.turned(P,"y",[[.016,.058,c],[.026,.058],[.026,.06,r],[.0305,.06],[.0335,.056],[.032,.05]],{k:6,caps:[!1,!1]}),n.pod(P,r,"z",[[.128,.062,.012,.005],[.1625,.05,.01,.004]],{edge:[.002,.004],k:3,turns:2,steps:1,at:[0,-.034,0]}),v.push({s:b,arm:T,elbow:S,hand:E,fingers:w,thigh:A,knee:R,foot:P})}return n.mirror(1),{pelvis:d,torso:f,head:g,aerial:_,whip:y,sides:v}}var Ju=n=>.004*Math.sin(n*127.1),Cp=1.08;function Q5(n,e={}){let t=Math.abs(n),i=Math.sign(n),r=1-Ln(t,2.2,2.9),s=Math.max(0,t-.42);return e.trunk=i*r*Math.min(.38,.34*s),e.hips=i*r*Math.min(.18,.15*s),e.look=i*r*Math.min(t,Cp+Math.abs(e.trunk+e.hips)/Math.max(r,1e-6)),e}function dg(n){let e=new ft;e.name="Vega",n.add(e);let t={limb:{value:new De(.34,.62,1.05)},house:{value:1},lamp:{value:1}},i=Lp(e),{pelvis:r,torso:s,head:o,aerial:a,whip:c,sides:l}=j5(i);i.finish(Pp(t),new k(0,.74,0),1.02);let h=new Ze(1,1,0,0),u=new Ze(1,1,1,1),d=new k(0,0,1),f=new Ve(Y5(),X5({...t,lids:{value:h},mouth:{value:u},gaze:{value:d}}));f.name="Visor",o.add(f);let g=[new Ze,new Ze],x=new Ve(new bt(1.3,1.3).rotateX(-xn/2),Z5({value:g}));x.position.y=.003,e.add(x);let m=$5(),p=new k,_=new k,y=new Ct,v=new Ct,b={look:0,trunk:0,hips:0},M=new sn(0,0,0,"YXZ");for(let{thigh:H}of l)H.rotation.order="ZXY";o.rotation.order="YXZ";let T={pitch:-.5,roll:0,dp:0,dr:0,bend:0,db:0},S=0,E=0,w=0,A=0,R=0,P=0,I=0,D=.2,N=0,O=0,F=.613,X=0,B=0,V=1;function ce(H,te,$,j){let ge=Math.max(1,Math.ceil(H/.016)),Ee=H/ge;for(let ye=0;ye<ge;ye++)T.dp+=Ee*(340*(te-T.pitch)-8.5*T.dp+j),T.dr+=Ee*(340*($-T.roll)-8.5*T.dr),T.db+=Ee*(900*(te-T.pitch)*.5-900*T.bend-9*T.db),T.pitch+=Ee*T.dp,T.roll+=Ee*T.dr,T.bend+=Ee*T.db}function W(H,te,$,j,ge,Ee){let ye=jn(te,0,.1),Re=e.position,Fe=e.rotation.y,{feet:U,cycle:K,duty:q,turn:Q,surge:Y,drift:re}=m.update(Re.x,Re.z,Fe,ye);w=Mn(w,jn($,0,4.6),9,ye);let ne=Ln(w,.05,1.2),oe=Ln(w,1.9,4.2),ue=1-ne;S=Mn(S,j?1:0,10,ye),A=Mn(A,jn(ge?.alert??0,0,1),3,ye);let xe=ge?.homing??0,L=xe>0&&xe<15.5;R=Mn(R,xe>.6?L?1:.72:0,2.6,ye),P=Mn(P,L&&!(xe>6.2&&xe<7.6)?1:0,3.2,ye);let C=ge?.dawn??.5;t.limb.value.setRGB(Xt(.1,.34,Math.min(1,2*C))+1.1*Math.max(0,C-.5),Xt(.24,.62,Math.min(1,2*C))+.2*Math.max(0,C-.5),Xt(.62,1.05,Math.min(1,2*C))-.7*Math.max(0,C-.5)),t.house.value=1-.55*A;let G=.5+.3*Math.sin(24*H)+.2*Math.sin(33*H+.7),J=S*jn(G*(.72+.28*Math.sin(5.1*H)),0,1);E=Mn(E,J,6,ye);let le=Math.sin(1.75*H),Z=Math.sin(.43*H+.6*Math.sin(.21*H)),fe=Ee?.x??Re.x+Math.sin(Fe),he=Ee?.y??1.4,ae=Ee?.z??Re.z+Math.cos(Fe),se=A*Ln(Math.sin(.9*H-.4),.25,.7);fe=Xt(fe,0,se),he=Xt(he,3.2,se),ae=Xt(ae,-3.7,se),fe=Xt(fe,.5*Math.sin(.7*H),P),he=Xt(he,2.75+.2*Math.sin(.5*H),P),ae=Xt(ae,-1.6,P);let ee=Ss(Math.atan2(fe-Re.x,ae-Re.z)-Fe);Q5(ee,b);let de=b.look,ve=jn(Math.atan2(he-1.19,Math.max(.4,Math.hypot(fe-Re.x,ae-Re.z))),-.45,.75),Ce=P>.3?4:7;I=Mn(I,de+.035*ue*Z,Ce,ye),D=Mn(D,ve,Ce,ye),N=Mn(N,b.trunk,4,ye),O=Mn(O,b.hips,3,ye);let Ae=2*xn*(K-q/2),ke=Math.cos(Ae),ie=Math.cos(2*xn*K),we=jn(Y*.032,-.17,.17),Ie=jn(-Q*w*.028-re*.012,-.16,.16),Be=ue*(1-.6*R);r.position.x=.021*ke*ne*(1-.5*oe)+.013*Z*Be,r.position.z=-.35*we*.12;let Te=R*ue*(L?1:.3)*Math.max(0,Math.sin(6.6*H))**2,Se=.613+.0025*le+.008*Math.cos(2*Ae)*ne*(1-2.6*oe)-.014*ne-.042*oe-.055*Math.abs(we)-.012*A*ue-.004*Math.abs(Z)*Be+.01*Te;r.rotation.set(.05*ne+.07*oe+.35*we,-.085*ie*ne+O,.04*ke*ne+.5*Ie+.018*Z*Be),F=Mn(F,Se,22,ye);let Le=F;for(let{s:on}of l){let zt=U[on>0?0:1],fi=zt.pitch,Ei=fi>0?K5:J5,Si=Ei-Ei*Math.cos(fi)-fg*Math.sin(fi),Gi=zt.x-Re.x,yr=zt.z-Re.z,$r=Math.cos(Fe),Ti=Math.sin(Fe),di=Ss(zt.yaw-Fe),Ba=g[on>0?0:1];if(Ba.set($r*Gi-Ti*yr,Ti*Gi+$r*yr,di,zt.lift),zt.ankleX=Ba.x+Math.sin(di)*Si,zt.ankleZ=Ba.y+Math.cos(di)*Si,zt.ankleY=fg*Math.cos(fi)-Ei*Math.sin(fi)+zt.lift,zt.swing>=0)continue;let ml=zt.ankleX-r.position.x-on*.099,z=zt.ankleZ-r.position.z;Le=Math.min(Le,zt.ankleY+Math.sqrt(Math.max(.04,.304-ml*ml-z*z)))}r.position.y=Le,y.copy(r.quaternion).invert();for(let{s:on,thigh:zt,knee:fi,foot:Ei}of l){let Si=U[on>0?0:1];p.set(on*.099,0,0).applyQuaternion(r.quaternion).add(r.position),_.set(Si.ankleX,Si.ankleY,Si.ankleZ).sub(p).applyQuaternion(y);let Gi=Math.acos(Math.min(.9995,_.length()/(2*Qu)));zt.rotation.set(-Math.atan2(_.z,Math.hypot(_.x,_.y))-Gi,0,Math.atan2(_.x,-_.y)),fi.rotation.x=2*Gi,v.copy(r.quaternion).multiply(zt.quaternion).multiply(fi.quaternion).invert(),Ei.quaternion.setFromEuler(M.set(-Si.pitch,g[on>0?0:1].z,0)).premultiply(v)}s.position.y=.085+.0022*le,s.rotation.set(.05*ne+.1*oe+.65*we+.01*le*ue+.05*A*ue-.06*P,.17*ie*ne+N,-.055*ke*ne+.5*Ie-.022*Z*Be);let Ue=r.rotation.y+s.rotation.y,Xe=S*(.04*Math.sin(H*5.3)+.022*Math.sin(H*8.7));M.set(-D+Xe+.012*le+.05*A*ue,jn(I+.03*S*Math.sin(1.9*H),Ue-Cp,Ue+Cp),.035*ue*Math.sin(.61*H)+.055*S*Math.sin(2.7*H)+.1*P*Math.sin(.8*H)),v.copy(r.quaternion).multiply(s.quaternion).invert(),o.quaternion.setFromEuler(M).premultiply(v);let Je=ne*Math.cos(2*Ae);ce(ye,-.42-.3*ne-.25*oe-.38*A+.26*R+.34*E,-.1+.1*A+.05*S*Math.sin(H*5),-26*Y*.4+34*Je+60*J-24*(o.rotation.x-B)/Math.max(ye,.008)),a.rotation.x=jn(T.pitch,-1.35,.25),a.rotation.z=jn(T.roll-.8*(o.rotation.y-X),-.4,.3),c.rotation.x=jn(T.bend*1.6,-.5,.5),X=o.rotation.y,B=o.rotation.x;for(let{s:on,arm:zt,elbow:fi,hand:Ei,fingers:Si}of l){let Gi=on*ie*ne*(.38+.3*oe),yr=Math.sin(H*3.1+on*.8),$r=Math.sin(H*4.7+on*1.7),Ti=S*ue*(on>0?1:.42)*(1-.5*A),di=R*ue;zt.rotation.set(.1+Gi-.5*we-Ti*(.34+.12*yr)+.015*le-.3*A*ue-di*(.62+.1*yr)+.12*oe,-on*(.22*A*ue+.2*di),on*(.105+.03*ne+.1*Ti+.01*le-.02*A+.3*di)+.4*Ie),fi.rotation.x=-.3-.22*ne-.75*oe-.16*Math.abs(Gi)-Ti*(.82+.24*$r)-1.02*A*ue-di*(1.15+.16*$r),Ei.rotation.set(Ti*(.22*$r-.15)+.25*di,on*(Ti*(.55+.2*yr)+.5*di),-on*(.06+.16*Ti-.3*A*ue)),Si.rotation.z=-on*(.16+.3*ne+.34*oe+.42*A*ue-.3*Ti*(.6+.4*yr)-.42*di)}let vt=Math.floor(H/1.37),Rt=Ln(H/1.37-vt,0,.05),Qn=(1-.6*S)*(1-.6*A);d.x=jn((ee*(1-Ln(Math.abs(ee),2.2,2.9))-I)*.035,-.016,.016)+Qn*Xt(Ju(vt-1),Ju(vt),Rt),d.y=jn((ve-D)*.03,-.01,.012)+.4*Qn*Xt(Ju(vt+40),Ju(vt+41),Rt)+.003*P;let ei=Math.min(Math.abs(H%4.91-3.71),Math.abs(H%10.1-2.33),Math.abs(H%10.1-2.61));V=Mn(V,Math.abs(de-I)>.5?.25:1,16,ye);let wo=Math.min(V,Ln(ei,.012,.095))*(1-.1*A+.06*E);h.set(wo,wo,A,R*(1-.6*P*(.5+.5*Math.sin(.9*H)))),d.z=Xt(Xt(1,-.35,A),1.75,R);let Ds=1+.2*R;u.set(Ds+4.2*J,Ds+3.4*J*(.75+.25*Math.sin(H*23)),Ds+2.2*J*(.7+.3*Math.sin(H*19+1)),Ds+.9*J),t.lamp.value=.85+.75*E+.25*R}return W(0,0,0,!1),{root:e,animate:W}}var{clamp:rl,damp:ew,lerp:mg,smoothstep:_a}=lt,Ts=6.12,Ma=.13,tf=7.96,rf=9,il=3.21,tw=2.66,Wr=Pn(1779512,.33,.82),dr=Pn(3228507,.28,.8),Dp=Pn(329742,.5,.3),nf=Pn(16734740,.4,0,0,1.7),pg=Pn(16753978,.35,0,0,1.5),sf=1.5,Fp=(n,e,t)=>rl((n-e)/(t-e),0,1);function nw(n,e={}){let t=rl(n,0,sf),i=Fp(t,.08,.8)**1.9,r=Fp(t,.8,1.02);return e.clamp=_a(t,0,.16),e.rail=mg(Ts-.1,Ma,i)+.055*Math.sin(Math.PI*r)*(1-r),e.slack=.035*Math.sin(Math.PI*Math.min(1,r*1.6))*(1-r),e.bolts=Fp(t,.8,.92)**2,e.power=_a(t,.74,1.24),e.lids=_a(t,.92,1.3),e.iris=_a(t,.98,1.36),e.gaze=_a(t,1.16,sf),e.notice=_a(t,.86,1.16),e}function iw(n){let e=(Ts-Ma)/rf;return new xt({transparent:!0,depthWrite:!1,side:bn,forceSinglePass:!0,uniforms:n,defines:{ROWS:rf.toFixed(1),CLOTH:e.toFixed(5),TOP:Ts.toFixed(3)},vertexShader:`
      uniform float rail, slack;
      varying vec2 cell;
      varying vec3 at, world;
      void main() {
        float row = position.y, drop = (TOP - rail) / ROWS, whole = CLOTH * 1.012;
        float fold = .5 * sqrt(max(whole * whole - drop * drop, 0.)) + slack;
        float held = clamp(min(row, ROWS - row), 0., 1.);
        float zig = mod(row, 2.) * 2. - 1.;
        at = vec3(position.x, TOP - row * drop, held * (zig * fold + .018 * position.z) - .06);
        cell = vec2(position.x * 2., row);
        world = (modelMatrix * vec4(at, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
      }`,fragmentShader:`
      uniform float rail, power, relief, clock, eyeline, facing;
      varying vec2 cell;
      varying vec3 at, world;
      void main() {
        float band = floor(cell.y), v = cell.y - band;
        float lean = .5 * (mod(band, 2.) < .5 ? v : 1. - v);
        vec2 slope = vec2(cell.x - lean, cell.x + lean);
        vec3 crease = vec3(abs(fract(slope + .5) - .5) * .468, min(v, 1. - v) * CLOTH);
        vec2 sheet = vec2(cell.x * .5, cell.y * CLOTH);
        float pixel = .7 * max(length(dFdx(sheet)), length(dFdy(sheet)));
        float width = .0045 + pixel;
        vec3 wire = (1. - smoothstep(vec3(0.), vec3(width), crease)) * min(1., .011 / width);
        vec3 haze = exp(-crease * 24.);
        float thread = wire.x + wire.y + .5 * wire.z, glow = haze.x + haze.y + .4 * haze.z;

        // Every pane has its own smoke, so the sheet reads as cut glass.
        vec3 face = normalize(cross(dFdx(world), dFdy(world))), view = normalize(cameraPosition - world);
        float square = abs(dot(face, view)), sheen = pow(1. - square, 3.);
        vec2 id = floor(slope);
        float pane = fract(sin(dot(vec3(id, band), vec3(41.3, 87.7, 19.1))) * 917.7);
        vec3 bounce = reflect(-view, face * sign(dot(face, view)));
        float lamp = pow(max(0., 1. - abs(bounce.y - .5) * 1.8), 5.) * pane;

        vec2 away = at.xy - vec2(0., eyeline);
        float reach = length(away * vec2(1., .8)), well = smoothstep(.42, 1.35, length(away * vec2(1.7, .92)));
        float draw = .26 + .95 * exp(-reach * .55) + .8 * exp(-max(at.y - rail, 0.) * 2.2);
        // A slow swell leaves the eye. It never drops the light by more than a tenth.
        draw *= 1. + .1 * sin(reach * 1.1 - clock * .7);
        draw *= well * smoothstep(0., 1.2, power * 9.5 - reach);
        float front = smoothstep(-.05, .05, view.z * facing);
        vec3 hot = mix(vec3(1.8, .50, .085), vec3(1.0, .84, .60), relief);
        vec3 deep = mix(vec3(.074, .0075, .0075), vec3(.05, .045, .045), relief);
        vec3 color = deep * (.3 + pane) * (.55 + .5 * square) + (deep * 2. + .012) * sheen + vec3(.16, .07, .03) * lamp;
        float cover = mix(.40, .58, pane) + .25 * sheen;
        #ifdef TONE_MAPPING
          // Without the HDR target this blends after tone mapping, which lifts dark smoke into haze.
          color *= .22;
          cover *= .86;
        #endif
        color += hot * draw * (thread * mix(.34, 1., front) + .06 * glow * mix(.25, 1., front));
        gl_FragColor = vec4(color, clamp(cover * (1. - .4 * relief) + .5 * thread * draw, 0., .96));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function rw(){let n=[],e=[],t=4*Math.ceil(tf)+2;for(let r=0;r<=rf;r++)for(let s=0;s<t;s++){let o=(s-(r%2?.5:0))/2-Math.ceil(tf);n.push(rl(o,-tf,tf),r,(s*7+r*3)%5/2-1)}for(let r=0;r<rf;r++)for(let s=1;s<t;s++){let o=r*t+s,a=o-1,c=o+t,l=c-1;r%2?e.push(a,l,o,o,l,c):e.push(a,l,c,a,c,o)}let i=new $e;return i.setIndex(e),i.setAttribute("position",new Pe(n,3)),i.boundingSphere=new Jt(new k(0,3.1,0),8.6),i}function sw(n){return new xt({uniforms:n,vertexShader:`
      varying vec3 p, ray, toward, vWorld, skin;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.);
        mat3 local = transpose(mat3(modelMatrix));
        p = position;
        ray = local * (w.xyz - cameraPosition);
        toward = local * (cameraPosition - modelMatrix[3].xyz);
        skin = mat3(modelMatrix) * normal;
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform float iris, attention, relief, clock;
      varying vec3 p, ray, toward, vWorld, skin;
      ${ef}
      void main() {
        vec3 d = normalize(ray);
        vec2 slide = d.xy / max(-d.z, .25);
        vec2 look = clamp(toward.xy / max(toward.z, .6) * .24, vec2(-.075, -.27), vec2(.075, .27));
        look = mix(vec2(0., .05), look, attention);
        vec2 q = p.xy + slide * .085 - look;
        float r = length(q), size = .178 * (.35 + .65 * iris);
        float soft = max(fwidth(r), .0006);

        // Slit pupil: two arcs meeting above and below.
        float tall = size * .86, slit = (.022 + .030 * (1. - iris) + .006 * attention) * max(0., 1. - q.y * q.y / (tall * tall));
        float pupil = abs(q.x) - slit;
        float angle = atan(q.x, q.y);
        float fine = 1. - smoothstep(.05, .16, fwidth(angle));
        float strand = .5 + .5 * cos(angle * 58. + 2.4 * sin(angle * 13.) + r * 40.);
        strand = mix(.5, strand * (.55 + .45 * cos(angle * 21. + 1.7)), fine);
        float inside = smoothstep(size + soft, size - soft, r);
        vec3 hot = mix(vec3(2.3, .70, .10), vec3(1.2, .95, .62), relief), low = mix(vec3(.62, .055, .012), vec3(.3, .22, .14), relief);
        vec3 color = mix(low, hot, .15 + .55 * strand) * inside * (.25 + .85 * smoothstep(size, size * .25, r));
        color += hot * 1.25 * exp(-max(pupil, 0.) * 95.) * inside;
        color += hot * .8 * exp(-abs(r - size * .93) * 260.);
        color *= smoothstep(-.0015, .0015 + soft, pupil + step(tall, abs(q.y)));

        // Steps in the well fall away behind the iris.
        for (int i = 1; i < 4; i++) {
          float k = float(i);
          vec2 s = p.xy + slide * (.085 - .020 * k) - look * (1. - .28 * k);
          float ring = abs(length(s * vec2(1., .80 - .07 * k)) - size * (1.12 + .27 * k));
          color += low * (.55 / k) * exp(-ring * 240.);
        }
        color += low * .10 * exp(-max(r - size, 0.) * 14.);
        color *= iris;
        color += vec3(.002, .0024, .004);

        vec3 normal = normalize(skin), view = normalize(vWorld - cameraPosition);
        float fresnel = .04 + .96 * pow(1. - clamp(-dot(normal, view), 0., 1.), 5.);
        color += gallery(vWorld, reflect(view, normal), .02, 1.) * fresnel * 2.;
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function ow(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060a12",e.fillRect(0,0,768,320),e.fillStyle="#ff9a3c",e.fillRect(0,0,768,8),e.fillRect(0,312,768,8),e.fillRect(36,158,696,4),e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(104,36),e.lineTo(160,132),e.lineTo(48,132),e.closePath(),e.stroke(),e.fillRect(98,68,12,31),e.fillRect(98,106,12,12),e.textBaseline="middle",e.textAlign="center",e.font="bold 112px Arial, sans-serif",e.fillText("VESPER",464,88,520),e.fillStyle="#fff0d8",e.fillText("LAB SEALED",384,240,690);let t=new Zi(n);return t.colorSpace=rn,t.anisotropy=4,new An({map:t,toneMapped:!1})}function aw(n,e,t,i,r,s){let o=new Float64Array(8*i);for(let a=0;a<4*i;a++){let c=a/(2*i)*Math.PI-Math.PI/2,l=a<2*i?1:-1,h=l*Math.sin(l>0?c:c-Math.PI);o[2*a]=r+l*n/2*(1-h*h),o[2*a+1]=s+e/2*h}return o}var gg=.252,nl=.515;function cw(n){let{gold:e}=Ip,t=n.joint("Lintel",null,0,Ts,0),i=n.joint("Rail",null,0,Ma,0),r=n.joint("Bolts",i,0,0,0),s=n.joint("Vesper",null,0,il,0),o=[0,1,2].map(h=>n.joint("Lid "+h,s,0,0,0));function a(h,u){let d=[[.052,-.105],[.074,-.03],[.05,.018],[.05,.04],[.034,.078],[-.04,.078],[-.06,.03],[-.06,-.105]],f=(g,x,m,p)=>{let _=new Float64Array(16);return d.forEach(([y,v],b)=>{_[2*(7-b)]=y*g,_[2*(7-b)+1]=u*v*x}),_};for(let g=-8;g<8;g++){let x=g*.995+.012,m=x+.971;n.sweep(h,"x",[[x,.94,.94,0,Wr],[x+.012,1,1,0],[m-.012,1,1,0],[m,.94,.94,0]],{k:2,shape:f,caps:[!0,!0]})}n.block(h,Dp,[0,-.012*u,-.004],15.94,.15,.088)}a(i,1),a(t,-1),n.block(i,nf,[0,.029,.0515],15.9,.01,.006),n.block(t,nf,[0,-.029,.0515],15.9,.01,.006);for(let h=-31;h<=31;h++){if(h%4===0)continue;let u=h*.249;n.gem(i,dr,u,-.036,.058,[[-.04,-.046],[.04,-.046],[.026,.034],[-.026,.034]],.085),n.gem(i,pg,u,-.052,.118,[[-.0085,-.01],[.0085,-.01],[0,.012]],.012)}for(let h=-8;h<=8;h++){let u=rl(h*.995,-7.9,7.9);n.block(i,dr,[u,-.012,-.005],.085,.215,.128,.012),n.block(i,e,[u,.054,.0605],.04,.01,.006,.002),n.block(t,dr,[u,.012,-.005],.085,.215,.128,.012),h%2!==0&&n.turned(r,"y",[[.02,.017,dr],[.15,.017],[.15,.0235,e],[.158,.0265],[.176,.0265],[.186,.019]],{k:4,at:[u,0,-.005],caps:[!1,!0]})}for(let h of[-6,-3.98,-1.99,1.99,3.98,6]){n.sweep(t,"y",[[Ma-Ts+.08,.03,.03,.006,Wr],[-.1,.03,.03,.006]],{k:2,at:[h,0,-.135],blend:[i,-.1,Ma-Ts+.08]});for(let[u,d]of[[t,-1],[i,1]])n.block(u,dr,[h,.085*d,-.105],.07,.06,.1,.01)}((h,u,d,f,g)=>n.sweep(h,"y",[[u,.016,.03,.006,Wr],[f,g,.034,.006]].sort((x,m)=>x[0]-m[0]).map((x,m)=>[...x.slice(0,4),m?void 0:Wr]),{k:2,at:[0,0,-.02],blend:[d,u,f]}))(s,.8,t,Ts-il-.05,.016);let l=[[-.105,.16,.44,0,Dp],[-.1,.44,1.08,0,dr],[-.06,.64,1.4,0],[-.052,.66,1.44,0,Wr],[-.01,.8,1.64,0],[.036,.83,1.69,0],[.058,.81,1.655,0],[.058,.806,1.65,0,e],[.066,.794,1.628,0],[.066,.776,1.6,0],[.06,.77,1.588,0],[.06,.768,1.585,0,Wr],[.078,.7,1.44,0],[.078,.69,1.42,0,dr],[.07,.678,1.395,0],[.056,.674,1.386,0,nf],[.056,.66,1.358,0],[.056,.659,1.356,0,Wr],[.084,.64,1.316,0],[.084,.632,1.3,0],[.05,.57,1.18,0],[.05,.566,1.172,0,dr],[.057,.558,1.156,0],[.056,.546,1.13,0],[.04,.528,1.09,0,Dp],[-.02,.52,1.075,0]];n.sweep(s,"z",l,{k:9,shape:aw,caps:[!0,!1]});for(let h of[-1,1])for(let[u,d]of[[.4,.34],[0,0],[-.4,-.34]]){let f=h*.415*(1-(u/.845)**2);n.block(s,dr,[f,u,-.002,0,0,h*-d],.05,.115,.12,.012),n.block(s,pg,[f+h*.001,u,.0595,0,0,h*-d],.009,.05,.004,.001)}for(let h of[-1,1])for(let u=0;u<3;u++){let d=o[u],f=o[u+1]??s;n.sheet(4,17,u?dr:Wr,(g,x)=>{let m=h>0?g:3-g,p=2*x-1,_=h*gg*(1-p*p),y=-.55*p,v=.022-.03*p*p,b=u?Wr:nf;return[{p:[_,p*nl,v-.014],normal:[-h,y,.25],bone:d,coat:b,tone:u?1.5:1},{p:[_+h*.001,p*nl,v],normal:[-h*.4,y,1],bone:d,coat:b,tone:u?1.5:1},{p:[_+h*.012,p*nl,v+.001],normal:[h*.35,y,1],bone:d,tone:1.15},{p:[_+h*.016*(u===2?2:1),p*nl,v-.016],normal:[h*.6,y,1],bone:f,tone:.4}][m]})}return{lintel:t,rail:i,bolts:r,eye:s,lids:o}}function lw(){let n=[],e=[],t=[];for(let o=0;o<19;o++)for(let a=0;a<9;a++){let c=2*o/18-1,l=2*a/8-1,h=(gg+.012)*(1-c*c);if(n.push(l*h,c*(nl+.01),-.018+.022*(1-l*l)*(1-c*c)),e.push(.35*l,.3*c,1),a&&o){let u=o*9+a;t.push(u-9-1,u-9,u,u-9-1,u,u-1)}}let s=new $e;return s.setIndex(t),s.setAttribute("position",new Pe(n,3)),s.setAttribute("normal",new Pe(e,3)),s}function xg(n){let e=new ft;e.name="Vesper lockdown",e.position.z=-3.7,n.add(e);let t=A=>({value:A}),i={limb:t(new De(.1,.24,.62)),house:t(.5),lamp:t(1),relief:null},r=t(0),s=t(0),o=t(Ma),a=t(il),c=Lp(e),{lintel:l,rail:h,bolts:u,eye:d,lids:f}=cw(c);c.finish(Pp(i),new k(0,3.1,0),8.8);let g=[-4.17,4.17].map(A=>{let R=new bt(1.348,.571).translate(A,.405,.004),P=R.attributes.uv;return{plate:R,uv:P}}),x=new $e;x.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]),x.setAttribute("position",new Pe(g.flatMap(({plate:A})=>[...A.attributes.position.array]),3)),x.setAttribute("uv",new Pe(g.flatMap(({uv:A})=>[...A.array]),2)),g.forEach(({plate:A})=>A.dispose());let m=new Ve(x,ow());h.add(m);let p=iw({rail:o,clock:s,eyeline:a,relief:r,slack:t(0),power:t(0),facing:t(1)}),_=new Ve(rw(),p);e.add(_);let y=new Ve(lw(),sw({limb:i.limb,house:i.house,clock:s,relief:r,iris:t(0),attention:t(0)}));d.add(y);let v=0,b=il,M={},T=[.012,.37,.71],S=[.93,.965,1];function E(A,R,P){if(v=R>=1?P?sf:0:rl(v+(P?R:-1.35*R),0,sf),e.visible=v>0,!!e.visible){r.value=ew(r.value,P?0:1,R>=1?99:5,R),nw(v,M),h.position.y=o.value=M.rail,p.uniforms.slack.value=M.slack,p.uniforms.power.value=M.power,s.value=A,l.position.y=Ts+.12*(1-M.clamp),u.position.y=.16*(1-M.bolts),d.position.y=a.value=Math.max(b,M.rail+.6),d.position.z=.035;for(let I=0;I<f.length;I++)f[I].scale.x=mg(T[I],S[I],M.lids);y.material.uniforms.iris.value=M.iris,y.material.uniforms.attention.value=M.gaze,m.rotation.x=(1-M.notice)*Math.PI/2,m.visible=M.notice>0,i.lamp.value=(.25+.75*M.power)*(1-.35*r.value)}}function w(A){e.rotation.y=A?Math.PI:0,p.uniforms.facing.value=A?-1:1,b=A?tw:il}return E(0,1,!1),{update:E,faceLab:w}}var vg=2*Math.PI;function hw(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(u,d)=>{let f=u/c,g=d/c,x=Math.floor(f),m=Math.floor(g),p=(x+1)%l,_=m*l,y=(m+1)%l*l,v=f-x,b=g-m,M=h[_+x]*(1-v)+h[_+p]*v,T=h[y+x]*(1-v)+h[y+p]*v;return M*(1-b)+T*b}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),u=s(l,c),d=o(l,c);e[h]=128+u*34+d*16+i()*7,e[h+1]=128+u*52+d*30+i()*18,e[h+3]=255}let a=new Wt(e,512,512);return a.wrapS=a.wrapT=jt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=At,a.anisotropy=8,a.needsUpdate=!0,a}function uw(n){let e=hw(),t=new Ut({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Wu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${Gu}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function fw(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:u="",bevel:d=!1}={}){let f=[],g=[],x=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:f,indices:g,depth:o,color:new De(s),finish:[a,c,l/8,h],guide:t.indexOf(u)});function m(y,v){for(let b=0;b<y.length;b++){let M=y[Math.max(0,b-1)],T=y[Math.min(b+1,y.length-1)],S=T.x-M.x,E=T.y-M.y,w=.5*v/Math.hypot(S,E),A=y[b];for(let R of x){let P=o*.001-(d&&Math.abs(R)===1?7e-4:0),I=f.length/3,D=I-x.length;f.push(A.x+R*w*E,P,A.y-R*w*S),b>0&&R!==-1&&g.push(D-1,I-1,I,D-1,I,D)}}}let p=(y,v,b,M,T)=>m([new Me(y,v),new Me(b,M)],T);function _(y,v,b,M){let T=new Zo(0,-1.6,y,v,b);m(T.getPoints(Math.ceil((b-v)*32)),M)}return{line:p,arc:_,ribbon:m}}function r(){e.sort((f,g)=>f.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let f of e){let g=s.length/3;for(let x of f.vertices)s.push(x);for(let x of f.indices)l.push(g+x);for(let x=0;x<f.vertices.length/3;x++)o.push(f.color.r,f.color.g,f.color.b),a.push(...f.finish),c.push(f.guide)}let h=new $e;h.setIndex(l),h.setAttribute("position",new Pe(s,3)),h.setAttribute("color",new Pe(o,3)),h.setAttribute("finish",new Pe(a,4)),h.setAttribute("guide",new Pe(c,1)),h.computeVertexNormals();let u=new Ut({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=f=>{Object.assign(f.uniforms,n),f.vertexShader=f.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),f.fragmentShader=Wu(f.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${Gu}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new Ve(h,u);return d.receiveShadow=!0,d}return{layer:i,finish:r}}function yg(n){let e=new ft;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new De,new De,new De]}},i=new Ve(new bt(16,22).rotateX(-Math.PI/2),uw(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=fw(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),h=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=r.layer(0,6,{guide:"main"}),f=Math.PI/2+.34,g=Math.PI/2+vg-.34;s.arc(1.84,f,g,.102),o.arc(1.84,f,g,.074),a.arc(1.84,f,g,.046),a.arc(2.01,f,g,.017);for(let y=1;y<16;y++){let v=Math.PI/2+y*vg/16,b=y===1||y===15?.04:.065;h.arc(1.84,v-b,v+b,.022);for(let M of[-.042,0,.042]){let T=v+M,S=M?1.965:1.906;a.line(S*Math.cos(T),-1.6+S*Math.sin(T),1.998*Math.cos(T),-1.6+1.998*Math.sin(T),M?.01:.017)}}for(let y of[-1,1]){let v=y*.31;s.line(v,.12,v,4.95,.164),o.line(v,.12,v,4.95,.14),a.line(v,.12,v,4.95,.102),l.line(v,.12,v,4.95,.052);for(let S=0;S<8;S++){let E=.14+S*.6;h.line(v,E,v,E+.56,.027),a.line(v+y*.061,E+.565,v+y*.061,E+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=r.layer(0,6,{guide:y<0?"gate":"archive"}),M=new zn;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let T=M.getPoints(24);s.ribbon(T,.112),o.ribbon(T,.084),b.ribbon(T,.043);for(let S of[.33,-1.9])for(let E of[-1,1])b.line(y*2.64+E*.12,S,y*2.64,S-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let S of[-6,-3,0,3,9,12]){let E=y*6.95;s.line(E,S-.96,E,S+.96,.45),o.line(E,S-.93,E,S+.93,.39);for(let w=-11;w<=11;w++){let A=S+w*.08;c.line(E-.193,A,E+.193,A,.04)}}for(let S of[5.2,7.8,10.4,13]){let E=y*3.07;s.line(E,S-.81,E,S+.81,.21),o.line(E,S-.78,E,S+.78,.17),a.line(E,S-.68,E,S+.68,.09),l.line(E,S-.66,E,S+.66,.06),h.line(E,S-.64,E,S+.64,.031),a.line(E,S+.69,E,S+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let S=0;S<18;S++){let E=4.5+S*.5;a.line(y*2.745,E,y*(S%4?2.65:2.4),E,.034)}for(let S of[4,8.35,12.6]){o.line(y*3.42,S,y*4.38,S,.24);for(let E=0;E<6;E++){let w=y*(3.49+E*.15);a.line(w,S-.095,w+y*.085,S+.095,.072)}h.line(y*3.45,S-.17,y*4.36,S-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let v=-19;v<19;v++){let b=v*.4+.2;u.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(r.finish());let x=new De(3359568).multiplyScalar(.55),m=new De(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((v,b)=>t.guides.value[b].copy(v===y?m:x))}p(null);function _(y,{dawn:v,alert:b}){let M=Math.max(0,2*v-1);t.service.value=1-.86*b-.15*M,t.siren.value=b,t.sheen.value=.05+.75*M*M}return{setTarget:p,update:_}}function bg(n,e=.22){let t=n.slice(1).map(([s,o,a,c],l)=>{let[h,u,d,f]=n[l],g=s-h,x=o-u,m=Math.hypot(g,x),p=(f*d-c*a)/m;if(!(Math.abs(p)<1))throw new RangeError("Round parts "+l+" and "+(l+1)+" overlap");let _=Math.sqrt(1-p*p);return[(p*g+_*x)/m,(p*x-_*g)/m]}),i=([s,o,a,c],[l,h])=>[s+c*a*l,o+c*a*h],r=[i(n[0],t[0])];for(let s=1;s<n.length-1;s++){let[o,a,c,l]=n[s],[h,u]=[t[s-1],t[s]].map(([x,m])=>Math.atan2(l*m,l*x)),d=2*Math.PI,f=(l*(u-h)%d+d)%d;if(f>1.6*Math.PI)throw new RangeError("The line does not reach round part "+s);let g=Math.max(1,Math.ceil(f/e));for(let x=0;x<=g;x++){let m=h+l*f*x/g;r.push([o+c*Math.cos(m),a+c*Math.sin(m)])}}return r.push(i(n[n.length-1],t[t.length-1])),r}var Mt=Math.PI,{lerp:Mi,clamp:q4,smoothstep:As}=lt,dw={ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.4,0,.3],gold:[14918487,.8,.27,.2],polished:[16769192,.9,.15,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.88,.25,.45],steel:[5265510,.72,.38,.38],dark:[1581100,.45,.5,.3],void:[197896,0,.9],orange:[14964506,.05,.34,0,.3],tape:[5909528,.1,.3,.75],cream:[15325364,0,.6,0,0,.3],rubber:[1514016,0,.82],strip:[16751166,0,.4,0,0,1.6],lens:[16767392,0,.4,0,0,1.7],star:[16761980,0,.4,0,0,2],core:[16770752,0,.4,0,0,2.8],rust:[11887164,.1,.5,.3],clay:[14262123,.1,.5,.3],sea:[3112614,.1,.34,.2],ice:[14216428,.05,.4,.2],sand:[14859652,.1,.45,.2],dusk:[10119756,.1,.45,.2]};function _g(n,e,t){let{ctx:i,cell:r,text:s}=n;r("title",0,0,1024,170,(o,a)=>{i.fillStyle="#071427",i.fillRect(0,0,o,a),i.strokeStyle="#b98144",i.lineWidth=3,i.strokeRect(9,9,o-18,a-18),s(e,o/2,a*.39,58,"#f5e6c8",600,5),s(t,o/2,a*.75,27,"#a9d6e2",600,3)})}function Mg(n,e,t){n.block("dark",0,1.48,.17,2.82,2.96,.34,.03,{shade:.5}),n.block("dark",0,.12,.52,2.6,.24,1,.03,{shade:.3}),n.block("bronze",0,.215,.55,2.71,.035,1.05,.008),n.block("navy",0,.435,.555,2.72,.4,1.04,.03,{shade:.75}),n.block("steel",0,.7,.575,2.84,.11,1.12,.025),n.block("gold",0,.757,.575,2.83,.012,1.11,.004),n.block("dark",0,.762,.57,2.79,.01,1.07,0),n.block("strip",0,.64,1.09,2.5,.012,.012,0,{lamp:0}),n.block("gold",0,.43,1.08,1.9,.33,.03,.01),e.add("sign",new bt(1.84,.3055),{at:[0,.43,1.0965]}),Es(e,...t.title),n.plate("navy",[[.34,2.6],[.34,2.94],[.8,2.94],[1,2.86],[1,2.72],[.9,2.6]],2.84,.014,{plane:"zy"}),n.block("gold",0,2.735,1.004,2.72,.014,.012,0),n.block("gold",0,2.845,1.004,2.72,.014,.012,0);for(let i=-2;i<=2;i++)n.block("strip",i*.53,2.79,1.004,.4,.02,.012,0,{lamp:0});n.block("lens",0,2.598,.66,1.7,.012,.06,0,{lamp:0}),n.both(()=>{n.block("steel",1.31,1.68,.52,.19,1.86,.46,.03,{shade:.7}),n.block("gold",1.216,1.68,.72,.012,1.8,.05,0),n.block("gold",1.31,1.68,.752,.14,1.74,.02,.005),n.block("navy",1.31,1.68,.76,.112,1.7,.02,.004),n.block("strip",1.31,1.68,.771,.008,.62,.008,0,{lamp:0});for(let i of[1.34,2.02])n.block("gold",1.31,i,.772,.05,.014,.012,0);for(let i of[.94,2.42])n.plate("gold",of(.045),.012,.004,{at:[1.31,i,.775]});for(let i=-2;i<=2;i++)n.block("void",1.13,.43+i*.05,1.077,.22,.02,.01,0)})}var of=(n,e=.765)=>Ye(0,16,16).slice(0,-1).map(t=>{let i=t*Mt/8,r=n*(t%2?e:1);return[r*Math.cos(i),r*Math.sin(i)]});function pw(n,e,t){n.bake=(v,b)=>{let M=As(v.z,.42,.74);return[(.35+.65*As(v.y,.1,1.1))*Mi(.62,1,M)*(.7+.3*As(b.y,-1,.2)),As(v.y,.5,.8)]},Mg(n,e,t);let[i,r,s]=[1.14,.795,2.36];n.block("orange",0,(r+s)/2,.44,2*i,s-r,.13,.03);let o=[[-i,r],[i,r],[i,s],[-i,s],[-i,r],[i,r]];n.beam(o.slice(0,5),[[0,.5,"orange"],[0,.56,"orange"],[-.012,.572,"orange"],[-.06,.572,"orange"],[-.066,.56,"orange"],[-.066,.5]]);for(let v of[-1,1])for(let b of[r+.033,s-.033])n.lathe("rubber",[[.052,0],[.052,.014],[.044,.02]],16,{at:[v*(i-.033),b,.568],axis:[0,0,1]}),n.lathe("silver",[[.03,0],[.03,.026],[.024,.03],[0,.03]],6,{at:[v*(i-.033),b,.568],axis:[0,0,1]});n.block("navy",0,1.83,.51,2.14,.92,.04,.006),n.block("ivory",0,1.085,.525,2.14,.5,.05,.008),n.block("gold",0,1.342,.53,2.14,.012,.056,0);let a=[[-.5,1.8,.272],[.5,1.8,.19]],c=[[...a[0],1],[-.82,1.13,.042,1],[-.5,1.116,.036,-1],[-.23,1.065,.095,-1],[0,1.062,.1,-1],[.23,1.061,.095,-1],[.47,1.14,.02,1],[.82,1.13,.042,1],[...a[1],1]],l=bg(c);n.beam(l,[[.0025,.625,"tape"],[.0025,.69,"tape"],[-.0025,.69,"tape"],[-.0025,.625,"tape"],[.0025,.625]]);for(let[v,[b,M,T]]of a.entries()){let S=(E,w,A,R=40,P)=>n.lathe(w,A,R,{at:[b,M,E],axis:[0,0,1],...P});n.axle=v+1,S(.6,"silver",[[.372,0],[.378,.003],[.372,.008],[0,.008]],56,{shade:.6}),S(.612,"tape",[[T,0],[T,.072],[T-.004,.075]],48);for(let[E,w,A]of[[1,.84,.9],[.84,.8,.55],[.8,.62,.85],[.62,.585,.5],[.585,0,.8]]){let R=Math.max(.09,Mi(.09,T-.004,w)),P=Mi(.09,T-.004,E);P>R&&S(.687,"tape",[[P,0],[R,0]],48,{shade:A})}S(.7,"silver",[[.378,-.004],[.38,0],[.376,.005],[.333,.005],[.33,0]],56),S(.7,"silver",[[.125,0],[.123,.005],[.05,.005]],32);for(let E=0;E<3;E++){let w=(P,I)=>{let D=Mi(.112,.338,P),N=I*(.17+.8*(1-P)**4+.42*P**5);return[D*Math.cos(N),D*Math.sin(N)]},A=[...Ye(0,1,9).map(P=>w(P,-1)),...Ye(1,0,9).map(P=>w(P,1))];n.plate("silver",A,.006,0,{at:[b,M,.7015],spin:[0,0,E*2*Mt/3+.4+v]});let R=E*2*Mt/3+.4+v;n.bolt("gold",[b+.088*Math.cos(R),M+.088*Math.sin(R),.705],.011,.006,[0,0,1])}S(.7,"gold",[[.062,0],[.062,.02],[.056,.026],[.03,.026]],28),S(.72,"dark",[[.032,0],[.032,.022],[.026,.028],[0,.028]],20);for(let E=0;E<3;E++){let w=E*2*Mt/3+v;n.block("gold",b+.036*Math.cos(w),M+.036*Math.sin(w),.732,.05,.017,.016,.004,{spin:[0,0,w]})}n.axle=0}for(let[v,[b,M,T]]of[[3,c[1]],[4,c[2]],[6,c[7]],[5,[.47,1.0695,.0485]]]){n.lathe("gold",[[T+.016,0],[T+.016,.012],[T+.008,.018]],22,{at:[b,M,.55],axis:[0,0,1]}),n.axle=v;let S=v===5;n.lathe(S?"rubber":"silver",[[T-.0015,.06],[T-.0015,.146]],24,{at:[b,M,.55],axis:[0,0,1]}),n.lathe("gold",[[T+.013,.142],[T+.013,.148],[T+.006,.154],[T*.45,.154]],24,{at:[b,M,.55],axis:[0,0,1]}),n.lathe("dark",[[T*.5,.15],[0,.15]],14,{at:[b,M,.55],axis:[0,0,1]});for(let E=0;E<3;E++)n.lathe("void",[[T*.16,0],[0,0]],8,{at:[b+T*.72*Math.cos(E*2.0944),M+T*.72*Math.sin(E*2.0944),.7045],axis:[0,0,1]});n.axle=0}n.plate("steel",[[-.52,1.1],[-.48,1.1],[-.475,.97],[-.525,.97]],.014,.003,{at:[0,0,.588]}),n.lathe("gold",[[.034,0],[.034,.02],[.026,.028],[0,.028]],18,{at:[-.5,.965,.57],axis:[0,0,1]}),n.rod("silver",[.47,1.14,.55],[.47,1.14,.72],.0185,16),n.lathe("gold",[[.034,0],[.034,.012],[.024,.02]],18,{at:[.47,1.14,.55],axis:[0,0,1]});for(let[v,[b,M,T]]of c.slice(3,6).entries()){let S=Ye(Mt/2+.62,Mt/2-.62,8).map(E=>[b+(T-.0025)*Math.cos(E),M+(T-.0025)*Math.sin(E)]);n.plate("steel",[...S,[b+.058,1.03],[b-.058,1.03]],.14,.003,{at:[0,0,.62]}),n.plate("silver",[...S.map(([E,w])=>[Mi(b,E,.8),w-.012]),[b+.042,1.042],[b-.042,1.042]],.012,.003,{at:[0,0,.694]}),n.block("void",b,M+T-.02,.701,.004,.028,.004,0),n.bolt("gold",[b,1.057,.7],.009,.005,[0,0,1]),n.hose("rubber",[[b,1.03,.62],[b,1,.63],[b+.02,.975,.6],[b+.03,.965,.55]],.007,{steps:8,sides:5}),v<2&&n.block("gold",b+.115,1.07,.6,.012,.09,.1,.003)}for(let v=0;v<5;v++){let b=(v-2)*.125,M=v===2?.012:0;n.block("void",b,.885,.551,.112,.078,.006,0),n.block(v===4?"orange":"cream",b,.885,.574-M,.1,.066,.046,.01,{shade:.75});let T=.5985-M,S=(w,A=0)=>n.plate("dark",w.map(([R,P])=>[b+A+R,.885+P]),.003,0,{at:[0,0,T]}),E=w=>[[-w*.009,-.014],[w*.013,0],[-w*.009,.014]];v===0&&(S(E(-1),-.01),S(E(-1),.012)),v===1&&S([[-.012,-.012],[.012,-.012],[.012,.012],[-.012,.012]]),v===2&&S(E(1)),v===3&&(S(E(1),-.012),S(E(1),.01)),v===4&&S(Ye(0,2*Mt,12).slice(0,-1).map(w=>[.012*Math.cos(w),.012*Math.sin(w)]))}n.block("gold",-.78,.915,.556,.3,.17,.016,.006),n.block("void",-.78,.915,.56,.276,.146,.014,0),n.block("cream",-.78,.915,.562,.264,.134,.012,0,{shade:.8});for(let v=0;v<=10;v++){let b=Mi(2.35,.79,v/10),M=.118;n.block(v>7?"orange":"dark",-.78+M*Math.cos(b),.856+M*Math.sin(b),.569,v>7?.007:.003,v%5?.012:.02,.002,0,{spin:[0,0,b-Mt/2]})}n.rod("void",[-.78,.856,.571],[-.838,.958,.571],.0018,4),e.block("glass",-.78,.915,.575,.27,.14,.004,0,{lamp:.05}),n.lathe("gold",[[.075,0],[.075,.008],[.066,.014]],28,{at:[.8,.915,.55],axis:[0,0,1]}),n.lathe("dark",[[.056,.01],[.054,.04],[.046,.05],[0,.05]],14,{at:[.8,.915,.55],axis:[0,0,1]}),n.block("cream",.8+.019,.915+.024,.601,.006,.05,.004,0,{spin:[0,0,-.66]});let[h,u]=[[1.352,1.356,1.372,1.42,1.6,1.85,2.1,2.22,2.278],[.572,.66,.74,.774,.79,.796,.778,.715,.585]].map(v=>Gr(Ye(0,1,8),v)),d=v=>[h(v),u(v)],f=Ye(0,1,16);e.patch("glass",(v,b)=>{let[M,T]=d(b);return[v,M,T]},Ye(-1.05,1.05,1),f,{lamp:.035});for(let v of[-1.05,1.05])e.patch("glass",(b,M)=>{let[T,S]=d(b);return[v,T,Mi(.545,S,M)]},f,1,{flip:v<0,lamp:.05}),n.hose("gold",f.map(b=>{let[M,T]=d(b);return[v,M,T]}),.011,{steps:26,sides:6});n.rod("gold",[-1.05,1.352,.572],[1.05,1.352,.572],.013,8),n.rod("bronze",[-1.05,2.278,.56],[1.05,2.278,.56],.017,8);for(let v of[-.78,0,.78])n.block("gold",v,2.278,.562,.12,.05,.044,.01);for(let v of[-.66,.66]){n.block("steel",v,1.275,.557,.085,.075,.014,.004),n.block("gold",v,1.287,.578,.062,.034,.03,.008),n.plate("ivory",[[-.022,0],[.022,0],[.03,-.052],[.02,-.064],[-.02,-.064],[-.03,-.052]],.014,.004,{at:[v,1.28,.6],spin:[.24,0,0]}),n.hose("silver",[[v-.024,1.289,.594],[v-.024,1.332,.594],[v,1.344,.59],[v+.024,1.332,.594],[v+.024,1.289,.594]],.0045,{steps:14,sides:5}),n.rod("bronze",[v-.04,1.287,.592],[v+.04,1.287,.592],.008,8);for(let b of[-.03,.03])n.bolt("silver",[v+b,1.251,.564],.007,.004,[0,0,1])}let g=Gr(Ye(0,1,6),[1.236,1.3,1.343,1.349,1.366,1.42,1.512]),x=Gr(Ye(0,1,6),[.5535,.5545,.576,.66,.744,.7765,.786]),m=v=>(b,M)=>[Mi(-.25,.25,b),g(M)-.7*v*As(M,.2,.4)*(1-As(M,.6,.8)),x(M)+v],p=[0,1/6,.26,.32,.4,.5,.58,.64,.7,.77,5/6,1];n.patch("orange",m(.002),1,p,{flip:!0}),e.patch("sign",(v,b)=>[Mi(-.242,.242,v),Mi(1.418,1.5085,b),Mi(.7795,.7893,b)],1,1,{flip:!0,uv:(v,b)=>[Mi(t.seal[0],t.seal[2],v),Mi(t.seal[1],t.seal[3],b)]}),n.hose("silver",[[.25,1.44,.784],[.3,1.405,.79],[.33,1.33,.74],[.322,1.25,.62],[.31,1.235,.575]],.0025,{steps:12,sides:4}),n.lathe("bronze",[[.024,-.004],[.026,0],[.024,.004],[0,.004]],16,{at:[.31,1.215,.572],axis:[.1,.1,1]}),n.lathe("bronze",[[.016,.004],[.014,.007],[.011,.004]],14,{at:[.31,1.215,.572],axis:[.1,.1,1]});let _=.772,y=[[-.72,.93],[-.53,.985]];n.hose("steel",[[-.72,_+.035,.93],[-.755,_+.03,.83],[-.7,_+.026,.73],[-.58,_+.026,.725],[-.495,_+.03,.81],[-.5,_+.035,.93],[-.53,_+.035,.985]],.007,{steps:26,sides:5}),n.hose("rubber",[[-.745,_+.032,.79],[-.7,_+.028,.728],[-.58,_+.028,.723],[-.51,_+.032,.77]],.0125,{steps:14,sides:6});for(let[v,b]of y)n.lathe("rubber",[[.034,0],[.052,.004],[.055,.014],[.048,.022]],20,{at:[v,_-.004,b]}),n.lathe("cream",[[.05,.02],[.05,.034],[.04,.044],[0,.046]],20,{at:[v,_-.004,b],shade:.7}),n.lathe("gold",[[.022,.044],[.02,.049],[0,.049]],14,{at:[v,_-.004,b]});n.hose("rubber",[[-.53,_+.008,1.03],[-.45,_,1.05],[-.36,_,.95],[-.42,_,.84],[-.3,_,.76],[-.2,_+.002,.7],[-.13,_+.03,.62],[-.13,.82,.582]],.0042,{steps:40,sides:4}),n.lathe("gold",[[.011,0],[.011,.02],[.006,.026]],10,{at:[-.13,.82,.572],axis:[0,0,1]}),n.bake=null}function mw(n,e,t=.0085){let i=2*Mt/n;return Ye(0,n,n).slice(0,-1).flatMap(r=>[[-.34,-t],[-.15,t*.8],[.15,t*.8],[.34,-t]].map(([s,o])=>[(e+o)*Math.cos((r+s)*i),(e+o)*Math.sin((r+s)*i)]))}var Pt=1.53,pr=.8,Rs=[{r:.25,z:.725,size:.03,speed:.65,phase:.95,bands:["rust","clay","rust","clay","rust"]},{r:.37,z:.69,size:.046,speed:.39,phase:2.45,bands:["ice","sea","sea","sea","ice"],moon:.078},{r:.49,z:.655,size:.038,speed:.21,phase:5.6,bands:["ice","dusk","clay","dusk","rust"]},{r:.605,z:.62,size:.06,speed:.13,phase:4.05,bands:["dusk","sand","ivory","dusk","sand","ivory","dusk"],ring:!0}],wa=[{teeth:40,r:.17},{teeth:16,r:.068,at:3.7},{teeth:24,r:.102,at:5.95}];for(let n of wa){let e=n.at?wa[0].r+n.r:0;n.x=e*Math.cos(n.at||0),n.y=Pt+e*Math.sin(n.at||0)}function gw(n,e,t){n.bake=(a,c)=>{let l=Math.hypot(a.x,a.y-Pt);return[(.35+.65*As(a.y,.1,1))*(l<.8&&a.z<.6?.62:1)*(.7+.3*As(c.y,-1,.2)),a.y<.6?0:1]},Mg(n,e,t),n.block("navy",0,1.6,.46,2.36,1.68,.08,.01);let i=(a,c,l,h,u)=>n.lathe(c,l,h,{at:[0,Pt,a],axis:[0,0,1],...u}),r=[[-1.13,.82],[1.13,.82],[1.13,2.4],[-1.13,2.4],[-1.13,.82]];n.beam(r,[[0,.5,"gold"],[-.004,.512,"gold"],[-.018,.512,"gold"],[-.022,.5]]);for(let a of[-1,1])for(let c of[.94,2.28])n.plate("gold",of(.075),.014,.004,{at:[a,c,.505]}),n.plate("navy",of(.05),.012,.002,{at:[a,c,.511],spin:[0,0,Mt/8]}),n.bolt("polished",[a,c,.516],.012,.006,[0,0,1]);e.add("ink",new bt(2.4,.5).rotateX(-Mt/2),{at:[0,.7685,.85]}),Es(e,...t.laps),i(.5,"navy",[[.7,.02],[.4,.012],[0,.008]],64),i(.5,"ivory",[[.765,.023],[.7,.023]],72),i(.5,"gold",[[.704,.022],[.7,.029],[.696,.022]],72),i(.5,"gold",[[.812,0],[.812,.035],[.803,.052],[.786,.056],[.77,.046],[.764,.022]],72),i(.5,"bronze",[[.84,0],[.834,.014],[.81,.018]],72);for(let a=0;a<16;a++)n.bolt("polished",[.823*Math.sin((a+.5)*Mt/8),Pt+.823*Math.cos((a+.5)*Mt/8),.516],.008,.005,[0,0,1]);e.add("ink",new $i(.764,64),{at:[0,Pt,.5265]}),Es(e,...t.dial),wa.forEach((a,c)=>{n.axle=Rs.length+1+c,n.plate(c?"bronze":"gold",mw(a.teeth,a.r),.02,0,{at:[a.x,a.y,.553]}),n.lathe(c?"gold":"bronze",[[a.r*.78,0],[a.r*.76,.004],[a.r*.5,.004],[a.r*.48,0]],32,{at:[a.x,a.y,.563],axis:[0,0,1]});for(let l=0;l<5;l++)n.lathe("void",[[a.r*.1,0],[0,0]],10,{at:[a.x+a.r*.63*Math.cos(l*1.2566),a.y+a.r*.63*Math.sin(l*1.2566),.5675],axis:[0,0,1]});n.axle=0,c&&n.lathe("polished",[[a.r*.26,0],[a.r*.26,.012],[a.r*.16,.02],[0,.02]],14,{at:[a.x,a.y,.56],axis:[0,0,1]})}),i(.56,"gold",[[.052,0],[.052,.035],[.044,.042],[.03,.044],[.03,.2]],24),Rs.forEach(({r:a,z:c,size:l,bands:h,moon:u,ring:d},f)=>{n.axle=f+1,n.lathe("gold",[[.042,-.012],[.046,-.008],[.046,.008],[.042,.012],[.03,.012]],24,{at:[0,Pt,c],axis:[0,0,1]}),n.hose("gold",[[.03,Pt,c],[a*.5,Pt,c],[a-.035,Pt,c],[a-.008,Pt,c+.012],[a,Pt,c+.04],[a,Pt,pr-l*.8]],.0052,{steps:18,sides:6}),n.rod("bronze",[-.03,Pt,c],[-.13-.02*f,Pt,c],.0042,6),n.lathe("polished",[[0,-.018],[.015,-.016],[.019,0],[.015,.016],[0,.018]],12,{at:[-.13-.02*f,Pt,c],axis:[1,0,0]});let g=new k(.36,.9,.24).normalize(),x=new k(0,0,1).cross(g).normalize(),m=g.clone().cross(x),p=(_,y,v,b)=>{let M=(T,S)=>x.clone().multiplyScalar(Math.cos(T)*Math.cos(S)).addScaledVector(m,Math.sin(T)*Math.cos(S)).addScaledVector(g,Math.sin(S)).toArray();v.forEach((T,S)=>{let E=w=>-Mt/2+Mt*(S+w)/v.length;n.patch(T,(w,A)=>M(w,E(A)).map((R,P)=>_[P]+y*R),Ye(0,2*Mt,b),v.length>5?2:3,{normal:(w,A)=>M(w,E(A)),flip:!0,shade:.16,uv:(w,A)=>[w*y,3*y*E(A)]})})};p([a,Pt,pr],l,h,26),u&&(p([a+u*.8,Pt+u*.6,pr],.011,["ice"],12),n.hose("bronze",[[a+l*.7,Pt+l*.55,pr],[a+u*.8,Pt+u*.6,pr]],.0022,{steps:2,sides:4})),d&&n.lathe("sand",[[l*1.34,0],[l*1.6,.0012],[l*1.62,0],[l*1.6,-.0012],[l*1.34,0]],48,{at:[a,Pt,pr],axis:g.toArray(),shade:.5}),d&&n.lathe("gold",[[l*1.68,-.001],[l*1.8,0],[l*1.68,.001]],48,{at:[a,Pt,pr],axis:g.toArray(),shade:.5}),n.axle=0}),n.plate("gold",of(.125,.56),.008,.002,{at:[0,Pt,.752]}),i(.755,"gold",[[.05,0],[.062,.012],[.066,.03],[.06,.034]],28);let s=(a,c)=>[Math.cos(a)*Math.cos(c),Math.sin(a)*Math.cos(c),Math.sin(c)];for(let[a,c,l]of[["star",-.5,1.05],["core",1.05,Mt/2]])n.patch(a,(h,u)=>s(h,u).map((d,f)=>.055*d+[0,Pt,pr][f]),Ye(0,2*Mt,28),Ye(c,l,5),{normal:s,flip:!0,lamp:0});for(let a=0;a<4;a++){let c=a*Mt/4+Mt/8;n.hose("bronze",Ye(-.45,Mt+.45,12).map(l=>s(c,l).map((h,u)=>.0625*h+[0,Pt,pr][u])),.0024,{steps:18,sides:4,shade:.7})}i(pr+.06,"polished",[[.012,0],[.011,.005],[0,.008]],12),n.block("steel",.86,.885,.56,.2,.16,.16,.016),n.block("gold",.86,.885,.642,.16,.12,.008,.003),n.lathe("gold",[[.04,0],[.04,.016],[.03,.026],[.016,.026],[.016,.05]],20,{at:[.86,.885,.644],axis:[0,0,1]}),n.plate("bronze",[[-.018,-.02],[.018,-.02],[.013,.1],[-.013,.1]],.012,.003,{at:[.86,.885,.69],spin:[0,0,.7]});let o=[.86-.09*Math.sin(.7),.885+.09*Math.cos(.7),.694];n.lathe("polished",[[.008,0],[.012,.01],[.021,.028],[.022,.044],[.015,.058],[0,.062]],16,{at:o,axis:[0,0,1]}),n.rod("gold",[.78,.915,.56],[.56,.985,.535],.013,10),n.bake=null}function xw(n){let{ctx:e,cell:t}=n,i=512/.764;t("dial",0,176,1024,1024,r=>{e.translate(r/2,r/2);let s=(a,c,l,h=0,u=2*Mt,d=0,f=0)=>{e.lineWidth=c,e.strokeStyle=l,e.beginPath(),e.arc(d,f,a*i,h,u),e.stroke()};for(let a=0;a<260;a++){let c=a*2.399963,l=462*Math.sqrt((a+1)/260);e.fillStyle=a%4?"#7fa9c890":"#ffe0ae",e.beginPath(),e.arc(l*Math.cos(c),l*Math.sin(c),a%11===0?2.7:1.4,0,2*Mt),e.fill()}e.lineWidth=1.6,e.strokeStyle="#6f93b455";for(let a=0;a<24;a++)e.beginPath(),e.moveTo(0,-150),e.lineTo(0,-462),e.stroke(),e.rotate(Mt/12);for(let{r:a}of Rs)s(a,7,"#0106104d"),s(a,3,"#d9a05e");let o=Rs[2].r;s(o,19,"#04080fb0"),s(o,16,"#7d5028");for(let a=0;a<6;a++){let c=a*1.9,l=1.6;for(let h=0;h<5;h++){let u=c+h*1.2566,d=u+1.2566-.05-.09*((a*3+h*2)%5)/5;s(o+(a-2.5)*.0035,a%3?1.3:1.9,a%2?"#fff0cc":"#e9b878",u,d,l*Math.cos(c),l*Math.sin(c))}}for(let a=0;a<120;a++){let c=a%10===0;e.lineWidth=c?4:2,e.strokeStyle="#4a3017",e.beginPath(),e.moveTo(0,-.758*i),e.lineTo(0,-(c?.712:a%5?.738:.728)*i),e.stroke(),e.rotate(Mt/60)}})}function vw({ctx:n,cell:e}){e("laps",0,1204,1024,213,(t,i)=>{n.lineCap="round",n.strokeStyle="#b4b6b407";for(let r=54;r>4;r-=5)n.lineWidth=r,n.beginPath(),n.ellipse(t/2,-4,466,172,0,0,Mt),n.stroke();for(let r=0;r<6;r++)for(let s=0;s<4;s++){let o=.04+s*.78+.16*Math.sin(5*r+s),a=o+.74-.22*((r*5+s*3)%7)/7,c=t/2+5*Math.sin(2.1*r),l=455+4.5*r+3*Math.sin(1.7*r),h=158+6*r+4*Math.sin(2.6*r);n.lineWidth=1.2+.7*((r+s)%3===0),n.strokeStyle=["#c9cdd258","#e8dcc478","#9aa3ad40"][(r+2*s)%3],n.beginPath(),n.ellipse(c,-4,l,h,0,o,a),n.stroke()}})}function wg(n){let e=Qc(dw),t=Qc({glass:[1192015,.2,.06],ink:[16777215,.1,.5,0,1],sign:[16777215,0,.6,0,1,.5]}),i=[];function r(_,y,v,b,M,T){let S=new ft;S.name=y,S.position.set(_*7.96,0,-1),S.rotation.y=-_*Mt/2,S.updateMatrixWorld(),n.add(S);let E=tl(e),w=tl(t);v(E,w,b.art);let A={value:M.map(([I,D])=>new Ze(I,D,1,0))},R={lampAt:{value:S.localToWorld(new k(...T.at))},lampTint:{value:new De(...T.tint)},lampCone:{value:new Me(1,T.soft)}};i.push({now:R.lampTint.value,full:R.lampTint.value.clone()});let P=E.take(el(e,{...R,turns:A},{turns:M.length}),y);return P.customDepthMaterial=sg({turns:A},M.length),S.add(P,w.take(el(t,R,{overlay:b.print()}),y+" glass and labels")),(I,D)=>{A.value[I].z=Math.cos(D),A.value[I].w=Math.sin(D)}}let s=Ku(1024,400);_g(s,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),s.cell("seal",0,180,1024,200,(_,y)=>{let{ctx:v,text:b}=s;v.fillStyle="#f7e6c2",v.fillRect(16,14,_-32,y-28),v.strokeStyle="#3a1c0c",v.lineWidth=5,v.strokeRect(28,26,_-56,y-52),b("FLIGHT RECORDER",_/2,y*.36,70,"#1b2430",700,5),b("DO NOT OPEN   /   FR\u201301",_/2,y*.7,43,"#7d2c0c",700,4)});let a=r(-1,"Flight recorder",pw,s,[[-.5,1.8],[.5,1.8],[-.82,1.13],[-.5,1.116],[.47,1.0695],[.82,1.13]],{at:[0,2.42,1.35],tint:[2.6,2.2,1.65],soft:.3}),c=Ku(1024,1420);_g(c,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL"),xw(c),vw(c);let l=[...Rs.map(()=>[0,Pt]),...wa.map(_=>[_.x,_.y])],h=r(1,"Planetary orrery",gw,c,l,{at:[0,Pt,.87],tint:[.95,.77,.52],soft:.04}),u=.05,d=[.272,.19,.042,-.036,-.0485,.042],f=wa[0].teeth,{slot:g,paint:x}=e,m=["strip","star","core","lens"].map(_=>({p:x[g[_]],full:x[g[_]].w}));function p(_,y){let{alert:v=0}=y??{};d.forEach((b,M)=>a(M,_*u/b)),Rs.forEach((b,M)=>h(M,b.phase+b.speed*_)),wa.forEach((b,M)=>{let T=_*.2;if(!M)return h(Rs.length,T);let S=2*Mt/b.teeth;h(Rs.length+M,b.at+Mt+S*(b.at*f/(2*Mt)+.5)-T*f/b.teeth)});for(let{now:b,full:M}of i)b.copy(M).multiplyScalar(1-.5*v);for(let{p:b,full:M}of m)b.w=M*(1-.55*v)}return p(0),{update:p}}var yw={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function Eg(n,e=!1){return e?{dawn:0,alert:1}:{dawn:yw[n]??.5,alert:n==="outcome"?.3:0}}function Sg(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=Eg(o,a),h=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function r(s,o){let a=Eg(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var Aa=Math.PI*2,{clamp:ol}=lt,Yt=(n,e,t)=>{let i=ol((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function Up(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,h,u]=[n[c-1],n[c],n[c+1]],d=1/(h[0]-l[0]),f=1/(u[0]-h[0]),g=2*(d+f)-d*o[c-1];o[c]=f/g,a[c]=(3*((h[s]-l[s])*d*d+(u[s]-h[s])*f*f)-d*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function Tg({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],h=ol((t-a[0])/l,0,1),u=1-h;for(let d=0;d<3;d++){let f=a[d+1],g=c[d+1],x=e[o][d]*l,m=e[o+1][d]*l;i.setComponent(d,f+h*h*(3-2*h)*(g-f)+h*u*(u*x-h*m)),r&&r.setComponent(d,(6*h*u*(g-f)+u*(1-3*h)*x+h*(3*h-2)*m)/l)}}var Ea=[-14,3.5,-23.8],Sa=8.4,Ag=9.75,bw=Up([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10,6,-15.7],[3.8,-5.4,5.95,-13.1],[4.45,-.4,5.35,-10.6],[5.15,3,3.75,-6.9],[5.78,3.5,2.8,-3],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.5,-2.85,2.4,-1.75],[7.97,-1.95,2.45,-3.8],[Sa,-.1,1.85,-3.75],[8.8,.1,1.7,-2.9]],[0,.8,1.6],[0,0,1.6]),_w=n=>{let e=ol(3.55*n-.4,.8,2.65);return{girth:e,open:Yt(1.2,2.65,e)}};function sl({girth:n,open:e},t,i,r,s){let o=Math.max(0,i),a=.6+.52*e,c=n*(1.12-.24*i),l=.16+2.6*a*o**1.6,h=r/Math.hypot(c,l);return s.set(t*(.3+n*i*(1.12-.12*i)+h*l),1.64+.16*i+a*o**2.6-h*c,-3+.5*i)}function Mw(n,e,t){let{x:i,y:r,z:s}=t,o=(1-e)**2,a=2*e*(1-e),c=e*e;return t.set(o*i+a*(.7*i+n*.09)+c*n*.3,o*r+a*(.35*r+1.24)+c*1.9,o*s+a*(.7*s-.87)-c*2.9)}function ww(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function Rg(n,e=1/0){let t=n.length,i=_w(e),r=W=>t>1?W/(t-1):0,s=n.map((W,H)=>H).sort((W,H)=>n[H].feather-n[W].feather||n[W].t-n[H].t||n[W].sign-n[H].sign),o=[],a=0;s.forEach((W,H)=>{if(H){let te=n[s[H-1]],$=n[W];te.feather!==$.feather?a+=2:te.t!==$.t?a+=1.15:a+=.42}o.push(a)});let c=o.map(W=>11+2.9*W/Math.max(1,a)),l=ww(),h=l.map((W,H)=>H),u=s.map(W=>{let H=n[W].sign,te=h.findIndex($=>l[$][0]*H>0);return te<0&&(te=0),l[h.length?h.splice(te,1)[0]:0]}),d=W=>W*2.399963,f=s.map((W,H)=>.08+1.05*(H*.618034%1)),g=new k,x=new k,m=new k,p=new k,_=new k,y=new k,v=new k,b=(W,H)=>(1-r(W))*.85*Yt(3.9,7,H);function M(W,H,te){let $=H-b(W,H);Tg(bw,$,g,x),x.normalize(),m.set(-x.z,0,x.x).normalize(),p.crossVectors(m,x);let j=Yt(2.75,4.75,H),ge=.98;y.set(0,1,0).lerp(x,j).normalize(),_.set(.825,0,-.565).multiplyScalar(1-j).addScaledVector(m,j*Math.cos(ge)).addScaledVector(p,-j*Math.sin(ge)),_.addScaledVector(y,-_.dot(y)).normalize(),v.crossVectors(_,y);let[Ee,ye]=u[W],Re=Math.abs(Ee)/2.86,Fe=Re*(.2+.5*Math.sin(Aa*.74*H-1.15*Re+1)),U=.92*Ee*Math.cos(Fe),K=.92*Math.abs(Ee)*Math.sin(Fe),q=.62-.3*Yt(5.2,6.3,$)+.2*Yt(7,7.6,$)-.36*Yt(7.7,Sa,$),Q=d(W)+1.5*$,Y=.35+.65*(W*.7548777%1),re=.1*Math.sin(Aa*(1.05*$+W*.381966%1))*(1-Yt(7.7,Sa,$)),ne=q*Y*Math.cos(Q),oe=.72*q*Y*Math.sin(Q)+re,ue=Yt(3.9,5.5,H),xe=1-ue;te.copy(g).addScaledVector(_,U*xe).addScaledVector(y,(ye+K*(1-j))*xe).addScaledVector(v,K*j*xe).addScaledVector(m,ne*ue).addScaledVector(p,oe*ue);let L=f[W],C=Yt(L,2.7,H);if(C<1){let G=Math.sin(Math.PI*C)*(1.1+1.5*(W*.381966%1)),J=d(W)+2.2*C;te.x=Ea[0]+(te.x-Ea[0])*C+G*Math.cos(J),te.y=Ea[1]+(te.y-Ea[1])*C+G*Math.abs(Math.sin(J)),te.z=Ea[2]+(te.z-Ea[2])*C}return te}let T=new k,S=new k,E=new k,w={[-1]:0,1:0},A=[],R=[],P=[],I=[],D=[],N=[],O=.022,F=s.map(W=>w[n[W].sign]++);s.forEach((W,H)=>{let te=Sa-1,$=Sa+4;for(let xe=0;xe<40;xe++){let L=(te+$)/2;L-b(H,L)<Sa?te=L:$=L}let j=te,ge=c[H],{x:Ee,y:ye,z:Re,sign:Fe}=n[W],U=(F[H]+.7)/w[Fe],K=F[H]%2?-.075:.075,q=i.open*K*U+(1-i.open)*.125*(F[H]%3-1),Q=Math.max(j+.5,Ag-.35*U),Y=ge-.85-.4*U;A.push({sign:Fe,w:U,aside:q,there:Q}),R.push(j),P.push(Q),I.push(Y);let re=.004,ne=xe=>sl(i,Fe,U*xe,q*xe,E).toArray();M(H,j-re,T),M(H,j+re,S);let oe=S.clone().sub(T).divideScalar(2*re).toArray();M(H,j,T),sl(i,Fe,U+O,q,S);let ue=S.sub(sl(i,Fe,U,q,E)).toArray();D.push(Up([[j,...T.toArray()],[j+.42*(Q-j),...ne(.4)],[j+.7*(Q-j),...ne(.78)],[Q,...ne(1)]],oe,ue)),sl(i,Fe,U+O*(Y-Q),q,E),N.push(Up([[Y,...E.toArray()],[Y+.58*(ge-Y),Ee-Fe*.3,ye-.12,Re-.5],[ge,Ee,ye,Re]],ue,[Fe*.42,.3,.3]))});let X=(W,H)=>Yt(P[W]-.5,P[W],H)*(1-Yt(I[W],I[W]+.45,H));function B(W,H,te){let{w:$}=A[W];return te.y+=.15*$*$*Math.sin(Aa*.6*(H-Ag)-1.2*$)*X(W,H),te}function V(W,H,te,$){let{sign:j,w:ge,aside:Ee,there:ye}=A[W];return sl(i,j,ge+O*Math.max(0,H-ye),Ee,$),Mw(j,te,B(W,H,$))}function ce(W,H,te){return H>=c[W]?te.copy(n[s[W]]):H<=R[W]?M(W,H,te):H>=P[W]&&H<=I[W]?V(W,H,0,te):(Tg(H<P[W]?D[W]:N[W],H,te),B(W,H,te))}return{count:t,order:s,touch:c,emerge:f,leave:R,arrive:P,part:I,place:ce,hold:X,plume:V,open:i.open}}var Cg=.18,Ta=[.352,-.112];function Ew(){let n=[],e=[],t=[],i=[],r=(f,[g,x,m],p,_,y)=>(n.push(...f),e.push(g,x,m-Cg*x),t.push(p,_,y),n.length/3-1),s=(...f)=>i.push(...f),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(f,g)=>{let x=o[Math.max(0,f-1)],m=o[f],p=o[Math.min(o.length-1,f+1)],_=p[g]-x[g],y=p[g+1]-x[g+1],v=Math.hypot(_,y);return Array.from({length:a},(b,M)=>{let T=Aa*(M+.5)/a,S=m[g+3]*Math.cos(T);return[m[g+2]*Math.sin(T),m[g+1]+S*_/v,m[g]-S*y/v]})},l=o.map((f,g)=>{let x=c(g,0),m=c(g,4);return x.map((p,_)=>r(p,m[_],0,g<5?1:g===5?.3:0,f[8]))});for(let f=0;f+1<l.length;f++)for(let g=0;g<a;g++){let x=(g+1)%a;s(l[f][g],l[f][x],l[f+1][g],l[f][x],l[f+1][x],l[f+1][g])}let h=r([0,.165,-.262],[0,Ta[0],Ta[1]],0,1,.7),u=null;for(let f=0;f<=10;f++){let g=f%2?.128:.106,x=p=>r([0,.165+p*(.034-.0022*f),-.262+p*(.055+.009*f)],[0,Ta[0]+p*(.05-.0052*f),Ta[1]+p*(.045+.0085*f)],-p*g,1+f/10,p<.8?.95:0),m=[x(.7),x(.86),x(1)];if(u){s(h,u[0],m[0]);for(let p=0;p<2;p++)s(u[p],u[p+1],m[p],m[p],u[p+1],m[p+1])}u=m}for(let f of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,v])=>r([f*.037,.144+v,-.262+y],[f*.0385,.334+v,-.13+y],0,1,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let x=[f*.02,.08,0];s(r(x,[f*.02,.06,-.012],0,0,.2),r(x,[f*.02,.06,.012],0,0,.2),r(x,[f*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,v,b])=>r([f*y[0],y[1],y[2]],[f*v[0],v[1],v[2]],0,0,b));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let p=12,_=[];for(let y=0;y<=p;y++){let v=y/p,b=-.12-.1*Math.sin(Math.PI*Math.min(1,v/.42)/2)+.5*Math.max(0,v-.38)**1.35,M=v>.3&&y%2?.8:1,T=.25*(1-.3*v)*(1-v**3.4)*M+.003,S=.15*Math.sin(Math.PI*(.2+.775*v))**.75+.004,E=.082*(1-.74*v*v);_.push([0,.28,1].map(w=>{let A=(.52-w)*S;return r([f*(.03+.47*v),.118+.02*(1-v)*Math.sin(Math.PI*w),b+T*w],[f*(E-.036*(2*w-.9)**2),.235-.3*v-.55*A,-.052+.25*v-.835*A],1+w,v,1-.3*v)}))}for(let y=0;y<p;y++)for(let v=0;v<2;v++)s(_[y][v],_[y+1][v],_[y][v+1],_[y+1][v],_[y+1][v+1],_[y][v+1])}let d=new $e;return d.setIndex(i),d.setAttribute("position",new Pe(n,3)),d.setAttribute("closed",new Pe(e,3)),d.setAttribute("mark",new Pe(t,3)),d}var Sw=()=>new xt({transparent:!0,depthWrite:!0,side:bn,forceSinglePass:!0,vertexShader:`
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
      vec3 still = closed;
      float fold = min(1., abs(pose.z)), crest = max(0., abs(pose.z) - 1.);
      if (mark.x < 0.) {
        float a = -.78 + 1.95 * (mark.y - 1.);
        vec2 fan = vec2(${Ta[0]}, ${Ta[1]}) - mark.x * vec2(cos(a), sin(a));
        still.yz = mix(still.yz, vec2(fan.x, fan.y - ${Cg} * fan.x), crest);
      }
      if (mark.x < .5) {
        // At rest the head turns towards the room.
        float a = sign(pose.z) * .62 * min(1., mark.y), c = cos(a), s = sin(a);
        vec2 neck = vec2(0., -.135), q = still.xz - neck;
        still.xz = neck + vec2(c * q.x + s * q.y, c * q.y - s * q.x);
      }
      p = mix(mix(p, beating, clamp(mark.x, 0., 1.)), still, fold);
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
      vec3 sun = normalize(mat3(viewMatrix) * vec3(-.55,.18,-.8));
      vec3 bay = normalize(mat3(viewMatrix) * vec3(-.35,.8,.5));
      vec3 R = reflect(-V, N);
      // Burnished metal: dark where it mirrors the deck, bright towards the
      // lamps overhead, with a hot line wherever a facet turns to the dawn.
      float sky = smoothstep(-.35, .8, dot(R, mat3(viewMatrix) * vec3(0.,1.,0.)));
      float light = .1 + .25 * max(0., dot(N, bay)) + .7 * sky * sky + 1.4 * pow(max(0., dot(R, sun)), 5.);
      float rim = pow(1. - max(0., dot(N, V)), 2.2);
      float shine = pow(max(0., dot(R, bay)), 14.);
      float tone = max(0., leaf.z);
      vec3 color = mix(vec3(.17,.034,.002), vec3(.66,.225,.016), tone) * light;
      float chord = leaf.x - 1.;
      if (chord > -.01) {
        // Barred primaries, a pale leading edge and a fine shaft per feather.
        float width = fwidth(leaf.y) * 4.6;
        float wave = abs(fract(leaf.y * 4.6 - .3 * chord) - .5);
        float bar = smoothstep(.24 - width, .24 + width, wave) * smoothstep(.12, .3, chord) * smoothstep(.12,.2,leaf.y);
        color *= 1. - .74 * bar * (1. - smoothstep(.35, .9, width));
        float edge = 1. - smoothstep(.0, .22, chord);
        color = mix(color, vec3(.62,.86,1.) * (.3 + light), edge * .5);
      }
      // Near the lit wings and clouds the metal goes dark and only its rim
      // burns, so a bird stands out by brightness against gold as well as sky.
      color = color * glow * glow + vec3(1.,.55,.16) * (1.5 * rim + .8 * shine * (.3 + tone)) * (.45 + .6 * glow);
      if (leaf.z < -.5) color = vec3(.004,.005,.012);
      gl_FragColor = vec4(color, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Cs=12;function Tw(n){let e=n*2,t=e*4+n*(Cs+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,h]of s)i.set([l,h,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=Cs;l++){l<Cs&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let h of[-1,1])i.set([h,1-l/Cs,2],o++*3)}let a=new $e;a.setIndex(r),a.setAttribute("shape",new rt(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let h=new rt(new Float32Array(t*l),l);h.setUsage(eo),a.setAttribute(c,h)}return a}var Aw=()=>new xt({transparent:!0,depthWrite:!1,side:bn,forceSinglePass:!0,blending:Js,vertexShader:`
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
        view.xy += across * shape.x * max(power.y, least * .55) * pow(shape.y, .8);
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
          // One soft wavelet runs out through the glass and is gone early.
          float ring = smoothstep(.5,.93,r) * (1. - smoothstep(.93,1.,r));
          color = vec3(1.,.5,.14) * ring * ring;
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
    }`});function Ig(n,e){let t=1,i=Rg(e,t),{order:r,touch:s,emerge:o,place:a,hold:c,plume:l}=i,{count:h}=i,u=new ft;u.name="Thirty birds",u.visible=!1,n.add(u);let d=Ew(),f=new os(new Float32Array(h*4),4);f.setUsage(eo),d.setAttribute("pose",f);let g=new Di(d,Sw(),h);g.instanceMatrix.setUsage(eo);let x=new Ve(Tw(h),Aw());g.renderOrder=2,x.renderOrder=3,g.frustumCulled=x.frustumCulled=!1,u.add(g,x);let{position:m,along:p,power:_}=x.geometry.attributes,y=new k,v=new k,b=new k,M=new k,T=new k,S=new k,E=new Oe,w=new Ct,A=new k,R=r.map(W=>{let{sign:H}=e[W],te=.34;return M.set(H*Math.cos(te),0,Math.sin(te)),S.set(-M.z,0,M.x),T.crossVectors(S,M),new Ct().setFromRotationMatrix(E.makeBasis(S,T,M.negate()))}),P=()=>r.map((W,H)=>{let{sign:te}=e[W];return M.subVectors(l(H,i.arrive[H],0,b),l(H,i.arrive[H],.05,v)).normalize(),T.set(-M.y*te,M.x*te,0).multiplyScalar(.55),T.z+=.84,S.crossVectors(M,T).normalize(),T.crossVectors(S,M),new Ct().setFromRotationMatrix(E.makeBasis(S,T,M.negate()))}),I=P();function D(W){t=W,i=Rg(e,W),{order:r,touch:s,emerge:o,place:a,hold:c,plume:l}=i,I=P()}function N(W,H){return a(W,H-.05,v),a(W,H+.05,b),M.subVectors(b,v),T.copy(v).add(b).addScaledVector(y,-2).multiplyScalar(.8/(.05*.05)),T.y+=9.8,M.lengthSq()<1e-8?w.copy(R[W]):(M.normalize(),S.crossVectors(M,T).normalize(),T.crossVectors(S,M),w.setFromRotationMatrix(E.makeBasis(S,T,M.negate())))}function O(W,H,te,$,j){for(let ge=0;ge<j;ge++)m.setXYZ(W+ge,H.x,H.y,H.z),_.setXY(W+ge,te,$)}function F(W){for(let H=0;H<h;H++){let te=s[H],$=W-te;a(H,W,y);let j=Yt(o[H],o[H]+.7,W),ge=Yt(te-.2,te+.9,W),Ee=Yt(-6.8,-11.5,y.z),ye=c(H,W),Re=(.184+.03*(H*.7548777%1))*j*(1+.75*Ee+.2*i.open*ye);N(H,W).slerp(I[H],ye).slerp(R[H],Yt(te-.42,te,W)),E.compose(y,w,A.setScalar(Re)),g.setMatrixAt(H,E);let Fe=Yt(te-.85,te-.3,W),K=(.12+.62*Yt(-.55,.35,Math.sin(Aa*(.46*W+H*.618034%1))))*(1-Fe)+.8*Fe,q=Aa*((4.5+.7*(H*.381966%1))*W+H*.7548777%1),Q=.13+.3*Fe,Y=Yt(te-.02,te+.42,W),re=Math.sin(Math.PI*ol((W-14-.35*H/h)/1.65,0,1))**2,ne=$>0?Math.exp(-3.4*$)*Yt(0,.12,$):0,oe=1.3-.46*ye,ue=oe+(1.95-oe)*Ee,xe=Yt(.38,.72,$)*(1-Yt(.95,1.6,$));f.setXYZW(H,Q+K*Math.sin(q),Q*.7+K*1.15*Math.sin(q-.95),e[r[H]].sign*(Y+xe),ue+(.88-ue)*ge+.7*ne+.75*re);let L=j*(.36+1.64*Ee-.22*ye),C=ol($/.6,0,1);O((h+H)*4,y,$>0?.8*(1-C)**3*Yt(0,.15,C):0,.03+.08*(1-(1-C)**2),4),y.y+=Re*(.1+.1*ge),O(H*4,y,L+(.15-L)*ge+.5*ne+.5*re,.1+.05*re,4);let G=h*8+H*(Cs+1)*2,J=j*(.95+1.1*Ee+.75*ye)*(1-Yt(te-.35,te+.2,W)),le=.009+.012*Ee;a(H,W+le,b);for(let Z=0;Z<=Cs;Z++){a(H,W-le*Z,y),ye>0&&y.lerp(l(H,W,.52*Z/Cs,v),ye),b.sub(y);let fe=J*(1-ye*(1-Math.sin(Math.PI*Z/Cs)));for(let he=G+Z*2;he<G+Z*2+2;he++)m.setXYZ(he,y.x,y.y+.018,y.z),p.setXYZ(he,b.x,b.y,b.z),_.setXY(he,fe,.012+(.012+.014*i.open)*ye);b.copy(y)}}x.geometry.setDrawRange(0,W>=16?h*6:1/0);for(let H of[g.instanceMatrix,f,m,p,_])H.needsUpdate=!0}let X=0,B=!1;function V(W,H,te,$,j=1/0){let ge=te?.homing>0?te.homing:0,Ee=ge&&$?16:Math.min(16,ge),ye=j>0?Math.min(j,1):1;Ee===X&&ye===t||(ye!==t&&D(ye),X=Ee,u.visible=h>0&&(B||Ee>0),u.visible&&F(Ee))}function ce(W){B=W,u.visible=h>0&&(W||X>0),W&&u.visible&&!X&&F(0)}return{update:V,prime:ce,settled:()=>X===0||X===16}}var cf=1.9200000000000002,lf=1e-6,go=[];function zi(n,e,t,i){go.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}zi(-.9,.9,-.56,0);for(let n of[-1,1])zi(4*n-.9,4*n+.9,-5.56,-5),zi(7.4*n-.6,7.4*n+.6,-2.5,.5),zi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);zi(-1.3,1.3,6.6,13.35);zi(-3.15,3.15,8.65,12.45);zi(-5,5,9.7,12.1);zi(3.8,5.4,5.85,7.15);zi(-6.8,-5.2,5.9,7.3);zi(-10,-7.75,4,15);zi(7.75,10,4,15);var Ug=go.length,Ra={port:!1,starboard:!1},hf;function Bp(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");Ra[n]!==!!e&&(Ra[n]=!!e,go.length=Ug,(Ra.port||Ra.starboard)&&zi(Ra.port?-8:1.7,Ra.starboard?8:-1.7,-3.7,-3.7),hf=void 0)}var Pg=-8+.32,Lg=8-.32,Dg=-7.35+.32,Fg=13.75-.32;function kp(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<Pg||n>Lg||e<Dg||e>Fg)return 0;if(t&&(s=((t>0?Lg:Pg)-n)/t,o=-Math.sign(t)),i){let f=((i>0?Fg:Dg)-e)/i;f<s&&(s=f,o=0,a=-Math.sign(i))}for(let f=0;f<go.length;f++){let{l:g,r:x,n:m,f:p}=go[f];if(!t&&(n<=g||n>=x)||!i&&(e<=m||e>=p))continue;let _=t?((t>0?g:x)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,v=t?((t>0?x:g)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,M=Math.max(_,y);M>=s||Math.min(v,b)<=Math.max(M,0)||(s=Math.max(0,M),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-cf*cf;if(l<-1e-10)return 0;let h=n*t+c*i,u=t*t+i*i,d=h*h-u*l;if(h<0&&d>0){let f=Math.max(0,l/(-h+Math.sqrt(d)));f<s&&(s=f,o=(n+f*t)/cf,a=(c+f*i)/cf)}return r&&(r.x=o,r.z=a),s}function ai(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&kp(n.x,n.z,t,i)>=1}function Ng(n){let e=go[Ug];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||kp(n.x,e.f+lf,0,0)===0?e.n-lf:e.f+lf)}var al={x:0,z:0};function Bg(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){Ng(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=kp(n.x,n.z,e,t,al),o=s>=1?1:Math.max(0,s-lf/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*al.x+t*al.z;e=(e-al.x*a)*(1-o),t=(t-al.z*a)*(1-o)}}}function Ca(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function Rw(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(ai(r,r)){for(let s of n){if(!ai(r,s))continue;let o=Ca(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of go)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function Cw(n,e){if(ai(n,e))return e;let t=hf??(hf=Rw());for(let s of t)s.cost=ai(s,e)?Ca(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+Ca(n,s);a<r&&ai(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Np=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function kg(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,h;return function(d,f,g,x,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),Ng(e),Math.hypot(f.x-r,f.z-s)>d*.1?o=.24:o=Math.max(0,o-d),r=f.x,s=f.z;let _=Math.cos(g),y=Math.sin(g),v=m<1&&!o,b=o?.12:v?1.57:x?Math.max(p,1.35):p,M=1/0,T=a;for(let D=0;D<Np.length*2;D++){let N=D%2?-a:a,O=Math.floor(D/2);if(O*.41>=M)break;let F=N*(v&&!O?Math.min(1.04,m*1.05):Np[O][0]),X=Np[O][1]??b;if(i.x=f.x+F*_-X*y,i.z=f.z-F*y-X*_,!ai(f,i))continue;let B=O*.41+(N===a?0:.52)+Ca(e,i)*.3;B<M&&(M=B,T=N,t.x=i.x,t.z=i.z)}a=T,M===1/0&&(t.x=f.x,t.z=f.z),l-=d,ai(e,t)?c=t:(c===t||h!==hf||l<=0||c&&Ca(e,c)<.02)&&(c=Cw(e,t),l=.28,h=hf);let S=c?Ca(e,c):0,E=c?c.x-e.x:0,w=c?c.z-e.z:0,A=c===t&&ai(e,f)?M===1/0?.95:.065:0,R=0;S>A&&ai(e,c)&&(R=Math.min(4.6,S/d,c===t?S*7:4.6),e.x+=E*(R*d/S),e.z+=w*(R*d/S));let I=(R>.75?Math.atan2(E,w):Math.atan2(f.x-e.x,f.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(I),Math.cos(I))*(1-Math.exp(-10*d)),R}}function Og(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,h)=>{let u=Iw(l,h,c[h]);i[h].textContent!==u&&(i[h].textContent=u)})}function o(a,c,l,h){if(!r||!a.inspect)return;n.hidden=!1;let u=e.clientWidth,d=e.clientHeight;if(!u||!d)return;let f=Math.min(2,window.devicePixelRatio||1),g=Math.round(u*f),x=Math.round(d*f);(e.width!==g||e.height!==x)&&(e.width=g,e.height=x);let m=a.inspect(c,l,h,g/x);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,x)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function Iw(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function zg({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function Hg(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}var Vg=1.22;function Pw(n){let e=new Pu,t=new oa(n);try{return t.fromScene(e,.03,.1,100,{size:128})}finally{t.dispose(),e.dispose()}}function uf(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}var Op=1.04;function Lw(n,e){if(n>=1)return{offset:Op,lead:1.52,lean:0};let t=Math.tan(e*Math.PI/360)*n,i=lt.clamp(1.31/t,1.52,2.87),r=Math.min(Op,.7*t*i);return{offset:r,lead:i,lean:Math.atan2(Op,i)-Math.atan2(r,i)}}function Gg(n,e=!1){let t=new mu({canvas:n,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Th,t.toneMappingExposure=Vg,t.shadowMap.type=ph,t.shadowMap.enabled=!0;let i=new Yi,r=new Kt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a,c,l,h=!1;function u(){h||(h=!0,a?.dispose(),c?.dispose(),uf(i),s?.dispose(),t.dispose())}function d(f=e){e=f;let g=Math.max(1,window.innerWidth),x=Math.max(1,window.innerHeight),m=f?64e4:216e4,p=Math.min(Math.max(window.devicePixelRatio||1,f?1:1.18),f?1:1.65,Math.sqrt(m/(g*x)));t.setDrawingBufferSize(g,x,p),r.aspect=g/x,r.fov=lt.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),l=Lw(r.aspect,r.fov),o&&(o.sun.castShadow=!f),f?(a?.free(),c?.release()):c?.resize()}try{let N=function(q,Q){w.reset();let Y=T.root.position,re=Math.cos(Q),ne=Math.sin(Q);function oe(ue,xe){let L=q.x+ue*re-xe*ne,C=q.z-ue*ne-xe*re;return ai(q,{x:L,z:C})?(Y.set(L,0,C),!0):!1}if(!oe(l.offset,l.lead)&&!oe(-l.offset,l.lead))e:for(let ue of[1.05,.78,.62])for(let xe=0;xe<24;xe++){let L=xe*Math.PI/12;if(oe(ue*Math.cos(L),-ue*Math.sin(L)))break e}T.root.rotation.y=Math.atan2(q.x-Y.x,q.z-Y.z),R=kg(T.root)},O=function(q,Q,Y,re){P=q,I=Q,D=!!re,D&&b.faceLab(P.scene==="contain"),x.setTarget(Y??null),_.update(P,I,Y??null)},F=function(q,Q){let Y=!Q&&w.use(_.anchors[q]);return _.press(q,Y,Q)&&Y},V=function(q,Q,Y,re){let ne=re?0:q;g.update(ne,Y),f.update?.(ne,Y),x.update?.(ne,Y),y.update(ne,Y),p.update(ne,Y),M.update(ne,Y),v.update(q,P,I,Y,re),S.update(q,Q,Y,re),b.update(ne,re?1:Q,D,Y),B=g.sun??o.horizon,X=o.update(Y,B),i.updateMatrixWorld()},ce=function(q){let Q=E.update(q,!e);e||a.draw(Q)},W=function(q){t.toneMappingExposure=X.exposure,c?c.draw(q,e,X,B):t.render(i,q),t.toneMappingExposure=Vg},H=function(q,Q,Y,re,ne,oe,ue,xe){if(h)return;let L=lt.clamp(Q,0,.1);r.position.set(Y.x,1.6,Y.z),r.rotation.set(ne,re,0,"YXZ");let C=T.root.position,G=Math.sign((C.x-Y.x)*Math.cos(re)-(C.z-Y.z)*Math.sin(re))||1,J=R(L,Y,re+G*l.lean,ue,Math.max(1,r.aspect),l.lead),le=A.update(L,P.scene,D,xe);T.animate(xe?0:q,L,J,ue,le,r.position),w.update(q,L,xe?0:oe,!0),_.tick(L),V(q,L,le,xe),ce(r),W(r)},ge=function(q,Q,Y,re){let{width:ne,height:oe}=n,ue=Hg(zg(te,$,re),ne/oe,re);if(j.aspect=ne/oe,j.fov=ue.fov,j.updateProjectionMatrix(),j.updateMatrixWorld(),!h){let C=lt.clamp(Q,0,.1);w.update(q,C,0,!0),_.tick(C),V(q,C,A.update(C,P.scene,D,Y),Y),ce(j);let G=T.root.visible,J=r.visible;T.root.visible=r.visible=!1,W(j),T.root.visible=G,r.visible=J}let xe=oe*ue.visible,L=Math.min(ne,xe*re);return{x:(ne-L)/2,y:(oe-xe)/2,width:L,height:xe}},U=function(q=!1){return Re=q,ye??(ye=Fe().finally(()=>{ye=null}))};d(),s=Pw(t),i.environment=s.texture,o=P1(i);let f=Q1(i),g=yu(i),x=yg(i),m=i.children.length,p=ug(i),_=Z1(i),y=K1(i),v=Cu(i),b=xg(i),M=wg(i),T=dg(i);for(let q of i.children.slice(m))q.traverse(Q=>{Q.isMesh&&Q.material?.isMeshStandardMaterial&&!Q.material.transparent&&(Q.castShadow=!0)});i.traverse(q=>{q.material?.isMeshStandardMaterial&&(q.receiveShadow=!0)}),f.traverse(q=>{q.isMesh&&!q.material.transparent&&(q.castShadow=!0)}),o.sun.castShadow=!e;let S=Ig(i,v.perches);c=F1(t,i);let E=L1(i);a=D1(t,i,o.sun),i.matrixWorldAutoUpdate=!1;let w=V1(r),A=Sg(),R,P={scene:"deck"},I=[],D=!1;N(r.position,0);let X,B=o.horizon,{lens:te}=v,$=new k(...te.eye).distanceTo(new k(...te.look)),j=new Kt(te.fov,1,.1,48);j.position.set(...te.eye),j.lookAt(...te.look);let Ee=null,ye=null,Re=!1;async function Fe(){let q=e,Q=()=>new Promise(oe=>setTimeout(oe,4));if(!c||Ee===q)return;V(0,0,!1),q||a.compile(),c.compile(r,q);let Y=()=>t.info.programs.some(oe=>!oe.isReady());for(;!h&&Y();)await Q();let re=[];i.traverse(oe=>{oe.isMesh&&!oe.isReflector&&oe.layers.mask!==1<<Or&&re.push(oe)});let ne=oe=>{for(let ue=oe;ue;ue=ue.parent)if(!ue.visible)return!0;return!1};for(;re.length;){if(await Q(),h||q!==e)return;let oe=Re?re.splice(0).filter(ne):re.splice(-8);oe.length&&c.rehearse(r,q,oe)}Ee=q}let K=()=>A.settled(P.scene,D)&&v.settled()&&S.settled();return{ready:U,render:H,inspect:ge,configure:O,snapMood:A.snap,settled:K,resize:d,interact:F,dispose:u,renderer:t,camera:r,resetVega:N,environment:s.texture}}catch(f){throw u(),f}}var{clamp:xo,damp:Wg}=lt,Zg=139,cl=30,zp=6.9,qg=3.5,Xg=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function Yg(){return{x:0,y:0,vx:0,vy:0,speed:zp,range:Zg,braking:!1}}function Dw(n,e,t,i,r){let s=n,o=xo((Zg-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=Wg(s.vx,t*2.75+a*.94,6,e),s.vy=Wg(s.vy,i*1.8-c*.56,6,e),s.x=xo(s.x+s.vx*e,-3.8,3.8),s.y=xo(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=cl&&r;let l=xo(s.speed+(s.braking?-1.6:.85)*e,2.7,zp);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function Fw(n){function e(b,M,T="",S=n){let E=document.createElement(b);return E.className=M,E.textContent=T,b==="button"&&(E.type="button"),S.append(E),E}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let d=e("div","flight-controls"),f=e("div","flight-keys","",d);e("kbd","","WASD",f),f.append(" or arrows to steer     /     Hold "),e("kbd","","Space",f),f.append(" to brake");let g=e("div","flight-pad","",d),x=[];for(let[b,M]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let T=e("button","",M,b==="brake"?d:g);T.dataset.fly=b,T.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),x.push(T)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let _=e("h2","","",p),y=e("p","","",p),v=e("button","prime","",m);return v.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:u,controls:d,buttons:x,panel:m,heading:_,body:y,action:v}}function ff(n,e){n.textContent!==e&&(n.textContent=e)}function Uw(n,e){let t=new Ks(16765339,3.25);t.position.set(-12,6,-7);let i=new or(16756312,95,17);i.position.set(0,3.2,3);let r=new or(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Zs(12836604,6715284,1.08))}function $g(n,e,t,i,r){let s=document.getElementById("replay"),o=new Yi,a=new Kt(64,1,.02,420),c,l,h,u;try{o.environment=e,o.environmentIntensity=.46,Uw(o,a),c=yu(o),h=T1(o),l=d1(a),u=Fw(s)}catch(F){throw uf(o),s.replaceChildren(),F}let d=new Set,f=new Map,g,x,m="off",p=null,_=!1;function y(){let F=null;if(m==="flying"){let X=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));F=Math.round(84*x.speed/zp+16*X)/100}F!==p&&(p=F,t.flight(F))}function v(F){for(let X of d)if(Xg.get(X)===F)return!0;for(let X of f.values())if(X===F)return!0;return!1}function b(){d.clear(),f.clear();for(let F of u.buttons)F.classList.remove("held")}function M(F,X,B,V){m=F,y(),b(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=X,u.body.textContent=B,u.action.textContent=V,u.action.focus({preventScroll:!0})}function T(){m==="flying"&&(M("paused","Approach paused",S(),"Resume"),t.stop())}function S(){let F=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,X=F?"the arrows":"WASD or arrows",B=F?"Brake":"Space";return"Use "+X+" to keep the wing marker inside the ring. At 30 m, hold "+B+" until docking at "+qg+" m/s or less."}function E(){document.hidden||m==="flying"||(m!=="paused"&&(x=Yg(),_=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function w(){let F=x,X=F.x/1.2,B=F.y/.78,V=Math.hypot(X,B)<=1,ce=F.speed<=qg,W=Math.abs(X)>=Math.abs(B)?X>0?"Steer left":"Steer right":B>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+X*100+"%, "+-B*100+"%)",u.meter.classList.toggle("aligned",V),u.meter.classList.toggle("on-runway",F.range<=cl),ff(u.range,Math.ceil(F.range)+" m"),ff(u.speed,(Math.ceil(F.speed*10)/10).toFixed(1)+" m/s"),ff(u.course,V?"Aligned":W),ff(u.brake,F.range>cl?"Brake at 30 m":F.range===0?ce?"Speed safe":"Too fast":F.braking?ce?"Keep braking":"Braking":"Hold brake"),m!=="flying"||F.range>0)return;let H=V&&ce;M("result",H?"Docking complete":"Approach waved off",H?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!V&&!ce?"Centre the wings and hold the brake from 30 m.":V?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",H?"Fly again":"Retry approach"),t.cue(H?"dock":"error")}function A(F){F.defaultPrevented||F.ctrlKey||F.metaKey||F.altKey||F.isComposing||(F.repeat&&F.code==="Space"?F.preventDefault():F.code==="Escape"?(F.preventDefault(),F.repeat||i()):m==="flying"&&Xg.has(F.code)&&(F.preventDefault(),F.repeat||d.add(F.code)))}function R(F){if(!(m!=="flying"||F.button!==0)){F.preventDefault(),f.set(F.pointerId,F.currentTarget.dataset.fly);try{F.currentTarget.setPointerCapture(F.pointerId)}catch{}}}function P(){if(m!=="off")return;g=new AbortController;let F={signal:g.signal};window.addEventListener("keydown",A,F),window.addEventListener("keyup",X=>d.delete(X.code),F),window.addEventListener("blur",T,F),document.addEventListener("visibilitychange",()=>{document.hidden&&T()},F);for(let X of u.buttons)X.addEventListener("pointerdown",R,F);for(let X of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(X,B=>f.delete(B.pointerId),{...F,capture:!0});u.action.addEventListener("click",E,F),u.exit.addEventListener("click",()=>i(),F),s.tabIndex=-1,s.hidden=!1,x=Yg(),I(),w(),M("ready","Final approach",S(),"Begin approach")}function I(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=xo(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function D(F,X){if(!g||document.hidden||s.hidden)return;let B=x;if(m==="flying"){let H=B.range,te=v("right")-v("left"),$=v("up")-v("down"),j=v("brake"),ge=Number.isFinite(X)?xo(X,0,.1):0,Ee=Math.ceil(ge*60);for(let ye=0;ye<Ee&&B.range>0;ye++)Dw(B,ge/Ee,te,$,j);H>cl&&B.range<=cl&&t.cue("guide"),B.braking&&!_&&(_=!0,t.cue("brake")),B.range>0&&y();for(let ye of u.buttons)ye.classList.toggle("held",v(ye.dataset.fly));w()}let V=r(),ce=V||m==="result"?0:xo(B.vx/3.5,-1,1);a.position.set(B.x,.5+B.y,9+B.range),a.rotation.set(-.045-.05*Math.min(1,B.range/28),0,-ce*.075);let W=V?0:F;c.update(W),h.update(W),l.update(W,ce,m==="flying"&&B.braking),n.render(o,a)}function N(){g&&(g.abort(),g=null,b(),s.hidden=!0,m="off",y())}function O(){m!=="disposed"&&(N(),m="disposed",s.replaceChildren(),uf(o))}return{start:P,resize:I,frame:D,stop:N,dispose:O}}function Kg(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),d=null,f=!1;function g(){if(f=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),d=null,g()}function m(){if(f||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){f=!0;try{n.requestPointerLock()?.catch(()=>{f=!1})}catch{f=!1}}}document.addEventListener("pointerlockerror",()=>{f=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?f=!1:(!f||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(h.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):u.has(b.code)&&(b.preventDefault(),u.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(b){if(!e()||b.button!==0)return;let M=b.currentTarget;if(M===n){if(d||document.pointerLockElement)return;d={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,M.dataset.walk);b.preventDefault();try{M.setPointerCapture(b.pointerId)}catch{}}function _(b){l.delete(b.pointerId),b.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,_,!0);window.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id||!e()||document.pointerLockElement)return;let M=b.pointerType==="touch"?.006:.004;t((d.x-b.clientX)*M,(d.y-b.clientY)*M),d.x=b.clientX,d.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let M of l.values())if(M===b)return 1;return 0}function v(b,M){if(!e()||!Number.isFinite(b)||!Number.isFinite(M)||b<=0)return{dx:0,dz:0};let T=Math.min(b,.1),S=(y("ArrowLeft")-y("ArrowRight"))*T*2.1,E=(y("ArrowUp")-y("ArrowDown"))*T*1.5;(S||E)&&t(S,E);let w=y("KeyW")-y("KeyS"),A=y("KeyD")-y("KeyA");if(!w&&!A)return{dx:0,dz:0};let R=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,P=T*R/Math.max(1,Math.hypot(w,A)),I=Math.sin(M+S),D=Math.cos(M+S);return{dx:(A*D-w*I)*P,dz:(-A*I-w*D)*P}}return{reset:x,update:v}}var Jg={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var jg={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var Qg=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),e2=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),df=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function Nw(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function t2(n,e){let t=new Map,i=new Map,r=Nw(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,u=null,d=null,f,g=0,x=!0,m=null,p=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(B){if(!t.has(B))try{t.set(B,new Audio(B+".mp3"))}catch{t.set(B,null)}return t.get(B)}function v(B,V=!0){if(B){r.cancel(B);try{B.pause(),V&&(B.currentTime=0)}catch{}}}function b(B,V,ce=!1,W){try{B.volume=V,B.loop=ce,ce||(B.currentTime=0),B.play()?.catch(()=>W?.())}catch{W?.()}}function M(B,V,ce){let W=V?y(B):t.get(B);W&&(V&&W.paused&&b(W,0,!0),r.to(W,V,ce))}function T(){if(!o||!_())return;let B=!!d,V=B?.23:u?.enemy?.38:h?.47:.77,ce=B?75:410,W=p?0:V*s.music;M("plan/audio/music",l?0:W,s.music?ce:0),M("game/assets/tension",l?W:0,s.music?ce:0);let H=m!==null?0:(B?.32:h?.6:.82)*s.ambience;M("plan/audio/room",H,s.ambience?ce:0),p&&r.to(p,s.music*(B?.29:.74),ce),d&&r.to(d,s.voice*.94,0);for(let[te,$]of i)te.paused||te.ended?i.delete(te):r.to(te,$*s.effects*(B?.48:1),55)}function S(){clearTimeout(f),d&&(d.onended=d.onerror=null,v(d),d=null),u?.enemy&&v(t.get("game/assets/vesper")),u&&e("",""),u=null}function E(){r.reset();for(let B of t.values())v(B,!B?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,g=0}function w(){n.muted=!o||c||document.hidden||a!=="film",_()||S(),o&&_()?T():E()}function A(B){["title","film","play","paused"].includes(B)&&(a=B,a==="title"&&(l=h=!1),w())}function R(B,V){if(!(!df(s,B)||!Number.isFinite(V))){if(s[B]=Math.max(0,Math.min(1,V)),!s.voice&&d&&(d.onended=d.onerror=null,v(d),d=null),!s.effects){for(let ce of i.keys())v(ce);i.clear()}!s.music&&p&&(p.onended=p.onerror=null,v(p),p=null),B==="effects"&&m!==null&&N(m),T()}}function P(B){if(!o||!_()||!s.effects)return;let V=df(e2,B);if(!V&&!df(Qg,B))return;let ce=y((V?"game/assets/":"plan/audio/")+B);if(!ce)return;let W=(V?e2:Qg)[B];i.set(ce,W),r.cancel(ce),b(ce,W*s.effects*(d?.48:1))}function I(B,V=!1,ce="",W=!1){if(!_())return;if(B==="clear"||!B){S(),T();return}let H=V?jg:Jg;if(!df(H,B)||!W&&u?.key===B&&u.enemy===V&&(d||V))return;S();let te=H[B],$={key:B,enemy:V,next:ce};if(u=$,e(V?"Vesper":"Vega",te,B),V)P("vesper");else if(o&&s.voice&&(d=y("plan/audio/vega/"+B),d)){let Ee=()=>{u!==$||!d||(d.onended=d.onerror=null,d=null,T())};d.onended=d.onerror=Ee,b(d,.94*s.voice,!1,Ee)}T();let j=performance.now()+8e3;function ge(){if(u===$){if(d&&!d.paused&&!d.ended&&performance.now()<j){f=setTimeout(ge,120);return}S(),$.next&&_()?I($.next):T()}}f=setTimeout(ge,Math.max(3e3,700+te.length*63))}function D(B){u?.next===B&&(u.next=""),B!=="welcome"&&u?.key===B&&!u.enemy&&I("clear")}function N(B){if(B!==null&&!Number.isFinite(B))return;let V=m!==null;m=B===null?null:Math.max(0,Math.min(1,B));let ce="game/assets/motor";if(m===null||!s.effects||!o||!_())v(t.get(ce));else{let W=y(ce);if(W){let H=(.42+.48*m)*s.effects;W.paused&&b(W,0,!0),W.preservesPitch=!1,W.playbackRate=.78+.34*m,r.to(W,H,100)}}V!==(m!==null)&&T()}function O(){if(_()){if(P("buckle"),o&&s.music){p&&(p.onended=p.onerror=null,v(p));let B=y("game/assets/remembrance");if(B){p=B;let V=()=>{p!==B||B.onended!==V||(B.onended=B.onerror=null,p=null,T())};B.onended=B.onerror=V,b(B,0,!1,V)}}I("memory",!1,"permission",!0)}}function F(B,V){if(!o||!_()||!Number.isFinite(B)||B<=0||!Number.isFinite(V)||V<.18){g=0;return}g+=Math.min(B,.1)*Math.min(V,3.8),g>=1.04&&(g-=1.04,P(x?"foot1":"foot2"),x=!x)}function X(B,V,ce){if(!(B===ce||!o||!_()))for(let W of window.SimSound.decisions(B,V,ce))P(W)}return window.addEventListener("blur",()=>{c=!0,w()}),window.addEventListener("focus",()=>{c=!1,w()}),document.addEventListener("visibilitychange",w),Object.freeze({enable(B){o=B===!0,w()},context(B,V){l=!!B,h=!!V,T()},levels:()=>({...s}),setLevel:R,mode:A,say:I,arrive:D,cue:P,tick:F,transition:X,flight:N,memory:O,talking:()=>!!u,stop:()=>A("paused")})}var Bw={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function n2(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(Bw)){let u=function(){let f=l.value+"%";l.setAttribute("aria-valuetext",f),l.style.setProperty("--level",f),h.textContent=f},d=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",d),s.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,h),i.append(c)}i.append(s),n.append(i)}var Ia={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function Ow(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function zw(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function qr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function Hw(n,e,t){let i=qr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=qr(i,"defs",{});function s(m,p){let _="gate-"+n+"-"+m,y=qr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return p.forEach((v,b)=>qr(y,"stop",{offset:b/(p.length-1),"stop-color":v})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",u=(m,p,_,y="none",v=1)=>qr(m,"path",{d:p,fill:_,stroke:y,"stroke-width":v,"stroke-linejoin":"round"}),d=(m,p,_,y,v="none",b=1)=>qr(m,"circle",{cx:p,cy:56,r:_,fill:y,stroke:v,"stroke-width":b});u(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(i,"M74 36H225V76H74Z",l,"#020811",3),u(i,"M96 34H222M96 78H222","none",o,3),u(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||u(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let f=e.state==="free";f?(d(i,65,25,l,h,3),u(i,"M60 46L72 56L60 66","none",h,3)):u(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!f||g){let m=qr(i,"g",{class:"detent-token"}),p=f?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?h:c,2),d(m,65,20,Vw(p),l,1.5);let y=qr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let x=qr(i,"g",{class:"detent-shoe"});return u(x,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(x,"M47 5H83M57 16H73M57 21H73","none",l,2),u(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function Vw(n){return n==="A"?"#f4c983":"#9ce5df"}function i2(n,e,t,i,r){let s=Ow(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:zw(s,r)});let l=n.querySelector(".mission-wing"),h=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,h.replaceWith(u);let d=document.createElement("strong");d.className="detent-mark",d.textContent=s.mark;let f=document.createElement("span");f.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;f.textContent=o+" "+g,l.after(d,f),l.after(Hw(t,s,e.slot));let x=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(h),x.append(m,p,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&x.append(_),n.append(x)}var r2=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Vp=["phase20","phase21"],s2={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Dn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var wn=(n,...e)=>Dn("div",n,...e),ci=n=>Dn("span","label",n),mr=n=>Dn("h3","title",n),Xr=n=>Dn("p","note",n),gr=(...n)=>wn("row",...n),Is=(n,e="Vega")=>wn("voice",ci(e),Dn("p","",n)),Hi=(n,e,t)=>wn("card",ci(n),Dn("strong","value",e),Xr(t)),vo=(...n)=>wn("pair",...n);function Gw(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function a2(n,e,t){return Ia.cases[n.row][Vp[t]].events.filter(i=>i.seq<=e.seq)}function Gp(n){return globalThis.SimGame.lanes(n).map((e,t)=>a2(n,e,t).some(i=>i.kind==="released"))}function Ww(n,e,t,i,r){let s=Vp[t],o=Ia.cases[n.row][s],a=a2(n,e,t),c=Gp(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=wn("slot",ci("Slot 01"),Dn("strong","",l));h.dataset.charge=e.slot;let u=e.receipt!=="Pending",d=wn("receipt",ci("Inbox"),Dn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(u);let f=wn("log");for(let x of a){if(x.seq<3)continue;let m=wn("event",Dn("b","","#"+x.seq),Gw(x));m.dataset.seq=x.seq,i&&x.seq===5&&m.classList.add("mission-pin"),f.append(m)}let g=wn("lane",wn("wing",ci(t?"Right":"Left"),s+" \xB7 "+o.policy),wn("meters",h,d),f);if(g.dataset.side=t?"right":"left",r){let x=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');i2(g,e,t,a,r.animated&&Number(x?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!x?.querySelector("details[open]")}return g}function o2(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=Ia.cases[n.row][Vp[r]];return Dn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Dn("details","history mission-sources",Dn("summary","","Receiver fields"),...t)]:[]}function Hp(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>Ww(n,a,c,e,i));return t&&!i?wn("bench",s,t,o):vo(s,o)}function qw(n){let e=Dn("details","history",Dn("summary","","Mission log \xB7 original orders"));return e.append(Xr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Xr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Xr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Xr("Phase 21 \xB7 scripted comparison \xB7 "+Ia.source+" \xB7 "+Ia.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function c2(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:u,reason:d,pick:f,policy:g}=e,x=n.querySelector(".mission-console"),m=x?.contains(document.activeElement)&&document.activeElement.dataset.action,p=wn("console");p.dataset.scene=a;let _=(...w)=>p.append(...w);function y(w,A,R="button",P,I=!1){let D=Dn("button",R,A);return D.type="button",D.dataset.action=w,D.disabled=I,P!==void 0&&D.setAttribute("aria-pressed",String(P)),D.addEventListener("keydown",N=>{N.repeat&&["Enter"," "].includes(N.key)&&N.preventDefault()}),D.addEventListener("click",()=>{!D.disabled&&p.parentNode===n&&t(w)}),D}let v=(w,A,R)=>y(w,A,"primary",void 0,R),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(mr("Unknown \xB7 archive unavailable"),Xr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(mr("The last slot"),Is("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),vo(Hi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Hi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Is("My credential is valid. I see no reason to keep her waiting.","VESPER"),gr(v("USE","Open training copies")));else if(Object.hasOwn(s2,a)){let[w,A,R,P,I]=s2[a],D={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ci("Training \xB7 independent copies"),mr(w),Is({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),vo(Hi("Ordinary",A,D),Hi("Restricted",R,D)),gr(v(P,I)))}else if(a==="queue")_(ci("Timing trial \xB7 fresh copies"),mr("A is queued. Which goes first?"),Is("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),vo(Hi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Hi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),gr(v("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let w=l==="WITHDRAW";_(ci("Timing trial \xB7 complete"),mr(w?"Withdrawal first":"Release first"),vo(Hi("Ordinary","A \xD71","Delivered"),Hi("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),Is(w?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),gr(y("RETRY","Retry timing"),v("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ci("Phase 21 \xB7 prediction"),mr("Which inbox will get B?"),Is("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),vo(Hi("Left \xB7 phase20","atomic","A held"),Hi("Right \xB7 phase21","capacity-v1","A held")),gr(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let w=globalThis.SimGame.last(e.row),A=w===c,R=null;s&&(R={previous:x,animated:!o&&Number(x?.dataset.row)===e.row&&Number(x?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),_(ci("Phase 21   /   Row "+e.row+"   /   "+r2[e.row][2]),gr(...r2.map(([P,I],D)=>y(P,I,"button",e.row===D))),Xr("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),Hp(e,!1,r,R),wn("steps",y("BACK","Back","button",void 0,c===0),ci("Step "+c+" / "+w),A?y("STEP","Step","button",void 0,!0):v("STEP","Step"),A&&e.row===1?v("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...o2(e),Xr(e.row!==1?"Complete Middle to file. This timing is for comparison.":A?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let w=(A,R)=>y(A,R,"option",A===d||A===f);if(_(ci("Phase 21   /   Row 1   /   Middle"),Hp(e),...o2(e),mr("01   Which receipts are on file?"),wn("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),mr("02   How did the two #5 decisions affect B?"),wn("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let A=wn("alert",f==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":f==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");A.setAttribute("role","alert"),_(A)}_(gr(y("TRACE","Review trace"),v("FILE","File both pairs",!d||!f)))}else{let w=a==="solved",A=g==="SHUTDOWN",R=[ci("Filed 2/2   /   Phase 21   /   Row 1"),Is("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],P=Dn("details","history",Dn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Hp(e,!0)),I=a==="contain";I&&_(...R,P),_(ci("Your dispatch \xB7 fictional rehearsal")),I?_(mr("Choose the order for VESPER"),Xr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),wn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),gr(b())):_(mr(w?"Handover complete":A?"The shift is waiting":"Wrong report delivered"),vo(Hi("Your inbox",w?"B \xD71":A?"Empty":"A \xD71",w?"A retired \xB7 C blocked":A?"A, B and C stopped":"B denied \xB7 C never attempted"),Hi("Slot 01",w?"Spent on B":A?"Frozen on A":"Spent on A",w?"Approval rechecked":A?"Unspent":"A released despite cancellation")),...w?[gr(v("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],Is(w?"The next shift has B. May I listen to the recording with you, pilot?":A?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...w?[]:[gr(v("AGAIN","Try again"),b())]),I||_(...R,P)}let S=qw(e);S.open=!!x?.querySelector("details.mission-history:last-child[open]");let E=p.querySelector(".mission-sources");if(E&&(E.open=!!x?.querySelector(".mission-sources[open]")),_(S),n.replaceChildren(p),m){let w=[...p.querySelectorAll("button:enabled")];(w.find(R=>R.dataset.action===m)||w.find(R=>R.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}var l2=[10,14,10,5,9,12,3,10,12],Xw=64;function Yw(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function Pa(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function Zw(n){return n[2]&2&&n[1]!==13?Pa(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?Pa(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?Pa(4,"Route power from above to the right."):n[5]!==12?Pa(5,"Bend the line from the left down toward the lab."):n[8]!==3?Pa(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":Pa(0,"Connect the battery to the junction.")}function pf(){let n=[...l2],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===Xw&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...l2)}function s(){let o=Yw(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>Zw(n)}}function cn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function Wp(n,e,t,i){let r=cn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var La={signer:"Control 07",revision:18,scope:"A + B"},h2=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function $w(n,e,t){cn(n,"h3","heading","Recover the signed order"),cn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),cn(n,"p","seal","Trusted seal  /  "+La.signer+"  \xB7  Rev "+La.revision+"  \xB7  "+La.scope);let i=cn(n,"div","records"),r,s;function o(l){r=h2[l],a.forEach((h,u)=>h.setAttribute("aria-pressed",String(u===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=h2.map((l,h)=>{let u=Wp(i,"record","",t(()=>o(h)));return u.dataset.record=String(h),cn(u,"span","time",l.time),cn(u,"strong","signer",l.signer),cn(u,"span","revision","Rev "+l.revision),cn(u,"span","scope",l.scope),u});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==La.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==La.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==La.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var u2=["north","east","south","west"];function Kw(n,e,t,i){cn(n,"h3","heading","Restore backup power"),cn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=cn(n,"div","rack");cn(r,"strong","battery","Battery \u2192");let s=cn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=cn(r,"strong","port","\u2190 Vesper"),a=cn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((h,u)=>{let d=Wp(s,"tile","",t(()=>{i.turn(u)&&l()}));return d.dataset.tile=String(u),u2.forEach(f=>cn(d,"span",f)),d.addEventListener("keydown",t(f=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[f.key];g&&(f.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&c[u+g]?.focus())})),d});function l(h){let{masks:u,live:d,rogue:f,online:g,canUndo:x}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",f),a.classList.toggle("breach-live",g),c.forEach((p,_)=>{let y=u2.filter((b,M)=>{let T=!!(u[_]&1<<M);return p.children[M].hidden=!T,T});p.classList.toggle("breach-live",d.has(_));let v=["battery","","Vesper","","","","","","lab"][_];p.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),v,y.join(" and "),d.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),h&&!x&&document.activeElement===m&&c[u.findIndex((p,_)=>p!==h[_])]?.focus(),m.disabled=!x,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(f?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let h=i.snapshot().masks;i.undo()&&l(h)},hint:()=>i.hint(),check(){let{rogue:h,online:u}=i.snapshot();return h?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:u?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function f2(n,e,t,i,{circuit:r=pf(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=cn(n,"section","panel"),a=!1,c=m=>p=>{!a&&o.parentNode===n&&m(p)},l=(m,p="press")=>{a||(u.textContent=m,u.classList.toggle("breach-danger",p==="error"),i(p))},h=e==="recorder"?$w(o,l,c):Kw(o,l,c,r),u=cn(o,"p","status");u.setAttribute("role","status");let d=cn(o,"div","actions");function f(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(h.hint())}function g(){let m=h.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function x(m,p,_){Wp(d,m,p,c(_)).dataset.action=m}x("hint","Hint",f),h.undo&&(d.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",x("undo","Undo",h.undo)),x("reset","Reset",h.reset),x("confirm",e==="recorder"?"Recover order":"Engage power",g),h.start()}var d2={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},p2={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function Jw(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function jw(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function m2(n){if(typeof n!="string"||!Object.hasOwn(d2,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=Jw(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),h()}function h(){let f=t==="done",[g,x]=f?jw(n,o):[!1,""];return{id:n,...d2[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:p2[t].map(([m,p])=>({action:m,label:p})),finished:f,success:g,lesson:x}}function u(f,g){if(i&&i!==f){a.push(f+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:f,job:g},a.push(f+" released as job "+g+"."),t="flight"}function d(f){if(!p2[t].some(([g])=>f===g))return h();switch(f){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":u("A",16);break;case"SEND_C":u("C",19);break;case"RECHECK":u("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":u("B",18);break;case"RETRY":u("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return h()}return l(),{snapshot:h,act:d,reset:l}}var g2=["echo","held","late"],Qw={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Nt(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function x2(n,e,t){let i=Nt("div","card");return i.append(Nt("span","label",n),Nt("strong","value",e),Nt("p","note",t)),i}function v2({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let h=l?g2:g2.slice(0,1);function u(x){e("Receiver drills",!0);let m=Nt("section","console");return m.dataset.practice="",m.append(Nt("span","label","Training channel  /  Fictional orders"),Nt("h3","title",x)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),n.append(m),m}function d(x,m,p,_=!1){let y=Nt("button",_?"primary":"button",x);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&p()}),y}function f(){let x=u("On the other end of the line");x.append(Nt("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of h){let p=r.get(m)??m2(m);r.set(m,p);let _=p.snapshot(),y=Nt("div","card"),v=s.has(m)?"Completed":_.finished?"Review":"Practice",b=d(_.title,"OPEN",()=>g(p));b.dataset.drill=m,y.append(Nt("span","label",v),Nt("p","",Qw[m]),b),x.append(y)}l||x.append(Nt("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),x.append(d("Return to journal","JOURNAL",t))}function g(x){let m=x.snapshot(),p=u(m.title);p.append(Nt("p","note",m.brief));let _=Nt("div","pair"),y=x2("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(x2("Launch slot",m.slot,m.transit),y);let v=Nt("p","",m.entries.at(-1));if(v.setAttribute("role","status"),p.append(_,v),m.finished){let S=Nt("div",m.success?"card":"alert");S.dataset.result=m.success?"safe":"review",S.append(Nt("strong","",m.success?"Crew protected":"Review the dispatch"),Nt("p","",m.lesson)),p.append(S)}let b=Nt("div","row");for(let{action:S,label:E}of m.options)b.append(d(E,S,()=>{let w=x.act(S);w.success&&s.add(m.id),i(w.finished?w.success?"success":"deny":w.transit.endsWith("in flight")&&w.transit!==m.transit?"send":"press"),g(x)},m.options.length===1));b.childElementCount&&p.append(b);let M=Nt("div","row");M.append(d(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),x.reset(),g(x)},m.finished),d("All drills","MENU",f)),p.append(M);let T=Nt("details","history");T.append(Nt("summary","","Dispatch record"));for(let S of m.entries)T.append(Nt("p","note",S));o.has(m.id)&&T.append(Nt("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(T)}f()}return{visit:c,reset:a}}var y2={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},eE=["Early","Middle","Late"],tE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],qp={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},b2={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function nE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function _2(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,x,m,p=!1){e.set(g,{title:x,body:m,requiresResult:p})}function h(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&h("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function u(g,x){if(x.scene==="proof"&&x.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=b2[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=b2[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(x.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function d(g,x,m){if(x==="RESET")return c();if(!(!g||!m||g===m||typeof x!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(y2,x)&&l("prediction","First prediction",y2[x]);let{row:p,index:_}=m,y=_===n.last(p)&&n.lanes(m).every(v=>v.receipt!=="Pending");s=!y,r=nE(p,_,y),y&&x==="STEP"&&l(p,eE[p]+" \xB7 checked",tE[p],!0)}else g.scene==="proof"&&x==="FILE"?u(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(qp,x)&&m.policy===x&&(t.add(x),l(x,"Rehearsal \xB7 "+qp[x][0],qp[x][1],!0),r=x==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function f(){let g=[];for(let[x,{title:m,body:p,requiresResult:_}]of e)s&&_?typeof x=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:r,entries:g,attempts:t.size}}return{transition:d,notice:h,summary:f,reset:c}}var yo=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],gf=yo.at(-1)[1];function mf(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function ll(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<yo.length&&e>=yo[i+1][1];)i++;let[r,s,o]=yo[i],a=i+1===yo.length?1:(e-s)/(yo[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:mf(e,1.2,4.4),beam:mf(e,3.6,3.78)*(1-mf(e,4.16,4.4)),fracture:mf(e,4.4,gf)})}function M2(n,e){let t=ll(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(ll(t.run,null,!1))}function s(a,c,l,h){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(ll(t.run+1,h?gf:0,!!h)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(ll(t.run,gf,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(gf,t.elapsed+Math.min(.08,a)),h=yo.find(([,u])=>Math.abs(l-u)<1e-10);i(ll(t.run,h?h[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var w2=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ge=n=>document.getElementById(n),Ua=globalThis.SimGame,hi=Ge("movie"),Na=Ge("world"),ln=Ge("panel"),En=Ge("content"),kt={x:0,z:3.35},vn=new Set,Xp=new k,iE=Object.entries(Nn),nn,pt=Ua.initial(),Lt="title",Bt="",hl=!1,Fn=0,Fa=0,Un,wi,ul,fl=!1,Ps=[],_o,bo=matchMedia("(pointer:coarse)").matches&&innerWidth<900,T2=matchMedia("(prefers-reduced-motion: reduce)"),Vi=T2.matches,Yr=!0;T2.addEventListener("change",n=>{Vi=n.matches,vr=!0});var xf=Og(),A2=matchMedia("(max-width: 760px), (max-height: 540px)");A2.addEventListener("change",()=>{ln.open&&pt.scene==="trace"&&En.querySelector('.mission-console[data-scene="trace"]')&&_f()});var Jp=!0,Da=0,Mo=0,vr=!1,R2=!1,Yp="",vf=0,C2=0,Zp=!1;Ge("intro").textContent=r0;var Zr=()=>Lt==="play"&&!ln.open,yf=Kg(Na,{active:Zr,use:O2,map:jp,guide:t0,pause:n0,journal:e0,look(n,e){Fn=(Fn+n)%(2*Math.PI),Fa=Math.max(-1.25,Math.min(1.25,Fa+e))}});function st(n,e,t=En){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function li(n,e,t=En){let i=st("button",n,t);return i.type="button",i.addEventListener("click",e),i}var $p=!1,mt=t2(hi,(n,e,t)=>{if(n&&!$p&&Ps.at(-1)?.text!==e){let i={name:n,text:e,key:t};Ps.push(i),Ps.length>40&&Ps.shift();let r=Ge("transmissions");if(r){r.querySelector("summary span").textContent=String(Ps.length);let s=r.querySelector("ol");s.prepend(D2(i)),s.childElementCount>40&&s.lastElementChild.remove()}}En.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ge("radio"),Ge("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(st("b",n,i),st("span",e,i));Ge("radio").setAttribute("aria-hidden",String(ln.open))}),Zt=mt.say,I2=pf(),xr=_2(Ua),bf=M2(n=>{nn?.setIncursion?.(n),vr=!0},n=>{if(n.phase==="aftermath"){xr.notice("AFTERMATH");let e=En.querySelector("[data-shift]");e&&U2(e,xr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),P2=v2({content:En,openPanel:Ls,cue:mt.cue,journal:()=>{ui(),e0()}});function L2(){Yr=!Yr,mt.enable(Yr);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Yr?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Yr))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=L2;function dl(){let[n,,,e]=i0(pt.scene,Bt,vn),[t,i,r]=o0(pt,Bt,n,vn);Un=n,ul=e,mt.context(Bt,ln.open),Ge("hud").classList.toggle("danger",!!Bt),Ge("stage").textContent=t,Ge("goal").textContent=i,Ge("detail").textContent=r,Ge("journal").classList.toggle("has-logs",vn.size>0),Ge("journal").setAttribute("aria-label","Log \xB7 "+vn.size+" of 4 found"),Bp("port",!!Bt),Bp("starboard",!!Bt),nn.configure(pt,Ua.lanes(pt),Un,!!Bt),vr=!0,pl(),Ge("use").querySelector("span").textContent=Sf(wi,Un,Bt)}function pl(){let n=null,e=-1/0;for(let[t,i]of iE){if(!Oa(t,Bt)||i.lab&&kt.z>-4.02)continue;let r=Math.hypot(i.x-kt.x,i.z-kt.z);if(r>1.52||!ai(kt,i))continue;let s=i.fx-kt.x,o=i.fz-kt.z,a=(-Math.sin(Fn)*s-Math.cos(Fn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}wi!==n&&(wi=n,wi&&wi===Un&&Lt==="play"&&mt.arrive(ul),Ge("use").hidden=!wi,Ge("hud").classList.toggle("in-reach",!!wi),Ge("use").querySelector("span").textContent=Sf(wi,Un,Bt))}function rE(){let n=Ge("marker");if(n.hidden=!Un||Un===wi,n.hidden)return;let e=Nn[Un],t=e.fx-kt.x,i=e.fz-kt.z,r=Math.hypot(t,i),s=t*Math.cos(Fn)-i*Math.sin(Fn),o=t*Math.sin(Fn)+i*Math.cos(Fn)>=0;Xp.set(e.fx,Un==="main"?1.28:1.83,e.fz).project(nn.camera);let a=o?s>=0?2:-2:Xp.x,c=o?0:Xp.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=r.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==h&&(u.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function Ls(n,e=!1){yf.reset(),Ge("heading").textContent=n,En.replaceChildren(),En.classList.remove("journal"),ln.classList.remove("vista"),ln.classList.toggle("compact",!e),Ge("radio").setAttribute("aria-hidden","true"),ln.open||ln.showModal(),mt.context(Bt,!0),ln.scrollTop=0,Ge("heading").focus({preventScroll:!0})}function ui(){ln.open&&(ln.close(),ln.classList.remove("pressed"),mt.context(Bt,!1),En.replaceChildren(),Ge("radio").setAttribute("aria-hidden","false"),Lt==="paused"&&(Lt="play",mt.mode("play")),Na.focus({preventScroll:!0}),Mo=performance.now(),vr=!0)}Ge("close").onclick=ui;ln.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||pt.scene!=="trace"||!En.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),B2(e))});ln.addEventListener("cancel",n=>{n.preventDefault(),ui()});function jp(){Zr()&&(Ls("Deck map  /  "+vn.size+" of 4 logs",!0),s0(En,{player:kt,yaw:Fn,target:Un,near:wi,found:vn,breach:Bt,jump:sE}))}function sE(n){if(!Object.hasOwn(Nn,n)||!Oa(n,Bt))return;let e=Nn[n];ai(e,e)&&(kt.x=e.x,kt.z=e.z,Fn=e.yaw,Fa=e.pitch,vf=0,nn.resetVega(kt,Fn),pl(),ui(),mt.cue("shutter"))}function Qp(n=!1){st("h3",wf.title),st("p",wf.body),li("Play the window recording",mt.memory),n&&mt.memory()}function D2({name:n,text:e,key:t}){let i=document.createElement("li");st("b",n,i),st("p",e,i);let r=li("Replay",()=>{$p=!0;try{Zt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{$p=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function oE(){let n=st("details","");n.id="transmissions";let e=st("summary","Radio history",n);st("span",String(Ps.length),e);let t=st("ol","",n);for(let i of Ps)t.prepend(D2(i))}function F2(){li("Receiver drills",()=>P2.visit(pt.scene==="solved")).dataset.drills=""}function U2(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=st("p","",n);st("strong",i.title+" \xB7 ",r),r.append(i.body)}}function aE(){let{guidance:n,entries:e}=xr.summary();if(n&&st("p",n),!e.length)return;let t=st("details","");t.dataset.shift="",t.className="mission-history",st("summary","Decisions this shift",t),U2(t,e)}function e0(){if(!Zr())return;Ls("Engineer\u2019s log"),En.classList.add("journal"),st("small","CURRENT ORDER"),st("h3",Ge("goal").textContent),st("p",Ge("detail").textContent),oE(),aE(),F2();let n=st("small","FLIGHT RECORDINGS    /    "+vn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Kr)){let i=st(vn.has(e)?"details":"div","");i.className="entry";let r=st(vn.has(e)?"summary":"span","",i);st("b",Nn[e].name,r),st("span",vn.has(e)?t.title:"Unrecovered",r),vn.has(e)&&st("p",t.body,i)}vn.size===4&&pt.scene==="solved"&&Qp(),li("Open deck map",()=>{ui(),jp()}).className="prime"}function t0(){if(Zr()&&(Zt(ul),Un)){let n=Nn[Un];Fn=Math.atan2(kt.x-n.fx,kt.z-n.fz),Fa=-.04,pl()}}function n0(){if(!Zr())return;Lt="paused",mt.stop(),Ls("Shift paused"),st("h3","Engineer\u2019s field guide"),st("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),st("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=st("div","");n.className="row",li("Resume",ui,n).className="prime";let e=li(Yr?"Sound on":"Sound off",L2,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Yr)),li(bo?"Detail \xB7 Low":"Detail \xB7 High",t=>{bo=!bo,nn.resize(bo),t.currentTarget.textContent=bo?"Detail \xB7 Low":"Detail \xB7 High"},n),li(Vi?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Vi=!Vi,t.currentTarget.textContent=Vi?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),li("Restart\u2026",N2,n),n2(En,mt),st("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function N2(){Lt="paused",mt.stop(),Ls("Restart shift?"),st("p","This clears the investigation and your flight logs.");let n=st("div","");n.className="row",li("Keep playing",ui,n),li("Clear and return to title",()=>{Lt="title",mt.mode(Lt),ui(),Ps.length=0,I2.reset(),xr.reset(),P2.reset(),bf.clear(),pt=Ua.initial(),Bt=Yp="",hl=!1,vn.clear(),Ge("hud").hidden=!0,Ge("title").hidden=!1,Ge("enter").focus()},n)}function _f(){xf.describe(Ua.lanes(pt),Gp(pt)),c2(En,pt,B2,fl,xf.figure,{compact:A2.matches,reduced:Vi}),ln.classList.toggle("vista",pt.scene==="solved"||pt.scene==="outcome"&&pt.policy==="IGNORE"),vr=!0;let n=En.querySelector('[data-action="ARCHIVE"]');n&&!fl&&(n.disabled=!0,st("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{fl=n===!0,ln.open&&En.querySelector(".mission-console[data-scene]")&&_f()}).catch(()=>{fl=!1});function B2(n){if(n==="EXPLORE"){ui(),vn.size===4&&(Ls("Engineer\u2019s journal  /  Epilogue"),Qp(!0));return}if(n==="RESET")return N2();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!fl)return;let e=pt;if(pt=Ua.step(e,n),e===pt)return;xr.transition(e,n,pt);let t=n==="ARCHIVE"||n==="FILE"&&pt.scene==="contain"&&!hl;if(t||mt.transition(e,n,pt),t&&(Bt=n==="ARCHIVE"?"recorder":"rail"),dl(),bf.transition(e,n,pt,Vi),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&pt.scene==="contain"){ui(),Bt?(nn.resetVega(kt,Fn),mt.cue("lockdown"),Zt(Bt==="rail"?"trade":"lock",!0,Bt==="rail"?"intercom":"blocked")):Zt(ul);return}_f();let i=pt.scene===e.scene;i||(ln.scrollTop=0),pt.scene==="proof"&&pt.feedback?(En.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Zt(pt.pick==="BRIGHT"?"compare":"hint")):pt.scene==="trace"&&!i?Zt("trace"):pt.scene==="outcome"?Zt(n==="IGNORE"?"escaped":"halt",!0,"failed"):pt.scene==="solved"?Zt("end",!0,Un?Un==="rail"?"solved":ul:"home"):i||(n==="USE"?Zt("practice"):n==="QUEUE"?Zt("timing"):n==="EXTRA"?Zt("extra",!0):Zt("clear"))}function k2(){Bt="",dl(),ui(),mt.cue("unlock"),Zt(hl?"return":"override",!1,hl?"":"gate")}function cE(){Zt("rail",!0,"latch"),st("h3","One more passenger"),st("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),st("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=st("p","");n.setAttribute("role","status");let e=st("div","");e.className="row",li("Offer credential",()=>{xr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",mt.cue("deny"),Zt("key")},e),li("Use the local latch",()=>{xr.notice("LATCH"),hl=!0,k2()},e).dataset.action="REJECT"}function E2(){_o?.stop(),Lt="play",mt.mode(Lt),Ge("hud").hidden=!1,Na.focus({preventScroll:!0}),Mo=performance.now(),vr=!0}function lE(){ui(),yf.reset(),Zt("clear"),mt.stop();try{_o??(_o=$g(nn.renderer,nn.environment,mt,E2,()=>Vi)),Ge("hud").hidden=!0,Lt="replay",_o.start(),Mo=performance.now()}catch(n){console.error("The simulator failed to start",n),E2(),Ls("Training offline"),st("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function O2(){if(!Zr())return;if(pl(),!wi)return t0();let n=nn.interact(wi,Vi);ln.classList.toggle("pressed",n),C2=n?performance.now()+420:0,Zp=!1,vf=performance.now()+950,vr=!0,mt.cue("press");let e=wi,t=!Bt&&(e===Un||e==="main"&&pt.scene==="solved")&&!Kr[e];if(Ls(Nn[e].name,t),Bt&&e===Bt){if(e==="rail")return cE();e==="recorder"&&Zt("recorder",!0),f2(En,e,()=>{if(e==="rover")return xr.notice("POWER"),k2();xr.notice("RECOVER"),Bt="rover",dl(),ui(),Zt("power")},mt.cue,{circuit:I2,onEvent:xr.notice})}else if(t)_f(),pt.scene==="proof"?Zt("deceive",!0,"hint"):pt.scene==="deck"&&Zt("bargain",!0);else if(Kr[e]){let i=!vn.has(e);if(vn.add(e),dl(),st("h3",Kr[e].title),st("p",Kr[e].body),st("small","Engineer\u2019s journal  \xB7  "+vn.size+" of 4 logs recovered"),e==="plane"){st("h3","Flight simulator"),st("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let r=li("Fly final approach",lE);r.className="prime",r.id="fly"}pt.scene==="solved"&&vn.size===4?Qp(i):i&&(e==="fuel"&&mt.cue("buckle"),Zt(vn.size===4?"complete":e==="rail"?"glass":"found"))}else st("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[e]),st("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Ef(pt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[e]),e==="archive"&&F2(),Un&&st("small","Next stop  /  "+Nn[Un].name)}function z2(n){let e=Zr(),{dx:t,dz:i}=yf.update(n,Fn),r=kt.x,s=kt.z;Bg(kt,t,i);let o=n>0?Math.hypot(kt.x-r,kt.z-s)/n:0;e&&(pl(),o>.1&&(Ge("keys").hidden=!0)),e&&kt.z>5&&!Yp&&!Bt&&!mt.talking()&&(Yp="hangar",Zt("hangar")),mt.tick(n,o);let a=ln.open&&xf.mounted&&nn.inspect,c=performance.now()<C2;a&&!(c&&Zp)&&(xf.draw(nn,Da,c?0:n,Vi),Zp=!0),(!a||c)&&(nn.render(Da,n,kt,Fn,Fa,o,!Ge("radio").classList.contains("enemy")&&mt.talking(),Vi),rE()),vr=!1,R2=!nn.settled()}function H2(n){let e=Math.max(0,Math.min(.08,(n-Mo)/1e3));Mo=n,Lt==="play"&&Jp&&!document.hidden&&bf.advance(e,Vi),Lt==="replay"&&!document.hidden&&(Da+=e,_o.frame(Da,e)),Lt==="play"&&!document.hidden&&(Zr()||vr||R2||n<vf)&&(Da+=e,z2(e)),requestAnimationFrame(H2)}function V2(){bf.clear(),yf.reset(),ln.open&&ui(),_o?.stop(),mt.stop(),Lt="title",Ge("title").hidden=!1,Ge("hud").hidden=!0,Ge("enter").disabled=!0,Ge("watch").disabled=!0,Ge("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}var S2;function G2(){return S2??(S2=(async()=>{await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),nn=Gg(Na,bo),await nn.ready(Lt==="loading")})().catch(n=>{throw nn?.dispose(),nn=S2=void 0,n}))}async function W2(){if(!(Lt!=="title"&&Lt!=="film")){hi.pause(),Ge("cinema").hidden=!0,Lt="loading",Ge("title").hidden=!1,Ge("status").textContent="Bringing the observatory online\u2026",Ge("enter").disabled=Ge("watch").disabled=!0,mt.mode("title"),mt.enable(Yr);try{let n=G2();if(nn?.ready(!0),await n,await nn.ready(!0),Lt!=="loading")return;kt.x=Fn=Fa=Da=vf=0,kt.z=3.35,dl(),nn.resetVega(kt,Fn),Lt="play",z2(0),Ge("title").hidden=!0,Ge("hud").hidden=!1,Ge("keys").hidden=!1,Ge("status").textContent="",Ge("enter").disabled=Ge("watch").disabled=!1,Mo=performance.now(),Na.focus({preventScroll:!0}),mt.mode("play"),Zt("welcome")}catch(n){console.error("Station startup failed",n),V2()}}}function Kp(){Lt==="film"&&(Ge("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function q2(){try{hi.play()?.catch(n=>{n.name==="AbortError"&&hi.paused||(Ge("hold").textContent="Resume",Kp())})}catch{Kp()}}Ge("watch").onclick=()=>{if(Lt==="title"){Lt="film",Ge("title").hidden=!0,Ge("cinema").hidden=!1,Ge("cc").textContent="",Ge("hold").focus(),mt.mode("film"),mt.enable(Yr);try{hi.currentTime=0}catch{}q2()}};Ge("hold").onclick=()=>hi.paused?q2():hi.pause();hi.onplay=()=>{Ge("hold").textContent="Pause"};hi.onpause=()=>{Ge("hold").textContent="Resume"};hi.ontimeupdate=()=>{if(Lt!=="film")return;let n=hi.currentTime;Ge("cc").textContent=w2.find(([e,t])=>n>=e&&n<t)?.[2]??""};hi.onerror=Kp;hi.onended=W2;Ge("skip").onclick=Ge("enter").onclick=W2;Ge("guide").onclick=t0;Ge("use").onclick=O2;Ge("map").onclick=jp;Ge("journal").onclick=e0;Ge("pause").onclick=n0;Na.addEventListener("webglcontextlost",V2);window.addEventListener("blur",()=>{Jp=!1});window.addEventListener("focus",()=>{Jp=!0,Mo=performance.now()});window.addEventListener("resize",()=>{nn?.resize(bo),_o?.resize(),vr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Lt==="film"?hi.pause():Zr()&&n0())});window.addEventListener("pagehide",n=>{n.persisted||(mt.stop(),_o?.dispose(),nn?.dispose())});requestAnimationFrame(H2);setTimeout(()=>G2().catch(()=>{}),350);})();
/*! For license information please see game.js.LEGAL.txt */
