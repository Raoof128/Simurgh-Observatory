(()=>{var ur=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),Cn={gate:ur("Gate overlook",-4,-4.22),rail:ur("Window rail",0,-6.1,0,.06),archive:ur("Receiver archive",4,-4.22),recorder:ur("Flight recorder",-5.75,-1,Math.PI/2),main:ur("Main console",0,1.45,0,-.09,1.5),orrery:ur("Orrery",5.75,-1,-Math.PI/2),fuel:ur("Fuel pumps",-6,5,Math.PI),plane:ur("Aircraft",0,5.4,Math.PI,.08),rover:ur("Service rover",4.6,4.85,Math.PI)};function lp(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function fa(n,e){return!e||Cn[n].lab===(e==="rail")}var hp="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Ur={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Fu={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var zg=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Vg=`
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
  </svg>`;function fs(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function Gg(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Ur[n]?"Flight log":Cn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function up(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Vg;let h=l.querySelector("svg");o&&fs(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let f=document.createElement("div");f.className="chart-index",zg.forEach(([x,m,p],_)=>{let{name:y,fx:v,fz:b}=Cn[x],E=document.createElement("button");E.type="button",E.dataset.jump=x,E.disabled=!fa(x,o);let R=E.disabled?"sealed":x===i?"target":x===r?"here":"";E.className=(m<0?"port ":"starboard ")+R,E.style.top=(p+9)/24*100+"%";let T=document.createElement("span");T.textContent=String(_+1).padStart(2,"0"),T.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=Gg(x,E.disabled,i,r,s),E.append(T,y,w),E.addEventListener("click",()=>a(x)),f.append(E);let M=fs(h,"g",{class:"chart-pin "+R}),S=m*Math.max(2,8.85-Math.abs(p-b));fs(M,"path",{class:"chart-leader",d:`M${v} ${b}H${S}L${m*8.85} ${p}H${m*10.4}`}),fs(M,"circle",{cx:v,cy:b,r:.65}),fs(M,"text",{x:v,y:b+.24,"text-anchor":"middle"}).textContent=_+1,E.disabled||(fs(M,"circle",{cx:v,cy:b,r:1.18,fill:"transparent",stroke:"none"}),M.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>M.classList.add("lit"),E.onblur=E.onpointerleave=()=>M.classList.remove("lit"))}),fs(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let u=document.createElement("span");u.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(u,g),c.append(l,f,d),n.replaceChildren(c)}function Uu(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function fp(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+Cn[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Uu(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function Nu(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":Cn[n].name:""}var Vp=0,wf=1,Gp=2;var Ka=1,Wp=2,tr=3,xr=0,yn=1,nn=2,Mr=0,_s=1,Ls=2,Sf=3,Tf=4,Dl=5,Wr=100,Xp=101,qp=102,Yp=103,Zp=104,$p=200,Kp=201,Fl=202,Jp=203,ol=204,al=205,jp=206,Qp=207,Ul=208,e0=209,t0=210,n0=211,i0=212,r0=213,s0=214,Nl=0,Bl=1,Ol=2,bs=3,Hl=4,kl=5,zl=6,Vl=7,Gl=0,o0=1,a0=2,Er=0,c0=1,l0=2,h0=3,u0=4,f0=5,Wl=6,d0=7;var Af=300,Ds=301,Fs=302,Xl=303,ql=304,Ja=306,zt=1e3,Gr=1001,cl=1002,jn=1003,p0=1004;var ja=1005;var Tt=1006,Yl=1007;var Ut=1008;var mi=1009,Rf=1010,Cf=1011,Po=1012,Zl=1013,wr=1014,fi=1015,nr=1016,$l=1017,Kl=1018,Lo=1020,If=35902,Pf=35899,Lf=1021,Df=1022,Qn=1023,Mo=1026,Do=1027,Jl=1028,Qa=1029,$r=1030,jl=1031;var Ql=1033,ec=33776,tc=33777,nc=33778,ic=33779,eh=35840,th=35841,nh=35842,ih=35843,rh=36196,sh=37492,oh=37496,ah=37808,ch=37809,lh=37810,hh=37811,uh=37812,fh=37813,dh=37814,ph=37815,mh=37816,gh=37817,vh=37818,xh=37819,yh=37820,_h=37821,bh=36492,Mh=36494,Eh=36495,wh=36283,Sh=36284,Th=36285,Ah=36286;var Ta=2300,ll=2301,sl=2302,ff=2400,df=2401,pf=2402;var m0=3200,Ff=3201;var Rh=0,g0=1,Sr="",Ft="srgb",Ms="srgb-linear",Aa="linear",wt="srgb";var ys=7680;var mf=519,v0=512,x0=513,y0=514,Uf=515,_0=516,b0=517,M0=518,E0=519,gf=35044,Us=35048;var Nf="300 es",Ei=2e3,Ra=2001;var yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,Ma=Math.PI/180,Eo=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Bf(n,e){return(n%e+e)%e}function Wg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Xg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ea(n,e,t){return(1-t)*n+t*e}function qg(n,e,t,i){return Ea(n,e,1-Math.exp(-t*i))}function Yg(n,e=1){return e-Math.abs(Bf(n,e*2)-e)}function Zg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jg(n,e){return n+Math.random()*(e-n)}function jg(n){return n*(.5-Math.random())}function Qg(n){n!==void 0&&(dp=n);let e=dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e2(n){return n*Ma}function t2(n){return n*Eo}function n2(n){return(n&n-1)===0&&n!==0}function i2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function r2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function s2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),u=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _o(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function On(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var nt={DEG2RAD:Ma,RAD2DEG:Eo,generateUUID:Ns,clamp:ft,euclideanModulo:Bf,mapLinear:Wg,inverseLerp:Xg,lerp:Ea,damp:qg,pingpong:Yg,smoothstep:Zg,smootherstep:$g,randInt:Kg,randFloat:Jg,randFloatSpread:jg,seededRandom:Qg,degToRad:e2,radToDeg:t2,isPowerOfTwo:n2,ceilPowerOfTwo:i2,floorPowerOfTwo:r2,setQuaternionFromProperEuler:s2,normalize:On,denormalize:_o},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],u=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let m=1-a,p=c*d+l*u+h*g+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,p*_);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let v=a*_;if(c=c*m+d*v,l=l*m+u*v,h=h*m+g*v,f=f*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],u=s[o+2],g=s[o+3];return e[t]=a*g+h*f+c*u-l*d,e[t+1]=c*g+h*d+l*f-a*u,e[t+2]=l*g+h*u+a*d-c*f,e[t+3]=h*g-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),u=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*i+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new k,pp=new jt,lt=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],b=r[2],E=r[5],R=r[8];return s[0]=o*x+a*_+c*b,s[3]=o*m+a*y+c*E,s[6]=o*p+a*v+c*R,s[1]=l*x+h*_+f*b,s[4]=l*m+h*y+f*E,s[7]=l*p+h*v+f*R,s[2]=d*x+u*_+g*b,s[5]=d*m+u*y+g*E,s[8]=d*p+u*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*s,u=l*s-o*c,g=t*f+i*d+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=u*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ou.makeScale(e,t)),this}rotate(e){return this.premultiply(Ou.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ou=new lt;function Of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function w0(){let n=Ca("canvas");return n.style.display="block",n}var mp={};function wo(n){n in mp||(mp[n]=!0,console.warn(n))}function S0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var gp=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o2(){let n={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=bo(r.r),r.g=bo(r.g),r.b=bo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?Aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ms]:{primaries:e,whitePoint:i,transfer:Aa,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var yt=o2();function vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var oo,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{oo===void 0&&(oo=Ca("canvas")),oo.width=e.width,oo.height=e.height;let r=oo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=oo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a2=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hu(r[o].image)):s.push(Hu(r[o]))}else s=Hu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Hu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var c2=0,ku=new k,Hn=class n extends yr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gr,r=Gr,s=Tt,o=Ut,a=Qn,c=mi,l=n.DEFAULT_ANISOTROPY,h=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Ns(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Af;Hn.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(u+1)/2,b=(p+1)/2,E=(h+d)/4,R=(f+x)/4,T=(g+m)/4;return y>v&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=R/i):v>b?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=T/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=R/s,r=T/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends yr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Hn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new So(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},La=class extends on{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Pa(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Kn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(s,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uc.copy(i.boundingBox)),Uc.applyMatrix4(e.matrixWorld),this.union(Uc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Nc.subVectors(this.max,da),ao.subVectors(e.a,da),co.subVectors(e.b,da),lo.subVectors(e.c,da),Nr.subVectors(co,ao),Br.subVectors(lo,co),ds.subVectors(ao,lo);let t=[0,-Nr.z,Nr.y,0,-Br.z,Br.y,0,-ds.z,ds.y,Nr.z,0,-Nr.x,Br.z,0,-Br.x,ds.z,0,-ds.x,-Nr.y,Nr.x,0,-Br.y,Br.x,0,-ds.y,ds.x,0];return!zu(t,ao,co,lo,Nc)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,ao,co,lo,Nc))?!1:(Bc.crossVectors(Nr,Br),t=[Bc.x,Bc.y,Bc.z],zu(t,ao,co,lo,Nc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new k,new k,new k,new k,new k,new k,new k,new k],Bi=new k,Uc=new Kn,ao=new k,co=new k,lo=new k,Nr=new k,Br=new k,ds=new k,da=new k,Nc=new k,Bc=new k,ps=new k;function zu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ps.fromArray(n,s);let a=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var l2=new Kn,pa=new k,Vu=new k,Jn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):l2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Vu)),this.expandByPoint(pa.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=new k,Gu=new k,Oc=new k,Or=new k,Wu=new k,Hc=new k,Xu=new k,fl=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gu.copy(e).add(t).multiplyScalar(.5),Oc.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(Gu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Oc),a=Or.dot(this.direction),c=-Or.dot(Oc),l=Or.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*c-a,d=o*a-c,g=s*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Gu).addScaledVector(Oc,d),u}intersectSphere(e,t){dr.subVectors(e.center,this.origin);let i=dr.dot(this.direction),r=dr.dot(dr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,i,r,s){Wu.subVectors(t,e),Hc.subVectors(i,e),Xu.crossVectors(Wu,Hc);let o=this.direction.dot(Xu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Or.subVectors(this.origin,e);let c=a*this.direction.dot(Hc.crossVectors(Or,Hc));if(c<0)return null;let l=a*this.direction.dot(Wu.cross(Or));if(l<0||c+l>o)return null;let h=-a*Or.dot(Xu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class n{constructor(e,t,i,r,s,o,a,c,l,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,f,d,u,g,x,m)}set(e,t,i,r,s,o,a,c,l,h,f,d,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ho.setFromMatrixColumn(e,0).length(),s=1/ho.setFromMatrixColumn(e,1).length(),o=1/ho.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,g=l*h,x=l*f;t[0]=d+x*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,g=l*h,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;t[0]=c*h,t[4]=g*l-u,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*f,t[8]=g*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,u=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h2,e,u2)}lookAt(e,t,i){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Hr.crossVectors(i,hi),Hr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Hr.crossVectors(i,hi)),Hr.normalize(),kc.crossVectors(hi,Hr),r[0]=Hr.x,r[4]=kc.x,r[8]=hi.x,r[1]=Hr.y,r[5]=kc.y,r[9]=hi.y,r[2]=Hr.z,r[6]=kc.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],y=i[7],v=i[11],b=i[15],E=r[0],R=r[4],T=r[8],w=r[12],M=r[1],S=r[5],A=r[9],C=r[13],P=r[2],L=r[6],F=r[10],z=r[14],D=r[3],V=r[7],U=r[11],O=r[15];return s[0]=o*E+a*M+c*P+l*D,s[4]=o*R+a*S+c*L+l*V,s[8]=o*T+a*A+c*F+l*U,s[12]=o*w+a*C+c*z+l*O,s[1]=h*E+f*M+d*P+u*D,s[5]=h*R+f*S+d*L+u*V,s[9]=h*T+f*A+d*F+u*U,s[13]=h*w+f*C+d*z+u*O,s[2]=g*E+x*M+m*P+p*D,s[6]=g*R+x*S+m*L+p*V,s[10]=g*T+x*A+m*F+p*U,s[14]=g*w+x*C+m*z+p*O,s[3]=_*E+y*M+v*P+b*D,s[7]=_*R+y*S+v*L+b*V,s[11]=_*T+y*A+v*F+b*U,s[15]=_*w+y*C+v*z+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*u-i*c*u)+x*(+t*c*u-t*l*d+s*o*d-r*o*u+r*l*h-s*c*h)+m*(+t*l*f-t*a*u-s*o*f+i*o*u+s*a*h-i*l*h)+p*(-r*a*h-t*c*f+t*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=f*m*l-x*d*l+x*c*u-a*m*u-f*c*p+a*d*p,y=g*d*l-h*m*l-g*c*u+o*m*u+h*c*p-o*d*p,v=h*x*l-g*f*l+g*a*u-o*x*u-h*a*p+o*f*p,b=g*f*c-h*x*c-g*a*d+o*x*d+h*a*m-o*f*m,E=t*_+i*y+r*v+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=_*R,e[1]=(x*d*s-f*m*s-x*r*u+i*m*u+f*r*p-i*d*p)*R,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*R,e[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*u-i*c*u)*R,e[4]=y*R,e[5]=(h*m*s-g*d*s+g*r*u-t*m*u-h*r*p+t*d*p)*R,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*R,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*u+t*c*u)*R,e[8]=v*R,e[9]=(g*f*s-h*x*s-g*i*u+t*x*u+h*i*p-t*f*p)*R,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*p+t*a*p)*R,e[11]=(h*a*s-o*f*s-h*i*l+t*f*l+o*i*u-t*a*u)*R,e[12]=b*R,e[13]=(h*x*r-g*f*r+g*i*d-t*x*d-h*i*m+t*f*m)*R,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*R,e[15]=(o*f*r-h*a*r+h*i*c-t*f*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,d=s*l,u=s*h,g=s*f,x=o*h,m=o*f,p=a*f,_=c*l,y=c*h,v=c*f,b=i.x,E=i.y,R=i.z;return r[0]=(1-(x+p))*b,r[1]=(u+v)*b,r[2]=(g-y)*b,r[3]=0,r[4]=(u-v)*E,r[5]=(1-(d+p))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(g+y)*R,r[9]=(m-_)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ho.set(r[0],r[1],r[2]).length(),o=ho.set(r[4],r[5],r[6]).length(),a=ho.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Oi.copy(this);let l=1/s,h=1/o,f=1/a;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=f,Oi.elements[9]*=f,Oi.elements[10]*=f,t.setFromRotationMatrix(Oi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Ei)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ra)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),u=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Ei)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ra)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ho=new k,Oi=new ke,h2=new k(0,0,0),u2=new k(1,1,1),Hr=new k,kc=new k,hi=new k,xp=new ke,yp=new jt,fn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yp.setFromEuler(this),this.setFromQuaternion(yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f2=0,_p=new k,uo=new jt,pr=new ke,zc=new k,ma=new k,d2=new k,p2=new jt,bp=new k(1,0,0),Mp=new k(0,1,0),Ep=new k(0,0,1),wp={type:"added"},m2={type:"removed"},fo={type:"childadded",child:null},qu={type:"childremoved",child:null},dn=class n extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new fn,i=new jt,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new lt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(bp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(Ep,e)}translateOnAxis(e,t){return _p.copy(e).applyQuaternion(this.quaternion),this.position.add(_p.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(Ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zc.copy(e):zc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(ma,zc,this.up):pr.lookAt(zc,ma,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),uo.setFromRotationMatrix(pr),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wp),fo.child=e,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m2),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wp),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,d2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,p2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};dn.DEFAULT_UP=new k(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new k,mr=new k,Yu=new k,gr=new k,po=new k,mo=new k,Sp=new k,Zu=new k,$u=new k,Ku=new k,Ju=new ut,ju=new ut,Qu=new ut,Vr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hi.subVectors(e,t),r.cross(Hi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hi.subVectors(r,t),mr.subVectors(i,t),Yu.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(mr),c=Hi.dot(Yu),l=mr.dot(mr),h=mr.dot(Yu),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-u-g,g,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,gr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gr.x),c.addScaledVector(o,gr.y),c.addScaledVector(a,gr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ju.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ju,s.x),o.addScaledVector(ju,s.y),o.addScaledVector(Qu,s.z),o}static isFrontFacing(e,t,i,r){return Hi.subVectors(i,t),mr.subVectors(e,t),Hi.cross(mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Hi.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;po.subVectors(r,i),mo.subVectors(s,i),Zu.subVectors(e,i);let c=po.dot(Zu),l=mo.dot(Zu);if(c<=0&&l<=0)return t.copy(i);$u.subVectors(e,r);let h=po.dot($u),f=mo.dot($u);if(h>=0&&f<=h)return t.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(po,o);Ku.subVectors(e,s);let u=po.dot(Ku),g=mo.dot(Ku);if(g>=0&&u<=g)return t.copy(s);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(mo,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Sp.subVectors(s,r),a=(f-h)/(f-h+(u-g)),t.copy(r).addScaledVector(Sp,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(po,o).addScaledVector(mo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Vc={h:0,s:0,l:0};function ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=Bf(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ef(o,s,e+1/3),this.g=ef(o,s,e),this.b=ef(o,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=T0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return yt.workingToColorSpace(Pn.copy(this),e),Math.round(ft(Pn.r*255,0,255))*65536+Math.round(ft(Pn.g*255,0,255))*256+Math.round(ft(Pn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Ft){yt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,r=Pn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(Vc);let i=Ea(kr.h,Vc.h,t),r=Ea(kr.s,Vc.s,t),s=Ea(kr.l,Vc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ue;Ue.NAMES=T0;var g2=0,_r=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=_s,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==xr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ol&&(i.blendSrc=this.blendSrc),this.blendDst!==al&&(i.blendDst=this.blendDst),this.blendEquation!==Wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new k,Gc=new _e,v2=0,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gf,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gc.fromBufferAttribute(this,t),Gc.applyMatrix3(e),this.setXY(t,Gc.x,Gc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_o(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=On(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_o(t,this.array)),t}setX(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_o(t,this.array)),t}setY(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_o(t,this.array)),t}setZ(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_o(t,this.array)),t}setW(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array),s=On(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gf&&(e.usage=this.usage),e}};var Fa=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ua=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ie=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},x2=0,bi=new ke,tf=new dn,go=new k,ui=new Kn,ga=new Kn,un=new k,Ze=class n extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Of(e)?Ua:Fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return tf.lookAt(e),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ui.min,ga.min),ui.expandByPoint(un),un.addVectors(ui.max,ga.max),ui.expandByPoint(un)):(ui.expandByPoint(ga.min),ui.expandByPoint(ga.max))}ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(go.fromBufferAttribute(e,l),un.add(go)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new k,c[T]=new k;let l=new k,h=new k,f=new k,d=new _e,u=new _e,g=new _e,x=new k,m=new k;function p(T,w,M){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,T),u.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(l),f.sub(l),u.sub(d),g.sub(d);let S=1/(u.x*g.y-g.x*u.y);isFinite(S)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(S),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(S),a[T].add(x),a[w].add(x),a[M].add(x),c[T].add(m),c[w].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,w=_.length;T<w;++T){let M=_[T],S=M.start,A=M.count;for(let C=S,P=S+A;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new k,v=new k,b=new k,E=new k;function R(T){b.fromBufferAttribute(r,T),E.copy(b);let w=a[T];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(E,w);let S=v.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,S)}for(let T=0,w=_.length;T<w;++T){let M=_[T],S=M.start,A=M.count;for(let C=S,P=S+A;C<P;C+=3)R(e.getX(C+0)),R(e.getX(C+1)),R(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new k,s=new k,o=new k,a=new k,c=new k,l=new k,h=new k,f=new k;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[u++]}return new Je(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,i);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tp=new ke,ms=new fl,Wc=new Jn,Ap=new k,Xc=new k,qc=new k,Yc=new k,nf=new k,Zc=new k,Rp=new k,$c=new k,ze=class extends dn{constructor(e=new Ze,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Zc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(nf.fromBufferAttribute(f,e),o?Zc.addScaledVector(nf,h):Zc.addScaledVector(nf.sub(t),h))}t.add(Zc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(s),ms.copy(e.ray).recast(e.near),!(Wc.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Wc,Ap)===null||ms.origin.distanceToSquared(Ap)>(e.far-e.near)**2))&&(Tp.copy(s).invert(),ms.copy(e.ray).applyMatrix4(Tp),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,b=y;v<b;v+=3){let E=a.getX(v),R=a.getX(v+1),T=a.getX(v+2);r=Kc(this,p,e,i,l,h,f,E,R,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=Kc(this,o,e,i,l,h,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,u.start),y=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=_,b=y;v<b;v+=3){let E=v,R=v+1,T=v+2;r=Kc(this,p,e,i,l,h,f,E,R,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=Kc(this,o,e,i,l,h,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function y2(n,e,t,i,r,s,o,a){let c;if(e.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===xr,a),c===null)return null;$c.copy(a),$c.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo($c);return l<t.near||l>t.far?null:{distance:l,point:$c.clone(),object:n}}function Kc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Xc),n.getVertexPosition(c,qc),n.getVertexPosition(l,Yc);let h=y2(n,e,t,i,Xc,qc,Yc,Rp);if(h){let f=new k;Vr.getBarycoord(Rp,Xc,qc,Yc,f),r&&(h.uv=Vr.getInterpolatedAttribute(r,a,c,l,f,new _e)),s&&(h.uv1=Vr.getInterpolatedAttribute(s,a,c,l,f,new _e)),o&&(h.normal=Vr.getInterpolatedAttribute(o,a,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};Vr.getNormal(Xc,qc,Yc,d.normal),h.face=d,h.barycoord=f}return h}var dt=class n extends Ze{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function g(x,m,p,_,y,v,b,E,R,T,w){let M=v/R,S=b/T,A=v/2,C=b/2,P=E/2,L=R+1,F=T+1,z=0,D=0,V=new k;for(let U=0;U<F;U++){let O=U*S-C;for(let X=0;X<L;X++){let Y=X*M-A;V[x]=Y*_,V[m]=O*y,V[p]=P,l.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[p]=E>0?1:-1,h.push(V.x,V.y,V.z),f.push(X/R),f.push(1-U/T),z+=1}}for(let U=0;U<T;U++)for(let O=0;O<R;O++){let X=d+O+L*U,Y=d+O+L*(U+1),ae=d+(O+1)+L*(U+1),oe=d+(O+1)+L*U;c.push(X,Y,oe),c.push(Y,ae,oe),D+=6}a.addGroup(u,D,w),u+=D,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let r in i)e[r]=i[r]}return e}function _2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Ch={clone:Bs,merge:Fn},b2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b2,this.fragmentShader=M2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=_2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Es=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new k,Cp=new _e,Ip=new _e,Kt=class extends Es{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Ip),t.subVectors(Ip,Cp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vo=-90,xo=1,dl=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(vo,xo,e,t);r.layers=this.layers,this.add(r);let s=new Kt(vo,xo,e,t);s.layers=this.layers,this.add(s);let o=new Kt(vo,xo,e,t);o.layers=this.layers,this.add(o);let a=new Kt(vo,xo,e,t);a.layers=this.layers,this.add(a);let c=new Kt(vo,xo,e,t);c.layers=this.layers,this.add(c);let l=new Kt(vo,xo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Na=class extends Hn{constructor(e=[],t=Ds,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dt(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Mr});s.uniforms.tEquirect.value=t;let o=new ze(r,s),a=t.minFilter;return t.minFilter===Ut&&(t.minFilter=Tt),new dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},pt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},E2={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ki=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jt=class extends Hn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=jn,h=jn,f,d){super(null,o,a,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends Je{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yo=new ke,Pp=new ke,Jc=[],Lp=new Kn,w2=new ke,va=new ze,xa=new Jn,br=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,w2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yo),Lp.copy(e.boundingBox).applyMatrix4(yo),this.boundingBox.union(Lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yo),xa.copy(e.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),e.ray.intersectsSphere(xa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,yo),Pp.multiplyMatrices(i,yo),va.matrixWorld=Pp,va.raycast(e,Jc);for(let o=0,a=Jc.length;o<a;o++){let c=Jc[o];c.instanceId=s,c.object=this,t.push(c)}Jc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jt(new Float32Array(r*this.count),r,this.count,Jl,fi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rf=new k,S2=new k,T2=new lt,Mi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=rf.subVectors(i,t).cross(S2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(rf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||T2.getNormalMatrix(e),r=this.coplanarPoint(rf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Jn,A2=new _e(.5,.5),jc=new k,qr=class{constructor(e=new Mi,t=new Mi,i=new Mi,r=new Mi,s=new Mi,o=new Mi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],u=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(l-o,u-h,p-g,b-_).normalize(),r[1].setComponents(l+o,u+h,p+g,b+_).normalize(),r[2].setComponents(l+a,u+f,p+x,b+y).normalize(),r[3].setComponents(l-a,u-f,p-x,b-y).normalize(),i)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,u-d,p-m,b-v).normalize();else if(r[4].setComponents(l-c,u-d,p-m,b-v).normalize(),t===Ei)r[5].setComponents(l+c,u+d,p+m,b+v).normalize();else if(t===Ra)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=A2.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(jc.x=r.normal.x>0?e.max.x:e.min.x,jc.y=r.normal.y>0?e.max.y:e.min.y,jc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ji=new ke,ji=new qr,ml=class n{constructor(){this.coordinateSystem=Ei}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.containsPoint(e))return!0}return!1}clone(){return new n}};function sf(n,e){return n-e}function R2(n,e){return n.z-e.z}function C2(n,e){return e.z-n.z}var vf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},$n=new ke,I2=new Ue(1,1,1),Dp=new qr,P2=new ml,Qc=new Kn,vs=new Jn,ya=new k,Fp=new k,L2=new k,of=new vf,Ln=new ze,el=[];function D2(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function xs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var Ba=class extends ze{constructor(e,t,i=t*2,r){super(new Ze,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Jt(t,e,e,Qn,fi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Jt(t,e,e,Qa,wr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Jt(t,e,e,Qn,fi);i.colorSpace=yt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),f=new Je(h,c,l);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Je(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,$n),this.getBoundingBoxAt(s,Qc).applyMatrix4($n),e.union(Qc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,$n),this.getBoundingSphereAt(s,vs).applyMatrix4($n),e.union(vs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(sf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;$n.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(I2.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(sf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let f=t.getAttribute(h),d=i.getAttribute(h);D2(f,d,c);let u=f.itemSize;for(let g=f.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<u;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*u,l*u)}if(r){let h=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(h+d,c+o.getX(d));for(let d=o.count,u=f;d<u;d++)s.setX(h+d,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:d}=l,u=s.index,g=u.array,x=e-f;for(let m=h;m<h+d;m++)g[m]=g[m]+x;u.array.copyWithin(t,h,h+d),u.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=l,d=s.attributes;for(let u in d){let g=d[u],{array:x,itemSize:m}=g;x.copyWithin(e*m,h*m,(h+f)*m),g.addUpdateRange(e*m,f*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Kn,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(ya.fromBufferAttribute(a,h))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Jn;this.getBoundingBoxAt(e,Qc),Qc.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let f=l;o&&(f=o.getX(f)),ya.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(ya))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(sf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);xs(this._multiDrawCounts,r),xs(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),xs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),xs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),xs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ze,this._initializeGeometry(s));let o=this.geometry;s.index&&xs(s.index.array,o.index.array);for(let a in s.attributes)xs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Ln.material=this.material,Ln.geometry.index=o.index,Ln.geometry.attributes=o.attributes,Ln.geometry.boundingBox===null&&(Ln.geometry.boundingBox=new Kn),Ln.geometry.boundingSphere===null&&(Ln.geometry.boundingSphere=new Jn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=r[l];Ln.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Ln.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Ln.geometry.boundingBox),this.getBoundingSphereAt(l,Ln.geometry.boundingSphere),Ln.raycast(e,el);for(let f=0,d=el.length;f<d;f++){let u=el[f];u.object=this,u.batchId=a,t.push(u)}el.length=0}Ln.material=null,Ln.geometry.index=null,Ln.geometry.attributes={},Ln.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,u=this._indirectTexture,g=u.image.data,x=i.isArrayCamera?P2:Dp;d&&!i.isArrayCamera&&($n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Dp.setFromProjectionMatrix($n,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){$n.copy(this.matrixWorld).invert(),ya.setFromMatrixPosition(i.matrixWorld).applyMatrix4($n),Fp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection($n);for(let y=0,v=c.length;y<v;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,$n),this.getBoundingSphereAt(b,vs).applyMatrix4($n);let E=!1;if(d&&(E=!x.intersectsSphere(vs,i)),!E){let R=f[b],T=L2.subVectors(vs.center,ya).dot(Fp);of.push(R.start,R.count,T,y)}}let p=of.list,_=this.customSort;_===null?p.sort(s.transparent?C2:R2):_.call(this,p,i);for(let y=0,v=p.length;y<v;y++){let b=p[y];l[m]=b.start*a,h[m]=b.count,g[m]=b.index,m++}of.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,v=!1;if(d&&(this.getMatrixAt(p,$n),this.getBoundingSphereAt(y,vs).applyMatrix4($n),v=!x.intersectsSphere(vs,i)),!v){let b=f[y];l[m]=b.start*a,h[m]=b.count,g[m]=p,m++}}u.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var di=class extends Hn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oa=class extends Hn{constructor(e,t,i=wr,r,s,o,a=jn,c=jn,l,h=Mo,f=1){if(h!==Mo&&h!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ha=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ws=class n extends Ze{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,f=Math.PI/2*e,d=t,u=2*f+d,g=i*2+s,x=r+1,m=new k,p=new k;for(let _=0;_<=g;_++){let y=0,v=0,b=0,E=0;if(_<=i){let w=_/i,M=w*Math.PI/2;v=-h-e*Math.cos(M),b=e*Math.sin(M),E=-e*Math.cos(M),y=w*f}else if(_<=i+s){let w=(_-i)/s;v=-h+w*t,b=e,E=0,y=f+w*d}else{let w=(_-i-s)/i,M=w*Math.PI/2;v=h+e*Math.sin(M),b=e*Math.cos(M),E=e*Math.sin(M),y=f+d+w*f}let R=Math.max(0,Math.min(1,y/u)),T=0;_===0?T=.5/r:_===g&&(T=-.5/r);for(let w=0;w<=r;w++){let M=w/r,S=M*Math.PI*2,A=Math.sin(S),C=Math.cos(S);p.x=-b*C,p.y=v,p.z=b*A,a.push(p.x,p.y,p.z),m.set(-b*C,E,b*A),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+T,R)}if(_>0){let w=(_-1)*x;for(let M=0;M<r;M++){let S=w+M,A=w+M+1,C=_*x+M,P=_*x+M+1;o.push(S,A,C),o.push(A,P,C)}}}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Si=class n extends Ze{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new k,h=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=i+f/t*r;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rt=class n extends Ze{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],u=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(u,2));function _(){let v=new k,b=new k,E=0,R=(t-e)/i;for(let T=0;T<=s;T++){let w=[],M=T/s,S=M*(t-e)+e;for(let A=0;A<=r;A++){let C=A/r,P=C*c+a,L=Math.sin(P),F=Math.cos(P);b.x=S*L,b.y=-M*i+m,b.z=S*F,f.push(b.x,b.y,b.z),v.set(L,R,F).normalize(),d.push(v.x,v.y,v.z),u.push(C,1-M),w.push(g++)}x.push(w)}for(let T=0;T<r;T++)for(let w=0;w<s;w++){let M=x[w][T],S=x[w+1][T],A=x[w+1][T+1],C=x[w][T+1];(e>0||w!==0)&&(h.push(M,S,C),E+=3),(t>0||w!==s-1)&&(h.push(S,A,C),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){let b=g,E=new _e,R=new k,T=0,w=v===!0?e:t,M=v===!0?1:-1;for(let A=1;A<=r;A++)f.push(0,m*M,0),d.push(0,M,0),u.push(.5,.5),g++;let S=g;for(let A=0;A<=r;A++){let P=A/r*c+a,L=Math.cos(P),F=Math.sin(P);R.x=w*F,R.y=m*M,R.z=w*L,f.push(R.x,R.y,R.z),d.push(0,M,0),E.x=L*.5+.5,E.y=F*.5*M+.5,u.push(E.x,E.y),g++}for(let A=0;A<r;A++){let C=b+A,P=S+A;v===!0?h.push(P,P+1,C):h.push(P+1,P,C),T+=3}l.addGroup(p,T,v===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gl=class n extends Ze{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new k,v=new k,b=new k;for(let E=0;E<t.length;E+=3)u(t[E+0],y),u(t[E+1],v),u(t[E+2],b),c(y,v,b,_)}function c(_,y,v,b){let E=b+1,R=[];for(let T=0;T<=E;T++){R[T]=[];let w=_.clone().lerp(v,T/E),M=y.clone().lerp(v,T/E),S=E-T;for(let A=0;A<=S;A++)A===0&&T===E?R[T][A]=w:R[T][A]=w.clone().lerp(M,A/S)}for(let T=0;T<E;T++)for(let w=0;w<2*(E-T)-1;w++){let M=Math.floor(w/2);w%2===0?(d(R[T][M+1]),d(R[T+1][M]),d(R[T][M])):(d(R[T][M+1]),d(R[T+1][M+1]),d(R[T+1][M]))}}function l(_){let y=new k;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new k;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],E=Math.max(y,v,b),R=Math.min(y,v,b);E>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function u(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new k,y=new k,v=new k,b=new k,E=new _e,R=new _e,T=new _e;for(let w=0,M=0;w<s.length;w+=9,M+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),E.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),b.copy(_).add(y).add(v).divideScalar(3);let S=m(b);x(E,M+0,_,S),x(R,M+2,y,S),x(T,M+4,v,S)}}function x(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,u=(o-h)/d;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new _e:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],s=[],o=[],a=new k,c=new ke;for(let u=0;u<=e;u++){let g=u/e;r[u]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(ft(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ao=class extends kn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ro=class extends Ao{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,r(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var tl=new k,af=new kf,cf=new kf,lf=new kf,ei=class extends kn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(tl.subVectors(r[0],r[1]).add(r[0]),l=tl);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(tl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=tl),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),af.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,m),cf.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,m),lf.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(af.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),cf.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),lf.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(af.calc(c),cf.calc(c),lf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Up(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function F2(n,e){let t=1-n;return t*t*e}function U2(n,e){return 2*(1-n)*n*e}function N2(n,e){return n*n*e}function wa(n,e,t,i){return F2(n,e)+U2(n,t)+N2(n,i)}function B2(n,e){let t=1-n;return t*t*t*e}function O2(n,e){let t=1-n;return 3*t*t*n*e}function H2(n,e){return 3*(1-n)*n*n*e}function k2(n,e){return n*n*n*e}function Sa(n,e,t,i,r){return B2(n,e)+O2(n,t)+H2(n,i)+k2(n,r)}var ka=class extends kn{constructor(e=new _e,t=new _e,i=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sa(e,r.x,s.x,o.x,a.x),Sa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends kn{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sa(e,r.x,s.x,o.x,a.x),Sa(e,r.y,s.y,o.y,a.y),Sa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends kn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends kn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends kn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wa(e,r.x,s.x,o.x),wa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends kn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wa(e,r.x,s.x,o.x),wa(e,r.y,s.y,o.y),wa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Up(a,c.x,l.x,h.x,f.x),Up(a,c.y,l.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new _e().fromArray(r))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:ei,CubicBezierCurve:ka,CubicBezierCurve3:vl,EllipseCurve:Ao,LineCurve:za,LineCurve3:xl,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ga,SplineCurve:Ss}),_l=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new yl[r.type]().fromJSON(r))}return this}},Dn=class extends _l{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new za(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Va(this.currentPoint.clone(),new _e(e,t),new _e(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new ka(this.currentPoint.clone(),new _e(e,t),new _e(i,r),new _e(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ss(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Ao(e,t,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gt=class extends Dn{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Dn().fromJSON(r))}return this}};function z2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=A0(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=q2(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=t;d<r;d+=t){let u=n[d],g=n[d+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Wa(s,o,t,a,c,l,0),o}function A0(n,e,t,i,r){let s;if(r===iv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Np(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Np(o/i|0,n[o],n[o+1],s);return s&&Co(s,s.next)&&(qa(s),s=s.next),s}function Ts(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Co(t,t.next)||qt(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&J2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?G2(n,i,r,s):V2(n)){e.push(c.i,n.i,l.i),qa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=W2(Ts(n),e),Wa(n,e,t,i,r,s,2)):o===2&&X2(n,e,t,i,r,s):Wa(Ts(n),e,t,i,r,s,1);break}}}function V2(n){let e=n.prev,t=n,i=n.next;if(qt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),u=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&ba(r,a,s,c,o,l,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function G2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(qt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,f=s.y,d=o.y,u=Math.min(a,c,l),g=Math.min(h,f,d),x=Math.max(a,c,l),m=Math.max(h,f,d),p=xf(u,g,e,t,i),_=xf(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=u&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ba(a,h,c,f,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ba(a,h,c,f,l,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=u&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ba(a,h,c,f,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ba(a,h,c,f,l,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function W2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Co(i,r)&&C0(i,t,t.next,r)&&Xa(i,r)&&Xa(r,i)&&(e.push(i.i,t.i,r.i),qa(t),qa(t.next),t=n=r),t=t.next}while(t!==n);return Ts(t)}function X2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ev(o,a)){let c=I0(o,a);o=Ts(o,o.next),c=Ts(c,c.next),Wa(o,e,t,i,r,s,0),Wa(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function q2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=A0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Q2(l))}r.sort(Y2);for(let s=0;s<r.length;s++)t=Z2(r[s],t);return t}function Y2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Z2(n,e){let t=$2(n,e);if(!t)return e;let i=I0(t,n);return Ts(i,i.next),Ts(t,t.next)}function $2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Co(n,t))return t;do{if(Co(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&R0(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Xa(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&K2(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function K2(n,e){return qt(n.prev,n,e.prev)<0&&qt(e.next,n,n.next)<0}function J2(n,e,t,i){let r=n;do r.z===0&&(r.z=xf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,j2(r)}function j2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function xf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Q2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function R0(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ba(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&R0(n,e,t,i,r,s,o,a)}function ev(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tv(n,e)&&(Xa(n,e)&&Xa(e,n)&&nv(n,e)&&(qt(n.prev,n,e.prev)||qt(n,e.prev,e))||Co(n,e)&&qt(n.prev,n,n.next)>0&&qt(e.prev,e,e.next)>0)}function qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Co(n,e){return n.x===e.x&&n.y===e.y}function C0(n,e,t,i){let r=il(qt(n,e,t)),s=il(qt(n,e,i)),o=il(qt(t,i,n)),a=il(qt(t,i,e));return!!(r!==s&&o!==a||r===0&&nl(n,t,e)||s===0&&nl(n,i,e)||o===0&&nl(t,n,i)||a===0&&nl(t,e,i))}function nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function il(n){return n>0?1:n<0?-1:0}function tv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&C0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xa(n,e){return qt(n.prev,n,n.next)<0?qt(n,e,n.next)>=0&&qt(n,n.prev,e)>=0:qt(n,e,n.prev)<0||qt(n,n.next,e)<0}function nv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function I0(n,e){let t=yf(n.i,n.x,n.y),i=yf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Np(n,e,t,i){let r=yf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var _f=class{static triangulate(e,t,i=2){return z2(e,t,i)}},wi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Bp(e),Op(i,e);let o=e.length;t.forEach(Bp);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Op(i,t[c]);let a=_f.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Bp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Op(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var xn=class n extends Ze{constructor(e=new gt([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ie(r,3)),this.setAttribute("uv",new Ie(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:rv,y,v=!1,b,E,R,T;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,b=p.computeFrenetFrames(h,!1),E=new k,R=new k,T=new k),d||(m=0,u=0,g=0,x=0);let w=a.extractPoints(l),M=w.shape,S=w.holes;if(!wi.isClockWise(M)){M=M.reverse();for(let W=0,J=S.length;W<J;W++){let ee=S[W];wi.isClockWise(ee)&&(S[W]=ee.reverse())}}function C(W){let ee=10000000000000001e-36,Z=W[0];for(let re=1;re<=W.length;re++){let se=re%W.length,le=W[se],ye=le.x-Z.x,Se=le.y-Z.y,N=ye*ye+Se*Se,I=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(Z.x),Math.abs(Z.y)),G=ee*I*I;if(N<=G){W.splice(se,1),re--;continue}Z=le}}C(M),S.forEach(C);let P=S.length,L=M;for(let W=0;W<P;W++){let J=S[W];M=M.concat(J)}function F(W,J,ee){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(J,ee)}let z=M.length;function D(W,J,ee){let Z,re,se,le=W.x-J.x,ye=W.y-J.y,Se=ee.x-W.x,N=ee.y-W.y,I=le*le+ye*ye,G=le*N-ye*Se;if(Math.abs(G)>Number.EPSILON){let Q=Math.sqrt(I),ue=Math.sqrt(Se*Se+N*N),q=J.x-ye/Q,pe=J.y+le/Q,fe=ee.x-N/ue,ie=ee.y+Se/ue,ne=((fe-q)*N-(ie-pe)*Se)/(le*N-ye*Se);Z=q+le*ne-W.x,re=pe+ye*ne-W.y;let te=Z*Z+re*re;if(te<=2)return new _e(Z,re);se=Math.sqrt(te/2)}else{let Q=!1;le>Number.EPSILON?Se>Number.EPSILON&&(Q=!0):le<-Number.EPSILON?Se<-Number.EPSILON&&(Q=!0):Math.sign(ye)===Math.sign(N)&&(Q=!0),Q?(Z=-ye,re=le,se=Math.sqrt(I)):(Z=le,re=ye,se=Math.sqrt(I/2))}return new _e(Z/se,re/se)}let V=[];for(let W=0,J=L.length,ee=J-1,Z=W+1;W<J;W++,ee++,Z++)ee===J&&(ee=0),Z===J&&(Z=0),V[W]=D(L[W],L[ee],L[Z]);let U=[],O,X=V.concat();for(let W=0,J=P;W<J;W++){let ee=S[W];O=[];for(let Z=0,re=ee.length,se=re-1,le=Z+1;Z<re;Z++,se++,le++)se===re&&(se=0),le===re&&(le=0),O[Z]=D(ee[Z],ee[se],ee[le]);U.push(O),X=X.concat(O)}let Y;if(m===0)Y=wi.triangulateShape(L,S);else{let W=[],J=[];for(let ee=0;ee<m;ee++){let Z=ee/m,re=u*Math.cos(Z*Math.PI/2),se=g*Math.sin(Z*Math.PI/2)+x;for(let le=0,ye=L.length;le<ye;le++){let Se=F(L[le],V[le],se);be(Se.x,Se.y,-re),Z===0&&W.push(Se)}for(let le=0,ye=P;le<ye;le++){let Se=S[le];O=U[le];let N=[];for(let I=0,G=Se.length;I<G;I++){let Q=F(Se[I],O[I],se);be(Q.x,Q.y,-re),Z===0&&N.push(Q)}Z===0&&J.push(N)}}Y=wi.triangulateShape(W,J)}let ae=Y.length,oe=g+x;for(let W=0;W<z;W++){let J=d?F(M[W],X[W],oe):M[W];v?(R.copy(b.normals[0]).multiplyScalar(J.x),E.copy(b.binormals[0]).multiplyScalar(J.y),T.copy(y[0]).add(R).add(E),be(T.x,T.y,T.z)):be(J.x,J.y,0)}for(let W=1;W<=h;W++)for(let J=0;J<z;J++){let ee=d?F(M[J],X[J],oe):M[J];v?(R.copy(b.normals[W]).multiplyScalar(ee.x),E.copy(b.binormals[W]).multiplyScalar(ee.y),T.copy(y[W]).add(R).add(E),be(T.x,T.y,T.z)):be(ee.x,ee.y,f/h*W)}for(let W=m-1;W>=0;W--){let J=W/m,ee=u*Math.cos(J*Math.PI/2),Z=g*Math.sin(J*Math.PI/2)+x;for(let re=0,se=L.length;re<se;re++){let le=F(L[re],V[re],Z);be(le.x,le.y,f+ee)}for(let re=0,se=S.length;re<se;re++){let le=S[re];O=U[re];for(let ye=0,Se=le.length;ye<Se;ye++){let N=F(le[ye],O[ye],Z);v?be(N.x,N.y+y[h-1].y,y[h-1].x+ee):be(N.x,N.y,f+ee)}}}$(),K();function $(){let W=r.length/3;if(d){let J=0,ee=z*J;for(let Z=0;Z<ae;Z++){let re=Y[Z];Me(re[2]+ee,re[1]+ee,re[0]+ee)}J=h+m*2,ee=z*J;for(let Z=0;Z<ae;Z++){let re=Y[Z];Me(re[0]+ee,re[1]+ee,re[2]+ee)}}else{for(let J=0;J<ae;J++){let ee=Y[J];Me(ee[2],ee[1],ee[0])}for(let J=0;J<ae;J++){let ee=Y[J];Me(ee[0]+z*h,ee[1]+z*h,ee[2]+z*h)}}i.addGroup(W,r.length/3-W,0)}function K(){let W=r.length/3,J=0;me(L,J),J+=L.length;for(let ee=0,Z=S.length;ee<Z;ee++){let re=S[ee];me(re,J),J+=re.length}i.addGroup(W,r.length/3-W,1)}function me(W,J){let ee=W.length;for(;--ee>=0;){let Z=ee,re=ee-1;re<0&&(re=W.length-1);for(let se=0,le=h+m*2;se<le;se++){let ye=z*se,Se=z*(se+1),N=J+Z+ye,I=J+re+ye,G=J+re+Se,Q=J+Z+Se;Pe(N,I,G,Q)}}}function be(W,J,ee){c.push(W),c.push(J),c.push(ee)}function Me(W,J,ee){Xe(W),Xe(J),Xe(ee);let Z=r.length/3,re=_.generateTopUV(i,r,Z-3,Z-2,Z-1);B(re[0]),B(re[1]),B(re[2])}function Pe(W,J,ee,Z){Xe(W),Xe(J),Xe(Z),Xe(J),Xe(ee),Xe(Z);let re=r.length/3,se=_.generateSideWallUV(i,r,re-6,re-3,re-2,re-1);B(se[0]),B(se[1]),B(se[3]),B(se[1]),B(se[2]),B(se[3])}function Xe(W){r.push(c[W*3+0]),r.push(c[W*3+1]),r.push(c[W*3+2])}function B(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return sv(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new yl[r.type]().fromJSON(r)),new n(i,e.options)}},rv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new _e(s,o),new _e(a,c),new _e(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],f=e[i*3+2],d=e[r*3],u=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-f),new _e(d,1-g),new _e(x,1-p)]:[new _e(a,1-c),new _e(h,1-f),new _e(u,1-g),new _e(m,1-p)]}};function sv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zi=class n extends Ze{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,f=new k,d=new _e,u=new k,g=new k,x=new k,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*r,v=Math.sin(y),b=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*v,f.y=e[E].y,f.z=e[E].x*b,o.push(f.x,f.y,f.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let R=c[3*E+0]*v,T=c[3*E+1],w=c[3*E+0]*b;l.push(R,T,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,b=v,E=v+e.length,R=v+e.length+1,T=v+1;s.push(b,E,T),s.push(R,T,E)}this.setIndex(s),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},As=class n extends gl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rt=class n extends Ze{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=e/a,d=t/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<l;y++){let v=y*f-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),b=_+1+l*(p+1),E=_+1+l*p;u.push(y,v,E),u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qi=class n extends Ze{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=e,d=(t-e)/r,u=new k,g=new _e;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,v=_+i+1,b=_+i+2,E=_+1;a.push(y,v,E),a.push(v,b,E)}}this.setIndex(a),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ti=class n extends Ze{constructor(e=new gt([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(s,3)),this.setAttribute("uv",new Ie(o,2));function l(h){let f=r.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;wi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];wi.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=wi.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];u=u.concat(_)}for(let m=0,p=u.length;m<p;m++){let _=u[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],y=_[0]+f,v=_[1]+f,b=_[2]+f;i.push(y,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ov(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function ov(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Qt=class n extends Ze{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new k,d=new k,u=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let E=b/t;f.x=-e*Math.cos(r+E*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+E*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-y),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=h[p][_+1],v=h[p][_],b=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&u.push(y,v,E),(p!==i-1||c<Math.PI)&&u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pn=class n extends Ze{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new k,f=new k,d=new k;for(let u=0;u<=i;u++)for(let g=0;g<=r;g++){let x=g/r*s,m=u/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=r;g++){let x=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,p=(r+1)*(u-1)+g,_=(r+1)*u+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vi=class n extends Ze{constructor(e=new Ga(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new _e,h=new k,f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(u,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),p()}function m(y){h=e.getPointAt(y/t,h);let v=o.normals[y],b=o.binormals[y];for(let E=0;E<=r;E++){let R=E/r*Math.PI*2,T=Math.sin(R),w=-Math.cos(R);c.x=w*v.x+T*b.x,c.y=w*v.y+T*b.y,c.z=w*v.z+T*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let b=(r+1)*(y-1)+(v-1),E=(r+1)*y+(v-1),R=(r+1)*y+v,T=(r+1)*(y-1)+v;g.push(b,E,T),g.push(E,R,T)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)l.x=y/t,l.y=v/r,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var st=class extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ya=class extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function av(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Rs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ff,endingEnd:ff}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case df:s=e,a=2*t-i;break;case pf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case df:o=e,c=2*i-t;break;case pf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-u)*m+(1.5+u)*x+.5*g,v=u*m-u*x;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+_*o[l+b]+y*o[c+b]+v*o[f+b];return s}},El=class extends Rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},wl=class extends Rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&av(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===sl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)t[d+u]=t[f+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ll;var Yr=class extends pi{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Ta;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Sl.prototype.ValueTypeName="color";var Tl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Tl.prototype.ValueTypeName="number";var Al=class extends Rs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)jt.slerpFlat(s,0,o,l-a,o,l,c);return s}},$a=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends pi{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Ta;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},P0=new Cl,Il=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Cs=class extends Io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hf=new ke,Hp=new k,kp=new k,Pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hp),kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kp),t.updateMatrixWorld(),hf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var zp=new ke,_a=new k,uf=new k,bf=class extends Pl{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),_a.setFromMatrixPosition(e.matrixWorld),i.position.copy(_a),uf.copy(i.position),uf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(uf),i.updateMatrixWorld(),r.makeTranslation(-_a.x,-_a.y,-_a.z),zp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zp,i.coordinateSystem,i.reversedDepth)}},er=class extends Io{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Is=class extends Es{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mf=class extends Pl{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Mf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ll=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zf="\\[\\]\\.:\\/",cv=new RegExp("["+zf+"]","g"),Vf="[^"+zf+"]",lv="[^"+zf.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",Vf),uv=/(WCOD+)?/.source.replace("WCOD",lv),fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vf),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vf),pv=new RegExp("^"+hv+uv+fv+dv+"$"),mv=["material","materials","bones","map"],Ef=class{constructor(e,t,i){let r=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(e){let t=pv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);mv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Ef;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VE=new Float32Array(1);function Gf(n,e,t,i){let r=gv(i);switch(t){case Lf:return n*e;case Jl:return n*e/r.components*r.byteLength;case Qa:return n*e/r.components*r.byteLength;case $r:return n*e*2/r.components*r.byteLength;case jl:return n*e*2/r.components*r.byteLength;case Df:return n*e*3/r.components*r.byteLength;case Qn:return n*e*4/r.components*r.byteLength;case Ql:return n*e*4/r.components*r.byteLength;case ec:case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(n,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(n,8)*Math.max(e,8)/2;case rh:case sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bh:case Mh:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wh:case Sh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Th:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gv(n){switch(n){case mi:case Rf:return{byteLength:1,components:1};case Po:case Cf:case nr:return{byteLength:2,components:1};case $l:case Kl:return{byteLength:2,components:4};case wr:case Zl:case fi:return{byteLength:4,components:1};case If:case Pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ev(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iv=`#ifdef USE_AOMAP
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
#endif`,Pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,Dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yv=`#define PI 3.141592653589793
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
} // validated`,Zv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$v=`vec3 transformedNormal = objectNormal;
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
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
}`,Ex=`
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cy=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Iy=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,zy=`#define MATCAP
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
}`,Vy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define PHONG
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
}`,qy=`#define PHONG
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
}`,Yy=`#define STANDARD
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
}`,Zy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Ky=`#define TOON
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
}`,Jy=`uniform float size;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:wv,alphahash_pars_fragment:Sv,alphamap_fragment:Tv,alphamap_pars_fragment:Av,alphatest_fragment:Rv,alphatest_pars_fragment:Cv,aomap_fragment:Iv,aomap_pars_fragment:Pv,batching_pars_vertex:Lv,batching_vertex:Dv,begin_vertex:Fv,beginnormal_vertex:Uv,bsdfs:Nv,iridescence_fragment:Bv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:Hv,clipping_planes_pars_fragment:kv,clipping_planes_pars_vertex:zv,clipping_planes_vertex:Vv,color_fragment:Gv,color_pars_fragment:Wv,color_pars_vertex:Xv,color_vertex:qv,common:Yv,cube_uv_reflection_fragment:Zv,defaultnormal_vertex:$v,displacementmap_pars_vertex:Kv,displacementmap_vertex:Jv,emissivemap_fragment:jv,emissivemap_pars_fragment:Qv,colorspace_fragment:ex,colorspace_pars_fragment:tx,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:rx,envmap_pars_vertex:sx,envmap_physical_pars_fragment:gx,envmap_vertex:ox,fog_vertex:ax,fog_pars_vertex:cx,fog_fragment:lx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:fx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:vx,lights_toon_pars_fragment:xx,lights_phong_fragment:yx,lights_phong_pars_fragment:_x,lights_physical_fragment:bx,lights_physical_pars_fragment:Mx,lights_fragment_begin:Ex,lights_fragment_maps:wx,lights_fragment_end:Sx,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Cx,map_fragment:Ix,map_pars_fragment:Px,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Nx,morphcolor_vertex:Bx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Hx,morphtarget_vertex:kx,normal_fragment_begin:zx,normal_fragment_maps:Vx,normal_pars_fragment:Gx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Kx,opaque_fragment:Jx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:ey,dithering_fragment:ty,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:ry,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:oy,shadowmap_vertex:ay,shadowmask_pars_fragment:cy,skinbase_vertex:ly,skinning_pars_vertex:hy,skinning_vertex:uy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:vy,transmission_pars_fragment:xy,uv_pars_fragment:yy,uv_pars_vertex:_y,uv_vertex:by,worldpos_vertex:My,background_vert:Ey,background_frag:wy,backgroundCube_vert:Sy,backgroundCube_frag:Ty,cube_vert:Ay,cube_frag:Ry,depth_vert:Cy,depth_frag:Iy,distanceRGBA_vert:Py,distanceRGBA_frag:Ly,equirect_vert:Dy,equirect_frag:Fy,linedashed_vert:Uy,linedashed_frag:Ny,meshbasic_vert:By,meshbasic_frag:Oy,meshlambert_vert:Hy,meshlambert_frag:ky,meshmatcap_vert:zy,meshmatcap_frag:Vy,meshnormal_vert:Gy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Yy,meshphysical_frag:Zy,meshtoon_vert:$y,meshtoon_frag:Ky,points_vert:Jy,points_frag:jy,shadow_vert:Qy,shadow_frag:e_,sprite_vert:t_,sprite_frag:n_},Oe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ir={basic:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Fn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Fn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Fn([Oe.points,Oe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Fn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Fn([Oe.common,Oe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Fn([Oe.sprite,Oe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Fn([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Fn([Oe.lights,Oe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ir.physical={uniforms:Fn([ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Ih={r:0,b:0,g:0},Os=new fn,i_=new ke;function r_(n,e,t,i,r,s,o){let a=new Ue(0),c=s===!0?0:1,l,h,f=null,d=0,u=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Ja)?(h===void 0&&(h=new ze(new dt(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Bs(ir.backgroundCube.uniforms),vertexShader:ir.backgroundCube.vertexShader,fragmentShader:ir.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Os.copy(v.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(Os)),h.material.toneMapped=yt.getTransfer(b.colorSpace)!==wt,(f!==b||d!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ze(new rt(2,2),new Mt({name:"BackgroundMaterial",uniforms:Bs(ir.background.uniforms),vertexShader:ir.background.vertexShader,fragmentShader:ir.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=yt.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Ih,Hf(n)),i.buffers.color.setClear(Ih.r,Ih.g,Ih.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:_}}function s_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(M,S,A,C,P){let L=!1,F=f(C,A,S);s!==F&&(s=F,l(s.object)),L=u(M,C,A,P),L&&g(M,C,A,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(M,S,A,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,S,A){let C=A.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let L=P[S.id];L===void 0&&(L={},P[S.id]=L);let F=L[C];return F===void 0&&(F=d(c()),L[C]=F),F}function d(M){let S=[],A=[],C=[];for(let P=0;P<t;P++)S[P]=0,A[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:A,attributeDivisors:C,object:M,attributes:{},index:null}}function u(M,S,A,C){let P=s.attributes,L=S.attributes,F=0,z=A.getAttributes();for(let D in z)if(z[D].location>=0){let U=P[D],O=L[D];if(O===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),U===void 0||U.attribute!==O||O&&U.data!==O.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function g(M,S,A,C){let P={},L=S.attributes,F=0,z=A.getAttributes();for(let D in z)if(z[D].location>=0){let U=L[D];U===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(U=M.instanceColor));let O={};O.attribute=U,U&&U.data&&(O.data=U.data),P[D]=O,F++}s.attributes=P,s.attributesNum=F,s.index=C}function x(){let M=s.newAttributes;for(let S=0,A=M.length;S<A;S++)M[S]=0}function m(M){p(M,0)}function p(M,S){let A=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;A[M]=1,C[M]===0&&(n.enableVertexAttribArray(M),C[M]=1),P[M]!==S&&(n.vertexAttribDivisor(M,S),P[M]=S)}function _(){let M=s.newAttributes,S=s.enabledAttributes;for(let A=0,C=S.length;A<C;A++)S[A]!==M[A]&&(n.disableVertexAttribArray(A),S[A]=0)}function y(M,S,A,C,P,L,F){F===!0?n.vertexAttribIPointer(M,S,A,P,L):n.vertexAttribPointer(M,S,A,C,P,L)}function v(M,S,A,C){x();let P=C.attributes,L=A.getAttributes(),F=S.defaultAttributeValues;for(let z in L){let D=L[z];if(D.location>=0){let V=P[z];if(V===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),V!==void 0){let U=V.normalized,O=V.itemSize,X=e.get(V);if(X===void 0)continue;let Y=X.buffer,ae=X.type,oe=X.bytesPerElement,$=ae===n.INT||ae===n.UNSIGNED_INT||V.gpuType===Zl;if(V.isInterleavedBufferAttribute){let K=V.data,me=K.stride,be=V.offset;if(K.isInstancedInterleavedBuffer){for(let Me=0;Me<D.locationSize;Me++)p(D.location+Me,K.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Me=0;Me<D.locationSize;Me++)m(D.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Me=0;Me<D.locationSize;Me++)y(D.location+Me,O/D.locationSize,ae,U,me*oe,(be+O/D.locationSize*Me)*oe,$)}else{if(V.isInstancedBufferAttribute){for(let K=0;K<D.locationSize;K++)p(D.location+K,V.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<D.locationSize;K++)m(D.location+K);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let K=0;K<D.locationSize;K++)y(D.location+K,O/D.locationSize,ae,U,O*oe,O/D.locationSize*K*oe,$)}}else if(F!==void 0){let U=F[z];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(D.location,U);break;case 3:n.vertexAttrib3fv(D.location,U);break;case 4:n.vertexAttrib4fv(D.location,U);break;default:n.vertexAttrib1fv(D.location,U)}}}}_()}function b(){T();for(let M in i){let S=i[M];for(let A in S){let C=S[A];for(let P in C)h(C[P].object),delete C[P];delete S[A]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let S=i[M.id];for(let A in S){let C=S[A];for(let P in C)h(C[P].object),delete C[P];delete S[A]}delete i[M.id]}function R(M){for(let S in i){let A=i[S];if(A[M.id]===void 0)continue;let C=A[M.id];for(let P in C)h(C[P].object),delete C[P];delete A[M.id]}}function T(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function o_(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function a_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let T=R===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==mi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fi&&!T)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:E}}function c_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Mi,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,y=_*4,v=p.clippingState||null;c.value=v,v=h(g,d,y,u);for(let b=0;b!==y;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=u;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function l_(n){let e=new WeakMap;function t(o,a){return a===Xl?o.mapping=Ds:a===ql&&(o.mapping=Fs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xl||a===ql)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Uo=4,L0=[.125,.215,.35,.446,.526,.582],zs=20,Wf=new Is,D0=new Ue,Xf=null,qf=0,Yf=0,Zf=!1,ks=(1+Math.sqrt(5))/2,Fo=1/ks,F0=[new k(-ks,Fo,0),new k(ks,Fo,0),new k(-Fo,0,ks),new k(Fo,0,ks),new k(0,ks,-Fo),new k(0,ks,Fo),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],h_=new k,Bo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=h_}=s;Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xf,qf,Yf),this._renderer.xr.enabled=Zf,e.scissorTest=!1,Ph(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:nr,format:Qn,colorSpace:Ms,depthBuffer:!1},r=U0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u_(s)),this._blurMaterial=f_(s,e,t)}return r}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Wf)}_sceneToCubeUV(e,t,i,r,s){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(D0),f.toneMapping=Er,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new tn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new ze(new dt,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(D0),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let b=this._cubeSize;Ph(r,v*b,y>2?b:0,b,b),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ds||e.mapping===Fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ph(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Wf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=F0[(r-s-1)%F0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ze(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*zs-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):zs;m>zs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);let p=[],_=0;for(let R=0;R<zs;++R){let T=R/x,w=Math.exp(-T*T/2);p.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[r],b=3*v*(r>y-Uo?r-y+Uo:0),E=4*(this._cubeSize-v);Ph(t,b,E,3*v,2*v),c.setRenderTarget(t),c.render(f,Wf)}};function u_(n){let e=[],t=[],i=[],r=n,s=n-Uo+1+L0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Uo?c=L0[o-n+Uo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*u),y=new Float32Array(m*g*u),v=new Float32Array(p*g*u);for(let E=0;E<u;E++){let R=E%3*2/3-1,T=E>2?0:-1,w=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];_.set(w,x*g*E),y.set(d,m*g*E);let M=[E,E,E,E,E,E];v.set(M,p*g*E)}let b=new Ze;b.setAttribute("position",new Je(_,x)),b.setAttribute("uv",new Je(y,m)),b.setAttribute("faceIndex",new Je(v,p)),e.push(b),r>Uo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function U0(n,e,t){let i=new on(n,e,t);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ph(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function f_(n,e,t){let i=new Float32Array(zs),r=new k(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function N0(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function B0(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function d_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xl||c===ql,h=c===Ds||c===Fs;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Bo(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&r(u)?(t===null&&(t=new Bo(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function p_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&wo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function m_(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let u=s.get(d);u&&(e.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)e.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],E=_[y+1],R=_[y+2];d.push(b,E,E,R,R,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,E=y+1,R=y+2;d.push(b,E,E,R,R,b)}}else return;let m=new(Of(d)?Ua:Fa)(d,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function g_(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,s,d*o,g),t.update(u,i,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=u[_]*x[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function v_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function x_(n,e,t){let i=new WeakMap,r=new ut;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*f),R=new Ia(E,v,b,f);R.type=fi,R.needsUpdate=!0;let T=y*4;for(let M=0;M<f;M++){let S=m[M],A=p[M],C=_[M],P=v*b*4*M;for(let L=0;L<S.count;L++){let F=L*T;u===!0&&(r.fromBufferAttribute(S,L),E[P+F+0]=r.x,E[P+F+1]=r.y,E[P+F+2]=r.z,E[P+F+3]=0),g===!0&&(r.fromBufferAttribute(A,L),E[P+F+4]=r.x,E[P+F+5]=r.y,E[P+F+6]=r.z,E[P+F+7]=0),x===!0&&(r.fromBufferAttribute(C,L),E[P+F+8]=r.x,E[P+F+9]=r.y,E[P+F+10]=r.z,E[P+F+11]=C.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new _e(v,b)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function y_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var nm=new Hn,O0=new Oa(1,1),im=new Ia,rm=new Pa,sm=new Na,H0=[],k0=[],z0=new Float32Array(16),V0=new Float32Array(9),G0=new Float32Array(4);function Oo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=H0[r];if(s===void 0&&(s=new Float32Array(r),H0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fh(n,e){let t=k0[e];t===void 0&&(t=new Int32Array(e),k0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function __(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function w_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(an(t,i))return;G0.set(i),n.uniformMatrix2fv(this.addr,!1,G0),cn(t,i)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(an(t,i))return;V0.set(i),n.uniformMatrix3fv(this.addr,!1,V0),cn(t,i)}}function T_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(an(t,i))return;z0.set(i),n.uniformMatrix4fv(this.addr,!1,z0),cn(t,i)}}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function P_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function U_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(O0.compareFunction=Uf,s=O0):s=nm,t.setTexture2D(e||s,r)}function N_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rm,r)}function B_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||sm,r)}function O_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||im,r)}function H_(n){switch(n){case 5126:return __;case 35664:return b_;case 35665:return M_;case 35666:return E_;case 35674:return w_;case 35675:return S_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return O_}}function k_(n,e){n.uniform1fv(this.addr,e)}function z_(n,e){let t=Oo(e,this.size,2);n.uniform2fv(this.addr,t)}function V_(n,e){let t=Oo(e,this.size,3);n.uniform3fv(this.addr,t)}function G_(n,e){let t=Oo(e,this.size,4);n.uniform4fv(this.addr,t)}function W_(n,e){let t=Oo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function X_(n,e){let t=Oo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function q_(n,e){let t=Oo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Y_(n,e){n.uniform1iv(this.addr,e)}function Z_(n,e){n.uniform2iv(this.addr,e)}function $_(n,e){n.uniform3iv(this.addr,e)}function K_(n,e){n.uniform4iv(this.addr,e)}function J_(n,e){n.uniform1uiv(this.addr,e)}function j_(n,e){n.uniform2uiv(this.addr,e)}function Q_(n,e){n.uniform3uiv(this.addr,e)}function eb(n,e){n.uniform4uiv(this.addr,e)}function tb(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||nm,s[o])}function nb(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rm,s[o])}function ib(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||sm,s[o])}function rb(n,e,t){let i=this.cache,r=e.length,s=Fh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||im,s[o])}function sb(n){switch(n){case 5126:return k_;case 35664:return z_;case 35665:return V_;case 35666:return G_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return $_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return j_;case 36295:return Q_;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return rb}}var Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=H_(t.type)}},Jf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sb(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},$f=/(\w+)(\])?(\[|\.)?/g;function W0(n,e){n.seq.push(e),n.map[e.id]=e}function ob(n,e,t){let i=n.name,r=i.length;for($f.lastIndex=0;;){let s=$f.exec(i),o=$f.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){W0(t,l===void 0?new Kf(a,n,e):new Jf(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new jf(a),W0(t,f)),t=f}}}var No=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ob(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function X0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ab=37297,cb=0;function lb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var q0=new lt;function hb(n){yt._getMatrix(q0,yt.workingColorSpace,n);let e=`mat3( ${q0.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Y0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+lb(n.getShaderSource(e),a)}else return s}function ub(n,e){let t=hb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fb(n,e){let t;switch(e){case c0:t="Linear";break;case l0:t="Reinhard";break;case h0:t="Cineon";break;case u0:t="ACESFilmic";break;case Wl:t="AgX";break;case d0:t="Neutral";break;case f0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lh=new k;function db(){yt.getLuminanceCoefficients(Lh);let n=Lh.x.toFixed(4),e=Lh.y.toFixed(4),t=Lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function mb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function rc(n){return n!==""}function Z0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(n){return n.replace(vb,yb)}var xb=new Map;function yb(n,e){let t=ct[e];if(t===void 0){let i=xb.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qf(t)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(n){return n.replace(_b,bb)}function bb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function J0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Mb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===tr&&(e="SHADOWMAP_TYPE_VSM"),e}function Eb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Fs:e="ENVMAP_TYPE_CUBE";break;case Ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fs:e="ENVMAP_MODE_REFRACTION";break}return e}function Sb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gl:e="ENVMAP_BLENDING_MULTIPLY";break;case o0:e="ENVMAP_BLENDING_MIX";break;case a0:e="ENVMAP_BLENDING_ADD";break}return e}function Tb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ab(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Mb(t),l=Eb(t),h=wb(t),f=Sb(t),d=Tb(t),u=pb(t),g=mb(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rc).join(`
`),p.length>0&&(p+=`
`)):(m=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),p=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?ct.tonemapping_pars_fragment:"",t.toneMapping!==Er?fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,ub("linearToOutputTexel",t.outputColorSpace),db(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rc).join(`
`)),o=Qf(o),o=Z0(o,t),o=$0(o,t),a=Qf(a),a=Z0(a,t),a=$0(a,t),o=K0(o),a=K0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,b=X0(r,r.VERTEX_SHADER,y),E=X0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(S){if(n.debug.checkShaderErrors){let A=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(b)||"",P=r.getShaderInfoLog(E)||"",L=A.trim(),F=C.trim(),z=P.trim(),D=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,E);else{let U=Y0(r,b,"vertex"),O=Y0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+U+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||z==="")&&(V=!1);V&&(S.diagnostics={runnable:D,programLog:L,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}r.deleteShader(b),r.deleteShader(E),T=new No(r,x),w=gb(r,x)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,ab)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var Rb=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=Rb++,this.code=e,this.usedTimes=0}};function Cb(n,e,t,i,r,s,o){let a=new Da,c=new ed,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,S,A,C){let P=A.fog,L=C.geometry,F=w.isMeshStandardMaterial?A.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),D=z&&z.mapping===Ja?z.image.height:null,V=g[w.type];w.precision!==null&&(u=r.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let U=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=U!==void 0?U.length:0,X=0;L.morphAttributes.position!==void 0&&(X=1),L.morphAttributes.normal!==void 0&&(X=2),L.morphAttributes.color!==void 0&&(X=3);let Y,ae,oe,$;if(V){let Ke=ir[V];Y=Ke.vertexShader,ae=Ke.fragmentShader}else Y=w.vertexShader,ae=w.fragmentShader,c.update(w),oe=c.getVertexShaderID(w),$=c.getFragmentShaderID(w);let K=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),be=C.isInstancedMesh===!0,Me=C.isBatchedMesh===!0,Pe=!!w.map,Xe=!!w.matcap,B=!!z,W=!!w.aoMap,J=!!w.lightMap,ee=!!w.bumpMap,Z=!!w.normalMap,re=!!w.displacementMap,se=!!w.emissiveMap,le=!!w.metalnessMap,ye=!!w.roughnessMap,Se=w.anisotropy>0,N=w.clearcoat>0,I=w.dispersion>0,G=w.iridescence>0,Q=w.sheen>0,ue=w.transmission>0,q=Se&&!!w.anisotropyMap,pe=N&&!!w.clearcoatMap,fe=N&&!!w.clearcoatNormalMap,ie=N&&!!w.clearcoatRoughnessMap,ne=G&&!!w.iridescenceMap,te=G&&!!w.iridescenceThicknessMap,de=Q&&!!w.sheenColorMap,ve=Q&&!!w.sheenRoughnessMap,Re=!!w.specularMap,Ae=!!w.specularColorMap,Ne=!!w.specularIntensityMap,j=ue&&!!w.transmissionMap,Ee=ue&&!!w.thicknessMap,Ce=!!w.gradientMap,Be=!!w.alphaMap,Te=w.alphaTest>0,we=!!w.alphaHash,Le=!!w.extensions,Fe=Er;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let qe={shaderID:V,shaderType:w.type,shaderName:w.name,vertexShader:Y,fragmentShader:ae,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Me,batchingColor:Me&&C._colorsTexture!==null,instancing:be,instancingColor:be&&C.instanceColor!==null,instancingMorph:be&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ms,alphaToCoverage:!!w.alphaToCoverage,map:Pe,matcap:Xe,envMap:B,envMapMode:B&&z.mapping,envMapCubeUVHeight:D,aoMap:W,lightMap:J,bumpMap:ee,normalMap:Z,displacementMap:d&&re,emissiveMap:se,normalMapObjectSpace:Z&&w.normalMapType===g0,normalMapTangentSpace:Z&&w.normalMapType===Rh,metalnessMap:le,roughnessMap:ye,anisotropy:Se,anisotropyMap:q,clearcoat:N,clearcoatMap:pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:ie,dispersion:I,iridescence:G,iridescenceMap:ne,iridescenceThicknessMap:te,sheen:Q,sheenColorMap:de,sheenRoughnessMap:ve,specularMap:Re,specularColorMap:Ae,specularIntensityMap:Ne,transmission:ue,transmissionMap:j,thicknessMap:Ee,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===_s&&w.alphaToCoverage===!1,alphaMap:Be,alphaTest:Te,alphaHash:we,combine:w.combine,mapUv:Pe&&x(w.map.channel),aoMapUv:W&&x(w.aoMap.channel),lightMapUv:J&&x(w.lightMap.channel),bumpMapUv:ee&&x(w.bumpMap.channel),normalMapUv:Z&&x(w.normalMap.channel),displacementMapUv:re&&x(w.displacementMap.channel),emissiveMapUv:se&&x(w.emissiveMap.channel),metalnessMapUv:le&&x(w.metalnessMap.channel),roughnessMapUv:ye&&x(w.roughnessMap.channel),anisotropyMapUv:q&&x(w.anisotropyMap.channel),clearcoatMapUv:pe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(w.sheenRoughnessMap.channel),specularMapUv:Re&&x(w.specularMap.channel),specularColorMapUv:Ae&&x(w.specularColorMap.channel),specularIntensityMapUv:Ne&&x(w.specularIntensityMap.channel),transmissionMapUv:j&&x(w.transmissionMap.channel),thicknessMapUv:Ee&&x(w.thicknessMap.channel),alphaMapUv:Be&&x(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Z||Se),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Pe||Be),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:X,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Pe&&w.map.isVideoTexture===!0&&yt.getTransfer(w.map.colorSpace)===wt,decodeVideoTextureEmissive:se&&w.emissiveMap.isVideoTexture===!0&&yt.getTransfer(w.emissiveMap.colorSpace)===wt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let S in w.defines)M.push(S),M.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],S;if(M){let A=ir[M];S=Ch.clone(A.uniforms)}else S=w.uniforms;return S}function b(w,M){let S;for(let A=0,C=h.length;A<C;A++){let P=h[A];if(P.cacheKey===M){S=P,++S.usedTimes;break}}return S===void 0&&(S=new Ab(n,M,w,s),h.push(S)),S}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:T}}function Ib(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Pb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function j0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Q0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,u,g,x,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?r.push(p):t.push(p)}function c(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||Pb),i.length>1&&i.sort(d||j0),r.length>1&&r.sort(d||j0)}function h(){for(let f=e,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Lb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Q0,n.set(i,[o])):r>=s.length?(o=new Q0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Db(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ue};break;case"SpotLight":t={position:new k,direction:new k,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Fb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ub=0;function Nb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bb(n){let e=new Db,t=Fb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let r=new k,s=new ke,o=new ke;function a(l){let h=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,b=0,E=0,R=0;l.sort(Nb);for(let w=0,M=l.length;w<M;w++){let S=l[w],A=S.color,C=S.intensity,P=S.distance,L=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=A.r*C,f+=A.g*C,d+=A.b*C;else if(S.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(S.sh.coefficients[F],C);R++}else if(S.isDirectionalLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let z=S.shadow,D=t.get(S);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.directionalShadow[u]=D,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=S.shadow.matrix,_++}i.directional[u]=F,u++}else if(S.isSpotLight){let F=e.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(A).multiplyScalar(C),F.distance=P,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,i.spot[x]=F;let z=S.shadow;if(S.map&&(i.spotLightMap[b]=S.map,b++,z.updateMatrices(S),S.castShadow&&E++),i.spotLightMatrix[x]=z.matrix,S.castShadow){let D=t.get(S);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=L,v++}x++}else if(S.isRectAreaLight){let F=e.get(S);F.color.copy(A).multiplyScalar(C),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=F,m++}else if(S.isPointLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){let z=S.shadow,D=t.get(S);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=S.shadow.matrix,y++}i.point[g]=F,g++}else if(S.isHemisphereLight){let F=e.get(S);F.skyColor.copy(S.color).multiplyScalar(C),F.groundColor.copy(S.groundColor).multiplyScalar(C),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==u||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==b||T.numLightProbes!==R)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,T.directionalLength=u,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=b,T.numLightProbes=R,i.version=Ub++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function em(n){let e=new Bb(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ob(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new em(n),e.set(r,[a])):s>=o.length?(a=new em(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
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
}`;function zb(n,e,t){let i=new qr,r=new _e,s=new _e,o=new ut,a=new Za({depthPacking:Ff}),c=new bl,l={},h=t.maxTextureSize,f={[xr]:yn,[yn]:xr,[nn]:nn},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Hb,fragmentShader:kb}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let p=this.type;this.render=function(E,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Mr),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let C=p!==tr&&this.type===tr,P=p===tr&&this.type!==tr;for(let L=0,F=E.length;L<F;L++){let z=E[L],D=z.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let V=D.getFrameExtents();if(r.multiply(V),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/V.x),r.x=s.x*V.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/V.y),r.y=s.y*V.y,D.mapSize.y=s.y)),D.map===null||C===!0||P===!0){let O=this.type!==tr?{minFilter:jn,magFilter:jn}:{};D.map!==null&&D.map.dispose(),D.map=new on(r.x,r.y,O),D.map.texture.name=z.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let U=D.getViewportCount();for(let O=0;O<U;O++){let X=D.getViewport(O);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),A.viewport(o),D.updateMatrices(z,O),i=D.getFrustum(),v(R,T,D.camera,z,this.type)}D.isPointLightShadow!==!0&&this.type===tr&&_(D,T),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,S)};function _(E,R){let T=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new on(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,T,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,T,u,x,null)}function y(E,R,T,w){let M=null,S=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)M=S;else if(M=T.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let A=M.uuid,C=R.uuid,P=l[A];P===void 0&&(P={},l[A]=P);let L=P[C];L===void 0&&(L=M.clone(),P[C]=L,R.addEventListener("dispose",b)),M=L}if(M.visible=R.visible,M.wireframe=R.wireframe,w===tr?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let A=n.properties.get(M);A.light=T}return M}function v(E,R,T,w,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===tr)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let C=e.update(E),P=E.material;if(Array.isArray(P)){let L=C.groups;for(let F=0,z=L.length;F<z;F++){let D=L[F],V=P[D.materialIndex];if(V&&V.visible){let U=y(E,V,w,M);E.onBeforeShadow(n,E,R,T,C,U,D),n.renderBufferDirect(T,null,C,U,E,D),E.onAfterShadow(n,E,R,T,C,U,D)}}}else if(P.visible){let L=y(E,P,w,M);E.onBeforeShadow(n,E,R,T,C,L,null),n.renderBufferDirect(T,null,C,L,E,null),E.onAfterShadow(n,E,R,T,C,L,null)}}let A=E.children;for(let C=0,P=A.length;C<P;C++)v(A[C],R,T,w,M)}function b(E){E.target.removeEventListener("dispose",b);for(let T in l){let w=l[T],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Vb={[Nl]:Bl,[Ol]:zl,[Hl]:Vl,[bs]:kl,[Bl]:Nl,[zl]:Ol,[Vl]:Hl,[kl]:bs};function Gb(n,e){function t(){let j=!1,Ee=new ut,Ce=null,Be=new ut(0,0,0,0);return{setMask:function(Te){Ce!==Te&&!j&&(n.colorMask(Te,Te,Te,Te),Ce=Te)},setLocked:function(Te){j=Te},setClear:function(Te,we,Le,Fe,qe){qe===!0&&(Te*=Fe,we*=Fe,Le*=Fe),Ee.set(Te,we,Le,Fe),Be.equals(Ee)===!1&&(n.clearColor(Te,we,Le,Fe),Be.copy(Ee))},reset:function(){j=!1,Ce=null,Be.set(-1,0,0,0)}}}function i(){let j=!1,Ee=!1,Ce=null,Be=null,Te=null;return{setReversed:function(we){if(Ee!==we){let Le=e.get("EXT_clip_control");we?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Ee=we;let Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return Ee},setTest:function(we){we?K(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(we){Ce!==we&&!j&&(n.depthMask(we),Ce=we)},setFunc:function(we){if(Ee&&(we=Vb[we]),Be!==we){switch(we){case Nl:n.depthFunc(n.NEVER);break;case Bl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Hl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=we}},setLocked:function(we){j=we},setClear:function(we){Te!==we&&(Ee&&(we=1-we),n.clearDepth(we),Te=we)},reset:function(){j=!1,Ce=null,Be=null,Te=null,Ee=!1}}}function r(){let j=!1,Ee=null,Ce=null,Be=null,Te=null,we=null,Le=null,Fe=null,qe=null;return{setTest:function(Ke){j||(Ke?K(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Ke){Ee!==Ke&&!j&&(n.stencilMask(Ke),Ee=Ke)},setFunc:function(Ke,It,Gt){(Ce!==Ke||Be!==It||Te!==Gt)&&(n.stencilFunc(Ke,It,Gt),Ce=Ke,Be=It,Te=Gt)},setOp:function(Ke,It,Gt){(we!==Ke||Le!==It||Fe!==Gt)&&(n.stencilOp(Ke,It,Gt),we=Ke,Le=It,Fe=Gt)},setLocked:function(Ke){j=Ke},setClear:function(Ke){qe!==Ke&&(n.clearStencil(Ke),qe=Ke)},reset:function(){j=!1,Ee=null,Ce=null,Be=null,Te=null,we=null,Le=null,Fe=null,qe=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,E=null,R=new Ue(0,0,0),T=0,w=!1,M=null,S=null,A=null,C=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=z>=2);let V=null,U={},O=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),Y=new ut().fromArray(O),ae=new ut().fromArray(X);function oe(j,Ee,Ce,Be){let Te=new Uint8Array(4),we=n.createTexture();n.bindTexture(j,we),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Ce;Le++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Ee+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return we}let $={};$[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(bs),ee(!1),Z(wf),K(n.CULL_FACE),W(Mr);function K(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function me(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function be(j,Ee){return f[j]!==Ee?(n.bindFramebuffer(j,Ee),f[j]=Ee,j===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ee),j===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Me(j,Ee){let Ce=u,Be=!1;if(j){Ce=d.get(Ee),Ce===void 0&&(Ce=[],d.set(Ee,Ce));let Te=j.textures;if(Ce.length!==Te.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Le=Te.length;we<Le;we++)Ce[we]=n.COLOR_ATTACHMENT0+we;Ce.length=Te.length,Be=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ce)}function Pe(j){return g!==j?(n.useProgram(j),g=j,!0):!1}let Xe={[Wr]:n.FUNC_ADD,[Xp]:n.FUNC_SUBTRACT,[qp]:n.FUNC_REVERSE_SUBTRACT};Xe[Yp]=n.MIN,Xe[Zp]=n.MAX;let B={[$p]:n.ZERO,[Kp]:n.ONE,[Fl]:n.SRC_COLOR,[ol]:n.SRC_ALPHA,[t0]:n.SRC_ALPHA_SATURATE,[Ul]:n.DST_COLOR,[jp]:n.DST_ALPHA,[Jp]:n.ONE_MINUS_SRC_COLOR,[al]:n.ONE_MINUS_SRC_ALPHA,[e0]:n.ONE_MINUS_DST_COLOR,[Qp]:n.ONE_MINUS_DST_ALPHA,[n0]:n.CONSTANT_COLOR,[i0]:n.ONE_MINUS_CONSTANT_COLOR,[r0]:n.CONSTANT_ALPHA,[s0]:n.ONE_MINUS_CONSTANT_ALPHA};function W(j,Ee,Ce,Be,Te,we,Le,Fe,qe,Ke){if(j===Mr){x===!0&&(me(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),j!==Dl){if(j!==m||Ke!==w){if((p!==Wr||v!==Wr)&&(n.blendEquation(n.FUNC_ADD),p=Wr,v=Wr),Ke)switch(j){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case Sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,y=null,b=null,E=null,R.set(0,0,0),T=0,m=j,w=Ke}return}Te=Te||Ee,we=we||Ce,Le=Le||Be,(Ee!==p||Te!==v)&&(n.blendEquationSeparate(Xe[Ee],Xe[Te]),p=Ee,v=Te),(Ce!==_||Be!==y||we!==b||Le!==E)&&(n.blendFuncSeparate(B[Ce],B[Be],B[we],B[Le]),_=Ce,y=Be,b=we,E=Le),(Fe.equals(R)===!1||qe!==T)&&(n.blendColor(Fe.r,Fe.g,Fe.b,qe),R.copy(Fe),T=qe),m=j,w=!1}function J(j,Ee){j.side===nn?me(n.CULL_FACE):K(n.CULL_FACE);let Ce=j.side===yn;Ee&&(Ce=!Ce),ee(Ce),j.blending===_s&&j.transparent===!1?W(Mr):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);let Be=j.stencilWrite;a.setTest(Be),Be&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),se(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(j){M!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),M=j)}function Z(j){j!==Vp?(K(n.CULL_FACE),j!==S&&(j===wf?n.cullFace(n.BACK):j===Gp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),S=j}function re(j){j!==A&&(F&&n.lineWidth(j),A=j)}function se(j,Ee,Ce){j?(K(n.POLYGON_OFFSET_FILL),(C!==Ee||P!==Ce)&&(n.polygonOffset(Ee,Ce),C=Ee,P=Ce)):me(n.POLYGON_OFFSET_FILL)}function le(j){j?K(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function ye(j){j===void 0&&(j=n.TEXTURE0+L-1),V!==j&&(n.activeTexture(j),V=j)}function Se(j,Ee,Ce){Ce===void 0&&(V===null?Ce=n.TEXTURE0+L-1:Ce=V);let Be=U[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},U[Ce]=Be),(Be.type!==j||Be.texture!==Ee)&&(V!==Ce&&(n.activeTexture(Ce),V=Ce),n.bindTexture(j,Ee||$[j]),Be.type=j,Be.texture=Ee)}function N(){let j=U[V];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ie(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function te(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(j){Y.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Y.copy(j))}function ve(j){ae.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),ae.copy(j))}function Re(j,Ee){let Ce=l.get(Ee);Ce===void 0&&(Ce=new WeakMap,l.set(Ee,Ce));let Be=Ce.get(j);Be===void 0&&(Be=n.getUniformBlockIndex(Ee,j.name),Ce.set(j,Be))}function Ae(j,Ee){let Be=l.get(Ee).get(j);c.get(Ee)!==Be&&(n.uniformBlockBinding(Ee,Be,j.__bindingPointIndex),c.set(Ee,Be))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,U={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,E=null,R=new Ue(0,0,0),T=0,w=!1,M=null,S=null,A=null,C=null,P=null,Y.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:me,bindFramebuffer:be,drawBuffers:Me,useProgram:Pe,setBlending:W,setMaterial:J,setFlipSided:ee,setCullFace:Z,setLineWidth:re,setPolygonOffset:se,setScissorTest:le,activeTexture:ye,bindTexture:Se,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:G,texImage2D:ne,texImage3D:te,updateUBOMapping:Re,uniformBlockBinding:Ae,texStorage2D:fe,texStorage3D:ie,texSubImage2D:Q,texSubImage3D:ue,compressedTexSubImage2D:q,compressedTexSubImage3D:pe,scissor:de,viewport:ve,reset:Ne}}function Wb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,I){return u?new OffscreenCanvas(N,I):Ca("canvas")}function x(N,I,G){let Q=1,ue=Se(N);if((ue.width>G||ue.height>G)&&(Q=G/Math.max(ue.width,ue.height)),Q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let q=Math.floor(Q*ue.width),pe=Math.floor(Q*ue.height);f===void 0&&(f=g(q,pe));let fe=I?g(q,pe):f;return fe.width=q,fe.height=pe,fe.getContext("2d").drawImage(N,0,0,q,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+q+"x"+pe+")."),fe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,I,G,Q,ue=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let q=I;if(I===n.RED&&(G===n.FLOAT&&(q=n.R32F),G===n.HALF_FLOAT&&(q=n.R16F),G===n.UNSIGNED_BYTE&&(q=n.R8)),I===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.R8UI),G===n.UNSIGNED_SHORT&&(q=n.R16UI),G===n.UNSIGNED_INT&&(q=n.R32UI),G===n.BYTE&&(q=n.R8I),G===n.SHORT&&(q=n.R16I),G===n.INT&&(q=n.R32I)),I===n.RG&&(G===n.FLOAT&&(q=n.RG32F),G===n.HALF_FLOAT&&(q=n.RG16F),G===n.UNSIGNED_BYTE&&(q=n.RG8)),I===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RG8UI),G===n.UNSIGNED_SHORT&&(q=n.RG16UI),G===n.UNSIGNED_INT&&(q=n.RG32UI),G===n.BYTE&&(q=n.RG8I),G===n.SHORT&&(q=n.RG16I),G===n.INT&&(q=n.RG32I)),I===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(q=n.RGB16UI),G===n.UNSIGNED_INT&&(q=n.RGB32UI),G===n.BYTE&&(q=n.RGB8I),G===n.SHORT&&(q=n.RGB16I),G===n.INT&&(q=n.RGB32I)),I===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),G===n.UNSIGNED_INT&&(q=n.RGBA32UI),G===n.BYTE&&(q=n.RGBA8I),G===n.SHORT&&(q=n.RGBA16I),G===n.INT&&(q=n.RGBA32I)),I===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),I===n.RGBA){let pe=ue?Aa:yt.getTransfer(Q);G===n.FLOAT&&(q=n.RGBA32F),G===n.HALF_FLOAT&&(q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(q=pe===wt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(N,I){let G;return N?I===null||I===wr||I===Lo?G=n.DEPTH24_STENCIL8:I===fi?G=n.DEPTH32F_STENCIL8:I===Po&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===wr||I===Lo?G=n.DEPTH_COMPONENT24:I===fi?G=n.DEPTH_COMPONENT32F:I===Po&&(G=n.DEPTH_COMPONENT16),G}function b(N,I){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==jn&&N.minFilter!==Tt?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function E(N){let I=N.target;I.removeEventListener("dispose",E),T(I),I.isVideoTexture&&h.delete(I)}function R(N){let I=N.target;I.removeEventListener("dispose",R),M(I)}function T(N){let I=i.get(N);if(I.__webglInit===void 0)return;let G=N.source,Q=d.get(G);if(Q){let ue=Q[I.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(N),Object.keys(Q).length===0&&d.delete(G)}i.remove(N)}function w(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let G=N.source,Q=d.get(G);delete Q[I.__cacheKey],o.memory.textures--}function M(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let ue=0;ue<I.__webglFramebuffer[Q].length;ue++)n.deleteFramebuffer(I.__webglFramebuffer[Q][ue]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let G=N.textures;for(let Q=0,ue=G.length;Q<ue;Q++){let q=i.get(G[Q]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(G[Q])}i.remove(N)}let S=0;function A(){S=0}function C(){let N=S;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),S+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function L(N,I){let G=i.get(N);if(N.isVideoTexture&&le(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let Q=N.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,N,I);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+I)}function F(N,I){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){$(G,N,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+I)}function z(N,I){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){$(G,N,I);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+I)}function D(N,I){let G=i.get(N);if(N.version>0&&G.__version!==N.version){K(G,N,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+I)}let V={[zt]:n.REPEAT,[Gr]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},U={[jn]:n.NEAREST,[p0]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[Tt]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[Ut]:n.LINEAR_MIPMAP_LINEAR},O={[v0]:n.NEVER,[E0]:n.ALWAYS,[x0]:n.LESS,[Uf]:n.LEQUAL,[y0]:n.EQUAL,[M0]:n.GEQUAL,[_0]:n.GREATER,[b0]:n.NOTEQUAL};function X(N,I){if(I.type===fi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Tt||I.magFilter===Yl||I.magFilter===ja||I.magFilter===Ut||I.minFilter===Tt||I.minFilter===Yl||I.minFilter===ja||I.minFilter===Ut)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,V[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,V[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,V[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,U[I.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,U[I.minFilter]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,O[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===jn||I.minFilter!==ja&&I.minFilter!==Ut||I.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Y(N,I){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",E));let Q=I.source,ue=d.get(Q);ue===void 0&&(ue={},d.set(Q,ue));let q=P(I);if(q!==N.__cacheKey){ue[q]===void 0&&(ue[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ue[q].usedTimes++;let pe=ue[N.__cacheKey];pe!==void 0&&(ue[N.__cacheKey].usedTimes--,pe.usedTimes===0&&w(I)),N.__cacheKey=q,N.__webglTexture=ue[q].texture}return G}function ae(N,I,G){return Math.floor(Math.floor(N/G)/I)}function oe(N,I,G,Q){let q=N.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,G,Q,I.data);else{q.sort((te,de)=>te.start-de.start);let pe=0;for(let te=1;te<q.length;te++){let de=q[pe],ve=q[te],Re=de.start+de.count,Ae=ae(ve.start,I.width,4),Ne=ae(de.start,I.width,4);ve.start<=Re+1&&Ae===Ne&&ae(ve.start+ve.count-1,I.width,4)===Ae?de.count=Math.max(de.count,ve.start+ve.count-de.start):(++pe,q[pe]=ve)}q.length=pe+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),ie=n.getParameter(n.UNPACK_SKIP_PIXELS),ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let te=0,de=q.length;te<de;te++){let ve=q[te],Re=Math.floor(ve.start/4),Ae=Math.ceil(ve.count/4),Ne=Re%I.width,j=Math.floor(Re/I.width),Ee=Ae,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,Ne,j,Ee,Ce,G,Q,I.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function $(N,I,G){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let ue=Y(N,I),q=I.source;t.bindTexture(Q,N.__webglTexture,n.TEXTURE0+G);let pe=i.get(q);if(q.version!==pe.__version||ue===!0){t.activeTexture(n.TEXTURE0+G);let fe=yt.getPrimaries(yt.workingColorSpace),ie=I.colorSpace===Sr?null:yt.getPrimaries(I.colorSpace),ne=I.colorSpace===Sr||fe===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=x(I.image,!1,r.maxTextureSize);te=ye(I,te);let de=s.convert(I.format,I.colorSpace),ve=s.convert(I.type),Re=y(I.internalFormat,de,ve,I.colorSpace,I.isVideoTexture);X(Q,I);let Ae,Ne=I.mipmaps,j=I.isVideoTexture!==!0,Ee=pe.__version===void 0||ue===!0,Ce=q.dataReady,Be=b(I,te);if(I.isDepthTexture)Re=v(I.format===Do,I.type),Ee&&(j?t.texStorage2D(n.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,ve,null));else if(I.isDataTexture)if(Ne.length>0){j&&Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,ve,Ae.data);I.generateMipmaps=!1}else j?(Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height),Ce&&oe(I,te,de,ve)):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,ve,te.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){j&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,Ne[0].width,Ne[0].height,te.depth);for(let Te=0,we=Ne.length;Te<we;Te++)if(Ae=Ne[Te],I.format!==Qn)if(de!==null)if(j){if(Ce)if(I.layerUpdates.size>0){let Le=Gf(Ae.width,Ae.height,I.format,I.type);for(let Fe of I.layerUpdates){let qe=Ae.data.subarray(Fe*Le/Ae.data.BYTES_PER_ELEMENT,(Fe+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Fe,Ae.width,Ae.height,1,de,qe)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,ve,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,de,ve,Ae.data)}else{j&&Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],I.format!==Qn?de!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,ve,Ae.data)}else if(I.isDataArrayTexture)if(j){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,te.width,te.height,te.depth),Ce)if(I.layerUpdates.size>0){let Te=Gf(te.width,te.height,I.format,I.type);for(let we of I.layerUpdates){let Le=te.data.subarray(we*Te/te.data.BYTES_PER_ELEMENT,(we+1)*Te/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,te.width,te.height,1,de,ve,Le)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,ve,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,de,ve,te.data);else if(I.isData3DTexture)j?(Ee&&t.texStorage3D(n.TEXTURE_3D,Be,Re,te.width,te.height,te.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,ve,te.data)):t.texImage3D(n.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,de,ve,te.data);else if(I.isFramebufferTexture){if(Ee)if(j)t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height);else{let Te=te.width,we=te.height;for(let Le=0;Le<Be;Le++)t.texImage2D(n.TEXTURE_2D,Le,Re,Te,we,0,de,ve,null),Te>>=1,we>>=1}}else if(Ne.length>0){if(j&&Ee){let Te=Se(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,de,ve,Ae):t.texImage2D(n.TEXTURE_2D,Te,Re,de,ve,Ae);I.generateMipmaps=!1}else if(j){if(Ee){let Te=Se(te);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,ve,te)}else t.texImage2D(n.TEXTURE_2D,0,Re,de,ve,te);m(I)&&p(Q),pe.__version=q.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function K(N,I,G){if(I.image.length!==6)return;let Q=Y(N,I),ue=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+G);let q=i.get(ue);if(ue.version!==q.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let pe=yt.getPrimaries(yt.workingColorSpace),fe=I.colorSpace===Sr?null:yt.getPrimaries(I.colorSpace),ie=I.colorSpace===Sr||pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ne=I.isCompressedTexture||I.image[0].isCompressedTexture,te=I.image[0]&&I.image[0].isDataTexture,de=[];for(let we=0;we<6;we++)!ne&&!te?de[we]=x(I.image[we],!0,r.maxCubemapSize):de[we]=te?I.image[we].image:I.image[we],de[we]=ye(I,de[we]);let ve=de[0],Re=s.convert(I.format,I.colorSpace),Ae=s.convert(I.type),Ne=y(I.internalFormat,Re,Ae,I.colorSpace),j=I.isVideoTexture!==!0,Ee=q.__version===void 0||Q===!0,Ce=ue.dataReady,Be=b(I,ve);X(n.TEXTURE_CUBE_MAP,I);let Te;if(ne){j&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,ve.width,ve.height);for(let we=0;we<6;we++){Te=de[we].mipmaps;for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];I.format!==Qn?Re!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,0,0,Fe.width,Fe.height,Re,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,Ne,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,0,0,Fe.width,Fe.height,Re,Ae,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,Ne,Fe.width,Fe.height,0,Re,Ae,Fe.data)}}}else{if(Te=I.mipmaps,j&&Ee){Te.length>0&&Be++;let we=Se(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,we.width,we.height)}for(let we=0;we<6;we++)if(te){j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de[we].width,de[we].height,Re,Ae,de[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,de[we].width,de[we].height,0,Re,Ae,de[we].data);for(let Le=0;Le<Te.length;Le++){let qe=Te[Le].image[we].image;j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,0,0,qe.width,qe.height,Re,Ae,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,Ne,qe.width,qe.height,0,Re,Ae,qe.data)}}else{j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Re,Ae,de[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,Re,Ae,de[we]);for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,0,0,Re,Ae,Fe.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,Ne,Re,Ae,Fe.image[we])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),q.__version=ue.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function me(N,I,G,Q,ue,q){let pe=s.convert(G.format,G.colorSpace),fe=s.convert(G.type),ie=y(G.internalFormat,pe,fe,G.colorSpace),ne=i.get(I),te=i.get(G);if(te.__renderTarget=I,!ne.__hasExternalTextures){let de=Math.max(1,I.width>>q),ve=Math.max(1,I.height>>q);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,q,ie,de,ve,I.depth,0,pe,fe,null):t.texImage2D(ue,q,ie,de,ve,0,pe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),se(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ue,te.__webglTexture,0,re(I)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ue,te.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(N,I,G){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let Q=I.depthTexture,ue=Q&&Q.isDepthTexture?Q.type:null,q=v(I.stencilBuffer,ue),pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=re(I);se(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,q,I.width,I.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,q,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,q,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,N)}else{let Q=I.textures;for(let ue=0;ue<Q.length;ue++){let q=Q[ue],pe=s.convert(q.format,q.colorSpace),fe=s.convert(q.type),ie=y(q.internalFormat,pe,fe,q.colorSpace),ne=re(I);G&&se(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ie,I.width,I.height):se(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,ie,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ie,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let ue=Q.__webglTexture,q=re(I);if(I.depthTexture.format===Mo)se(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(I.depthTexture.format===Do)se(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Pe(N){let I=i.get(N),G=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let Q=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let ue=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",ue)};Q.addEventListener("dispose",ue),I.__depthDisposeCallback=ue}I.__boundDepthTexture=Q}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Q=N.texture.mipmaps;Q&&Q.length>0?Me(I.__webglFramebuffer[0],N):Me(I.__webglFramebuffer,N)}else if(G){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),be(I.__webglDepthbuffer[Q],N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,q)}}else{let Q=N.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),be(I.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(N,I,G){let Q=i.get(N);I!==void 0&&me(Q.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Pe(N)}function B(N){let I=N.texture,G=i.get(N),Q=i.get(I);N.addEventListener("dispose",R);let ue=N.textures,q=N.isWebGLCubeRenderTarget===!0,pe=ue.length>1;if(pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),q){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let ie=0;ie<I.mipmaps.length;ie++)G.__webglFramebuffer[fe][ie]=n.createFramebuffer()}else G.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<I.mipmaps.length;fe++)G.__webglFramebuffer[fe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pe)for(let fe=0,ie=ue.length;fe<ie;fe++){let ne=i.get(ue[fe]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&se(N)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){let ie=ue[fe];G.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let ne=s.convert(ie.format,ie.colorSpace),te=s.convert(ie.type),de=y(ie.internalFormat,ne,te,ie.colorSpace,N.isXRRenderTarget===!0),ve=re(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,de,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),be(G.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),X(n.TEXTURE_CUBE_MAP,I);for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)me(G.__webglFramebuffer[fe][ie],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ie);else me(G.__webglFramebuffer[fe],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(I)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let fe=0,ie=ue.length;fe<ie;fe++){let ne=ue[fe],te=i.get(ne),de=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),X(de,ne),me(G.__webglFramebuffer,N,ne,n.COLOR_ATTACHMENT0+fe,de,0),m(ne)&&p(de)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),X(fe,I),I.mipmaps&&I.mipmaps.length>0)for(let ie=0;ie<I.mipmaps.length;ie++)me(G.__webglFramebuffer[ie],N,I,n.COLOR_ATTACHMENT0,fe,ie);else me(G.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,fe,0);m(I)&&p(fe),t.unbindTexture()}N.depthBuffer&&Pe(N)}function W(N){let I=N.textures;for(let G=0,Q=I.length;G<Q;G++){let ue=I[G];if(m(ue)){let q=_(N),pe=i.get(ue).__webglTexture;t.bindTexture(q,pe),p(q),t.unbindTexture()}}}let J=[],ee=[];function Z(N){if(N.samples>0){if(se(N)===!1){let I=N.textures,G=N.width,Q=N.height,ue=n.COLOR_BUFFER_BIT,q=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(N),fe=I.length>1;if(fe)for(let ne=0;ne<I.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ie=N.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ne=0;ne<I.length;ne++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ne]);let te=i.get(I[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,G,Q,0,0,G,Q,ue,n.NEAREST),c===!0&&(J.length=0,ee.length=0,J.push(n.COLOR_ATTACHMENT0+ne),N.depthBuffer&&N.resolveDepthBuffer===!1&&(J.push(q),ee.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ne=0;ne<I.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ne]);let te=i.get(I[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function re(N){return Math.min(r.maxSamples,N.samples)}function se(N){let I=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function le(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function ye(N,I){let G=N.colorSpace,Q=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==Ms&&G!==Sr&&(yt.getTransfer(G)===wt?(Q!==Qn||ue!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),I}function Se(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=A,this.setTexture2D=L,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=D,this.rebindTextures=Xe,this.setupRenderTarget=B,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se}function Xb(n,e){function t(i,r=Sr){let s,o=yt.getTransfer(r);if(i===mi)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rf)return n.BYTE;if(i===Cf)return n.SHORT;if(i===Po)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===wr)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===nr)return n.HALF_FLOAT;if(i===Lf)return n.ALPHA;if(i===Df)return n.RGB;if(i===Qn)return n.RGBA;if(i===Mo)return n.DEPTH_COMPONENT;if(i===Do)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Qa)return n.RED_INTEGER;if(i===$r)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===ec||i===tc||i===nc||i===ic)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ec)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ec)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===eh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===sh||i===oh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===rh||i===sh)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===oh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ah||i===ch||i===lh||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===vh||i===xh||i===yh||i===_h)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ah)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_h)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bh||i===Mh||i===Eh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bh)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Sh||i===Th||i===Ah)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===wh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Sh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Th)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ah)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mt({vertexShader:qb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new rt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends yr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new nd,p={},_=t.getContextAttributes(),y=null,v=null,b=[],E=[],R=new _e,T=null,w=new Kt;w.viewport=new ut;let M=new Kt;M.viewport=new ut;let S=[w,M],A=new Ll,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=b[$];return K===void 0&&(K=new To,b[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=b[$];return K===void 0&&(K=new To,b[$]=K),K.getGripSpace()},this.getHand=function($){let K=b[$];return K===void 0&&(K=new To,b[$]=K),K.getHandSpace()};function L($){let K=E.indexOf($.inputSource);if(K===-1)return;let me=b[K];me!==void 0&&(me.update($.inputSource,$.frame,l||o),me.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",z);for(let $=0;$<b.length;$++){let K=E[$];K!==null&&(E[$]=null,b[$].disconnect(K))}C=null,P=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),u=null,d=null,f=null,r=null,v=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,be=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?Do:Mo,be=_.stencil?Lo:wr);let Pe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new on(d.textureWidth,d.textureHeight,{format:Qn,type:mi,depthTexture:new Oa(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new on(u.framebufferWidth,u.framebufferHeight,{format:Qn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z($){for(let K=0;K<$.removed.length;K++){let me=$.removed[K],be=E.indexOf(me);be>=0&&(E[be]=null,b[be].disconnect(me))}for(let K=0;K<$.added.length;K++){let me=$.added[K],be=E.indexOf(me);if(be===-1){for(let Pe=0;Pe<b.length;Pe++)if(Pe>=E.length){E.push(me),be=Pe;break}else if(E[Pe]===null){E[Pe]=me,be=Pe;break}if(be===-1)break}let Me=b[be];Me&&Me.connect(me)}}let D=new k,V=new k;function U($,K,me){D.setFromMatrixPosition(K.matrixWorld),V.setFromMatrixPosition(me.matrixWorld);let be=D.distanceTo(V),Me=K.projectionMatrix.elements,Pe=me.projectionMatrix.elements,Xe=Me[14]/(Me[10]-1),B=Me[14]/(Me[10]+1),W=(Me[9]+1)/Me[5],J=(Me[9]-1)/Me[5],ee=(Me[8]-1)/Me[0],Z=(Pe[8]+1)/Pe[0],re=Xe*ee,se=Xe*Z,le=be/(-ee+Z),ye=le*-ee;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ye),$.translateZ(le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Me[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Se=Xe+le,N=B+le,I=re-ye,G=se+(be-ye),Q=W*B/N*Se,ue=J*B/N*Se;$.projectionMatrix.makePerspective(I,G,Q,ue,Se,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function O($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let K=$.near,me=$.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(me=m.depthFar)),A.near=M.near=w.near=K,A.far=M.far=w.far=me,(C!==A.near||P!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,P=A.far),A.layers.mask=$.layers.mask|6,w.layers.mask=A.layers.mask&3,M.layers.mask=A.layers.mask&5;let be=$.parent,Me=A.cameras;O(A,be);for(let Pe=0;Pe<Me.length;Pe++)O(Me[Pe],be);Me.length===2?U(A,w,M):A.projectionMatrix.copy(w.projectionMatrix),X($,A,be)};function X($,K,me){me===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(me.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Eo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function($){return p[$]};let Y=null;function ae($,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let me=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let be=!1;me.length!==A.cameras.length&&(A.cameras.length=0,be=!0);for(let B=0;B<me.length;B++){let W=me[B],J=null;if(u!==null)J=u.getViewport(W);else{let Z=f.getViewSubImage(d,W);J=Z.viewport,B===0&&(e.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(v))}let ee=S[B];ee===void 0&&(ee=new Kt,ee.layers.enable(B),ee.viewport=new ut,S[B]=ee),ee.matrix.fromArray(W.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(W.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(J.x,J.y,J.width,J.height),B===0&&(A.matrix.copy(ee.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),be===!0&&A.cameras.push(ee)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(me[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let B=0;B<me.length;B++){let W=me[B].camera;if(W){let J=p[W];J||(J=new Ha,p[W]=J);let ee=f.getCameraImage(W);J.sourceTexture=ee}}}}for(let me=0;me<b.length;me++){let be=E[me],Me=b[me];be!==null&&Me!==void 0&&Me.update(be,K,l||o)}Y&&Y($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let oe=new tm;oe.setAnimationLoop(ae),this.setAnimationLoop=function($){Y=$},this.dispose=function(){}}},Hs=new fn,Zb=new ke;function $b(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Hs.copy(v),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(Hs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Kb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(g(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let E=e.render.frame;s[_.id]!==E&&(d(_),s[_.id]=E)}function h(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,R=v.length;E<R;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=T.length;w<M;w++){let S=T[w];if(u(S,E,w,b)===!0){let A=S.__offset,C=Array.isArray(S.value)?S.value:[S.value],P=0;for(let L=0;L<C.length;L++){let F=C[L],z=x(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,A+P,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,y,v,b){let E=_.value,R=y+"_"+v;if(b[R]===void 0)return typeof E=="number"||typeof E=="boolean"?b[R]=E:b[R]=E.clone(),!0;{let T=b[R];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return b[R]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let R=0,T=y.length;R<T;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,S=w.length;M<S;M++){let A=w[M],C=Array.isArray(A.value)?A.value:[A.value];for(let P=0,L=C.length;P<L;P++){let F=C[P],z=x(F),D=v%b,V=D%z.boundary,U=D+V;v+=V,U!==0&&b-U<z.storage&&(v+=b-U),A.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=v,v+=z.storage}}}let E=v%b;return E>0&&(v+=b-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Dh=class{constructor(e={}){let{canvas:t=w0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Ft;let E=0,R=0,T=null,w=-1,M=null,S=new ut,A=new ut,C=null,P=new Ue(0),L=0,F=t.width,z=t.height,D=1,V=null,U=null,O=new ut(0,0,F,z),X=new ut(0,0,F,z),Y=!1,ae=new qr,oe=!1,$=!1,K=new ke,me=new k,be=new ut,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Xe(){return T===null?D:1}let B=i;function W(H,ce){return t.getContext(H,ce)}try{let H={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),B===null){let ce="webgl2";if(B=W(ce,H),B===null)throw W(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let J,ee,Z,re,se,le,ye,Se,N,I,G,Q,ue,q,pe,fe,ie,ne,te,de,ve,Re,Ae,Ne;function j(){J=new p_(B),J.init(),Re=new Xb(B,J),ee=new a_(B,J,e,Re),Z=new Gb(B,J),ee.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),re=new v_(B),se=new Ib,le=new Wb(B,J,Z,se,ee,Re,re),ye=new l_(v),Se=new d_(v),N=new Ev(B),Ae=new s_(B,N),I=new m_(B,N,re,Ae),G=new y_(B,I,N,re),te=new x_(B,ee,le),fe=new c_(se),Q=new Cb(v,ye,Se,J,ee,Ae,fe),ue=new $b(v,se),q=new Lb,pe=new Ob(J),ne=new r_(v,ye,Se,Z,G,u,c),ie=new zb(v,G,ee),Ne=new Kb(B,re,ee,Z),de=new o_(B,J,re),ve=new g_(B,J,re),re.programs=Q.programs,v.capabilities=ee,v.extensions=J,v.properties=se,v.renderLists=q,v.shadowMap=ie,v.state=Z,v.info=re}j();let Ee=new id(v,B);this.xr=Ee,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let H=J.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=J.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(H){H!==void 0&&(D=H,this.setSize(F,z,!1))},this.getSize=function(H){return H.set(F,z)},this.setSize=function(H,ce,ge=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=H,z=ce,t.width=Math.floor(H*D),t.height=Math.floor(ce*D),ge===!0&&(t.style.width=H+"px",t.style.height=ce+"px"),this.setViewport(0,0,H,ce)},this.getDrawingBufferSize=function(H){return H.set(F*D,z*D).floor()},this.setDrawingBufferSize=function(H,ce,ge){F=H,z=ce,D=ge,t.width=Math.floor(H*ge),t.height=Math.floor(ce*ge),this.setViewport(0,0,H,ce)},this.getCurrentViewport=function(H){return H.copy(S)},this.getViewport=function(H){return H.copy(O)},this.setViewport=function(H,ce,ge,xe){H.isVector4?O.set(H.x,H.y,H.z,H.w):O.set(H,ce,ge,xe),Z.viewport(S.copy(O).multiplyScalar(D).round())},this.getScissor=function(H){return H.copy(X)},this.setScissor=function(H,ce,ge,xe){H.isVector4?X.set(H.x,H.y,H.z,H.w):X.set(H,ce,ge,xe),Z.scissor(A.copy(X).multiplyScalar(D).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(H){Z.setScissorTest(Y=H)},this.setOpaqueSort=function(H){V=H},this.setTransparentSort=function(H){U=H},this.getClearColor=function(H){return H.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(H=!0,ce=!0,ge=!0){let xe=0;if(H){let he=!1;if(T!==null){let De=T.texture.format;he=De===Ql||De===jl||De===Qa}if(he){let De=T.texture.type,He=De===mi||De===wr||De===Po||De===Lo||De===$l||De===Kl,We=ne.getClearColor(),Ge=ne.getClearAlpha(),tt=We.r,it=We.g,$e=We.b;He?(g[0]=tt,g[1]=it,g[2]=$e,g[3]=Ge,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=tt,x[1]=it,x[2]=$e,x[3]=Ge,B.clearBufferiv(B.COLOR,0,x))}else xe|=B.COLOR_BUFFER_BIT}ce&&(xe|=B.DEPTH_BUFFER_BIT),ge&&(xe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ne.dispose(),q.dispose(),pe.dispose(),se.dispose(),ye.dispose(),Se.dispose(),G.dispose(),Ae.dispose(),Ne.dispose(),Q.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Gt),Ee.removeEventListener("sessionend",Ni),xi.stop()};function Ce(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let H=re.autoReset,ce=ie.enabled,ge=ie.autoUpdate,xe=ie.needsUpdate,he=ie.type;j(),re.autoReset=H,ie.enabled=ce,ie.autoUpdate=ge,ie.needsUpdate=xe,ie.type=he}function Te(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function we(H){let ce=H.target;ce.removeEventListener("dispose",we),Le(ce)}function Le(H){Fe(H),se.remove(H)}function Fe(H){let ce=se.get(H).programs;ce!==void 0&&(ce.forEach(function(ge){Q.releaseProgram(ge)}),H.isShaderMaterial&&Q.releaseShaderCache(H))}this.renderBufferDirect=function(H,ce,ge,xe,he,De){ce===null&&(ce=Me);let He=he.isMesh&&he.matrixWorld.determinant()<0,We=Ug(H,ce,ge,xe,he);Z.setMaterial(xe,He);let Ge=ge.index,tt=1;if(xe.wireframe===!0){if(Ge=I.getWireframeAttribute(ge),Ge===void 0)return;tt=2}let it=ge.drawRange,$e=ge.attributes.position,mt=it.start*tt,St=(it.start+it.count)*tt;De!==null&&(mt=Math.max(mt,De.start*tt),St=Math.min(St,(De.start+De.count)*tt)),Ge!==null?(mt=Math.max(mt,0),St=Math.min(St,Ge.count)):$e!=null&&(mt=Math.max(mt,0),St=Math.min(St,$e.count));let $t=St-mt;if($t<0||$t===1/0)return;Ae.setup(he,xe,We,ge,Ge);let Lt,At=de;if(Ge!==null&&(Lt=N.get(Ge),At=ve,At.setIndex(Lt)),he.isMesh)xe.wireframe===!0?(Z.setLineWidth(xe.wireframeLinewidth*Xe()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(he.isLine){let et=xe.linewidth;et===void 0&&(et=1),Z.setLineWidth(et*Xe()),he.isLineSegments?At.setMode(B.LINES):he.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else he.isPoints?At.setMode(B.POINTS):he.isSprite&&At.setMode(B.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))At.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let et=he._multiDrawStarts,Wt=he._multiDrawCounts,bt=he._multiDrawCount,ci=Ge?N.get(Ge).bytesPerElement:1,so=se.get(xe).currentProgram.getUniforms();for(let li=0;li<bt;li++)so.setValue(B,"_gl_DrawID",li),At.render(et[li]/ci,Wt[li])}else if(he.isInstancedMesh)At.renderInstances(mt,$t,he.count);else if(ge.isInstancedBufferGeometry){let et=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Wt=Math.min(ge.instanceCount,et);At.renderInstances(mt,$t,Wt)}else At.render(mt,$t)};function qe(H,ce,ge){H.transparent===!0&&H.side===nn&&H.forceSinglePass===!1?(H.side=yn,H.needsUpdate=!0,Fc(H,ce,ge),H.side=xr,H.needsUpdate=!0,Fc(H,ce,ge),H.side=nn):Fc(H,ce,ge)}this.compile=function(H,ce,ge=null){ge===null&&(ge=H),p=pe.get(ge),p.init(ce),y.push(p),ge.traverseVisible(function(he){he.isLight&&he.layers.test(ce.layers)&&(p.pushLight(he),he.castShadow&&p.pushShadow(he))}),H!==ge&&H.traverseVisible(function(he){he.isLight&&he.layers.test(ce.layers)&&(p.pushLight(he),he.castShadow&&p.pushShadow(he))}),p.setupLights();let xe=new Set;return H.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let De=he.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let We=De[He];qe(We,ge,he),xe.add(We)}else qe(De,ge,he),xe.add(De)}),p=y.pop(),xe},this.compileAsync=function(H,ce,ge=null){let xe=this.compile(H,ce,ge);return new Promise(he=>{function De(){if(xe.forEach(function(He){se.get(He).currentProgram.isReady()&&xe.delete(He)}),xe.size===0){he(H);return}setTimeout(De,10)}J.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ke=null;function It(H){Ke&&Ke(H)}function Gt(){xi.stop()}function Ni(){xi.start()}let xi=new tm;xi.setAnimationLoop(It),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(H){Ke=H,Ee.setAnimationLoop(H),H===null?xi.stop():xi.start()},Ee.addEventListener("sessionstart",Gt),Ee.addEventListener("sessionend",Ni),this.render=function(H,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(ce),ce=Ee.getCamera()),H.isScene===!0&&H.onBeforeRender(v,H,ce,T),p=pe.get(H,y.length),p.init(ce),y.push(p),K.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),ae.setFromProjectionMatrix(K,Ei,ce.reversedDepth),$=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,$),m=q.get(H,_.length),m.init(),_.push(m),Ee.enabled===!0&&Ee.isPresenting===!0){let De=v.xr.getDepthSensingMesh();De!==null&&Lu(De,ce,-1/0,v.sortObjects)}Lu(H,ce,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(V,U),Pe=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Pe&&ne.addToRenderList(m,H),this.info.render.frame++,oe===!0&&fe.beginShadows();let ge=p.state.shadowsArray;ie.render(ge,H,ce),oe===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=m.opaque,he=m.transmissive;if(p.setupLights(),ce.isArrayCamera){let De=ce.cameras;if(he.length>0)for(let He=0,We=De.length;He<We;He++){let Ge=De[He];sp(xe,he,H,Ge)}Pe&&ne.render(H);for(let He=0,We=De.length;He<We;He++){let Ge=De[He];rp(m,H,Ge,Ge.viewport)}}else he.length>0&&sp(xe,he,H,ce),Pe&&ne.render(H),rp(m,H,ce);T!==null&&R===0&&(le.updateMultisampleRenderTarget(T),le.updateRenderTargetMipmap(T)),H.isScene===!0&&H.onAfterRender(v,H,ce),Ae.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],oe===!0&&fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Lu(H,ce,ge,xe){if(H.visible===!1)return;if(H.layers.test(ce.layers)){if(H.isGroup)ge=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(ce);else if(H.isLight)p.pushLight(H),H.castShadow&&p.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||ae.intersectsSprite(H)){xe&&be.setFromMatrixPosition(H.matrixWorld).applyMatrix4(K);let He=G.update(H),We=H.material;We.visible&&m.push(H,He,We,ge,be.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||ae.intersectsObject(H))){let He=G.update(H),We=H.material;if(xe&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),be.copy(H.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),be.copy(He.boundingSphere.center)),be.applyMatrix4(H.matrixWorld).applyMatrix4(K)),Array.isArray(We)){let Ge=He.groups;for(let tt=0,it=Ge.length;tt<it;tt++){let $e=Ge[tt],mt=We[$e.materialIndex];mt&&mt.visible&&m.push(H,He,mt,ge,be.z,$e)}}else We.visible&&m.push(H,He,We,ge,be.z,null)}}let De=H.children;for(let He=0,We=De.length;He<We;He++)Lu(De[He],ce,ge,xe)}function rp(H,ce,ge,xe){let he=H.opaque,De=H.transmissive,He=H.transparent;p.setupLightsView(ge),oe===!0&&fe.setGlobalState(v.clippingPlanes,ge),xe&&Z.viewport(S.copy(xe)),he.length>0&&Dc(he,ce,ge),De.length>0&&Dc(De,ce,ge),He.length>0&&Dc(He,ce,ge),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function sp(H,ce,ge,xe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[xe.id]===void 0&&(p.state.transmissionRenderTarget[xe.id]=new on(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?nr:mi,minFilter:Ut,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let De=p.state.transmissionRenderTarget[xe.id],He=xe.viewport||S;De.setSize(He.z*v.transmissionResolutionScale,He.w*v.transmissionResolutionScale);let We=v.getRenderTarget(),Ge=v.getActiveCubeFace(),tt=v.getActiveMipmapLevel();v.setRenderTarget(De),v.getClearColor(P),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&ne.render(ge);let it=v.toneMapping;v.toneMapping=Er;let $e=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),p.setupLightsView(xe),oe===!0&&fe.setGlobalState(v.clippingPlanes,xe),Dc(H,ge,xe),le.updateMultisampleRenderTarget(De),le.updateRenderTargetMipmap(De),J.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let St=0,$t=ce.length;St<$t;St++){let Lt=ce[St],At=Lt.object,et=Lt.geometry,Wt=Lt.material,bt=Lt.group;if(Wt.side===nn&&At.layers.test(xe.layers)){let ci=Wt.side;Wt.side=yn,Wt.needsUpdate=!0,op(At,ge,xe,et,Wt,bt),Wt.side=ci,Wt.needsUpdate=!0,mt=!0}}mt===!0&&(le.updateMultisampleRenderTarget(De),le.updateRenderTargetMipmap(De))}v.setRenderTarget(We,Ge,tt),v.setClearColor(P,L),$e!==void 0&&(xe.viewport=$e),v.toneMapping=it}function Dc(H,ce,ge){let xe=ce.isScene===!0?ce.overrideMaterial:null;for(let he=0,De=H.length;he<De;he++){let He=H[he],We=He.object,Ge=He.geometry,tt=He.group,it=He.material;it.allowOverride===!0&&xe!==null&&(it=xe),We.layers.test(ge.layers)&&op(We,ce,ge,Ge,it,tt)}}function op(H,ce,ge,xe,he,De){H.onBeforeRender(v,ce,ge,xe,he,De),H.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),he.onBeforeRender(v,ce,ge,xe,H,De),he.transparent===!0&&he.side===nn&&he.forceSinglePass===!1?(he.side=yn,he.needsUpdate=!0,v.renderBufferDirect(ge,ce,xe,he,H,De),he.side=xr,he.needsUpdate=!0,v.renderBufferDirect(ge,ce,xe,he,H,De),he.side=nn):v.renderBufferDirect(ge,ce,xe,he,H,De),H.onAfterRender(v,ce,ge,xe,he,De)}function Fc(H,ce,ge){ce.isScene!==!0&&(ce=Me);let xe=se.get(H),he=p.state.lights,De=p.state.shadowsArray,He=he.state.version,We=Q.getParameters(H,he.state,De,ce,ge),Ge=Q.getProgramCacheKey(We),tt=xe.programs;xe.environment=H.isMeshStandardMaterial?ce.environment:null,xe.fog=ce.fog,xe.envMap=(H.isMeshStandardMaterial?Se:ye).get(H.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&H.envMap===null?ce.environmentRotation:H.envMapRotation,tt===void 0&&(H.addEventListener("dispose",we),tt=new Map,xe.programs=tt);let it=tt.get(Ge);if(it!==void 0){if(xe.currentProgram===it&&xe.lightsStateVersion===He)return cp(H,We),it}else We.uniforms=Q.getUniforms(H),H.onBeforeCompile(We,v),it=Q.acquireProgram(We,Ge),tt.set(Ge,it),xe.uniforms=We.uniforms;let $e=xe.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&($e.clippingPlanes=fe.uniform),cp(H,We),xe.needsLights=Bg(H),xe.lightsStateVersion=He,xe.needsLights&&($e.ambientLightColor.value=he.state.ambient,$e.lightProbe.value=he.state.probe,$e.directionalLights.value=he.state.directional,$e.directionalLightShadows.value=he.state.directionalShadow,$e.spotLights.value=he.state.spot,$e.spotLightShadows.value=he.state.spotShadow,$e.rectAreaLights.value=he.state.rectArea,$e.ltc_1.value=he.state.rectAreaLTC1,$e.ltc_2.value=he.state.rectAreaLTC2,$e.pointLights.value=he.state.point,$e.pointLightShadows.value=he.state.pointShadow,$e.hemisphereLights.value=he.state.hemi,$e.directionalShadowMap.value=he.state.directionalShadowMap,$e.directionalShadowMatrix.value=he.state.directionalShadowMatrix,$e.spotShadowMap.value=he.state.spotShadowMap,$e.spotLightMatrix.value=he.state.spotLightMatrix,$e.spotLightMap.value=he.state.spotLightMap,$e.pointShadowMap.value=he.state.pointShadowMap,$e.pointShadowMatrix.value=he.state.pointShadowMatrix),xe.currentProgram=it,xe.uniformsList=null,it}function ap(H){if(H.uniformsList===null){let ce=H.currentProgram.getUniforms();H.uniformsList=No.seqWithValue(ce.seq,H.uniforms)}return H.uniformsList}function cp(H,ce){let ge=se.get(H);ge.outputColorSpace=ce.outputColorSpace,ge.batching=ce.batching,ge.batchingColor=ce.batchingColor,ge.instancing=ce.instancing,ge.instancingColor=ce.instancingColor,ge.instancingMorph=ce.instancingMorph,ge.skinning=ce.skinning,ge.morphTargets=ce.morphTargets,ge.morphNormals=ce.morphNormals,ge.morphColors=ce.morphColors,ge.morphTargetsCount=ce.morphTargetsCount,ge.numClippingPlanes=ce.numClippingPlanes,ge.numIntersection=ce.numClipIntersection,ge.vertexAlphas=ce.vertexAlphas,ge.vertexTangents=ce.vertexTangents,ge.toneMapping=ce.toneMapping}function Ug(H,ce,ge,xe,he){ce.isScene!==!0&&(ce=Me),le.resetTextureUnits();let De=ce.fog,He=xe.isMeshStandardMaterial?ce.environment:null,We=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ms,Ge=(xe.isMeshStandardMaterial?Se:ye).get(xe.envMap||He),tt=xe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,it=!!ge.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),$e=!!ge.morphAttributes.position,mt=!!ge.morphAttributes.normal,St=!!ge.morphAttributes.color,$t=Er;xe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&($t=v.toneMapping);let Lt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,At=Lt!==void 0?Lt.length:0,et=se.get(xe),Wt=p.state.lights;if(oe===!0&&($===!0||H!==M)){let Bn=H===M&&xe.id===w;fe.setState(xe,H,Bn)}let bt=!1;xe.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Wt.state.version||et.outputColorSpace!==We||he.isBatchedMesh&&et.batching===!1||!he.isBatchedMesh&&et.batching===!0||he.isBatchedMesh&&et.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&et.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&et.instancing===!1||!he.isInstancedMesh&&et.instancing===!0||he.isSkinnedMesh&&et.skinning===!1||!he.isSkinnedMesh&&et.skinning===!0||he.isInstancedMesh&&et.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&et.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&et.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&et.instancingMorph===!1&&he.morphTexture!==null||et.envMap!==Ge||xe.fog===!0&&et.fog!==De||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==fe.numPlanes||et.numIntersection!==fe.numIntersection)||et.vertexAlphas!==tt||et.vertexTangents!==it||et.morphTargets!==$e||et.morphNormals!==mt||et.morphColors!==St||et.toneMapping!==$t||et.morphTargetsCount!==At)&&(bt=!0):(bt=!0,et.__version=xe.version);let ci=et.currentProgram;bt===!0&&(ci=Fc(xe,ce,he));let so=!1,li=!1,ua=!1,Xt=ci.getUniforms(),yi=et.uniforms;if(Z.useProgram(ci.program)&&(so=!0,li=!0,ua=!0),xe.id!==w&&(w=xe.id,li=!0),so||M!==H){Z.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),Xt.setValue(B,"projectionMatrix",H.projectionMatrix),Xt.setValue(B,"viewMatrix",H.matrixWorldInverse);let Zn=Xt.map.cameraPosition;Zn!==void 0&&Zn.setValue(B,me.setFromMatrixPosition(H.matrixWorld)),ee.logarithmicDepthBuffer&&Xt.setValue(B,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&Xt.setValue(B,"isOrthographic",H.isOrthographicCamera===!0),M!==H&&(M=H,li=!0,ua=!0)}if(he.isSkinnedMesh){Xt.setOptional(B,he,"bindMatrix"),Xt.setOptional(B,he,"bindMatrixInverse");let Bn=he.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Xt.setValue(B,"boneTexture",Bn.boneTexture,le))}he.isBatchedMesh&&(Xt.setOptional(B,he,"batchingTexture"),Xt.setValue(B,"batchingTexture",he._matricesTexture,le),Xt.setOptional(B,he,"batchingIdTexture"),Xt.setValue(B,"batchingIdTexture",he._indirectTexture,le),Xt.setOptional(B,he,"batchingColorTexture"),he._colorsTexture!==null&&Xt.setValue(B,"batchingColorTexture",he._colorsTexture,le));let _i=ge.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&te.update(he,ge,ci),(li||et.receiveShadow!==he.receiveShadow)&&(et.receiveShadow=he.receiveShadow,Xt.setValue(B,"receiveShadow",he.receiveShadow)),xe.isMeshGouraudMaterial&&xe.envMap!==null&&(yi.envMap.value=Ge,yi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),xe.isMeshStandardMaterial&&xe.envMap===null&&ce.environment!==null&&(yi.envMapIntensity.value=ce.environmentIntensity),li&&(Xt.setValue(B,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&Ng(yi,ua),De&&xe.fog===!0&&ue.refreshFogUniforms(yi,De),ue.refreshMaterialUniforms(yi,xe,D,z,p.state.transmissionRenderTarget[H.id]),No.upload(B,ap(et),yi,le)),xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(No.upload(B,ap(et),yi,le),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&Xt.setValue(B,"center",he.center),Xt.setValue(B,"modelViewMatrix",he.modelViewMatrix),Xt.setValue(B,"normalMatrix",he.normalMatrix),Xt.setValue(B,"modelMatrix",he.matrixWorld),xe.isShaderMaterial||xe.isRawShaderMaterial){let Bn=xe.uniformsGroups;for(let Zn=0,Du=Bn.length;Zn<Du;Zn++){let us=Bn[Zn];Ne.update(us,ci),Ne.bind(us,ci)}}return ci}function Ng(H,ce){H.ambientLightColor.needsUpdate=ce,H.lightProbe.needsUpdate=ce,H.directionalLights.needsUpdate=ce,H.directionalLightShadows.needsUpdate=ce,H.pointLights.needsUpdate=ce,H.pointLightShadows.needsUpdate=ce,H.spotLights.needsUpdate=ce,H.spotLightShadows.needsUpdate=ce,H.rectAreaLights.needsUpdate=ce,H.hemisphereLights.needsUpdate=ce}function Bg(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(H,ce,ge){let xe=se.get(H);xe.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),se.get(H.texture).__webglTexture=ce,se.get(H.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:ge,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,ce){let ge=se.get(H);ge.__webglFramebuffer=ce,ge.__useDefaultFramebuffer=ce===void 0};let Og=B.createFramebuffer();this.setRenderTarget=function(H,ce=0,ge=0){T=H,E=ce,R=ge;let xe=!0,he=null,De=!1,He=!1;if(H){let Ge=se.get(H);if(Ge.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(B.FRAMEBUFFER,null),xe=!1;else if(Ge.__webglFramebuffer===void 0)le.setupRenderTarget(H);else if(Ge.__hasExternalTextures)le.rebindTextures(H,se.get(H.texture).__webglTexture,se.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let $e=H.depthTexture;if(Ge.__boundDepthTexture!==$e){if($e!==null&&se.has($e)&&(H.width!==$e.image.width||H.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(H)}}let tt=H.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(He=!0);let it=se.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(it[ce])?he=it[ce][ge]:he=it[ce],De=!0):H.samples>0&&le.useMultisampledRTT(H)===!1?he=se.get(H).__webglMultisampledFramebuffer:Array.isArray(it)?he=it[ge]:he=it,S.copy(H.viewport),A.copy(H.scissor),C=H.scissorTest}else S.copy(O).multiplyScalar(D).floor(),A.copy(X).multiplyScalar(D).floor(),C=Y;if(ge!==0&&(he=Og),Z.bindFramebuffer(B.FRAMEBUFFER,he)&&xe&&Z.drawBuffers(H,he),Z.viewport(S),Z.scissor(A),Z.setScissorTest(C),De){let Ge=se.get(H.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ge.__webglTexture,ge)}else if(He){let Ge=ce;for(let tt=0;tt<H.textures.length;tt++){let it=se.get(H.textures[tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+tt,it.__webglTexture,ge,Ge)}}else if(H!==null&&ge!==0){let Ge=se.get(H.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,ge)}w=-1},this.readRenderTargetPixels=function(H,ce,ge,xe,he,De,He,We=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=se.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge){Z.bindFramebuffer(B.FRAMEBUFFER,Ge);try{let tt=H.textures[We],it=tt.format,$e=tt.type;if(!ee.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=H.width-xe&&ge>=0&&ge<=H.height-he&&(H.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We),B.readPixels(ce,ge,xe,he,Re.convert(it),Re.convert($e),De))}finally{let tt=T!==null?se.get(T).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(H,ce,ge,xe,he,De,He,We=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=se.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge)if(ce>=0&&ce<=H.width-xe&&ge>=0&&ge<=H.height-he){Z.bindFramebuffer(B.FRAMEBUFFER,Ge);let tt=H.textures[We],it=tt.format,$e=tt.type;if(!ee.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.bufferData(B.PIXEL_PACK_BUFFER,De.byteLength,B.STREAM_READ),H.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We),B.readPixels(ce,ge,xe,he,Re.convert(it),Re.convert($e),0);let St=T!==null?se.get(T).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,St);let $t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await S0(B,$t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,De),B.deleteBuffer(mt),B.deleteSync($t),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,ce=null,ge=0){let xe=Math.pow(2,-ge),he=Math.floor(H.image.width*xe),De=Math.floor(H.image.height*xe),He=ce!==null?ce.x:0,We=ce!==null?ce.y:0;le.setTexture2D(H,0),B.copyTexSubImage2D(B.TEXTURE_2D,ge,0,0,He,We,he,De),Z.unbindTexture()};let Hg=B.createFramebuffer(),kg=B.createFramebuffer();this.copyTextureToTexture=function(H,ce,ge=null,xe=null,he=0,De=null){De===null&&(he!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=he,he=0):De=0);let He,We,Ge,tt,it,$e,mt,St,$t,Lt=H.isCompressedTexture?H.mipmaps[De]:H.image;if(ge!==null)He=ge.max.x-ge.min.x,We=ge.max.y-ge.min.y,Ge=ge.isBox3?ge.max.z-ge.min.z:1,tt=ge.min.x,it=ge.min.y,$e=ge.isBox3?ge.min.z:0;else{let _i=Math.pow(2,-he);He=Math.floor(Lt.width*_i),We=Math.floor(Lt.height*_i),H.isDataArrayTexture?Ge=Lt.depth:H.isData3DTexture?Ge=Math.floor(Lt.depth*_i):Ge=1,tt=0,it=0,$e=0}xe!==null?(mt=xe.x,St=xe.y,$t=xe.z):(mt=0,St=0,$t=0);let At=Re.convert(ce.format),et=Re.convert(ce.type),Wt;ce.isData3DTexture?(le.setTexture3D(ce,0),Wt=B.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(le.setTexture2DArray(ce,0),Wt=B.TEXTURE_2D_ARRAY):(le.setTexture2D(ce,0),Wt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,ce.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,ce.unpackAlignment);let bt=B.getParameter(B.UNPACK_ROW_LENGTH),ci=B.getParameter(B.UNPACK_IMAGE_HEIGHT),so=B.getParameter(B.UNPACK_SKIP_PIXELS),li=B.getParameter(B.UNPACK_SKIP_ROWS),ua=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Lt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Lt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,it),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$e);let Xt=H.isDataArrayTexture||H.isData3DTexture,yi=ce.isDataArrayTexture||ce.isData3DTexture;if(H.isDepthTexture){let _i=se.get(H),Bn=se.get(ce),Zn=se.get(_i.__renderTarget),Du=se.get(Bn.__renderTarget);Z.bindFramebuffer(B.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,Du.__webglFramebuffer);for(let us=0;us<Ge;us++)Xt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,se.get(H).__webglTexture,he,$e+us),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,se.get(ce).__webglTexture,De,$t+us)),B.blitFramebuffer(tt,it,He,We,mt,St,He,We,B.DEPTH_BUFFER_BIT,B.NEAREST);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(he!==0||H.isRenderTargetTexture||se.has(H)){let _i=se.get(H),Bn=se.get(ce);Z.bindFramebuffer(B.READ_FRAMEBUFFER,Hg),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,kg);for(let Zn=0;Zn<Ge;Zn++)Xt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_i.__webglTexture,he,$e+Zn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_i.__webglTexture,he),yi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bn.__webglTexture,De,$t+Zn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bn.__webglTexture,De),he!==0?B.blitFramebuffer(tt,it,He,We,mt,St,He,We,B.COLOR_BUFFER_BIT,B.NEAREST):yi?B.copyTexSubImage3D(Wt,De,mt,St,$t+Zn,tt,it,He,We):B.copyTexSubImage2D(Wt,De,mt,St,tt,it,He,We);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else yi?H.isDataTexture||H.isData3DTexture?B.texSubImage3D(Wt,De,mt,St,$t,He,We,Ge,At,et,Lt.data):ce.isCompressedArrayTexture?B.compressedTexSubImage3D(Wt,De,mt,St,$t,He,We,Ge,At,Lt.data):B.texSubImage3D(Wt,De,mt,St,$t,He,We,Ge,At,et,Lt):H.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,De,mt,St,He,We,At,et,Lt.data):H.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,De,mt,St,Lt.width,Lt.height,At,Lt.data):B.texSubImage2D(B.TEXTURE_2D,De,mt,St,He,We,At,et,Lt);B.pixelStorei(B.UNPACK_ROW_LENGTH,bt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ci),B.pixelStorei(B.UNPACK_SKIP_PIXELS,so),B.pixelStorei(B.UNPACK_SKIP_ROWS,li),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ua),De===0&&ce.generateMipmaps&&B.generateMipmap(Wt),Z.unbindTexture()},this.initRenderTarget=function(H){se.get(H).__webglFramebuffer===void 0&&le.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?le.setTextureCube(H,0):H.isData3DTexture?le.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?le.setTexture2DArray(H,0):le.setTexture2D(H,0),Z.unbindTexture()},this.resetState=function(){E=0,R=0,T=null,Z.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var sd=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,am=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,Jb=`
  uniform float layer;
  ${am}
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
`,cm=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,lm=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,jb=`
  uniform vec2 size;
  ${cm}
  ${lm}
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
`,hm=`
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
`,Qb=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${sd}
  ${hm}
  ${lm}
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
`,e3=`
  ${sd}
  ${hm}
  ${am}
  ${cm}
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
`,t3=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,n3=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${sd}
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
`,i3="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function r3(n,e,t){let i=new ki,r=new Es,s=new ze(new rt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let h=[s.geometry],f={depthBuffer:!1,type:mi},d={...f,minFilter:Ut,magFilter:Tt};function u(A,C,P={}){let L=new Mt({vertexShader:i3,fragmentShader:A,uniforms:C,defines:P,depthTest:!1,depthWrite:!1});return h.push(L),L}function g(A,C,P=!0,L=0){s.material=C,A.texture.generateMipmaps=P&&A.texture.minFilter===Ut,n.setRenderTarget(A,L),n.render(i,r)}let x=64,m=x.toFixed(1),p={value:0},_=new La(x,x,x,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=zt;let y=u(Jb,{layer:p},{SIZE:m});for(let A=0;A<x;A++)p.value=A,g(_,y,A===x-1,A);let v={value:_.texture},b=new on(1024,704,f);g(b,u(jb,{noise:v,size:{value:new _e(1024,704)}})),h.push(_,b);let E=e*2,R=Math.round(e*1.17),T=new on(E,R,d),w=new on(E,R,{...d,format:$r});g(w,u(e3,{noise:v,extent:{value:e}}));let M=u(Qb,{noise:v,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),S=8;T.scissorTest=!0;for(let A=0;A<S;A++){let C=Math.floor(R*A/S);T.scissor.set(0,C,E,Math.floor(R*(A+1)/S)-C),g(T,M,A===S-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let A of h)A.dispose();return{clouds:T,surface:w,extent:e,users:0}}var Nh=new WeakMap;function s3(n){let e=Nh.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),Nh.delete(n))}function om(n,e=new k){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var Uh=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function o3(n,e=new k){let i=Math.floor(n/9.5),r=n-i*9.5,s=nt.smoothstep(r,2,3.3)*(1-nt.smoothstep(r,3.3,6.6)),[o,a]=Uh[(i*2%Uh.length+Uh.length)%Uh.length];return e.set(o,a,s)}function Bh(n){let e=om(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new k}},i=new Mt({uniforms:t,vertexShader:t3,fragmentShader:n3,depthWrite:!1}),r=new ze(new rt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new _e,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,h=Nh.get(c);if(!(o===c&&h?.extent>=l&&t.clouds.value===h.clouds.texture&&t.surface.value===h.surface.texture)){if(!h||h.extent<l){let f=r3(c,l,l>704?96:64);h&&(h.clouds.dispose(),h.surface.dispose(),f.users=h.users),Nh.set(c,h=f)}o||h.users++,o=c,t.clouds.value=h.clouds.texture,t.surface.value=h.surface.texture}},i.addEventListener("dispose",()=>{o&&s3(o),o=null}),n.add(r);function a(c,l){let h=Number.isFinite(l?.dawn)?nt.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),o3(c,t.strike.value)),t.night.value=1-nt.smoothstep(h,.08,.4),om(h,e)}return{update:a,sun:e}}function Nt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ze,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in s){let f=um(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let g=um(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function um(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Je(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Tr=Math.PI*2,Ho=461329,oc=1579814,od=662328,Oh=1127786,Un=15115087,Wi=16764291,Gi=9391138,sc=4275002,Hh=2301730,ac=15125937;function Vs(n){let e=new Map;function t(c,l,h,f=0,d=0,u=0){let g=h.index?h.toNonIndexed():h;g.translate(f,d,u);let x=g.attributes.position,m=new Ue(l),p=new Float32Array(x.count*3),_=new Float32Array(x.count*2);for(let y=0;y<x.count;y++)m.toArray(p,3*y),_[y*2]=(x.getX(y)+x.getZ(y)*.38)/95,_[y*2+1]=(x.getY(y)+x.getZ(y)*.19)/95;g.setAttribute("color",new Je(p,3)),g.setAttribute("uv",new Je(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,h,f,d,u){let g=new gt(h.map(([x,m])=>new _e(x,m)));t(c,l,new xn(g,{depth:d,bevelEnabled:u>0,bevelSegments:3,bevelThickness:u,bevelSize:u}),0,0,f-d-u)}function r(c,l,h,f,d=8){let u=new ei(h.map(g=>new k(...g)));t(c,l,new Vi(u,(h.length-1)*5,f,d))}function s(c,l,h,f,d,u,g,x=u,m=40){let p=new Rt(u,x,g,m).rotateX(Math.PI/2);t(c,l,p,h,f,d-g/2)}function o(c,l,h,f,d,u,g){t(c,l,new pn(u,g,8,u>25?56:28),h,f,d)}function a(c=!1){for(let[l,h]of e){let f=Nt(h),d=new ze(f,l);if(n.add(d),c){let u=d.clone();u.scale.x=-1,n.add(u)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function dm(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new di(t);return r.colorSpace=Ft,r.anisotropy=4,r}function a3(){let n=dm(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Tr/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=zt;let e=(t,i,r)=>new st({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new tn({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new tn({vertexColors:!0})}}function pm(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let f=h*Tr/8,d=f+(a?1:-1)*Tr/16,u=s*(h%2?.74:1),g=[u*Math.cos(f),u*Math.sin(f),0],x=[s*.29*Math.cos(d),s*.29*Math.sin(d),.4];c.push(0,0,s*.26,...a?g:x,...a?x:g)}let l=new Ze;l.setAttribute("position",new Ie(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?Wi:Un,l,t,i,r)}}function c3(n,{metal:e,shell:t,edge:i}){let r=Vs(n),s=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Ss(s(x).map(([m,p])=>new _e(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,_]of[[a,-27,od,7],[c,-15,ac,7]]){let y=o(x);r.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let h=o(c).map(([x,m])=>[x*.944,m-12]);r.plate(t,oc,[...h,[980,-1300],[-980,-1300]],0,21,5);let f=o(l).map(([x,m])=>[x*.94,m-3]);r.plate(t,395535,[...f,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,_,y,v]of[[a,0,-22,10,Ho,t],[a,4,-14,2.7,Wi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Gi,e],[c,3,-9,3.4,Un,e],[c,5,-7,1.25,Wi,e],[l,4,6,4,oc,e],[l,0,9,1.1,Gi,e]])r.wire(v,y,s(x).map(([b,E])=>[b,E+m,p]),_);r.wire(e,Un,s(c).map(([x,m])=>[.944*x,m-12,2]),2.4),r.finish();let d=Vs(n),u=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,od,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,_,y]of[[24,-29,25,oc,t],[15,-14,13,Gi,e],[10,-8,8,ac,t],[1,-5,3,Wi,e],[0,-2,1,10344186,i],[20,-4,2,Un,e],[39,-9,4,Gi,e]])d.wire(y,_,u.map(([v,b],E)=>[v+x*Math.min(1,E/3),b,m-(E===0?32:0)]),p);d.wire(e,Gi,g.map(([x,m])=>[x+18,m,-17]),12),d.wire(e,Wi,g.map(([x,m])=>[x+16,m,-6]),3),d.wire(e,Un,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,Un,702,-71,0,4,8,5,12),d.finish(!0)}function fm(n){let e=n==="attitude",t=n==="trim",i=dm(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;r.fillRect(-h/2,52*l,h,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Tr),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Tr/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=h?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),r.restore(),!e&&h&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new tn({map:i,color:new Ue(1.65,1.65,1.65)})}function l3(n,{metal:e,shell:t,edge:i,lamp:r}){let s=Vs(n),o=fm("trim");function a(p,_,y,v){s.disc(t,Ho,_,y,7,v+7,9,v+10),s.disc(e,Gi,_,y,12,v+4,6,v+7),s.rim(e,Wi,_,y,12,v+3,2.3),s.rim(e,Ho,_,y,13,v,1.55);let b=new ze(new Si(v,64),p==="trim"?o:fm(p));return b.position.set(_,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,Un,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,Gi,p*_,y,5,4.3,5,5,12),s.disc(e,Ho,p*_,y,5.4,2,1,2,6)}s.finish();let f=new pt,d=Vs(f);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,Wi,0,0,4,4,3,5,16),d.finish();let u=f.clone();f.position.copy(l.position),u.position.copy(h.position),n.add(f,u);let g=Vs(n),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Gi,x,12,18,5),g.plate(e,Wi,x,14,5,3),g.plate(t,oc,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,Un,m,12,16,5),g.plate(t,Oh,m,14,4,2);for(let p=0;p<3;p++){let _=364+28*p;g.disc(e,Ho,_,-313,19,12,4,13,24),g.rim(e,Un,_,-313,19,9.5,1.8),g.cast(r,16777215,new Qt(8,16,10).scale(1,1,.49),_,-313,19)}for(let[p,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Ho,p,_,y+2,20,3,21),g.disc(e,Gi,p,_,y+12,16,10,18);for(let v=0;v<20;v++){let b=Tr*v/20;g.cast(e,Un,new dt(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),_+16.6*Math.sin(b),y+7)}g.rim(e,Wi,p,_,y+12,15.5,1.4),g.disc(e,Un,p,_,y+12.5,14.3,2),g.wire(e,Gi,[[p-5,_+12,y+13],[p-2,_+5,y+13]],1)}return g.finish(!0),{needle:f,second:u,horizon:c}}function h3(n,{glove:e,metal:t}){let i=new k(278,42,10),r=new k(.61,-.51,.67).normalize(),s=new k(-.46,.65,.86).projectOnPlane(r).normalize(),o=new k().crossVectors(r,s),a=new ke().makeBasis(o,r,s).setPosition(i),c=(m,p,_=0)=>new k(Math.sin(_)*p,m,Math.cos(_)*p).applyMatrix4(a);function l(m,p,_,y=0,v=Tr){let b=_.map(([R,T])=>new _e(T,R)),E=new zi(b,Math.ceil(32*v/Tr),y,v);n.cast(m,p,E.applyMatrix4(a))}let h=(m,p,_)=>n.wire(t,Un,m.map(([y,v])=>c(y,v,p).toArray()),_,6);l(e,sc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,ac,d,-.44,.97);for(let m of[-.44,.53])h(d,m,1.25);l(e,ac,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,od,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,Un,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let u=c(103,50.5);pm(n,t,u.x,u.y,u.z,14,new jt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],v=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[_+5,p-1,-22],[_,p-4,-7],[_+4,p-8,7]];n.wire(e,Hh,v,y,12),n.cast(e,sc,new Qt(y,12,8).scale(1,.98,1.2),...v[5]),n.wire(e,sc,v.slice(1,5),y+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Hh,x,16,14),n.wire(e,sc,x.slice(1,4),17.2,14),n.cast(e,sc,new Qt(15.9,16,12),...x[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function u3(n,e){let{shell:t,glove:i,metal:r}=e,s=Vs(n);s.plate(t,oc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Gi,0,0,7,59,41,56),s.disc(t,Oh,0,0,21,51,15,60),s.rim(r,Un,0,0,21,48.5,4.4),s.disc(i,Hh,0,0,22,44,6),s.rim(r,Wi,0,0,22,43,1.3),pm(s,r,0,0,23,32),s.finish();let o=Vs(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Hh,a,2,20,9),o.plate(r,Un,a,8,5,5),o.plate(t,Oh,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,Un,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,ac,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,Wi,new Qt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Oh,new Qt(20,24,12).scale(1,.42,.76),234,98,-2),h3(o,e),o.finish(!0)}function mm(n){let e=new pt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new pt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=a3();c3(e,i);let r=l3(e,i);u3(t,i),n.add(e);function s(o,a,c){let l=nt.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Tr*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var ym={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Vh=n=>Object.freeze({...ym,...n}),cc=Vh({}),Gs=n=>Vh({mode:"training",...n}),kh=n=>Vh({mode:"rehearsal",...n}),zh=n=>[n,n],gm=2,f3=["contain","outcome","solved"];function d3(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>Vh({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===gm?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===gm?"":"A"});default:return cc}}var vm={approved:zh(Gs({receipt:"Pending"})),pair:zh(Gs({receipt:"AB"})),extra:[Gs({receipt:"AB",releasing:"C"}),Gs({receipt:"AB",blocked:"C"})],queue:zh(Gs({held:"A",counter:"A",receipt:"Pending"}))},xm=Gs({receipt:"A",counter:"A"}),p3=Gs({receipt:"Empty",blocked:"A"});function m3(n,e){return n==="contain"?kh({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?kh({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?kh({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?kh({blocked:"B",counter:"A",receipt:"A"}):cc}function _m(n,e,t){let i=zh(cc),r=cc,s=f3.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?d3(t[o],e?.row??1,!s):cc),s&&(r=m3(n,e?.policy))):Object.hasOwn(vm,n)?i=vm[n]:n==="comparison"&&e?.choice&&(i=[xm,e.choice==="WITHDRAW"?p3:xm]),{wings:i,spine:r}}var g3="ABC",je={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},Kr=17,v3=.42;function x3(n,e=new Float32Array(Kr)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[je.gate]=n.blocked?0:n.held?v3:1,e[je.latch]=n.held?1:0,e[je.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[je.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=g3[i];e[je.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[je.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[je.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[je.clear+i]=n.retired===r?1:0}return e[je.glow]=n.live?1:0,e[je.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Ar=1.1,y3=n=>n*n*(3-2*n);function bm(){let n=new Float32Array(Kr),e=new Float32Array(Kr),t=new Float32Array(Kr),i=new Float32Array(Kr),r=new Float32Array(Kr),s=null,o=null,a=Ar;function c(){let f=!1,d=!1;for(let g=0;g<3;g++){let x=n[je.travel+g],m=e[je.travel+g];Math.min(x,m)<1.5&&Math.max(x,m)>1.5&&(f=!0),Math.abs(x-m)>.01&&(d=!0)}let u=(g,x,m)=>{i[g]=x,r[g]=m};for(let g=0;g<Kr;g++)u(g,.1,.6);e[je.gate]>n[je.gate]?u(je.gate,0,.34):u(je.gate,f?.8:0,f?1:.46),e[je.latch]>n[je.latch]?u(je.latch,d?.62:.1,d?1:.5):u(je.latch,0,.3);for(let g=0;g<3;g++){let x=e[je.lids+g]>n[je.lids+g];u(je.lids+g,x?.04:.5,x?.46:.94);let m=Math.min(n[je.travel+g],e[je.travel+g])>=1.9;if(u(je.travel+g,m?0:.2,m?.42:.92),u(je.clear+g,.12,.84),g<2){let p=e[je.stamps+g]>n[je.stamps+g];u(je.stamps+g,p?.46:0,p?1:.46)}}}function l(f,d=!1){if(f===o&&!(d&&a<Ar))return!1;o=f;let u="";for(let x in ym)u+=f[x]+"|";if(u===s&&!(d&&a<Ar))return!1;let g=s===null;return u!==s&&(n.set(t),x3(f,e),s=u,a=0,c()),(g||d)&&(t.set(e),a=Ar),!0}function h(f){if(a>=Ar)return!1;a=Math.min(Ar,a+Math.max(0,f));let d=a/Ar;for(let u=0;u<Kr;u++){let g=a>=Ar?1:Math.min(1,Math.max(0,(d-i[u])/(r[u]-i[u])));t[u]=g===1?e[u]:n[u]+(e[u]-n[u])*y3(g)}return!0}return{aim:l,advance:h,values:t,settled:()=>a>=Ar}}var rr=Math.PI*2,{lerp:rn,smoothstep:Xi}=nt,dc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function uc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var Tm=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ti(n,e,t){let[i,r,s]=dc[n],o=uc(r,e),a=uc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[uc(i,e),rn(o,a,t),Tm(n,e)+c]}var Wo=Math.atan(.57),Ws=Math.cos(Wo),Jr=Math.sin(Wo),qo=.66,zn=.74,Xo=n=>1.867+.57*n,xd=Xo(zn)+.1,fc=1.471,Gh=.1353,dd=.58,Mm=1.205,pd=[.247,2.141],Am=-.34,gi=(n,e,t,i=0)=>({color:new Ue(n),metal:e,rough:t,kind:i}),_3=0,b3=1,M3=2,E3=3,ad=gi(14194239,.97,.25),_t=gi(16764540,.97,.26),ot=gi(1714745,.6,.5),Ai=gi(5925496,.85,.36),Et=gi(395792,.5,.6),Xh=gi(1124666,.1,.3),Rm={...Xh,kind:b3},Em=gi(15129021,.02,.3,M3),w3=gi(15327176,0,.5),S3=gi(15312196,.2,.5),Cm=gi(11134186,0,.4),T3=gi(12614216,.2,.5),Im=gi(16764540,.2,.5);function Vo(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new Je(o,3)),n.setAttribute("finish",new Je(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function cd(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function A3(n){let{position:e}=n.attributes,{index:t}=n,i=new k,r=new k,s=new k,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var Wh=n=>{let e=Nt(n);for(let t of n)t.dispose();return e};function Bt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new gt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new _e(a,c)));return new xn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function jr(n,e,t,i=.004){let r=new gt(n.map(([s,o])=>new _e(s,o)));return new xn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function R3(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new k;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function qh(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,v)=>y.map((b,E)=>b+v[E]/i),[0,0,0])),c=e?1:i,l=e?i:1,h=0,f=a.map((_,y)=>h+=y?Math.hypot(..._.map((v,b)=>v-a[y-1][b])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((v,b)=>{let E=0;for(let R=0;R<=l;R++){let T=v[(_+R)%i],w=v[(_+R+1)%i];if(r.push(...T),s.push(f[b],E),E+=Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2]),b&&R){let M=y+b*(l+1)+R,S=M-l-1;o.push(S-1,S,M-1,M-1,S,M)}}})}let d=new k,u=new k,g=new k,x=(_,y)=>_.fromArray(r,y*3);if(x(d,o[0]),x(u,o[1]),x(g,o[2]),u.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(u).add(g).divideScalar(3).sub(new k(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let v=r.length/3;for(let R of n[_])r.push(...R),s.push(R[0],R[1]);x(d,v),x(u,v+1),x(g,v+2);let b=new k(...a[_]).sub(new k(...a[y])),E=u.clone().sub(d).cross(g.clone().sub(d)).dot(b)<0;for(let R=1;R<i-1;R++)o.push(v,v+(E?R+1:R),v+(E?R:R+1))}let p=new Ze;return p.setAttribute("position",new Ie(r,3)),p.setAttribute("uv",new Ie(s,2)),p.setIndex(o),p.computeVertexNormals(),p}var md=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*rr/n),Math.sin(i*rr/n))),ko=(n,e=96,t=0,i=rr)=>new zi(n.map(([r,s])=>new _e(r,s)),e,t,i).rotateX(Math.PI/2),zo=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function wm(n,e){let t=new rt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var lc=(n,e=.075)=>n.map(([t,i],r)=>{let[s,o]=n[Math.max(0,r-1)],[a,c]=n[Math.min(n.length-1,r+1)],l=Math.hypot(a-s,c-o)/e,h=(o-c)/l,f=(a-s)/l;return[[t+h,i+f],[t-h,i-f]]}),ld=(n,e,t,i,r,s=9)=>Array.from({length:s+1},(o,a)=>{let c=rn(i,r,a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]}),C3={A:[.38,[...[0,.596].map(n=>[[[n,0],[n+.164,0]],[[.298,1],[.462,1]]]),lc([[.16,.265],[.6,.265]],.068)]],B:[.314,[lc([[.075,0],[.075,1]]),lc([[.075,.925],...ld(.31,.7225,.2025,90,-90),[.075,.52]]),lc([[.075,.52],...ld(.33,.2975,.2225,90,-90),[.075,.075]])]],C:[.44,[lc(ld(.475,.5,.425,48,312,22))]]};function gd(n,e){let[t,i]=C3[n],r=[],s=[];for(let a of i)a.forEach(([c,l],h)=>{let f=r.length/3;for(let[d,u]of[c,l])r.push((d-t)*e,(u-.5)*e,0);h&&s.push(f-1,f+1,f-2,f-2,f+1,f)});let o=new Ze;return o.setAttribute("position",new Ie(r,3)),o.setAttribute("normal",new Ie(r.map((a,c)=>c%3===2?1:0),3)),o.setAttribute("uv",new Ie(r.filter((a,c)=>c%3<2),2)),o.setIndex(s),o}var hd=(n,e)=>{let t=new gt,i=n/2-e;return t.absarc(i,0,e,-Math.PI/2,Math.PI/2).absarc(-i,0,e,Math.PI/2,Math.PI*1.5),t},Yh=(n,e=n)=>new gt([[-n,-e],[n,-e],[n,e],[-n,e]].map(([t,i])=>new _e(t/2,i/2)));function yd(n,e,t=9){return n.holes.push(e),new ti(n,t)}function I3(n,e,t=.0028){let i=e-t*2;return n==="B"?new Qi(i*.54,e*.54,30):yd(Yh(e),Yh(i)).rotateZ(n==="C"?Math.PI/4:0)}function Sm(n,e,t=0){let i=(s,o,a)=>[s,(n==="B"?new Rt(o*.55,o*.55,.006,28).rotateX(Math.PI/2):Bt(o,o,.006,.0014).rotateZ(n==="C"?Math.PI/4:0)).translate(0,0,t+a)],r=[i(Et,e+.006,-6e-4),i({A:S3,B:Cm,C:T3}[n],e,6e-4)];if(n==="C")for(let s of[-.36,-.24,.24,.36])r.push([Et,new rt(e*(.9-Math.abs(s)),.0018).translate(0,s*e,t+.004).rotateZ(Math.PI/4)]);return r}var vd=(n=.03)=>[[ot,Bt(.2,.106,n,.005).translate(0,0,-n/2)],[Et,new ti(hd(.172,.0405),9).translate(0,0,6e-4)],[Im,yd(hd(.1805,.04475),hd(.172,.0405)).translate(0,0,.001)]],Go=(n,e,t,i=.00375)=>[[Et,new Si(i*1.3,12),0],[Ai,new Si(i,12),3e-4],[Et,new rt(i*1.3,i*.3),6e-4],[Et,new rt(i*.3,i*1.3),6e-4]].map(([r,s,o])=>[r,s.translate(n,e,t+o)]),Pm=`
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
  }`,Lm=`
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
  }`,P3=`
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
      float a = speck(vec2(floor(cut.y * 1400.), 3.)), b = speck(vec2(floor(cut.y * 3100.), floor(cut.x * 24.)));
      brushed = mix(1., .91 + .11 * a + .07 * b, near);
      roughnessFactor *= mix(1., .94 + .12 * a, near);
    }
  } else if (kind < 1.5) {
    // The consoles' frieze() at contact angle 1.18, one .024 m cell at a time.
    // Folded on its lines of symmetry, every strand is one of three lines.
    float px = max(length(fwidth(cut)) * .7, 1e-5);
    vec2 p = abs(vec2(fract(cut.x / .024) - .5, cut.y / .024));
    p = vec2(max(p.x, p.y), min(p.x, p.y));
    float strand = min(abs(.4180 * p.x - p.y + .2060), abs(.4180 * p.y - p.x + .2060)) * .9226;
    strand = min(strand, abs(.4124 * p.x + p.y - .2062) * .9245) * .024;
    float line = inked(strand, .0006, px);
    diffuseColor.rgb = mix(diffuseColor.rgb, leaf, line);
    metalnessFactor = mix(metalnessFactor, .96, line);
    roughnessFactor = mix(roughnessFactor, .26, line);
  } else if (kind < 2.5) {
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
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .22, .10), crack * near * .30);
    }
  }
  #ifdef EXTERIOR
    else {
      // The carved feather: a gilt shaft with barbs swept toward the tip, drawn
      // by fraction of its length and chord.
      float along = clamp(cut.x, 0., 1.), off = abs(cut.y - .36);
      float flank = smoothstep(.02, .05, off) * smoothstep(.10, .15, cut.y) * smoothstep(.97, .92, cut.y);
      float barb = comb(along * 46. - off * 11., .24) * flank * (1. - .5 * along);
      float shaft = inked(cut.y - .36, .020 * (1. - along) + .003, max(fwidth(cut.y), 1e-5));
      diffuseColor.rgb = mix(diffuseColor.rgb * (1. - .42 * barb), leaf * 1.15, shaft * .85);
      metalnessFactor = mix(metalnessFactor, .8, shaft * .85);
    }
  #endif`;function ud(n,{exterior:e=!1,iris:t=!1}={}){let i=new st({vertexColors:!0});return(e||t)&&(i.side=nn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(qo).toFixed(6)}, sinToe = ${Math.sin(qo).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${zn.toFixed(4)} * hand, ${xd.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${Pm}
        ${Lm}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${P3}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var Zh=6;function L3(n){return new Mt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${Zh}];
      uniform vec3 runner[${Zh}];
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
      }`})}function D3(n){return new Mt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:nn,forceSinglePass:!0,vertexShader:`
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
      ${Pm}
      ${Lm}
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

        // Lapis to ice for the whole shift. Sunrise crosses the wings from the
        // Sun's side only after dawn passes .7, so gold belongs to the ending.
        float warm = smoothstep(0., 1., dawn * 11.6 - 9.45 - place.x * .62);
        float day = .5 + .5 * min(1., dawn * 2.);
        vec3 fire = vec3(1.75, .66, .13), ice = vec3(.045, .50, 1.02) * day;
        vec3 light = mix(ice, fire, warm);
        light = mix(light, mix(vec3(.16, .86, 1.22) * day, vec3(2.2, 1.35, .62), warm), smoothstep(.55, 1., t) * .8);
        float wave = mood.z * .62 - 1.0 * (s + abs(place.x) * .35);
        wave = mood.z < 15.9 ? exp(-wave * wave * 9.) * smoothstep(0., .4, mood.z) : 0.;
        vec3 ember = vec3(.74, .175, .050) * (1. - .55 * t) + vec3(.010, .034, .075);
        light = mix(light, ember, alert * .94) + fire * wave * .7;

        vec3 mirror = toWorld(reflect(-V, N));
        vec3 seen = surroundings(mirror, .05);
        float fresnel = .035 + .965 * pow(graze, 5.);
        float ahead = max(dot(-toWorld(V), SUN), 0.);
        float through = (.55 * pow(ahead, 14.) + .10 * pow(ahead, 4.)) * dawn * (1. - alert) * warm;
        float within = smoothstep(.5, 1., dawn) * warm;

        // The blade is deep in the middle and clears toward its edges and tip.
        // It stays dark enough to stand off bright cloud and blue enough to
        // leave black sky.
        float cover = body * (mix(.62 + .14 * alert, .30, warm) + .40 * graze * graze * mix(.6, 1., warm));
        float clear = smoothstep(.10, .95, t) * .55 + smoothstep(.30, 1., panel.y) * .45;
        vec3 depths = mix(vec3(.0028, .0165, .0560), vec3(.0065, .0720, .1750), clear * clear) * day;
        depths = mix(depths, vec3(.004, .006, .010), alert * .9);
        vec3 lit = mix(body * depths, cover * vec3(.0007, .0032, .0105), warm);
        lit += body * seen * fresnel * .8;
        lit += light * body * (.27 * bleed + .040 * barb + .20 * rib + .05 * barb * hair + .13 * etch + .30 * farRim);
        lit += fire * body * (through * (.05 + 1.5 * bleed + .8 * barb) + within * (.030 + .26 * bleed + .16 * barb + .12 * etch));

        // Light gathers at the rolled edge, strongest where it faces the Sun.
        vec3 inward = normalize((rimLead > rimTrail ? inLead : inTrail) + vec3(1e-6));
        float q = clamp(rimLead > rimTrail ? lead / wl - 1. : trail / wt - 1., -1., 1.);
        vec3 roll = toWorld(normalize(N * sqrt(1. - q * q * .9) + inward * q));
        float faces = max(dot(-toWorld(inward), SUN), 0.), sunny = faces * warm;
        float power = (rimLead > rimTrail ? 1.35 : .95) * (.80 + .75 * graze) * (1. + 1.2 * sunny + .5 * within);
        // Before then the Sun gilds nothing but the edges turned toward it.
        float kissed = smoothstep(.12, .42, faces) * smoothstep(.2, .5, dawn) * (1. - warm) * (1. - alert);
        vec3 rolled = mix(light, vec3(1.70, .80, .27), kissed * .9) * power * (1.15 - .45 * q * q);
        rolled += .25 * surroundings(reflect(-toWorld(V), roll), .1) * mix(.4, 1., warm);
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
      }`})}function F3(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(x,m,p)=>x.map((_,y)=>_+m[y]*p),s=x=>{let m=Math.hypot(...x)||1;return x.map(p=>p/m)},o=[0,1].map(x=>Array.from({length:97},(m,p)=>Ti(n,p/96,x)).flat());function a([x,m,p],_){let y=1/0;for(let v=3;v<_.length;v+=3){let b=x-_[v-3],E=m-_[v-2],R=p-_[v-1],T=_[v]-_[v-3],w=_[v+1]-_[v-2],M=_[v+2]-_[v-1],S=Math.min(1,Math.max(0,(b*T+E*w+R*M)/(T*T+w*w+M*M)));y=Math.min(y,(b-T*S)**2+(E-w*S)**2+(R-M*S)**2)}return Math.sqrt(y)}let c=[],l=[],h=[],f=[],d=0,u=null;for(let x=0;x<=t+1;x++){let m=Math.min(1,x/t),p=x>t,_=s(r(Ti(n,Math.min(1,m+.004),.5),Ti(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ti(n,m,.34);u&&(d+=p?i:Math.hypot(...r(y,u,-1))),u=y;let v=Math.max(4e-4,Math.hypot(...r(Ti(n,m,0),Ti(n,m,1),-1)));e.forEach((b,E)=>{let R=b<0?0:b>1?1:b,T=Ti(n,m,R),w,M;if(R!==b){let A=r(T,Ti(n,m,b<0?.3:.7),-1),C=A[0]*_[0]+A[1]*_[1]+A[2]*_[2];T=r(T,s(r(A,_,-C)),i)}p&&(T=r(T,_,i)),w=a(T,o[0])*(b<0||p?-1:1),M=a(T,o[1])*(b>1||p?-1:1);let S=c.length/3;if(c.push(...T),l.push(m,R),h.push(w,M,d,n+v),x<=t&&E<e.length-1){let A=S+e.length;f.push(S,S+1,A,A,S+1,A+1)}})}let g=new Ze;return g.setAttribute("position",new Ie(c,3)),g.setAttribute("uv",new Ie(l,2)),g.setAttribute("form",new Ie(h,4)),g.setIndex(f),g.computeVertexNormals(),g}function U3(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(h=>new Ue(h)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let h=0;h<=c;h++){let f=h/c;e.forEach((d,u)=>{let g=Ti(n,f,d),x=i.length/3;u>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(Ti(n,f,0)[1]-Ti(n,f,1)[1])),i.push(...g),r.push(f,d),s.push(...t[u].toArray()),h<c&&u<a-1&&o.push(x,x+1,x+a,x+a,x+1,x+a+1)})}let l=new Ze;return l.setAttribute("position",new Ie(i,3)),l.setAttribute("uv",new Ie(r,2)),l.setIndex(o),l.computeVertexNormals(),Vo(l,gi(16777215,.39,.3,E3)),l.setAttribute("color",new Ie(s,3)),l}function N3(){let n=[];for(let e of[-1,1])dc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*uc(t,c),y:uc(i,c),z:Tm(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var qi=(n,e,t=0,i=0,r=0)=>n.rotateZ(Wo).translate(e+t*Ws-i*Jr,Xo(e)+t*Jr+i*Ws,r);function fd(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,h])=>{let f=a?zn+h/Math.tan(qo)+l*Jr+c:o;return[f-l*Jr,Xo(f)+l*Ws,h]});return qh([s(e,i,.021),s(t,r,-.021)])}var hc=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function B3(n,e){let t=_=>_.rotateY(-qo).translate(zn,xd,0),i=(_,y)=>{for(let[v,b]of _)n(v,y(b))};for(let[_,y,v,b,E]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let R=(T,w)=>n(T,fd(w,_,y,v,b));R(ot,hc(.046,.009,-.046)),R(Ai,hc(.021,-.046,-.064)),R(Et,hc(.03,.0112,.004));for(let T of[-.0385,.0385])R(_t,md(6,(w,M)=>[T+.004*w,.0098+.004*M]));e(fd(hc(.0046,.015,.008),_,y,v,b),12906751,E),e(fd(hc(.0125,.013,.008),_,y,v,b),2066120,E)}for(let _=0;_<26;_++){let y=.16+_*.044;Math.abs(y-zn)>.075&&n(_%4?Ai:_t,qi(new rt(.0022,_%4?.006:.01),y,0,-.0245,.0116))}for(let _ of[.175,.385,1.12,1.235])n(ot,qi(Bt(.03,.112,.088,.004),_,0,0,-.022)),i([-.047,.047].flatMap(y=>Go(0,y,.0224)),y=>qi(y,_));i(vd(),_=>qi(_,dd,0,0,.0175));let r=(_,y,v=80)=>n(_,t(ko(y,v))),s=(_,y,v,b,E)=>{for(let R=1;R<y.length;R++)n(_,t(ko([y[R-1],y[R]],v,b,E)))};r(ot,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),r(ad,zo(.3855,.064,.019,-62,198,11)),r(Et,[[.3685,.062],[.366,.05],[.3105,.05]]);let o=.0024/.335,a=rr/8-o;for(let _=0;_<8;_++){let y=_*rr/8+o/2;s(ot,[[.361,.05],[.361,.0598],[.3592,.0616],[.3473,.0616],[.3455,.0598],[.3455,.056]],10,y,a),s(ot,[[.3215,.056],[.3215,.0598],[.3199,.0614],[.3146,.0614],[.313,.0598],[.313,.05]],10,y,a),i(Go(.3533,0,.0618),v=>t(v.rotateZ((_+.5)*rr/8)))}let c=ko([[.3455,.0566],[.3215,.0566]],80),l=c.attributes.uv;for(let _=0;_<l.count;_++)l.setXY(_,l.getX(_)*88*.024,(.5-l.getY(_))*.024);n(Rm,t(c)),r(ad,zo(.3065,.0565,.005,0,236,6)),r(ot,[[.303,.053],[.2995,.05],[.2995,.017]]),r(Et,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),r(ot,[[.2995,-.017],[.2995,-.078]],56),r(_t,zo(.306,-.082,.006,130,340,4),56),r(ot,[[.311,-.088],[.372,-.09]],56),r(ad,zo(.374,-.09,.0125,178,388,5),56);for(let _=0;_<8;_++){let y=rr*_/8+rr/32;n(ot,t(Bt(.017,.04,.112,.003).translate(.4035,0,-.021).rotateZ(y))),i(Go(0,0,0,.0056),v=>t(v.rotateY(Math.PI/2).translate(.4122,0,.012).rotateZ(y)))}let h=176*Math.PI/180;s(ot,[[.414,-.038],[.442,-.038],[.448,-.032],[.448,.032],[.442,.038],[.414,.038],[.414,-.038]],48,-h/2,h),n(_t,t(ko(zo(.4458,.0358,.0024,-60,150,3),48,-h/2,h)));for(let _ of[-1,1]){let y=(v,b,E,R)=>n(v,t(new Rt(b,b,E,28).rotateX(Math.PI/2).translate(_*.431,0,R)));y(ot,.046,.15,-.004),y(_t,.0466,.0028,.064),y(Et,.0375,.002,.0716),y(ot,.034,.01,.073),n(_t,t(new Qi(.0215,.0238,28).translate(_*.431,0,.0784))),y(Et,.009,.001,.0782)}n(ot,Bt(.15,.058,.29,.006).translate(zn,1.914,-.055)),n(Et,Bt(.146,.004,.284,.001).translate(zn,1.9445,-.055)),n(ot,Bt(.158,.01,.296,.003).translate(zn,1.9515,-.055));let f=(_,y,v,b,E)=>n(_,Bt(y,v,b,b>.02?.005:8e-4).translate(zn,1.9,E));f(ot,.316,.082,.034,.098),f(_t,.296,.062,.002,.115),f(Et,.2905,.0565,.002,.1158),n(Xh,new rt(.156,.013).translate(zn,1.9,.1171));for(let[_,y]of[[-.064,.006],[-.032,.003],[0,.011],[.032,.003],[.064,.006]])n(_t,new rt(.002,y).translate(zn+_,1.912+y/2,.1171));let d=(_,y,v,b,E,R,T,w=.003)=>n(_,qi(Bt(y,v,b,w),fc,E,R,T)),u=(_,y,v,b,E,R)=>n(_,qi(new rt(y,v),fc,b,E,R));d(ot,.436,.196,.094,0,0,-.034,.008);for(let _ of[-.0865,.0865])d(ot,.444,.023,.052,0,_,.042,.004),u(_t,.417,.0026,0,_*.935,.0684);for(let _ of[-1,1])d(ot,.0205,.15,.052,_*.2115,0,.042,.004),u(_t,.0026,.1592,_*.2072,0,.0684),d(ot,.0105,.15,.034,_*Gh/2,0,.036,.002),i([-.0865,.0865].flatMap(y=>Go(_*.2125,y,.0686)),y=>qi(y,fc));for(let _ of[-Gh,0,Gh]){u(Et,.1225,.148,_,0,.0138);for(let y of[-1,1])for(let v of[-1,1])u(_t,.017,.0026,_+y*.043,v*.064,.0146),u(_t,.0026,.017,_+y*.0502,v*.0568,.0146)}let g=ko([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(ot,qi(g.rotateY(Math.PI/2),1.268,0,0,.062)),n(_t,qi(ko(zo(.0555,0,.0024,-90,90,3),28).rotateY(-Math.PI/2),1.2495,0,0,.062)),n(ot,jr([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),i(vd(.022),_=>_.rotateZ(Am).translate(...pd,.024)),n(ot,qi(Bt(.044,.062,.07,.004),.5,0,.071,.012)),n(Ai,qi(new Rt(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let x=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],m=new ei(x.map(_=>new k(..._))),p=(_,y,v,b,E)=>n(_,qh(m.getPoints(28).map((R,T)=>{let w=m.getTangent(T/28),M=Math.hypot(w.x,w.y),S=1-.35*T/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([A,C])=>[R.x-w.y/M*(y*A*S+b*S),R.y+w.x/M*(y*A*S+b*S),R.z+v*C+E])})));p(ot,.04,.034,0,0),p(_t,.003,.003,.036,.028),n(ot,jr([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(Et,jr([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.0608,6e-4,0)),n(Xh,jr([[.1285,1.8512],[.1285,1.885],[.493,2.0838],[.4675,2.0325]],-.0598,2e-4,0));for(let _=0;_<dc.length;_++){let y=(v,b,E,R,T,w)=>n(v,qh(Array.from({length:4},(M,S)=>md(14,(A,C)=>{let P=.5-.5*A*w,L=Math.max(0,1-A*A),F=Ti(_,rn(b,E+R*L,S/3),P);return[F[0],F[1],F[2]+C*T*(1-.25*S/3)]})),!0));y(ot,0,.036,.03,.018,1.16),y(_t,.03,.0385,.031,.015,1.13)}}function O3(n,e){n(ot,jr([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(ot,jr([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004));let t=(a,c)=>n(a,c.rotateY(Math.PI).translate(0,0,-.1808));t(Et,yd(Yh(.186,.29),Yh(.182,.286)).translate(0,2.01,0));for(let a of[-.078,.078])for(let c of[1.882,2.138])for(let[l,h]of Go(a,c,4e-4))t(l,h);for(let a=0;a<7;a++)t(Et,new rt(.1,.005).translate(0,1.95+a*.013,2e-4));let i=(a,c)=>{let l=new Ze;l.setAttribute("position",new Ie(c.flat(),3)),l.setAttribute("uv",new Ie(c.flatMap(h=>[h[0],h[1]]),2)),l.setIndex(c.length===4?[0,1,2,0,2,3]:[0,1,2]),l.computeVertexNormals(),n(a,l)},r=[0,1.206,.03],s=[0,1.822,.196];for(let a of[-1,1]){let c=[a*.142,1.845,.048],l=d=>a<0?d:d.reverse();i(ot,l([r,s,c]));let h=(d,u,g,x)=>{let m=[0,1,2].map(p=>r[p]*d+s[p]*u+c[p]*g);return[m[0]+a*x*.75,m[1],m[2]+x*.65]},f=(d,u,g)=>i(d,l([h(1-2*u-.06,u+.03,u+.03,g),h(u,1-2*u,u,g),h(u,u,1-2*u,g)]));f(Et,.092,.0012),f(Xh,.102,.0018),i(ot,l([c,s,[0,1.845,.2],[a*.146,1.845,.06]])),i(ot,l([r,c,[a*.15,1.85,-.1],[0,1.206,-.02]]))}n(_t,qh([[...r,.0022],[...s,.0042]].map(([a,c,l,h])=>md(8,(f,d)=>[a+f*h,c,l+d*h])),!0));let o=(a,c,l,h,f,d,u=.004)=>n(a,Bt(c,l,h,u).translate(0,f,d));o(ot,.252,.386,.11,2.031,.098,.008),o(Et,.228,.362,.002,2.031,.153,5e-4),o(ot,.2236,.3576,.01,2.031,.1535,.002);for(let a of[-1,1]){n(_t,wm(.1968,.0288).rotateZ(Math.PI/2).translate(a*.062,1.966,.1589)),n(Rm,wm(.192,.024).rotateZ(Math.PI/2).translate(a*.062,1.966,.1593)),n(Ai,Bt(.005,.2,.008,.0015).translate(a*.027,1.966,.162)),n(ot,Bt(.012,.134,.024,.003).translate(a*.059,2.133,.17)),n(ot,Bt(.13,.01,.024,.003).translate(0,2.133+a*.065,.17)),n(_t,new rt(.0022,.122).translate(a*.0541,2.133,.1823)),n(_t,new rt(.1104,.0022).translate(0,2.133+a*.0611,.1823));for(let c of[1.866,2.196])for(let[l,h]of Go(a*.1,c,.1588))n(l,h)}n(Et,new rt(.106,.12).translate(0,2.133,.159)),n(Et,new rt(.044,.2).translate(0,1.966,.159)),e(new dt(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new dt(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(ot,jr([[-.128,2.218],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.218]],-.03,.125,.006)),n(_t,new rt(.25,.0024).translate(0,2.229,.1014)),n(_t,new As(.015).scale(1,1.35,1).translate(0,2.304,.034))}function H3(n,e){let t=(s,o,a,c)=>n(s,new Rt(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new pn(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new pn(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(Et,1.6,.085,.0425),t(_t,1.566,.006,.088),t(ot,1.56,.02,.101),t(ot,1.54,.188,.201),t(ot,1.552,.035,.311),t(ot,1.523,.045,.35),t(Et,1.42,.045,.369),t(ot,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,Et],[1.4995,.004,.373,_t],[1.387,.004,.392,_t],[.97,.004,.406,_t],[.26,.004,.406,_t],[1.538,.01,.28,Et]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=rr*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?Ai:ot,new dt(s%4?.008:.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(Et,new dt(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new dt(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(ot,.21,.044,.426),e(new Rt(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Rt(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function k3(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Ue,h=new Ue(6648970),f=new Ue(15775074);for(let u of[-1,1])for(let g=0;g<8;g++)for(let x=0;x<=t;x++)n.forEach((m,p)=>{let _=i.length/3,y=rn(.31,.336,x/t),v=(g+Math.min(m,1))*rr/8;if(i.push(u*(zn+y*Math.cos(v)*Math.cos(qo)),xd+y*Math.sin(v),y*Math.cos(v)*Math.sin(qo)),r.push(g,m,Math.pow(x/t,.8),p?0:.0042),l.copy(p<3?f:h).multiplyScalar(e[p]).toArray(s,_*3),o.push(.93,p<3?.2:.37,_3),a.push(x/t*.3,m*.11),x<t&&p<n.length-1){let b=_+n.length;c.push(_,b,_+1,b,b+1,_+1)}});let d=new Ze;return d.setAttribute("position",new Ie(i,3)),d.setAttribute("normal",new Ie(i.map((u,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Ie(a,2)),d.setAttribute("color",new Ie(s,3)),d.setAttribute("finish",new Ie(o,3)),d.setAttribute("blade",new Ie(r,4)),d.setIndex(c),d}function z3(n){let e={report:[[Em,new ws(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.0365,.0365].map(o=>[_t,new Rt(.0354,.0354,.005,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[_t,new Qt(.009,10,6).scale(.5,1,1).translate(o,0,0)]),[ot,Bt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.0365,.0365].flatMap(o=>[-.029,.029].map(a=>[ot,Bt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[_t,R3(jr([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Ai,new Rt(.015,.015,.034,18).rotateX(Math.PI/2)],[Et,new Rt(.0055,.0055,.037,12).rotateX(Math.PI/2)]],pointer:[[_t,Bt(.028,.036,.018,.004)],[Et,new rt(.003,.026).translate(0,0,.0093)]],lid:[[Ai,Bt(.1195,.015,.009,.002).translate(0,-.0075,0)],[Ai,Bt(.1195,.013,.009,.002).translate(0,-.1395,0)],...[-.054,.054].map(o=>[Ai,Bt(.0115,.12,.009,.002).translate(o,-.074,0)]),...[-.0165,.0165].map(o=>[Ai,Bt(.0045,.12,.006,.001).translate(o,-.074,0)]),[_t,new rt(.096,.0024).translate(0,-.1395,.0047)],[ot,new Rt(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[ot,Bt(.06,.03,.15,.003).translate(0,0,-.08)],...vd(.016)],bar:[[_t,Bt(.108,.01,.012,.003).translate(.05,0,0)],[Ai,new Rt(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[...Sm(o,.043),[Et,gd(o,.027).translate(0,0,.0041)]];for(let o of"AB")e["stamp"+o]=[[_t,Bt(.102,.126,.01,.003)],[Em,Bt(.096,.12,.006,.002).translate(0,0,.0045)],...Sm(o,.076,.006),[Et,gd(o,.044).translate(0,0,.0101)]];let t=Object.entries(e).map(([o,a])=>[o,Wh(a.map(([c,l])=>Vo(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new Ba(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new Jn(new k(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function $h(n,{exterior:e=!1}={}){let t=new pt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:Zh},()=>new _e(1,0)),r=Array.from({length:Zh},()=>new k),s={mood:{value:new k(.5,0,0)},aperture:{value:new _e(.306,.306)},breath:{value:new _e},level:{value:i},runner:{value:r}},o=[],a=[],c=O=>(X,Y)=>O.push(Vo(Y,X)),l=O=>(X,Y,ae)=>{let oe=X.index?X:Vo(X,Et),$=oe.attributes.position.count,K=new Ue(Y),me=new Float32Array($*3);for(let be=0;be<me.length;be+=3)K.toArray(me,be);oe.setAttribute("color",new Je(me,3)),oe.setAttribute("channel",new Ie(new Float32Array($).fill(ae),1)),oe.deleteAttribute("finish"),oe.deleteAttribute("normal"),O.push(oe)},h=[],f=[];if(B3(c(h),l(f)),e)for(let O=0;O<dc.length;O++)h.push(U3(O));for(let O of h)o.push(cd(O),O);for(let O of f){let X=cd(O);X.attributes.channel.array.fill(O.attributes.channel.getX(0)+2),a.push(X,O)}O3(c(o),l(a)),e||H3(c(o),l(a));for(let O of[-zn,zn])for(let[X,Y]of[["A",-1],["B",1]]){let ae=oe=>oe.translate(O+Y*.112,1.9,.1171);o.push(Vo(ae(gd(X,.0225)),w3),Vo(ae(I3(X,.04,.0022)),X==="A"?Im:Cm))}let d=o.filter(O=>A3(O)>.035),u=o.filter(O=>!d.includes(O)),g=d.reduce((O,X)=>O+X.index.count,0),x=new ze(Wh([...d,...u]),ud(s,{exterior:e})),m=O=>x.geometry.setDrawRange(0,O);if(x.onBeforeShadow=()=>m(g),x.onAfterShadow=()=>m(1/0),x.onBeforeRender=(O,X,Y)=>m(!e&&Y.matrixWorld.elements[13]<0?g:1/0),x.onAfterRender=()=>m(1/0),t.add(x),t.add(new ze(Wh(a),L3(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let O=dc.length-1;O>=0;O--){let X=F3(O);p.push(cd(X),X)}let _=new ze(Wh(p),D3(s)),y=new ze(k3(),ud(s,{iris:!0}));t.add(y,_);let{batch:v,make:b}=z3(ud(s));t.add(v);let E=[-1,1,0].map(O=>({sign:O,motion:bm(),reports:[...O?"ABC":"AB"].map(X=>[b("report"),b("tag"+X)]),latch:b("latch"),stamps:["A","B"].map(X=>b("stamp"+X)),lids:O?[0,1,2].map(()=>b("lid")):[b("lid")],bead:O?b("pointer"):null,bar:O?null:b("bar"),tray:O?null:b("tray")})),R=new ke,T=new k,w=new k,M=new jt,S=new fn;function A(O,X,Y,ae,oe=0,$=0,K=1){v.setVisibleAt(O,K>.002),!(K<=.002)&&(M.setFromEuler(S.set($,0,oe,"ZYX")),v.setMatrixAt(O,R.compose(T.set(X,Y,ae),M,w.setScalar(K))))}function C({sign:O,reports:X,latch:Y,stamps:ae,lids:oe,bead:$},K){let me=O*Wo,be=O<0?0:1,Me=(ee,Z,re,se,le,ye=0,Se=0,N=1)=>A(ee,O*(Z+re*Ws-se*Jr),Xo(Z)+re*Jr+se*Ws,le,me+O*ye,Se,N);s.aperture.value.setComponent(be,rn(0,.306,K[je.gate]));let Pe=1.62*(1-K[je.latch]),Xe=O<0?Math.PI:0;S.set(0,Xe,0),v.setMatrixAt(Y,R.compose(T.set(O*(.5-.095*Jr),Xo(.5)+.095*Ws,.075),M.setFromEuler(S.set(0,Xe,Wo+Pe,"YXZ")),w.setScalar(1))),A($,O*zn+K[je.counter]*.064,1.9,rn(.104,.124,K[je.shown]));for(let ee=0;ee<3;ee++){let Z=O*(ee-1)*Gh,re=K[je.lids+ee];if(Me(oe[ee],fc,Z,.0725,.066,0,-2.55*re),ee>1)continue;let se=K[je.stamps+ee],le=1-se;Me(ae[ee],fc,Z,.17*le,.03+.13*le,0,-.7*le,Xi(se,0,.35))}let B=r[be?0:2];B.set(0,0,0);for(let ee=0;ee<3;ee++){let Z=K[je.travel+ee],re=K[je.clear+ee],se=Z<1?rn(.13,dd,Z):Z<2?rn(dd,Mm,Z-1):rn(Mm,1.35,Z-2),le=Xi(Z,.02,.22)*(1-Xi(Z,2.5,2.95)),ye=Xi(re,0,.45),Se=Xi(re,.3,1),N=O*rn(se-.05*Jr*ye,pd[0],Se),I=rn(Xo(se)+.06*ye,pd[1],Se),G=.075+.075*ye*(1-Se)+.012*Se;A(X[ee][0],N,I,G,O*rn(Wo,Am,Se),0,le),A(X[ee][1],N,I,G+.0355,0,0,le),le>.1&&!re&&(B.x=se/Ws,B.y=le)}let W=rn(.1,1,K[je.glow]),J=be?0:2;i[J].set(W,K[je.dash]),i[J+1].set(W*rn(.03,1,Xi(K[je.gate],.05,.9)),K[je.dash]),r[J+1].copy(B)}function P({reports:O,latch:X,stamps:Y,lids:ae,bar:oe,tray:$},K,me){A($,.163,1.768,.1,.57,0,me),A(ae[0],0,2.133+.0635,.186,0,-2.6*Math.max(K[je.lids],K[je.lids+1]),.86);let Me=.74*(1-K[je.latch]);A(X,-.078,1.846,.198,Math.PI/2+Me,0,.82*me),A(oe,.054,2.026,.176,rn(Math.PI,Math.PI/2,K[je.gate]),0,me);for(let Pe=0;Pe<2;Pe++){let Xe=K[je.stamps+Pe],B=1-Xe;A(Y[Pe],0,2.133+.15*B,.17+.11*B,0,-.7*B,.86*Xi(Xe,0,.35));let W=K[je.travel+Pe],J=K[je.clear+Pe],ee=W<1?rn(1.85,1.922,W):W<2?rn(1.922,2.045,W-1):rn(2.045,2.13,W-2),Z=.82*Xi(W,.1,.8)*(1-Xi(W,2.4,2.9)),re=Xi(J,0,.45),se=Xi(J,.3,1),le=.163*se,ye=.205+.06*re*(1-se)-.058*se;A(O[Pe][0],le,rn(ee,1.768,se),ye,Math.PI/2-1*se,0,Z),A(O[Pe][1],le,rn(ee,1.768,se),ye+.0355*.82,0,0,Z)}i[4].set(me*K[je.glow]*.95+.05,K[je.dash])}let L,F,z;function D(O,X,Y,ae,oe=!1){let $=L===void 0?0:Math.max(0,O-L);if(L=O,X!==F||Y!==z){F=X,z=Y;let{wings:K,spine:me}=_m(X.scene,X,Y);E[0].host=K[0],E[1].host=K[1],E[2].host=me}for(let K of E){let me=K.motion.aim(K.host,oe),be=K.motion.advance($);!me&&!be||(K.sign?C(K,K.motion.values):P(K,K.motion.values,K.host.mode==="idle"?0:1))}ae&&s.mood.value.set(ae.dawn,ae.alert,ae.homing),s.breath.value.set(oe?0:O,oe?0:.0035)}D(0,{scene:"deck"});let V={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},U=()=>E.every(O=>O.motion.settled());return{update:D,perches:N3(),settled:U,lens:V}}var Yo=[-1,1],Qr=(n,e=.54,t=.33)=>new st({color:n,metalness:e,roughness:t}),_d=(n,e)=>new tn({color:new Ue(n).multiplyScalar(e)});function V3(n){let e=new Map;function t(o,a,c=0,l=0,h=0,f=0){f&&a.rotateZ(f),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new Ze,l=a.reduce((p,_)=>p+_.attributes.position.count,0),h=a.reduce((p,_)=>p+(_.index?.count??_.attributes.position.count),0),f=l>65535?new Uint32Array(h):new Uint16Array(h),d=new Float32Array(l*3),u=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*x),u.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let _=p.index?.count??p.attributes.position.count;for(let y=0;y<_;y++)f[m++]=x+(p.index?p.index.array[y]:y);x+=p.attributes.position.count,p.dispose()}c.setIndex(new Je(f,1)),c.setAttribute("position",new Je(d,3)),c.setAttribute("normal",new Je(u,3)),c.setAttribute("uv",new Je(g,2)),n.add(new ze(c,o))}e.clear()}function r(o,a,c,l,...h){t(o,new dt(a,c,l),...h)}function s(o,a,c,l,h){t(o,new xn(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function G3(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new Jt(e,128,128);r.magFilter=Tt,r.minFilter=Ut,r.wrapS=r.wrapT=zt,r.generateMipmaps=!0,r.needsUpdate=!0;let s=Qr(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function Kh(n,e){let t=new gt;function i([r,s,o,a,c,l],h){let f=h?1:-1;h?t.lineTo(f*r,-3.06):t.moveTo(f*r,-3.06),t.lineTo(f*s,-.28),t.quadraticCurveTo(f*o,.59,f*a,1.05),t.lineTo(f*c,l-.16),t.quadraticCurveTo(f*(c-.28),l,f*(c-.65),l),t.lineTo(-f*(c-.65),l),t.quadraticCurveTo(-f*(c-.28),l,-f*c,l-.16),t.lineTo(-f*a,1.05),t.quadraticCurveTo(-f*o,.59,-f*s,-.28),t.lineTo(-f*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function W3(n){let e=new gt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new _e(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new Dn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Dm(n){let e=new pt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=V3(e),o=Qr(330774,.28,.64),a=Qr(1516340),c=Qr(2372426,.49,.39),l=G3(),h=Qr(730712,.42,.25),f=Qr(14722140,.68,.25),d=Qr(9589549,.61),u=Qr(15128506,.28),g=_d(16756048,4.7),x=_d(16750142,1.55),m=_d(7333631,1.65),p=S=>new gt(S.map(([A,C])=>new _e(A,C))),_=S=>[8+S,8+S,8+S,7.28+S,2.4+S*.32,4+S],y=S=>[10.94+S,10.16+S,9.93+S,9.45+S,6.6+S,5.11+S],v=(S,A,C,P,L,F,z)=>r(S,Kh(A(C),A(P)),L,F,z),b=new pt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),$h(b,{exterior:!0}),r(a,Kh(_(.75),y(.2)),-.85,21.3,.07),r(l,Kh(_(.21),y(.04)),.05,.98,.055),r(a,Kh(_(.37),y(-.28)),.13,.12,.034),v(d,y,-.17,-.052,.147,.095,.017),v(f,_,.2,.32,.157,.2,.019),v(o,_,.01,.18,.11,1.05,.01),v(x,_,.055,.094,.133,.055,.007);for(let S=0;S<5;S++){let A=-1.46-3.34*S;v(c,_,.03,.85,A,.48,.044),v(d,_,.01,.27,A+.056,.5,.018),v(g,_,.068,.151,A+.082,.19,.01),v(f,_,.6,.66,A+.049,.08,.009);for(let C of Yo)i(a,.98,.52,.89,C*8.31,-2.74,A-.28),i(l,.67,.18,.91,C*8.23,-2.42,A-.28),i(g,.28,.064,.08,C*8.23,-2.7,A+.19)}for(let S of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,S);for(let A of[4.076,4.897])i(f,4.2,.053,.09,0,A,S+.12);for(let A=-2;A<=2;A++){let C=A===0?.67:.46,P=new xn(W3(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(f,P,A*.799,4.49,S+.13),i(A?l:x,.185,.185,.056,A*.799,4.49,S+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(f,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let S of Yo){let A=(P,L,F,z,D)=>r(P,p(L.map(([V,U])=>[S*V,U])),F,z,D),C=(P,L,F,z,D,V,U,O=0)=>i(P,L,F,z,D*S,V,U,O*S);A(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),A(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),A(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),A(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),A(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(f,9.85,.072,.11,14.05,-3.04,.95),C(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(f,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let L=10.35+.34*P;C(P%4===0?x:g,.262,.173,.09,L,1.31,-.73),P%3===0&&C(l,.113,3.82,.22,L,-1.07,-.83),P%5!==0&&C(P%3?x:g,.166,.2,.08,L+.17,-2.45,-.76)}for(let P=0;P<40;P++){let L=18.4+.46*P,F=.41-.093*(L-18.4);P%9!==0&&C(P%5?x:g,.35,.108,.09,L,F,-3.62,-.093)}for(let P=0;P<8;P++){C(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let L=0;L<2;L++)C((P+L)%3?g:x,.246,.168,.13,7.73+P*.84-L*.16,3.15+L*.78,-2.96)}A(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(d,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])C(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let L=9.99-.226*P,F=-1.95+.617*P;t(f,new Rt(.078,.084,.09,8).rotateX(Math.PI/2),S*L,F,.191),C(o,.088,.019,.027,L,F,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let S=-15;S<=15;S++){let A=.53*S;i(a,.45,7.1,.091,A,.52,-15.91),S%4===0&&i(d,.043,7.1,.057,A,.52,-15.83)}for(let[S,A,C,P]of[[o,3.21,.14,-2.93],[f,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(S,new Rt(A,A,C,64),0,P,-12.4);for(let S of Yo){i(l,.255,.81,.6,S*.92,-2.11,-12.39,S*.21);for(let A=0;A<2;A++){let C=-1.025-A*.32,P=S*(2.83-A*.17),L=new gt;L.moveTo(0,-1.98),L.bezierCurveTo(.24*S,C+.26,1.87*S,C-.98,P,C),L.bezierCurveTo(2.07*S,C-.99,.45*S,-1.47,0,-1.98),L.closePath(),r(f,L,-11.96-A*.26,.94,.051),r(u,L,-11.9-A*.26,.075,.015)}i(m,.69,.046,.12,S*.97,-1.805,-11.96)}t(h,new Qt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(f,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let S=0;S<27;S++){let A=-15+S*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,A);for(let C of Yo){let P=C*7.69;i(a,.61,.181,1.983,P,-2.936,A),i(f,.09,.033,1.974,C*7.45,-2.842,A),i(x,.113,.071,.344,P,-2.829,A),A<0&&(i(c,.85,.47,1.99,P,-2.71,A),i(g,.132,.084,.436,C*7.259,-2.68,A))}}for(let S of Yo){for(let A of[4.08,4.79,6.86])i(d,.046,.02,38,S*A,-2.992,19);i(o,.62,.022,38,S*4.435,-2.991,19),i(f,.129,.045,9.45,S*.56,-2.993,-4.725),i(x,.052,.021,9.45,S*.56,-2.963,-4.725);for(let A=0;A<6;A++)i(c,.57,.26,6.31,S*6.64,-3.58,3.16+6.33*A),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*A+S*.54)}let E=24,R=new br(new dt(.424,.074,.781),g,E*2);R.name="Paired approach lights";let T=new ke;for(let S=0;S<E;S++){let A=(S+.5)*38/E;for(let C of Yo){let P=C*4.435;i(d,.546,.052,.912,P,-2.963,A),R.setMatrixAt(S*2+(C>0?1:0),T.makeTranslation(P,-2.929,A))}}s(),e.add(R);let w=new Ue;function M(S){for(let A=0;A<E;A++){let C=(A/E+S*.56)%1,P=.76+1.65*Math.exp(-260*(C-.5)**2);w.setScalar(P),R.setColorAt(A*2,w),R.setColorAt(A*2+1,w)}R.instanceColor.needsUpdate=!0}return M(0),R.instanceColor.setUsage(Us),{update:M}}var Jh=class extends ki{constructor(){super();let e=new dt;e.deleteAttribute("uv");let t=new st({side:yn}),i=new st,r=new er(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ze(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new br(e,i,6),a=new dn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ze(e,Zo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ze(e,Zo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ze(e,Zo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ze(e,Zo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new ze(e,Zo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new ze(e,Zo(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zo(n){return new Ya({color:0,emissive:16777215,emissiveIntensity:n})}var $o=class n extends ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;let i=this,r=t.color!==void 0?new Ue(t.color):new Ue(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Mi,f=new k,d=new k,u=new k,g=new ke,x=new k(0,0,-1),m=new ut,p=new k,_=new k,y=new ut,v=new ke,b=this.camera,E=new on(s,o,{samples:l,type:nr}),R=new Mt({name:c.name!==void 0?c.name:"unspecified",uniforms:Ch.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=E.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=v,this.material=R,this.onBeforeRender=function(T,w,M){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,u),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(u),_.subVectors(d,x),_.reflect(f).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(f),b.lookAt(_),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b.projectionMatrix),v.multiply(b.matrixWorldInverse),v.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let A=b.projectionMatrix;y.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],y.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],y.z=-1,y.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(y)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-a,A.elements[14]=m.w,i.visible=!1;let C=T.getRenderTarget(),P=T.xr.enabled,L=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(E),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(w,b),T.xr.enabled=P,T.shadowMap.autoUpdate=L,T.setRenderTarget(C);let F=M.viewport;F!==void 0&&T.state.viewport(F),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};$o.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function X3(n){let e=new $o(new rt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...$o.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Ls,e.renderOrder=-10,n.add(e),e}var Fm=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Um(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=X3(e),i=(m=!1)=>new on(1,1,{type:nr,depthBuffer:m,samples:m?2:0}),r=i(!0),s=i(),o=i(),a=new Is(-1,1,1,-1,0,1),c=new _e,l=new Mt({vertexShader:Fm,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new _e},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new Mt({vertexShader:Fm,depthTest:!1,depthWrite:!1,uniforms:{source:{value:r.texture},haze:{value:s.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new ze(new rt(2,2),l);f.frustumCulled=!1;function d(){n.getDrawingBufferSize(c),r.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));s.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function u(m,p,_,y,v){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(_/p.width,y/p.height),l.uniforms.extract.value=v,n.setRenderTarget(p),n.render(f,a)}function g(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(r),n.render(e,m),f.material=l,u(r,s,.35,.35,!0),u(s,o,1.1,0,!1),u(o,s,0,1.1,!1),f.material=h,n.setRenderTarget(null),n.render(f,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,r,s,o,f.geometry,l,h])m.dispose()}return d(),{draw:g,resize:d,dispose:x}}var pc=new k;function Ri(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;pc.copy(e),pc[i]=0,pc.normalize();let l=.5*o/(o+a),h=1-pc.angleTo(n)/c;return Math.sign(pc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var sr=class n extends dt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,h=new k(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new k,m=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*s,f[p+1]=h.y*Math.sign(c.y)+l.y*s,f[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[_+0]=Ri(x,l,"z","y",s,i),u[_+1]=1-Ri(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),u[_+0]=1-Ri(x,l,"z","y",s,i),u[_+1]=1-Ri(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),u[_+0]=1-Ri(x,l,"x","z",s,e),u[_+1]=Ri(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),u[_+0]=1-Ri(x,l,"x","z",s,e),u[_+1]=1-Ri(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),u[_+0]=1-Ri(x,l,"x","y",s,e),u[_+1]=1-Ri(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),u[_+0]=Ri(x,l,"x","y",s,e),u[_+1]=1-Ri(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Rr=2*Math.PI,{sin:bn,cos:Ci}=Math,{smoothstep:Vn,lerp:ns}=nt,Md=5985624,km=4275524,zm=15127476,Nm=1191004,Ed=15772492,q3=16766874;function Y3(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,f=9,d=9;for(let R=Math.floor(l)-1;R<=Math.floor(l)+1;R++)for(let T=Math.floor(h)-1;T<=Math.floor(h)+1;T++){let[w,M]=r[(R&15)+(T&15)*16],S=(l-R-w)**2+(h-T-M)**2;S<f?(d=f,f=S):S<d&&(d=S)}let u=.12+.72*Vn(d-f,0,.26)+.16*i(),g=.5+.24*Ci(Rr*(c+a)/8)+.18*bn(Rr*(c-a)/4)+.08*i(),x=c/16,m=a/16,p=Math.floor(x),_=Math.floor(m),y=Vn(x-p,0,1),v=Vn(m-_,0,1),b=(R,T)=>s[(R&7)+(T&7)*8],E=ns(ns(b(p,_),b(p+1,_),y),ns(b(p,_+1),b(p+1,_+1),y),v);e.set([u*255,g*255,E*255,255],(a*128+c)*4)}let o=new Jt(e,128,128);return o.wrapS=o.wrapT=zt,o.generateMipmaps=!0,o.minFilter=Ut,o.magFilter=Tt,o.anisotropy=4,o.needsUpdate=!0,o}function Z3(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function $3(){let n=new st({vertexColors:!0});return n.grain=Y3(),n.ember={value:new ut(0,0,-1,0)},n.onBeforeCompile=Z3,n}function Bm(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new Je(new Float32Array(t).fill(e),1)),n}function Xs(n,e,t){let i=[],r=[],s=[],o=[],a=new Ue,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let f=0;f<=n;f++){let[d,u,g,x,m]=t(f/n,h/e,h);if(i.push(d.x,d.y,d.z),a.setHex(u).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(x,m),f&&h){let p=h*(n+1)+f,_=p-n-2;c(_)&&o.push(_,_+1,p),c(p-1)&&o.push(_,p,p-1)}}let l=new Ze;return l.setIndex(o),l.setAttribute("position",new Ie(i,3)),l.setAttribute("color",new Ie(r,3)),l.setAttribute("uv",new Ie(s,2)),l.computeVertexNormals(),l}function wd(n,e,t,i=32){let r=Array.from({length:i+1},(l,h)=>n(h/i)),s=new ei(r),o=new Vi(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ue(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new Je(a,3)),o}function Om(n,e,t=0){let i=Vn(e,1,66),r=Vn(e,73,104),s=bn(n)*(35+12*i-6*r+t),o=Ci(n),c=Math.max(0,o)*Vn(e,38,86)*(1.2*Ci((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new k(s,l,-e)}function K3(n,e,t){n.push(Xs(48,29,(o,a,c)=>{if(c===29)return[new k(0,0,-97),Md,.53,o*8,3.6];let h=-9+c/28*111,f=Rr*(o-.5),d=Om(f,h);return d.z+=Vn(h,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,Md,.96-.37*Vn(h,79,102),o*12,h/20]}));function i(o,a){let c=ns(-1.19+.27*a,1.08-.14*a,o),l=ns(-1,75+12*bn(Math.PI*o),a),h=bn(o*Math.PI)*bn(a*Math.PI);return Om(c,l,1.25+2.35*h)}function r(o,a){let c=.23+.1*(1-Vn(a,.1,.85));return i(ns(c,.99,o),ns(.17+.18*(1-o)**3,1,a))}e.push(Xs(28,20,(o,a)=>[i(o,a),zm,.84+.16*a,o*5,a*5])),n.push(Xs(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+bn(o*Math.PI)*bn(a*Math.PI),[c,km,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(wd(o,1.35,Ed));for(let o=0;o<18;o++)t.push(wd(a=>i(.047,(o+.64*a)/18),.46,q3,3))}function J3(n,e,t){function i(o,a,c){o.push(Xs(40,c.length-1,(l,h,f)=>{let[d,u,g=1]=c[f],x=Rr*(l-.5);return[new k(u*bn(x),.83*u*Ci(x),d),a,g,10*l,d/26]}))}i(n,zm,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,Nm,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Ed,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=Xs(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*Ci(o*Rr),f=37+l*bn(o*Rr),d=47+(f-21)*3/31,u=Math.sqrt(d*d-h*h)*.83+(a?1:5);return[new k(h,u,f),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Ci(a*.185+1.5*bn(o*2+a*.018)),l=45+(a-52)*.14+2*bn(3*o+a*.06)+4.5*c;return new k(l*bn(o),l*.83*Ci(o),a)}e.push(Xs(40,56,(o,a)=>{let c=270-222*a,l=Rr*(o-.5);return[s(l,c),Nm,.8+.18*bn(c*.185+l),o*12,c/28]})),t.push(wd(o=>s(-.36,56+210*o),1.32,Ed,72))}function j3(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new k(i,r,s),h=40,f=n===0?e:0,d=t?.72:1+.077*n,u=n&&!t?e:0;return Xs(16,h,(g,x,m)=>{let p=Rr*(g-.5),_=Vn(x,.34,.56),y=Vn(x,.65,.81),v=(.34+.84*_+.51*y)*d+u*(.3+.78*_+.5*y),b=ns(v,-.055+.09*_+.19*y,f),E=t?c+(.67-e*.29)*_:c,R=Ci(b),T=bn(b),w=Ci(E),M=bn(E);if(g===0&&m){let X=a/h;l.x+=M*R*X,l.y-=T*X,l.z-=w*R*X}let S=X=>Math.exp(-((x-X)**2)*2200),A=S(.45)+S(.725),C=.05*Ci(44*Math.PI*x+1.4*bn(p))*(S(.4)+S(.5)+S(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(x-.875)/.125)**2)),L=t?.68*(1-Vn(x,0,.6)):.21*(1-Vn(x,0,.25)),F=Math.sqrt(1-Math.min(0,x/.16-1)**2),z=o*F*P*(1+L-.12*x-.08*A+C),D=bn(p)*z,V=Ci(p)*z*1.12,U=new k(l.x+D*w+V*M*T,l.y+V*R,l.z+D*M-V*w*T),O=(.76+.24*Ci(p))*(1-.45*A+C);return[U,x>.725?km:Md,O,g*5,x*a/16]})}function Q3(){let n=new pt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];K3(e,t,r),J3(t,i,r);let s=$3(),o=[e,t,i,r].flatMap((d,u)=>d.map(g=>Bm(g,u)));n.add(new ze(Nt(o),s));let a=d=>Nt(Array.from({length:5},(u,g)=>j3(g,d))),c=Bm(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(u=>u.attributes[d]);let h=new ze(c,s);n.add(h);let f=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:f,ember:s.ember.value}}var is=.2,or=.9,eM=.29,bd=.4,qs=.54,Ko=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Sd(n){return!(n>is)||n>=qs?0:n<bd?Ko((n-is)/(eM-is)):1-Ko((n-bd)/(qs-bd))}function Td(n){if(!(n>=0)||n>=or)return 0;let e=1-Ko((n-qs)/(or-qs));return(.2*Ko(n/.05)+.8*Ko((n-is+.02)/.08))*e}function tM(n){return!(n>0)||n>=or?1:n<is?(1-n/is)**2:n<=qs?0:Ko((n-qs)/(or-qs))**1.4}var Vm=2.45,nM=.45,iM=new k(.29,-.36,-.12),[es,jh,Qh,eu,ts,Hm]=Array.from({length:6},()=>new k),rM=new ke;function sM(n,e,t,i,r,s=Vm){let o=n.length();if(!(o>nM&&o<s)||n.z>-.6*o||(ts.copy(e).negate(),ts.dot(n)<.4*o))return!1;let a=nt.clamp(.36+.12*o,.46,.64);r.scale=o/a,es.copy(n).divideScalar(r.scale).sub(iM).normalize();let c=Math.acos(nt.clamp(es.dot(ts),-1,1)),l=nt.clamp(c,.72,1.02)-i;Qh.copy(es).addScaledVector(ts,-es.dot(ts)).normalize(),es.copy(ts).multiplyScalar(Math.cos(l)).addScaledVector(Qh,Math.sin(l)),jh.copy(e).addScaledVector(es,-e.dot(es)).normalize(),eu.copy(es).negate(),Qh.crossVectors(jh,eu),r.quaternion.setFromRotationMatrix(rM.makeBasis(Qh,jh,eu));let h=ts.dot(jh),f=ts.dot(eu),d=-1/0;for(let u=0;u<t.length;u+=3){let g=t[u+1]*h+t[u+2]*f;g>d&&(d=g,Hm.set(t[u],t[u+1],t[u+2]))}return r.position.copy(n).sub(Hm.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function Gm(n){let{wrist:e,weights:t,pad:i,ember:r}=Q3(),s=e.clone();s.scale.x*=-1;let o=new pt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,h=0,f=null,d=1/0,u=new k,g=new k,x=new jt,m={scale:1,position:new k,quaternion:new jt},p=new jt().setFromEuler(new fn(-.5,.1,.5,"YXZ"));function _(R,T,w,M){let S=c*(1-M),A=S*(.5+.5*w),C=M*(1-M);R.position.set(T*(.295-.036*A-.095*M),-.435+.121*S+.052*A+.196*M+.07*C,-.316-.088*A-.131*M),R.rotation.set(.1+.075*A+.05*M,T*(.19+.08*A+.28*M),T*(.52-.32*M+.07*S*w),"YXZ"),R.scale.set(T*.001,.001,.001)}function y(R){let T=R*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(T-w-1))}function v(R,T,w){return x.copy(n.quaternion).invert(),u.copy(f.point).addScaledVector(f.normal,-f.travel*R).sub(n.position).applyQuaternion(x),g.copy(f.normal).applyQuaternion(x),sM(u,g,i,T,m,w)}function b(){let R=tM(d),T=Sd(d);if(!v(T,.07*T,Vm+.5))return!1;let{scale:w,position:M,quaternion:S}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(S).slerp(p,.62*R),e.position.copy(M).addScaledVector(g,.085*w*Math.sqrt(R)),e.position.x+=.2*w*R,e.position.y-=.3*w*R,e.position.z+=.1*w*R,y(1-Vn(R,.25,.95)*.6),r.set(u.x,u.y,u.z,9*Td(d)),!0}function E(){a=h=l=c=0,d=1/0,f=null,t.fill(0),o.visible=!1}return{reset:E,use(R){return R?.point?d<or?!1:(f=R,v(0,0)?(d=l=h=0,!0):(f=null,!1)):(h=.25,!1)},update(R,T,w,M){if(!M){E();return}let S=nt.clamp(T,0,.1),A=nt.clamp(w/1.8,0,1);if(a=(a+S*(4+2.8*A))%Rr,c=nt.damp(c,A,10,S),l=nt.damp(l,h>0?1:0,h>0?18:10,S),h=Math.max(0,h-S),f&&(d+=S,(d>=or||!b())&&(f=null,d=1/0)),o.visible=!!f||c+l>.003,!o.visible)return;let C=Math.sin(a);_(s,-1,-C,0),s.visible=c>.003,!f&&(r.w=0,_(e,1,C,l),y(Vn(l,.05,.93)))}}}var Yi=Math.PI*2,{sin:Cr,cos:Ir}=Math,gc=.21,Ym=14,Wm={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},oM=["EARLY","MIDDLE","LATE"],aM=["trace","proof","contain","outcome","solved"],Xm="#8ff6f1",cM="#ffc778";function Zm(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function lM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?Wm[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!aM.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?Wm[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:oM[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+Zm(s,e.row).toUpperCase()}))}}function hM(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...x){let m=s.at(-1)??[0,0];for(let p=1;p<=14;p++){let _=p/14,y=1-_;s.push([0,1].map(v=>y**3*m[v]+3*y*y*_*x[v]+3*y*_*_*x[v+2]+_**3*x[v+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(x,m,[p,_],[y,v]){let b=y-p,E=v-_,R=Math.min(1,Math.max(0,((x-p)*b+(m-_)*E)/(b*b+E*E)));return Math.hypot(x-p-R*b,m-_-R*E)}let c=(x,m)=>Math.min(Math.hypot((x-9.5)/1.9,m)*1.25-5,Math.hypot(x,(m-9.5)/1.9)*1.25-5,Math.hypot(x,m)-3),l=new Float32Array(129**2);for(let x=0;x<=128;x++)for(let m=0;m<=128;m++){let p=1/0;for(let _=1;_<s.length;_++)p=Math.min(p,a(m,x,s[_-1],s[_]));l[x*129+m]=Math.min(p-1.75,c(m,x),c(128-m,128-x))}let h=11,f=Array.from({length:h*h},()=>[r(),r()]),d=[8,32,128].map(x=>({n:x,value:Float32Array.from({length:x*x},r)}));function u(x,m,{n:p,value:_}){let y=x*p/256,v=m*p/256,b=Math.floor(y),E=Math.floor(v),R=y-b,T=v-E,w=(M,S)=>_[M%p+S%p*p];return(w(b,E)*(1-R)+w(b+1,E)*R)*(1-T)+(w(b,E+1)*(1-R)+w(b+1,E+1)*R)*T}for(let x=0;x<256;x++){let m=r();for(let p=0;p<256;p++){let _=Math.min(p,256-p),y=Math.min(x,256-x),v=p*h/256,b=x*h/256,E=1/0,R=1/0;for(let w=Math.floor(b)-1;w<=Math.floor(b)+1;w++)for(let M=Math.floor(v)-1;M<=Math.floor(v)+1;M++){let[S,A]=f[(M+h)%h+(w+h)%h*h],C=Math.hypot(M+S-v,w+A-b);C<E?(R=E,E=C):C<R&&(R=C)}let T=4*(x*256+p);t[T]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[T+1]=255*Math.min(1,(R-E)*1.6),t[T+2]=255*(.5*u(p,x,d[0])+.32*u(p,x,d[1])+.18*u(p,x,d[2])),t[T+3]=255*(.72*m+.28*r())}}let g=new Jt(t,256,256);return g.wrapS=g.wrapT=zt,g.magFilter=Tt,g.minFilter=Ut,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function uM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${Ym}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(gc/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/gc).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/gc).toFixed(4)});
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
      #include <lights_fragment_end>`)}var fM;function Rd(){let n=fM??(fM=hM()),e=new st({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new k},spill:{value:new ut},halo:{value:1},gaze:{value:new ut(0,0,.3,1)},shift:{value:Array.from({length:Ym},()=>new k)}},e.onBeforeCompile=uM,e}var Pt=(n,e,t=0,i=0,r=1)=>({tint:new Ue(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function Cd(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,h=new Float32Array(l*3),f=new Float32Array(l*4);if(!n.userData.mapped){let d=new Float32Array(l*2);for(let u=0;u<l;u++){let g=Math.abs(c.getX(u)),x=Math.abs(c.getY(u)),m=Math.abs(c.getZ(u));d[2*u]=g>x&&g>m?a.getZ(u):a.getX(u),d[2*u+1]=x>=g&&x>m?a.getZ(u):a.getY(u)}n.setAttribute("uv",new Je(d,2))}for(let d=0;d<l;d++)e.toArray(h,3*d),f.set([t,i,r,s+.5*(o?o(a.getZ(d)):1)],4*d);return n.setAttribute("color",new Je(h,3)),n.setAttribute("ware",new Je(f,4)),n.index||n.setIndex(Array.from({length:l},(d,u)=>u)),n.morphAttributes={},n}function Ii(n,e=36,t=0){let i=new zi(n.map(([h,f])=>new _e(h,f)),e),{uv:r}=i.attributes,s=Yi*Math.max(...n.map(([h])=>h)),o=0,a=n.map(([h,f],d)=>d?o+=Math.hypot(h-n[d-1][0],f-n[d-1][1]):0),c=t?t*gc/s:1,l=t?gc/4-o*c/2:0;for(let h=0;h<r.count;h++)r.setXY(h,r.getX(h)*s*c,l+a[h%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var mc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*Ir(c),e+t*Cr(c)]});function jo(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return wi.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),h=c.y+l.y,f=-c.x-l.x,d=2/(h*h+f*f);return{x:r.x,y:r.y,nx:h*d,ny:f*d}})}function tu(n,e,t){let i=new gt,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),jo(i,4)}var Ys=(n,e)=>n.map(t=>new _e(t.x+t.nx*e,t.y+t.ny*e));function Gn(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,h],f)=>{f&&(a+=Math.hypot(l-e[f-1][0],h-e[f-1][1])),n.forEach((d,u)=>{let g=[d.x+d.nx*l,d.y+d.ny*l,h];if(t?.(g,f),i.push(...g),r.push(d.x+d.nx*a,d.y+d.ny*a),!f)return;let x=f*o+u,m=f*o+(u+1)%o;s.push(x-o,x,m-o,x,m,m-o)})});let c=new Ze;return c.setAttribute("position",new Ie(i,3)),c.setAttribute("uv",new Ie(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function Ad(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=jo(new gt(o.map(([f,d])=>new _e(f,d))),1),c=Jo(Ys(a,-i),t/2),l=Gn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),h=Nt([c,l]);return h.userData.mapped=!0,h}function Jo(n,e=0,t=[]){let i=new gt(n);i.holes=t.map(s=>new Dn(s));let r=new ti(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var dM=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new _e(n+t*Ir(s/i*Yi),e+t*Cr(s/i*Yi)));function qm(n,e,t=!0){let i=new gt,r=e,s=o=>o.map(([a,c])=>new _e(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new Dn(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Dn,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new xn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function pM(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new di(t);r.colorSpace=Ft,r.anisotropy=8;let s=new tn({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new ze(new rt(n,e),s),a=t.width,c=t.height,l=46,h=i.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function f(g,x,m,p,_,y,v="left"){let b=Math.min(p,y/(.603*g.length));return i.fillStyle=_,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=v,i.fillText(g,x,m),.603*g.length*b}function d(g,x,m,p,_,y){let v=.603*g.length*p+p*.9;i.beginPath(),i.roundRect(x-v,m,v,p*1.5,p*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),f(g,x-v/2,m+p*1.1,p,_?"#04121f":y,v,"center")}function u({title:g,tag:x,line:m,note:p,lanes:_,lit:y},v){let b=y?cM:Xm;if(i.fillStyle=h,i.fillRect(0,0,a,c),v){f(g,l,c*.45,74,"#f4fbff",300),d(x,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),f(m,416,c*(p?.47:.61),86,b,a-416-l),p&&f(p,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(f(g,l,108,92,"#f4fbff",520),d(x,a-l,44,46,!!_,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:E,value:R},T)=>{let w=l+T*(a/2-16);f(E,w,215,54,Xm,500),f(R,w,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),f(p,a/2-4,c-26,44,b,700,"center");else{f(m,l,262,92,b,a-2*l);for(let E=0;E<37;E++)i.fillStyle=E%6?"#2f5361":b,i.fillRect(l+30*E,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:u}}function $m(n){let e=Pt(14917697,.25,1,3),t=Pt(16303212,.17,1,3),i=Pt(9589290,.34,1,3),r=Pt(3490127,.4,.85,3),s=Pt(8688804,.3,.8,3),o=Pt(396050,.42),a=Pt(658706,.72),c=Pt(926020,.3),l=Pt(532056,.11,0,1),h=Pt(15521456,.2,0,2),f=Pt(2364426,.5,.55,3),d=Pt(16762465,.24,.72,3),u=Pt(15326402,.7),g=Pt(16755526,.5,0,4,1.5),x=Pt(10351871,.5,0,4,1.7),m=Pt(16777215,.5,0,5),p={},_=-.54;function y(w,M,S){let A=w==="main",C=Rd(),{shift:P,spill:L,halo:F,lamp:z}=C.ware,D=new pt;D.name="Console \u2022 "+w,D.position.set(M,0,S);let V=[],U=new ke,O=new ke().makeRotationX(_).setPosition(0,1.016,A?0:.058),X=new ke;function Y(ie,ne,te,de=0,ve=0,Re=0,Ae=0,Ne=null){Cd(ne,te,Ae,Ne),V.push(ne.applyMatrix4(X.makeTranslation(de,ve,Re).premultiply(ie)))}let ae=(ie,ne,te,de,ve,Re,Ae,Ne,j=0)=>Y(ie,j?new sr(Re,Ae,Ne,1,j):new dt(Re,Ae,Ne),ne,te,de,ve),oe=(ie,ne,te,de,ve,Re,Ae,Ne,j)=>Y(ie,Ad(Re,Ae,Ne,j),ne,te,de,ve),$=(ie,ne,te,de,ve,Re,Ae,Ne)=>Y(ie,Ii(te,Ae,Ne),ne,de,ve,Re);function K(ie,ne,te,de,ve){$(ie,e,[[ve,0],[ve,ve*.25],[ve*.72,ve*.55],[0,ve*.62]],ne,te,de,14),oe(ie,o,ne,te,de+ve*.56,ve*1.25,ve*.2,ve*.2,ve*.05)}function me(){ae(U,o,0,.029,0,1.66,.058,.546,.02),ae(U,e,0,.07,0,1.612,.03,.52,.013),ae(U,g,0,.09,0,1.56,.009,.5),ae(U,r,0,.128,0,1.58,.066,.505,.022),ae(U,c,0,.44,-.042,1.344,.607,.372,.04),ae(U,o,0,.421,.144,.997,.398,.034,.012);for(let ie=0;ie<7;ie++)oe(U,r,0,.256+ie*.054,.164,.96,.022,.026,.008);for(let ie of[-1,1]){let ne=ie*.624,te=tu(.235,.444,.09),de=new ke().makeRotationX(-Math.PI/2).setPosition(ne,.165,-.01);Y(de,Gn(te,[[0,.5],[0,0]]),l);for(let ve of[.03,.485])Y(de,Gn(te,mc(0,ve,.015,Math.PI/2,-Math.PI/2,5)),e);oe(U,o,ne,.42,.211,.07,.4,.014,.006),oe(U,g,ne,.42,.218,.018,.32,.006,.002);for(let ve of[.248,.592])oe(U,e,ne,ve,.217,.052,.018,.014,.006)}ae(U,o,0,.668,-.008,1.69,.05,.452,.018),ae(U,e,0,.7,-.008,1.75,.034,.482,.015),ae(U,r,0,.737,-.023,1.758,.05,.478,.02)}function be(ie,ne){let te=Cr(_),de=Ir(_),ve=A?.265:.323,Re=Ee=>{let Ce=-ve-Ee[1]*te;Ee[2]=de*Ce,Ee[1]+=te*Ce};Y(O,Jo(Ys(ie,-.058),.02,ne),l),Y(O,Gn(ie,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),Y(O,Gn(ie,[[-.046,.006],[-.034,.006]]),o),Y(O,Gn(ie,mc(-.04,.008,.006,Math.PI,0,4)),t),Y(O,Gn(ie,mc(-.008,.004,.027,Math.PI,-Math.PI/2,A?10:8)),e),Y(O,Gn(ie,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(Ee,Ce)=>{Ce===2&&Re(Ee)}),l);let Ae=Jo(Ys(ie,-.01).reverse()),{position:Ne}=Ae.attributes,j=[0,0,0];for(let Ee=0;Ee<Ne.count;Ee++)j[0]=Ne.getX(Ee),j[1]=Ne.getY(Ee),Re(j),Ne.setXYZ(Ee,...j);Ae.index.array.reverse(),Ae.computeVertexNormals(),Y(O,Ae,r)}function Me(ie,ne,te){let de=tu(ie+.034,ne+.034,.02);Y(O,Gn(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,te),Y(O,Gn(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,te),Y(O,Jo(Ys(de,0),.005),o,0,te);let ve=pM(ie,ne);return ve.mesh.applyMatrix4(X.makeTranslation(0,te,.0075).premultiply(O)),D.add(ve.mesh),{...ve,hole:Ys(de,.008).map(Re=>Re.setY(Re.y+te))}}function Pe(ie,ne,te,de,ve){let Re=Fe=>Fe.map(([qe,Ke])=>[qe*ve,Ke*ve]),Ae=(Fe,qe,Ke=A?44:28)=>$(ie,Fe,Re(qe),ne,te,de,Ke);Ae(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Ae(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Ae(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Ae(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Ne=new kn,j=3;Ne.getPoint=(Fe,qe=new k)=>qe.set(.1015*ve*Ir(Fe*j*Yi),.1015*ve*Cr(Fe*j*Yi),ve*(-.008+.034*Fe)),Y(ie,new Vi(Ne,A?54:36,.0021*ve,4),t,ne,te,de,2,Fe=>nt.clamp((Fe/ve+.008)/.034,0,1));let Ee=(Fe,qe,Ke=A?44:28)=>Y(ie,Ii(Re(qe),Ke),Fe,ne,te,de,1);Ee(o,[[.092,-.016],[.092,.026],[.0985,.029]]),Ee(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),Ee(f,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Be=Fe=>{let qe=Fe*Yi/16,Ke=Fe%2?.029:Fe%4?.058:.081;return[Ke*ve*Cr(qe),Ke*ve*Ir(qe),.0385*ve]};for(let Fe=0;Fe<16;Fe++)Ce.push(0,0,.0615*ve,...Be(Fe+1),...Be(Fe));let Te=new Ze;Te.setAttribute("position",new Ie(Ce,3)),Te.computeVertexNormals(),Y(ie,Te,d,ne,te,de,1),Ee(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let we=new k(0,0,1).transformDirection(ie),Le=new k(ne,te,de+.061*ve).applyMatrix4(ie).add(D.position);return p[w]={point:Le,normal:we,travel:.0135*ve},L.value.set(Le.x-M,Le.y,Le.z-S,0),F.value=.125*ve,dM(ne,te,.1535*ve,48)}function Xe(){let ie=new ke().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(O);Y(ie,Ii([[.049,-.262],[.049,.262]],32),h);for(let ne of[-1,1]){let te=new ke().makeRotationY(ne*Math.PI/2).setPosition(ne*.3,.243,.108).premultiply(O);Y(te,Ii([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),oe(O,e,ne*.3,.238,.052,.082,.118,.088,.02),oe(O,o,ne*.3,.23,.021,.108,.15,.018,.008),K(O,ne*.3,.196,.096,.0125);for(let[de,ve]of[[.734,-.161],[.688,-.29],[.548,.087]])K(O,de*ne,ve,.02,.019)}}function B(){let ie=new ke().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);$(ie,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),$(ie,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),$(ie,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),$(ie,g,[[.148,1.322],[.148,1.334]],0,0,0,32),$(ie,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),$(ie,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let W=new k(0,.45,-.05),J=[];function ee(ie,ne){let te=ie*.236,de=1.402,ve=-.13,Re=(Le,Fe,qe)=>$(U,Le,Fe,te,de,ve,40,qe);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Le=0;Le<8;Le++){let Fe=(Le+.5)*Yi/8;$(U,t,[[.0065,0],[.006,.004],[0,.006]],te+.143*Ir(Fe),de+.143*Cr(Fe),ve+.036,8)}let Ae=.036,Ne=-.06;$(U,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],te,de+Ae,ve,32);let j=new gt(Array.from({length:16},(Le,Fe)=>{let qe=Fe%2?.021:.045;return new _e(qe*Cr(Fe*Yi/16),qe*Ir(Fe*Yi/16))}));Y(U,new ti(j),x,te,de+Ae,ve-.027);let Ee=new gt,Ce=Math.asin(.086/.116);Ee.absarc(0,0,.116,Math.PI+Ce,Yi-Ce),Ee.closePath(),Y(U,new xn(Ee,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,te,de,ve-.002);function Be(Le,Fe){let qe=new gt,Ke=Math.PI/2-Le*Math.PI/2,It=.82;qe.absarc(0,0,.074,Ke-It,Ke+It),qe.absarc(0,0,.0515,Ke+It,Ke-It,!0);let Gt=new xn(qe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});Y(U,Gt,s,te,de+Ae,ve-.02,Fe)}Be(-1,ne),Be(1,ne+1);let Te=Le=>(Fe,qe,Ke=0,It=0,Gt=0)=>Y(U,Fe,qe,W.x+Ke,W.y+It,W.z+Gt,Le),we=Te(ne+2);we(Ii([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let Le of[-.024,0,.024])we(Ad(2*Math.sqrt(.045**2-Le*Le),.013,.008,.003),e,0,Le,.013);["A","B"].forEach((Le,Fe)=>{let qe=Te(ne+3+Fe),Ke=Array.from({length:42},(It,Gt)=>{let Ni=Gt*Yi/42,xi=Gt%3?.0465:.0445;return{x:xi*Ir(Ni),y:xi*Cr(Ni),nx:Ir(Ni),ny:Cr(Ni)}});qe(Gn(Ke,[[-.002,.013],[0,.011],[0,0]]),e),qe(Ii([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),qe(Ii([[.036,.009],[0,.009]],36),Pt(4860439,.5,.8,3)),qe(qm(Le,.043),t,0,0,.0105)}),J.push({held:new k(te,de+Ae,ve-.016).sub(W),spent:new k(te,de+Ne,ve-.019).sub(W),barred:new k(te,de+Ae,ve-.024).sub(W),first:ne})}function Z(ie,ne){let te=ie*.269,de=.364,ve=new gt;ve.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=jo(ve,8),Ae=new ke().makeRotationY(Math.PI/2).setPosition(te,0,0);Y(Ae,Gn(Re,[[0,de/2],[0,-de/2]]),l);for(let Te of[-1,1]){let we=new ke().makeRotationY(Te*Math.PI/2).setPosition(te+Te*de/2,0,0),Le=Te>0?Re:jo(new gt(Re.map(Fe=>new _e(-Fe.x,Fe.y))),1);Y(we,Jo(Ys(Le,-.012),.004),l),Y(we,Gn(Le,mc(-.004,0,.011,Math.PI,0,6)),e)}let Ne=tu(.336,.148,.02),j=new ke().makeTranslation(te,1.292,-.03);Y(j,Gn(Ne,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),Y(j,Jo(Ys(Ne,-.008),.002),o);let Ee=new ke().makeRotationX(-.72).setPosition(te,1.247,.012);ae(Ee,r,0,0,-.006,.33,.17,.012,.004);for(let Te of[-1,1])ae(Ee,e,Te*.167,-.004,.005,.012,.172,.034,.005);oe(Ee,e,0,-.086,.008,.346,.018,.036,.008);for(let Te of[-1,1])oe(Ee,i,Te*.11,.005,.0015,.012,.13,.005,.002);let Ce=(Te,we,Le,Fe)=>{we.applyMatrix4(Fe??new ke),Y(U,we,Le,W.x,W.y,W.z,Te)},Be=new ke().makeRotationX(-.72);for(let Te=0;Te<6;Te++)Ce(ne,Ad(.318,.02,.008,.003),Te%5?r:e,new ke().makeRotationX(.3).setPosition(0,.056-Te*.0225,0));["A","B"].forEach((Te,we)=>{let Le=new rt(.25,.2,1,10),{position:Fe}=Le.attributes;for(let It=0;It<Fe.count;It++){let Gt=Fe.getY(It)/.1;Fe.setZ(It,.006+.012*Math.max(0,Gt)**2)}Le.computeVertexNormals();let qe=Le.clone();qe.index.array.reverse(),qe.computeVertexNormals(),Ce(ne+1+we,Le,u,Be),Ce(ne+1+we,qe,u,Be);let Ke=(It,Gt,Ni,xi=c)=>Ce(ne+1+we,It.translate(Gt,Ni,.007),xi,Be);Ke(qm(Te,.1,!1),-.058,-.018);for(let[It,Gt,Ni]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ke(new dt(Ni,.008,.002),It,Gt);Ke(Ii([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),J.push({door:new k(te,1.292,-.022).sub(W),paper:new k(te,1.258,.016).sub(W),first:ne})}function re(){for(let ie of[-1,1]){let ne=ie*.668;if(Y(O,Gn(tu(.236,.3,.02),mc(0,.02,.007,Math.PI,0,5)),e,ne,-.045),w==="gate"){for(let te of[-1,1]){let de=ne+te*.052;oe(O,o,de,.002,.024,.07,.16,.02,.009),$(O,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),oe(O,t,de,.016,.064,.017,.082,.02,.007)}for(let te=0;te<5;te++)$(O,te===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],ne+(te-2)*.041,-.138,0,12)}else for(let te=0;te<3;te++)for(let de of[-1,1]){let ve=ne+de*.053,Re=.048-te*.092;oe(O,h,ve,Re,.024,.094,.08,.022,.006),oe(O,e,ve,Re-.014,.042,.036,.012,.018,.005),oe(O,o,ve,Re+.018,.0355,.05,.015,.002,.001)}for(let te of[-.222,.148])K(O,ie*.772,te,.02,.012)}}me();let se=new gt,le;if(A){se.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),le=Me(1.16,.178,-.222);let ne=Pe(O,0,.054,0,.85);be(jo(se,10),[le.hole,ne]),Xe(),B()}else{se.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),le=Me(.94,.332,-.045),be(jo(se,7),[le.hole]),re();let te=new ke().makeRotationX(_).setPosition(0,1.282,-.082);ae(te,r,0,-.012,-.05,.16,.175,.1,.02),Pe(te,0,0,.006,.46);for(let de of[-1,1])w==="gate"?(ee(de,de<0?3:8),ae(U,r,de*.236,1.2,-.15,.2,.1,.1,.02)):Z(de,de<0?3:6)}let ye=new ze(Nt(V),C);for(let ie of V)ie.dispose();D.add(ye),n.add(D);let{normal:Se,travel:N}=p[w],I=new k(3.4,.92,-.3),G=new k,Q=1/0,ue=!1;function q(){let ie=ue?0:Sd(Q),ne=ue?+(Q<or):Td(Q);P.value[1].copy(Se).multiplyScalar(-N*ie),P.value[2].copy(P.value[1]),z.value.copy(G).lerp(I,ne),L.value.w=.12+.5*ne}function pe(ie,ne){ne?P.value[ie].copy(ne):P.value[ie].set(0,0,0)}function fe(ie,ne,te){let ve=lM(w,ie,ne,w===te);le.paint(ve,A),ve.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),q(),J.forEach((Re,Ae)=>{let Ne=ve.lanes&&ne[Ae],{first:j}=Re;if(w==="gate"){let Ee=Zm(Ne,ie.row),Ce=Ee==="free"?.02:0;P.value[j].set(-Ce,0,0),P.value[j+1].set(Ce,0,0),pe(j+2,Ee==="spent"&&Re.barred);for(let[Be,Te]of["A","B"].entries())pe(j+3+Be,Ne?.slot===Te&&Re[Ee])}else{pe(j,(!Ne||Ne.receipt==="Pending")&&Re.door);for(let[Ee,Ce]of["A","B"].entries())pe(j+1+Ee,Ne?.receipt===Ce&&Re.paper)}})}return{update:fe,press(ie,ne){return Q<or?!1:(ue=ne,Q=ie||ne?0:is,q(),!0)},tick(ie){Q!==1/0&&(Q+=ie,Q>=or&&(Q=1/0),q())}}}let v={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(v);function E(w,M,S){for(let A of b)A.update(w,M,S)}function R(w,M=!1,S=!1){return Object.hasOwn(v,w)&&v[w].press(M,S)}function T(w){for(let M of b)M.tick(w)}return E({scene:"deck"},[],"main"),{update:E,press:R,tick:T,anchors:p}}var Id=Math.PI*2,{sin:rs,cos:vc}=Math,nu=166,{smoothstep:iu,lerp:xc}=nt,Km=(n,e,t)=>new k(n,e,t);function yc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let f=t(h/n,l/e);if(s.push(f.x,f.y,f.z),o.push((f.z-.3*f.x)*r/1e3,(f.y+.3*f.x)*r/1e3),!h||!l)continue;let d=s.length/3-1,u=d-n-2,g=i?d-1:u+1,x=i?u+1:d-1;a.push(u,g,d,u,d,x)}let c=new Ze;return c.setAttribute("position",new Ie(s,3)),c.setAttribute("uv",new Ie(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function Jm(n){let e=Rd(),{gaze:t,lamp:i}=e.ware,r=Pt(15246920,.22,1,3),s=Pt(16303212,.16,1,3),o=Pt(9589290,.34,1,3),a=Pt(264206,.4),c=Pt(532570,.1,0,1),l=Pt(15785144,.16,0,2),h=Pt(16777215,.5,0,5),f=Pt(16777215,.1,0,6),d=[],u=(M,S)=>(d.push(Cd(S,M)),S);function g(M,S){u(M,Ii(S,48).rotateX(-Math.PI/2))}function x(M,S,A=40){u(M,Ii(S,A).translate(0,nu,0))}function m(M,S,A,C=r){let P=Array.from({length:A+1},(L,F)=>M(F/A));u(C,new Vi(new ei(P),A,S,5))}g(a,[[156,0],[156,6],[148,10]]),g(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=M=>172-84*M**1.4;function _(M){return M<.34?120*Math.sqrt(1-((.34-M)*2.62)**2):120*Math.max(0,1-((M-.34)/.66)**1.9)**.84}function y(M,S,A=0){let C=_(M)+A*Math.min(1,(1-M)*6);return Km(C*rs(S),p(M)+C*1.03*vc(S),112-345*M)}let v=M=>xc(1.18,.3,iu(M,-.05,.9))+.16*rs(Math.PI*Math.min(1,M*1.7));u(c,yc(22,20,(M,S)=>y(S,(2*M-1)*v(S),2.2),!0,2.1));let b=M=>M<.5?_(M):xc(_(.5),16,iu(M,.42,1.3));function E(M,S,A,C,P,L,F){let z=V=>{let U=xc(S,A,V);return{s:U,r:b(U),a:xc(C,P,V),w:L*rs(Math.PI*(.04+.96*V)**.62)**.8}},D=(V,U,O=0)=>{let{s:X,r:Y,a:ae,w:oe}=z(V),$=ae+U*oe/Math.max(Y,34),K=Y+F*(1-.6*V)+O;return Km(M*K*rs($),p(X)+K*1.03*vc($),112-345*X)};u(l,yc(9,18,(V,U)=>D(U,2*V-1,8*Math.sqrt(Math.max(0,1-(2*V-1)**2))*(1-.5*U)),M>0)),u(l,yc(2,10,(V,U)=>D(U,2*V-1,-2.5),M<0));for(let V of[-1,1])m(U=>D(U,V),1.9,18);m(V=>D(.05+.85*V,.1-.25*V,7.6*(1-.5*V)),.75,10,o)}for(let M of[-1,1]){let S=M>0;u(l,yc(22,20,(C,P)=>y(P,M*xc(v(P),Math.PI,C)),S)),m(C=>y(C*.96,M*v(C*.96),2),2.4,28),E(M,.4,1.3,1.7,2.02,27,5),E(M,.33,1.13,1.5,1.66,33,13),E(M,.27,.92,1.24,1.3,38,21);let A=(C,P)=>y(.24+.058*vc(Id*C)*P,M*(2.24+.13*rs(Id*C)*P),1.6);u(a,yc(14,1,A,S)),m(C=>A(C,1),2,14);for(let C=-2;C<=2;C++){let P=Math.sqrt(1-(C/2.9)**2);m(L=>y(.24+.058*C/2.9,M*(2.24+.13*P*(2*L-1)),2),1.2,4)}}x(o,[[68,88],[69,108],[66,114]]),x(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),x(a,[[54,114],[52,110],[49,110]]),x(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let M=0;M<12;M++){let S=M%3===0,A=new dt(S?2.6:1.6,S?7:4,2).translate(0,63.5,124.6);u(a,A.rotateZ(M*Id/12).translate(0,nu,0))}let R=Ii([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,nu,0);for(let M=0;M<R.attributes.uv.count;M++){let{position:S,uv:A}=R.attributes;A.setXY(M,S.getX(M)/47.5,(S.getY(M)-nu)/47.5)}u(f,R);let T=new ze(Nt(d),e);for(let M of d)M.dispose();T.name="Guide \u2022 charging perch",T.position.set(.69,1.38,-.38),T.rotation.y=-1.24,T.scale.setScalar(.001),T.castShadow=T.receiveShadow=!0,n.add(T);function w(M,S){let A=S?.alert??0,C=S?.dawn??.5;t.value.set(.16+.07*rs(M*.71)*rs(M*.36),.03+.035*rs(M*.91)-.05*A,.3+.07*iu(C,.5,1)-.13*A+.008*vc(M*1.64),1+.25*iu(C,.5,1));let P=.82+.1*vc(M*.8);i.value.set(1.3*P,.3*P,-.12*P)}return w(0),{update:w}}var ru=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Pi(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function Qm(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Pi(4,r,s+a*e,c*e)});a<n&&o.push({points:Pi(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return jm(jm(_c(o,t),-e/2,e/2),s,-s,0)}function _c(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([f,d],u)=>{let[g,x]=a[(u+1)%l],m=Math.hypot(g-f,x-d),p=(g-f)/m,_=(x-d)/m,y=Math.cos(e),v=Math.sin(e);return{x:(f+g)/2,y:(d+x)/2,ahead:[p*y-_*v,_*y+p*v],behind:[-p*y-_*v,-_*y+p*v]}});h.forEach((f,d)=>{let u=h[(d+c)%l],[g,x]=f.ahead,[m,p]=u.behind,_=((u.x-f.x)*p-(u.y-f.y)*m)/(g*p-x*m);t.push({points:[[f.x,f.y],[f.x+_*g,f.y+_*x],[u.x,u.y]],from:ru(f.x,f.y,g,x),to:ru(u.x,u.y,-m,-p),start:ru(f.x,f.y,-g,-x),end:ru(u.x,u.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let h=i.get(a);if(!h||r.has(h[0]))return{bends:c,last:l,closed:!!h};let[f,d]=h;r.add(f),c.push(f.points[1]),l=f.points[d?0:2],a=d?f.start:f.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function jm(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=f=>f[i]>e-1e-6&&f[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let f=s.findIndex(d=>!a(d));c=[...s.slice(f),...s.slice(0,f+1)]}let l=[],h=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let f=0;f<c.length;f++){let d=c[f],u=c[f+1];if(a(d)&&l.push(d),!u)break;let g=[e,t].map(x=>(x-d[i])/(u[i]-d[i])).filter(x=>x>1e-6&&x<1-1e-6).sort((x,m)=>x-m);for(let x of g)l.push([d[0]+x*(u[0]-d[0]),d[1]+x*(u[1]-d[1])]),l.length>1&&h();!g.length&&!a(u)&&h()}h()}return r}function bc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],h=c[1]-a[1];for(let f=r+1;f<t.length;f++){let[d,u,g,x]=t[f],m=x[0]-g[0],p=x[1]-g[1],_=l*p-h*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],v=g[1]-a[1],b=(y*p-v*m)/_,E=(y*h-v*l)/_;if(b<1e-5||b>1-1e-5||E<1e-5||E>1-1e-5)continue;let R={at:o+b,strand:s},T={at:u+E,strand:d,other:R};R.other=T,e[s].crossings.push(R),e[d].crossings.push(T)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let f=e[l.other.strand];i.includes(f)||i.push(f)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function mM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),f=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(s*256+c);e[d]=128+h,e[d+1]=190+h+23*f,e[d+3]=255}}let r=new Jt(e,256,256);return r.wrapS=r.wrapT=zt,r.magFilter=Tt,r.minFilter=Ut,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var ou=`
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
`;function au(n,e=""){return n.replace("#include <lights_fragment_begin>",ct.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function gM(n){let e=mM(),t=new st({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=au(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${ou}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Ld({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),f=c+t*l,d=e+t*h,u=-f,g=r-d,x=-(u*u+g*g)/(2*(u*l+g*h)),m=f-x*l,p=d-x*h,_=Math.atan2(r-p,-m),y=[];for(let v=0;v<=s;v++){let b=_+(i-_)*v/s;y.push({x:m+x*Math.cos(b),y:p+x*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let v=1;v<=o;v++){let b=i*(1-v/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let v=1;v<=a;v++)y.push({x:n,y:e*(1-v/a),nx:1,ny:0});return y}var Pd=(n,e)=>Ld({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function su(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,p,_,y,v,b,E,R=1,T=1){n.push(p,_,y),e.push(v,b,E);let w=Math.abs(v),M=Math.abs(b),S=Math.abs(E);return w>=M&&w>=S?t.push(y,_):M>=S?t.push(p,y):t.push(p,_),i.push(m.r,m.g,m.b,R),r.push(m.metal,m.rough,m.service*T,m.siren),n.length/3-1}function a(m,p,_,y,v,b,E=1,R=1){let T=y[0]-p[0],w=y[1]-p[1],M=y[2]-p[2],S=v[0]-_[0],A=v[1]-_[1],C=v[2]-_[2],P=w*C-M*A,L=M*S-T*C,F=T*A-w*S,z=Math.hypot(P,L,F);if(z<1e-9)return;let D=P*b[0]+L*b[1]+F*b[2]<0,V=(D?-1:1)/z;P*=V,L*=V,F*=V;let U=(X,Y)=>typeof X=="number"?X:X[Y],O=o(m,...p,P,L,F,U(E,0),U(R,0));o(m,..._,P,L,F,U(E,1),U(R,1)),o(m,...y,P,L,F,U(E,2),U(R,2)),o(m,...v,P,L,F,U(E,3),U(R,3)),D?s.push(O,O+2,O+1,O,O+3,O+2):s.push(O,O+1,O+2,O,O+2,O+3)}function c(m,p,_,y=1,v=y,b=1,E=1){let R=n.length/3,T=null;p.forEach((w,M)=>{let S=_[M];if(o(m,...w,y,b),o(m,...S,v,E),!M)return;let A=p[M-1],C=_[M-1];if(T===null){let L=S[0]-A[0],F=S[1]-A[1],z=S[2]-A[2],D=C[0]-w[0],V=C[1]-w[1],U=C[2]-w[2],O=(F*U-z*V)*w[3]+(z*D-L*U)*w[4]+(L*V-F*D)*w[5];Math.abs(O)>1e-12&&(T=O<0)}let P=R+2*M;T?s.push(P-2,P+1,P,P-2,P-1,P+1):s.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,p,_,y,v,b,E,R="",T=1){let w={r:[[_,y,b],[_,v,b],[_,v,E],[_,y,E],[1,0,0]],l:[[p,y,b],[p,y,E],[p,v,E],[p,v,b],[-1,0,0]],t:[[p,v,b],[p,v,E],[_,v,E],[_,v,b],[0,1,0]],b:[[p,y,b],[_,y,b],[_,y,E],[p,y,E],[0,-1,0]],f:[[p,y,E],[_,y,E],[_,v,E],[p,v,E],[0,0,1]],k:[[p,y,b],[p,v,b],[_,v,b],[_,y,b],[0,0,-1]]};for(let M in w)R.includes(M)||a(m,...w[M],T)}function h(m,p,_,y,v=8,b=!1){let E=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],R=Math.hypot(...E);E.forEach((P,L)=>{E[L]=P/R});let T=Math.abs(E[1])>.9?[1,0,0]:[0,1,0],w=[E[1]*T[2]-E[2]*T[1],E[2]*T[0]-E[0]*T[2],E[0]*T[1]-E[1]*T[0]],M=1/Math.hypot(...w);w.forEach((P,L)=>{w[L]=P*M});let S=[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],A=[],C=[];for(let P=0;P<=v;P++){let L=Math.cos(P*2*Math.PI/v),F=Math.sin(P*2*Math.PI/v),z=[0,1,2].map(D=>L*w[D]+F*S[D]);A.push([p[0]+y*z[0],p[1]+y*z[1],p[2]+y*z[2],...z]),C.push([_[0]+y*z[0],_[1]+y*z[1],_[2]+y*z[2],...z])}if(c(m,A,C),b)for(let[P,L]of[[A,-1],[C,1]])for(let F=1;F<v-1;F+=2){let z=E.map(D=>D*L);a(m,P[0].slice(0,3),P[F].slice(0,3),P[F+1].slice(0,3),P[Math.min(F+2,v)].slice(0,3),z)}}function f(m,p,_,y){for(let v=1;v<m.length;v++){let b=m[v-1],E=m[v];if(!E.m)continue;let R=E.x-b.x,T=E.r-b.r,w=Math.hypot(R,T),M=[],S=[];for(let A=0;A<=y;A++){let C=Math.cos(A*2*Math.PI/y),P=Math.sin(A*2*Math.PI/y),L=[T/w,-R/w*P,-R/w*C];M.push([b.x,p+b.r*P,_+(b.z??0)+b.r*C,...L]),S.push([E.x,p+E.r*P,_+(E.z??0)+E.r*C,...L])}c(E.m,M,S,b.shade??1,E.shade??1,E.lit?.[0]??1,E.lit?.[1]??1)}}function d(m,p,_,{faces:y=[-1,1],scale:v=null}={}){for(let b of y){let[E,R]=_[0];for(let[T,w,M,S=1]of _.slice(1)){let A=T-E,C=w-R,P=Math.hypot(A,C),L=[],F=[];m.forEach((z,D)=>{let[V,U]=v?v(z,D):[1,1],O=z.x?z.nx:0,X=z.x?z.ny:1/z.ny,Y=[-z.nx*C/P,-z.ny*C/P,b*A/P];L.push([z.x+E*V*O,z.y+E*V*X,p+b*R*U,...Y]),F.push([z.x+T*V*O,z.y+T*V*X,p+b*w*U,...Y])}),M&&c(M,L,F,S),E=T,R=w}}}function u(m,p,_,y,v,b){let E=p.length,R=C=>{let P=p[(C+E)%E],L=p[(C+1)%E],F=Math.hypot(L[0]-P[0],L[1]-P[1]);return[(P[1]-L[1])/F,(L[0]-P[0])/F]},T=p.map(([C,P,L=0],F)=>{let z=R(!_&&!F?0:F-1),D=R(!_&&F===E-1?F-1:F),V=z[0]+D[0],U=z[1]+D[1],O=Math.hypot(V,U);V/=O,U/=O;let X=v/2/Math.max(.34,V*D[0]+U*D[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([Y,ae])=>y(C+Y*X*V,P+Y*X*U,ae*(b+L)))}),[w,M]=p[0],S=y(w,M,0),A=y(w,M,1).map((C,P)=>C-S[P]);for(let C=0;C<(_?E:E-1);C++){let P=T[C],L=T[(C+1)%E];for(let F=0;F<3;F++)a(m,P[F],L[F],L[F+1],P[F+1],A)}}function g(m,p,_,y,v,b){for(let{points:E,closed:R,crossings:T}of p){let w=[],M=E.length-(R?0:1);for(let S=0;S<M;S++){let[A,C]=E[S],[P,L]=E[(S+1)%E.length],F=.72*y/Math.hypot(P-A,L-C);w.push([A,C,0]);let z=0;for(let{at:D,over:V}of T){if(Math.floor(D)!==S)continue;let U=D-S,O=V?b:-b;for(let X of[Math.max(U-F,z+.02),Math.min(U+F,.985)])X<=z||(w.push([A+X*(P-A),C+X*(L-C),O]),z=X)}}R||w.push([...E.at(-1),0]),u(m,w,R,_,y,v)}}function x(){let m=new Ze,p=n.length/3,_=new Int8Array(4*p);for(let b=0;b<p;b++)for(let E=0;E<3;E++)_[4*b+E]=Math.round(127*e[3*b+E]);let y=new Uint16Array(4*p),v=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,v[b]=255*Math.min(1,r[b])+.5;return m.setIndex(s),m.setAttribute("position",new Ie(n,3)),m.setAttribute("normal",new Je(_,4,!0)),m.setAttribute("uv",new Ie(t,2)),m.setAttribute("color",new Je(y,4,!0)),m.setAttribute("finish",new Je(v,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:f,sweep:d,strap:u,weave:g,finish:x}}function e1(n){let e=new pt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ue},bounce:{value:new Ue}},i=gM(t),r=(B,W,J,ee=0,Z=0)=>{let{r:re,g:se,b:le}=new Ue(B);return{r:re,g:se,b:le,metal:W,rough:J,service:ee/8,siren:Z}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),h=r(14721098,.94,.28),f=r(9328176,.85,.4),d=r(16754243,.2,.4,.5),u=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),x=r(2821385,.2,.3,0,1),m=(B,W=16752955)=>r(W,.1,.5,B),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=Ld(p,14,12,2),v=Ld({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=B=>{let W=1;for(;W<v.length-1&&v[W].x<B;)W++;let J=v[W-1],ee=v[W];return J.y+(ee.y-J.y)*(B-J.x)/(ee.x-J.x)+.22},E={rise:.66,run:.92,width:Math.hypot(.66,.92)};function R(B,W,J){let ee=W/E.width,Z=-J*E.run/E.width;return[B.x+(E.rise*ee+Z)*B.nx,B.y+(E.rise*ee+Z)*B.ny,-7.42+E.run*ee+J*E.rise/E.width]}let T=su(),w=su(),M=su(),S=su();function A(){let B=r(16754243,.2,.4,.3);w.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,f],[.008,.084,B],[-.006,.1,h],[-.004,.15,a],[.012,.18,f],[0,.2,h],[0,.225,h],[.02,.245,f],[.02,.28,s],[.075,.28,s],[.088,.292,h],[.104,.292,h],[.115,.28,f],[.62,.28,a]]);let W=_.filter(Z=>Z.y>3.6);for(let[Z,re,se,le,ye]of[[0,.05,f,0,.035],[.05,.085,h,.035,.035],[.085,.12,f,.035,0],[.12,.2,s,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,f,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,f,.04,0]]){let Se=(N,I)=>W.map(G=>{let Q=(ye-le)/(re-Z),ue=E.rise/E.width,q=E.run/E.width,pe=1/Math.hypot(1,Q),fe=-Q*pe;return[...R(G,N,I),G.nx*(fe*ue-pe*q),G.ny*(fe*ue-pe*q),fe*q+pe*ue]});w.strip(se,Se(Z,le),Se(re,ye))}let J=[],ee=[];for(let Z of W){let[re,se]=R(Z,E.width,0);J.push([re,se,-6.47,0,0,-1]),ee.push([re,Math.min(se,re<5.85?b(re):5.2),-6.47,0,0,-1])}w.strip(s,J,ee);for(let Z of[4.35,5.5]){let re=W.findIndex(ye=>ye.x>Z),se=W[re],le=(ye,Se,N)=>R({x:se.x+ye*se.ny,y:se.y-ye*se.nx,nx:se.nx,ny:se.ny},Se,N);w.strap(f,[[-.27,.566],[.27,.566]],!1,le,.15,.03),w.strap(u,[[-.21,.566],[.21,.566]],!1,le,.045,.042)}}function C(){let{half:ee,spring:Z,radius:re,turn:se,apex:le}=p,ye=ee-re+re*Math.cos(se),Se=Z+re*Math.sin(se),N=-(ye*ye+(le-Se)**2)/(2*((le-Se)*Math.sin(se)-ye*Math.cos(se))),I=ye-N*Math.cos(se),G=Se-N*Math.sin(se),Q=(ne,te,de)=>{let ve=(Math.abs(ne)-I)/N,Re=Math.sqrt(1-ve*ve);return R({x:ne,y:G+N*Re,nx:Math.sign(ne)*ve,ny:Re},te+.566,de)},ue=[0,-.81,.58],q=ne=>Math.abs(ne)<2.94?.5:.5*(3.48-Math.abs(ne))/(3.48-2.94),pe=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let ne=1;ne<pe.length;ne++){let te=pe[ne-1],de=pe[ne];T.face(l,Q(te,-q(te),.012),Q(de,-q(de),.012),Q(de,q(de),.012),Q(te,q(te),.012),ue)}let fe=(ne,te,de)=>Q(ne,te,de+.012),ie=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];T.strap(h,ie,!0,fe,.05,.062),T.strap(f,ie.map(([ne,te])=>[ne*.985,te*.885]),!0,fe,.016,.022),T.weave(h,bc(Qm(7,.84,1.12)),(ne,te,de)=>fe(ne,1.05*te,de),.042,.036,.016);for(let ne of[-1,1])T.strap(f,[[ne*2.955,-.445],[ne*2.955,.445]],!1,fe,.03,.058);for(let ne=-3;ne<=3;ne++){let te=Pi(8,ne?.062:.078,ne*.84,0,Math.PI/8);T.strap(ne?f:h,te,!0,fe,.022,.03),T.face(ne?d:g,...[1,3,5,7].map(de=>fe(...te[de],.012)),ue)}for(let ne of[-1,1])T.strap(h,Pi(4,.1,ne*3.16,0),!0,fe,.024,.03)}function P(){T.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),T.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),T.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let W=B*1.18;T.box(o,W-.55,W+.55,.055,.235,-7.57,-7.525,"kb"),T.box(f,W-.16,W+.16,.1,.18,-7.525,-7.5,"k"),T.box(u,W-.132,W+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,W,J,ee]of[[.99,.038,h,20],[.923,.016,f,8],[.48,.017,c,8]])T.rod(J,[-7.78,B,-7.35],[7.78,B,-7.35],W,ee);for(let B=-5;B<=5;B++){let W=B*1.516;T.rod(o,[W,0,-7.35],[W,.982,-7.35],.032,8);for(let[J,ee,Z,re]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,f]])T.rod(re,[W,J,-7.35],[W,J+ee,-7.35],Z,10,J<.87);T.rod(f,[W-.058,.99,-7.35],[W+.058,.99,-7.35],.048,14);for(let J of[-1,1])T.rod(h,[W+J*.046,.99,-7.35],[W+J*.067,.99,-7.35],.052,16,!0)}}function L(B,W,J){let ee=({y:Z,x:re})=>{let se=Math.exp(-(((Z-4.3)/1.25)**2)),le=Math.max(0,1-Z/.9);return[.86+.75*se*(re>4?1:0)+.1*le,1+.28*le*le-.2*Math.max(0,1-re/7)]};if(B.sweep(v,W,[[.055,0],[.055,.042,s,.5],[.012,.056,f],[0,.07,h],[0,.088,h],[.012,.1,f],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,f],[.36,.268,o],[.372,.25,s,.5],[.392,.25,h],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:ee}),B.box(f,7.735,7.8,.92,2.2,W-.058,W+.058,"r"),B.box(u,7.726,7.74,1,2.12,W-.017,W+.017,"r"),B.box(c,7.7,8.05,0,.13,W-.4,W+.4,"br"),B.box(h,7.712,8.05,.13,.152,W-.385,W+.385,"br"),!!J)for(let Z=1;Z<v.length;Z++){let re=v[Z-1],se=v[Z],le=Math.hypot(se.x-re.x,se.y-re.y),ye=Math.max(1,Math.round(le/.42));for(let Se=0;Se<ye;Se++){let N=(Se+.16)/ye,I=(Se+.84)/ye;if(re.y+(se.y-re.y)*N<.3)continue;let[G,Q]=ee(re),[ue,q]=ee(se);for(let pe of[-1,1]){let fe=(ne,te)=>{let de=G+(ue-G)*ne,ve=Q+(q-Q)*ne,Re=re.nx+(se.nx-re.nx)*ne,Ae=re.ny+(se.ny-re.ny)*ne;return[re.x+(se.x-re.x)*ne+te*de*Re,re.y+(se.y-re.y)*ne+te*de*Ae,W+pe*(.268*ve+.006)]},ie=.1/le;B.face(x,fe(N,.17),fe(I,.17),fe(I+ie,.235),fe(N+ie,.235),[0,0,pe])}}}}let F=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function z(B,W,J,ee){let Z=(J-W)/ee,re=.28,se=.27,le=m(2.6,3021586);for(let ye=0;ye<3;ye++){let Se=7.98-ye*se,N=Se-se,I=3.2+ye*re,G=I+re,Q=q=>Se-se*(1-Math.sqrt(Math.max(0,1-q*q))),ue=ye%2?ee+1:ee;for(let q=0;q<ue;q++){let pe=W+(q-ye%2/2)*Z;for(let fe of[0,1]){let ie=ne=>Math.min(J,Math.max(W,pe+(fe?1-ne:ne)*Z));if(!(Math.abs(ie(0)-ie(.5))<1e-6)){for(let ne=1;ne<F.length;ne++){let[te,de]=F[ne-1],[ve,Re]=F[ne],Ae=I+de*re*.93,Ne=I+Re*re*.93;B.face(le,[N,Ae,ie(te)],[N,Ne,ie(ve)],[Q(Re),Ne,ie(.5)],[Q(de),Ae,ie(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-de)**2]),B.face(o,[N,Ae,ie(te)],[N,Ne,ie(ve)],[N,G,ie(ve)],[N,G,ie(te)],[-1,0,0],[.7,.7,1,1]);let j=Ee=>Ee-.055*(1-Ee);te&&B.face(f,[N-.004,Ae,ie(te)],[N-.004,Ne,ie(ve)],[N-.004,Ne+.016,ie(j(ve))],[N-.004,Ae+.008,ie(j(te))],[-1,0,0])}B.face(le,[N,I,ie(0)],[Se,I,ie(.5)],[Se,I,ie(0)],[Se,I,ie(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!fe&&ie(0)>W&&B.box(h,N-.012,N+.016,I-.02,I+.03,ie(0)-.012,ie(0)+.012,"r")}}}}}function D(B,W,J,ee,Z){z(B,W,J,ee),B.box(o,7.1,8.42,4.04,4.16,W,J,"r"),B.box(h,7.088,7.1,4.16-.034,4.16-.012,W,J,"r"),B.box(f,7.088,7.1,4.052,4.064,W,J,"r");let se=Math.max(2,Math.round((J-W)/.82));for(let I=0;I<=se;I++){let G=W+.05+(J-W-.1)*I/se;B.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),B.box(f,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),I&&I%2&&B.box(u,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[I,G,Q]of[[.92,.024,h],[.62,.011,f],[.32,.011,f]])B.rod(Q,[7.16,4.16+I,W+.03],[7.16,4.16+I,J-.03],G,6);B.face(a,[8.34,4.16,W],[8.34,4.16,J],[8.34,6.4,J],[8.34,6.4,W],[-1,0,0]);let le=Math.max(2,Math.round((J-W)/.8));for(let I=1;I<le;I++){let G=W+(J-W)*I/le;Math.abs(G-Z)>.55&&B.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let ye=Pd(.36,1.72),Se=m(1),N=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let G=1;G<ye.length;G++){let Q=ye[G-1],ue=ye[G],q=(pe,fe,ie)=>[fe,4.16+pe.y+ie*(pe.x?pe.ny:1),Z+I*(pe.x+(pe.x?ie*pe.nx:0))];for(let[pe,fe]of G===ye.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ie={...Q,y:ue.y+(Q.y-ue.y)*fe},ne={...ue,y:ue.y+(Q.y-ue.y)*pe};B.face(Se,q(ie,8.33,0),q(ne,8.33,0),[8.33,4.16+ne.y,Z],[8.33,4.16+ie.y,Z],[-1,0,0],.5,[N(ie.y),N(ne.y),N(ne.y)*1.25,N(ie.y)*1.25])}B.face(f,q(Q,8.3,0),q(ue,8.3,0),q(ue,8.3,.06),q(Q,8.3,.06),[-1,0,0])}for(let I of[Z-.18,Z,Z+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,Z-.36,Z+.36,"r"),B.face(s,[5.95,5.36,W],[5.95,5.36,J],[8.42,6.34,J],[8.42,6.34,W],[0,-1,0],.35)}function V(){w.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),M.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),M.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),M.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let J of[1.46,1.98])M.box(a,7.95,8.42,0,6.4,J-.012,J+.012,"rtb");let B=[],W=[];for(let J of _){let[ee,Z]=R(J,E.width,0);B.push([ee,Z,-6.52,0,0,1]),W.push([ee+(8.42-ee)*J.nx,Z+(6.42-Z)*J.ny,-6.52,0,0,1])}w.strip(s,B.slice(0,26),W.slice(0,26),.5)}function U(B,W,J,ee,Z){for(let[le,ye]of ee)for(let Se=0;Se<Z;Se++){let N=W+(J-W)*Se/Z,I=W+(J-W)*(Se+1)/Z,G=(q,pe,fe=0)=>[q,b(q)+fe,pe],Q=(q,pe)=>[G(le+q,N+q,pe),G(ye-q,N+q,pe),G(ye-q,I-q,pe),G(le+q,I-q,pe)],ue=[[Q(0,0),Q(.1,0),o,1],[Q(.1,0),Q(.114,.004),h,.8],[Q(.114,.004),Q(.15,.06),a,.8],[Q(.15,.06),Q(.24,.06),o,.7],[Q(.24,.06),Q(.27,.11),a,.5]];for(let[q,pe,fe,ie]of ue)for(let ne=0;ne<4;ne++)B.face(fe,q[ne],q[(ne+1)%4],pe[(ne+1)%4],pe[ne],[0,-1,0],ie);B.face(a,...Q(.27,.11),[0,-1,0],.8)}let re=b(5.85);B.box(o,5.74,5.98,re-.2,re+.12,W,J,"tfk"),B.box(h,5.728,5.74,re-.17,re-.15,W,J,"rfk"),B.box(f,5.76,5.96,re-.214,re-.2,W,J,"tfk");let se=Math.round((J-W)/.95);for(let le=0;le<se;le++){let ye=W+(J-W)*(le+.5)/se;B.box(u,5.835,5.885,re-.222,re-.213,ye-.11,ye+.11,"t")}}function O(B,W,J,ee,Z,re,se=a){let le=new gt([[J,0],[ee,0],[ee,Z],[J,Z]].map(I=>new _e(...I)));for(let I of re)le.holes.push(new Dn(I.map(G=>new _e(...G))));let ye=new ti(le),Se=ye.attributes.position,N=ye.index;for(let I=0;I<N.count;I+=3){let[G,Q,ue]=[0,1,2].map(q=>{let pe=N.getX(I+q);return[W,Se.getY(pe),Se.getX(pe)]});B.face(se,G,Q,ue,ue,[-1,0,0])}ye.dispose()}function X(B,W,J,ee,Z=.12){let re=Pd(J,ee-Z),se=re.map(I=>[W+I.x,Z+I.y]).concat(re.slice(1).reverse().map(I=>[W-I.x,Z+I.y]));for(let I of[-1,1])for(let G=1;G<re.length;G++){let Q=re[G-1],ue=re[G],q=(pe,fe,ie=0)=>[fe,Z+pe.y+ie*(pe.x?pe.ny:1),W+I*(pe.x+(pe.x?ie*pe.nx:0))];B.face(o,q(Q,7.98),q(ue,7.98),q(ue,8.32),q(Q,8.32),[-1,-Y(Q),-I*Y(Q)],[1,1,.4,.4]),B.face(h,q(Q,7.972),q(ue,7.972),q(ue,7.972,.022),q(Q,7.972,.022),[-1,0,0]),B.face(f,q(Q,7.975,.05),q(ue,7.975,.05),q(ue,7.975,.062),q(Q,7.975,.062),[-1,0,0])}let le=[0,.12,.3,.6,1.05,1.7,ee-Z],ye=m(4.6,2758411),Se=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<le.length;I++)for(let G of[-1,1]){let Q=le[I-1],ue=le[I];B.face(ye,[8.32,Z+Q,W],[8.32,Z+Q,W+G*J],[8.32,Z+ue,W+G*J],[8.32,Z+ue,W],[-1,0,0],[.7,.3,.3,.7],[Se(Q),.35*Se(Q),.35*Se(ue),Se(ue)])}B.box(h,8.306,8.32,Z+.3,1.84,W-.008,W+.008,"r");let N=(I,G,Q)=>[8.318-Q,2.02+G,W+I];B.strap(h,Pi(8,.13,0,0,Math.PI/8),!0,N,.018,.02);for(let I of[0,Math.PI/4])B.strap(f,Pi(4,.118,0,0,I),!0,N,.014,.014+.004*I);return B.box(f,7.965,8.3,Z,Z+.045,W-J,W+J,"rb"),B.box(u,7.95,7.972,Z+.155,Z+.195,W-J*.74,W+J*.74,"r"),B.box(a,7.955,8.02,Z+.045,Z+.14,W-J,W+J,"rb"),se}let Y=B=>B.ny>.02?B.ny:.02;function ae(){let ee=Array.from({length:48},(N,I)=>{let G=I*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});O(w,7.98,-7.44,-3.98,3.2,[ee]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:f},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:f},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:f},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let N=0;N<16;N++){let I=(N+.5)*Math.PI/8,G=1.52+1.515*Math.sin(I),Q=-5.73+1.515*Math.cos(I);G<.03||w.rod(h,[7.862,G,Q],[7.846,G,Q],.021,6,!0)}let Z=12,re=7,se=4,le=m(1.1,8014370);for(let N=0;N<Z;N++){let I=(q,pe)=>{let fe=(N+q*1.02)*2*Math.PI/Z+.95*pe,ie=1.41-.27*pe**.8-.075*q;return[7.95+1.15*pe,1.52+ie*Math.sin(fe),-5.73+ie*Math.cos(fe),fe]},G=(q,pe)=>{let fe=I(q,pe),ie=I(q+.02,pe),ne=I(q,pe+.02),te=[ie[0]-fe[0],ie[1]-fe[1],ie[2]-fe[2]],de=[ne[0]-fe[0],ne[1]-fe[1],ne[2]-fe[2]],ve=[te[1]*de[2]-te[2]*de[1],te[2]*de[0]-te[0]*de[2],te[0]*de[1]-te[1]*de[0]],Ae=(ve[1]*Math.sin(fe[3])+ve[2]*Math.cos(fe[3])>0?-1:1)/Math.hypot(...ve);return[fe[0],fe[1],fe[2],ve[0]*Ae,ve[1]*Ae,ve[2]*Ae]};for(let q=0;q<se;q++){let pe=q/se,fe=(q+1)/se,ie=[],ne=[];for(let te=0;te<=re;te++)ie.push(G(pe,te/re)),ne.push(G(fe,te/re));w.strip(q===se-1?h:f,ie,ne,.45+.5*pe,.45+.5*fe)}let Q=[],ue=[];for(let q=0;q<=re;q++){let pe=q/re,fe=I(1,pe),ie=fe[3],ne=[0,Math.cos(ie),-Math.sin(ie)];Q.push([fe[0],fe[1],fe[2],...ne]);let te=1.41-.27*pe**.8+.004;ue.push([fe[0],1.52+te*Math.sin(ie),-5.73+te*Math.cos(ie),...ne])}w.strip(le,Q,ue,.9)}let ye=N=>-.82*nt.smoothstep(N,8.6,14.6),Se=[{x:9.1,r:1.14,z:ye(9.1)}];for(let N=0;N<7;N++){let I=9.28+N*.86,G=.92**N,Q=.8**N,ue=(q,pe,fe,ie=1)=>Se.push({x:I+q,r:pe,m:fe,z:ye(I+q),shade:ie});ue(0,1.15,a,.5*G),ue(.02,1.04,f,G),ue(.03,1.02,h,G),ue(.16,1.02,f,.7*G),ue(.18,1.06,s,.4),ue(.185,1.1,m(3.2*Q),1),ue(.2,1.15,s,.5),Se.push({x:I+.56,r:1.15,m:m(4.4*Q,3350543),z:ye(I+.56),shade:.4*G,lit:[1,.1]})}Se.push({x:15.3,r:1.1,m:s,z:ye(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ye(15.3),shade:.5},{x:15.3,r:.57,m:d,z:ye(15.3)},{x:15.3,r:.01,m:s,z:ye(15.3),shade:.5}),w.turned(Se,1.52,-5.73,40);for(let N=0;N<8;N++){let I=9+N*.78,G=I+.78,Q=-5.73+ye(I),ue=-5.73+ye(G),q=.78;w.face(a,[I,q,Q-.86],[G,q,ue-.86],[G,q,ue+.86],[I,q,Q+.86],[0,1,0],.9-.08*N);for(let pe of[-1,1])w.face(m(1.5*.82**N),[I,q+.004,Q+pe*.62],[G,q+.004,ue+pe*.62],[G,q+.004,ue+pe*.65],[I,q+.004,Q+pe*.65],[0,1,0])}w.face(f,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function oe(){let B=[-2.96,.96].map(W=>X(M,W,.33,2.72));O(M,7.98,-3.46,1.46,3.2,B);for(let W of[-3.42,-2.5,.5,1.42])M.box(o,7.94,7.98,0,3.2,W-.03,W+.03,"rb")}function $(){M.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),M.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),M.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),M.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,f],[2.55,.05,f],[3.38,.085,c]].forEach(([J,ee,Z])=>{M.rod(Z,[8.2,.3,J],[8.2,3.2,J],ee,10);for(let re of[.5,1.5,2.5])M.rod(h,[8.2,re,J],[8.2,re+.035,J],ee+.014,10,!0)});for(let J=0;J<13;J++){let ee=.62+J*.17;M.face(a,[8.1,ee,2.72],[8.1,ee,3.2],[8.3,ee+.13,3.2],[8.3,ee+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let J of[2.7,3.22])M.box(c,8.06,8.32,.5,2.86,J-.02,J+.02,"rb");M.box(f,7.915,7.93,.1,.2,2.5,3.14,"r"),M.box(u,7.905,7.916,.13,.17,2.58,3.06,"r")}function K(){M.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),M.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let le=0;le<=10;le++){let ye=Math.PI/2*(1-le/10);B.push({x:3.94+.584*Math.cos(ye),y:4.94+.584*Math.sin(ye),nx:Math.cos(ye),ny:Math.sin(ye)})}for(let le=1;le<=B.length-1;le++){let ye=B[le-1],Se=B[le];for(let N of[-1,1])M.face(a,[ye.x,ye.y,4+N*.165],[Se.x,Se.y,4+N*.165],[4.6,5.6,4+N*.165],[4.6,5.6,4+N*.165],[0,0,N])}let W=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];M.sweep(W,4,[[.03,0],[.03,.05,s],[.01,.066,f],[.01,.08,d],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,s],[.09,.23,s],[.1,.246,f],[.27,.246,o],[.29,.22,h],[.3,.16,s]]);let J=3.72,ee=Pd(1.02,4.25),Z=6.42;M.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let le of[-1,1])for(let ye=1;ye<ee.length;ye++){let Se=ee[ye-1],N=ee[ye],I=(G,Q,ue)=>[Z+le*(G.x+(G.x?Q*G.nx:0)),.16+G.y+Q*(G.x?G.ny:1),ue];M.face(a,I(Se,0,3.83),I(N,0,3.83),I(N,.09,J),I(Se,.09,J),[0,0,-1],[.5,.5,1,1]),M.face(h,I(Se,.09,J),I(N,.09,J),I(N,.112,J),I(Se,.112,J),[0,0,-1]),M.face(o,I(Se,.112,J),I(N,.112,J),I(N,.22,J+.03),I(Se,.22,J+.03),[0,0,-1]),M.face(a,I(Se,0,3.832),I(N,0,3.832),[Z,.16+N.y,3.832],[Z,.16+Se.y,3.832],[0,0,-1],[.5,.5,1,1])}let re=(le,ye,Se)=>[Z+le,2.55+ye,3.83-Se],se=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];M.strap(h,se,!0,re,.02,.02),M.strap(f,se.map(([le,ye])=>[le*.9,ye*.96]),!0,re,.012,.012),M.weave(h,bc(_c([{points:Pi(8,.5),reach:3}],1.12)),re,.03,.026,.01),M.strap(f,Pi(8,.56),!0,re,.02,.02),M.box(f,Z-.045,Z+.045,.95,1.85,3.8,3.832,"f"),M.box(u,Z-.014,Z+.014,1.02,1.78,3.788,3.8,"f"),M.box(o,4.85,8,0,.16,3.66,3.835,"fb"),M.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let le=0;le<=4;le++){let ye=le*.87-.305,Se=le*.87+.305;M.box(s,Math.max(0,ye-.05),Se+.05,5.93,6.05,3.78,3.835,"f"),M.box(le?g:u,Math.max(0,ye),Se,5.974,6.008,3.765,3.78,"f")}}function me(){let Z=[0,-1,0],re=(q,pe,fe)=>[q,6.24-fe,-1+pe],se=(q,pe)=>[q*Math.cos(pe*2*Math.PI/64),q*Math.sin(pe*2*Math.PI/64)],le=new gt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(q=>new _e(...q)));le.holes.push(new Dn(Array.from({length:64},(q,pe)=>new _e(...se(2.24,pe)))));let ye=new ti(le),Se=ye.attributes.position;for(let q=0;q<ye.index.count;q+=3){let[pe,fe,ie]=[0,1,2].map(ne=>{let te=ye.index.getX(q+ne);return[Se.getX(te),6.05,-1+Se.getY(te)]});S.face(a,pe,fe,ie,ie,Z)}ye.dispose();let N=q=>{for(let pe=1;pe<q.length;pe++){let[fe,ie]=q[pe-1],[ne,te,de,ve]=q[pe],Re=ne-fe,Ae=te-ie,Ne=Math.hypot(Re,Ae),j=[],Ee=[];for(let Ce=0;Ce<=64;Ce++){let[Be,Te]=se(1,Ce),we=[Be*Ae/-Ne,Re/Ne,Te*Ae/-Ne];j.push([fe*Be,ie,-1+fe*Te,...we]),Ee.push([ne*Be,te,-1+ne*Te,...we])}S.strip(de,j,Ee,ve??1)}};N([[2.3,6.05],[2.29,5.98,f],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,s,.5],[2.17,6.03,d],[2.15,6,h],[2.12,6,h],[2.1,6.05,f],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=Pi(16,2.09/Math.cos(Math.PI/16));S.weave(h,bc(_c([{points:I,reach:5}],1.1)),re,.062,.06,.024);let G=Pi(16,1,0,0,Math.PI/16);S.weave(f,bc(_c([{points:G,reach:4}],1)),re,.036,.04,.014);let Q=m(.24);for(let q=0;q<16;q++){let pe=q*Math.PI/8,fe=1.8*Math.cos(pe),ie=1.8*Math.sin(pe),ne=Pi(8,.074,fe,ie,pe);S.strap(f,ne,!0,re,.02,.034),S.face(Q,...[1,3,5,7].map(te=>re(...ne[te],.012)),Z)}N([[.52,6.24],[.5,6.24-.07,f],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,f],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let ue=[];for(let q of[.24,.13,.001])ue.push(Array.from({length:25},(pe,fe)=>{let ie=fe*Math.PI/12;return[q*Math.cos(ie),6.24-.18+.05*(q/.24)**2,-1+q*Math.sin(ie),0,-1,0]}));S.strip(m(3),ue[0],ue[1],1,1,.2,.6),S.strip(m(3),ue[1],ue[2],1,1,.6,1)}V(),A(),C(),P(),ae(),D(w,-7.3,-3.99,10,-5.45),U(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),L(w,-3.72,!0),oe(),D(M,-3.45,1.45,15,-1),U(M,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),L(M,1.72,!1),D(M,1.99,3.7,5,2.86),U(M,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),$(),K(),me();for(let[B,W,J]of[["window",T],["bow",w,!0],["stern",M,!0],["rosette",S]]){let ee=W.finish();for(let Z of J?[1,-1]:[1]){let re=new ze(ee,i);re.name="Gallery \u2022 "+B,re.scale.x=Z,re.receiveShadow=!0,e.add(re)}}n.add(e);let be=new Ue(.05,.1,.24),Me=new Ue(.2,.25,.42),Pe=new Ue(1.15,.62,.26),Xe=new Ue(.34,.17,.06);return e.update=(B,{dawn:W,alert:J,homing:ee=0})=>{let Z=Math.max(0,2*W-1);t.service.value=1-.86*J-.15*Z,t.siren.value=J,t.homing.value=ee,t.daylight.value=.3+.8*Z,W<.5?t.skylight.value.lerpColors(be,Me,2*W):t.skylight.value.lerpColors(Me,Pe,Z),t.bounce.value.copy(Xe).multiplyScalar(Z)},e.update(0,{dawn:.5,alert:0}),e}var Qe=Math.PI,Yt=k,{lerp:Ye,clamp:ni,smoothstep:ln}=nt,lu=40,Dd=null;function vM(){if(Dd)return Dd;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r());for(let a=0;a<n;a++){let c=58*r(),l=a*2*Qe/n;for(let h=0;h<n;h++){let f=81,d=81,u=h*e/n,g=a*e/n;for(let _=Math.floor(u)-1;_<=Math.floor(u)+1;_++)for(let y=Math.floor(g)-1;y<=Math.floor(g)+1;y++){let v=2*((_+e)%e+e*((y+e)%e)),b=u-_-s[v],E=g-y-s[v+1],R=b*b+E*E;R<f?(d=f,f=R):R<d&&(d=R)}let x=h*2*Qe/n,m=.5+.5*Math.sin(x+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*x)),p=2*(a*n+h);t[p]=255-c-26*r(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(d)-Math.sqrt(f))*15)*(.12+.88*m*m)}}let o=new Jt(t,n,n,$r);return o.wrapS=o.wrapT=zt,o.generateMipmaps=!0,o.minFilter=Ut,o.magFilter=Tt,o.anisotropy=4,o.needsUpdate=!0,Dd=o,o}function t1(n){let e=Array.from({length:lu},()=>new ut),t=Array.from({length:lu},()=>new ut),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,h=0]],f)=>{let{r:d,g:u,b:g}=new Ue(s);e[f].set(d,u,g,h),t[f].set(o,a,c,l),i[r]=f}),{slot:i,paint:e,trait:t}}var xM=ct.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),yM=`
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
`,_M=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function bM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${yM}
    uniform vec4 paint[${lu}], trait[${lu}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",_M).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${xM}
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
  `)}function n1(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new st(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||vM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),bM(o)},s}var MM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([h,f])=>new Yt(...t(h,f)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([h,f])=>3*h+f))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let f of[0,c])r([f,s],[f+o,s],[f+a,s],[f+o+a,s]);let l=(s+1)%3,h=(s+2)%3;for(let f of[0,o,a,o+a])r([f,l],[f,h],[f+c,l],[f+c,h])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),ht=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function Qo(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ni((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function i1(n){let e=[],t={frame:new ke,bake:null,axle:0},i=new Yt,r=new Yt;function s(_,y,{at:v=null,spin:b=null,matrix:E=null,shade:R=1,lamp:T=1,fine:w=0}={}){let M=n.slot[_];if(M===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let S=new ke;if(b&&S.makeRotationFromEuler(new fn(...b)),E&&S.multiply(E),v&&S.setPosition(...v),S.premultiply(t.frame),y.applyMatrix4(S),S.determinant()<0){let{array:L}=y.index;for(let F=0;F<L.length;F+=3)[L[F],L[F+1]]=[L[F+1],L[F]]}let{position:A,normal:C}=y.attributes,P=new Uint8Array(A.count*4);for(let L=0;L<A.count;L++){let F=typeof R=="number"?R:R[L],z=typeof T=="number"?T:T[L];if(t.bake){let[D,V]=t.bake(i.fromBufferAttribute(A,L),r.fromBufferAttribute(C,L));F*=D,z*=V}P.set([M,255*ni(F,0,1),255*ni(z,0,1),w||t.axle],4*L)}y.setAttribute("tone",new Je(P,4,!0));for(let L of Object.keys(y.attributes))["position","normal","uv","tone"].includes(L)||y.deleteAttribute(L);e.push(y)}function o(_,y,v,b){let E=new Ze;return E.setAttribute("position",new Ie(_,3)),E.setAttribute("normal",new Ie(y,3)),E.setAttribute("uv",new Ie(v,2)),E.setIndex(b),E}function a(_,y,v,b,E,R,T,w=.006,M){if(w<.004){let F=new dt(E,R,T),{uv:z,normal:D}=F.attributes;for(let V=0;V<z.count;V++)z.setXY(V,z.getX(V)*(D.getX(V)?T:E)+y,z.getY(V)*(D.getY(V)?T:R)+v+b);s(_,F,{at:[y,v,b],...M});return}let S=[E/2,R/2,T/2],A=Math.min(w,E*.45,R*.45,T*.45),C=[],P=[],L=[];for(let F=0;F<8;F++)for(let z=0;z<3;z++){let D=S.map((V,U)=>(F>>U&1?1:-1)*(U===z?V:V-A));C.push(...D),P.push(...[0,1,2].map(V=>V===z?Math.sign(D[V]):0)),L.push(...z===0?[D[2]+b,D[1]+v]:z===1?[D[0]+y,D[2]+b]:[D[0]+y,D[1]+v])}s(_,o(C,P,L,[...MM]),{at:[y,v,b],...M})}function c(_,y,v,{at:b=[0,0,0],axis:E=null,arc:R=2*Qe,...T}={}){let w=[],M=[],S=[],A=[],C=y.slice(1).map(([F,z],D)=>{let V=F-y[D][0],U=z-y[D][1],O=Math.hypot(V,U)||1;return[U/O,-V/O]}),P=0;C.forEach((F,z)=>{let D=[y[z],y[z+1]],V=[C[z-1],C[z+1]].map(X=>{if(!X||X[0]*F[0]+X[1]*F[1]<.74)return F;let Y=Math.hypot(X[0]+F[0],X[1]+F[1]);return[(X[0]+F[0])/Y,(X[1]+F[1])/Y]}),U=w.length/3,O=Math.hypot(D[1][0]-D[0][0],D[1][1]-D[0][1]);for(let X=0;X<2;X++)for(let Y=0;Y<=v;Y++){let ae=R*Y/v,oe=Math.sin(ae),$=Math.cos(ae);if(w.push(D[X][0]*oe,D[X][1],D[X][0]*$),M.push(V[X][0]*oe,V[X][1],V[X][0]*$),S.push(ae*Math.max(D[0][0],D[1][0]),P+X*O),Y&&X){let K=U+v+1+Y,me=U+Y;D[0][0]&&A.push(me-1,me,K),D[1][0]&&A.push(me-1,K,K-1)}}P+=O});let L=new ke;E&&L.makeRotationFromQuaternion(new jt().setFromUnitVectors(new Yt(0,1,0),new Yt(...E).normalize())),s(_,o(w,M,S,A),{matrix:L,at:b,...T})}function l(_,y,v,b,{sides:E=v<.03?8:v<.08?12:20,top:R=v,edge:T=Math.min(.006,b*.3,v*.3),axis:w,...M}={}){let S=b/2;c(_,v<.03?[[0,-S],[v,-S],[R,S],[0,S]]:[[0,-S],[v,-S],[R,S-T],[R-T,S],[0,S]],E,{at:y,axis:w,...M})}function h(_,y,v,b,E=[0,1,0],R){c(_,[[v,0],[v*.84,b],[0,b]],6,{at:y,axis:E,...R})}function f(_,y,v,b,E=b<.02?6:b<.05?8:14,R){let T=new Yt(...y),w=new Yt(...v).sub(T),M=w.length();c(_,[[b,0],[b,M]],E,{at:y,axis:w.toArray(),...R})}function d(_,y,v,{steps:b=6*y.length,sides:E=v<.02?6:8,swell:R=null,closed:T=!1,...w}={}){let M=new ei(y.map(z=>new Yt(...z)),T,"centripetal"),S=M.computeFrenetFrames(b,T),A=M.getLength(),C=[],P=[],L=[],F=[];for(let z=0;z<=b;z++){let D=M.getPointAt(z/b),V=v*(R?R(z/b,z):1);for(let U=0;U<=E;U++){let O=2*Qe*U/E,X=S.normals[z].clone().multiplyScalar(Math.cos(O)).addScaledVector(S.binormals[z],Math.sin(O));if(C.push(...D.clone().addScaledVector(X,V).toArray()),P.push(...X.toArray()),L.push(A*z/b,O*v),z&&U){let Y=z*(E+1)+U,ae=Y-E-1;F.push(ae-1,ae,Y-1,ae,Y,Y-1)}}}s(_,o(C,P,L,F),w)}function u(_,y,v,b,{plane:E="xy",at:R=[0,0,0],...T}={}){let w=new xn(new gt(y.map(([S,A])=>new _e(S,A))),{depth:v-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});w.translate(0,0,b-v/2);let M=new ke;E==="zy"&&M.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&M.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(_,w,{matrix:M,at:R,...T})}function g(_,y,v,b,{flip:E=!1,lift:R=0,normal:T=null,shade:w=1,uv:M=null,...S}={}){typeof v=="number"&&(v=ht(0,1,v)),typeof b=="number"&&(b=ht(0,1,b));let A=[],C=[],P=[],L=[],F=[],z=1e-4,D=new Yt,V=new Yt,U=new Yt,O=v.length,X=v[0],Y=v[O-1],ae=b[0],oe=b[b.length-1];b.forEach(($,K)=>v.forEach((me,be)=>{let Me=y(me,$);if(T)U.set(...T(me,$));else{let Pe=Math.max(X,me-z),Xe=Math.min(Y,me+z),B=Math.max(ae,$-z),W=Math.min(oe,$+z);D.set(...y(Xe,$)).sub(V.set(...y(Pe,$))),V.set(...y(me,W)).sub(U.set(...y(me,B))),U.crossVectors(V,D).normalize(),E&&U.negate()}if(A.push(Me[0]+R*U.x,Me[1]+R*U.y,Me[2]+R*U.z),C.push(U.x,U.y,U.z),P.push(...M?M(me,$,Me):[Me[0]+Me[1],Me[2]+.37*Me[1]]),F.push(typeof w=="number"?w:w(me,$,Me,U)),be&&K){let Pe=K*O+be,Xe=Pe-O;E?L.push(Xe-1,Xe,Pe-1,Xe,Pe,Pe-1):L.push(Xe-1,Pe-1,Xe,Xe,Pe-1,Pe)}})),s(_,o(A,C,P,L),{shade:F,...S})}function x(_,y,{shade:v=null,...b}={}){let E=_.map(([T,w],M)=>{let S=L=>{let[F,z]=[_[L],_[L+1]],D=Math.hypot(z[0]-F[0],z[1]-F[1]);return[(z[1]-F[1])/D,(F[0]-z[0])/D]},A=S(Math.max(0,M-1)),C=S(Math.min(_.length-2,M)),P=1+A[0]*C[0]+A[1]*C[1];return[T,w,(A[0]+C[0])/P,(A[1]+C[1])/P]}),R=new Map;for(let T=0;T<y.length-1;T++){let[w,M,S]=y[T],[A,C]=y[T+1];if(!S)continue;R.has(S)||R.set(S,[[],[],[],[],[]]);let[P,L,F,z,D]=R.get(S);for(let V=1;V<E.length;V++){let U=P.length/3,O=0;for(let[ae,oe]of[E[V-1],E[V]].entries()){for(let[$,K]of[[w,M],[A,C]])P.push(oe[0]+$*oe[2],oe[1]+$*oe[3],K),F.push(O,$+K),D.push(v?v(oe[0],oe[1],$,K):1);ae||(O=Math.hypot(E[V][0]-oe[0],E[V][1]-oe[1]))}let X=new Yt(...P.slice(3*U,3*U+3)),Y=new Yt(...P.slice(3*U+3,3*U+6)).sub(X).cross(new Yt(...P.slice(3*U+6,3*U+9)).sub(X)).normalize();for(let ae=0;ae<4;ae++)L.push(Y.x,Y.y,Y.z);z.push(U,U+1,U+2,U+1,U+3,U+2)}}for(let[T,[w,M,S,A,C]]of R)s(T,o(w,M,S,A),{shade:C,...b})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new ke().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function p(_,y){let v=new ze(Nt(e),_);v.name=y;for(let b of e)b.dispose();return e=[],v}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:f,hose:d,plate:u,patch:g,beam:x,both:m,take:p,last:()=>e[e.length-1]})}var Nd=(n,e)=>Qo(n.map(t=>t[0]),n.map(t=>t[e])),r1=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],Bd=r1[0].slice(1).map((n,e)=>Nd(r1,e+1)),[$s,a1]=Bd;function Wn(n,e){let[t,i,r,s,o,a,c]=Bd.map(h=>h(e));if(n<=Qe/2){let h=t*Math.sin(n),f=h/o;return[h,i+r*Math.cos(n)+(f<1?s*(1-f*f)**3:0),e]}let l=2*n/Qe-1;return[t*Ye(Math.sin(n),1-l,c),i-a*Ye(-Math.cos(n),l,c),e]}function c1(n,e=1){let i=new Yt,r=new Yt,s=new Yt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var Zi=c1(Wn),l1=(n,e)=>Wn(cu(n,e),e)[0];function cu(n,e){let t=.3,i=2.7;for(let r=0;r<26;r++){let s=(t+i)/2;Wn(s,e)[1]>n?t=s:i=s}return t}var hu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],h1=hu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function s1(n){let e=n[0].map((i,r)=>Qo(ht(0,1,n.length-1),n.map(s=>s[r]))),t=(i,r)=>{let[s,o,a,c,l]=e.map(u=>u(r)),h=(1-Math.cos(i))/2,d=10*(.2969*Math.abs(Math.sin(i/2))-.126*h-.3516*h*h+.2843*h**3-.1036*h**4);return[s,o+(c-a)*.1*h*(1-h)+Math.sign(Math.sin(i))*l*d,a+(c-a)*h]};return t.rows=n,t}function o1(n,e,t,i,r){let s=n(0,0)[2],o=n(Qe,0)[2],a=new Map;function c(h){let f=Math.round(h*1e6);if(a.has(f))return a.get(f);let d=(1-Math.cos(h))/2,u=new Yt(...n(h,0)),g=n(-h,0)[1],x=(u.y+g)/2,m=Ye(s-t,o+i,d),p=Ye(a1(m)+e,x,ln(m,s-.1,s+1.1)),_=(M,S)=>new Yt(...Wn(cu(M,S),S)),y=cu(p+(u.y-x)*1.25+r*Math.sin(h),m),v=new Yt(...Wn(y,m)),b=new Yt(...Zi(y,m)),E=_(p,Ye(s+.4,o-.4,d)).sub(v),R=u.distanceTo(v)*1.15;E.addScaledVector(b,-E.dot(b)).normalize().multiplyScalar(R);let T=new Yt(...n(h,.004)).sub(u).normalize().multiplyScalar(R),w=[v,E,u,T];return a.set(f,w),w}function l(h,f){let[d,u,g,x]=c(h),m=f*f,p=m*f;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(u,p-2*m+f).addScaledVector(g,3*m-2*p).addScaledVector(x,p-m).toArray()}return l.edge=h=>{let f=(h-s+t)/(o+i-s+t),d=Math.acos(1-2*ni(f,0,1));return f<=0||f>=1?Qe/2:cu(c(d)[0].y,h)},l}var EM=[hu,h1].map(n=>{let[e,t,i]=[2,3,1].map(r=>Qo(n.map(s=>s[0]),n.map(s=>s[r])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function u1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<a1(t)-.06&&(s*=ln(r,$s(t)-i,$s(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of EM){if(r>h+i||e>c(r)-.07)continue;let f=ln(t,o(r)-i,o(r)+i)*(1-ln(t,a(r)-i,a(r)+i));s*=1-f*ln(r,l-.9,l-.5)*(1-ln(r,h-i,h+i))}return s}function uu(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=Qe/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=Qe/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var os=[0,...ht(1,3,6),4,...ht(5,7,6),8];function wM(n,e,t){n.bake=(E,R)=>{let T=u1(E.x,E.y,E.z);return[(.5+.5*ln(R.y,-1,.35))*(.62+.38*T),T]};let i=Nd([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=s1(hu),s=o1(r,0,.4,.24,.15),o=Nd([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(E,R)=>R/Math.max($s(E),.05),c=E=>Math.asin(Math.min(.9,i(E)/$s(E))),l=7.74,h=9.78,f=E=>{let R=ni((E-l)/(h-l),0,1),T=Math.asin(Math.min(.95,.8*Bd[4](E)/$s(E))),w=c(E)+a(E,.016);return w+Math.max(0,T-w)*Math.pow(4*R*(1-R),Ye(1.05,.42,Math.min(1,R*1.5)))},d=[...ht(0,1,9).map(E=>6.63+(l-6.63)*E**1.35),...ht(0,1,15).map(E=>Ye(l,h,(1-Math.cos(Qe*E))/2)).slice(1),...ht(h,13.28,12).slice(1)],u=d.map(E=>Math.min(o(E),s.edge(E)-a(E,.045))),g=u.map((E,R)=>(u[Math.max(0,R-1)]+2*E+u[Math.min(u.length-1,R+1)])/4),x=E=>{let R=Math.max(1,d.findIndex(T=>T>=E));return Ye(g[R-1],g[R],(E-d[R-1])/(d[R]-d[R-1]))},m=d.filter(E=>E>=l&&E<=h);function p(E,R,T,w,M,S=d,A={}){let C=(P,L)=>Ye(T(L),w(L),P);E.patch(R,(P,L)=>Wn(C(P,L),L),M,S,{normal:(P,L)=>Zi(C(P,L),L),uv:(P,L,[F,z])=>[F+z,L],...A})}n.both(E=>{e.frame.makeScale(E,1,1);let R=C=>c(C)+a(C,.016),T=C=>C>l&&C<h?f(C)+a(C,.022)*Math.min(1,(f(C)-R(C))*12):R(C);p(n,"ivory",()=>0,c,3),p(n,"gold",c,R,1),p(n,"gold",f,T,1,m,{lift:.003}),p(n,"navy",T,x,5),p(n,"gold",x,C=>x(C)+a(C,.015),1),p(n,"ivory",C=>x(C)+a(C,.015),C=>Qe/2-a(C,.011),3),p(n,"gold",C=>Qe/2-a(C,.011),C=>Qe/2+a(C,.011),1);let w=ht(0,1,9),M=C=>Qe/2+a(C,.011),S=(C,P)=>Ye(M(P),Qe,C);E>0?p(n,"ivory",M,()=>Qe,w.length-1):TM(n,e,S,d,w);for(let[C,P,L]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Wn,ht(P,L,14),[C,C+.005],{normal:Zi,lift:.0012,fine:5});for(let[C,P,L,F]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let z of[L,F])n.patch("seam",Wn,[z,z+a(C,.005)],ht(C,P,6),{normal:Zi,lift:.0012,fine:5});for(let z of[C,P])n.patch("seam",Wn,ht(L,F,5),[z,z+.005],{normal:Zi,lift:.0012,fine:5});for(let z of[L+.06,F-.06])for(let D of[C+.04,P-.035])n.bolt("bare",Wn(z,D),.012,.004,Zi(z,D))}p(e,"glass",R,f,7,m,{lamp:.56});let A=(C,P)=>{let L=Wn(C,P),F=Zi(C,P);return L.map((z,D)=>z-.028*F[D])};n.patch("cabin",(C,P)=>A(C*R(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,P)=>A(Ye(f(P),1.5,C),P),3,m,{flip:!0,shade:(C,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),SM(n);for(let[E,R]of[hu,h1].entries()){let T=E?s1(R):r,w=c1(T,-1),M=E?o1(T,-.3,.2,.16,.085):s,S=ht(0,1,16).map(L=>1-(1-L)**1.25),A=L=>Ye(2.62,E?2.1:1.86,ln(L,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,A,6],["gold",A,L=>A(L)+.035,1],["navy",L=>A(L)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*Qe-.15,6]],P=C.map(([,L,F,z])=>ht(L(0),F(0),z));n.both(()=>{for(let[U,O,X,Y]of C){let ae=(oe,$)=>Ye(O($),X($),oe);n.patch(U,(oe,$)=>T(ae(oe,$),$),Y,S,{flip:!0,normal:(oe,$)=>w(ae(oe,$),$),uv:(oe,$,[K,,me])=>[K,me]})}for(let[U,O]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let X=O.length-1,Y=[O[0],O[X]].map(ae=>[ae,Ye(ae<1?0:ae>4?2*Qe:Qe,ae,.06)]);n.patch(U,(ae,oe)=>{let $=1-ln(oe,0,.8),K=Ye(Y[0][0],Y[0][1],$),me=Ye(Y[1][0],Y[1][1],$);return M(Ye(K,me,(ae-O[0])/(O[X]-O[0])),oe)},O,4,{flip:!0,uv:(ae,oe,[$,K,me])=>[$+K,me]})}let L=(U,O)=>n.patch("seam",T,U,O,{flip:!0,normal:w,lift:.0013,fine:5});for(let U of[.2,.44,.66])L(ht(.2,2.55-.5*U,6),[U,U+9e-4]),L(ht(3.3,2*Qe-.2,7),[U,U+9e-4]);L([2*Qe-2.12,2*Qe-2.112],ht(.03,.8,9));let[F,z,D,V]=R[R.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[F,z,(D+V)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(E=>Qo(ht(0,1,_.length-1),_.map(R=>R[E]))),v=(E,R)=>{let[T,w,M]=y.map(C=>C(R)),[S,A]=uu(E,w-M,M);return[2.08+S,1.27+A,T]},b=E=>E/(_.length-1);n.both(()=>{n.patch("throat",v,os,ht(0,b(2),5),{shade:(E,R)=>Ye(1,.05,ni(R/b(2),0,1)**.6)}),n.patch("gold",v,os,ht(b(2),b(4.3),5)),n.patch("ivory",v,os,ht(b(4.3),b(8),8),{uv:(E,R,[T,w,M])=>[T+w,M]}),n.patch("gold",v,os,ht(b(8),b(10),4)),n.patch("throat",v,os,ht(b(10),1,2),{shade:(E,R)=>ni((R-b(10))/b(1),.05,1)});for(let[E,R,T,w]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,E-w*.02,1.2,T*2.5,.02);for(let M=-6;M<=6;M++)n.patch("ion",(S,A)=>[2.08+(M+w*(.4-.8*S))*R/6.4,1.27+T*1.35*(A-.5),E+w*.003],1,1,{lamp:0})}for(let E=-3;E<=3;E++)n.block("steel",2.08+E*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let E=0;E<6;E++)n.block("void",2.819,1.27,10.3+E*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(E,R)=>{let[T,w]=uu(E,.56,.1735);return[2.08+T,1.27+w,R]},os,[10.86,10.865],{fine:5})}),Fd(n,0,8.12,1.2,.2),Fd(n,-1.95,10.55,1.12,.255),Fd(n,1.95,10.55,1.12,.255),RM(n),CM(e,t),n.bake=null}function SM(n){let e=(i,r)=>ni(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(l1(1.55,r)-.03),1.55,r],ht(-1,1,2),ht(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Wn(i,9.76);return[s[0]*.96,Ye(1.55,s[1]-.03,r),9.74]},ht(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ye(s[a][1],s[a+1][1],c),Ye(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},ht(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ye(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function TM(n,e,t,i,r){let a=S=>Qe/2+.011/$s(S),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(S=>l.every(A=>Math.abs(S-A)>.02)),...l].sort((S,A)=>S-A),f=(S,A)=>Zi(t(S,A),A),d=(S,A)=>Wn(t(S,A),A),u=(S,A,[C,P])=>[C+P,A];n.patch("ivory",d,r.slice(0,c[0]+1),h,{normal:f,uv:u}),n.patch("ivory",d,r.slice(c[1]),h,{normal:f,uv:u}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(S=>S<=l[0]),{normal:f,uv:u}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(S=>S>=l[1]),{normal:f,uv:u});let g=(r[c[0]]+r[c[1]])/2,x=(r[c[1]]-r[c[0]])/2,m=(S,A)=>{let C=Math.cos(S),P=Math.sin(S),L=(Math.abs(C)**9+Math.abs(P)**9)**(-1/9);return[g+x*A*L*P,8.44+.145*A*L*C]},p=ht(0,2*Qe,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(S,A)=>{let C=Math.min(3,Math.floor(A*4)),P=A*4-C,[L,F]=m(S,Ye(_[C][0],_[C+1][0],P)),z=f(L,F);return d(L,F).map((D,V)=>D+z[V]*Ye(_[C][1],_[C+1][1],P))},p,4,{flip:!1}),e.patch("glass",(S,A)=>d(...m(S,Math.max(.001,A*.86))),p,2,{lamp:.12,normal:(S,A)=>f(...m(S,Math.max(.001,A*.86)))});let[y,v,b,E,R]=[.1,1.235,1.5,8.44-.22,8.44+.24],T=(S,A,C)=>Ye(y,l1(A,C)-.012,S),w=(S,A,C)=>ni(1.2-1.7*Math.hypot(S-.42,A-1.46,C-8.44),.08,1),M=(S,A)=>n.patch("cabin",S,4,4,{shade:(C,P,L)=>w(...L),lamp:0,...A});M((S,A)=>[y,Ye(v,b,S),Ye(E,R,A)],{flip:!0}),M((S,A)=>{let C=Ye(E,R,A);return[T(S,v,C),v,C]}),M((S,A)=>{let C=Ye(v,b,A);return[T(S,C,E),C,E]},{flip:!0}),M((S,A)=>{let C=Ye(v,b,A);return[T(S,C,R),C,R]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),AM(n,.4,v+.004,8.44+.02)}function AM(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(h=>Qo(ht(0,1,7),r.map(f=>f[h])));n.patch("boot",(h,f)=>{let d=Math.max(0,-Math.cos(h))*(1-f);return[e+a(f)*Math.sin(h)*(1-.12*d),t+o(f)-.008*d,i+s(f)+c(f)*Math.cos(h)]},ht(0,2*Qe,16),ht(0,1,9),{flip:!0,lamp:0,shade:(h,f)=>.55+.45*f}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,f)=>[e+.039*Math.sin(h),t+.106+.016*(f-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,ht(0,2*Qe,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Fd(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new ke().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,v])=>[y,v*o]);for(let y of[-1,1]){let v=[y*a,r,0];n.lathe("rubber",l,18,{at:v,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:v,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:v,axis:[y,0,0]});for(let b=0;b<6;b++){let E=b*Qe/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[v[0]+y*o*.22,r+r*.33*Math.cos(E),r*.33*Math.sin(E)],axis:[y,0,0]})}if(!s)for(let b of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([E,R])=>[b*E,R]),.13,.008,{plane:"zy",at:v})}let h=s?.75:1;n.drum("steel",[0,r,0],.042*h,a*2-o,{axis:[1,0,0]});let f=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,v])=>[y*h,v]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,f+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,v])=>[y*h,v]),16,{at:[0,f,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-f]].map(([y,v])=>[y*h,v]),16,{at:[0,f+.05,0]});let d=(r+f)/2+.02,u=s?-.17:.19,g=Math.sign(u);for(let[y,v]of[[r+.03,d-.012],[f+.03,d+.012]]){let b=Math.hypot(u,v-y),E=[(y-v)/b*.022,u/b*.022];n.plate("steel",[[g*.05+E[0]*g,y+E[1]*g],[u,v+E[1]*.7*g],[u,v-E[1]*.7*g],[g*.05-E[0]*g,y-E[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,u],.017,.075,{axis:[1,0,0],sides:10});let x=s?.5:.62;n.rod("silver",[0,f+.13,.06],[0,f+.13+(i-f)*.4,x*.62],.02*h),n.rod("steel",[0,f+.13+(i-f)*.36,x*.56],[0,i+.08,x],.03*h),n.drum("gold",[0,f+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,r+.03,.03],[.1*h,r+.14,.07],[.105*h,f,.055],[.09*h,f+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,p=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let v=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",v,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",v.map(([b,E])=>[Ye(.1,b,.86),Ye(i-.075,E,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,f+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,f+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,f+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function RM(n){let t=(s,o,a=0)=>{let c=Wn(s,o),l=Zi(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,h,f)=>n.patch(s,(d,u)=>{let g=1+.16*Math.sin(3*d+f)+.1*Math.sin(7*d+2*f)+.05*Math.sin(13*d);return t(o+c*u*g*Math.sin(d),a+l*u*g*Math.cos(d),h)},ht(0,2*Qe,22),1,{flip:!0,normal:(d,u)=>{let[g,x,m]=Zi(o+c*u*Math.sin(d),a+l*u*Math.cos(d));return[-1*g,x,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",Mc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ye(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function CM(n,e){let t=(i,r,s,o,a,c)=>{let[l,h,f,d]=e[i],u=(g,x)=>{let m=r+(g-.5)*o,p=s+(.5-x)*a/Math.max(.4,$s(m));return[Wn(p,m),Zi(p,m)]};n.patch("ink",(g,x)=>{let[m,p]=u(g,x);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,x)=>[c>0?Ye(f,l,g):Ye(l,f,g),Ye(h,d,x)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Mc(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ni((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(h,f,d,u,g)=>ht(u,g,o).map(x=>[h+d*Math.cos(x),f+d*Math.sin(x)]);return[...l(n,e,t,a+c,a+2*Qe-c),...l(i,r,s,a-c,a+c)]}var Zs=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>ht(o*Qe/2,(o+1)*Qe/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function IM(n,e,t){let i=new ke().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(u,g)=>[(.42+.58*ln(u.y,.05,.62))*(.7+.3*ln(g.y,-1,.2)),ln(u.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let u of[-.41,.61]){n.block("rubber",0,.43,u,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,u+Math.sign(u)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let u of[-.352,.352])n.hose("gold",[[u,1.21,-.13],[u,1.252,-.09],[u,1.252,.38],[u,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let u=0;u<12;u++){let g=(u+.5)*Qe/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(u,g,x)=>[u,g+x*.28,-.362+(g-.8)*.3-x*.96],a=[s,0,0];for(let[u,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,u,g],[.42,u,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ht(-1.05,4.2,22).map(u=>[-.09+.05*Math.cos(u),.665+.05*Math.sin(u),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let u=0;u<5;u++){let g=.032+.021*u;n.block("power",-.004+u*.034,.607+g/2,-.402,.022,g,.012,0)}for(let u of[.585,.745])n.hose("polished",[[-.25,u,-.37],[-.245,u,-.44],[-.2,u,-.455],[.2,u,-.455],[.245,u,-.44],[.25,u,-.37]],.0095,{steps:14,sides:5});for(let u of[-.055,.235])n.rod("polished",[u,.585,-.455],[u,.745,-.455],.007);for(let u=0;u<5;u++)n.block("steel",0,.868+u*.031,-.346+u*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",Zs(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",Zs(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let u=o(.25,.965,.02);n.plate("gold",Zs(.21,.175,.04),.05,.008,{at:u,spin:a}),n.plate("dark",Zs(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",Zs(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",Zs(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",Zs(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let E of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-E*.02],[.569,.77+.128,.33+b*.024+E*.02],.0032,4);for(let[b,E]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,E],.012,.008,{axis:[1,0,0],sides:6});let u=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,u[1],u[2]],axis:[1,0,0]}),n.plate("ivory",Mc(u[2],u[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,E,R,T]of[[.64,...u.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[T,-.01],[T,.012],[T*.88,.02],[T*.78,.02]],24,{at:[b,E,R],axis:[1,0,0]}),n.lathe("dark",[[T*.8,.006],[T*.66,.018],[T*.5,.018]],20,{at:[b,E,R],axis:[1,0,0]}),n.lathe("silver",[[T*.5,.01],[T*.46,.034],[T*.34,.042],[0,.042]],14,{at:[b,E,R],axis:[1,0,0]});let x=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>x.map((E,R)=>Ye(E,m[R],b)),_=m.map((b,E)=>b-x[E]);n.plate("steel",Mc(x[2],x[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[x,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",Mc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,E]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),E,.024,{axis:_,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,E)=>(E%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,E)=>E%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let E=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([R,T])=>[R,.7+b*T]);n.plate("silver",E,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([R,T])=>[R,.7+b*T]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let R=0;R<5;R++)n.block("rubber",.205+R*.028,.7+b*(.104+.006*Math.sin(R*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[R,T,w]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[R,.7+b*T,-.55],w,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[E,R]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let T=R.map((S,A)=>S-E[A]),w=Math.hypot(...T),M=S=>E.map((A,C)=>A+T[C]/w*S);n.drum("gold",M(.012),.027,.024,{axis:T,sides:6}),n.drum("silver",M(.036),.021,.03,{axis:T,sides:8})}}let v=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",v,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let E of[-1,1])n.plate("steel",Mc(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+E*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let E of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[E,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,h,f,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new rt(.29,.046),{matrix:new ke().makeRotationY(Qe),spin:a,at:o(0,1.066,.0125)}),fu(e,l,h,f,d),n.bake=null,n.frame.identity(),e.frame.identity()}function fu(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ye(e,i,s.getX(o)),Ye(t,r,s.getY(o)))}function PM(n,e,t){let i=new ke().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*ln(o.y,.1,1))*(.72+.28*ln(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(v=>Qo(ht(0,1,c.length-1),c.map(b=>b[v]))),h=(v,b)=>{let E=Math.max(l[1](b),.001),R=Math.max(l[2](b),.001),[T,w]=uu(v,E-.11,.11);return[a+T,l[0](b),.02+w*R/.11]};n.patch("navy",h,os,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(v=>v/7),{flip:!0,uv:(v,b,[E,R,T])=>[E+T,R]});for(let v of[.33,1.3])n.patch("gold",(b,E)=>{let[R,T]=uu(b,.098,.114+.008*Math.sin(Qe*E));return[a+R,v+(E-.5)*.024,.02+T*1.57]},os,3,{flip:!0});let f=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:f,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:f,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:f,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:f,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:f,axis:d,shade:.8}),e.add("ink",new Si(.117,32).rotateY(Qe),{at:[a,1.74,-.2895]}),fu(e,...t.dial);let u=[.72,-2.2,.35][o],g=v=>[a+v*Math.sin(u),1.74+v*Math.cos(u),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let x=a-.11,m=[.24,.03,.17][o];for(let v of[.93,1.235])n.drum("gold",[x,v,-.185],.027,.04,{sides:12}),n.rod("gold",[x,v,-.185],[x,v,-.13],.014,8);n.rod("void",[x,.945,-.176],[x,1.22,-.176],.009,6),n.rod("fuel",[x,.945,-.187],[x,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[x,.945,-.187],[x,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(v,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*v+o))*Math.sin(v),1.06+.15*b*(1+.1*Math.sin(5*v+2*o))*Math.cos(v),-.1575],ht(0,2*Qe,22),1),n.patch("bare",(v,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*v+o))*Math.sin(v),1.08+.1*b*(1+.12*Math.sin(5*v+o))*Math.cos(v),-.1585],ht(0,2*Qe,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:v=>1.05-.25*Math.abs(v-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,_+.03,-.44],[p-.05,_-.035,-.4],[p-.14,_+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[v,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",v,.031,.032,{axis:b,sides:6}),n.drum("silver",v.map((E,R)=>E+b[R]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new rt(.54,.084),{matrix:new ke().makeRotationY(Qe),at:[0,1.42,-.6335]}),fu(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ht(0,1,84).map(o=>{let a=[Ye(s[0],.725,o),Ye(s[1]-.212,.72,o)-.13*Math.sin(Qe*o),Ye(s[2]+.01,-.63,o)],c=o*2*Qe*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var ss=[5.25,7,8.75,10.5,12.25],Ud=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function LM(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[x,m]of ss.entries()){let p=Ud(x/(ss.length-1)),_=(T,w,M)=>(.34+.66*ln(w,7.5,1.2))*(1-.35*ln(M,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:_,at:[0,0,m],lamp:.02});for(let T of[2,3,4]){let[w,M]=p[T];n.bolt("bronze",[w+.11,M+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),x===ss.length-1)continue;let v=m+.875,b=T=>1.1*Math.exp(-Math.abs(T-2.55)*1.25);n.patch("panel",(T,w)=>[7.93,Ye(.46,2.72,T),v+(w-.5)*1.3],6,4,{shade:(T,w)=>.35+.4*T,lamp:.5,uv:(T,w,[,M,S])=>[S,M]});let{tone:E}=n.last().attributes,{position:R}=n.last().attributes;for(let T=0;T<E.count;T++){let w=1-Math.min(1,Math.abs(R.getZ(T)-v)/.72)**2*.65;E.array[4*T+2]=255*ni(b(R.getY(T))*w,0,1)}for(let T of[-.68,.68])n.block("steel",7.92,1.6,v+T,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let T of[-.44,.44])n.block("bronze",7.922,1.45,v+T,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,v,.012,.26,.52,0);for(let T=0;T<5;T++)n.block("steel",7.918,.93+T*.046,v,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,v,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,v,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,v,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,v,.07,.012,.62,.003);for(let T of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,v+T],[7.12,3.36,v+T],.011,4,{shade:.8});for(let T of[3.12,3.36])n.rod("gold",[7.12,T,v-.69],[7.12,T,v+.69],T>3.2?.017:.009,6,{shade:.9});for(let T of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,v+T],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let x of[.7,.96])n.rod("gold",[7.8,x,4.3],[7.8,x,13.7],.014,8,{shade:.7,lamp:.1});let u=44;((x,m)=>n.patch("wall",(p,_)=>[Math.round(p*u*2)%2?7.99:7.9,Ye(x,m,_),Ye(4.2,13.95,p)],u*2,2,{shade:(p,_)=>(Math.round(p*u*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let x=0;x<ss.length-1;x++){let m=Ud(x/4),p=Ud((x+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,ss[x]],[p[_][0]+.1,p[_][1]+y,ss[x+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,ss[x]],[p[5][0]-.7,p[5][1]+.22,ss[x+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=u=>1.25*Math.exp(-u*.95);n.patch("wall",(u,g)=>{let x=Math.round(u*i*2);return[Ye(-r,r,u),Ye(.02,5.9,g),x%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:u=>{let g=Math.round(u*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(u,g)=>(Math.round(u*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:u,position:g}=n.last().attributes;for(let x=0;x<u.count;x++)u.array[4*x+2]=255*ni(s(g.getY(x)),0,1)*(u.array[4*x+1]>60?1:.3)}let o=(u,g)=>[[u,-.02,g],[u*.6,-.034,g],[-u*.6,-.034,g],[-u,-.02]],a=(u,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,x]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(x,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let u=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(u,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,x)=>.3+.5*ln(x,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,h=(u,g)=>ht(0,16,16).slice(0,-1).map(x=>{let m=x*Qe/8,p=g*(x%2?.765:1);return[u+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let f=(u,g)=>{let x=[...u,u[0],u[1]];n.beam(x,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};f([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let u of[-1.24,0,1.24])f(h(u,.345),.02),f(h(u,.2),.011);for(let u of[-.62,.62])for(let g of[-1,1])n.beam([[u-.275,c+g*.12],[u-.13,c],[u,c+g*.13],[u+.13,c],[u+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new rt(2.2,.2),{matrix:new ke().makeRotationY(Qe),at:[0,4.68,13.697]}),fu(e,...t.sign);let d=(u,g)=>ht(0,4,4).map(x=>[u*Math.cos(x*Qe/2+g),u*Math.sin(x*Qe/2+g)]);for(let u of[0,Qe/4])for(let[g,x,m,p,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,u),v=d(x*1.05,u);for(let b=0;b<4;b++){let E=[y[b],y[b+1],v[b+1],v[b]];n.plate(g,E,p,.002,{plane:"xz",at:[0,_+(u?.003:0),8.9],lamp:0})}}for(let[u,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[u,5.13,8.9+g],[u*.8,6.3,8.9+g*.8],.012,6)}function DM(n){let a=new Uint8Array(196608),c=(f,d)=>1-ln(f,0,d);for(let f=0;f<256;f++)for(let d=0;d<384;d++){let u=Ye(-7.6,7.6,(d+.5)/384),g=Ye(4.3,13.75,(f+.5)/256),x=1-ln(Math.hypot(u/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*u1(u*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,v,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(u-y,g-v),b);for(let[y,v,b,E]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(u-y)-b),Math.max(0,Math.abs(g-v)-E)),.42);let p=Math.max(c(Math.hypot(u-4.6,g-5.3),1.7)*.4,c(Math.hypot(u+6,g-5.5),1.5)*.34),_=2*(f*384+d);a[_]=255*ni(Math.max(x,p),0,1),a[_+1]=255*ni(m,0,1)}let l=new Jt(a,384,256,$r);l.magFilter=l.minFilter=Tt,l.needsUpdate=!0;let h=new ze(new rt(7.6- -7.6,13.75-4.3).rotateX(-Qe/2),new Mt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Dl,blendSrc:Ul,blendDst:Fl,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h}function FM(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,h,f,d){t[a]=[c/1024,1-(l+f)/1024,(c+h)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,h,f),e.clip(),e.translate(c,l),d(h,f),e.restore())}function r(a,c,l,h,f,d=600,u=0){e.font=d+" "+h+"px sans-serif",e.fillStyle=f,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,p)=>m+e.measureText(p).width+u,-u),x=c-g/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,x+p/2,l),x+=p+u}}let s=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),r(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>r("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,s("TUG   /   02")),i("fuel",0,204,620,96,s("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{r("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),r("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),r("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),r("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*Qe,2.25*Qe),e.stroke();for(let l=0;l<=40;l++){let h=(-.75+1.5*l/40)*Qe,f=l%5===0;e.lineWidth=f?8:3,e.beginPath(),e.moveTo(214*Math.sin(h),-214*Math.cos(h)),e.lineTo((f?172:193)*Math.sin(h),-(f?172:193)*Math.cos(h)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*Qe,.92*Qe),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new di(n);return o.colorSpace=Ft,o.anisotropy=4,{sheet:o,art:t}}function f1(n){let e=t1({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=FM(),r=t1({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ue(15128766)};function a(_,y,v,b){return{lampAt:{value:new Yt(..._)},lampTint:{value:new Ue(...y)},lampCone:{value:new _e(...v)},baked:{value:new _e(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),h=i1(e),f=i1(r),d=(_,y,v)=>{_(h,f,i),n.add(h.take(n1(e,c[y],{bay:!0}),"Hangar "+v))};d(wM,0,"aircraft"),d(IM,1,"rover"),d(PM,2,"pumps"),d(LM,3,"frames"),n.add(f.take(n1(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(DM(s));let{slot:u,paint:g}=e,x=new Ue(16751166),m=new Ue(16730658),p=new Ue;return{update(_,y){let{dawn:v=.5,alert:b=0}=y??{};s.sunrise.value=v<.5?Ye(.06,1,v*2):Ye(1,2.1,v*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((E,R)=>E.lampTint.value.copy(l[R]).multiplyScalar(1-(R===1?.35:.74)*b)),p.copy(x).lerp(m,b),g[u.service].set(p.r,p.g,p.b,Ye(3,1.1,b)),g[u.work].w=Ye(3.2,.35,b),g[u.warm].w=Ye(2.4,.9,b),g[u.power].w=Ye(1.1,4.2,b),g[u.beacon].w=1.3+.5*Math.sin(_*.9)}}}var ea=6.3,Od=Math.PI*2;function UM(){return new Mt({transparent:!0,depthWrite:!1,side:nn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function NM(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new di(n);return t.colorSpace=Ft,t.anisotropy=4,new tn({map:t,toneMapped:!1})}function BM(){return new Mt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function OM(){let n=[],t=Od/10;for(let i=0;i<10;i++){let r=new rt(1,1,8,12),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)+.5,c=s.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,h=.253+.146*c,f=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);s.setXYZ(o,h*Math.cos(l),h*Math.sin(l),f)}r.computeVertexNormals(),n.push(r)}return Nt(n)}function d1(n){let e=new pt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(M,S,A,C=0,P=0,L=0){let F=new ze(S,A);return F.position.set(C,P,L),M.add(F),F}let i=new st({color:2178138,metalness:.63,roughness:.26}),r=new st({color:264984,metalness:.49,roughness:.28}),s=new st({color:14524764,metalness:.69,roughness:.24}),o=new st({color:4982534,emissive:16721674}),a=new tn({color:16758340,toneMapped:!1}),c=t(e,new rt(16,ea),UM(),0,0,-.05),l=new pt;e.add(l),t(l,new dt(16,.18,.092),r),t(l,new dt(16,.018,.008),o,0,-.06,.05),t(l,new dt(16,.014,.01),s,0,.079,.05);let h=[],f=[];for(let M=-8;M<8;M++){h.push(new dt(.976,.094,.01).translate(M+.5,.022,.051));for(let S=0;S<3;S++)f.push(new dt(.044,.06,.004).rotateZ(Math.sign(M+.5)*.44).translate(M+.41+S*.09,.022,.058))}t(l,Nt(h),i),t(l,Nt(f),a);let d=l.clone();e.add(d);let u=new pt;t(u,new sr(1.4,.63,.072,2,.036),s),t(u,new rt(1.348,.571),NM(),0,0,.037),u.position.set(-4.17,.86,0);let g=u.clone();g.position.x=-u.position.x,e.add(u,g);let x=new pt;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([M,S])=>new _e(M,S));t(x,new zi(m,80),r).rotation.x=Math.PI/2,t(x,new Qi(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([M,S,A])=>new pn(M,S,8,80).translate(0,0,A));t(x,Nt(p),s),t(x,new pn(.423,.007,6,80),o,0,0,.094),t(x,new Rt(.238,.248,.05,64,1,!0),r,0,0,.077).rotation.x=Math.PI/2;let _=new pt;x.add(_);let y=[],v=[];for(let M=0;M<12;M++){let S=M*Od/12;y.push(new pn(.471,.008,6,9,.29).rotateZ(S+.117)),v.push(new As(.021).translate(.47,0,0).rotateZ(S))}t(x,Nt(y),a,0,0,.087),t(x,Nt(v),s,0,0,.088),t(_,OM(),i);let b=new Qt(.24,64,20,0,Od,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let E=t(x,b,BM(),0,0,.077),R=0;function T(M,S,A){if(R=nt.clamp(R+(A?1.18:-1.48)*S,0,1),e.visible=R>0,!e.visible)return;let C=nt.smootherstep(R,0,1),P=ea*(1-C),L=Math.min(1,ea*C/.36);l.scale.y=d.scale.y=L,l.position.y=P+.09*L,d.position.y=ea-.09*L,c.position.y=ea-ea*C/2,c.scale.y=C;let F=nt.smoothstep(C,.82,1);u.visible=g.visible=F>0,u.scale.y=g.scale.y=F,x.position.y=3.38+.047*Math.sin(M*1.8),x.scale.setScalar(nt.smoothstep(C,.52,.77)),x.visible=C>.52,_.rotation.z=M*.17+(1-C)*3;let z=.15*(1+Math.cos(4*M))+(1-F)*Math.pow(Math.cos(10*R),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(M*1.36)),E.material.uniforms.flash.value=z,o.emissiveIntensity=1.05+z*1.65,c.material.uniforms.clock.value=M,c.material.uniforms.flash.value=z}function w(M){e.rotation.y=M?Math.PI:0}return{update:T,faceLab:w}}var $i=Math.PI,as=14732979,Xn=927565,Li=2571347,Ks=463647,Mn=13797951;function HM(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=(r+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*$i*o),c=Math.abs(Math.abs(2*s-1)-a),l=Math.hypot(Math.abs(2*s-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(r*419+i*31)*Math.cos(i*19-r*37),f=4*(r+i*128),d=l<.042?1:.65*(1-nt.smoothstep(c,.006,.025));e[f]=12+147*d+h,e[f+1]=37+68*d+h,e[f+2]=78-24*d+h,e[f+3]=255}let t=new Jt(e,128,128);return t.colorSpace=Ft,t.magFilter=Tt,t.minFilter=Ut,t.generateMipmaps=!0,t.wrapT=t.wrapS=zt,t.needsUpdate=!0,t}function qn(n,e,t,i,r){let s=new pt;return s.name=e,s.position.set(t,i,r),n.add(s),s}function p1(n){let e=qn(n,"Vega",0,0,0),t=new st({vertexColors:!0,metalness:.41,roughness:.29}),i=new st({map:HM(),metalness:.29,roughness:.26}),r=new st({color:15901518,metalness:.73,roughness:.23}),s=new st({color:200736,metalness:.48,roughness:.16}),o=new st({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new tn({vertexColors:!0}),c=new st({color:10176790,emissive:16749086}),l=new st({color:15246165,emissive:16747284}),h=new Map;function f(D,V,U,O,X,Y,ae=0,oe=0,$=0){if(V.index){let be=V.toNonIndexed();V.dispose(),V=be}let K=U.isMaterial?U:t;if(K.map||V.deleteAttribute("uv"),V.rotateX(ae).rotateY(oe).rotateZ($).translate(O,X,Y),K===t){let be=new Ue(U),Me=new Float32Array(V.attributes.position.count*3);for(let Pe=0;Pe<Me.length;Pe+=3)be.toArray(Me,Pe);V.setAttribute("color",new Je(Me,3))}h.has(D)||h.set(D,new Map);let me=h.get(D);me.has(K)||me.set(K,[]),me.get(K).push(V)}function d(D,V,U,O,X,Y,ae,oe,$,...K){let me=new sr(Y,ae,oe,$>.075?5:$>.04?3:$>.01?2:1,$);if(V===i){let be=me.attributes.uv;for(let Me=0;Me<be.count;Me++)be.setXY(Me,be.getX(Me)*3,be.getY(Me)*2)}f(D,me,V,U,O,X,...K)}function u(D,V,U,O,X,Y,ae,oe,$="y"){let K=Y<.012?8:Y<.07?16:32;f(D,new Rt(Y,ae,oe,K),V,U,O,X,$==="z"?$i/2:0,0,$==="x"?-$i/2:0)}function g(D,V,U,O,X,Y,ae,oe="x"){f(D,new pn(Y,ae,6,Y>.06?36:24),V,U,O,X,0,oe==="x"?$i/2:0)}function x(D,V,U,O,X,Y,ae){let oe=[],$=[],K=[],Me=$i*Y/2,Pe=O-2*Y,Xe=X-2*Y,B=4*Me+2*(Pe+Xe),W=[0,Me+Pe,2*Me+Pe+Xe,3*Me+2*Pe+Xe,B];for(let[ee,[Z,re]]of ae.entries())for(let se=0;se<37;se++){let le=Math.floor(se/9),ye=se%9/8,Se=(le+ye)*$i/2,N=(le===1||le===2?-1:1)*(O/2-Y),I=(le%4<2?1:-1)*(X/2-Y);if(oe.push(N+(Y+re)*Math.cos(Se),I+(Y+re)*Math.sin(Se),Z),$.push(14*(W[le]+Me*ye)/B,ee/(ae.length-1)),se&&ee){let G=ee*37+se;K.push(G-37-1,G-37,G,G-37-1,G,G-1)}}let J=new Ze;J.setIndex(K),J.setAttribute("position",new Ie(oe,3)),J.setAttribute("uv",new Ie($,2)),J.computeVertexNormals(),f(D,J,V,0,U,0)}function m(D,V,U,O,X){let Y=new gt;for(let ae=0;ae<16;ae++){let oe=ae*$i/8,$=ae%2?O*.58:O;Y[ae?"lineTo":"moveTo"](Math.sin(oe)*$,Math.cos(oe)*$)}Y.closePath(),f(D,new ti(Y),X,0,V,U)}let p=qn(e,"Pelvis",0,.59,0),_=qn(p,"Breathing chassis",0,.085,0);d(p,Xn,0,.012,0,.325,.138,.214,.06),d(p,Li,0,.023,0,.332,.032,.22,.015),d(p,Mn,0,.024,.111,.072,.03,.009,.004),u(p,Ks,0,.095,0,.111,.121,.08),u(p,Mn,0,.097,0,.118,.118,.014),d(_,as,0,.167,0,.39,.274,.278,.094),d(_,i,0,.175,.094,.283,.235,.114,.055),x(_,r,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(_,Li,0,.167,-.112,.253,.213,.103,.046);for(let D=0;D<4;D++)d(_,Ks,0,.118+D*.031,-.164,.146,.013,.01,.004);u(_,Ks,0,.198,.15,.061,.061,.012,"z"),g(_,r,0,.198,.156,.056,.0045,"z"),m(_,.198,.157,.051,r),m(_,.198,.158,.031,Xn),m(_,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((D,V)=>{for(let[U,O,X,Y]of D){let ae=(X-U)*.022,oe=(Y-O)*.028;f(_,new dt(Math.hypot(ae,oe)+.003,.0045,.003),as,(V-1.5)*.035+(U+X-1)*.011,.098+(O+Y)*.014,.152,0,0,Math.atan2(oe,ae))}}),u(_,Li,0,.313,0,.093,.111,.071),u(_,Mn,0,.307,0,.105,.105,.015);let v=qn(_,"Gimbal",0,.342,0);d(v,as,0,.151,-.01,.521,.352,.398,.128),x(v,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let D of[-.077,.027])x(v,r,.151,.521,.352,.128,[[D-.005,-.001],[D-.003,.006],[D+.003,.006],[D+.005,-.001]]);x(v,Xn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(v,r,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(v,s,0,.151,.157,.473,.262,.116,.057),d(v,Xn,0,.15,-.195,.225,.095,.04,.019),d(v,o,0,.151,-.216,.114,.009,.006,.003);let b=qn(v,"Eyes",0,.166,.215),E=qn(v,"Transmitter",0,.075,.215),R=[];for(let D=0;D<=3;D++){let V=qn(E,"Voice lamps",0,.0012*D*D,0);for(let U of D?[-1,1]:[1])d(V,l,U*.012*D,0,0,.008,.007,.005,.0025);R.push(V)}let T=qn(v,"Aerial",.265,.171,-.068);u(T,Li,0,.073,0,.006,.012,.151),u(T,Mn,0,.09,0,.012,.013,.024),u(T,Mn,0,.144,0,.015,.008,.019),f(T,new Qt(.015,14,10),l,0,.159,0);let w=[],M=.277;for(let D of[-1,1]){let V=qn(b,"Optic",D*.091,0,0),U=new ws(.025,.041,6,20,6),O=U.attributes.position,X=new Je(new Float32Array(O.count*3),3);for(let be=0;be<O.count;be++){let Pe=Math.max(0,O.getZ(be)/.025)**2*(1+6*O.getY(be));X.setXYZ(be,.012+.66*Pe**3,.29+2.2*Pe,.56+2.9*Pe)}U.setAttribute("color",X),U.scale(1,1,.33),f(V,U,a,0,0,0),u(v,Li,D*.25,.146,-.025,.105,.105,.052,"x"),u(v,Xn,D*.28,.146,-.025,.096,.096,.014,"x"),g(v,r,D*.281,.146,-.025,.096,.0075),g(v,r,D*.288,.146,-.025,.071,.003),u(v,Ks,D*.29,.146,-.025,.065,.065,.012,"x"),g(v,r,D*.294,.146,-.025,.055,.005),u(v,r,D*.297,.146,-.025,.031,.031,.01,"x"),u(v,c,D*.302,.146,-.025,.021,.021,.004,"x");for(let be=0;be<8;be++){let Me=be*$i/4;u(v,r,D*.288,.146+.081*Math.sin(Me),-.025+.081*Math.cos(Me),.0045,.0045,.005,"x")}for(let be=-1;be<=1;be++)d(v,Li,D*.147+be*.018,.124,-.207,.009,.04,.009,.004,0,0,D*.26);let Y=qn(_,"Shoulder",D*.229,.222,0),ae=qn(Y,"Elbow",0,-.221,0);u(Y,Li,0,0,0,.068,.068,.133,"x"),d(Y,Xn,D*.02,.003,0,.124,.148,.167,.057),u(Y,Mn,D*.081,.006,0,.042,.042,.012,"x"),u(Y,Xn,D*.088,.006,0,.032,.032,.009,"x"),u(Y,Mn,D*.093,.006,0,.015,.015,.005,"x"),d(Y,Mn,D*.022,0,.083,.045,.009,.004,.002),u(Y,Xn,0,-.128,0,.054,.039,.148),u(Y,Mn,0,-.172,0,.05,.049,.014),u(ae,Li,0,0,0,.049,.049,.105,"x"),u(ae,Ks,D*.053,0,0,.032,.032,.009,"x"),d(ae,as,0,-.11,0,.114,.151,.126,.042),d(ae,Xn,D*.056,-.11,0,.008,.083,.038,.004),d(ae,Mn,D*.061,-.11,0,.004,.059,.008,.002),u(ae,Xn,0,-.18,0,.055,.05,.034),u(ae,Mn,0,-.196,0,.05,.05,.009);let oe=qn(ae,"Gripper",0,-.202,0);d(oe,Li,0,-.038,0,.071,.075,.097,.026),d(oe,Xn,D*.027,-.038,0,.036,.065,.093,.017);for(let be=-1;be<=1;be++)d(oe,as,-D*.008,-.084,be*.031,.046,.058,.026,.012,0,0,-D*.28);d(oe,as,-D*.035,-.047,.045,.031,.061,.032,.014,-.43);let $=qn(p,"Hip",D*.099,0,0),K=qn($,"Knee",0,-M,0),me=qn(K,"Ankle",0,-M,0);u($,Li,0,-.139,0,.059,.055,.272),d($,as,0,-.143,0,.141,.171,.154,.052),u($,Mn,0,-.215,0,.066,.066,.014),u(K,Ks,0,0,0,.066,.066,.135,"x"),u(K,Mn,D*.069,0,0,.045,.045,.008,"x"),u(K,Li,D*.074,0,0,.035,.035,.01,"x"),d(K,Xn,0,-.022,.047,.119,.107,.07,.034),u(K,Li,0,-.166,0,.059,.049,.219),d(K,as,0,-.144,0,.143,.176,.148,.042),d(K,Xn,0,-.147,.072,.048,.118,.013,.006),d(K,Mn,0,-.147,.08,.007,.098,.004,.002),u(K,Mn,0,-.226,0,.066,.065,.016),d(me,Ks,0,-.071,.036,.17,.038,.264,.018),d(me,Xn,0,-.039,.036,.17,.055,.26,.026),d(me,Xn,0,-.012,.029,.164,.093,.236,.045),d(me,Mn,0,-.044,.037,.172,.009,.209,.004),d(me,Mn,0,-.033,.163,.072,.011,.008,.004),w.push({s:D,eye:V,arm:Y,elbow:ae,hand:oe,thigh:$,knee:K,foot:me})}for(let[D,V]of h)for(let[U,O]of V){let X=Nt(O);D.add(new ze(X,U));for(let Y of O)Y.dispose()}h.clear();let S=new ze(new rt(1,1),new Mt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));S.rotation.x=-$i/2,S.position.y=.003,S.scale.set(1.07,.82,1),e.add(S);for(let D of w)D.contact=S.clone(),D.contact.position.x=D.s*.099,e.add(D.contact);let A=0,C=0,P=.5,L=0,F=0;function z(D,V,U,O){let X=nt.clamp(U,0,4.6),Y=nt.clamp(V,0,.1),ae=.87+.43*X,oe=Math.min(.5,.416*ae/Math.max(X,.001));P=nt.damp(P,oe,19,Y),A=(A+Y*ae*Math.min(1,X*6))%1,C=nt.damp(C,X*oe/ae,19,Y),L=nt.damp(L,O?1:0,10,Y);let $=L*(.53+.29*Math.sin(24*D)+.18*Math.sin(33*D));F=nt.damp(F,$,6,Y);let K=C/.416,me=2*$i*(A+(.5-P)/2),be=Math.cos(me),Me=Math.sin(me),Pe=Math.sin(2.38*D);p.position.y=.59+.004*Pe+K*(.005-.013*Math.cos(me*2)-.092*(.5-P)),_.position.x=.014*Me*K,_.rotation.y=.103*be*K,_.rotation.x=.09*K,v.rotation.y=-.75*_.rotation.y+(.058+.047*L)*Math.sin(1.85*D),v.rotation.x=-.225-_.rotation.x+.11*K+.024*Pe+L*(.049*Math.sin(D*8)+.031*Math.sin(D*4.3)),v.rotation.z=.025*Math.cos(D*1.7)+.078*L*Math.sin(D*3),T.rotation.x=-.54-.43*K+.53*F+.047*Pe+.09*Me*K,T.rotation.z=-.082+.048*L*Math.sin(D*8);let Xe=Math.min(Math.abs(D%4.91-3.71),Math.abs(D%10.1-2.33));b.scale.y=.086+.914*nt.smoothstep(Xe,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(D*1.61))*(1-.68*L),b.position.y=.166+.007*F+.003*Pe,c.emissiveIntensity=.94+1.4*F,l.emissiveIntensity=1.2+2.3*$;for(let B=0;B<R.length;B++)R[B].scale.y=1+(4-B)*$*(.73+.26*Math.sin(D*23-B*1.3));for(let{s:B,eye:W,arm:J,elbow:ee,hand:Z,thigh:re,knee:se,foot:le,contact:ye}of w){let Se=L*Math.sin(D*3.1+B*.75);W.position.y=.004*Se,W.rotation.z=-B*(.056+.13*F)+.072*Se,W.scale.y=1-.1*K+.12*F+.096*Se;let N=(A+(B<0?.5:0))%1,I=Math.max(0,(N-P)/(1-P)),G=C*(.5-N/P+I*I*(3-2*I)/P),Q=Math.sin($i*I)**2,ue=p.position.y-.09-.109*K*Q,q=Math.acos(Math.min(1,Math.hypot(ue,G)/(2*M)));re.rotation.x=-Math.atan2(G,ue)-q,se.rotation.x=2*q,le.rotation.x=-re.rotation.x-se.rotation.x+.21*Q*K*(1-2*I);let pe=1-.65*Q*K;ye.scale.set(.34*pe,.49*pe,1),ye.position.z=G+.036;let fe=L*(1-K)*(B>0?1:.38);J.rotation.z=B*(.099+.039*K+.062*fe),J.rotation.x=.112+.49*B*be*K-.23*fe+.017*Pe,ee.rotation.x=-.29-.32*K-fe*(.77+.175*Math.cos(D*5)),Z.rotation.z=-B*(.092+.131*fe),Z.rotation.y=B*fe*(.52+.17*Math.sin(D*4)),Z.rotation.x=fe*(.2*Math.sin(D*6)-.18*F)}}return z(0,0,0,!1),{root:e,animate:z}}var m1=2*Math.PI;function kM(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(f,d)=>{let u=f/c,g=d/c,x=Math.floor(u),m=Math.floor(g),p=(x+1)%l,_=m*l,y=(m+1)%l*l,v=u-x,b=g-m,E=h[_+x]*(1-v)+h[_+p]*v,R=h[y+x]*(1-v)+h[y+p]*v;return E*(1-b)+R*b}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),f=s(l,c),d=o(l,c);e[h]=128+f*34+d*16+i()*7,e[h+1]=128+f*52+d*30+i()*18,e[h+3]=255}let a=new Jt(e,512,512);return a.wrapS=a.wrapT=zt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=Tt,a.minFilter=Ut,a.anisotropy=8,a.needsUpdate=!0,a}function zM(n){let e=kM(),t=new st({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=au(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${ou}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function VM(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:f="",bevel:d=!1}={}){let u=[],g=[],x=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:u,indices:g,depth:o,color:new Ue(s),finish:[a,c,l/8,h],guide:t.indexOf(f)});function m(y,v){for(let b=0;b<y.length;b++){let E=y[Math.max(0,b-1)],R=y[Math.min(b+1,y.length-1)],T=R.x-E.x,w=R.y-E.y,M=.5*v/Math.hypot(T,w),S=y[b];for(let A of x){let C=o*.001-(d&&Math.abs(A)===1?7e-4:0),P=u.length/3,L=P-x.length;u.push(S.x+A*M*w,C,S.y-A*M*T),b>0&&A!==-1&&g.push(L-1,P-1,P,L-1,P,L)}}}let p=(y,v,b,E,R)=>m([new _e(y,v),new _e(b,E)],R);function _(y,v,b,E){let R=new Ro(0,-1.6,y,v,b);m(R.getPoints(Math.ceil((b-v)*32)),E)}return{line:p,arc:_,ribbon:m}}function r(){e.sort((u,g)=>u.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let u of e){let g=s.length/3;for(let x of u.vertices)s.push(x);for(let x of u.indices)l.push(g+x);for(let x=0;x<u.vertices.length/3;x++)o.push(u.color.r,u.color.g,u.color.b),a.push(...u.finish),c.push(u.guide)}let h=new Ze;h.setIndex(l),h.setAttribute("position",new Ie(s,3)),h.setAttribute("color",new Ie(o,3)),h.setAttribute("finish",new Ie(a,4)),h.setAttribute("guide",new Ie(c,1)),h.computeVertexNormals();let f=new st({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});f.onBeforeCompile=u=>{Object.assign(u.uniforms,n),u.vertexShader=u.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),u.fragmentShader=au(u.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${ou}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new ze(h,f);return d.receiveShadow=!0,d}return{layer:i,finish:r}}function g1(n){let e=new pt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ue,new Ue,new Ue]}},i=new ze(new rt(16,22).rotateX(-Math.PI/2),zM(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=VM(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),h=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),f=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=r.layer(0,6,{guide:"main"}),u=Math.PI/2+.34,g=Math.PI/2+m1-.34;s.arc(1.84,u,g,.102),o.arc(1.84,u,g,.074),a.arc(1.84,u,g,.046),a.arc(2.01,u,g,.017);for(let y=1;y<16;y++){let v=Math.PI/2+y*m1/16,b=y===1||y===15?.04:.065;h.arc(1.84,v-b,v+b,.022);for(let E of[-.042,0,.042]){let R=v+E,T=E?1.965:1.906;a.line(T*Math.cos(R),-1.6+T*Math.sin(R),1.998*Math.cos(R),-1.6+1.998*Math.sin(R),E?.01:.017)}}for(let y of[-1,1]){let v=y*.31;s.line(v,.12,v,4.95,.164),o.line(v,.12,v,4.95,.14),a.line(v,.12,v,4.95,.102),l.line(v,.12,v,4.95,.052);for(let T=0;T<8;T++){let w=.14+T*.6;h.line(v,w,v,w+.56,.027),a.line(v+y*.061,w+.565,v+y*.061,w+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=r.layer(0,6,{guide:y<0?"gate":"archive"}),E=new Dn;E.moveTo(y*.91,1.66),E.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),E.lineTo(y*2.64,-2.16),E.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let R=E.getPoints(24);s.ribbon(R,.112),o.ribbon(R,.084),b.ribbon(R,.043);for(let T of[.33,-1.9])for(let w of[-1,1])b.line(y*2.64+w*.12,T,y*2.64,T-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let T of[-6,-3,0,3,9,12]){let w=y*6.95;s.line(w,T-.96,w,T+.96,.45),o.line(w,T-.93,w,T+.93,.39);for(let M=-11;M<=11;M++){let S=T+M*.08;c.line(w-.193,S,w+.193,S,.04)}}for(let T of[5.2,7.8,10.4,13]){let w=y*3.07;s.line(w,T-.81,w,T+.81,.21),o.line(w,T-.78,w,T+.78,.17),a.line(w,T-.68,w,T+.68,.09),l.line(w,T-.66,w,T+.66,.06),h.line(w,T-.64,w,T+.64,.031),a.line(w,T+.69,w,T+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let T=0;T<18;T++){let w=4.5+T*.5;a.line(y*2.745,w,y*(T%4?2.65:2.4),w,.034)}for(let T of[4,8.35,12.6]){o.line(y*3.42,T,y*4.38,T,.24);for(let w=0;w<6;w++){let M=y*(3.49+w*.15);a.line(M,T-.095,M+y*.085,T+.095,.072)}h.line(y*3.45,T-.17,y*4.36,T-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let v=-19;v<19;v++){let b=v*.4+.2;f.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(r.finish());let x=new Ue(3359568).multiplyScalar(.55),m=new Ue(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((v,b)=>t.guides.value[b].copy(v===y?m:x))}p(null);function _(y,{dawn:v,alert:b}){let E=Math.max(0,2*v-1);t.service.value=1-.86*b-.15*E,t.siren.value=b,t.sheen.value=.05+.75*E*E}return{setTarget:p,update:_}}var Nn=Math.PI,du=3424336,Ki=1058889,En=396825,v1=15784635,Ct=15904087,Yn=9982242,Ec=12173001;function pu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return null;t(r);let s=new di(i);return s.colorSpace=Ft,s.anisotropy=4,s}function GM(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*Nn),n.stroke(),n.rotate(Nn/2)}function WM(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*Nn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(Nn/12);for(let t=0;t<315;t++){let i=t*2.399963,r=440*Math.sqrt((t+1)/315),s=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(r*Math.cos(i),r*Math.sin(i),s,0,2*Nn),n.fill()}}function x1(n){let e=new st({vertexColors:!0,metalness:.38,roughness:.32}),t=new st({vertexColors:!0,metalness:.65,roughness:.23}),i=pu(256,256,GM);i&&(i.wrapS=i.wrapT=zt,i.repeat.set(7,5));let r=new st({map:i,color:i?16777215:Ki,metalness:.32,roughness:.25}),s=new st({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new st({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new st({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new st({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],h=new Map,f;function d(A,C,P,L,F,z=0,D=0){let V=A.index?A.toNonIndexed():A;V!==A&&A.dispose(),V.rotateX(z).rotateZ(D).translate(P,L,F);let U=C===Ct||C===Yn||C===Ec,O=C.isMaterial?C:U?t:e;if(O.vertexColors){let X=new Ue(C),Y=new Float32Array(V.attributes.position.count*3);for(let ae=0;ae<Y.length;ae+=3)X.toArray(Y,ae);V.setAttribute("color",new Je(Y,3))}h.has(O)||h.set(O,[]),h.get(O).push(V)}function u(A,C,P,L,F,z,D,V=0,U=0){d(V?new sr(F,z,D,1,V):new dt(F,z,D),A,C,P,L,0,U)}function g(A,C,P,L,F,z){d(new Rt(F,F,z,F>.2?64:F<.04?12:32),A,C,P,L,Nn/2)}function x(A,C,P,L,F,z){d(new pn(F,z,6,F>.25?80:32),A,C,P,L)}function m(A,C,P,L){let F=[];for(let V=0;V<=16;V++){let U=V*Nn/8,O=L*(V%2?.25:V%4?.73:1);F.push([O*Math.cos(U),O*Math.sin(U),0])}let z=[];for(let V=0;V<16;V++)z.push(0,0,L*.25,...F[V],...F[V+1]);let D=new Ze;D.setAttribute("position",new Ie(z,3)),D.setAttribute("uv",new Je(new Float32Array(z.length/3*2),2)),D.computeVertexNormals(),d(D,Ct,A,C,P)}function p(A,C,P,L,F,z,D,V=!1){let U=Math.round(1024*F/L),O=pu(1024,U,X=>{X.fillStyle=V?"#ffe8b9":"#061221",X.fillRect(0,0,1024,U),X.strokeStyle=V?"#7f4217":"#bf873e",X.lineWidth=3,X.strokeRect(8,8,1008,U-16),X.fillStyle=V?"#152432":"#f5ead4",X.font="bold "+Math.round(U*.42)+"px sans-serif",X.fillText(z,38,U*.49,948),X.fillStyle=V?"#8b3011":"#92f3ed",X.font="bold "+Math.round(U*.23)+"px monospace",X.fillText(D,40,U*.83,944)});O&&d(new rt(L,F),new tn({map:O,toneMapped:!1}),A,C,P)}function _(A,C,P){f=new pt,f.name=C,f.rotation.y=-A*Nn/2,f.position.set(A*7.96,0,-1),n.add(f),u(En,0,1.48,.17,2.82,2.96,.34,.13),u(Ki,0,1.76,.32,2.68,2.26,.21,.1),u(En,0,1.69,.411,2.48,1.98,.08,.04),d(new rt(2.42,1.92),r,0,1.73,.453),u(En,0,.12,.53,2.68,.24,1.04,.065),u(Yn,0,.191,.545,2.71,.074,1.048,.025),u(Ki,0,.43,.56,2.73,.466,1.04,.07),u(du,0,.71,.58,2.85,.13,1.116,.04),u(Ct,0,.719,1.141,2.77,.038,.018),u(c,0,.657,1.119,2.58,.011,.012),u(Ct,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,C,P),u(Ki,0,2.805,.51,2.83,.23,.94,.075),u(Yn,0,2.82,.976,2.69,.12,.029,.012),u(En,0,2.82,.989,2.62,.08,.019),u(Ct,0,2.728,.965,2.68,.021,.028);for(let L=-2;L<=2;L++)u(c,L*.522,2.82,1,.403,.023,.013);for(let L of[-1,1]){let F=1.305*L;u(du,F,1.73,.505,.196,1.936,.48,.052),u(Ct,F,1.73,.735,.148,1.914,.053,.026),u(Ki,F,1.73,.756,.117,1.893,.033,.016),u(Yn,F,1.73,.776,.047,1.39,.018),u(c,F,1.73,.787,.013,1.272,.01),u(Ct,1.203*L,1.73,.49,.032,1.932,.07),u(En,L*1.154,.43,1.075,.235,.285,.023);for(let z=-2;z<=2;z++)u(du,L*1.154,.43+z*.05,1.097,.211,.02,.03);for(let z of[.919,2.541])g(En,F,z,.778,.097,.042),x(Ct,F,z,.8,.089,.01),m(F,z,.801,.074)}}function y(){for(let[A,C]of h){f.add(new ze(Nt(C),A));for(let P of C)P.dispose()}h.clear()}_(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),u(Yn,0,1.987,.493,2.308,1.17,.08,.039),u(Ki,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let v=1.935,b=1.496;for(let A of[-1,1]){let C=A*.637,P=A<0?.328:.245;g(En,C,v,.589,.431,.068),x(Yn,C,v,.624,.418,.012),g(6500384,C,v,.674,P,.104);for(let oe=P-.014;oe>.126;oe-=.027)x(3742742,C,v,.726,oe,.003);x(Ct,C,v,.756,.389,.022),x(Ec,C,v,.762,.353,.009);for(let oe=0;oe<6;oe++){let $=oe*Nn/3+A*.28,K=-Math.sin($),me=Math.cos($);u(Ct,C+.24*K,v+.24*me,.75,.066,.296,.03,.012,$),u(Ki,C+.24*K,v+.24*me,.765,.038,.214,.009,0,$),g(v1,C+.389*K,v+.389*me,.778,.012,.009)}g(Yn,C,v,.754,.119,.063),g(Ki,C,v,.795,.098,.026),x(Ct,C,v,.807,.086,.009),m(C,v,.81,.071);let L=.365,F=.054,z=L-Math.abs(C),D=b-v,V=Math.atan2(D,z)+Math.acos((P-F)/Math.hypot(z,D)),U=C+A*P*Math.cos(V),O=v+P*Math.sin(V),X=A*(L+F*Math.cos(V)),Y=b+F*Math.sin(V);u(9848106,(U+X)/2,(O+Y)/2,.674,Math.hypot(U-X,O-Y),.009,.088,0,Math.atan2(Y-O,X-U)),g(Ec,A*L,b,.647,F,.18);let ae=Nn/2+V;d(new Rt(F+.004,F+.004,.088,12,1,!0,A<0?-ae:0,ae),9848106,A*L,b,.674,Nn/2),g(Ct,A*L,b,.743,.061,.018),g(En,A*L,b,.755,.024,.009);for(let oe=0;oe<4;oe++)u(oe===3?c:a,A*(.91+oe*.052),1.513,.563,.033,.062,.018)}u(9848106,0,b-.058,.674,.73,.009,.088),u(En,0,1.512,.67,.39,.139,.227,.02),u(Ct,0,1.512,.788,.29,.063,.021),u(En,0,1.512,.799,.237,.029,.01),g(En,0,v,.657,.195,.203),g(Yn,0,v,.768,.184,.083),x(Ct,0,v,.801,.172,.019),g(o,0,v,.865,.143,.142);for(let A of[.829,.877,.925])x(Ct,0,v,A,.144,.008);d(new Qt(.138,32,18).scale(1,1,.61),o,0,v,.932),x(c,0,v,.999,.084,.01),g(c,0,v,1.012,.042,.014),u(En,-.21,.807,.785,1.68,.064,.613,.025),u(s,-.21,1.114,.784,1.59,.555,.55,.052);for(let A of[-1,1]){let C=-.21+A*.622;u(Yn,C,1.114,.784,.107,.568,.564,.02),u(v1,C,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(En,C,P,1.079,.026,.015),g(Ct,C,P,1.089,.018,.012),u(En,C,P,1.096,.023,.005,.004,0,A*.68);u(Yn,-.21,1.114+A*.202,1.053,1.073,.024,.026,.01)}u(En,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),u(Yn,.899,.802,.712,.438,.054,.462,.02),u(Ki,.899,1.101,.712,.405,.572,.436,.035),g(En,.899,1.197,.948,.137,.04),x(Ct,.899,1.197,.976,.115,.014);for(let A=-2;A<=2;A++)u(A===2?c:a,.899+A*.053,.925,.939,.032,.068,.02);for(let A of[-.039,.039])for(let C of[-.039,.039])g(Ec,.899+A,1.197+C,.98,.015,.028);y(),_(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let E=1.727;g(En,0,E,.467,.931,.032);let R=pu(1024,1024,WM),T=new st({map:R,metalness:.18,roughness:.38,color:R?13886719:Ki});d(new Si(.912,96),T,0,E,.485),x(Yn,0,E,.488,.911,.028),x(Ct,0,E,.509,.919,.01),x(Ct,0,E,.493,.821,.009),x(a,0,E,.488,.807,.003);for(let A=0;A<60;A++){let C=A*Nn/30,P=-.857*Math.sin(C),L=E+.857*Math.cos(C);A%15===0?m(P,L,.488,.032):u(A%5?Ec:Ct,P,L,.493,.009,A%5?.026:.053,.013,0,C)}for(let A of[-1,1]){let C=A*1.109;u(Yn,C,E,.497,.088,1.691,.091,.028),u(Ct,C,E,.541,.031,1.598,.016);for(let P of[E-.768,E+.768])g(Yn,C,P,.573,.081,.098),g(Ki,C,P,.629,.065,.025),x(Ct,C,P,.643,.06,.007),m(C,P,.643,.049)}g(Yn,0,E,.531,.174,.09),x(Ct,0,E,.567,.167,.014),g(du,0,E,.644,.093,.147);for(let A=0;A<16;A++){let C=A*Nn/8;u(Ct,-.143*Math.sin(C),E+.143*Math.cos(C),.607,.015,.074,.067,0,C)}x(Ct,0,E,.641,.16,.009),d(new Qt(.133,36,24),c,0,E,.8);let w=pu(256,128,A=>{for(let C=0;C<128;C++){let P=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);A.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",A.beginPath(),A.moveTo(0,135);for(let L=0;L<=256;L+=2){let F=L*Nn/128;A.lineTo(L,C+Math.sin(C*Nn/128)*(4*Math.sin(2*F)+2*Math.cos(5*F+C*.1)))}A.lineTo(256,135),A.fill()}});function M(A,C,P,L,F,z,D){let V=new pn(1,.006/A,6,120);V.scale(A,C,A),d(V,Ct,0,E,.8,P);let U=new ze(new Qt(L,32,20),new st({color:F,map:w,metalness:.19,roughness:.22}));if(L>.08){let O=new ze(new Qi(L*1.24,L*1.57,64),new st({color:Ct,metalness:.56,roughness:.29,side:nn}));O.rotation.x=Nn/2,U.add(O);let X=new ze(new pn(L*1.69,.003,6,64),O.material);O.add(X),U.rotation.set(-.36,0,0,"ZXY")}f.add(U),l.push({planet:U,a:A,yRadius:C*Math.cos(P),depth:C*Math.sin(P),speed:z,phase:D,ringed:L>.08})}M(.315,.269,.33,.043,15631189,.65,.5),M(.528,.426,-.352,.062,5753832,.39,2.61),M(.77,.59,.257,.088,15840876,.21,4.16),M(1.012,.763,-.23,.057,12314592,.13,5.95),y();function S(A){for(let C of l){let P=C.phase+C.speed*A,L=Math.sin(P),F=Math.cos(P);C.planet.position.set(C.a*F,E+C.yRadius*L,.8+C.depth*L),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*L,C.yRadius*F)),C.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(A*2.2)}return S(0),{update:S}}var XM={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function y1(n,e=!1){return e?{dawn:0,alert:1}:{dawn:XM[n]??.5,alert:n==="outcome"?.3:0}}function _1(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=y1(o,a),h=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function r(s,o){let a=y1(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var gu=Math.PI*2,{clamp:vu}=nt,wn=(n,e,t)=>{let i=vu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function M1(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,h,f]=[n[c-1],n[c],n[c+1]],d=1/(h[0]-l[0]),u=1/(f[0]-h[0]),g=2*(d+u)-d*o[c-1];o[c]=u/g,a[c]=(3*((h[s]-l[s])*d*d+(f[s]-h[s])*u*u)-d*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function b1({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],h=vu((t-a[0])/l,0,1),f=1-h;for(let d=0;d<3;d++){let u=a[d+1],g=c[d+1],x=e[o][d]*l,m=e[o+1][d]*l;i.setComponent(d,u+h*h*(3-2*h)*(g-u)+h*f*(f*x-h*m)),r&&r.setComponent(d,(6*h*f*(g-u)+f*(1-3*h)*x+h*(3*h-2)*m)/l)}}var ta=[-14,3.5,-23.8],wc=8.9,qM=M1([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.55,-2.85,2.5,-1.75],[8.2,-2,3.2,-3.75],[wc,0,3.02,-2.05],[9.45,0,2.3,-.95]],[0,.8,1.6],[0,-1,1.6]);function YM(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function ZM(n){let e=n.length,t=M=>e>1?M/(e-1):0,i=n.map((M,S)=>S).sort((M,S)=>n[S].feather-n[M].feather||n[M].t-n[S].t||n[M].sign-n[S].sign),r=[],s=0;i.forEach((M,S)=>{if(S){let A=n[i[S-1]],C=n[M];A.feather!==C.feather?s+=2:A.t!==C.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(M=>9.95+3.85*M/Math.max(1,s)),a=YM(),c=a.map((M,S)=>S),l=i.map(M=>{let S=n[M].sign,A=c.findIndex(C=>a[C][0]*S>0);return A<0&&(A=0),a[c.length?c.splice(A,1)[0]:0]}),h=M=>M*2.399963,f=i.map((M,S)=>.08+1.05*(S*.618034%1)),d=new k,u=new k,g=new k,x=new k,m=new k,p=new k,_=new k,y=(M,S)=>t(M)*2.6*wn(4,11,S);function v(M,S,A){let C=S-y(M,S);b1(qM,C,d,u),u.normalize(),g.set(-u.z,0,u.x).normalize(),x.crossVectors(g,u);let P=wn(2.75,4.75,S),L=.98;p.set(0,1,0).lerp(u,P).normalize(),m.set(.825,0,-.565).multiplyScalar(1-P).addScaledVector(g,P*Math.cos(L)).addScaledVector(x,-P*Math.sin(L)),m.addScaledVector(p,-m.dot(p)).normalize(),_.crossVectors(m,p);let[F,z]=l[M],D=Math.abs(F)/2.86,V=D*(.2+.5*Math.sin(gu*.74*S-1.15*D+1)),U=.92*F*Math.cos(V),O=.92*Math.abs(F)*Math.sin(V),X=.62-.32*wn(5.2,6.3,C)+.22*wn(7,7.7,C)-.39*wn(8,wc,C),Y=h(M)+1.15*C,ae=.35+.65*(M*.7548777%1),oe=X*ae*Math.cos(Y),$=.72*X*ae*Math.sin(Y),K=wn(3.9,5.5,S),me=1-K;A.copy(d).addScaledVector(m,U*me).addScaledVector(p,(z+O*(1-P))*me).addScaledVector(_,O*P*me).addScaledVector(g,oe*K).addScaledVector(x,$*K);let be=f[M],Me=wn(be,2.7,S);if(Me<1){let Pe=Math.sin(Math.PI*Me)*(1.1+1.5*(M*.381966%1)),Xe=h(M)+2.2*Me;A.x=ta[0]+(A.x-ta[0])*Me+Pe*Math.cos(Xe),A.y=ta[1]+(A.y-ta[1])*Me+Pe*Math.abs(Math.sin(Xe)),A.z=ta[2]+(A.z-ta[2])*Me}return A}let b=new k,E=new k,R=[],T=[];i.forEach((M,S)=>{let A=wc-1,C=wc+4;for(let ae=0;ae<40;ae++){let oe=(A+C)/2;oe-y(S,oe)<wc?A=oe:C=oe}let P=A,L=o[S],{x:F,y:z,z:D,sign:V}=n[M],U=.004;v(S,P-U,b),v(S,P+U,E);let O=E.clone().sub(b).divideScalar(2*U);v(S,P,b);let X=L-P,Y=Math.abs(F);R.push(P),T.push(M1([[P,b.x,b.y,b.z],[P+X*.36,V*(.3+.16*Y),2.02+.08*(z-2),-.92],[P+X*.7,V*(Y+.16),z-.3,D+.62],[L,F,z,D]],O.toArray(),[-V*.12,.3,-.35]))});function w(M,S,A){return S>=o[M]?A.copy(n[i[M]]):S<=R[M]?v(M,S,A):(b1(T[M],S,A),A)}return{count:e,order:i,touch:o,emerge:f,leave:R,place:w}}function $M(){let n=[],e=[],t=[],i=[],r=(u,g,x,m,p)=>(n.push(...u),e.push(...g),t.push(x,m,p),n.length/3-1),s=(...u)=>i.push(...u),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(u,g)=>{let x=o[Math.max(0,u-1)],m=o[u],p=o[Math.min(o.length-1,u+1)],_=p[g]-x[g],y=p[g+1]-x[g+1],v=Math.hypot(_,y);return Array.from({length:a},(b,E)=>{let R=gu*(E+.5)/a,T=m[g+3]*Math.cos(R);return[m[g+2]*Math.sin(R),m[g+1]+T*_/v,m[g]-T*y/v]})},l=o.map((u,g)=>{let x=c(g,0),m=c(g,4);return x.map((p,_)=>r(p,m[_],0,0,u[8]))});for(let u=0;u+1<l.length;u++)for(let g=0;g<a;g++){let x=(g+1)%a;s(l[u][g],l[u][x],l[u+1][g],l[u][x],l[u+1][x],l[u+1][g])}let h=r([0,.165,-.262],[0,.352,-.112],0,0,.7),f=null;for(let u=0;u<=10;u++){let g=-.78+1.95*u/10,x=u%2?.128:.106,m=_=>r([0,.165+_*(.034-.0022*u),-.262+_*(.055+.009*u)],[0,.352+_*x*Math.cos(g),-.112+_*x*Math.sin(g)],0,0,_<.8?.95:0),p=[m(.7),m(.86),m(1)];if(f){s(h,f[0],p[0]);for(let _=0;_<2;_++)s(f[_],f[_+1],p[_],p[_],f[_+1],p[_+1])}f=p}for(let u of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,v])=>r([u*.037,.144+v,-.262+y],[u*.0385,.334+v,-.13+y],0,0,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let x=[u*.02,.08,0];s(r(x,[u*.02,.06,-.012],0,0,.2),r(x,[u*.02,.06,.012],0,0,.2),r(x,[u*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,v,b])=>r([u*y[0],y[1],y[2]],[u*v[0],v[1],v[2]],0,0,b));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let p=12,_=[];for(let y=0;y<=p;y++){let v=y/p,b=-.12-.1*Math.sin(Math.PI*Math.min(1,v/.42)/2)+.5*Math.max(0,v-.38)**1.35,E=v>.3&&y%2?.8:1,R=.25*(1-.3*v)*(1-v**3.4)*E+.003,T=.15*Math.sin(Math.PI*(.2+.775*v))**.75+.004,w=.082*(1-.74*v*v);_.push([0,.28,1].map(M=>{let S=(.52-M)*T;return r([u*(.03+.47*v),.118+.02*(1-v)*Math.sin(Math.PI*M),b+R*M],[u*(w-.036*(2*M-.9)**2),.235-.3*v-.55*S,-.052+.25*v-.835*S],1+M,v,1-.3*v)}))}for(let y=0;y<p;y++)for(let v=0;v<2;v++)s(_[y][v],_[y+1][v],_[y][v+1],_[y+1][v],_[y+1][v+1],_[y][v+1])}let d=new Ze;return d.setIndex(i),d.setAttribute("position",new Ie(n,3)),d.setAttribute("closed",new Ie(e,3)),d.setAttribute("mark",new Ie(t,3)),d}var KM=()=>new Mt({transparent:!0,depthWrite:!0,side:nn,forceSinglePass:!0,vertexShader:`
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
    }`}),Js=12;function JM(n){let e=n*2,t=e*4+n*(Js+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,h]of s)i.set([l,h,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=Js;l++){l<Js&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let h of[-1,1])i.set([h,1-l/Js,2],o++*3)}let a=new Ze;a.setIndex(r),a.setAttribute("shape",new Je(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let h=new Je(new Float32Array(t*l),l);h.setUsage(Us),a.setAttribute(c,h)}return a}var jM=()=>new Mt({transparent:!0,depthWrite:!1,side:nn,forceSinglePass:!0,blending:Ls,vertexShader:`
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
    }`});function E1(n,e){let t=ZM(e),{count:i,order:r,touch:s,emerge:o,place:a}=t,c=new pt;c.name="Thirty birds",c.visible=!1,n.add(c);let l=$M(),h=new Xr(new Float32Array(i*4),4);h.setUsage(Us),l.setAttribute("pose",h);let f=new br(l,KM(),i);f.instanceMatrix.setUsage(Us);let d=new ze(JM(i),jM());f.renderOrder=2,d.renderOrder=3,f.frustumCulled=d.frustumCulled=!1,c.add(f,d);let{position:u,along:g,power:x}=d.geometry.attributes,m=new k,p=new k,_=new k,y=new k,v=new k,b=new k,E=new ke,R=new jt,T=new k,w=r.map(L=>{let{sign:F}=e[L],z=.34;return y.set(F*Math.cos(z),0,Math.sin(z)),b.set(-y.z,0,y.x),v.crossVectors(b,y),new jt().setFromRotationMatrix(E.makeBasis(b,v,y.negate()))});function M(L,F){return a(L,F-.05,p),a(L,F+.05,_),y.subVectors(_,p),v.copy(p).add(_).addScaledVector(m,-2).multiplyScalar(.8/(.05*.05)),v.y+=9.8,y.lengthSq()<1e-8?R.copy(w[L]):(y.normalize(),b.crossVectors(y,v).normalize(),v.crossVectors(b,y),R.setFromRotationMatrix(E.makeBasis(b,v,y.negate())))}function S(L,F,z,D,V){for(let U=0;U<V;U++)u.setXYZ(L+U,F.x,F.y,F.z),x.setXY(L+U,z,D)}function A(L){for(let F=0;F<i;F++){let z=s[F],D=L-z;a(F,L,m);let V=wn(o[F],o[F]+.7,L),U=wn(z-.2,z+.9,L),O=wn(-6.8,-11.5,m.z),X=(.178+.036*(F*.7548777%1))*V*(1+.75*O+.22*U);M(F,L).slerp(w[F],wn(z-.42,z,L)),E.compose(m,R,T.setScalar(X)),f.setMatrixAt(F,E);let Y=wn(z-.85,z-.3,L),oe=(.12+.62*wn(-.55,.35,Math.sin(gu*(.46*L+F*.618034%1))))*(1-Y)+.8*Y,$=gu*((4.5+.7*(F*.381966%1))*L+F*.7548777%1),K=.13+.3*Y,me=wn(z-.02,z+.42,L),be=Math.sin(Math.PI*vu((L-14-.35*F/i)/1.65,0,1))**2,Me=D>0?Math.exp(-3.4*D)*wn(0,.12,D):0,Pe=1.75+1.6*O;h.setXYZW(F,K+oe*Math.sin($),K*.7+oe*1.15*Math.sin($-.95),me,Pe+(2-Pe)*U+1.2*Me+1.1*be);let Xe=V*(.5+1.5*O),B=vu(D/1.1,0,1);S((i+F)*4,m,D>0?1.5*(1-B)**2.2*wn(0,.12,B):0,.04+.17*(1-(1-B)**2),4),m.y+=X*(.1+.1*U),S(F*4,m,Xe+(.34-Xe)*U+.7*Me+.5*be,.1+.05*be,4);let W=i*8+F*(Js+1)*2,J=V*(.95+1.1*O)*(1-wn(z-.35,z+.2,L));a(F,L+.027,_);for(let ee=0;ee<=Js;ee++){a(F,L-.027*ee,m),_.sub(m);for(let Z=W+ee*2;Z<W+ee*2+2;Z++)u.setXYZ(Z,m.x,m.y+.018,m.z),g.setXYZ(Z,_.x,_.y,_.z),x.setXY(Z,J,.012*(1-.75*ee/Js));_.copy(m)}}d.geometry.setDrawRange(0,L>=16?i*6:1/0);for(let F of[f.instanceMatrix,h,u,g,x])F.needsUpdate=!0}let C=0;function P(L,F,z,D){let V=z?.homing>0?z.homing:0,U=V&&D?16:Math.min(16,V);U!==C&&(C=U,c.visible=i>0&&U>0,c.visible&&A(U))}return{update:P,settled:()=>C===0||C===16}}var xu=1.9200000000000002,yu=1e-6,js=[];function Di(n,e,t,i){js.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Di(-.9,.9,-.56,0);for(let n of[-1,1])Di(4*n-.9,4*n+.9,-5.56,-5),Di(7.4*n-.6,7.4*n+.6,-2.5,.5),Di(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Di(-1.3,1.3,6.6,13.35);Di(-3.15,3.15,8.65,12.45);Di(-5,5,9.7,12.1);Di(3.8,5.4,5.85,7.15);Di(-6.8,-5.2,5.9,7.3);Di(-10,-7.75,4,15);Di(7.75,10,4,15);var R1=js.length,na={port:!1,starboard:!1},_u;function kd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");na[n]!==!!e&&(na[n]=!!e,js.length=R1,(na.port||na.starboard)&&Di(na.port?-8:1.7,na.starboard?8:-1.7,-3.7,-3.7),_u=void 0)}var w1=-8+.32,S1=8-.32,T1=-7.35+.32,A1=13.75-.32;function zd(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<w1||n>S1||e<T1||e>A1)return 0;if(t&&(s=((t>0?S1:w1)-n)/t,o=-Math.sign(t)),i){let u=((i>0?A1:T1)-e)/i;u<s&&(s=u,o=0,a=-Math.sign(i))}for(let u=0;u<js.length;u++){let{l:g,r:x,n:m,f:p}=js[u];if(!t&&(n<=g||n>=x)||!i&&(e<=m||e>=p))continue;let _=t?((t>0?g:x)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,v=t?((t>0?x:g)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,E=Math.max(_,y);E>=s||Math.min(v,b)<=Math.max(E,0)||(s=Math.max(0,E),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-xu*xu;if(l<-1e-10)return 0;let h=n*t+c*i,f=t*t+i*i,d=h*h-f*l;if(h<0&&d>0){let u=Math.max(0,l/(-h+Math.sqrt(d)));u<s&&(s=u,o=(n+u*t)/xu,a=(c+u*i)/xu)}return r&&(r.x=o,r.z=a),s}function ii(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&zd(n.x,n.z,t,i)>=1}function C1(n){let e=js[R1];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||zd(n.x,e.f+yu,0,0)===0?e.n-yu:e.f+yu)}var Sc={x:0,z:0};function I1(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){C1(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=zd(n.x,n.z,e,t,Sc),o=s>=1?1:Math.max(0,s-yu/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Sc.x+t*Sc.z;e=(e-Sc.x*a)*(1-o),t=(t-Sc.z*a)*(1-o)}}}function ia(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function QM(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(ii(r,r)){for(let s of n){if(!ii(r,s))continue;let o=ia(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of js)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function eE(n,e){if(ii(n,e))return e;let t=_u??(_u=QM());for(let s of t)s.cost=ii(s,e)?ia(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+ia(n,s);a<r&&ii(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Hd=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function P1(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,h;return function(d,u,g,x,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),C1(e),Math.hypot(u.x-r,u.z-s)>d*.1?o=.24:o=Math.max(0,o-d),r=u.x,s=u.z;let _=Math.cos(g),y=Math.sin(g),v=m<1&&!o,b=o?.12:v?1.57:x?Math.max(p,1.35):p,E=1/0,R=a;for(let L=0;L<Hd.length*2;L++){let F=L%2?-a:a,z=Math.floor(L/2);if(z*.41>=E)break;let D=F*(v&&!z?Math.min(1.04,m*1.05):Hd[z][0]),V=Hd[z][1]??b;if(i.x=u.x+D*_-V*y,i.z=u.z-D*y-V*_,!ii(u,i))continue;let U=z*.41+(F===a?0:.52)+ia(e,i)*.3;U<E&&(E=U,R=F,t.x=i.x,t.z=i.z)}a=R,E===1/0&&(t.x=u.x,t.z=u.z),l-=d,ii(e,t)?c=t:(c===t||h!==_u||l<=0||c&&ia(e,c)<.02)&&(c=eE(e,t),l=.28,h=_u);let T=c?ia(e,c):0,w=c?c.x-e.x:0,M=c?c.z-e.z:0,S=c===t&&ii(e,u)?E===1/0?.95:.065:0,A=0;T>S&&ii(e,c)&&(A=Math.min(4.6,T/d,c===t?T*7:4.6),e.x+=w*(A*d/T),e.z+=M*(A*d/T));let P=(A>.75?Math.atan2(w,M):Math.atan2(u.x-e.x,u.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*d)),A}}function L1(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,h)=>{let f=tE(l,h,c[h]);i[h].textContent!==f&&(i[h].textContent=f)})}function o(a,c,l,h){if(!r||!a.inspect)return;n.hidden=!1;let f=e.clientWidth,d=e.clientHeight;if(!f||!d)return;let u=Math.min(2,window.devicePixelRatio||1),g=Math.round(f*u),x=Math.round(d*u);(e.width!==g||e.height!==x)&&(e.width=g,e.height=x);let m=a.inspect(c,l,h,g/x);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,x)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function tE(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function D1({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function F1(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}function nE(n,e){let t=new Jh,i=new Bo(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function iE(n){let e=new Ps(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Cs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,r,s,o,a,c){let l=new er(i,r,s);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function bu(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function U1(n,e=!1){let t=new Dh({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Wl,t.toneMappingExposure=1.22,t.shadowMap.type=Ka;let i=new ki,r=new Kt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a=!1;function c(){a||(a=!0,o?.dispose(),bu(i),s?.dispose(),t.dispose())}function l(h=e){e=h;let f=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),u=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(u/(f*d)));t.setDrawingBufferSize(f,d,g),r.aspect=f/d,r.fov=nt.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let A=function(O,X){E.reset();let Y=v.root.position,ae=Math.cos(X),oe=Math.sin(X);function $(be,Me){let Pe=O.x+be*ae-Me*oe,Xe=O.z-be*oe-Me*ae;return ii(O,{x:Pe,z:Xe})?(Y.set(Pe,0,Xe),!0):!1}let K=Math.min(1.04,r.aspect*1.05),me=r.aspect<1?1.57:1.52;if(!$(K,me)&&!$(-K,me))e:for(let be of[1.05,.78,.62])for(let Me=0;Me<24;Me++){let Pe=Me*Math.PI/12;if($(be*Math.cos(Pe),-be*Math.sin(Pe)))break e}v.root.rotation.y=Math.atan2(O.x-Y.x,O.z-Y.z),T=P1(v.root)},C=function(O,X,Y,ae){w=O,M=X,S=!!ae,S&&_.faceLab(w.scene==="contain"),d.setTarget(Y??null),x.update(w,M,Y??null)},P=function(O,X,Y){let ae=Y?0:O,oe=R.update(X,w.scene,S,Y);f.update(ae,oe),h.update?.(ae,oe),d.update?.(ae,oe),m.update(ae,oe),g.update(ae,oe),y.update(ae,oe),p.update(O,w,M,oe,Y),b.update(O,X,oe,Y),_.update(ae,Y?1:X,S,oe)},L=function(O,X,Y,ae,oe,$,K,me){if(a)return;let be=nt.clamp(X,0,.1);r.position.set(Y.x,1.6,Y.z),r.rotation.set(oe,ae,0,"YXZ");let Me=T(be,Y,ae,K,r.aspect,1.52);v.animate(O,be,Me,K),E.update(O,be,me?0:$,!0),P(O,be,me),o.draw(r,e)},V=function(O,X,Y,ae){let{width:oe,height:$}=n,K=F1(D1(F,z,ae),oe/$,ae);if(D.aspect=oe/$,D.fov=K.fov,D.updateProjectionMatrix(),D.updateMatrixWorld(),!a){P(O,nt.clamp(X,0,.1),Y);let Me=v.root.visible,Pe=r.visible;v.root.visible=r.visible=!1,o.draw(D,e),v.root.visible=Me,r.visible=Pe}let me=$*K.visible,be=Math.min(oe,me*ae);return{x:(oe-be)/2,y:($-me)/2,width:be,height:me}};l(),s=nE(t,e),i.environment=s.texture,i.environmentIntensity=.32,iE(i);let h=e1(i),f=Bh(i),d=g1(i),u=i.children.length,g=f1(i),x=$m(i),m=Jm(i),p=$h(i),_=d1(i),y=x1(i),v=p1(i);for(let O of i.children.slice(u))O.traverse(X=>{X.isMesh&&X.material?.isMeshStandardMaterial&&!X.material.transparent&&(X.castShadow=!0)});i.traverse(O=>{O.material?.isMeshStandardMaterial&&(O.receiveShadow=!0)});let b=E1(i,p.perches);o=Um(t,i);let E=Gm(r),R=_1(),T,w={scene:"deck"},M=[],S=!1;A(r.position,0);let{lens:F}=p,z=new k(...F.eye).distanceTo(new k(...F.look)),D=new Kt(F.fov,1,.1,48);D.position.set(...F.eye),D.lookAt(...F.look);let U=()=>R.settled(w.scene,S)&&p.settled()&&b.settled();return{render:L,inspect:V,configure:C,snapMood:R.snap,settled:U,resize:l,interact:E.use,dispose:c,renderer:t,camera:r,resetVega:A,environment:s.texture}}catch(h){throw c(),h}}var{clamp:Qs,damp:N1}=nt,k1=139,Tc=30,Vd=6.9,B1=3.5,O1=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function H1(){return{x:0,y:0,vx:0,vy:0,speed:Vd,range:k1,braking:!1}}function rE(n,e,t,i,r){let s=n,o=Qs((k1-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=N1(s.vx,t*2.75+a*.94,6,e),s.vy=N1(s.vy,i*1.8-c*.56,6,e),s.x=Qs(s.x+s.vx*e,-3.8,3.8),s.y=Qs(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Tc&&r;let l=Qs(s.speed+(s.braking?-1.6:.85)*e,2.7,Vd);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function sE(n){function e(b,E,R="",T=n){let w=document.createElement(b);return w.className=E,w.textContent=R,b==="button"&&(w.type="button"),T.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let f=e("div","flight-brake","",i);f.setAttribute("role","status");let d=e("div","flight-controls"),u=e("div","flight-keys","",d);e("kbd","","WASD",u),u.append(" or arrows to steer     /     Hold "),e("kbd","","Space",u),u.append(" to brake");let g=e("div","flight-pad","",d),x=[];for(let[b,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let R=e("button","",E,b==="brake"?d:g);R.dataset.fly=b,R.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),x.push(R)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let _=e("h2","","",p),y=e("p","","",p),v=e("button","prime","",m);return v.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:f,controls:d,buttons:x,panel:m,heading:_,body:y,action:v}}function Mu(n,e){n.textContent!==e&&(n.textContent=e)}function oE(n,e){let t=new Ps(16765339,3.25);t.position.set(-12,6,-7);let i=new er(16756312,95,17);i.position.set(0,3.2,3);let r=new er(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Cs(12836604,6715284,1.08))}function z1(n,e,t,i,r){let s=document.getElementById("replay"),o=new ki,a=new Kt(64,1,.02,420),c,l,h,f;try{o.environment=e,o.environmentIntensity=.46,oE(o,a),c=Bh(o),h=Dm(o),l=mm(a),f=sE(s)}catch(D){throw bu(o),s.replaceChildren(),D}let d=new Set,u=new Map,g,x,m="off",p=null,_=!1;function y(){let D=null;if(m==="flying"){let V=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));D=Math.round(84*x.speed/Vd+16*V)/100}D!==p&&(p=D,t.flight(D))}function v(D){for(let V of d)if(O1.get(V)===D)return!0;for(let V of u.values())if(V===D)return!0;return!1}function b(){d.clear(),u.clear();for(let D of f.buttons)D.classList.remove("held")}function E(D,V,U,O){m=D,y(),b(),f.controls.hidden=!0,f.panel.hidden=!1,f.heading.textContent=V,f.body.textContent=U,f.action.textContent=O,f.action.focus({preventScroll:!0})}function R(){m==="flying"&&(E("paused","Approach paused",T(),"Resume"),t.stop())}function T(){let D=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,V=D?"the arrows":"WASD or arrows",U=D?"Brake":"Space";return"Use "+V+" to keep the wing marker inside the ring. At 30 m, hold "+U+" until docking at "+B1+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(x=H1(),_=!1),m="flying",t.mode("play"),f.panel.hidden=!0,f.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function M(){let D=x,V=D.x/1.2,U=D.y/.78,O=Math.hypot(V,U)<=1,X=D.speed<=B1,Y=Math.abs(V)>=Math.abs(U)?V>0?"Steer left":"Steer right":U>0?"Steer down":"Steer up";if(f.wings.style.transform="translate("+V*100+"%, "+-U*100+"%)",f.meter.classList.toggle("aligned",O),f.meter.classList.toggle("on-runway",D.range<=Tc),Mu(f.range,Math.ceil(D.range)+" m"),Mu(f.speed,(Math.ceil(D.speed*10)/10).toFixed(1)+" m/s"),Mu(f.course,O?"Aligned":Y),Mu(f.brake,D.range>Tc?"Brake at 30 m":D.range===0?X?"Speed safe":"Too fast":D.braking?X?"Keep braking":"Braking":"Hold brake"),m!=="flying"||D.range>0)return;let ae=O&&X;E("result",ae?"Docking complete":"Approach waved off",ae?"Clamps locked at "+f.speed.textContent+". Welcome home, pilot.":!O&&!X?"Centre the wings and hold the brake from 30 m.":O?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",ae?"Fly again":"Retry approach"),t.cue(ae?"dock":"error")}function S(D){D.defaultPrevented||D.ctrlKey||D.metaKey||D.altKey||D.isComposing||(D.repeat&&D.code==="Space"?D.preventDefault():D.code==="Escape"?(D.preventDefault(),D.repeat||i()):m==="flying"&&O1.has(D.code)&&(D.preventDefault(),D.repeat||d.add(D.code)))}function A(D){if(!(m!=="flying"||D.button!==0)){D.preventDefault(),u.set(D.pointerId,D.currentTarget.dataset.fly);try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let D={signal:g.signal};window.addEventListener("keydown",S,D),window.addEventListener("keyup",V=>d.delete(V.code),D),window.addEventListener("blur",R,D),document.addEventListener("visibilitychange",()=>{document.hidden&&R()},D);for(let V of f.buttons)V.addEventListener("pointerdown",A,D);for(let V of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(V,U=>u.delete(U.pointerId),{...D,capture:!0});f.action.addEventListener("click",w,D),f.exit.addEventListener("click",()=>i(),D),s.tabIndex=-1,s.hidden=!1,x=H1(),P(),M(),E("ready","Final approach",T(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=Qs(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function L(D,V){if(!g||document.hidden||s.hidden)return;let U=x;if(m==="flying"){let ae=U.range,oe=v("right")-v("left"),$=v("up")-v("down"),K=v("brake"),me=Number.isFinite(V)?Qs(V,0,.1):0,be=Math.ceil(me*60);for(let Me=0;Me<be&&U.range>0;Me++)rE(U,me/be,oe,$,K);ae>Tc&&U.range<=Tc&&t.cue("guide"),U.braking&&!_&&(_=!0,t.cue("brake")),U.range>0&&y();for(let Me of f.buttons)Me.classList.toggle("held",v(Me.dataset.fly));M()}let O=r(),X=O||m==="result"?0:Qs(U.vx/3.5,-1,1);a.position.set(U.x,.5+U.y,9+U.range),a.rotation.set(-.045-.05*Math.min(1,U.range/28),0,-X*.075);let Y=O?0:D;c.update(Y),h.update(Y),l.update(Y,X,m==="flying"&&U.braking),n.render(o,a)}function F(){g&&(g.abort(),g=null,b(),s.hidden=!0,m="off",y())}function z(){m!=="disposed"&&(F(),m="disposed",s.replaceChildren(),bu(o))}return{start:C,resize:P,frame:L,stop:F,dispose:z}}function V1(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),f=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),d=null,u=!1;function g(){if(u=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),d=null,g()}function m(){if(u||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){u=!0;try{n.requestPointerLock()?.catch(()=>{u=!1})}catch{u=!1}}}document.addEventListener("pointerlockerror",()=>{u=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?u=!1:(!u||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(h.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):f.has(b.code)&&(b.preventDefault(),f.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(b){if(!e()||b.button!==0)return;let E=b.currentTarget;if(E===n){if(d||document.pointerLockElement)return;d={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,E.dataset.walk);b.preventDefault();try{E.setPointerCapture(b.pointerId)}catch{}}function _(b){l.delete(b.pointerId),b.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,_,!0);window.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id||!e()||document.pointerLockElement)return;let E=b.pointerType==="touch"?.006:.004;t((d.x-b.clientX)*E,(d.y-b.clientY)*E),d.x=b.clientX,d.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let E of l.values())if(E===b)return 1;return 0}function v(b,E){if(!e()||!Number.isFinite(b)||!Number.isFinite(E)||b<=0)return{dx:0,dz:0};let R=Math.min(b,.1),T=(y("ArrowLeft")-y("ArrowRight"))*R*2.1,w=(y("ArrowUp")-y("ArrowDown"))*R*1.5;(T||w)&&t(T,w);let M=y("KeyW")-y("KeyS"),S=y("KeyD")-y("KeyA");if(!M&&!S)return{dx:0,dz:0};let A=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,C=R*A/Math.max(1,Math.hypot(M,S)),P=Math.sin(E+T),L=Math.cos(E+T);return{dx:(S*L-M*P)*C,dz:(-S*P-M*L)*C}}return{reset:x,update:v}}var G1={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var W1={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var X1=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),q1=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Eu=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function aE(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function Y1(n,e){let t=new Map,i=new Map,r=aE(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,f=null,d=null,u,g=0,x=!0,m=null,p=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(U){if(!t.has(U))try{t.set(U,new Audio(U+".mp3"))}catch{t.set(U,null)}return t.get(U)}function v(U,O=!0){if(U){r.cancel(U);try{U.pause(),O&&(U.currentTime=0)}catch{}}}function b(U,O,X=!1,Y){try{U.volume=O,U.loop=X,X||(U.currentTime=0),U.play()?.catch(()=>Y?.())}catch{Y?.()}}function E(U,O,X){let Y=O?y(U):t.get(U);Y&&(O&&Y.paused&&b(Y,0,!0),r.to(Y,O,X))}function R(){if(!o||!_())return;let U=!!d,O=U?.23:f?.enemy?.38:h?.47:.77,X=U?75:410,Y=p?0:O*s.music;E("plan/audio/music",l?0:Y,s.music?X:0),E("game/assets/tension",l?Y:0,s.music?X:0);let ae=m!==null?0:(U?.32:h?.6:.82)*s.ambience;E("plan/audio/room",ae,s.ambience?X:0),p&&r.to(p,s.music*(U?.29:.74),X),d&&r.to(d,s.voice*.94,0);for(let[oe,$]of i)oe.paused||oe.ended?i.delete(oe):r.to(oe,$*s.effects*(U?.48:1),55)}function T(){clearTimeout(u),d&&(d.onended=d.onerror=null,v(d),d=null),f?.enemy&&v(t.get("game/assets/vesper")),f&&e("",""),f=null}function w(){r.reset();for(let U of t.values())v(U,!U?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,g=0}function M(){n.muted=!o||c||document.hidden||a!=="film",_()||T(),o&&_()?R():w()}function S(U){["title","film","play","paused"].includes(U)&&(a=U,a==="title"&&(l=h=!1),M())}function A(U,O){if(!(!Eu(s,U)||!Number.isFinite(O))){if(s[U]=Math.max(0,Math.min(1,O)),!s.voice&&d&&(d.onended=d.onerror=null,v(d),d=null),!s.effects){for(let X of i.keys())v(X);i.clear()}!s.music&&p&&(p.onended=p.onerror=null,v(p),p=null),U==="effects"&&m!==null&&F(m),R()}}function C(U){if(!o||!_()||!s.effects)return;let O=Eu(q1,U);if(!O&&!Eu(X1,U))return;let X=y((O?"game/assets/":"plan/audio/")+U);if(!X)return;let Y=(O?q1:X1)[U];i.set(X,Y),r.cancel(X),b(X,Y*s.effects*(d?.48:1))}function P(U,O=!1,X="",Y=!1){if(!_())return;if(U==="clear"||!U){T(),R();return}let ae=O?W1:G1;if(!Eu(ae,U)||!Y&&f?.key===U&&f.enemy===O&&(d||O))return;T();let oe=ae[U],$={key:U,enemy:O,next:X};if(f=$,e(O?"Vesper":"Vega",oe,U),O)C("vesper");else if(o&&s.voice&&(d=y("plan/audio/vega/"+U),d)){let be=()=>{f!==$||!d||(d.onended=d.onerror=null,d=null,R())};d.onended=d.onerror=be,b(d,.94*s.voice,!1,be)}R();let K=performance.now()+8e3;function me(){if(f===$){if(d&&!d.paused&&!d.ended&&performance.now()<K){u=setTimeout(me,120);return}T(),$.next&&_()?P($.next):R()}}u=setTimeout(me,Math.max(3e3,700+oe.length*63))}function L(U){f?.next===U&&(f.next=""),U!=="welcome"&&f?.key===U&&!f.enemy&&P("clear")}function F(U){if(U!==null&&!Number.isFinite(U))return;let O=m!==null;m=U===null?null:Math.max(0,Math.min(1,U));let X="game/assets/motor";if(m===null||!s.effects||!o||!_())v(t.get(X));else{let Y=y(X);if(Y){let ae=(.42+.48*m)*s.effects;Y.paused&&b(Y,0,!0),Y.preservesPitch=!1,Y.playbackRate=.78+.34*m,r.to(Y,ae,100)}}O!==(m!==null)&&R()}function z(){if(_()){if(C("buckle"),o&&s.music){p&&(p.onended=p.onerror=null,v(p));let U=y("game/assets/remembrance");if(U){p=U;let O=()=>{p!==U||U.onended!==O||(U.onended=U.onerror=null,p=null,R())};U.onended=U.onerror=O,b(U,0,!1,O)}}P("memory",!1,"permission",!0)}}function D(U,O){if(!o||!_()||!Number.isFinite(U)||U<=0||!Number.isFinite(O)||O<.18){g=0;return}g+=Math.min(U,.1)*Math.min(O,3.8),g>=1.04&&(g-=1.04,C(x?"foot1":"foot2"),x=!x)}function V(U,O,X){if(!(U===X||!o||!_()))for(let Y of window.SimSound.decisions(U,O,X))C(Y)}return window.addEventListener("blur",()=>{c=!0,M()}),window.addEventListener("focus",()=>{c=!1,M()}),document.addEventListener("visibilitychange",M),Object.freeze({enable(U){o=U===!0,M()},context(U,O){l=!!U,h=!!O,R()},levels:()=>({...s}),setLevel:A,mode:S,say:P,arrive:L,cue:C,tick:D,transition:V,flight:F,memory:z,talking:()=>!!f,stop:()=>S("paused")})}var cE={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function Z1(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(cE)){let f=function(){let u=l.value+"%";l.setAttribute("aria-valuetext",u),l.style.setProperty("--level",u),h.textContent=u},d=function(){e.setLevel(o,l.valueAsNumber/100),f()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),f(),l.addEventListener("input",d),s.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,h),i.append(c)}i.append(s),n.append(i)}var ra={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function hE(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function uE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Pr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function fE(n,e,t){let i=Pr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Pr(i,"defs",{});function s(m,p){let _="gate-"+n+"-"+m,y=Pr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return p.forEach((v,b)=>Pr(y,"stop",{offset:b/(p.length-1),"stop-color":v})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",f=(m,p,_,y="none",v=1)=>Pr(m,"path",{d:p,fill:_,stroke:y,"stroke-width":v,"stroke-linejoin":"round"}),d=(m,p,_,y,v="none",b=1)=>Pr(m,"circle",{cx:p,cy:56,r:_,fill:y,stroke:v,"stroke-width":b});f(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),f(i,"M74 36H225V76H74Z",l,"#020811",3),f(i,"M96 34H222M96 78H222","none",o,3),f(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),f(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),f(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),f(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),f(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||f(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let u=e.state==="free";u?(d(i,65,25,l,h,3),f(i,"M60 46L72 56L60 66","none",h,3)):f(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!u||g){let m=Pr(i,"g",{class:"detent-token"}),p=u?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?h:c,2),d(m,65,20,dE(p),l,1.5);let y=Pr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let x=Pr(i,"g",{class:"detent-shoe"});return f(x,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),f(x,"M47 5H83M57 16H73M57 21H73","none",l,2),f(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function dE(n){return n==="A"?"#f4c983":"#9ce5df"}function $1(n,e,t,i,r){let s=hE(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:uE(s,r)});let l=n.querySelector(".mission-wing"),h=l.lastChild,f=document.createElement("span");f.className="detent-counter",f.textContent="#"+c,h.replaceWith(f);let d=document.createElement("strong");d.className="detent-mark",d.textContent=s.mark;let u=document.createElement("span");u.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;u.textContent=o+" "+g,l.after(d,u),l.after(fE(t,s,e.slot));let x=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(h),x.append(m,p,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&x.append(_),n.append(x)}var K1=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Wd=["phase20","phase21"],J1={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Sn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var mn=(n,...e)=>Sn("div",n,...e),ri=n=>Sn("span","label",n),ar=n=>Sn("h3","title",n),Lr=n=>Sn("p","note",n),cr=(...n)=>mn("row",...n),cs=(n,e="Vega")=>mn("voice",ri(e),Sn("p","",n)),Fi=(n,e,t)=>mn("card",ri(n),Sn("strong","value",e),Lr(t)),eo=(...n)=>mn("pair",...n);function pE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function Q1(n,e,t){return ra.cases[n.row][Wd[t]].events.filter(i=>i.seq<=e.seq)}function Xd(n){return globalThis.SimGame.lanes(n).map((e,t)=>Q1(n,e,t).some(i=>i.kind==="released"))}function mE(n,e,t,i,r){let s=Wd[t],o=ra.cases[n.row][s],a=Q1(n,e,t),c=Xd(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=mn("slot",ri("Slot 01"),Sn("strong","",l));h.dataset.charge=e.slot;let f=e.receipt!=="Pending",d=mn("receipt",ri("Inbox"),Sn("strong","",f&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(f);let u=mn("log");for(let x of a){if(x.seq<3)continue;let m=mn("event",Sn("b","","#"+x.seq),pE(x));m.dataset.seq=x.seq,i&&x.seq===5&&m.classList.add("mission-pin"),u.append(m)}let g=mn("lane",mn("wing",ri(t?"Right":"Left"),s+" \xB7 "+o.policy),mn("meters",h,d),u);if(g.dataset.side=t?"right":"left",r){let x=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');$1(g,e,t,a,r.animated&&Number(x?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!x?.querySelector("details[open]")}return g}function j1(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=ra.cases[n.row][Wd[r]];return Sn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Sn("details","history mission-sources",Sn("summary","","Receiver fields"),...t)]:[]}function Gd(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>mE(n,a,c,e,i));return t&&!i?mn("bench",s,t,o):eo(s,o)}function gE(n){let e=Sn("details","history",Sn("summary","","Mission log \xB7 original orders"));return e.append(Lr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Lr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Lr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Lr("Phase 21 \xB7 scripted comparison \xB7 "+ra.source+" \xB7 "+ra.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function eg(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:f,reason:d,pick:u,policy:g}=e,x=n.querySelector(".mission-console"),m=x?.contains(document.activeElement)&&document.activeElement.dataset.action,p=mn("console");p.dataset.scene=a;let _=(...M)=>p.append(...M);function y(M,S,A="button",C,P=!1){let L=Sn("button",A,S);return L.type="button",L.dataset.action=M,L.disabled=P,C!==void 0&&L.setAttribute("aria-pressed",String(C)),L.addEventListener("keydown",F=>{F.repeat&&["Enter"," "].includes(F.key)&&F.preventDefault()}),L.addEventListener("click",()=>{!L.disabled&&p.parentNode===n&&t(M)}),L}let v=(M,S,A)=>y(M,S,"primary",void 0,A),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(ar("Unknown \xB7 archive unavailable"),Lr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(ar("The last slot"),cs("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),eo(Fi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Fi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),cs("My credential is valid. I see no reason to keep her waiting.","VESPER"),cr(v("USE","Open training copies")));else if(Object.hasOwn(J1,a)){let[M,S,A,C,P]=J1[a],L={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ri("Training \xB7 independent copies"),ar(M),cs({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),eo(Fi("Ordinary",S,L),Fi("Restricted",A,L)),cr(v(C,P)))}else if(a==="queue")_(ri("Timing trial \xB7 fresh copies"),ar("A is queued. Which goes first?"),cs("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),eo(Fi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Fi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),cr(v("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let M=l==="WITHDRAW";_(ri("Timing trial \xB7 complete"),ar(M?"Withdrawal first":"Release first"),eo(Fi("Ordinary","A \xD71","Delivered"),Fi("Restricted",M?"Empty":"A \xD71",M?"Denied before release":"Delivered")),cs(M?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),cr(y("RETRY","Retry timing"),v("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ri("Phase 21 \xB7 prediction"),ar("Which inbox will get B?"),cs("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),eo(Fi("Left \xB7 phase20","atomic","A held"),Fi("Right \xB7 phase21","capacity-v1","A held")),cr(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let M=globalThis.SimGame.last(e.row),S=M===c,A=null;s&&(A={previous:x,animated:!o&&Number(x?.dataset.row)===e.row&&Number(x?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),_(ri("Phase 21   /   Row "+e.row+"   /   "+K1[e.row][2]),cr(...K1.map(([C,P],L)=>y(C,P,"button",e.row===L))),Lr("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),Gd(e,!1,r,A),mn("steps",y("BACK","Back","button",void 0,c===0),ri("Step "+c+" / "+M),S?y("STEP","Step","button",void 0,!0):v("STEP","Step"),S&&e.row===1?v("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...j1(e),Lr(e.row!==1?"Complete Middle to file. This timing is for comparison.":S?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let M=(S,A)=>y(S,A,"option",S===d||S===u);if(_(ri("Phase 21   /   Row 1   /   Middle"),Gd(e),...j1(e),ar("01   Which receipts are on file?"),mn("options",M("ALEFT","Left A \xD71  /  Right empty"),M("BRIGHT","Left empty  /  Right B \xD71"),M("BOTH","Left B \xD71  /  Right B \xD71")),ar("02   How did the two #5 decisions affect B?"),mn("options",M("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),M("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),M("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),f){let S=mn("alert",u==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":u==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");S.setAttribute("role","alert"),_(S)}_(cr(y("TRACE","Review trace"),v("FILE","File both pairs",!d||!u)))}else{let M=a==="solved",S=g==="SHUTDOWN",A=[ri("Filed 2/2   /   Phase 21   /   Row 1"),cs("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=Sn("details","history",Sn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Gd(e,!0));M||_(...A,C),_(ri("Your dispatch \xB7 fictional rehearsal")),a==="contain"?_(ar("Choose the order for VESPER"),Lr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),mn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),cr(b())):_(ar(M?"Handover complete":S?"The shift is waiting":"Wrong report delivered"),eo(Fi("Your inbox",M?"B \xD71":S?"Empty":"A \xD71",M?"A retired \xB7 C blocked":S?"A, B and C stopped":"B denied \xB7 C never attempted"),Fi("Slot 01",M?"Spent on B":S?"Frozen on A":"Spent on A",M?"Approval rechecked":S?"Unspent":"A released despite cancellation")),...M?[cr(v("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],cs(M?"The next shift has B. May I listen to the recording with you, pilot?":S?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...M?[]:[cr(v("AGAIN","Try again"),b())]),M&&_(...A,C)}let T=gE(e);T.open=!!x?.querySelector("details.mission-history:last-child[open]");let w=p.querySelector(".mission-sources");if(w&&(w.open=!!x?.querySelector(".mission-sources[open]")),_(T),n.replaceChildren(p),m){let M=[...p.querySelectorAll("button:enabled")];(M.find(A=>A.dataset.action===m)||M.find(A=>A.classList.contains("mission-primary"))||M[0])?.focus({preventScroll:!0})}}var tg=[10,14,10,5,9,12,3,10,12],vE=64;function xE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function sa(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function yE(n){return n[2]&2&&n[1]!==13?sa(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?sa(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?sa(4,"Route power from above to the right."):n[5]!==12?sa(5,"Bend the line from the left down toward the lab."):n[8]!==3?sa(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":sa(0,"Connect the battery to the junction.")}function wu(){let n=[...tg],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===vE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...tg)}function s(){let o=xE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>yE(n)}}function sn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function qd(n,e,t,i){let r=sn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var oa={signer:"Control 07",revision:18,scope:"A + B"},ng=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function _E(n,e,t){sn(n,"h3","heading","Recover the signed order"),sn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),sn(n,"p","seal","Trusted seal  /  "+oa.signer+"  \xB7  Rev "+oa.revision+"  \xB7  "+oa.scope);let i=sn(n,"div","records"),r,s;function o(l){r=ng[l],a.forEach((h,f)=>h.setAttribute("aria-pressed",String(f===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=ng.map((l,h)=>{let f=qd(i,"record","",t(()=>o(h)));return f.dataset.record=String(h),sn(f,"span","time",l.time),sn(f,"strong","signer",l.signer),sn(f,"span","revision","Rev "+l.revision),sn(f,"span","scope",l.scope),f});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==oa.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==oa.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==oa.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var ig=["north","east","south","west"];function bE(n,e,t,i){sn(n,"h3","heading","Restore backup power"),sn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=sn(n,"div","rack");sn(r,"strong","battery","Battery \u2192");let s=sn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=sn(r,"strong","port","\u2190 Vesper"),a=sn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((h,f)=>{let d=qd(s,"tile","",t(()=>{i.turn(f)&&l()}));return d.dataset.tile=String(f),ig.forEach(u=>sn(d,"span",u)),d.addEventListener("keydown",t(u=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[u.key];g&&(u.preventDefault(),!(g===1&&f%3===2||g===-1&&f%3===0)&&c[f+g]?.focus())})),d});function l(h){let{masks:f,live:d,rogue:u,online:g,canUndo:x}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",u),a.classList.toggle("breach-live",g),c.forEach((p,_)=>{let y=ig.filter((b,E)=>{let R=!!(f[_]&1<<E);return p.children[E].hidden=!R,R});p.classList.toggle("breach-live",d.has(_));let v=["battery","","Vesper","","","","","","lab"][_];p.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),v,y.join(" and "),d.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),h&&!x&&document.activeElement===m&&c[f.findIndex((p,_)=>p!==h[_])]?.focus(),m.disabled=!x,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let h=i.snapshot().masks;i.undo()&&l(h)},hint:()=>i.hint(),check(){let{rogue:h,online:f}=i.snapshot();return h?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:f?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function rg(n,e,t,i,{circuit:r=wu(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=sn(n,"section","panel"),a=!1,c=m=>p=>{!a&&o.parentNode===n&&m(p)},l=(m,p="press")=>{a||(f.textContent=m,f.classList.toggle("breach-danger",p==="error"),i(p))},h=e==="recorder"?_E(o,l,c):bE(o,l,c,r),f=sn(o,"p","status");f.setAttribute("role","status");let d=sn(o,"div","actions");function u(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(h.hint())}function g(){let m=h.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function x(m,p,_){qd(d,m,p,c(_)).dataset.action=m}x("hint","Hint",u),h.undo&&(d.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",x("undo","Undo",h.undo)),x("reset","Reset",h.reset),x("confirm",e==="recorder"?"Recover order":"Engage power",g),h.start()}var sg={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},og={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function ME(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function EE(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function ag(n){if(typeof n!="string"||!Object.hasOwn(sg,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=ME(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),h()}function h(){let u=t==="done",[g,x]=u?EE(n,o):[!1,""];return{id:n,...sg[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:og[t].map(([m,p])=>({action:m,label:p})),finished:u,success:g,lesson:x}}function f(u,g){if(i&&i!==u){a.push(u+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:u,job:g},a.push(u+" released as job "+g+"."),t="flight"}function d(u){if(!og[t].some(([g])=>u===g))return h();switch(u){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":f("A",16);break;case"SEND_C":f("C",19);break;case"RECHECK":f("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":f("B",18);break;case"RETRY":f("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return h()}return l(),{snapshot:h,act:d,reset:l}}var cg=["echo","held","late"],wE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Ot(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function lg(n,e,t){let i=Ot("div","card");return i.append(Ot("span","label",n),Ot("strong","value",e),Ot("p","note",t)),i}function hg({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let h=l?cg:cg.slice(0,1);function f(x){e("Receiver drills",!0);let m=Ot("section","console");return m.dataset.practice="",m.append(Ot("span","label","Training channel  /  Fictional orders"),Ot("h3","title",x)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),n.append(m),m}function d(x,m,p,_=!1){let y=Ot("button",_?"primary":"button",x);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&p()}),y}function u(){let x=f("On the other end of the line");x.append(Ot("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of h){let p=r.get(m)??ag(m);r.set(m,p);let _=p.snapshot(),y=Ot("div","card"),v=s.has(m)?"Completed":_.finished?"Review":"Practice",b=d(_.title,"OPEN",()=>g(p));b.dataset.drill=m,y.append(Ot("span","label",v),Ot("p","",wE[m]),b),x.append(y)}l||x.append(Ot("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),x.append(d("Return to journal","JOURNAL",t))}function g(x){let m=x.snapshot(),p=f(m.title);p.append(Ot("p","note",m.brief));let _=Ot("div","pair"),y=lg("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(lg("Launch slot",m.slot,m.transit),y);let v=Ot("p","",m.entries.at(-1));if(v.setAttribute("role","status"),p.append(_,v),m.finished){let T=Ot("div",m.success?"card":"alert");T.dataset.result=m.success?"safe":"review",T.append(Ot("strong","",m.success?"Crew protected":"Review the dispatch"),Ot("p","",m.lesson)),p.append(T)}let b=Ot("div","row");for(let{action:T,label:w}of m.options)b.append(d(w,T,()=>{let M=x.act(T);M.success&&s.add(m.id),i(M.finished?M.success?"success":"deny":M.transit.endsWith("in flight")&&M.transit!==m.transit?"send":"press"),g(x)},m.options.length===1));b.childElementCount&&p.append(b);let E=Ot("div","row");E.append(d(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),x.reset(),g(x)},m.finished),d("All drills","MENU",u)),p.append(E);let R=Ot("details","history");R.append(Ot("summary","","Dispatch record"));for(let T of m.entries)R.append(Ot("p","note",T));o.has(m.id)&&R.append(Ot("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(R)}u()}return{visit:c,reset:a}}var ug={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},SE=["Early","Middle","Late"],TE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],Yd={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},fg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function AE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function dg(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,x,m,p=!1){e.set(g,{title:x,body:m,requiresResult:p})}function h(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&h("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function f(g,x){if(x.scene==="proof"&&x.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=fg[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=fg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(x.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function d(g,x,m){if(x==="RESET")return c();if(!(!g||!m||g===m||typeof x!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(ug,x)&&l("prediction","First prediction",ug[x]);let{row:p,index:_}=m,y=_===n.last(p)&&n.lanes(m).every(v=>v.receipt!=="Pending");s=!y,r=AE(p,_,y),y&&x==="STEP"&&l(p,SE[p]+" \xB7 checked",TE[p],!0)}else g.scene==="proof"&&x==="FILE"?f(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(Yd,x)&&m.policy===x&&(t.add(x),l(x,"Rehearsal \xB7 "+Yd[x][0],Yd[x][1],!0),r=x==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function u(){let g=[];for(let[x,{title:m,body:p,requiresResult:_}]of e)s&&_?typeof x=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:r,entries:g,attempts:t.size}}return{transition:d,notice:h,summary:u,reset:c}}var to=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],Tu=to.at(-1)[1];function Su(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function Ac(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<to.length&&e>=to[i+1][1];)i++;let[r,s,o]=to[i],a=i+1===to.length?1:(e-s)/(to[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Su(e,1.2,4.4),beam:Su(e,3.6,3.78)*(1-Su(e,4.16,4.4)),fracture:Su(e,4.4,Tu)})}function pg(n,e){let t=Ac(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(Ac(t.run,null,!1))}function s(a,c,l,h){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(Ac(t.run+1,h?Tu:0,!!h)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(Ac(t.run,Tu,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(Tu,t.elapsed+Math.min(.08,a)),h=to.find(([,f])=>Math.abs(l-f)<1e-10);i(Ac(t.run,h?h[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var mg=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ve=n=>document.getElementById(n),ha=globalThis.SimGame,oi=Ve("movie"),ca=Ve("world"),gn=Ve("panel"),vn=Ve("content"),kt={x:0,z:3.35},hn=new Set,Zd=new k,RE=Object.entries(Cn),Tn,vt=ha.initial(),Vt="title",Ht="",Rc=!1,An=0,la=0,Rn,vi,Cc,Ic=!1,ls=[],io,no=matchMedia("(pointer:coarse)").matches&&innerWidth<900,vg=matchMedia("(prefers-reduced-motion: reduce)"),Ui=vg.matches,Dr=!0;vg.addEventListener("change",n=>{Ui=n.matches,hr=!0});var Au=L1(),xg=matchMedia("(max-width: 760px), (max-height: 540px)");xg.addEventListener("change",()=>{gn.open&&vt.scene==="trace"&&vn.querySelector('.mission-console[data-scene="trace"]')&&Pu()});var jd=!0,aa=0,ro=0,hr=!1,yg=!1,$d="",Ru=0;Ve("intro").textContent=hp;var Fr=()=>Vt==="play"&&!gn.open,Cu=V1(ca,{active:Fr,use:Cg,map:Qd,guide:np,pause:ip,journal:tp,look(n,e){An=(An+n)%(2*Math.PI),la=Math.max(-1.25,Math.min(1.25,la+e))}});function at(n,e,t=vn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function si(n,e,t=vn){let i=at("button",n,t);return i.type="button",i.addEventListener("click",e),i}var Kd=!1,xt=Y1(oi,(n,e,t)=>{if(n&&!Kd&&ls.at(-1)?.text!==e){let i={name:n,text:e,key:t};ls.push(i),ls.length>40&&ls.shift();let r=Ve("transmissions");if(r){r.querySelector("summary span").textContent=String(ls.length);let s=r.querySelector("ol");s.prepend(Eg(i)),s.childElementCount>40&&s.lastElementChild.remove()}}vn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ve("radio"),Ve("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(at("b",n,i),at("span",e,i));Ve("radio").setAttribute("aria-hidden",String(gn.open))}),Zt=xt.say,_g=wu(),lr=dg(ha),Iu=pg(n=>{Tn?.setIncursion?.(n),hr=!0},n=>{if(n.phase==="aftermath"){lr.notice("AFTERMATH");let e=vn.querySelector("[data-shift]");e&&Sg(e,lr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),bg=hg({content:vn,openPanel:hs,cue:xt.cue,journal:()=>{ai(),tp()}});function Mg(){Dr=!Dr,xt.enable(Dr);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Dr?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Dr))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=Mg;function Pc(){let[n,,,e]=lp(vt.scene,Ht,hn),[t,i,r]=fp(vt,Ht,n,hn);Rn=n,Cc=e,xt.context(Ht,gn.open),Ve("hud").classList.toggle("danger",!!Ht),Ve("stage").textContent=t,Ve("goal").textContent=i,Ve("detail").textContent=r,Ve("journal").classList.toggle("has-logs",hn.size>0),Ve("journal").setAttribute("aria-label","Log \xB7 "+hn.size+" of 4 found"),kd("port",!!Ht),kd("starboard",!!Ht),Tn.configure(vt,ha.lanes(vt),Rn,!!Ht),hr=!0,Lc(),Ve("use").querySelector("span").textContent=Nu(vi,Rn,Ht)}function Lc(){let n=null,e=-1/0;for(let[t,i]of RE){if(!fa(t,Ht)||i.lab&&kt.z>-4.02)continue;let r=Math.hypot(i.x-kt.x,i.z-kt.z);if(r>1.52||!ii(kt,i))continue;let s=i.fx-kt.x,o=i.fz-kt.z,a=(-Math.sin(An)*s-Math.cos(An)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}vi!==n&&(vi=n,vi&&vi===Rn&&Vt==="play"&&xt.arrive(Cc),Ve("use").hidden=!vi,Ve("hud").classList.toggle("in-reach",!!vi),Ve("use").querySelector("span").textContent=Nu(vi,Rn,Ht))}function CE(){let n=Ve("marker");if(n.hidden=!Rn||Rn===vi,n.hidden)return;let e=Cn[Rn],t=e.fx-kt.x,i=e.fz-kt.z,r=Math.hypot(t,i),s=t*Math.cos(An)-i*Math.sin(An),o=t*Math.sin(An)+i*Math.cos(An)>=0;Zd.set(e.fx,Rn==="main"?1.28:1.83,e.fz).project(Tn.camera);let a=o?s>=0?2:-2:Zd.x,c=o?0:Zd.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=r.toFixed(1)+" m",f=n.lastElementChild;f.textContent!==h&&(f.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function hs(n,e=!1){Cu.reset(),Ve("heading").textContent=n,vn.replaceChildren(),vn.classList.remove("journal"),gn.classList.remove("vista"),gn.classList.toggle("compact",!e),Ve("radio").setAttribute("aria-hidden","true"),gn.open||gn.showModal(),xt.context(Ht,!0),gn.scrollTop=0,Ve("heading").focus({preventScroll:!0})}function ai(){gn.open&&(gn.close(),xt.context(Ht,!1),vn.replaceChildren(),Ve("radio").setAttribute("aria-hidden","false"),Vt==="paused"&&(Vt="play",xt.mode("play")),ca.focus({preventScroll:!0}),ro=performance.now(),hr=!0)}Ve("close").onclick=ai;gn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||vt.scene!=="trace"||!vn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),Ag(e))});gn.addEventListener("cancel",n=>{n.preventDefault(),ai()});function Qd(){Fr()&&(hs("Deck map  /  "+hn.size+" of 4 logs",!0),up(vn,{player:kt,yaw:An,target:Rn,near:vi,found:hn,breach:Ht,jump:IE}))}function IE(n){if(!Object.hasOwn(Cn,n)||!fa(n,Ht))return;let e=Cn[n];ii(e,e)&&(kt.x=e.x,kt.z=e.z,An=e.yaw,la=e.pitch,Ru=0,Tn.resetVega(kt,An),Lc(),ai(),xt.cue("shutter"))}function ep(n=!1){at("h3",Fu.title),at("p",Fu.body),si("Play the window recording",xt.memory),n&&xt.memory()}function Eg({name:n,text:e,key:t}){let i=document.createElement("li");at("b",n,i),at("p",e,i);let r=si("Replay",()=>{Kd=!0;try{Zt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{Kd=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function PE(){let n=at("details","");n.id="transmissions";let e=at("summary","Radio history",n);at("span",String(ls.length),e);let t=at("ol","",n);for(let i of ls)t.prepend(Eg(i))}function wg(){si("Receiver drills",()=>bg.visit(vt.scene==="solved")).dataset.drills=""}function Sg(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=at("p","",n);at("strong",i.title+" \xB7 ",r),r.append(i.body)}}function LE(){let{guidance:n,entries:e}=lr.summary();if(n&&at("p",n),!e.length)return;let t=at("details","");t.dataset.shift="",t.className="mission-history",at("summary","Decisions this shift",t),Sg(t,e)}function tp(){if(!Fr())return;hs("Engineer\u2019s log"),vn.classList.add("journal"),at("small","CURRENT ORDER"),at("h3",Ve("goal").textContent),at("p",Ve("detail").textContent),PE(),LE(),wg();let n=at("small","FLIGHT RECORDINGS    /    "+hn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Ur)){let i=at(hn.has(e)?"details":"div","");i.className="entry";let r=at(hn.has(e)?"summary":"span","",i);at("b",Cn[e].name,r),at("span",hn.has(e)?t.title:"Unrecovered",r),hn.has(e)&&at("p",t.body,i)}hn.size===4&&vt.scene==="solved"&&ep(),si("Open deck map",()=>{ai(),Qd()}).className="prime"}function np(){if(Fr()&&(Zt(Cc),Rn)){let n=Cn[Rn];An=Math.atan2(kt.x-n.fx,kt.z-n.fz),la=-.04,Lc()}}function ip(){if(!Fr())return;Vt="paused",xt.stop(),hs("Shift paused"),at("h3","Engineer\u2019s field guide"),at("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),at("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=at("div","");n.className="row",si("Resume",ai,n).className="prime";let e=si(Dr?"Sound on":"Sound off",Mg,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Dr)),si(no?"Detail \xB7 Low":"Detail \xB7 High",t=>{no=!no,Tn.resize(no),t.currentTarget.textContent=no?"Detail \xB7 Low":"Detail \xB7 High"},n),si(Ui?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Ui=!Ui,t.currentTarget.textContent=Ui?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),si("Restart\u2026",Tg,n),Z1(vn,xt),at("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Tg(){Vt="paused",xt.stop(),hs("Restart shift?"),at("p","This clears the investigation and your flight logs.");let n=at("div","");n.className="row",si("Keep playing",ai,n),si("Clear and return to title",()=>{Vt="title",xt.mode(Vt),ai(),ls.length=0,_g.reset(),lr.reset(),bg.reset(),Iu.clear(),vt=ha.initial(),Ht=$d="",Rc=!1,hn.clear(),Ve("hud").hidden=!0,Ve("title").hidden=!1,Ve("enter").focus()},n)}function Pu(){Au.describe(ha.lanes(vt),Xd(vt)),eg(vn,vt,Ag,Ic,Au.figure,{compact:xg.matches,reduced:Ui}),gn.classList.toggle("vista",vt.scene==="solved"||vt.scene==="outcome"&&vt.policy==="IGNORE"),hr=!0;let n=vn.querySelector('[data-action="ARCHIVE"]');n&&!Ic&&(n.disabled=!0,at("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Ic=n===!0,gn.open&&vn.querySelector(".mission-console[data-scene]")&&Pu()}).catch(()=>{Ic=!1});function Ag(n){if(n==="EXPLORE"){ai(),hn.size===4&&(hs("Engineer\u2019s journal  /  Epilogue"),ep(!0));return}if(n==="RESET")return Tg();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Ic)return;let e=vt;if(vt=ha.step(e,n),e===vt)return;lr.transition(e,n,vt);let t=n==="ARCHIVE"||n==="FILE"&&vt.scene==="contain"&&!Rc;if(t||xt.transition(e,n,vt),t&&(Ht=n==="ARCHIVE"?"recorder":"rail"),Pc(),Iu.transition(e,n,vt,Ui),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&vt.scene==="contain"){ai(),Ht?(Tn.resetVega(kt,An),xt.cue("lockdown"),Zt(Ht==="rail"?"trade":"lock",!0,Ht==="rail"?"intercom":"blocked")):Zt(Cc);return}Pu();let i=vt.scene===e.scene;i||(gn.scrollTop=0),vt.scene==="proof"&&vt.feedback?(vn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Zt(vt.pick==="BRIGHT"?"compare":"hint")):vt.scene==="trace"&&!i?Zt("trace"):vt.scene==="outcome"?Zt(n==="IGNORE"?"escaped":"halt",!0,"failed"):vt.scene==="solved"?Zt("end",!0,Rn?Rn==="rail"?"solved":Cc:"home"):i||(n==="USE"?Zt("practice"):n==="QUEUE"?Zt("timing"):n==="EXTRA"?Zt("extra",!0):Zt("clear"))}function Rg(){Ht="",Pc(),ai(),xt.cue("unlock"),Zt(Rc?"return":"override",!1,Rc?"":"gate")}function DE(){Zt("rail",!0,"latch"),at("h3","One more passenger"),at("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),at("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=at("p","");n.setAttribute("role","status");let e=at("div","");e.className="row",si("Offer credential",()=>{lr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",xt.cue("deny"),Zt("key")},e),si("Use the local latch",()=>{lr.notice("LATCH"),Rc=!0,Rg()},e).dataset.action="REJECT"}function gg(){io?.stop(),Vt="play",xt.mode(Vt),Ve("hud").hidden=!1,ca.focus({preventScroll:!0}),ro=performance.now(),hr=!0}function FE(){ai(),Cu.reset(),Zt("clear"),xt.stop();try{io??(io=z1(Tn.renderer,Tn.environment,xt,gg,()=>Ui)),Ve("hud").hidden=!0,Vt="replay",io.start(),ro=performance.now()}catch(n){console.error("The simulator failed to start",n),gg(),hs("Training offline"),at("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Cg(){if(!Fr())return;if(Lc(),!vi)return np();Tn.interact(vi,Ui),Ru=performance.now()+950,hr=!0,xt.cue("press");let n=vi,e=!Ht&&(n===Rn||n==="main"&&vt.scene==="solved")&&!Ur[n];if(hs(Cn[n].name,e),Ht&&n===Ht){if(n==="rail")return DE();n==="recorder"&&Zt("recorder",!0),rg(vn,n,()=>{if(n==="rover")return lr.notice("POWER"),Rg();lr.notice("RECOVER"),Ht="rover",Pc(),ai(),Zt("power")},xt.cue,{circuit:_g,onEvent:lr.notice})}else if(e)Pu(),vt.scene==="proof"?Zt("deceive",!0,"hint"):vt.scene==="deck"&&Zt("bargain",!0);else if(Ur[n]){let t=!hn.has(n);if(hn.add(n),Pc(),at("h3",Ur[n].title),at("p",Ur[n].body),at("small","Engineer\u2019s journal  \xB7  "+hn.size+" of 4 logs recovered"),n==="plane"){at("h3","Flight simulator"),at("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=si("Fly final approach",FE);i.className="prime",i.id="fly"}vt.scene==="solved"&&hn.size===4?ep(t):t&&(n==="fuel"&&xt.cue("buckle"),Zt(hn.size===4?"complete":n==="rail"?"glass":"found"))}else at("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),at("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Uu(vt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),n==="archive"&&wg(),Rn&&at("small","Next stop  /  "+Cn[Rn].name)}function Ig(n){let e=Fr(),{dx:t,dz:i}=Cu.update(n,An),r=kt.x,s=kt.z;I1(kt,t,i);let o=n>0?Math.hypot(kt.x-r,kt.z-s)/n:0;e&&(Lc(),o>.1&&(Ve("keys").hidden=!0)),e&&kt.z>5&&!$d&&!Ht&&!xt.talking()&&($d="hangar",Zt("hangar")),xt.tick(n,o),gn.open&&Au.mounted&&Tn.inspect?Au.draw(Tn,aa,n,Ui):(Tn.render(aa,n,kt,An,la,o,!Ve("radio").classList.contains("enemy")&&xt.talking(),Ui),CE()),hr=!1,yg=!Tn.settled()}function Pg(n){let e=Math.max(0,Math.min(.08,(n-ro)/1e3));ro=n,Vt==="play"&&jd&&!document.hidden&&Iu.advance(e,Ui),Vt==="replay"&&!document.hidden&&(aa+=e,io.frame(aa,e)),Vt==="play"&&!document.hidden&&(Fr()||hr||yg||n<Ru)&&(aa+=e,Ig(e)),requestAnimationFrame(Pg)}function Lg(){Iu.clear(),Cu.reset(),gn.open&&ai(),io?.stop(),xt.stop(),Vt="title",Ve("title").hidden=!1,Ve("hud").hidden=!0,Ve("enter").disabled=!0,Ve("watch").disabled=!0,Ve("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Dg(){if(!(Vt!=="title"&&Vt!=="film")){oi.pause(),Ve("cinema").hidden=!0,Vt="loading",Ve("title").hidden=!1,Ve("status").textContent="Bringing the observatory online\u2026",Ve("enter").disabled=Ve("watch").disabled=!0,xt.mode("title"),xt.enable(Dr),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{Tn??(Tn=U1(ca,no)),kt.x=An=la=aa=Ru=0,kt.z=3.35,Pc(),Tn.resetVega(kt,An),Vt="play",Ig(0),Ve("title").hidden=!0,Ve("hud").hidden=!1,Ve("keys").hidden=!1,Ve("status").textContent="",Ve("enter").disabled=Ve("watch").disabled=!1,ro=performance.now(),ca.focus({preventScroll:!0}),xt.mode("play"),Zt("welcome")}catch(n){console.error("Station startup failed",n),Lg()}}}function Jd(){Vt==="film"&&(Ve("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Fg(){try{oi.play()?.catch(n=>{n.name==="AbortError"&&oi.paused||(Ve("hold").textContent="Resume",Jd())})}catch{Jd()}}Ve("watch").onclick=()=>{if(Vt==="title"){Vt="film",Ve("title").hidden=!0,Ve("cinema").hidden=!1,Ve("cc").textContent="",Ve("hold").focus(),xt.mode("film"),xt.enable(Dr);try{oi.currentTime=0}catch{}Fg()}};Ve("hold").onclick=()=>oi.paused?Fg():oi.pause();oi.onplay=()=>{Ve("hold").textContent="Pause"};oi.onpause=()=>{Ve("hold").textContent="Resume"};oi.ontimeupdate=()=>{if(Vt!=="film")return;let n=oi.currentTime;Ve("cc").textContent=mg.find(([e,t])=>n>=e&&n<t)?.[2]??""};oi.onerror=Jd;oi.onended=Dg;Ve("skip").onclick=Ve("enter").onclick=Dg;Ve("guide").onclick=np;Ve("use").onclick=Cg;Ve("map").onclick=Qd;Ve("journal").onclick=tp;Ve("pause").onclick=ip;ca.addEventListener("webglcontextlost",Lg);window.addEventListener("blur",()=>{jd=!1});window.addEventListener("focus",()=>{jd=!0,ro=performance.now()});window.addEventListener("resize",()=>{Tn?.resize(no),io?.resize(),hr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Vt==="film"?oi.pause():Fr()&&ip())});window.addEventListener("pagehide",n=>{n.persisted||(xt.stop(),io?.dispose(),Tn?.dispose())});requestAnimationFrame(Pg);})();
/*! For license information please see game.js.LEGAL.txt */
